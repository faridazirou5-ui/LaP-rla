// la Pérla – تسجيل الطلبيات من جيهة السيرفر (Vercel Function)
// المفاتيح السرية تتحط في Vercel > Settings > Environment Variables، ماشي في كود الصفحة:
//   SUPABASE_URL          https://duwazuxedzussasjphqe.supabase.co
//   SUPABASE_SECRET_KEY   (اختياري) المفتاح السري تاع Supabase. بلا بيه يستعمل المفتاح العام + قاعدة insert برك
//   TELEGRAM_BOT_TOKEN    التوكن الجديد تاع البوت (من BotFather)
//   TELEGRAM_CHAT_ID      رقم الشات اللي توصلو فيه الطلبيات
//   META_CAPI_TOKEN       (اختياري) رمز Conversions API تاع البيكسل: يبعت حدث Purchase من السيرفر
// إذا ضاع إشعار طلبية: /api/notify?key=NOTIFY_KEY&order=LP-xxxxxx يعاود يبعثو (شوف api/notify.js)

const crypto = require('crypto');
const { sendTelegram } = require('../lib/telegram');
const META_PIXEL_ID = '2486705951740370';
const recentByIp = new Map(); // حماية بسيطة من التكرار (best effort)

function clean(v, max = 200) {
  return String(v == null ? '' : v).replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, max);
}

function escHtml(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function encodeOrderMetadataToAddress(baseAddress, meta) {
  const cleanBase = String(baseAddress || '').split('||META:')[0].trim();
  const safeMeta = {
    product: meta.product || '',
    color: meta.color || '',
    size: meta.size || '',
    total: parseInt(meta.total) || 0,
    shippingType: meta.shippingType || 'توصيل للمنزل',
    notes: meta.notes || ''
  };
  return `${cleanBase}||META:${JSON.stringify(safeMeta)}`;
}

// المنصة اللي جات منها الزبونة: نحفظوها بأسماء ثابتة باش الإحصائيات تحسب صح
function normalizeSource(v) {
  const s = String(v == null ? '' : v).toLowerCase().trim();
  if (!s) return null;
  if (s === 'test') return 'Test';
  if (s === 'direct') return 'Direct';
  if (s === 'ig' || s.includes('instagram')) return 'Instagram';
  if (s === 'fb' || s === 'an' || s === 'msg' || s.includes('facebook') || s.includes('messenger')) return 'Facebook';
  if (s.includes('tiktok')) return 'TikTok';
  if (s.includes('google')) return 'Google';
  return 'Other';
}

function readBody(req) {
  if (req.body && typeof req.body === 'object') return Promise.resolve(req.body);
  if (typeof req.body === 'string') {
    try { return Promise.resolve(JSON.parse(req.body)); } catch (e) { return Promise.resolve({}); }
  }
  return new Promise((resolve) => {
    let data = '';
    req.on('data', (c) => { data += c; if (data.length > 20000) req.destroy(); });
    req.on('end', () => { try { resolve(JSON.parse(data || '{}')); } catch (e) { resolve({}); } });
    req.on('error', () => resolve({}));
  });
}

function sha256(v) {
  return crypto.createHash('sha256').update(String(v).trim().toLowerCase()).digest('hex');
}

function readCookie(req, name) {
  const m = String(req.headers.cookie || '').match(new RegExp('(?:^|;\\s*)' + name + '=([^;]+)'));
  return m ? decodeURIComponent(m[1]) : '';
}

// حدث Purchase من السيرفر (Conversions API) بنفس event_id تاع البيكسل، باش Meta تحسبو مرة وحدة
async function sendCapiPurchase(req, { orderId, phone, name, wilayaName, total, productId, productTitle, qty, ip }) {
  const token = process.env.META_CAPI_TOKEN;
  if (!token) return false;
  const userData = {
    ph: [sha256('213' + phone.replace(/^0/, ''))],
    country: [sha256('dz')],
    client_user_agent: String(req.headers['user-agent'] || '').slice(0, 400)
  };
  const first = String(name).split(/\s+/)[0];
  if (first) userData.fn = [sha256(first)];
  if (wilayaName) userData.st = [sha256(wilayaName)];
  if (ip && ip !== 'unknown') userData.client_ip_address = ip;
  const fbp = readCookie(req, '_fbp');
  const fbc = readCookie(req, '_fbc');
  if (fbp) userData.fbp = fbp;
  if (fbc) userData.fbc = fbc;
  const payload = {
    data: [{
      event_name: 'Purchase',
      event_time: Math.floor(Date.now() / 1000),
      event_id: orderId,
      action_source: 'website',
      event_source_url: String(req.headers.referer || 'https://lap-rla.vercel.app/').slice(0, 500),
      user_data: userData,
      custom_data: {
        value: total,
        currency: 'DZD',
        content_ids: productId ? [String(productId)] : [],
        content_name: productTitle,
        content_type: 'product',
        num_items: qty
      }
    }]
  };
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 3000);
  try {
    const r = await fetch(`https://graph.facebook.com/v21.0/${META_PIXEL_ID}/events?access_token=${encodeURIComponent(token)}`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload), signal: ctrl.signal
    });
    if (!r.ok) console.error('capi failed', r.status, await r.text());
    return r.ok;
  } catch (e) {
    console.error('capi error', e && e.name);
    return false;
  } finally {
    clearTimeout(timer);
  }
}

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.statusCode = 405;
    return res.json({ ok: false, error: 'method_not_allowed' });
  }

  const SUPABASE_URL = process.env.SUPABASE_URL || 'https://duwazuxedzussasjphqe.supabase.co';
  // المفتاح العام يكفي: قاعدة RLS تخلي الزوار يزيدو طلبية برك، ما يقدروش يقراو ولا يمسحو
  const SUPABASE_SECRET_KEY = process.env.SUPABASE_SECRET_KEY || 'sb_publishable_OXs_iWjYnTZW6mSI7LeN8Q_jQQ7r5aC';
  const TG_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
  const TG_CHAT = process.env.TELEGRAM_CHAT_ID;
  if (!SUPABASE_URL || !SUPABASE_SECRET_KEY) {
    res.statusCode = 500;
    return res.json({ ok: false, error: 'server_not_configured' });
  }

  const b = await readBody(req);

  // فخ الروبوتات
  if (b.website) return res.json({ ok: true, orderId: clean(b.orderId, 20) });

  const name = clean(b.name, 80);
  const phone = clean(b.phone, 20).replace(/[^0-9]/g, '');
  const wilayaCode = parseInt(b.wilayaCode, 10);
  const wilayaName = clean(b.wilayaName, 60);
  const commune = clean(b.commune, 80) || 'المركز';
  const shippingType = clean(b.shippingType, 40) || 'توصيل للمنزل';
  const productTitle = clean(b.productTitle, 150);
  const productTitleWithBundle = clean(b.productTitleWithBundle, 180) || productTitle;
  const variantsDetailText = clean(b.variantsDetailText, 400);
  const colorSummary = clean(b.colorSummary, 200);
  const sizeSummary = clean(b.sizeSummary, 200);
  const total = Math.round(Number(b.total) || 0);
  const itemsPrice = Math.round(Number(b.itemsPrice) || 0);
  const shippingCost = Math.round(Number(b.shippingCost) || 0);
  let orderId = clean(b.orderId, 20);
  if (!/^LP-\d{6}$/.test(orderId)) orderId = 'LP-' + Math.floor(100000 + Math.random() * 900000);
  const variants = Array.isArray(b.variants) ? b.variants.slice(0, 5).map(v => ({ color: clean(v && v.color, 40), size: clean(v && v.size, 20) })) : [];

  if (!name || name.length < 2 || !/^(05|06|07)\d{8}$/.test(phone) || /^0[567](\d)\1{7}$/.test(phone)
      || !(wilayaCode >= 1 && wilayaCode <= 69) || !productTitle || !(total > 0 && total < 10000000)) {
    res.statusCode = 400;
    return res.json({ ok: false, error: 'invalid_order' });
  }

  // نفس الرقم ما يقدرش يبعت بزاف طلبيات في دقيقة
  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'unknown';
  const key = ip + '|' + phone;
  const now = Date.now();
  const last = recentByIp.get(key);
  if (last && now - last < 30000) {
    // ما نقولوش «ok» هنا: الطلبية ما تسجلتش وما راحش التيليغرام،
    // ولو رجعنا ok الزبونة تشوف «شكراً» والبيكسل يحسب Purchase وهمي
    return res.json({ ok: false, error: 'duplicate' });
  }
  recentByIp.set(key, now);
  if (recentByIp.size > 5000) recentByIp.clear();

  // 1) تسجيل الطلبية في Supabase بالمفتاح السري (من السيرفر برك)
  const headers = {
    apikey: SUPABASE_SECRET_KEY,
    'Content-Type': 'application/json',
    Prefer: 'return=minimal'
  };
  if (SUPABASE_SECRET_KEY.startsWith('eyJ')) headers.Authorization = `Bearer ${SUPABASE_SECRET_KEY}`;

  const row = {
    order_number: orderId,
    customer_name: `${name} (${variantsDetailText})`,
    phone,
    wilaya_code: wilayaCode,
    wilaya_name: wilayaName,
    commune,
    // معلومات الطلبية في خاناتها (زيادة على META اللي تقراه لوحة الإدارة)
    product_name: colorSummary ? `${productTitleWithBundle} – ${colorSummary}`.slice(0, 250) : productTitleWithBundle,
    size: sizeSummary || null,
    quantity: Math.max(1, parseInt(b.bundleQty, 10) || variants.length || 1),
    product_price: itemsPrice > 0 ? itemsPrice : null,
    shipping_fee: shippingCost >= 0 && itemsPrice > 0 ? shippingCost : null,
    total_amount: total,
    delivery_method: shippingType.includes('مكتب') ? 'bureau' : 'domicile',
    address: encodeOrderMetadataToAddress(`${shippingType} - ${commune}`, {
      product: productTitleWithBundle,
      color: colorSummary,
      size: sizeSummary,
      total,
      shippingType,
      notes: ''
    }),
    status: 'قيد الانتظار',
    source: normalizeSource(b.source),
    product_id: /^[0-9a-f-]{36}$/i.test(clean(b.productId, 60)) ? clean(b.productId, 60) : null
  };

  let saved = false;
  try {
    const r = await fetch(`${SUPABASE_URL.replace(/\/$/, '')}/rest/v1/orders`, {
      method: 'POST', headers, body: JSON.stringify([row])
    });
    saved = r.ok;
    if (!r.ok) {
      const errText = await r.text();
            // الرقم في قائمة «الأرقام الممنوعة»: ما تتسجلش، ما يروحش تيليغرام ولا البيكسل
      // نفس الرقم عندو طلبية لنفس المنتج (trigger orders_b_block_same_product):
      // نرجعو رقم الطلبية الأولى وتاريخها وحالتها برك، لهاذ الرقم ولهاذ المنتج
      if (errText.includes('duplicate_product_order')) {
        let prev = {};
        try { prev = JSON.parse(JSON.parse(errText).details || '{}'); } catch (e) {}
        recentByIp.delete(key);
        return res.json({
          ok: false,
          error: 'duplicate_product',
          previous: {
            orderNumber: clean(prev.order_number, 20),
            date: clean(prev.date, 10),
            status: clean(prev.status, 40)
          }
        });
      }
      if (errText.includes('blocked_phone')) {
        return res.json({ ok: false, error: 'blocked' });
      }
      if (errText.includes('duplicate_order')) {
        return res.json({ ok: false, error: 'duplicate' });
      }
      console.error('supabase insert failed', r.status, errText);
    }
  } catch (e) {
    console.error('supabase insert error', e);
  }

  // 2) إشعار التيليغرام
  let notified = false;
  if (TG_TOKEN && TG_CHAT) {
    const variantLines = variants.length <= 1
      ? `🎨 <b>اللون:</b> ${escHtml(variants[0] ? variants[0].color : colorSummary)}\n📏 <b>المقاس:</b> ${escHtml(variants[0] ? variants[0].size : sizeSummary)}`
      : `🎁 <b>العرض:</b> باقة (${variants.length} قطع)\n` + variants.map((v, i) => `   • قطعة ${i + 1}: اللون <b>${escHtml(v.color)}</b> | المقاس <b>${escHtml(v.size)}</b>`).join('\n');
    const date = new Date().toLocaleString('ar-DZ', { timeZone: 'Africa/Algiers' });
    const text =
      `👑 <b>طلب جديد - دار la Pérla</b> 👑\n\n` +
      `🔖 <b>رقم الطلبية:</b> <code>${escHtml(orderId)}</code>\n` +
      `👗 <b>القطعة:</b> ${escHtml(productTitle)}\n` +
      `${variantLines}\n` +
      `💰 <b>المبلغ الإجمالي:</b> <b>${total.toLocaleString('ar-DZ')} دج</b>\n` +
      `----------------------------------------\n` +
      `👤 <b>بيانات الزبونة:</b>\n` +
      `• الاسم: ${escHtml(name)}\n` +
      `• الهاتف: <code>${escHtml(phone)}</code>\n` +
      `• الولاية: ${escHtml(wilayaName)}\n` +
      `• البلدية: ${escHtml(commune)}\n` +
      `• خيار التوصيل: ${escHtml(shippingType)}\n` +
      `----------------------------------------\n` +
      `🕒 التاريخ: ${escHtml(date)}` +
      (saved ? '' : `\n\n⚠️ <b>ما تسجلتش في Supabase</b> – سجلها باليد`);
    const tg = await sendTelegram(TG_TOKEN, TG_CHAT, text);
    notified = tg.ok;
    if (!tg.ok) console.error('telegram failed after retries', orderId, tg.error);
    else if (tg.attempts > 1) console.warn('telegram ok after retry', orderId, 'attempt', tg.attempts);
  }

  if (!saved && !notified) {
    res.statusCode = 502;
    return res.json({ ok: false, error: 'not_saved' });
  }

  // 3) حدث الشراء لـ Meta من السيرفر (ما يحبسش الطلبية إذا فشل)
  await sendCapiPurchase(req, {
    orderId, phone, name, wilayaName, total,
    productId: clean(b.productId, 60),
    productTitle: productTitleWithBundle,
    qty: Math.max(1, parseInt(b.bundleQty, 10) || 1),
    ip
  });

  return res.json({ ok: true, orderId });
};
