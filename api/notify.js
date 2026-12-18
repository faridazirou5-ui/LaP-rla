// la Pérla – إعادة إرسال إشعار تيليغرام لطلبية (كي يضيع الإشعار الأول)
// الاستعمال: /api/notify?key=NOTIFY_KEY&order=LP-123456
//   NOTIFY_KEY   المفتاح السري (Vercel > Environment Variables). في Supabase تتخزن غير البصمة تاعو.
// الموقع يقرا الطلبية عبر الدالة public.order_for_notify، لي ما تخدم غير بالمفتاح الصحيح.

const crypto = require('crypto');
const { sendTelegram } = require('../lib/telegram');

const SUPABASE_PUBLIC_KEY = 'sb_publishable_OXs_iWjYnTZW6mSI7LeN8Q_jQQ7r5aC';

function escHtml(s) {
  return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function sameSecret(a, b) {
  const x = crypto.createHash('sha256').update(String(a)).digest();
  const y = crypto.createHash('sha256').update(String(b)).digest();
  return crypto.timingSafeEqual(x, y);
}

function readMeta(address) {
  const i = String(address || '').indexOf('||META:');
  if (i < 0) return {};
  try { return JSON.parse(address.slice(i + 7)) || {}; } catch (e) { return {}; }
}

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  const KEY = process.env.NOTIFY_KEY;
  const TG_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
  const TG_CHAT = process.env.TELEGRAM_CHAT_ID;
  const SUPABASE_URL = (process.env.SUPABASE_URL || 'https://duwazuxedzussasjphqe.supabase.co').replace(/\/$/, '');

  const url = new URL(req.url, 'http://localhost');
  const key = url.searchParams.get('key') || '';
  const order = (url.searchParams.get('order') || '').trim().toUpperCase();

  if (!KEY || !key || !sameSecret(key, KEY)) {
    res.statusCode = 404;
    return res.json({ ok: false });
  }
  if (!/^LP-\d{6}$/.test(order)) {
    res.statusCode = 400;
    return res.json({ ok: false, error: 'bad_order_number' });
  }
  if (!TG_TOKEN || !TG_CHAT) {
    res.statusCode = 500;
    return res.json({ ok: false, error: 'telegram_not_configured' });
  }

  let o;
  try {
    const r = await fetch(`${SUPABASE_URL}/rest/v1/rpc/order_for_notify`, {
      method: 'POST',
      headers: { apikey: SUPABASE_PUBLIC_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({ p_order: order, p_key: key })
    });
    const rows = r.ok ? await r.json() : null;
    if (!r.ok) console.error('notify: supabase failed', r.status, await r.text());
    o = Array.isArray(rows) ? rows[0] : null;
  } catch (e) {
    console.error('notify: supabase error', e && e.name);
  }
  if (!o) {
    res.statusCode = 404;
    return res.json({ ok: false, error: 'order_not_found' });
  }

  const meta = readMeta(o.address);
  const date = new Date(o.created_at).toLocaleString('ar-DZ', { timeZone: 'Africa/Algiers' });
  const shipping = meta.shippingType || (o.delivery_method === 'bureau' ? 'توصيل للمكتب' : 'توصيل للمنزل');
  const total = Number(o.total_amount) || Number(meta.total) || 0;
  const text =
    `🔁 <b>إعادة إرسال – طلب دار la Pérla</b> 👑\n` +
    `<i>(الإشعار الأول ما وصلش)</i>\n\n` +
    `🔖 <b>رقم الطلبية:</b> <code>${escHtml(o.order_number)}</code>\n` +
    `👗 <b>القطعة:</b> ${escHtml(o.product_name || meta.product || '')}\n` +
    (o.size || meta.size ? `📏 <b>المقاس:</b> ${escHtml(o.size || meta.size)}\n` : '') +
    `💰 <b>المبلغ الإجمالي:</b> <b>${total.toLocaleString('ar-DZ')} دج</b>\n` +
    `----------------------------------------\n` +
    `👤 <b>بيانات الزبونة:</b>\n` +
    `• الاسم: ${escHtml(o.customer_name)}\n` +
    `• الهاتف: <code>${escHtml(o.phone)}</code>\n` +
    `• الولاية: ${escHtml(o.wilaya_name)}\n` +
    `• البلدية: ${escHtml(o.commune)}\n` +
    `• خيار التوصيل: ${escHtml(shipping)}\n` +
    `----------------------------------------\n` +
    `🕒 تاريخ الطلبية: ${escHtml(date)}`;

  const tg = await sendTelegram(TG_TOKEN, TG_CHAT, text);
  if (!tg.ok) {
    console.error('notify: telegram failed', order, tg.error);
    res.statusCode = 502;
    return res.json({ ok: false, error: 'telegram_failed' });
  }
  return res.json({ ok: true, order, attempts: tg.attempts });
};
