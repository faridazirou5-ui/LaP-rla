
    const CONFIG = {
      MANAGER_PHONE: "213542634573",
      SUPABASE_URL: "https://duwazuxedzussasjphqe.supabase.co",
      SUPABASE_KEY: "sb_publishable_OXs_iWjYnTZW6mSI7LeN8Q_jQQ7r5aC"
    };
    const db = supabase.createClient(CONFIG.SUPABASE_URL, CONFIG.SUPABASE_KEY);

    /* ================= معرفة المنصة اللي جات منها الزائرة =================
       الترتيب: utm_source (الإعلانات) ← تيك توك ← انستغرام ← فيسبوك ← قوقل.
       انستغرام قبل فيسبوك: روابط انستغرام (البيو، الستوري) فيها حتى هي fbclid.
       إذا المتصفح الداخلي تاع التطبيق ما بعثش منين جات، نعرفوها من اسم التطبيق (user agent). */
    function detectVisitSource() {
      const urlParams = new URLSearchParams(window.location.search);
      const ref = (document.referrer || '').toLowerCase();
      const ua = (navigator.userAgent || '').toLowerCase();
      if (urlParams.get('utm_source')) return String(urlParams.get('utm_source')).slice(0, 40);
      if (urlParams.get('ttclid') || ref.includes('tiktok.com') || ua.includes('musical_ly') || ua.includes('bytedancewebview')) return 'TikTok';
      if (urlParams.get('igshid') || ref.includes('instagram.com') || ua.includes('instagram')) return 'Instagram';
      if (urlParams.get('fbclid') || ref.includes('facebook.com') || ref.includes('fb.com') || ua.includes('fban') || ua.includes('fbav')) return 'Facebook';
      if (urlParams.get('gclid') || ref.includes('google.')) return 'Google';
      return 'Direct';
    }

    // المنصة اللي تتسجل مع الطلبية نفسها (تبان في الإحصائيات حتى لو سطر التتبع ما تبعثش)
    function getOrderSource() {
      try {
        if (localStorage.getItem('laperla_is_admin') === '1') return 'Test'; // طلبيات تجريبية من جهاز المسير
        let src = sessionStorage.getItem('laperla_src') || detectVisitSource();
        if (src === 'Direct') {
          const last = JSON.parse(localStorage.getItem('laperla_src_last') || 'null');
          if (last && last.s && Date.now() - last.t < 7 * 24 * 60 * 60 * 1000) src = last.s;
        }
        return src;
      } catch (e) { return 'Direct'; }
    }

    /* ================= كود التتبع التلقائي وحماية التكرار ================= */
    (function trackStoreVisit() {
      try {
        // جهاز المسير (دخل للوحة الإدارة من قبل) ما يتحسبش في الإحصائيات
        if (localStorage.getItem('laperla_is_admin') === '1') return;
        const hasTrackedSession = sessionStorage.getItem('laperla_session_logged');
        if (hasTrackedSession) return;

        const source = detectVisitSource();
        // نحفظو آخر منصة معروفة (7 أيام) باش إذا رجعت الزبونة من بعد بلا رابط، الطلبية تتحسب للمنصة اللي جابتها
        if (source !== 'Direct') {
          try { localStorage.setItem('laperla_src_last', JSON.stringify({ s: source, t: Date.now() })); } catch (e) {}
        }

        let sessionId = localStorage.getItem('laperla_vid');
        if (!sessionId) {
          sessionId = 'v_' + Math.random().toString(36).substring(2, 10);
          localStorage.setItem('laperla_vid', sessionId);
        }
        sessionStorage.setItem('laperla_src', source);

        db.from('store_visits').insert([{
          source: source,
          session_id: sessionId,
          page: window.location.pathname || '/'
        }]).then(() => {
          sessionStorage.setItem('laperla_session_logged', 'true');
        }).catch(() => {});
      } catch (e) {}
    })();

    /* ================= تتبع مراحل الطلب (وين الزبونة توقف) =================
       كل مرحلة تتسجل مرة وحدة في كل تحميل للصفحة، في نفس جدول store_visits
       بـ page = 'step:...' (لوحة الإدارة تحسبها وحدها وما تخلطهاش مع الزيارات).
       المراحل: open (فتحت القطعة) → form (بدات تعمّر الاستمارة) → wilaya (اختارت الولاية)
                → submit (ضغطت على الزر) → ok (الطلبية تسجلت)
       + sticky (ضغطت على الزر الثابت) و size (اختارت مقاس/لون) */
    const trackedSteps = new Set();
    function trackStep(step) {
      try {
        if (!step || trackedSteps.has(step)) return;
        if (localStorage.getItem('laperla_is_admin') === '1') return;
        trackedSteps.add(step);
        const sessionId = localStorage.getItem('laperla_vid') || 'anon';
        const source = sessionStorage.getItem('laperla_src') || 'Direct';
        db.from('store_visits').insert([{ source, session_id: sessionId, page: 'step:' + step }])
          .then(() => {}).catch(() => {});
      } catch (e) {}
    }

    /* عدّاد مخفي: كل ضغطة على مقاس مشطوب (ما كاش في هاد اللون) تتسجل في جدول size_tap_log.
       ما يبان والو للزبونة وما يمسّش الطلبية. */
    function logSoldOutTap(prod, color, size) {
      try {
        if (localStorage.getItem('laperla_is_admin') === '1') return;
        const sessionId = localStorage.getItem('laperla_vid') || 'anon';
        db.from('size_tap_log').insert([{
          product_id: String((prod && prod.id) || '').slice(0, 64),
          color: String(color || '').slice(0, 64),
          size: String(size || '').slice(0, 16),
          session_id: String(sessionId).slice(0, 64)
        }]).then(() => {}).catch(() => {});
      } catch (e) {}
    }

    const shippingRatesByWilaya = {
      "01": { home: 1300, desk: 900 }, "02": { home: 750, desk: 450 }, "03": { home: 900, desk: 550 }, "04": { home: 800, desk: 450 },
      "05": { home: 800, desk: 450 }, "06": { home: 750, desk: 450 }, "07": { home: 950, desk: 550 }, "08": { home: 1100, desk: 700 },
      "09": { home: 600, desk: 400 }, "10": { home: 650, desk: 450 }, "11": { home: 1600, desk: 1100 }, "12": { home: 850, desk: 500 },
      "13": { home: 800, desk: 500 }, "14": { home: 850, desk: 450 }, "15": { home: 700, desk: 450 }, "16": { home: 600, desk: 400 },
      "17": { home: 900, desk: 550 }, "18": { home: 750, desk: 450 }, "19": { home: 750, desk: 450 }, "20": { home: 850, desk: 500 },
      "21": { home: 800, desk: 450 }, "22": { home: 800, desk: 450 }, "23": { home: 800, desk: 450 }, "24": { home: 850, desk: 450 },
      "25": { home: 750, desk: 450 }, "26": { home: 700, desk: 450 }, "27": { home: 800, desk: 450 }, "28": { home: 800, desk: 450 },
      "29": { home: 800, desk: 500 }, "30": { home: 950, desk: 600 }, "31": { home: 750, desk: 450 }, "32": { home: 1100, desk: 700 },
      "33": { home: 1500, desk: 1100 }, "34": { home: 750, desk: 450 }, "35": { home: 450, desk: 300 }, "36": { home: 850, desk: 450 },
      "37": { home: 1500, desk: 950 }, "38": { home: 800, desk: 500 }, "39": { home: 950, desk: 600 }, "40": { home: 850, desk: 500 },
      "41": { home: 850, desk: 500 }, "42": { home: 600, desk: 450 }, "43": { home: 850, desk: 450 }, "44": { home: 800, desk: 450 },
      "45": { home: 1100, desk: 600 }, "46": { home: 850, desk: 450 }, "47": { home: 950, desk: 550 }, "48": { home: 800, desk: 450 },
      "49": { home: 1400, desk: 750 }, "51": { home: 950, desk: 550 }, "52": { home: 1300, desk: 800 }, "53": { home: 1500, desk: 1100 },
      "55": { home: 950, desk: 600 }, "56": { home: 2200, desk: 1550 }, "57": { home: 950, desk: 700 }, "58": { home: 1000, desk: 700 }
    };

    const wilayasList = [
      { code: "01", name: "أدرار" }, { code: "02", name: "الشلف" }, { code: "03", name: "الأغواط" }, { code: "04", name: "أم البواقي" },
      { code: "05", name: "باتنة" }, { code: "06", name: "بجاية" }, { code: "07", name: "بسكرة" }, { code: "08", name: "بشار" },
      { code: "09", name: "البليدة" }, { code: "10", name: "البويرة" }, { code: "11", name: "تمنراست" }, { code: "12", name: "تبسة" },
      { code: "13", name: "تلمسان" }, { code: "14", name: "تيارت" }, { code: "15", name: "تيزي وزو" }, { code: "16", name: "الجزائر" },
      { code: "17", name: "الجلفة" }, { code: "18", name: "جيجل" }, { code: "19", name: "سطيف" }, { code: "20", name: "سعيدة" },
      { code: "21", name: "سكيكدة" }, { code: "22", name: "سيدي بلعباس" }, { code: "23", name: "عنابة" }, { code: "24", name: "قالمة" },
      { code: "25", name: "قسنطينة" }, { code: "26", name: "المدية" }, { code: "27", name: "مستغانم" }, { code: "28", name: "المسيلة" },
      { code: "29", name: "معسكر" }, { code: "30", name: "ورقلة" }, { code: "31", name: "وهران" }, { code: "32", name: "البيض" },
      { code: "33", name: "إليزي" }, { code: "34", name: "برج بوعريريج" }, { code: "35", name: "بومرداس" }, { code: "36", name: "الطارف" },
      { code: "37", name: "تندوف" }, { code: "38", name: "تسمسيلت" }, { code: "39", name: "الوادي" }, { code: "40", name: "خنشلة" },
      { code: "41", name: "سوق أهراس" }, { code: "42", name: "تيبازة" }, { code: "43", name: "ميلة" }, { code: "44", name: "عين الدفلى" },
      { code: "45", name: "النعامة" }, { code: "46", name: "عين تموشنت" }, { code: "47", name: "غرداية" }, { code: "48", name: "غليزان" },
      { code: "49", name: "تيميمون" }, { code: "50", name: "برج باجي مختار" }, { code: "51", name: "أولاد جلال" }, { code: "52", name: "بني عباس" },
      { code: "53", name: "عين صالح" }, { code: "54", name: "عين قزام" }, { code: "55", name: "تقرت" }, { code: "56", name: "جانت" },
      { code: "57", name: "المغير" }, { code: "58", name: "المنيعة" }
    ];

    const NEW_WILAYAS_COMMUNES = {
      "49": ["تيميمون", "أولاد سعيد", "أنزاغمير", "أوقروت", "دلدول", "المطارفة", "شروين", "طالمين", "أولاد عيسى", "تينركوك"],
      "50": ["برج باجي مختار", "تيمياوين"],
      "51": ["أولاد جلال", "سيدي خالد", "الدوسن", "الشعيبة", "البسباس", "رأس الميعاد"],
      "52": ["بني عباس", "أقلي", "الواتة", "كرزاز", "أولاد خضير", "تبلبلة", "تامترت", "بني يخلف", "تيمودي", "قصابي"],
      "53": ["عين صالح", "إن غار", "فقارة الزاوية"],
      "54": ["عين قزام", "تين زواتين"],
      "55": ["توقرت", "النزلة", "تبسبست", "الزاوية العابدية", "تماسين", "بلدة عمر", "المقارين", "سيدي سليمان", "الطيبات", "بن ناصر", "المنقر", "الحجيرة", "العالية", "البرمة"],
      "56": ["جانت", "برج الحواس"],
      "57": ["المغير", "أم الطيور", "سطيل", "سيدي خليل", "جامعة", "سيدي عمران", "تندلة", "مرارة"],
      "58": ["المنيعة", "حاسي القارة", "حاسي الفحل"]
    };

    const REVIEW_IMG_PREFIX = 'REVIEW::';

    let liveProducts = [];
    let currentProduct = null;
    let selectedImageIndex = 0;
    let allCommunesData = [];
    let isAdminLoggedIn = false;
    let logoClicks = 0;
    let logoTimer = null;
    let editingProductId = null;
    let currentUploadedImages = [];
    let currentUploadedReviewImages = [];
    let currentAdminColors = ['أزرق جينز', 'أزرق ليل'];
    let currentDisabledVariants = [];

    let selectedBundleQty = 1;
    let bundleSelections = [];

    let allOrdersList = [];
    let activeOrderFilter = 'today';
    let ordersSortAsc = false;
    let ordersSearchQuery = '';
    let ordersRealtimeSubscribed = false;

    window.addEventListener('DOMContentLoaded', async () => {
      populateWilayas();
      const qs = new URLSearchParams(window.location.search);
      const adProductId = qs.get('p') || qs.get('product');
      if (adProductId) await openAdProductFast(adProductId);
      await loadLiveProducts();
      checkAdminParam();
      lucide.createIcons();
    });

    function parseProductMetadataFromColors(rawColorsField) {
      const str = String(rawColorsField || 'أزرق جينز, أزرق ليل');
      let cleanColors = str;
      let disabled = [];
      let discountPct = 0;
      let bundleConfig = { enabled: false, unitLabel: 'قطعة', price2: 0, price3: 0 };

      const metaMarker = '||META:';
      const disabledMarker = '||DISABLED:';

      if (cleanColors.includes(metaMarker)) {
        const parts = cleanColors.split(metaMarker);
        cleanColors = parts[0];
        try {
          const metaObj = JSON.parse(parts[1]);
          if (Array.isArray(metaObj.disabled)) disabled = metaObj.disabled;
          if (metaObj.discountPct) discountPct = parseInt(metaObj.discountPct) || 0;
          if (metaObj.bundle && metaObj.bundle.enabled) {
            bundleConfig = {
              enabled: true,
              unitLabel: metaObj.bundle.unitLabel || 'قطعة',
              price2: parseInt(metaObj.bundle.price2) || 0,
              price3: parseInt(metaObj.bundle.price3) || 0
            };
          }
        } catch (e) {}
      } else if (cleanColors.includes(disabledMarker)) {
        const parts = cleanColors.split(disabledMarker);
        cleanColors = parts[0];
        try {
          disabled = JSON.parse(parts[1]) || [];
        } catch (e) {}
      }

      return {
        cleanColors: cleanColors.trim(),
        disabled: Array.isArray(disabled) ? disabled : [],
        discountPct,
        bundleConfig
      };
    }

    

    // القفطان القبائلي: إضافات خاصة بصفحتو (زر «ما نعرفش مقاسي»، آراء فوق الاستمارة، الواتساب، البلدية ماشي إجبارية)
    const CAFTAN_ID = 'ae19bf5b-015d-4bc8-b5a8-cbb3116debcd';
    const SIZE_UNKNOWN = 'ما تعرفش المقاس';
    const STORE_WA = '213542634573';
    const CAFTAN_TOP_REVIEWS = ['/img/caftan-kabyle/avis-8.jpg', '/img/caftan-kabyle/avis-6.jpg', '/img/caftan-kabyle/avis-7.jpg'];
    function isCaftanProduct(prod) { return !!prod && String(prod.id) === CAFTAN_ID; }
    // فيديو القفطان: الثاني في الصور (نفس الملف الأصلي، بلا ما ننقصو الجودة)
    const CAFTAN_VIDEO = '/img/caftan-kabyle/video-yennayer.mp4';
    const CAFTAN_VIDEO_POSTER = '/img/caftan-kabyle/video-yennayer-poster.jpg';
    const CAFTAN_VIDEO_THUMB = '/img/thumbs/caftan-kabyle/video-yennayer-poster.jpg';
    const VIDEO_TOKEN = 'VIDEO::' + CAFTAN_VIDEO;
    function isVideoMedia(src) { return String(src || '').startsWith('VIDEO::'); }
    // فيديو القفطان بين صور صفحة الشراء: فريد طلب ينحّاوه (31/12). true باش يرجع
    const SHOW_CAFTAN_VIDEO_IN_GALLERY = false;
    function galleryMedia(images) {
      if (!SHOW_CAFTAN_VIDEO_IN_GALLERY) return (images || []).filter(x => !isVideoMedia(x));
      if (!isCaftanProduct(currentProduct) || !images || images.length < 1 || images.some(isVideoMedia)) return images;
      return [images[0], VIDEO_TOKEN].concat(images.slice(1));
    }
    // رقم الصورة في قائمة الصور → رقمها في المعرض (بعد ما زدنا الفيديو)
    function mediaIndex(i) { return (SHOW_CAFTAN_VIDEO_IN_GALLERY && isCaftanProduct(currentProduct) && i >= 1) ? i + 1 : i; }
    // الزبونة اللي دخلت مباشرة لصفحة القفطان (من الإعلان) ما تشوفش زر الإغلاق
    let soloEntryId = (() => { try { const q = new URLSearchParams(window.location.search); return q.get('p') || q.get('product') || null; } catch (e) { return null; } })();
    // نص زر الطلب: فيه السعر والمدة (بلا «+ التوصيل»)
    function orderBtnHtml() {
      if (currentProduct) {
        const p = getCurrentBundleItemsPrice();
        return `<span class="kb-btn-main">تأكيد الطلب</span><span class="kb-btn-sub">${p.toLocaleString('ar-DZ')} دج · توصيل سريع</span>`;
      }
      return `<span>تأكيد الطلب – الدفع عند الاستلام</span><i data-lucide="check-circle" class="w-5 h-5 shrink-0"></i>`;
    }
    function paintOrderBtn(btn) {
      if (!btn) return;
      btn.innerHTML = orderBtnHtml();
      btn.classList.toggle('kb-btn-2l', !!currentProduct);
      if (window.lucide) lucide.createIcons();
    }
    function communeIsRequired() { return !isCaftanProduct(currentProduct); }

    function isVariantAvailable(product, color, size) {
      if (size === SIZE_UNKNOWN) return true;
      if (!product || !product.disabledVariants || product.disabledVariants.length === 0) return true;
      return !product.disabledVariants.includes(`${color}||${size}`);
    }

    function checkDirectProductLink() {
      const urlParams = new URLSearchParams(window.location.search);
      const prodId = urlParams.get('p') || urlParams.get('product');
      if (prodId) {
        soloEntryId = String(prodId);
        setTimeout(() => { openProductModal(prodId); }, 350);
      }
    }

    

    function checkAdminParam() {
      const urlParams = new URLSearchParams(window.location.search);
      if (urlParams.get('admin') === '1' || window.location.hash === '#admin') {
        window.location.href = '/admin.html';
      }
    }

    function handleSecretLogoClicks() {
      logoClicks++;
      clearTimeout(logoTimer);
      logoTimer = setTimeout(() => { logoClicks = 0; }, 1500);
      if (logoClicks >= 5) {
        logoClicks = 0;
        window.location.href = '/admin.html';
      }
    }

    function mapProductRow(p) {
      const parsed = parseProductMetadataFromColors(p.colors);
      const hasFull = Array.isArray(p.images);
      const rawImages = hasFull && p.images.length > 0 ? p.images : (p.image_url ? [p.image_url] : []);
      const productImages = rawImages.filter(img => typeof img === 'string' && !img.startsWith(REVIEW_IMG_PREFIX));
      const reviewImages = rawImages
        .filter(img => typeof img === 'string' && img.startsWith(REVIEW_IMG_PREFIX))
        .map(img => img.slice(REVIEW_IMG_PREFIX.length))
        .slice(0, 6);

      return {
        id: p.id,
        title: p.name,
        titleFr: p.title_fr || '',
        price: p.price,
        oldPrice: p.old_price || '',
        category: p.category || 'women',
        isSale: p.is_sale || false,
        isBest: p.is_best || false,
        sizes: p.sizes || '38, 40, 42',
        colors: parsed.cleanColors,
        disabledVariants: parsed.disabled,
        discountPct: parsed.discountPct,
        bundleConfig: parsed.bundleConfig,
        description: p.description || '',
        images: productImages,
        reviewImages: reviewImages,
        fullLoaded: hasFull
      };
    }

    async function ensureFullProduct(id) {
      const idx = liveProducts.findIndex(p => p.id == id);
      if (idx > -1 && liveProducts[idx].fullLoaded) return liveProducts[idx];
      try {
        // القطعة اللي جات من رابط الإعلان طلبناها من البداية (في index.html)
        let data = null;
        if (window.__lpAdProd && window.__lpAdId == id) {
          data = await window.__lpAdProd;
          window.__lpAdProd = null;
        }
        if (!data) ({ data } = await db.from('products').select('*').eq('id', id).maybeSingle());
        if (!data) return idx > -1 ? liveProducts[idx] : null;
        const full = mapProductRow(data);
        if (idx > -1) liveProducts[idx] = full; else liveProducts.push(full);
        return full;
      } catch (e) {
        return idx > -1 ? liveProducts[idx] : null;
      }
    }

    async function openAdProductFast(id) {
      try {
        const prod = await ensureFullProduct(id);
        if (prod) openProductModal(prod.id);
      } finally {
        // الرئيسية ترجع تبان من تحت صفحة الشراء (ولا بلاصتها إذا القطعة ما لقيناهاش)
        if (window.lpAdShown) window.lpAdShown();
      }
    }

    async function loadLiveProducts() {
      const isAdmin = false;
      const cols = isAdmin ? '*' : 'id,name,title_fr,price,old_price,category,is_sale,is_best,sizes,colors,description,image_url,created_at';
      try {
        const { data, error } = await db.from('products').select(cols).order('created_at', { ascending: false });
        if (!error && data && data.length > 0) {
          const opened = (currentProduct && currentProduct.fullLoaded) ? currentProduct : null;
          liveProducts = data.map(mapProductRow).map(p => (opened && p.id == opened.id) ? opened : p);
          try {
            localStorage.setItem('laperla_custom_products', JSON.stringify(
              liveProducts.map(p => ({ ...p, images: p.images.slice(0, 1), reviewImages: [], fullLoaded: false }))
            ));
          } catch (e) {}
        } else {
          liveProducts = JSON.parse(localStorage.getItem('laperla_custom_products') || '[]');
        }
      } catch (e) {
        try {
          liveProducts = JSON.parse(localStorage.getItem('laperla_custom_products') || '[]');
        } catch (_) {
          liveProducts = [];
        }
      }

      renderProducts(liveProducts);
      updateProductsSchema(liveProducts);
    }

    function updateProductsSchema(list) {
      try {
        const items = (list || []).slice(0, 30).map((p, i) => {
          const imgs = (p.images || []).filter(u => typeof u === 'string' && /^https?:\/\//.test(u));
          const price = parseInt(p.price);
          if (!p.title || !price) return null;
          return {
            "@type": "ListItem",
            "position": i + 1,
            "item": {
              "@type": "Product",
              "name": p.title + (p.titleFr ? ' - ' + p.titleFr : ''),
              "image": imgs.slice(0, 4),
              "description": (p.description || p.title).toString().slice(0, 300),
              "brand": { "@type": "Brand", "name": "la Pérla" },
              "offers": {
                "@type": "Offer",
                "url": "https://lap-rla.vercel.app/#collection",
                "priceCurrency": "DZD",
                "price": String(price),
                "availability": "https://schema.org/InStock",
                "itemCondition": "https://schema.org/NewCondition"
              }
            }
          };
        }).filter(Boolean);
        if (!items.length) return;
        let tag = document.getElementById('products-jsonld');
        if (!tag) {
          tag = document.createElement('script');
          tag.type = 'application/ld+json';
          tag.id = 'products-jsonld';
          document.head.appendChild(tag);
        }
        tag.textContent = JSON.stringify({ "@context": "https://schema.org", "@type": "ItemList", "itemListElement": items });
      } catch (e) {}
    }

    function filterCategory(cat) {
      document.querySelectorAll('.cat-pill').forEach(btn => btn.classList.remove('is-on'));
      const activeBtn = document.getElementById(`cat-${cat}`);
      if (activeBtn) activeBtn.classList.add('is-on');

      const nm = (p) => String(p.title || '') + ' ' + String(p.titleFr || '');
      if (cat === 'all') renderProducts(liveProducts);
      else if (cat === 'women') renderProducts(liveProducts.filter(p => p.category === 'women'));
      else if (cat === 'kids') renderProducts(liveProducts.filter(p => p.category === 'kids'));
      else if (cat === 'caftan') renderProducts(liveProducts.filter(p => /قفطان|caftan/i.test(nm(p))));
      else if (cat === 'jean') renderProducts(liveProducts.filter(p => /جين|jean/i.test(nm(p)) && !/طقم|ensemble/i.test(nm(p))));
      else if (cat === 'sets') renderProducts(liveProducts.filter(p => /طقم|ensemble/i.test(nm(p))));
      else if (cat === 'sales') renderProducts(liveProducts.filter(p => p.isSale || p.category === 'sales' || (p.discountPct && p.discountPct > 0)));
      else if (cat === 'bestsellers') renderProducts(liveProducts.filter(p => p.isBest || p.category === 'bestsellers'));
    }

    const escAttr = (v) => String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/'/g, '&#39;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const escHtml = (v) => String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

    function renderProducts(list) {
      const container = document.getElementById('products-grid');
      if (list.length === 0) {
        container.innerHTML = `<p class="iv-muted" style="grid-column:1/-1;text-align:center;padding:40px 0">ما كاين حتى قطعة في هاذ القسم ضرك.</p>`;
        return;
      }
      container.innerHTML = list.map((prod, idx) => {
        const coverImg = (prod.images && prod.images.length > 0) ? prod.images[0] : '/img/home/caftan-blanc.jpg';
        const discountPct = parseInt(prod.discountPct) || 0;
        const hasBundle = prod.bundleConfig && prod.bundleConfig.enabled;
        const oldNum = parseInt(String(prod.oldPrice || '').replace(/[^0-9]/g, ''), 10);
        return `
        <div class="iv-card" onclick="openProductModal('${prod.id}')">
          <div class="iv-card-img">
            <img src="${coverImg}"${lpSlideSet(coverImg) ? ` srcset="${lpSlideSet(coverImg)}" sizes="(max-width: 480px) 50vw, 300px" onerror="if(this.srcset){this.removeAttribute('srcset')}"` : ''} alt="${escAttr(prod.title)}${prod.titleFr ? ' - ' + escAttr(prod.titleFr) : ''} | la Pérla" loading="${idx < 4 && !window.__lpAdId ? 'eager' : 'lazy'}" decoding="async">
            ${discountPct > 0 ? `<span class="iv-badge" dir="ltr">-${discountPct}%</span>` : (prod.isSale ? `<span class="iv-badge">Promo</span>` : '')}
            ${hasBundle ? `<span class="iv-badge-bundle">عرض الزوج</span>` : ''}
          </div>
          <h3 class="iv-card-name">${escHtml(prod.title)}</h3>
          <div class="iv-card-price">
            <b>${parseInt(prod.price).toLocaleString('ar-DZ')} دج</b>
            ${oldNum ? `<s>${oldNum.toLocaleString('ar-DZ')} دج</s>` : (prod.oldPrice ? `<s>${escHtml(prod.oldPrice)}</s>` : '')}
          </div>
          <div class="lpf-dots">${getProductColorsArray(prod).slice(0, 5).map(c => `<i style="background:${colorToHex(c)}" title="${escAttr(c)}"></i>`).join('')}</div>
          <button type="button" class="iv-card-btn">اطلبي الآن</button>
        </div>
      `}).join('');
      if (window.lucide) lucide.createIcons();
    }

    function populateWilayas() {
      const select = document.getElementById('order-wilaya');
      select.innerHTML = '<option value="">الولاية</option>';
      wilayasList.forEach(w => {
        const opt = document.createElement('option');
        opt.value = w.code;
        opt.textContent = `${w.code} - ${w.name}`;
        select.appendChild(opt);
      });
    }

    // ملف البلديات محفوظ في موقعنا (communes.json). إذا ما تحمّلش نجربو الرابط القديم، وكل محاولة عندها 8 ثواني برك
    const COMMUNES_SOURCES = [
      '/communes.json',
      'https://cdn.jsdelivr.net/gh/AbderrahmeneDZ/Wilaya-Of-Algeria@master/Commune_Of_Algeria.json'
    ];

    function fetchJsonWithTimeout(url, ms) {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), ms);
      return fetch(url, { signal: ctrl.signal })
        .then(res => { if (!res.ok) throw new Error('http ' + res.status); return res.json(); })
        .finally(() => clearTimeout(timer));
    }

    let communesPromise = null;
    function fetchCommunesData() {
      if (!communesPromise) {
        communesPromise = (async () => {
          for (const url of COMMUNES_SOURCES) {
            try {
              const data = await fetchJsonWithTimeout(url, 8000);
              if (Array.isArray(data) && data.length > 0) { allCommunesData = data; return; }
            } catch (e) {}
          }
          communesPromise = null; // نعاودو نجربو في المرة الجاية
        })();
      }
      return communesPromise;
    }

    // إذا ما كانتش قائمة البلديات، الزبونة تكتب البلدية بيدها بلاصة ما يتحبس الطلب
    function setCommuneTextMode(on) {
      const communeSelect = document.getElementById('order-commune');
      const communeText = document.getElementById('order-commune-text');
      if (!communeSelect || !communeText) return;
      communeSelect.style.display = on ? 'none' : '';
      communeSelect.required = !on && communeIsRequired();
      communeText.style.display = on ? '' : 'none';
      communeText.required = on && communeIsRequired();
      if (!on) communeText.value = '';
    }

    function getSelectedCommune() {
      const communeText = document.getElementById('order-commune-text');
      if (communeText && communeText.style.display !== 'none') return communeText.value.trim();
      return document.getElementById('order-commune').value;
    }

    async function onWilayaChange() {
      const wilayaCode = document.getElementById('order-wilaya').value;
      if (wilayaCode) trackStep('wilaya');
      const communeSelect = document.getElementById('order-commune');
      setCommuneTextMode(false);
      communeSelect.innerHTML = '<option value="">البلدية</option>';

      // سعر التوصيل يبان دغيا كي تختار الولاية، ما يستناش تحميل البلديات
      calculateShippingCost();

      if (!wilayaCode) { return; }
      if (!NEW_WILAYAS_COMMUNES[wilayaCode] && allCommunesData.length === 0) {
        communeSelect.innerHTML = '<option value="">جاري التحميل...</option>';
        await fetchCommunesData();
        if (document.getElementById('order-wilaya').value !== wilayaCode) return;
        communeSelect.innerHTML = '<option value="">البلدية</option>';
      }

      if (NEW_WILAYAS_COMMUNES[wilayaCode]) {
        NEW_WILAYAS_COMMUNES[wilayaCode].forEach(c => {
          const opt = document.createElement('option');
          opt.value = c;
          opt.textContent = c;
          communeSelect.appendChild(opt);
        });
      } else {
        const codeNum = parseInt(wilayaCode);
        const filtered = allCommunesData.filter(c => parseInt(c.wilaya_id) === codeNum);

        if (filtered.length > 0) {
          filtered.forEach(c => {
            const opt = document.createElement('option');
            opt.value = c.ar_name || c.name;
            opt.textContent = c.ar_name || c.name;
            communeSelect.appendChild(opt);
          });
        } else {
          // القائمة ما تحمّلتش: الزبونة تكتب بلديتها بيدها
          setCommuneTextMode(true);
        }
      }

      calculateShippingCost();
    }

    function getProductColorsArray(prod) {
      let rawColors = prod.colors || 'أزرق جينز, أزرق ليل';
      rawColors = rawColors.replace(/[+\/\n|]/g, ',');
      return rawColors.split(',').map(c => c.trim()).filter(c => c.length > 0);
    }

    function getProductSizesArray(prod) {
      return (prod.sizes || '38, 40, 42, 44').split(',').map(s => s.trim()).filter(s => s.length > 0);
    }

    // الزبونة هي اللي تختار مقاسها (إذا كاين غير مقاس واحد يتحط وحدو)
    function startPair(prod) {
      const p = getFirstValidPair(prod);
      return { color: p.color, size: getProductSizesArray(prod).length > 1 ? '' : p.size };
    }
    function sizeMissing() { return bundleSelections.some(s => !s.size); }

    function getFirstValidPair(prod) {
      const colors = getProductColorsArray(prod);
      const sizes = getProductSizesArray(prod);
      for (const c of colors) {
        for (const s of sizes) {
          if (isVariantAvailable(prod, c, s)) return { color: c, size: s };
        }
      }
      return { color: colors[0] || 'افتراضي', size: sizes[0] || '38' };
    }

    function showVariantNotice(msg) {
      const box = document.getElementById('variant-availability-notice');
      const txt = document.getElementById('variant-notice-text');
      if (!msg) {
        box.classList.add('hidden');
        txt.textContent = '';
        return;
      }
      txt.textContent = msg;
      box.classList.remove('hidden');
      lucide.createIcons();
    }

    function renderModalProductReviews(reviewImgs) {
      const section = document.getElementById('modal-reviews-section');
      const grid = document.getElementById('modal-review-screenshots-grid');

      // صفحة القفطان: الآراء تبان غير فوق الاستمارة (الزوج اللي فيهم صورة القفطان)، نحّينا القائمة اللي تحت
      if (!Array.isArray(reviewImgs) || reviewImgs.length === 0 || isCaftanProduct(currentProduct)) {
        section.classList.add('hidden');
        grid.innerHTML = '';
        return;
      }

      section.classList.remove('hidden');
      grid.innerHTML = reviewImgs.slice(0, 6).map((src, idx) => `
        <div onclick="openReviewLightbox('${src}')" class="relative aspect-[3/4] rounded-xl overflow-hidden border border-[#ECECEC] cursor-pointer bg-white shadow-sm group transition">
          <img src="${src}"${lpSlideSet(src) ? ` srcset="${lpSlideSet(src)}" sizes="${i === 0 ? '(max-width: 820px) 100vw, 600px' : '(max-width: 480px) 50vw, 240px'}" onerror="if(this.srcset){this.removeAttribute('srcset')}"` : ''} alt="رأي زبونة رقم ${idx + 1}" loading="lazy" decoding="async" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300">
          <div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-1.5 flex items-center justify-between text-white text-[10px] font-bold">
            <span>رأي #${idx + 1}</span>
            <i data-lucide="zoom-in" class="w-3.5 h-3.5 text-laperla-gold"></i>
          </div>
        </div>
      `).join('');
      lucide.createIcons();
    }

    function openReviewLightbox(src) {
      const lightbox = document.getElementById('review-lightbox-modal');
      document.getElementById('review-lightbox-img').src = src;
      lightbox.classList.remove('hidden');
      lucide.createIcons();
    }

    function closeReviewLightbox() {
      document.getElementById('review-lightbox-modal').classList.add('hidden');
    }

    // اختيار العرض (فريد، 29/12، التصميم 2): شريط «عرض قطعتين و توفير ... دج» فوق «الكمية» مع − و +
    function bundleMaxQty(cfg) {
      if (!cfg || !cfg.enabled) return 1;
      if (cfg.price3 && cfg.price3 > 0) return 3;
      if (cfg.price2 && cfg.price2 > 0) return 2;
      return 1;
    }

    // اختيار العرض «التصميم 3 بالخطوات» (فريد، 30/12): بطاقات «قطعة وحدة» و«قطعتين ★ الأكثر طلبا» جنب بعضاهم
    function lpSetStepsSub(hasOffer) {
      const sub = document.getElementById('lp-sf-sub');
      if (sub) sub.textContent = hasOffer ? '3 خطوات برك وتوصلك الطلبية' : 'زوج خطوات برك وتوصلك الطلبية';
    }

    function renderModalBundleSelector() {
      const section = document.getElementById('modal-bundle-section');
      const container = document.getElementById('modal-bundle-options');
      if (!currentProduct) return;

      const cfg = currentProduct.bundleConfig;
      const unitPrice = parseInt(currentProduct.price) || 0;

      if (!cfg || !cfg.enabled || (!cfg.price2 && !cfg.price3)) {
        section.classList.add('hidden');
        selectedBundleQty = 1;
        lpSetStepsSub(false);
        return;
      }

      section.classList.remove('hidden');
      lpSetStepsSub(true);
      const qty = selectedBundleQty || 1;
      const oldUnit = parseInt(String(currentProduct.oldPrice || '').replace(/[^0-9]/g, ''), 10) || 0;
      const fmt = n => `${Number(n).toLocaleString('ar-DZ')} دج`;
      const opts = [{ q: 1, name: 'قطعة وحدة', price: unitPrice, old: oldUnit > unitPrice ? oldUnit : 0 }];
      if (cfg.price2 > 0) opts.push({ q: 2, name: 'قطعتين', price: parseInt(cfg.price2), old: unitPrice * 2 });
      if (cfg.price3 > 0) opts.push({ q: 3, name: '3 قطع', price: parseInt(cfg.price3), old: unitPrice * 3 });
      const popQ = cfg.price2 > 0 ? 2 : 3;
      const save2 = cfg.price2 > 0 ? (unitPrice * 2) - cfg.price2 : 0;
      const saveNow = qty > 1 ? (unitPrice * qty) - getCurrentBundleItemsPrice() : 0;
      const note = (qty > 1 && saveNow > 0)
        ? `<div class="lp-offc-note is-on">✓ تفعّل العرض: وفّرتي ${saveNow.toLocaleString('ar-DZ')} دج</div>`
        : (save2 > 0 ? `<div class="lp-offc-note">في القطعتين تربحي ${save2.toLocaleString('ar-DZ')} دج</div>` : '');

      container.innerHTML = `
        <div class="lp-offc" role="radiogroup" aria-label="اختاري العرض">
          ${opts.map(o => `
            <button type="button" role="radio" aria-checked="${o.q === qty}" class="${o.q === qty ? 'is-on' : ''}" onclick="selectBundleQuantity(${o.q})">
              ${o.q === popQ ? '<span class="lp-pop">★ الأكثر طلبا</span>' : ''}
              <span class="lp-rad"></span>
              <span class="lp-o-n">${o.name}</span>
              <span class="lp-o-p">${fmt(o.price)}</span>
              ${o.old > o.price ? `<s>${fmt(o.old)}</s>` : ''}
            </button>`).join('')}
        </div>
        ${note}
      `;
    }

    function selectBundleQuantity(qty) {
      if (!currentProduct) return;
      selectedBundleQty = qty;
      const defaultPair = startPair(currentProduct);

      while (bundleSelections.length < qty) {
        bundleSelections.push({ color: defaultPair.color, size: defaultPair.size });
      }
      if (bundleSelections.length > qty) {
        bundleSelections = bundleSelections.slice(0, qty);
      }

      showVariantNotice('');
      renderModalBundleSelector();
      renderModalVariantSlots();
      calculateShippingCost();
      trackCheckoutForCurrentSelection(qty);
    }

    function colorToHex(name) {
      const n = String(name || '');
      const map = [['أسود','#111111'],['أبيض','#F5F1E6'],['عاجي','#EFE6D0'],['بيج','#D9C29A'],['ذهبي','#D4AF37'],['عنابي','#7B1E2B'],['أحمر','#C62828'],['وردي','#E991B0'],['أخضر','#2E7D32'],['زيتي','#6B6B2E'],['بني','#6D4C2F'],['رمادي','#9E9E9E'],['بنفسجي','#6A3D9A'],['موف','#9C7BB8'],['جينز','#4A6FA5'],['سماوي','#7EC8E3'],['برتقالي','#E07B00'],['أصفر','#F2C230'],['غامق','#1E2A78'],['ليل','#1E2A78'],['أزرق','#2346A0']];
      for (const [k, v] of map) if (n.includes(k)) return v;
      return '#1E2A78';
    }

    function updateModalHeaderColorBadge() {
      if (!bundleSelections || !bundleSelections[0]) return;
      const firstColor = bundleSelections[0].color || '';
      const dotEl = document.getElementById('modal-color-dot');
      const nameEl = document.getElementById('modal-color-name');
      if (dotEl) dotEl.style.background = colorToHex(firstColor);
      if (nameEl) nameEl.textContent = firstColor;
    }

    function renderModalVariantSlots() {
      if (!currentProduct) return;
      const container = document.getElementById('modal-variants-slots-container');
      const prodColors = getProductColorsArray(currentProduct);
      const prodSizes = getProductSizesArray(currentProduct);
      const unitLabel = (currentProduct.bundleConfig && currentProduct.bundleConfig.unitLabel) ? currentProduct.bundleConfig.unitLabel : 'قطعة';
      const isMulti = bundleSelections.length > 1;
      const snVar = document.getElementById('lp-sn-var');
      if (snVar) snVar.textContent = prodColors.length > 1 ? 'اللون والمقاس' : 'المقاس';

      updateModalHeaderColorBadge();

      container.innerHTML = bundleSelections.map((sel, slotIdx) => {
        const slotHeader = isMulti
          ? `<div class="kb-slot-title">${escHtml(unitLabel)} ${slotIdx + 1} — ${escHtml(sel.color)}${sel.size ? ` (${escHtml(sel.size)})` : ''}</div>`
          : '';

        const colorsHtml = prodColors.length > 1
          ? `<div>
               <label class="kb-label">اللون *</label>
               <div class="kb-chips">
                 ${prodColors.map(c => {
                   const isSelected = (c === sel.color);
                   const availInCurrentSize = !sel.size || isVariantAvailable(currentProduct, c, sel.size);
                   const availAnywhere = prodSizes.some(s => isVariantAvailable(currentProduct, c, s));
                   let cls = 'kb-chip ';
                   if (isSelected) cls += 'is-on';
                   else if (!availAnywhere || !availInCurrentSize) cls += 'is-off';
                   return `<button type="button" onclick="onCustomerSelectSlotColor(${slotIdx}, '${escAttr(c)}')" class="${cls}"><span class="kb-dot" style="background:${colorToHex(c)}"></span><span>${escHtml(c)}</span></button>`;
                 }).join('')}
               </div>
             </div>`
          : '';

        const sizesHtml = prodSizes.map(s => {
          const isSelected = (s === sel.size);
          const isAvail = isVariantAvailable(currentProduct, sel.color, s);
          let cls = 'kb-size ';
          if (isSelected && isAvail) cls += 'is-on';
          else if (!isAvail) cls += 'is-off';
          return `<button type="button" onclick="onCustomerSelectSlotSize(${slotIdx}, '${escAttr(s)}')" class="${cls}">${escHtml(s)}</button>`;
        }).join('');

        return `
          <div class="${isMulti ? 'kb-slot' : ''}">
            ${slotHeader}
            ${colorsHtml}
            <div>
              <label class="kb-label">${sel.size ? 'المقاس *' : 'اختاري مقاسك *'}</label>
              <div class="kb-sizes">${sizesHtml}</div>
            </div>
          </div>
        `;
      }).join('');

      const sizeGuide = document.getElementById('kb-size-guide');
      if (sizeGuide) sizeGuide.style.display = prodSizes.some(sz => /^\d{2}$/.test(sz)) ? '' : 'none';

      const allValid = bundleSelections.every(sel => !sel.size || isVariantAvailable(currentProduct, sel.color, sel.size));
      const submitBtn = document.getElementById('submit-order-btn');
      if (!allValid) {
        submitBtn.disabled = true;
        submitBtn.classList.add('opacity-50', 'cursor-not-allowed');
        submitBtn.classList.remove('kb-btn-2l');
        submitBtn.innerHTML = `<span>⚠️ أحد المقاسات المختارة غير متوفر</span>`;
      } else {
        submitBtn.disabled = false;
        submitBtn.classList.remove('opacity-50', 'cursor-not-allowed');
        paintOrderBtn(submitBtn);
      }
      updateWaOrderLink();
      lucide.createIcons();
    }

    // رابط «اطلبي بالواتساب»: الرسالة فيها اللون والمقاس اللي اختارتهم الزبونة
    function updateWaOrderLink() {
      const a = document.getElementById('kb-wa-order');
      if (!a) return;
      // طريق واحد للطلب: الاستمارة برك (فراريد، 26/12)
      a.style.display = 'none'; return;
      const sizeTxt = s => !s ? 'مازال ما اخترتش' : (s === SIZE_UNKNOWN ? 'ما نعرفش مقاسي' : s);
      let msg = 'السلام عليكم، حابة نطلب القفطان القبائلي 🤍';
      if (bundleSelections.length > 1) {
        msg += `\nعرض ${bundleSelections.length} قطع:`;
        bundleSelections.forEach((sel, i) => { msg += `\nقطعة ${i + 1}: اللون ${sel.color} – المقاس ${sizeTxt(sel.size)}`; });
      } else if (bundleSelections[0]) {
        msg += `\nاللون: ${bundleSelections[0].color}\nالمقاس: ${sizeTxt(bundleSelections[0].size)}`;
      }
      a.href = `https://wa.me/${STORE_WA}?text=${encodeURIComponent(msg)}`;
      a.style.display = '';
    }

    // فوق الاستمارة: زوج آراء فيهم صورة القفطان + سطرين على القماش (القفطان برك)
    function renderTopTrust() {
      const box = document.getElementById('kb-trust-top');
      const grid = document.getElementById('kb-trust-reviews');
      if (!box || !grid) return;
      if (!isCaftanProduct(currentProduct)) { box.style.display = 'none'; grid.innerHTML = ''; return; }
      grid.innerHTML = CAFTAN_TOP_REVIEWS.map((src, i) => {
        const set = lpSlideSet(src);
        return `<button type="button"${i === 0 ? ' class="lp-rev-top"' : ''} onclick="openReviewLightbox('${src}')" aria-label="رأي زبونة على القفطان ${i + 1}"><img src="${src}"${set ? ` srcset="${set}" sizes="(max-width: 480px) 50vw, 240px" onerror="if(this.srcset){this.removeAttribute('srcset')}"` : ''} alt="رأي زبونة على القفطان القبائلي" loading="lazy" decoding="async"></button>`;
      }).join('');
      box.style.display = '';
    }

    // البلدية: في صفحة القفطان ماشي إجبارية، المسيّرة تكملها في المكالمة
    function applyCommuneRule() {
      const req = communeIsRequired();
      const sel = document.getElementById('order-commune');
      const txt = document.getElementById('order-commune-text');
      const lbl = document.getElementById('order-commune-label');
      const hint = document.getElementById('order-commune-hint');
      if (sel) sel.required = req && sel.style.display !== 'none';
      if (txt) txt.required = req && txt.style.display !== 'none';
      if (lbl) lbl.innerHTML = req ? 'البلدية <i class="lp-req">*</i>' : 'البلدية';
      if (hint) hint.style.display = req ? 'none' : '';
    }

    // كي تختار الزبونة لون: نوريو الصورة اللي فيها القطعة كاملة بهاذ اللون (حسب اسم الصورة: blanc / noir ...)
    let colorPickedForImage = null;
    function colorImageIndex(prod, color) {
      const imgs = (prod && prod.images) || [];
      const c = String(color || '').toLowerCase();
      let tokens = [];
      if (/أسود|اسود|أكحل|noir|black/.test(c)) tokens = ['noir', 'black'];
      else if (/أبيض|ابيض|blanc|white/.test(c)) tokens = ['blanc', 'white'];
      else tokens = (c.match(/[a-z]{3,}/g) || []);
      if (!tokens.length) return -1;
      return imgs.findIndex(src => {
        const file = String(src || '').split('?')[0].split('/').pop().toLowerCase();
        return tokens.some(t => file.includes(t));
      });
    }
    function showColorImage(color) {
      colorPickedForImage = color;
      const idx = colorImageIndex(currentProduct, color);
      if (idx < 0) return;
      switchModalGalleryImage(mediaIndex(idx));
      // كي تتحل الصفحة توّا، المعرض يرجع للصورة الأولى في الفريم الجاي: نعاودو نحطو صورة اللون من بعدو
      requestAnimationFrame(() => requestAnimationFrame(() => {
        if (colorPickedForImage !== color || !currentProduct) return;
        const imgs = galleryMedia(currentProduct.images || []);
        const i2 = mediaIndex(colorImageIndex(currentProduct, color));
        const track = document.getElementById('modal-slides');
        if (i2 > -1 && track && Math.round(Math.abs(track.scrollLeft) / (track.clientWidth || 1)) !== i2) {
          setActiveSlideUI(imgs, i2);
          scrollSlidesTo(i2, false);
        }
      }));
    }

    function onCustomerSelectSlotColor(slotIdx, color) {
      if (!currentProduct || !bundleSelections[slotIdx]) return;
      showColorImage(color);
      const prodSizes = getProductSizesArray(currentProduct);
      const currentSize = bundleSelections[slotIdx].size;

      if (!currentSize || isVariantAvailable(currentProduct, color, currentSize)) {
        bundleSelections[slotIdx].color = color;
        showVariantNotice('');
        renderModalVariantSlots();
        return;
      }

      const firstAvailSize = prodSizes.find(s => isVariantAvailable(currentProduct, color, s));
      if (firstAvailSize) {
        bundleSelections[slotIdx].color = color;
        bundleSelections[slotIdx].size = firstAvailSize;
        showVariantNotice(`مقاس (${currentSize}) غير متوفر في لون (${color})، تم تحديد المقاس المتوفر (${firstAvailSize}) تلقائياً.`);
        renderModalVariantSlots();
      } else {
        showVariantNotice(`عذراً، جميع مقاسات لون (${color}) غير متوفرة حالياً.`);
      }
    }

    var addToCartTrackedFor = null;
    function trackAddToCartOnce() {
      try {
        if (!currentProduct || addToCartTrackedFor === currentProduct.id) return;
        addToCartTrackedFor = currentProduct.id;
        const qty = selectedBundleQty || 1;
        trackPixelEvent('AddToCart', {
          value: Number(getCurrentBundleItemsPrice()) || Number(currentProduct.price) || 0,
          currency: 'DZD',
          content_name: String(currentProduct.title || ''),
          content_ids: [String(currentProduct.id)],
          content_type: 'product',
          num_items: qty
        });
      } catch (e) {}
    }

    function onCustomerSelectSlotSize(slotIdx, size) {
      if (!currentProduct || !bundleSelections[slotIdx]) return;
      trackAddToCartOnce();
      const prodColors = getProductColorsArray(currentProduct);
      const prodSizes = getProductSizesArray(currentProduct);
      const currentColor = bundleSelections[slotIdx].color;

      if (isVariantAvailable(currentProduct, currentColor, size)) {
        bundleSelections[slotIdx].size = size;
        showVariantNotice('');
        renderModalVariantSlots();
        return;
      }

      logSoldOutTap(currentProduct, currentColor, size);

      const altColor = prodColors.find(c => isVariantAvailable(currentProduct, c, size));
      if (altColor) {
        bundleSelections[slotIdx].color = altColor;
        bundleSelections[slotIdx].size = size;
        showVariantNotice(`مقاس (${size}) غير متوفر في لون (${currentColor})، وهو متوفر في لون (${altColor}) — تم التبديل تلقائياً.`);
        renderModalVariantSlots();
      } else {
        const availableSizesInColor = prodSizes.filter(s => isVariantAvailable(currentProduct, currentColor, s));
        if (availableSizesInColor.length > 0) {
          showVariantNotice(`مقاس (${size}) نفد من المخزون بالكامل. المقاسات المتوفرة حالياً: ${availableSizesInColor.join(' ، ')}`);
        } else {
          showVariantNotice(`عذراً، هذا المقاس غير متوفر حالياً.`);
        }
      }
    }

    // الصور المصغرة: نسخة خفيفة من /img/thumbs/ للصور اللي في الموقع
    function thumbUrl(src) {
      // صور التخزين: مصغّرة خفيفة للشريط تحت الصورة (بلا ما نتمسّو الأصل)
      if (window.LP_SUPA_IMG && window.LP_SUPA_IMG.test(String(src || ''))) return window.lpOpt(src, 256);
      const m = String(src || '').match(/^(?:https?:\/\/lap-rla\.vercel\.app)?\/img\/(.+\.(?:jpe?g|png|webp))$/i);
      if (!m || m[1].startsWith('thumbs/')) return src;
      // صور القفطان والواجهة عندها مصغّرات WebP خفاف بزاف
      if (/^(caftan-kabyle|home)\/[^\/]+\.jpe?g$/i.test(m[1])) return '/img/thumbs/' + m[1].replace(/\.jpe?g$/i, '.webp');
      return '/img/thumbs/' + m[1].replace(/\.(?:png|webp)$/i, '.jpg');
    }

    function getCurrentBundleItemsPrice() {
      if (!currentProduct) return 0;
      const unitPrice = parseInt(currentProduct.price) || 0;
      const cfg = currentProduct.bundleConfig;
      if (cfg && cfg.enabled) {
        if (selectedBundleQty === 2 && cfg.price2 > 0) return parseInt(cfg.price2);
        if (selectedBundleQty === 3 && cfg.price3 > 0) return parseInt(cfg.price3);
      }
      return unitPrice * selectedBundleQty;
    }

    // مطابقة الإعلان مع صفحة الشراء: نفس كلمات الإعلان تظهر أعلى النافذة
    const AD_MATCH = {
      'ae19bf5b-015d-4bc8-b5a8-cbb3116debcd': {
        title: '💛 زيني فرحة يناير بقطعة من تراثنا الأصيل 💚',
        sub: ''
      }
    };

    // إضافات خاصة بكل قطعة في الوصف: عنوان كبير ووصف بالفرنسية
    const PRODUCT_EXTRA = {
      'ae19bf5b-015d-4bc8-b5a8-cbb3116debcd': {
        heading: '💙 Caftan 💚 kabyle 2027',
        descFr: "✨ Caftan kabyle : l'authenticité du patrimoine, l'élégance en plus ✨\n\n🌸 Les détails :\n\n- Tissu : Maserati doux et fluide, qui tombe bien et se froisse peu. Disponible en blanc et en noir.\n- Col : col montant court, ouvert au centre en petit V.\n- Devant : une large bande de galon kabyle du col jusqu'en bas, avec des motifs amazighs dorés et bronze, des touches d'orange, de jaune et de vert, et des bords en dents de scie.\n- Manches : larges et évasées, ornées d'une bande de galon aux mêmes motifs, avec en dessous un tissu rayé brillant rouge, orange, doré et noir qui se dévoile à chaque mouvement.\n- Épaules : un fin passepoil doré sur les coutures.\n- Ceinture : large ceinture avec une bande rayée aux couleurs des manches et, au centre, une boucle dorée triangulaire façon bijou kabyle, sertie de pierres colorées.\n\n📏 Tailles : du 38 au 50.\n\n👑 Idéal pour les mariages, Yennayer, les fêtes et les visites en famille.\n\nLa PÉRLA – Votre élégance raconte une histoire d'authenticité et de raffinement."
      }
    };

    function applyProductExtra(prodId) {
      const ex = PRODUCT_EXTRA[String(prodId)] || {};
      const h = document.getElementById('modal-desc-heading');
      const fr = document.getElementById('modal-description-fr');
      if (h) { h.textContent = ex.heading || ''; h.style.display = ex.heading ? '' : 'none'; }
      if (fr) { fr.textContent = ex.descFr || ''; fr.style.display = ex.descFr ? '' : 'none'; }
    }

    function applyAdMatch(prodId) {
      const banner = document.getElementById('ad-match-banner');
      if (!banner) return;
      const m = AD_MATCH[String(prodId)];
      if (!m) { banner.classList.add('hidden'); return; }
      document.getElementById('ad-match-title').textContent = m.title;
      const subEl = document.getElementById('ad-match-sub');
      subEl.textContent = m.sub || '';
      subEl.style.display = m.sub ? '' : 'none';
      banner.classList.remove('hidden');
    }

    function openProductModal(productId) {
      currentProduct = liveProducts.find(p => p.id == productId);
      if (!currentProduct) return;
      applyAdMatch(currentProduct.id);
      applyProductExtra(currentProduct.id);
      trackStep('open');

      selectedImageIndex = 0;
      colorPickedForImage = null;
      selectedBundleQty = 1;
      const initialPair = startPair(currentProduct);
      bundleSelections = [{ color: initialPair.color, size: initialPair.size }];

      const isCaftan = String(currentProduct.id) === 'ae19bf5b-015d-4bc8-b5a8-cbb3116debcd';
      const titleEl = document.getElementById('modal-title');
      if (isCaftan) titleEl.innerHTML = '<span>القفطان القبائلي</span><span class="sp-fr" dir="ltr" lang="fr">Caftan Kabyle</span>';
      else titleEl.textContent = currentProduct.title;
      document.getElementById('modal-price').textContent = `${parseInt(currentProduct.price).toLocaleString('ar-DZ')} دج`;
      const titleFrEl = document.getElementById('modal-title-fr');
      if (titleFrEl) titleFrEl.textContent = isCaftan ? '' : (currentProduct.titleFr || '');
      const oldPriceNum = parseInt(String(currentProduct.oldPrice || '').replace(/[^0-9]/g, ''), 10);
      document.getElementById('modal-old-price').textContent = oldPriceNum ? `${oldPriceNum.toLocaleString('ar-DZ')} دج` : (currentProduct.oldPrice || '');
      document.getElementById('modal-description').textContent = currentProduct.description || '';

      const discBadge = document.getElementById('modal-discount-badge');
      const discountPct = parseInt(currentProduct.discountPct) || 0;
      // التصميم الأول (27/12): «-25%» فوق الصورة، و«وفّري ... دج» حذا السعر
      const heroDisc = document.getElementById('lp-hero-disc');
      const oldN = parseInt(String(currentProduct.oldPrice || '').replace(/[^0-9]/g, ''), 10) || 0;
      const newN = parseInt(String(currentProduct.price || '').replace(/[^0-9]/g, ''), 10) || 0;
      const savedN = oldN > newN && newN > 0 ? oldN - newN : 0;
      if (heroDisc) {
        if (discountPct > 0) { heroDisc.textContent = `-${discountPct}%`; heroDisc.style.display = ''; }
        else { heroDisc.textContent = ''; heroDisc.style.display = 'none'; }
      }
      if (savedN > 0) {
        discBadge.textContent = `وفّري ${savedN.toLocaleString('ar-DZ')} دج`;
        discBadge.classList.remove('hidden');
      } else if (discountPct > 0) {
        discBadge.textContent = `خصم -${discountPct}%`;
        discBadge.classList.remove('hidden');
      } else {
        discBadge.classList.add('hidden');
      }

      // سطر «تربحي» بمناسبة يناير وآخر العام – للقفطان القبائلي فقط
      const saveLine = document.getElementById('modal-save-line');
      if (saveLine) {
        const oldP = parseInt(String(currentProduct.oldPrice || '').replace(/[^0-9]/g, ''), 10) || 0;
        const newP = parseInt(String(currentProduct.price || '').replace(/[^0-9]/g, ''), 10) || 0;
        const saved = oldP - newP;
        if (String(currentProduct.id) === 'ae19bf5b-015d-4bc8-b5a8-cbb3116debcd' && saved > 0) {
          saveLine.textContent = `🎁 تربحي ${saved.toLocaleString('ar-DZ')} دج بمناسبة يناير وآخر العام`;
          saveLine.classList.remove('hidden');
        } else {
          saveLine.textContent = '';
          saveLine.classList.add('hidden');
        }
      }

      showVariantNotice('');
      renderModalProductReviews(currentProduct.reviewImages || []);
      renderModalBundleSelector();
      renderModalVariantSlots();
      renderTopTrust();
      applyCommuneRule();

      const imagesList = (currentProduct.images && currentProduct.images.length > 0) ? currentProduct.images : [
        'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=800'
      ];
      document.getElementById('modal-thumb').src = lpSlideSet(imagesList[0]) ? thumbUrl(imagesList[0]) : imagesList[0];

      renderModalImageGallery(imagesList, 0);
      if (!currentProduct.fullLoaded) {
        const pid = currentProduct.id;
        ensureFullProduct(pid).then(full => {
          if (!full || !currentProduct || currentProduct.id != pid) return;
          currentProduct = full;
          const imgs = full.images.length ? full.images : imagesList;
          document.getElementById('modal-thumb').src = lpSlideSet(imgs[0]) ? thumbUrl(imgs[0]) : imgs[0];
          const ci = colorPickedForImage ? colorImageIndex(full, colorPickedForImage) : -1;
          renderModalImageGallery(imgs, ci > -1 ? mediaIndex(ci) : selectedImageIndex);
          if (ci > -1) scrollSlidesTo(mediaIndex(ci), false);
          renderModalProductReviews(full.reviewImages || []);
        });
      }
      calculateShippingCost();

      const numericPrice = Number(currentProduct.price) || 0;
      const prodIdStr = String(currentProduct.id);

      trackPixelEvent('ViewContent', {
        content_name: currentProduct.title,
        content_ids: [prodIdStr],
        content_type: 'product',
        value: numericPrice,
        currency: 'DZD'
      });

      // InitiateCheckout لم يعد يُرسل عند فتح النافذة، بل عند أول تفاعل فعلي مع الطلب
      checkoutTrackedFor = null;

      const modal = document.getElementById('product-modal');
      modal.classList.toggle('kb-solo', soloEntryId === String(currentProduct.id));
      const heroLine = document.getElementById('kb-hero-line');
      if (heroLine) heroLine.style.display = isCaftan ? '' : 'none';
      modal.classList.remove('hidden');
      modal.scrollTop = 0;
      lpZoomLock(true);
      lucide.createIcons();
      setupStickyOrderButton();
    }

    function closeProductModal() {
      document.getElementById('product-modal').classList.add('hidden');
      lpZoomLock(false);
      const sticky = document.getElementById('kb-sticky-order');
      if (sticky) sticky.classList.remove('is-on');
    }

    /* ===== زر الطلب الثابت: يبان كي الاستمارة ماهيش ظاهرة في الشاشة ===== */
    let stickyObserver = null;
    function setupStickyOrderButton() {
      const sticky = document.getElementById('kb-sticky-order');
      const modal = document.getElementById('product-modal');
      const form = document.getElementById('order-form');
      if (!sticky || !modal || !form) return;
      updateStickyPrice();
      if (!('IntersectionObserver' in window)) { sticky.classList.add('is-on'); return; }
      if (stickyObserver) stickyObserver.disconnect();
      stickyObserver = new IntersectionObserver((entries) => {
        const visible = entries.some(en => en.isIntersecting);
        const open = !modal.classList.contains('hidden');
        sticky.classList.toggle('is-on', open && !visible);
        sticky.setAttribute('aria-hidden', (!open || visible) ? 'true' : 'false');
      }, { root: modal, threshold: 0.5 });
      // الزر الثابت يبان دايما، غير كي زر «تأكيد الطلب» تاع الاستمارة ظاهر في الشاشة (فريد، 30/12)
      stickyObserver.observe(document.getElementById('submit-order-btn') || form);
    }

    // سعر التوصيل حسب الولاية ونوع التوصيل (0 قبل ما تختار الزبونة الولاية)
    function getCurrentShippingCost() {
      const wilayaEl = document.getElementById('order-wilaya');
      const wilayaCode = wilayaEl ? wilayaEl.value : '';
      if (!wilayaCode) return 0;
      const shippingType = document.querySelector('input[name="order-shipping-type"]:checked')?.value || 'desk';
      if (shippingRatesByWilaya[wilayaCode]) {
        return shippingType === 'home' ? shippingRatesByWilaya[wilayaCode].home : shippingRatesByWilaya[wilayaCode].desk;
      }
      return shippingType === 'home' ? 900 : 700;
    }

    // الزر الأخضر الثابت يبيّن نفس «المجموع» تاع الاستمارة (القطعة + التوصيل كي تختار الولاية)
    function updateStickyPrice() {
      const stickyBtn = document.querySelector('#kb-sticky-order button');
      if (stickyBtn && currentProduct) {
        paintOrderBtn(stickyBtn);
        const sb = document.getElementById('submit-order-btn');
        if (sb && !sb.disabled) paintOrderBtn(sb);
        return;
      }
      if (stickyBtn && !document.getElementById('kb-sticky-price')) {
        stickyBtn.classList.remove('kb-btn-2l');
        stickyBtn.innerHTML = '<span>تأكيد الطلب – الدفع عند الاستلام</span><span id="kb-sticky-price" class="kb-sticky-price"></span>';
      }
      const el = document.getElementById('kb-sticky-price');
      if (!el || !currentProduct) return;
      const price = getCurrentBundleItemsPrice();
      const total = price ? price + getCurrentShippingCost() : 0;
      el.textContent = total ? `${total.toLocaleString('ar-DZ')} دج` : '';
    }

    // الزر الثابت «تأكيد الطلب»: يهبط الزبونة للاستمارة (ويفكّرها بالمقاس إذا ما ختارتوش)
    function stickyOrderTap() {
      // فريد (30/12): الزر الثابت يدّي للاستمارة برك، بلا تنبيه المتصفح
      scrollToOrderForm();
    }

    function scrollToOrderForm() {
      trackStep('sticky');
      const target = document.getElementById('modal-variants-slots-container');
      const anchor = (target && !target.classList.contains('hidden')) ? target : document.getElementById('order-form');
      if (anchor) anchor.scrollIntoView({ behavior: 'smooth', block: 'start' });
      // إذا مازال ما اختارتش المقاس: نفكروها
      if (currentProduct && sizeMissing()) {
        showVariantNotice('اختاري المقاس 👆');
        document.querySelectorAll('#modal-variants-slots-container .kb-sizes').forEach(el => {
          el.classList.remove('kb-attn'); void el.offsetWidth; el.classList.add('kb-attn');
        });
      }
    }

    // الصورة الكبيرة: شريط صور يتسحب بالإصبع (سحب لليمين/اليسار يبدّل الصورة)
    let slidesKey = '';
    let slidesScrollTimer = null;
    function scrollSlidesTo(index, smooth) {
      const track = document.getElementById('modal-slides');
      if (!track) return;
      // الشريط بالاتجاه العربي (RTL): الصورة اللي بعدها تجي بالسحب لليمين، والإزاحة تكون سالبة
      track.scrollTo({ left: -index * track.clientWidth, behavior: smooth ? 'smooth' : 'auto' });
    }
    function setActiveSlideUI(images, activeIndex) {
      selectedImageIndex = activeIndex;
      syncSlideVideos(activeIndex);
      document.getElementById('modal-photo-counter').textContent = `صورة ${activeIndex + 1} من ${images.length}`;
      document.querySelectorAll('#modal-thumbnails > div').forEach((el, idx) => {
        const on = idx === activeIndex;
        el.classList.toggle('border-[#2B1A0E]', on);
        el.classList.toggle('border-[#ECECEC]', !on);
        el.classList.toggle('opacity-65', !on);
      });
      const thumb = document.querySelectorAll('#modal-thumbnails > div')[activeIndex];
      if (thumb && thumb.scrollIntoView) thumb.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }
    // الفيديو يخدم (بلا صوت) كي تكون الزبونة عليه، ويحبس كي تفوت
    function syncSlideVideos(activeIndex) {
      const track = document.getElementById('modal-slides');
      if (!track) return;
      track.querySelectorAll('.kb-slide').forEach((slide, i) => {
        const v = slide.querySelector('video');
        if (!v) return;
        if (i === activeIndex) {
          if (v.dataset.poster && !v.poster) v.poster = v.dataset.poster;
          v.muted = true;
          const pr = v.play(); if (pr && pr.catch) pr.catch(() => {});
        } else if (!v.paused) v.pause();
      });
    }
    function renderModalImageGallery(images, activeIndex) {
      images = galleryMedia(images);
      selectedImageIndex = activeIndex;
      const track = document.getElementById('modal-slides');
      const key = images.join('|');
      if (track && key !== slidesKey) {
        slidesKey = key;
        // الصورة الأولى (أو اللي اختارتها) تتحمّل دغيا؛ الباقي من بعد باش ما يزاحموهاش
        track.innerHTML = images.map((src, idx) => {
          if (isVideoMedia(src)) {
            return `<div class="kb-slide kb-slide-video" style="--bg:url('${CAFTAN_VIDEO_THUMB}')"><video src="${src.slice(7)}" data-poster="${CAFTAN_VIDEO_POSTER}" preload="none" controls playsinline muted loop width="1080" height="1920" aria-label="فيديو القفطان القبائلي"></video></div>`;
          }
          const set = lpSlideSet(src);
          const now = idx === 0 || idx === activeIndex;
          const dims = set ? ' width="1080" height="1920"' : '';
          const fb = set ? ` onerror="if(this.srcset){this.removeAttribute('srcset')}"` : '';
          return now
            ? `<div class="kb-slide" style="--bg:url('${thumbUrl(src)}')"><img src="${src}"${set ? ` srcset="${set}" sizes="${lpSlideSizes()}"` : ''}${dims} alt="صورة الفستان ${idx + 1}" ${idx === 0 ? 'fetchpriority="high"' : ''} decoding="async" draggable="false"${fb}></div>`
            : `<div class="kb-slide" style="--bg:url('${thumbUrl(src)}')"><img data-src="${src}"${set ? ` data-srcset="${set}" sizes="${lpSlideSizes()}"` : ''}${dims} alt="صورة الفستان ${idx + 1}" loading="lazy" decoding="async" draggable="false"${fb}></div>`;
        }).join('');
        const firstImg = track.querySelector('img');
        const wake = () => setTimeout(() => hydrateSlides(track), 200);
        if (firstImg && !firstImg.complete) {
          firstImg.addEventListener('load', wake, { once: true });
          firstImg.addEventListener('error', wake, { once: true });
          setTimeout(() => hydrateSlides(track), 4000);
        } else wake();
        track.onscroll = () => {
          if (Math.abs(track.scrollLeft) > 8) hydrateSlides(track);
          clearTimeout(slidesScrollTimer);
          slidesScrollTimer = setTimeout(() => {
            const w = track.clientWidth || 1;
            const idx = Math.max(0, Math.min(images.length - 1, Math.round(Math.abs(track.scrollLeft) / w)));
            if (idx !== selectedImageIndex) setActiveSlideUI(images, idx);
          }, 80);
        };
      }
      document.getElementById('modal-photo-counter').textContent = `صورة ${activeIndex + 1} من ${images.length}`;

      document.getElementById('modal-thumbnails').innerHTML = images.map((imgSrc, idx) => isVideoMedia(imgSrc) ? `
        <div onclick="switchModalGalleryImage(${idx})" class="kb-thumb-video w-16 shrink-0 aspect-square rounded-xl border-2 cursor-pointer overflow-hidden transition ${idx === activeIndex ? 'border-[#2B1A0E]' : 'border-[#ECECEC] opacity-65 hover:opacity-100'}" style="background:#F7F2EA;position:relative">
          <img src="${CAFTAN_VIDEO_THUMB}" alt="فيديو القفطان" loading="lazy" decoding="async" class="w-full h-full object-cover">
          <span class="kb-thumb-play">▶</span>
        </div>
      ` : `
        <div onclick="switchModalGalleryImage(${idx})" class="w-16 shrink-0 aspect-square rounded-xl border-2 cursor-pointer overflow-hidden transition ${idx === activeIndex ? 'border-[#2B1A0E]' : 'border-[#ECECEC] opacity-65 hover:opacity-100'}" style="background:#F7F2EA">
          <img src="${thumbUrl(imgSrc)}" alt="صورة مصغرة للقطعة" loading="lazy" decoding="async" onerror="if(this.src.indexOf('/img/thumbs/')>-1||this.src.indexOf('/_vercel/image')>-1){this.onerror=null;this.src='${imgSrc}'}" class="w-full h-full object-contain">
        </div>
      `).join('');
      if (activeIndex > 0) hydrateSlides(track);
      requestAnimationFrame(() => scrollSlidesTo(activeIndex, false));
    }

    function lpSlideSet(src) { return (typeof window.lpImgSet === 'function') ? window.lpImgSet(src) : ''; }
    function lpSlideSizes() { return window.LP_SLIDE_SIZES || '(max-width: 480px) 100vw, 480px'; }
    function hydrateSlides(track) {
      if (!track) return;
      track.querySelectorAll('video[data-poster]').forEach(v => { if (!v.poster) v.poster = v.dataset.poster; });
      track.querySelectorAll('img[data-src]').forEach(img => {
        if (img.dataset.srcset) { img.srcset = img.dataset.srcset; img.removeAttribute('data-srcset'); }
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
      });
    }

    function switchModalGalleryImage(index) {
      hydrateSlides(document.getElementById('modal-slides'));
      const imagesList = galleryMedia((currentProduct.images && currentProduct.images.length > 0) ? currentProduct.images : []);
      if (imagesList.length > 0) {
        setActiveSlideUI(imagesList, index);
        scrollSlidesTo(index, true);
      }
    }

    // حفظ القطعة لوقت لاحق: نافذة المشاركة تاع الهاتف (واتساب، ملاحظات...)، وإلا واتساب مباشرة
    async function saveProductForLater() {
      if (!currentProduct) return;
      trackStep('save');
      const url = `${location.origin}/?p=${encodeURIComponent(currentProduct.id)}`;
      const name = currentProduct.title || 'قطعة من la Pérla';
      const text = `${name} – la Pérla 🔖`;
      const msg = document.getElementById('kb-save-msg');
      const say = (t) => { if (msg) { msg.textContent = t; clearTimeout(say._t); say._t = setTimeout(() => { msg.textContent = ''; }, 6000); } };
      try { if (navigator.clipboard) await navigator.clipboard.writeText(url); } catch (e) {}
      if (navigator.share) {
        try { await navigator.share({ title: name, text, url }); say('✅ تحفظت! تقدري ترجعي للقطعة من الرابط وقتما تحبي'); return; }
        catch (e) { if (e && e.name === 'AbortError') return; }
      }
      say('✅ ابعثي الرابط لروحك في واتساب باش تلقاي القطعة من بعد');
      window.open(`https://wa.me/?text=${encodeURIComponent(text + '\n' + url)}`, '_blank');
    }

    // رقم الهاتف: كي تخرج الزبونة من الخانة والرقم غالط، حواف الخانة تولي حمراء
    function isValidDzPhone(v) { return /^(05|06|07)[0-9]{8}$/.test(String(v || '').replace(/[^0-9]/g, '')); }
    function setupPhoneFieldValidation() {
      const el = document.getElementById('order-phone');
      if (!el || el.dataset.vInit) return;
      el.dataset.vInit = '1';
      el.addEventListener('blur', () => {
        const v = el.value.trim();
        el.classList.toggle('kb-input-error', v !== '' && !isValidDzPhone(v));
      });
      el.addEventListener('input', () => {
        if (el.classList.contains('kb-input-error') && isValidDzPhone(el.value)) el.classList.remove('kb-input-error');
      });
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', setupPhoneFieldValidation);
    else setupPhoneFieldValidation();

    // كي تختار الزبونة البلدية (من القائمة ولا تكتبها بيدها) يبان سعر التوصيل
    function setupCommuneShippingListeners() {
      const sel = document.getElementById('order-commune');
      const txt = document.getElementById('order-commune-text');
      if (sel && !sel.dataset.shipInit) { sel.dataset.shipInit = '1'; sel.addEventListener('change', calculateShippingCost); }
      if (txt && !txt.dataset.shipInit) { txt.dataset.shipInit = '1'; txt.addEventListener('input', calculateShippingCost); }
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', setupCommuneShippingListeners);
    else setupCommuneShippingListeners();

    function calculateShippingCost() {
      if (!currentProduct) return;
      const wilayaCode = document.getElementById('order-wilaya').value;
      const shippingType = document.querySelector('input[name="order-shipping-type"]:checked')?.value || 'desk';
      // سعر التوصيل يبان كي تختار الزبونة الولاية (للمنزل ولا للمكتب حسب الزر المختار)، وقبلها ما يتكتب والو
      const placeChosen = !!wilayaCode;

      const shipping = placeChosen ? getCurrentShippingCost() : 0;

      const itemsPrice = getCurrentBundleItemsPrice();
      const total = itemsPrice + shipping;
      const itemLabelEl = document.getElementById('price-item-label');
      if (itemLabelEl) {
        itemLabelEl.textContent = selectedBundleQty === 2 ? 'سعر القطعتين:' : (selectedBundleQty > 2 ? `سعر ${selectedBundleQty} قطع:` : 'سعر القطعة:');
      }

      // كي يكون العرض: السعر العادي مشطوب قدام سعر العرض (12.800 → 12.000)
      const fullPrice = (parseInt(currentProduct.price) || 0) * (selectedBundleQty || 1);
      const itemSumEl = document.getElementById('price-item-summary');
      itemSumEl.innerHTML = (selectedBundleQty > 1 && fullPrice > itemsPrice)
        ? `<span class="lp-strike">${fullPrice.toLocaleString('ar-DZ')}</span> ${itemsPrice.toLocaleString('ar-DZ')} دج`
        : `${itemsPrice.toLocaleString('ar-DZ')} دج`;
      updateStickyPrice();
      const shipEl = document.getElementById('price-shipping-summary');
      // قبل ما تختار الولاية: نقاط باش تفهم بلي كاين حاجة ناقصة (فريد، 27/12)
      shipEl.textContent = placeChosen ? `${shipping.toLocaleString('ar-DZ')} دج` : '...';
      shipEl.classList.toggle('kb-ship-pending', !placeChosen);
      document.getElementById('price-total-summary').textContent = `${total.toLocaleString('ar-DZ')} دج`;
    }

    

    

    

    

    

    function trackPixelEvent(eventName, params = {}, eventId = null) {
      try {
        if (typeof fbq !== 'function' || !eventName) return;
        if (eventId) {
          fbq('track', eventName, params, { eventID: String(eventId) });
        } else {
          fbq('track', eventName, params);
        }
      } catch (e) {}
    }

    function firePurchasePixelImmediate(orderId, totalAmount, productTitleWithBundle, productId, qty) {
      const val = Number(totalAmount) || 0;
      const pId = String(productId || '');
      const pName = String(productTitleWithBundle || '');
      const numItems = Number(qty) || 1;

      trackPixelEvent('Purchase', {
        value: val,
        currency: 'DZD',
        content_name: pName,
        content_ids: [pId],
        content_type: 'product',
        num_items: numItems
      }, orderId);
    }

    // يُرسل InitiateCheckout مرة واحدة فقط لكل فتح لنافذة المنتج
    var checkoutTrackedFor = null;

    // بدء الطلب فعلاً = الزبونة دخلت لحقل من حقول المعلومات (الاسم، الهاتف، الولاية، البلدية).
    // الضغط على المقاس أو اللون وحدو ما يتحسبش "بدء طلب" (كان يكبّر الرقم في Meta).
    const CHECKOUT_FIELDS = '#order-name, #order-phone, #order-wilaya, #order-commune, #order-commune-text';
    document.addEventListener('focusin', (ev) => {
      const t = ev.target;
      if (!t || !t.closest || !t.closest('#order-form')) return;
      fetchCommunesData();
      if (t.matches && t.matches(CHECKOUT_FIELDS)) {
        trackStep('form');
        trackCheckoutForCurrentSelection(selectedBundleQty || 1);
      }
    });

    // مرحلة "formview": الزبونة وصلت للاستمارة وشافتها في الشاشة
    (function watchOrderFormView() {
      try {
        const formEl = document.getElementById('order-form');
        if (!formEl || !('IntersectionObserver' in window)) return;
        new IntersectionObserver((entries) => {
          entries.forEach(en => { if (en.isIntersecting && currentProduct) trackStep('formview'); });
        }, { threshold: 0.15 }).observe(formEl);
      } catch (e) {}
    })();

    // اختيار مقاس/لون/عرض = مرحلة "size"؛ الضغط على زر الطلب (حتى قبل التحقق من الحقول) = "btn"
    document.addEventListener('click', (ev) => {
      const t = ev.target;
      if (!t || !t.closest) return;
      if (t.closest('#submit-order-btn')) { trackStep('btn'); return; }
      if (t.closest('#modal-variants-slots-container, #modal-bundle-options')) trackStep('size');
    }, true); // capture: لازم نقراو قبل ما أزرار المقاس تتعاود ترسم

    function trackCheckoutForCurrentSelection(qty = 1) {
      if (!currentProduct) return;
      const trackKey = String(currentProduct.id);
      if (checkoutTrackedFor === trackKey) return;
      checkoutTrackedFor = trackKey;
      const itemsPrice = getCurrentBundleItemsPrice();
      const titleWithBundle = qty > 1
        ? `${currentProduct.title} [باقة ${qty} قطع]`
        : currentProduct.title;

      trackPixelEvent('InitiateCheckout', {
        content_name: titleWithBundle,
        content_ids: [String(currentProduct.id)],
        content_type: 'product',
        num_items: Number(qty) || 1,
        value: Number(itemsPrice) || 0,
        currency: 'DZD'
      });
    }

    async function handleCustomerOrder(e) {
      e.preventDefault();
      trackStep('submit');

      const botTrap = document.getElementById('bot-trap-field')?.value;
      if (botTrap) return false;

      if (sizeMissing()) {
        showVariantNotice('اختاري مقاسك من فضلك 👆');
        document.getElementById('modal-variants-slots-container').scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }
      const allValid = bundleSelections.every(sel => isVariantAvailable(currentProduct, sel.color, sel.size));
      if (!allValid) {
        alert(`⚠️ عذراً، أحد المقاسات المختارة غير متوفر حالياً. يرجى اختيار مقاس أو لون متوفر.`);
        return;
      }

      const lastOrderTime = localStorage.getItem('laperla_last_submit_time');
      const now = Date.now();
      if (lastOrderTime && (now - parseInt(lastOrderTime)) < 90000) {
        alert("⚠️ لقد قمت بإرسال طلب مؤخراً، يرجى الانتظار دقيقة حتى يتواصل معك فريقنا.");
        return;
      }

      const phone = document.getElementById('order-phone').value.trim();
      const cleanPhone = phone.replace(/[^0-9]/g, '');

      const dzRegex = /^(05|06|07)[0-9]{8}$/;
      if (!dzRegex.test(cleanPhone)) {
        document.getElementById('order-phone').classList.add('kb-input-error');
        alert("⚠️ رقم الهاتف غير صحيح!\nيجب أن يتكون رقم الهاتف الجزائري من 10 أرقام تماماً ويبدأ بـ (05، 06، أو 07).");
        document.getElementById('order-phone').focus();
        return;
      }

      if (/^0[567](\d)\1{7}$/.test(cleanPhone)) {
        alert("⚠️ يرجى إدخال رقم هاتف حقيقي للتواصل.");
        return;
      }

      const submitBtn = document.getElementById('submit-order-btn');
      submitBtn.disabled = true;
      submitBtn.classList.remove('kb-btn-2l');
      submitBtn.textContent = "جاري التحقق وتثبيت الحجز...";

      const name = document.getElementById('order-name').value.trim();
      const wilayaSelect = document.getElementById('order-wilaya');
      const wilayaName = wilayaSelect.options[wilayaSelect.selectedIndex]?.text || '';
      const commune = getSelectedCommune() || (isCaftanProduct(currentProduct) ? 'غير محددة (تكمّلها المسيّرة)' : 'المركز');
      const isHome = document.querySelector('input[name="order-shipping-type"]:checked')?.value === 'home';
      const shippingType = isHome ? 'توصيل للمنزل' : 'استلام من مكتب التوصيل';

      const wilayaCode = wilayaSelect.value;
      let shippingCost = isHome ? 900 : 700;
      if (shippingRatesByWilaya[wilayaCode]) {
        shippingCost = isHome ? shippingRatesByWilaya[wilayaCode].home : shippingRatesByWilaya[wilayaCode].desk;
      }

      const itemsPrice = getCurrentBundleItemsPrice();
      const totalAmount = itemsPrice + shippingCost;
      const orderId = 'LP-' + Math.floor(100000 + Math.random() * 900000);
      const nowTs = Date.now();
      const orderDate = new Date(nowTs).toLocaleString('ar-DZ');

      let colorSummary = '';
      let sizeSummary = '';
      let variantsDetailText = '';

      if (bundleSelections.length === 1) {
        colorSummary = bundleSelections[0].color;
        sizeSummary = bundleSelections[0].size;
        variantsDetailText = `مقاس: ${sizeSummary} | لون: ${colorSummary}`;
      } else {
        colorSummary = bundleSelections.map((s, i) => `#${i + 1}: ${s.color}`).join(' ، ');
        sizeSummary = bundleSelections.map((s, i) => `#${i + 1}: ${s.size}`).join(' ، ');
        variantsDetailText = `باقة (${bundleSelections.length} قطع): ` + bundleSelections.map((s, i) => `(${i + 1}: ${s.color} / ${s.size})`).join(' + ');
      }

      const productTitleWithBundle = selectedBundleQty > 1
        ? `${currentProduct.title} [باقة ${selectedBundleQty} قطع]`
        : currentProduct.title;


      const orderData = {
        id: orderId,
        createdAt: nowTs,
        date: orderDate,
        product: productTitleWithBundle,
        color: colorSummary,
        size: sizeSummary,
        customerName: name,
        phone: cleanPhone,
        wilaya: wilayaName,
        wilayaCode: wilayaCode,
        commune: commune,
        shippingType: shippingType,
        total: totalAmount,
        status: 'قيد الانتظار',
        notes: ''
      };

      // الطلبية تتبعث للسيرفر تاعنا (/api/order): هو اللي يسجلها في Supabase ويبعت التيليغرام
      let apiOk = false;
      try {
        const res = await fetch('/api/order', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            orderId,
            productId: currentProduct.id,
            productTitle: currentProduct.title,
            productTitleWithBundle,
            bundleQty: selectedBundleQty || 1,
            variants: bundleSelections.map(s => ({ color: s.color, size: s.size })),
            variantsDetailText,
            colorSummary,
            sizeSummary,
            name,
            phone: cleanPhone,
            wilayaCode,
            wilayaName,
            commune,
            shippingType,
            itemsPrice,
            shippingCost,
            total: totalAmount,
            source: getOrderSource(),
            website: document.getElementById('bot-trap-field')?.value || ''
          })
        });
        const out = await res.json().catch(() => ({}));
        apiOk = res.ok && out && out.ok === true;
        if (out && out.error === 'blocked') {
          submitBtn.disabled = false;
          paintOrderBtn(submitBtn);
          lucide.createIcons();
          alert('عذراً، ما قدرناش نسجلو الطلبية بهاذ الرقم. تواصلي معانا على الواتساب باش نعاونوك.');
          return;
        }
        if (out && out.error === 'duplicate_product') {
          // نفس الرقم سجّل طلبية لهاذ المنتج من قبل: نوريو رسالة التنبيه وما نسجلوش طلبية ثانية
          trackStep('dup');
          submitBtn.disabled = false;
          paintOrderBtn(submitBtn);
          lucide.createIcons();
          showDuplicateProductAlert(out.previous || {});
          return;
        }
        if (out && out.error === 'duplicate') {
          // نفس الرقم عندو طلبية مسجلة ومازالت قيد الانتظار: ما نسجلوش طلبية ثانية
          trackStep('dup');
          submitBtn.disabled = false;
          paintOrderBtn(submitBtn);
          lucide.createIcons();
          alert('✅ طلبيتك مسجلة عندنا من قبل بهذا الرقم، وفريقنا راح يتصل بيك قريب باش يأكدها.\nإذا حبيتي تبدلي اللون ولا المقاس ولا تزيدي قطعة، قوليلنا في المكالمة.');
          return;
        }
      } catch (err) {}

      if (!apiOk) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = `<span>تأكيد الطلب – الدفع عند الاستلام</span><i data-lucide="check-circle" class="w-5 h-5 shrink-0"></i>`;
        lucide.createIcons();
        alert('⚠️ تعذّر تسجيل طلبيتك بسبب مشكل في الاتصال. يرجى المحاولة مرة أخرى، أو الاتصال بنا على الرقم 0' + String(CONFIG.MANAGER_PHONE).slice(3));
        return;
      }

      localStorage.setItem('laperla_last_submit_time', nowTs);
      trackStep('ok');
      // حدث Purchase يتبعث غير بعد ما الطلبية تتسجل فعلاً
      firePurchasePixelImmediate(orderId, totalAmount, productTitleWithBundle, currentProduct.id, selectedBundleQty);

      lpfFillThankYou({
        img: (currentProduct.images && currentProduct.images[0]) || '',
        name: productTitleWithBundle,
        color: colorSummary,
        size: sizeSummary,
        qty: selectedBundleQty || 1,
        ship: (isHome ? 'للدار' : 'للمكتب') + ' · ' + String(wilayaName).replace(/^\d+\s*-\s*/, ''),
        items: itemsPrice,
        shipCost: shippingCost,
        total: totalAmount,
        orderId: orderId
      });
      closeProductModal();
      document.getElementById('order-form').reset();
      submitBtn.disabled = false;
      submitBtn.innerHTML = `<span>تأكيد الطلب – الدفع عند الاستلام</span><i data-lucide="check-circle" class="w-5 h-5 shrink-0"></i>`;

      document.getElementById('thank-cust-name').textContent = name;
      document.getElementById('thank-order-id').textContent = orderId;

      const thankModal = document.getElementById('thank-you-modal');
      thankModal.classList.remove('hidden');
      thankModal.classList.add('flex');
      lucide.createIcons();
    }

    // رسالة «لديك طلبية مسجلة مسبقاً» (نفس الرقم ونفس المنتج)
    function showDuplicateProductAlert(prev) {
      const statusLabels = {
        'قيد الانتظار': 'قيد المعالجة',
        'مؤكدة': 'مؤكدة، قيد التحضير',
        'في مكتب التوصيل': 'عند شركة التوصيل'
      };
      const esc = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
      const num = esc(String(prev.orderNumber || '').replace(/^#/, ''));
      const date = esc(prev.date || '');
      const status = esc(statusLabels[prev.status] || prev.status || 'قيد المعالجة');
      const phoneLocal = '0' + String(CONFIG.MANAGER_PHONE).slice(3);
      const waText = encodeURIComponent(`مرحباً la Pérla، عندي طلبية رقم #${String(prev.orderNumber || '').replace(/^#/, '')} وحاب نعدّلها.`);
      let box = document.getElementById('dup-order-modal');
      if (box) box.remove();
      box = document.createElement('div');
      box.id = 'dup-order-modal';
      box.setAttribute('role', 'dialog');
      box.setAttribute('aria-modal', 'true');
      box.style.cssText = 'position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(0,0,0,.6)';
      box.innerHTML = `
        <div dir="rtl" style="background:#fff;color:#1a1a1a;max-width:420px;width:100%;border-radius:18px;padding:22px 20px;box-shadow:0 20px 50px rgba(0,0,0,.35);font-family:inherit;text-align:right;line-height:1.8">
          <div style="font-size:19px;font-weight:800;color:#b45309;margin-bottom:8px">⚠️ تنبيه: لديك طلبية مسجلة مسبقاً!</div>
          <p style="margin:0 0 8px;font-size:15px">لاحظنا أنك قمت بالفعل بتسجيل طلبية بنفس رقم الهاتف وهذا المنتج (رقم الطلب: <b dir="ltr">#${num}</b>) بتاريخ <b dir="ltr">${date}</b>.</p>
          <p style="margin:0 0 8px;font-size:15px">حالتها الحالية: <b>${status}</b>.</p>
          <p style="margin:0 0 16px;font-size:15px">إذا كنت ترغب في تعديل طلبيتك الأولى (المقاس، اللون، أو العنوان)، يرجى التواصل معنا لتجنب إرسال طلبيتين.</p>
          <div style="display:flex;flex-direction:column;gap:8px">
            <a href="https://wa.me/${CONFIG.MANAGER_PHONE}?text=${waText}" target="_blank" rel="noopener" style="display:block;text-align:center;background:#25D366;color:#fff;font-weight:700;padding:12px;border-radius:12px;text-decoration:none">💬 تواصلي معنا على واتساب</a>
            <a href="tel:${phoneLocal}" style="display:block;text-align:center;background:#111;color:#f5d27a;font-weight:700;padding:12px;border-radius:12px;text-decoration:none" dir="ltr">📞 ${phoneLocal}</a>
            <button type="button" id="dup-order-close" style="background:#f3f4f6;color:#111;font-weight:700;padding:11px;border-radius:12px;border:0;cursor:pointer">حسناً</button>
          </div>
        </div>`;
      document.body.appendChild(box);
      const close = () => box.remove();
      box.addEventListener('click', (e) => { if (e.target === box) close(); });
      document.getElementById('dup-order-close').addEventListener('click', close);
    }

    function closeThankYouModal() {
      const thankModal = document.getElementById('thank-you-modal');
      thankModal.classList.add('hidden');
      thankModal.classList.remove('flex');
    }

    /* ===== التصميم الفاخر (31/12): صفحة التأكيد، الفيديو، الأسعار في الرئيسية ===== */
    function lpfFillThankYou(d) {
      try {
        const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
        const dz = (n) => (Number(n) || 0).toLocaleString('ar-DZ') + ' دج';
        const img = document.getElementById('lpf-ok-img');
        if (img && d.img) img.src = d.img;
        set('lpf-ok-name', d.name || '');
        set('lpf-ok-color', d.color || '');
        set('lpf-ok-size', d.size || '');
        set('lpf-ok-qty', String(d.qty || 1));
        set('lpf-ok-ship', d.ship || '');
        set('lpf-ok-items', dz(d.items));
        set('lpf-ok-shipcost', dz(d.shipCost));
        set('lpf-ok-total', dz(d.total));
        const box = document.getElementById('thank-you-modal');
        if (box) box.scrollTop = 0;
      } catch (e) {}
    }

    function lpfPlayVideo() {
      const sec = document.getElementById('lpf-camp');
      if (!sec || sec.querySelector('video')) return;
      const v = document.createElement('video');
      v.src = '/img/caftan-kabyle/video-yennayer.mp4';
      v.controls = true; v.playsInline = true; v.autoplay = true; v.preload = 'auto';
      v.setAttribute('playsinline', '');
      sec.appendChild(v);
      sec.classList.add('is-playing');
      const p = v.play(); if (p && p.catch) p.catch(() => {});
    }

    (function lpfFillPrices(tries) {
      tries = tries || 0;
      const els = document.querySelectorAll('[data-lpf-price]');
      if (!els.length) return;
      const ready = typeof liveProducts !== 'undefined' && liveProducts && liveProducts.length;
      if (!ready) { if (tries < 60) setTimeout(() => lpfFillPrices(tries + 1), 250); return; }
      els.forEach(el => {
        const prod = liveProducts.find(p => p.id == el.getAttribute('data-lpf-price'));
        if (!prod) return;
        const now = parseInt(prod.price, 10);
        const old = parseInt(String(prod.oldPrice || '').replace(/[^0-9]/g, ''), 10);
        el.innerHTML = (now ? now.toLocaleString('ar-DZ') + ' دج' : '') + (old ? '<s>' + old.toLocaleString('ar-DZ') + ' دج</s>' : '');
      });
    })();

    // أسعار التوصيل من لوحة التحكم (جدول shipping_rates). الأرقام المكتوبة فوق تبقى احتياط إذا ما جاوبش
    (async function lpfLoadShippingRates() {
      try {
        const { data, error } = await db.from('shipping_rates').select('wilaya_code,domicile_price,bureau_price');
        if (error || !data) return;
        data.forEach(r => {
          const code = String(r.wilaya_code).padStart(2, '0');
          const home = Number(r.domicile_price), desk = Number(r.bureau_price);
          if (home > 0 && desk > 0) shippingRatesByWilaya[code] = { home, desk };
        });
        const w = document.getElementById('order-wilaya');
        if (w && w.value && typeof calculateShippingCost === 'function') calculateShippingCost();
      } catch (e) {}
    })();


    /* ===== صفحة الشراء: التكبير بالصبعين للصور برك (فريد، 31/12، كل المنتجات) =====
       الصفحة ما تتكبّرش (لا بالصبعين، لا بالنقر مرتين، لا كي تكتب في خانة)، والصورة تتكبّر وترجع وحدها كي تنحّي صبعك */
    function lpZoomLock(on) {
      const m = document.querySelector('meta[name="viewport"]');
      if (m) m.setAttribute('content', on
        ? 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no'
        : 'width=device-width, initial-scale=1.0');
      document.documentElement.classList.toggle('lp-nozoom', !!on);
    }
    (function () {
      // آيفون: نمنعو تكبير الصفحة كامل وصفحة الشراء محلولة
      ['gesturestart', 'gesturechange', 'gestureend'].forEach(ev =>
        document.addEventListener(ev, e => { if (document.documentElement.classList.contains('lp-nozoom')) e.preventDefault(); }, { passive: false }));
      let img = null, d0 = 0, m0 = null;
      const dist = t => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
      const mid = t => ({ x: (t[0].clientX + t[1].clientX) / 2, y: (t[0].clientY + t[1].clientY) / 2 });
      function reset() {
        if (!img) return;
        const el = img; img = null;
        el.style.transition = 'transform .25s ease';
        el.style.transform = '';
        setTimeout(() => { el.style.transition = ''; el.style.zIndex = ''; }, 260);
      }
      document.addEventListener('touchstart', e => {
        if (e.touches.length !== 2) return;
        const t = e.target.closest && e.target.closest('#modal-slides .kb-slide');
        if (!t) return;
        const el = t.querySelector('img');
        if (!el) return;
        e.preventDefault();
        img = el; d0 = dist(e.touches); m0 = mid(e.touches);
        const r = el.getBoundingClientRect();
        el.style.transition = '';
        el.style.transformOrigin = ((m0.x - r.left) / r.width * 100) + '% ' + ((m0.y - r.top) / r.height * 100) + '%';
        el.style.zIndex = '5';
      }, { passive: false });
      document.addEventListener('touchmove', e => {
        if (!img || e.touches.length !== 2) return;
        e.preventDefault();
        const sc = Math.min(4, Math.max(1, dist(e.touches) / d0));
        const m = mid(e.touches);
        img.style.transform = 'translate(' + (m.x - m0.x) + 'px,' + (m.y - m0.y) + 'px) scale(' + sc + ')';
      }, { passive: false });
      document.addEventListener('touchend', e => { if (img && e.touches.length < 2) reset(); });
      document.addEventListener('touchcancel', reset);
    })();
