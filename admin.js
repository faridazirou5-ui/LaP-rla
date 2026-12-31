
    const CONFIG = {
      MANAGER_PHONE: "213542634573",
      ADMIN_EMAIL: "faridazirou5@gmail.com",
      SUPABASE_URL: "https://duwazuxedzussasjphqe.supabase.co",
      SUPABASE_KEY: "sb_publishable_OXs_iWjYnTZW6mSI7LeN8Q_jQQ7r5aC"
    };
    const db = supabase.createClient(CONFIG.SUPABASE_URL, CONFIG.SUPABASE_KEY);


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
    let activeOrderDate = ''; // YYYY-MM-DD لما يختار تاريخ
    let ordersSortAsc = false;
    let ordersSearchQuery = '';
    let ordersRealtimeSubscribed = false;

    window.addEventListener('DOMContentLoaded', async () => {
      loadShippingRatesFromDb();
      populateWilayas();
      const qs = new URLSearchParams(window.location.search);
      const adProductId = qs.get('p') || qs.get('product');
      if (adProductId) await openAdProductFast(adProductId);
      await loadLiveProducts();
      await checkAdminParam();
      renderAdminColorTags();
      renderAdminVariantsMatrix();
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

    function encodeProductMetadataToColors(colorsStr, disabledArr, discountPct, bundleConfig) {
      const hasDisabled = Array.isArray(disabledArr) && disabledArr.length > 0;
      const hasDiscount = parseInt(discountPct) > 0;
      const hasBundle = bundleConfig && bundleConfig.enabled && (parseInt(bundleConfig.price2) > 0 || parseInt(bundleConfig.price3) > 0);

      if (!hasDisabled && !hasDiscount && !hasBundle) {
        return colorsStr;
      }

      const metaObj = {};
      if (hasDisabled) metaObj.disabled = disabledArr;
      if (hasDiscount) metaObj.discountPct = parseInt(discountPct);
      if (hasBundle) {
        metaObj.bundle = {
          enabled: true,
          unitLabel: bundleConfig.unitLabel || 'قطعة',
          price2: parseInt(bundleConfig.price2) || 0,
          price3: parseInt(bundleConfig.price3) || 0
        };
      }

      return `${colorsStr}||META:${JSON.stringify(metaObj)}`;
    }

    function isVariantAvailable(product, color, size) {
      if (!product || !product.disabledVariants || product.disabledVariants.length === 0) return true;
      return !product.disabledVariants.includes(`${color}||${size}`);
    }

    function checkDirectProductLink() {
      const urlParams = new URLSearchParams(window.location.search);
      const prodId = urlParams.get('p') || urlParams.get('product');
      if (prodId) {
        setTimeout(() => { openProductModal(prodId); }, 350);
      }
    }

    function copyProductAdLink(id) {
      const currentUrl = window.location.origin + window.location.pathname;
      const adUrl = `${currentUrl}?p=${id}`;
      navigator.clipboard.writeText(adUrl).then(() => {
        alert("✅ تم نسخ رابط المنتج المباشر بنجاح!\n\n" + adUrl);
      }).catch(() => {
        prompt("انسخ رابط إعلان المنتج المباشر:", adUrl);
      });
    }

    async function checkAdminParam() {
      // الدخول للإدارة يتأكد منو Supabase Auth (ماشي رمز مكتوب في الصفحة)
      try {
        const { data } = await db.auth.getSession();
        if (data?.session && await resolveStoreRole()) {
          isAdminLoggedIn = true;
          try { localStorage.setItem('laperla_is_admin', '1'); } catch (e) {} // جهاز المسير: ما يتحسبش في الإحصائيات
          document.getElementById('admin-floating-switch').classList.remove('hidden');
          switchToAdminDashboard();
          return;
        }
      } catch (e) {}
      openAdminModal();
    }

    function handleSecretLogoClicks() {
      logoClicks++;
      clearTimeout(logoTimer);
      logoTimer = setTimeout(() => { logoClicks = 0; }, 1500);
      if (logoClicks >= 5) {
        logoClicks = 0;
        openAdminModal();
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
        const { data } = await db.from('products').select('*').eq('id', id).maybeSingle();
        if (!data) return idx > -1 ? liveProducts[idx] : null;
        const full = mapProductRow(data);
        if (idx > -1) liveProducts[idx] = full; else liveProducts.push(full);
        return full;
      } catch (e) {
        return idx > -1 ? liveProducts[idx] : null;
      }
    }

    async function openAdProductFast(id) {
      const prod = await ensureFullProduct(id);
      if (prod) openProductModal(prod.id);
    }

    async function loadLiveProducts() {
      const isAdmin = isAdminLoggedIn;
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
      renderAdminProductsList();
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
      document.querySelectorAll('.cat-pill').forEach(btn => {
        btn.className = "cat-pill bg-white border-2 border-laperla-border text-neutral-800 px-4 sm:px-6 py-2 sm:py-2.5 rounded-2xl transition";
      });

      const activeBtn = document.getElementById(`cat-${cat}`);
      if (activeBtn) activeBtn.className = "cat-pill gold-btn px-4 sm:px-6 py-2 sm:py-2.5 rounded-2xl shadow transition";

      if (cat === 'all') renderProducts(liveProducts);
      else if (cat === 'women') renderProducts(liveProducts.filter(p => p.category === 'women'));
      else if (cat === 'kids') renderProducts(liveProducts.filter(p => p.category === 'kids'));
      else if (cat === 'sales') renderProducts(liveProducts.filter(p => p.isSale || p.category === 'sales' || (p.discountPct && p.discountPct > 0)));
      else if (cat === 'bestsellers') renderProducts(liveProducts.filter(p => p.isBest || p.category === 'bestsellers'));
    }

    const escAttr = (v) => String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/'/g, '&#39;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const escHtml = (v) => String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

    function renderProducts(list) {
      const container = document.getElementById('products-grid');
      if (list.length === 0) {
        container.innerHTML = `<p class="col-span-full text-center text-neutral-400 py-12">لا توجد قطع معروضة في هذا القسم حالياً.</p>`;
        return;
      }
      container.innerHTML = list.map((prod, idx) => {
        const coverImg = (prod.images && prod.images.length > 0) ? prod.images[0] : 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=800';
        const imgCount = (prod.images && prod.images.length > 0) ? prod.images.length : 1;
        const discountPct = parseInt(prod.discountPct) || 0;
        const hasBundle = prod.bundleConfig && prod.bundleConfig.enabled;
        const colorsArr = getProductColorsArray(prod);

        return `
        <div class="bg-white border border-laperla-border rounded-2xl group hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden">
          <div class="relative aspect-[3/4] overflow-hidden bg-neutral-100 cursor-pointer" onclick="openProductModal('${prod.id}')">
            <img src="${coverImg}" alt="${escAttr(prod.title)}${prod.titleFr ? ' - ' + escAttr(prod.titleFr) : ''} | la Pérla" loading="${idx < 4 ? 'eager' : 'lazy'}" decoding="async" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700">
            ${discountPct > 0
              ? `<span class="absolute top-2 left-2 bg-white/95 border border-rose-500 text-rose-700 text-[11px] sm:text-xs font-black px-2 py-0.5 rounded-md shadow-xs" dir="ltr">-${discountPct}%</span>`
              : (prod.isSale ? `<span class="absolute top-2 left-2 bg-rose-600 text-white text-[10px] font-black px-2 py-0.5 rounded-md shadow">Promo</span>` : '')
            }
            ${hasBundle ? `<span class="absolute bottom-2 right-2 bg-emerald-700/95 text-white text-[9px] sm:text-[10px] font-black px-2 py-0.5 rounded-md shadow">🎁 عرض باقة</span>` : ''}
            <span class="absolute top-2 right-2 bg-black/55 text-white text-[9px] font-bold px-1.5 py-0.5 rounded flex items-center gap-1">
              <i data-lucide="images" class="w-2.5 h-2.5 text-laperla-gold"></i> ${imgCount}
            </span>
          </div>

          <div class="p-2.5 sm:p-4 flex flex-col flex-1 justify-between">
            <div>
              <span class="text-[9px] sm:text-[11px] text-neutral-400 uppercase tracking-wide font-bold block truncate">${prod.titleFr || (prod.category === 'kids' ? 'ENFANTS' : 'FEMME')}</span>
              <h3 onclick="openProductModal('${prod.id}')" class="cursor-pointer text-xs sm:text-base text-neutral-900 font-black leading-snug line-clamp-1 mt-0.5 hover:text-laperla-brown">${prod.title}</h3>
              <div class="flex items-center gap-1.5 mt-1.5 flex-wrap">
                <span class="text-laperla-brown font-black text-sm sm:text-lg">${parseInt(prod.price).toLocaleString('ar-DZ')} دج</span>
                ${prod.oldPrice ? `<span class="text-[10px] sm:text-xs text-neutral-400 line-through font-bold">${prod.oldPrice}</span>` : ''}
              </div>
              <div class="flex items-center justify-between mt-1.5 text-[10px] text-neutral-500">
                <span class="truncate">المقاسات: ${prod.sizes || '38-44'}</span>
                <span class="shrink-0 bg-laperla-silk px-1.5 py-0.5 rounded text-laperla-brown font-bold">${colorsArr.length} ألوان</span>
              </div>
            </div>
            <button onclick="openProductModal('${prod.id}')" class="gold-btn w-full mt-2.5 py-2 sm:py-2.5 text-[11px] sm:text-xs font-black rounded-xl transition flex items-center justify-center gap-1">
              <span>اطلبي الآن</span>
            </button>
          </div>
        </div>
      `}).join('');
      lucide.createIcons();
    }

    function populateWilayas() {
      const select = document.getElementById('order-wilaya');
      select.innerHTML = '<option value="">-- اختاري الولاية --</option>';
      wilayasList.forEach(w => {
        const opt = document.createElement('option');
        opt.value = w.code;
        opt.textContent = `${w.code} - ${w.name}`;
        select.appendChild(opt);
      });
    }

    let communesPromise = null;
    function fetchCommunesData() {
      if (!communesPromise) {
        communesPromise = fetch('https://cdn.jsdelivr.net/gh/AbderrahmeneDZ/Wilaya-Of-Algeria@master/Commune_Of_Algeria.json')
          .then(res => res.json())
          .then(data => { allCommunesData = Array.isArray(data) ? data : []; })
          .catch(() => { communesPromise = null; });
      }
      return communesPromise;
    }

    async function onWilayaChange() {
      const wilayaCode = document.getElementById('order-wilaya').value;
      const communeSelect = document.getElementById('order-commune');
      communeSelect.innerHTML = '<option value="">-- اختاري البلدية --</option>';

      if (!wilayaCode) { calculateShippingCost(); return; }
      if (!NEW_WILAYAS_COMMUNES[wilayaCode] && allCommunesData.length === 0) {
        communeSelect.innerHTML = '<option value="">جاري التحميل...</option>';
        await fetchCommunesData();
        if (document.getElementById('order-wilaya').value !== wilayaCode) return;
        communeSelect.innerHTML = '<option value="">-- اختاري البلدية --</option>';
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
          const selectedW = wilayasList.find(w => w.code === wilayaCode);
          const opt = document.createElement('option');
          opt.value = `${selectedW.name} (البلدية المركزية)`;
          opt.textContent = `${selectedW.name} (البلدية المركزية)`;
          communeSelect.appendChild(opt);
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

      if (!Array.isArray(reviewImgs) || reviewImgs.length === 0) {
        section.classList.add('hidden');
        grid.innerHTML = '';
        return;
      }

      section.classList.remove('hidden');
      grid.innerHTML = reviewImgs.slice(0, 6).map((src, idx) => `
        <div onclick="openReviewLightbox('${src}')" class="relative aspect-[3/4] rounded-xl overflow-hidden border border-[#E5D4B7] hover:border-[#E07B00] cursor-pointer bg-white shadow-sm group transition">
          <img src="${src}" alt="رأي زبونة رقم ${idx + 1}" loading="lazy" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300">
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

    function renderModalBundleSelector() {
      const section = document.getElementById('modal-bundle-section');
      const container = document.getElementById('modal-bundle-options');
      if (!currentProduct) return;

      const cfg = currentProduct.bundleConfig;
      const unitPrice = parseInt(currentProduct.price) || 0;

      if (!cfg || !cfg.enabled || (!cfg.price2 && !cfg.price3)) {
        section.classList.add('hidden');
        selectedBundleQty = 1;
        return;
      }

      section.classList.remove('hidden');
      const unitLabel = cfg.unitLabel || 'قطعة';
      const options = [
        {
          qty: 1,
          title: `1 ${unitLabel}`,
          subtitle: 'السعر العادي للقطعة',
          price: unitPrice,
          save: 0,
          badge: ''
        }
      ];

      if (cfg.price2 && cfg.price2 > 0) {
        const save2 = (unitPrice * 2) - cfg.price2;
        const perUnit2 = Math.round(cfg.price2 / 2);
        options.push({
          qty: 2,
          title: `2 ${unitLabel}`,
          subtitle: `${perUnit2.toLocaleString('ar-DZ')} دج لكل ${unitLabel}`,
          price: cfg.price2,
          save: save2 > 0 ? save2 : 0,
          badge: !cfg.price3 ? 'الأكثر طلباً' : ''
        });
      }

      if (cfg.price3 && cfg.price3 > 0) {
        const save3 = (unitPrice * 3) - cfg.price3;
        const perUnit3 = Math.round(cfg.price3 / 3);
        options.push({
          qty: 3,
          title: `3 ${unitLabel}`,
          subtitle: `${perUnit3.toLocaleString('ar-DZ')} دج لكل ${unitLabel}`,
          price: cfg.price3,
          save: save3 > 0 ? save3 : 0,
          badge: 'أفضل قيمة'
        });
      }

      container.innerHTML = options.map(opt => {
        const isChecked = (selectedBundleQty === opt.qty);
        return `
          <div onclick="selectBundleQuantity(${opt.qty})"
               class="relative cursor-pointer border-[1.5px] rounded-xl p-2.5 transition flex items-center justify-between ${isChecked ? 'border-[#E07B00] bg-[#F2DEC0] shadow-sm' : 'border-[#DFC9A6] bg-[#F7EDE0] hover:border-[#E07B00]'}">
            ${opt.badge ? `<span class="absolute -top-2 left-3 bg-rose-600 text-white text-[9.5px] font-black px-2 py-0.5 rounded-full shadow-xs">${opt.badge}</span>` : ''}
            <div class="flex items-center gap-2.5">
              <span class="w-4 h-4 rounded-full border-[1.5px] flex items-center justify-center ${isChecked ? 'border-[#E07B00] bg-[#E07B00]' : 'border-neutral-400'}">
                ${isChecked ? '<span class="w-1.5 h-1.5 rounded-full bg-white"></span>' : ''}
              </span>
              <div>
                <span class="text-xs font-black text-neutral-900 block">${opt.title}</span>
                <span class="text-[10.5px] text-neutral-600 font-bold">${opt.subtitle}</span>
              </div>
            </div>
            <div class="text-left">
              <span class="text-sm font-black text-laperla-brown block whitespace-nowrap">${opt.price.toLocaleString('ar-DZ')} دج</span>
              ${opt.save > 0 ? `<span class="inline-block bg-emerald-700 text-white text-[9.5px] font-black px-1.5 py-0.5 rounded-md mt-0.5">وفّر ${opt.save.toLocaleString('ar-DZ')} دج</span>` : ''}
            </div>
          </div>
        `;
      }).join('');
    }

    function selectBundleQuantity(qty) {
      if (!currentProduct) return;
      selectedBundleQty = qty;
      const defaultPair = getFirstValidPair(currentProduct);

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

      updateModalHeaderColorBadge();

      container.innerHTML = bundleSelections.map((sel, slotIdx) => {
        const slotHeader = isMulti
          ? `<div class="kb-slot-title">${escHtml(unitLabel)} ${slotIdx + 1} — ${escHtml(sel.color)} (${escHtml(sel.size)})</div>`
          : '';

        const colorsHtml = prodColors.length > 1
          ? `<div>
               <label class="kb-label">اللون *</label>
               <div class="kb-chips">
                 ${prodColors.map(c => {
                   const isSelected = (c === sel.color);
                   const availInCurrentSize = isVariantAvailable(currentProduct, c, sel.size);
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
              <label class="kb-label">المقاس *</label>
              <div class="kb-sizes">${sizesHtml}</div>
            </div>
          </div>
        `;
      }).join('');

      const allValid = bundleSelections.every(sel => isVariantAvailable(currentProduct, sel.color, sel.size));
      const submitBtn = document.getElementById('submit-order-btn');
      if (!allValid) {
        submitBtn.disabled = true;
        submitBtn.classList.add('opacity-50', 'cursor-not-allowed');
        submitBtn.innerHTML = `<span>⚠️ أحد المقاسات المختارة غير متوفر</span>`;
      } else {
        submitBtn.disabled = false;
        submitBtn.classList.remove('opacity-50', 'cursor-not-allowed');
        submitBtn.innerHTML = `<span>أطلبي الآن – الدفع عند الاستلام</span><i data-lucide="check-circle" class="w-5 h-5 shrink-0"></i>`;
      }
      lucide.createIcons();
    }

    function onCustomerSelectSlotColor(slotIdx, color) {
      if (!currentProduct || !bundleSelections[slotIdx]) return;
      const prodSizes = getProductSizesArray(currentProduct);
      const currentSize = bundleSelections[slotIdx].size;

      if (isVariantAvailable(currentProduct, color, currentSize)) {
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

    function onCustomerSelectSlotSize(slotIdx, size) {
      if (!currentProduct || !bundleSelections[slotIdx]) return;
      const prodColors = getProductColorsArray(currentProduct);
      const prodSizes = getProductSizesArray(currentProduct);
      const currentColor = bundleSelections[slotIdx].color;

      if (isVariantAvailable(currentProduct, currentColor, size)) {
        bundleSelections[slotIdx].size = size;
        showVariantNotice('');
        renderModalVariantSlots();
        return;
      }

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
        title: 'يناير جاي والحفلة تحب طلة تبان ✨',
        sub: 'قفطان قبائلي من la Pérla بقماش مازيراتي فخم · تخفيض نهاية السنة والتوصيل لكل الولايات'
      }
    };

    function applyAdMatch(prodId) {
      const banner = document.getElementById('ad-match-banner');
      if (!banner) return;
      const m = AD_MATCH[String(prodId)];
      if (!m) { banner.classList.add('hidden'); return; }
      document.getElementById('ad-match-title').textContent = m.title;
      document.getElementById('ad-match-sub').textContent = m.sub;
      banner.classList.remove('hidden');
    }

    function openProductModal(productId) {
      currentProduct = liveProducts.find(p => p.id == productId);
      if (!currentProduct) return;
      applyAdMatch(currentProduct.id);

      selectedImageIndex = 0;
      selectedBundleQty = 1;
      const initialPair = getFirstValidPair(currentProduct);
      bundleSelections = [{ color: initialPair.color, size: initialPair.size }];

      document.getElementById('modal-title').textContent = currentProduct.title;
      document.getElementById('modal-price').textContent = `${parseInt(currentProduct.price).toLocaleString('ar-DZ')} دج`;
      document.getElementById('modal-old-price').textContent = currentProduct.oldPrice || '';
      document.getElementById('modal-description').textContent = currentProduct.description || '';

      const discBadge = document.getElementById('modal-discount-badge');
      const discountPct = parseInt(currentProduct.discountPct) || 0;
      if (discountPct > 0) {
        discBadge.textContent = `خصم -${discountPct}%`;
        discBadge.classList.remove('hidden');
      } else {
        discBadge.classList.add('hidden');
      }

      showVariantNotice('');
      renderModalProductReviews(currentProduct.reviewImages || []);
      renderModalBundleSelector();
      renderModalVariantSlots();

      const imagesList = (currentProduct.images && currentProduct.images.length > 0) ? currentProduct.images : [
        'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=800'
      ];
      document.getElementById('modal-thumb').src = imagesList[0];

      renderModalImageGallery(imagesList, 0);
      if (!currentProduct.fullLoaded) {
        const pid = currentProduct.id;
        ensureFullProduct(pid).then(full => {
          if (!full || !currentProduct || currentProduct.id != pid) return;
          currentProduct = full;
          const imgs = full.images.length ? full.images : imagesList;
          document.getElementById('modal-thumb').src = imgs[0];
          renderModalImageGallery(imgs, selectedImageIndex);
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
      modal.classList.remove('hidden');
      modal.scrollTop = 0;
      lucide.createIcons();
    }

    function closeProductModal() {
      document.getElementById('product-modal').classList.add('hidden');
    }

    function renderModalImageGallery(images, activeIndex) {
      selectedImageIndex = activeIndex;
      document.getElementById('modal-main-image').src = images[activeIndex];
      document.getElementById('modal-photo-counter').textContent = `صورة ${activeIndex + 1} من ${images.length}`;

      document.getElementById('modal-thumbnails').innerHTML = images.map((imgSrc, idx) => `
        <div onclick="switchModalGalleryImage(${idx})" class="w-16 shrink-0 aspect-square rounded-xl border-2 cursor-pointer overflow-hidden transition ${idx === activeIndex ? 'border-[#E07B00] ring-2 ring-amber-200' : 'border-[#E5D4B7] opacity-65 hover:opacity-100'}">
          <img src="${imgSrc}" alt="صورة مصغرة للقطعة" loading="lazy" class="w-full h-full object-cover">
        </div>
      `).join('');
    }

    function switchModalGalleryImage(index) {
      const imagesList = (currentProduct.images && currentProduct.images.length > 0) ? currentProduct.images : [];
      if (imagesList.length > 0) {
        renderModalImageGallery(imagesList, index);
      }
    }

    function calculateShippingCost() {
      if (!currentProduct) return;
      const wilayaCode = document.getElementById('order-wilaya').value;
      const shippingType = document.querySelector('input[name="order-shipping-type"]:checked')?.value || 'home';

      let shipping = 0;
      if (wilayaCode) {
        if (shippingRatesByWilaya[wilayaCode]) {
          shipping = shippingType === 'home' ? shippingRatesByWilaya[wilayaCode].home : shippingRatesByWilaya[wilayaCode].desk;
        } else {
          shipping = shippingType === 'home' ? 900 : 700;
        }
      }

      const itemsPrice = getCurrentBundleItemsPrice();
      const total = itemsPrice + shipping;
      const itemLabelEl = document.getElementById('price-item-label');
      if (itemLabelEl) {
        itemLabelEl.textContent = selectedBundleQty > 1 ? `سعر الباقة (${selectedBundleQty} قطع):` : 'سعر القطعة:';
      }

      document.getElementById('price-item-summary').textContent = `${itemsPrice.toLocaleString('ar-DZ')} دج`;
      document.getElementById('price-shipping-summary').textContent = wilayaCode ? `${shipping.toLocaleString('ar-DZ')} دج` : 'حسب الولاية';
      document.getElementById('price-total-summary').textContent = wilayaCode ? `${total.toLocaleString('ar-DZ')} دج` : `${itemsPrice.toLocaleString('ar-DZ')} دج + التوصيل`;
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

    function parseOrderMetadataFromAddress(rawAddress) {
      const str = String(rawAddress || '');
      const marker = '||META:';
      if (!str.includes(marker)) {
        return { cleanAddress: str.trim(), meta: null };
      }
      const parts = str.split(marker);
      let meta = null;
      try { meta = JSON.parse(parts[1]); } catch (e) {}
      return { cleanAddress: parts[0].trim(), meta };
    }

    function parseOrderTimestamp(dateStr) {
      if (!dateStr) return 0;
      const s = String(dateStr)
        .replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d))
        .replace(/[\u200e\u200f\u202a-\u202e]/g, '')
        .trim();

      const m = s.match(/(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})(?:[^\d]+(\d{1,2}):(\d{1,2})(?::(\d{1,2}))?(?:\s*(AM|PM|ص|م))?)?/i);
      if (m) {
        const day = parseInt(m[1], 10);
        const month = parseInt(m[2], 10) - 1;
        const year = parseInt(m[3], 10);
        let hour = m[4] ? parseInt(m[4], 10) : 0;
        const min = m[5] ? parseInt(m[5], 10) : 0;
        const sec = m[6] ? parseInt(m[6], 10) : 0;
        const ampm = (m[7] || '').toUpperCase();
        if ((ampm === 'PM' || ampm === 'م') && hour < 12) hour += 12;
        if ((ampm === 'AM' || ampm === 'ص') && hour === 12) hour = 0;
        const dt = new Date(year, month, day, hour, min, sec).getTime();
        if (!isNaN(dt)) return dt;
      }
      const parsed = Date.parse(s);
      return isNaN(parsed) ? 0 : parsed;
    }

    function formatOrderTimeHM(ts) {
      if (!ts || isNaN(ts)) return '--:--';
      const d = new Date(ts);
      return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
    }

    function formatOrderDateShort(ts) {
      if (!ts || isNaN(ts)) return '';
      const d = new Date(ts);
      return `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`;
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

    // أول تفاعل مع نموذج الطلب (نقر على حقل أو اختيار) = بدء الطلب فعلاً
    document.addEventListener('focusin', (ev) => {
      const t = ev.target;
      if (t && t.closest && t.closest('#order-form')) {
        fetchCommunesData();
        trackCheckoutForCurrentSelection(selectedBundleQty || 1);
      }
    });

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

      const botTrap = document.getElementById('bot-trap-field')?.value;
      if (botTrap) return false;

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
      submitBtn.textContent = "جاري التحقق وتثبيت الحجز...";

      const name = document.getElementById('order-name').value.trim();
      const wilayaSelect = document.getElementById('order-wilaya');
      const wilayaName = wilayaSelect.options[wilayaSelect.selectedIndex]?.text || '';
      const commune = document.getElementById('order-commune').value || 'المركز';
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
            website: document.getElementById('bot-trap-field')?.value || ''
          })
        });
        const out = await res.json().catch(() => ({}));
        apiOk = res.ok && out && out.ok === true;
      } catch (err) {}

      if (!apiOk) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = `<span>أطلبي الآن – الدفع عند الاستلام</span><i data-lucide="check-circle" class="w-5 h-5 shrink-0"></i>`;
        lucide.createIcons();
        alert('⚠️ تعذّر تسجيل طلبيتك بسبب مشكل في الاتصال. يرجى المحاولة مرة أخرى، أو الاتصال بنا على الرقم 0' + String(CONFIG.MANAGER_PHONE).slice(3));
        return;
      }

      localStorage.setItem('laperla_last_submit_time', nowTs);
      // حدث Purchase يتبعث غير بعد ما الطلبية تتسجل فعلاً
      firePurchasePixelImmediate(orderId, totalAmount, productTitleWithBundle, currentProduct.id, selectedBundleQty);

      closeProductModal();
      document.getElementById('order-form').reset();
      submitBtn.disabled = false;
      submitBtn.innerHTML = `<span>أطلبي الآن – الدفع عند الاستلام</span><i data-lucide="check-circle" class="w-5 h-5 shrink-0"></i>`;

      document.getElementById('thank-cust-name').textContent = name;
      document.getElementById('thank-order-id').textContent = orderId;

      const thankModal = document.getElementById('thank-you-modal');
      thankModal.classList.remove('hidden');
      thankModal.classList.add('flex');
      lucide.createIcons();
    }

    function closeThankYouModal() {
      const thankModal = document.getElementById('thank-you-modal');
      thankModal.classList.add('hidden');
      thankModal.classList.remove('flex');
    }

    function saveOrder(order) {
      let orders = JSON.parse(localStorage.getItem('laperla_orders') || '[]');
      orders.unshift(order);
      localStorage.setItem('laperla_orders', JSON.stringify(orders));
      allOrdersList = orders.map(o => ({ ...o, createdAt: o.createdAt || parseOrderTimestamp(o.date) }));
      renderOrdersInDashboard();
    }

    // ===== الأرقام الممنوعة من الطلب =====
    // نكتبو الرقم كيما يتسجل في الطلبيات: 0 + 9 أرقام (0796… / +213796… / 213 796… كلهم نفس الرقم)
    function normalizeDzPhone(raw) {
      let d = String(raw || '').replace(/[^0-9]/g, '');
      if (d.startsWith('00213')) d = d.slice(5);
      else if (d.startsWith('213')) d = d.slice(3);
      if (d.length === 9 && /^[567]/.test(d)) d = '0' + d;
      return /^0[567]\d{8}$/.test(d) ? d : null;
    }
    async function loadBlockedPhones() {
      const list = document.getElementById('blocked-phones-list');
      if (!list) return;
      list.innerHTML = '<p class="text-[11px] text-neutral-400">جاري التحميل...</p>';
      const { data, error } = await db.from('blocked_phones').select('phone,created_at').order('created_at', { ascending: false });
      if (error) { list.innerHTML = '<p class="text-[11px]" style="color:#be123c">⚠️ ما قدرناش نجيبو القائمة، عاود افتحها.</p>'; return; }
      if (!data || !data.length) { list.innerHTML = '<p class="text-[11px] text-neutral-500">حتى رقم ممنوع.</p>'; return; }
      list.innerHTML = data.map(r => `
        <div class="flex items-center justify-between bg-white border border-rose-200 rounded-lg px-3 py-2">
          <span class="font-mono font-black text-sm" dir="ltr">${escHtml(r.phone)}</span>
          <button type="button" onclick="removeBlockedPhone('${escAttr(r.phone)}')" class="text-xs font-black text-neutral-600 underline">نحيه من القائمة</button>
        </div>`).join('');
    }
    async function addBlockedPhone() {
      const input = document.getElementById('blocked-phone-input');
      const phone = normalizeDzPhone(input && input.value);
      if (!phone) { showAdminToast('⚠️ الرقم ماشي صحيح. اكتبو هكذا: 0796247206', false); return; }
      const { error } = await db.from('blocked_phones').upsert([{ phone }], { onConflict: 'phone' });
      if (error) { showAdminToast('⚠️ ما تحفظش. عاود جرب.', false); return; }
      const check = await db.from('blocked_phones').select('phone').eq('phone', phone);
      if (check.error || !check.data || !check.data.length) { showAdminToast('⚠️ ما تحفظش. عاود جرب.', false); return; }
      if (input) input.value = '';
      showAdminToast(`✅ الرقم ${phone} ولا ممنوع`);
      loadBlockedPhones();
    }
    async function removeBlockedPhone(phone) {
      const { error } = await db.from('blocked_phones').delete().eq('phone', phone);
      if (error) { showAdminToast('⚠️ ما تنحاش. عاود جرب.', false); return; }
      showAdminToast(`✅ الرقم ${phone} يقدر يطلب من جديد`);
      loadBlockedPhones();
    }

    // ===== التعديلات اللي مازال ما تحفظوش في قاعدة البيانات =====
    // كل تبديل (الحالة ولا تعديل الطلبية) يتبعث دغيا. إذا ما تحفظش يبقى هنا حتى يتحفظ،
    // وزر «💾 حفظ كل التعديلات» يعاود يبعثهم ويتأكد من قاعدة البيانات.
    const PENDING_WRITES_KEY = 'laperla_pending_order_writes';
    function getPendingWrites() {
      try { return JSON.parse(localStorage.getItem(PENDING_WRITES_KEY) || '{}') || {}; } catch (e) { return {}; }
    }
    function setPendingWrites(obj) {
      try { localStorage.setItem(PENDING_WRITES_KEY, JSON.stringify(obj)); } catch (e) {}
      updateSaveIndicator();
    }
    function queueOrderWrite(order, orderId, payload, localFields) {
      const all = getPendingWrites();
      const prev = all[orderId] || {};
      all[orderId] = {
        sid: (order && order.supabaseId) || prev.sid || null,
        payload: { ...(prev.payload || {}), ...payload },
        local: { ...(prev.local || {}), ...(localFields || {}) }
      };
      setPendingWrites(all);
    }
    async function pushOrderWrite(orderId) {
      const all = getPendingWrites();
      const entry = all[orderId];
      if (!entry) return true;
      try {
        const q = entry.sid
          ? db.from('orders').update(entry.payload).eq('id', entry.sid).select('id')
          : db.from('orders').update(entry.payload).eq('order_number', orderId).select('id');
        const { data, error } = await q;
        if (error || !Array.isArray(data) || data.length === 0) return false;
      } catch (e) { return false; }
      const now = getPendingWrites();
      if (now[orderId] && JSON.stringify(now[orderId].payload) === JSON.stringify(entry.payload)) {
        delete now[orderId];
        setPendingWrites(now);
      }
      return true;
    }
    function updateSaveIndicator() {
      const el = document.getElementById('orders-save-indicator');
      if (!el) return;
      const n = Object.keys(getPendingWrites()).length;
      el.textContent = n ? `⏳ ${n} تعديلات ما تحفظوش` : '✅ كلشي محفوظ';
      el.style.color = n ? '#b45309' : '#047857';
    }
    async function saveAllOrderChanges() {
      const btn = document.getElementById('btn-save-all-orders');
      if (btn) { btn.disabled = true; btn.dataset.label = btn.dataset.label || btn.innerHTML; btn.textContent = 'جاري الحفظ...'; }
      const ids = Object.keys(getPendingWrites());
      let failed = 0;
      for (const id of ids) { if (!(await pushOrderWrite(id))) failed++; }
      await loadOrders();
      // نتأكدو من قاعدة البيانات بلي الحالة تاع كل طلبية هي اللي تشوفها
      let mismatch = 0;
      try {
        const { data, error } = await db.from('orders').select('id,status');
        if (error) throw error;
        const byId = new Map((data || []).map(r => [r.id, r.status]));
        const stillPending = getPendingWrites();
        allOrdersList.forEach(o => {
          if (!stillPending[o.id] && o.supabaseId && byId.has(o.supabaseId) && byId.get(o.supabaseId) !== o.status) mismatch++;
        });
      } catch (e) { failed = failed || 1; }
      if (btn) { btn.disabled = false; btn.innerHTML = btn.dataset.label; if (window.lucide) lucide.createIcons(); }
      updateSaveIndicator();
      if (failed || mismatch) {
        showAdminToast(`⚠️ ${failed + mismatch} تعديلات ما تحفظوش. تأكد من الإنترنت وعاود اضغط «حفظ كل التعديلات».`, false);
      } else {
        showAdminToast('✅ كل التعديلات محفوظة في قاعدة البيانات');
      }
    }
    window.addEventListener('beforeunload', (e) => {
      if (Object.keys(getPendingWrites()).length) { e.preventDefault(); e.returnValue = ''; }
    });

    // الطلبيات اللي تحذفت من هاذ الجهاز: ما يرجعوش للقائمة حتى لو تحديث قديم وصل من بعد الحذف
    let ordersLoadSeq = 0;
    const DELETED_ORDERS_KEY = 'laperla_deleted_orders';
    function getDeletedOrderKeys() {
      try { return new Set(JSON.parse(localStorage.getItem(DELETED_ORDERS_KEY) || '[]')); } catch (e) { return new Set(); }
    }
    function rememberDeletedOrder(order, orderId) {
      const keys = Array.from(getDeletedOrderKeys());
      if (order && order.supabaseId) keys.push('sid:' + order.supabaseId);
      keys.push('num:' + orderId);
      try { localStorage.setItem(DELETED_ORDERS_KEY, JSON.stringify(keys.slice(-500))); } catch (e) {}
    }
    function isDeletedOrder(o, keys) {
      return (o.supabaseId && keys.has('sid:' + o.supabaseId)) || (o.id && keys.has('num:' + o.id));
    }

    async function loadOrders() {
      const mySeq = ++ordersLoadSeq;
      const localOrders = JSON.parse(localStorage.getItem('laperla_orders') || '[]').map(o => ({
        ...o,
        createdAt: o.createdAt || parseOrderTimestamp(o.date)
      }));

      try {
        const { data, error } = await db.from('orders').select('*').order('created_at', { ascending: false });
        if (!error && Array.isArray(data)) {
          const localById = new Map();
          localOrders.forEach(lo => { if (lo.id) localById.set(lo.id, lo); });

          const mappedSupabase = data.map(o => {
            const orderNum = o.order_number || ('LP-' + String(o.id).slice(0, 5));
            const localMatch = localById.get(orderNum);
            const { cleanAddress, meta } = parseOrderMetadataFromAddress(o.address);
            const createdMs = o.created_at ? new Date(o.created_at).getTime() : (localMatch?.createdAt || Date.now());

            const rawCust = String(o.customer_name || '');
            let extractedName = rawCust;
            let extractedDetails = '';
            const parenIdx = rawCust.indexOf('(');
            if (parenIdx > -1) {
              extractedName = rawCust.slice(0, parenIdx).trim();
              extractedDetails = rawCust.slice(parenIdx + 1).replace(/\)$/, '').trim();
            }

            const shippingType = meta?.shippingType
              || (cleanAddress.includes('مكتب') ? 'استلام من مكتب التوصيل' : 'توصيل للمنزل');

            return {
              supabaseId: o.id,
              id: orderNum,
              createdAt: createdMs,
              date: new Date(createdMs).toLocaleString('ar-DZ'),
              product: meta?.product || localMatch?.product || extractedDetails || 'قطعة من المتجر',
              color: meta?.color !== undefined ? meta.color : (localMatch?.color || ''),
              size: meta?.size !== undefined ? meta.size : (localMatch?.size || ''),
              customerName: extractedName || localMatch?.customerName || 'عميلة',
              phone: o.phone || localMatch?.phone || '',
              wilaya: o.wilaya_name || localMatch?.wilaya || '',
              wilayaCode: o.wilaya_code ? String(o.wilaya_code).padStart(2, '0') : (localMatch?.wilayaCode || ''),
              commune: o.commune || localMatch?.commune || '',
              shippingType: shippingType,
              total: (meta?.total !== undefined && meta?.total !== null) ? parseInt(meta.total) : (o.total_price || localMatch?.total || 0),
              quantity: parseInt(o.quantity, 10) || localMatch?.quantity || 1,
              status: o.status || localMatch?.status || 'قيد الانتظار',
              notes: meta?.notes !== undefined ? meta.notes : (localMatch?.notes || ''),
              confirmedBy: o.confirmed_by || '',
              productName: o.product_name || '',
              productId: o.product_id || '',
              productPrice: o.product_price != null ? parseInt(o.product_price, 10) : null,
              shippingFee: o.shipping_fee != null ? parseInt(o.shipping_fee, 10) : null,
              fromSupabase: true
            };
          });

          // تحديث قديم (بدا قبل حذف ولا تحديث آخر): ما نطبقوهش باش ما ترجعش طلبية محذوفة
          if (mySeq !== ordersLoadSeq) return;
          // التعديلات اللي مازال ما تحفظوش: نوريوها كيما بدلتها (ما ترجعش للقديم)
          const pendingAll = getPendingWrites();
          let pendingChanged = false;
          Object.keys(pendingAll).forEach(pid => {
            const m = mappedSupabase.find(o => o.id === pid || (pendingAll[pid].sid && o.supabaseId === pendingAll[pid].sid));
            if (m) Object.assign(m, pendingAll[pid].local || {});
            else { delete pendingAll[pid]; pendingChanged = true; } // الطلبية ما بقاتش في قاعدة البيانات
          });
          if (pendingChanged) setPendingWrites(pendingAll);
          const deletedKeys = getDeletedOrderKeys();
          const supaIds = new Set(mappedSupabase.map(s => s.id));
          const onlyLocal = localOrders.filter(lo => lo.id && !supaIds.has(lo.id) && !lo.fromSupabase && !isDeletedOrder(lo, deletedKeys));
          allOrdersList = [...mappedSupabase.filter(o => !isDeletedOrder(o, deletedKeys)), ...onlyLocal].sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
          localStorage.setItem('laperla_orders', JSON.stringify(allOrdersList));
          renderOrdersInDashboard();
          return;
        }
      } catch (e) {}

      if (mySeq !== ordersLoadSeq) return;
      const deletedKeysLocal = getDeletedOrderKeys();
      allOrdersList = localOrders.filter(o => !isDeletedOrder(o, deletedKeysLocal)).sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
      renderOrdersInDashboard();
    }

    // الزر «تحديث السجل» تنحّى: السجل يتحدّث وحدو (realtime) وكي ترجع للصفحة
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible' && typeof isAdminLoggedIn !== 'undefined' && isAdminLoggedIn) loadOrders();
    });

    function initOrdersRealtime() {
      if (ordersRealtimeSubscribed) return;
      try {
        ordersRealtimeSubscribed = true;
        db.channel('admin-orders-realtime')
          .on('postgres_changes', { event: '*', schema: 'public', table: 'orders' }, () => {
            if (isAdminLoggedIn) loadOrders();
          })
          .subscribe();
      } catch (e) {}
    }

    function getOrdersDayBoundaries() {
      const now = new Date();
      const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0, 0).getTime();
      const endOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59, 999).getTime();
      const startOfYesterday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1, 0, 0, 0, 0).getTime();
      const endOfYesterday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1, 23, 59, 59, 999).getTime();
      return { startOfToday, endOfToday, startOfYesterday, endOfYesterday };
    }

    function toggleOrdersDayMenu(force) {
      const m = document.getElementById('orders-day-menu');
      if (!m) return;
      const open = typeof force === 'boolean' ? force : m.classList.contains('hidden');
      m.classList.toggle('hidden', !open);
    }
    document.addEventListener('click', (e) => {
      const p = document.getElementById('orders-day-picker');
      if (p && !p.contains(e.target)) toggleOrdersDayMenu(false);
    });

    function formatPickedDate(ymd) {
      const [y, m, d] = String(ymd || '').split('-');
      return (y && m && d) ? `${d}/${m}/${y}` : '';
    }

    function switchOrderFilter(filter, dateVal) {
      if (filter === 'date') {
        if (!dateVal) return;
        activeOrderDate = dateVal;
      } else {
        const di = document.getElementById('orders-day-date');
        if (di) di.value = '';
      }
      activeOrderFilter = filter;
      toggleOrdersDayMenu(false);
      renderOrdersInDashboard();
    }

    function toggleOrdersSortDirection() {
      ordersSortAsc = !ordersSortAsc;
      const label = document.getElementById('orders-sort-label');
      if (label) label.textContent = ordersSortAsc ? 'الترتيب: الأقدم ساعة ودقيقة' : 'الترتيب: الأحدث ساعة ودقيقة';
      renderOrdersInDashboard();
    }

    function onOrdersSearchChange(val) {
      ordersSearchQuery = String(val || '').trim().toLowerCase();
      renderOrdersInDashboard();
    }


    /* ================= حجم جدول الطلبيات (أصبعين ولا ➖ ➕) ================= */
    let ordersZoom = null;
    function applyOrdersZoom(z) {
      ordersZoom = Math.min(1.6, Math.max(0.3, Math.round(z * 100) / 100));
      const t = document.getElementById('orders-table');
      if (t) t.style.setProperty('--orders-zoom', ordersZoom);
      const l = document.getElementById('orders-zoom-label');
      if (l) l.textContent = Math.round(ordersZoom * 100) + '%';
      try { localStorage.setItem('laperla_orders_zoom', String(ordersZoom)); } catch (e) {}
    }
    function changeOrdersZoom(d) { applyOrdersZoom((ordersZoom || 1) + d); }
    function fitOrdersZoom() {
      const w = document.getElementById('orders-zoom-wrap');
      const t = document.getElementById('orders-table');
      if (!w || !t) return;
      t.style.setProperty('--orders-zoom', 1);
      const full = t.scrollWidth || 1;
      applyOrdersZoom(Math.min(1, (w.clientWidth - 4) / full));
    }
    function initOrdersZoom() {
      if (ordersZoom !== null) return;
      let saved = null;
      try { saved = parseFloat(localStorage.getItem('laperla_orders_zoom')); } catch (e) {}
      if (saved && saved > 0) applyOrdersZoom(saved);
      else if (window.innerWidth < 768) fitOrdersZoom();
      else applyOrdersZoom(1);
      const w = document.getElementById('orders-zoom-wrap');
      if (!w) return;
      // زوم بالصباع بالشوية: أثناء الحركة نكبّرو بـ transform (سلس)، وكي يطلق الصباع نثبّتو الحجم
      const t = document.getElementById('orders-table');
      let startDist = 0, startZoom = 1, pinchZoom = null, raf = 0;
      const dist = (e) => Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
      const clampZ = (z) => Math.min(1.6, Math.max(0.3, z));
      const endPinch = () => {
        if (startDist > 0 && pinchZoom !== null && t) {
          t.style.transform = '';
          t.style.transformOrigin = '';
          t.style.willChange = '';
          applyOrdersZoom(pinchZoom);
        }
        startDist = 0; pinchZoom = null;
      };
      w.addEventListener('touchstart', (e) => {
        if (e.touches.length === 2) {
          startDist = dist(e); startZoom = ordersZoom || 1; pinchZoom = startZoom;
          if (t) { t.style.transformOrigin = (getComputedStyle(t).direction === 'rtl' ? 'top right' : 'top left'); t.style.willChange = 'transform'; }
        }
      }, { passive: true });
      w.addEventListener('touchmove', (e) => {
        if (e.touches.length !== 2 || startDist <= 0) return;
        e.preventDefault();
        const ratio = dist(e) / startDist;
        pinchZoom = clampZ(startZoom * Math.pow(ratio, 0.6)); // 0.6 = يكبر بالشوية
        if (!raf) raf = requestAnimationFrame(() => { raf = 0; if (t && startDist > 0 && pinchZoom !== null) t.style.transform = `scale(${pinchZoom / startZoom})`; });
      }, { passive: false });
      w.addEventListener('touchend', (e) => { if (e.touches.length < 2) endPinch(); }, { passive: true });
      w.addEventListener('touchcancel', endPinch, { passive: true });
    }
    function renderOrdersInDashboard() {
      updateSaveIndicator();
      const sourceOrders = (allOrdersList && allOrdersList.length > 0)
        ? allOrdersList
        : JSON.parse(localStorage.getItem('laperla_orders') || '[]').map(o => ({ ...o, createdAt: o.createdAt || parseOrderTimestamp(o.date) }));

      const { startOfToday, endOfToday, startOfYesterday, endOfYesterday } = getOrdersDayBoundaries();
      const todayOrders = sourceOrders.filter(o => (o.createdAt || 0) >= startOfToday && (o.createdAt || 0) <= endOfToday);
      const yesterdayOrders = sourceOrders.filter(o => (o.createdAt || 0) >= startOfYesterday && (o.createdAt || 0) <= endOfYesterday);

      const elCountToday = document.getElementById('count-orders-today');
      const elCountYesterday = document.getElementById('count-orders-yesterday');
      const elCountAll = document.getElementById('count-orders-all');
      if (elCountToday) elCountToday.textContent = todayOrders.length;
      if (elCountYesterday) elCountYesterday.textContent = yesterdayOrders.length;
      if (elCountAll) elCountAll.textContent = sourceOrders.length;

      let filteredOrders = sourceOrders;
      if (activeOrderFilter === 'today') filteredOrders = todayOrders;
      else if (activeOrderFilter === 'yesterday') filteredOrders = yesterdayOrders;
      else if (activeOrderFilter === 'date' && activeOrderDate) {
        const [y, m, d] = activeOrderDate.split('-').map(Number);
        const start = new Date(y, m - 1, d, 0, 0, 0, 0).getTime();
        const end = new Date(y, m - 1, d, 23, 59, 59, 999).getTime();
        filteredOrders = sourceOrders.filter(o => (o.createdAt || 0) >= start && (o.createdAt || 0) <= end);
      }

      const dayLabel = document.getElementById('orders-day-label');
      const dayCount = document.getElementById('orders-day-count');
      if (dayLabel) dayLabel.textContent = activeOrderFilter === 'today' ? 'طلبيات اليوم'
        : activeOrderFilter === 'yesterday' ? 'طلبيات الأمس'
        : activeOrderFilter === 'date' ? `طلبيات ${formatPickedDate(activeOrderDate)}` : 'كل الطلبيات';
      if (dayCount) dayCount.textContent = filteredOrders.length;

      if (ordersSearchQuery) {
        filteredOrders = filteredOrders.filter(o => `${o.id || ''} ${o.customerName || ''} ${o.phone || ''} ${o.wilaya || ''} ${o.commune || ''} ${o.product || ''}`.toLowerCase().includes(ordersSearchQuery));
      }

      const sortedOrders = [...filteredOrders].sort((a, b) => ordersSortAsc ? ((a.createdAt || 0) - (b.createdAt || 0)) : ((b.createdAt || 0) - (a.createdAt || 0)));
      visibleOrdersForExport = sortedOrders;
      const tbody = document.getElementById('orders-table-body');
      const totalRev = sortedOrders.reduce((sum, o) => sum + parseInt(o.total || 0), 0);

      const statOrdersLabel = document.getElementById('stat-orders-label');
      const statRevenueLabel = document.getElementById('stat-revenue-label');
      if (statOrdersLabel && statRevenueLabel) {
        if (activeOrderFilter === 'today') { statOrdersLabel.textContent = 'طلبيات اليوم'; statRevenueLabel.textContent = 'مبيعات اليوم'; }
        else if (activeOrderFilter === 'yesterday') { statOrdersLabel.textContent = 'طلبيات الأمس'; statRevenueLabel.textContent = 'مبيعات الأمس'; }
        else if (activeOrderFilter === 'date') { statOrdersLabel.textContent = `طلبيات ${formatPickedDate(activeOrderDate)}`; statRevenueLabel.textContent = `مبيعات ${formatPickedDate(activeOrderDate)}`; }
        else { statOrdersLabel.textContent = 'إجمالي كل الطلبيات'; statRevenueLabel.textContent = 'المبيعات الإجمالية'; }
      }

      document.getElementById('stat-total-orders').textContent = sortedOrders.length;
      document.getElementById('stat-total-revenue').textContent = `${totalRev.toLocaleString('ar-DZ')} دج`;

      if (sortedOrders.length === 0) {
        const emptyText = activeOrderFilter === 'today' ? 'لا توجد طلبيات مسجلة اليوم حتى الآن.' : (activeOrderFilter === 'yesterday' ? 'لا توجد طلبيات مسجلة يوم أمس.' : activeOrderFilter === 'date' ? `لا توجد طلبيات في ${formatPickedDate(activeOrderDate)}.` : 'لا توجد طلبيات مطابقة للبحث أو مسجلة حتى الآن.');
        tbody.innerHTML = `<tr><td colspan="8" class="text-center p-8 text-neutral-400">${emptyText}</td></tr>`;
        return;
      }

      const dupIds = findDuplicateOrderIds(sourceOrders);
      tbody.innerHTML = sortedOrders.map((o) => {
        const cleanPhone = String(o.phone || '').replace(/[^0-9]/g, '');
        const waPhone = cleanPhone.startsWith('0') ? '213' + cleanPhone.substring(1) : (cleanPhone.length === 9 ? '213' + cleanPhone : cleanPhone);
        const waUrl = buildOrderWhatsAppUrl(o, waPhone);

        let badgeColor = 'bg-amber-100 text-amber-800';
        if (o.status === 'مؤكدة') badgeColor = 'bg-emerald-100 text-emerald-800';
        else if (o.status === 'في مكتب التوصيل') badgeColor = 'bg-blue-100 text-blue-800';
        else if (o.status === 'تم التوصيل') badgeColor = 'bg-teal-100 text-teal-900';
        else if (o.status === 'ملغاة') badgeColor = 'bg-rose-100 text-rose-800';

        const timeHM = formatOrderTimeHM(o.createdAt);
        const dateShort = formatOrderDateShort(o.createdAt);

        return `
        <tr class="hover:bg-neutral-50 transition">
          <td class="p-4">
            <span class="block font-mono font-black text-laperla-brown">${escHtml(o.id)}</span>
            <span class="inline-flex items-center gap-1 mt-1 bg-blue-50 text-blue-800 border border-blue-200 px-2 py-0.5 rounded-md text-[11px] font-mono font-black" dir="ltr">🕒 ${timeHM}</span>
            <span class="block text-[10px] text-neutral-400 mt-0.5 font-mono">${dateShort || escHtml(o.date || '')}</span>
          </td>
          <td class="p-4">
            <span class="block font-black text-neutral-900">${escHtml(o.customerName)}</span>
            ${o.confirmedBy ? `<span class="block mt-1 text-[10px] text-emerald-700 font-bold">✔️ أكّدها: ${escHtml(o.confirmedBy)}</span>` : ''}
            ${o.notes ? `<span class="inline-block mt-1 bg-amber-50 border border-amber-200 text-amber-800 text-[10px] px-2 py-0.5 rounded-md">📝 ${escHtml(o.notes)}</span>` : ''}
          </td>
          <td class="p-4">
            <div class="flex items-center gap-1.5">
              <a href="tel:${cleanPhone}" class="bg-neutral-100 hover:bg-neutral-200 text-neutral-800 px-2.5 py-1 rounded-lg text-xs flex items-center gap-1 transition" title="اتصال مباشر"><i data-lucide="phone" class="w-3.5 h-3.5"></i> ${cleanPhone}</a>
              <a href="${escAttr(waUrl)}" target="_blank" rel="noopener noreferrer" class="bg-emerald-600 hover:bg-emerald-700 text-white p-1.5 rounded-lg transition" title="ابعث رسالة تأكيد الطلبية في الواتساب"><i data-lucide="message-circle" class="w-3.5 h-3.5"></i></a>
            </div>
          </td>
          <td class="p-4">
            <span class="block font-extrabold text-neutral-900">${escHtml(o.product)}</span>
            <span class="text-[11px] text-neutral-500 font-bold">اللون: ${escHtml(o.color || '-')} | المقاس: ${escHtml(o.size || '-')}${(parseInt(o.quantity) || 1) > 1 ? ` | الكمية: ${parseInt(o.quantity)}` : ''}</span>
          </td>
          <td class="p-4">
            <span class="block font-extrabold">${escHtml(o.wilaya)}</span>
            <span class="text-[11px] text-neutral-500 font-bold">${escHtml(o.commune)} (${escHtml(o.shippingType)})</span>
          </td>
          <td class="p-4 font-black text-laperla-brown">${parseInt(o.total || 0).toLocaleString('ar-DZ')} دج</td>
          <td class="p-4">
            <select onchange="updateOrderStatus('${escAttr(o.id)}', this.value)" class="text-xs font-black p-1.5 rounded-lg border border-neutral-300 ${badgeColor} outline-none cursor-pointer">
              <option value="قيد الانتظار" ${o.status === 'قيد الانتظار' ? 'selected' : ''}>🟡 قيد الانتظار</option>
              <option value="مؤكدة" ${o.status === 'مؤكدة' ? 'selected' : ''}>🟢 مؤكدة</option>
              <option value="في مكتب التوصيل" ${o.status === 'في مكتب التوصيل' ? 'selected' : ''}>🔵 في مكتب التوصيل</option>
              <option value="تم التوصيل" ${o.status === 'تم التوصيل' ? 'selected' : ''}>✅ تم التوصيل</option>
              <option value="ملغاة" ${o.status === 'ملغاة' ? 'selected' : ''}>🔴 ملغاة</option>
            </select>
            <button onclick="sendOrderToEcom('${escAttr(o.id)}', this)" style="${o.status === 'مؤكدة' ? 'background:#dc2626;color:#fff' : 'background:#f5f5f5;color:#525252'}" class="mt-2 border border-neutral-200 px-2.5 py-1.5 rounded-lg text-[11px] font-black flex items-center gap-1 whitespace-nowrap shadow-sm" title="ملف إكسل لهذي الطلبية بنموذج استيراد إيكوم ديليفري"><i data-lucide="truck" class="w-3.5 h-3.5"></i> ${(o.status === 'في مكتب التوصيل' || o.status === 'تم التوصيل') ? 'تبعثت لإيكوم' : 'ابعث لإيكوم'}</button>
          </td>
          <td class="p-4">
            <div class="flex items-center gap-1.5">
              <button onclick="openEditOrderModal('${escAttr(o.id)}')" class="bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 px-2.5 py-1.5 rounded-lg text-[11px] font-black flex items-center gap-1 transition" title="تعديل الطلبية"><i data-lucide="edit-3" class="w-3.5 h-3.5"></i> تعديل</button>
              ${dupIds.has(o.id) ? `<button onclick="deleteDuplicateOrder('${escAttr(o.id)}')" class="manager-only bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 px-2 py-1.5 rounded-lg text-[11px] font-black" title="امسح هذي الطلبية خاطر مكرّرة">🗑️ مكرّرة</button>` : ''}
              <button onclick="deleteSingleOrder('${escAttr(o.id)}')" class="admin-only text-rose-600 hover:text-rose-800 p-1.5 rounded-lg hover:bg-rose-50 transition" title="حذف نهائي من السيرفر"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
            </div>
          </td>
        </tr>
      `}).join('');
      lucide.createIcons();
      initOrdersZoom();
    }

    // رسالة واتساب جاهزة: وصلتنا الطلبية + التفاصيل + طلبيتك تسجّلت ونتواصلو معاك
    function waMoney(n) {
      return String(Math.round(Number(n) || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' دج';
    }
    function buildOrderWhatsAppMessage(o) {
      const clean = v => String(v == null ? '' : v).trim();
      const name = clean(o.customerName);
      const qty = parseInt(o.quantity, 10) || 1;
      const size = clean(o.size);
      const commune = clean(o.commune);
      const communeKnown = commune && !commune.startsWith('غير محددة');
      const isDesk = clean(o.shippingType).includes('مكتب');
      const total = parseInt(o.total, 10) || 0;
      const pp = Number.isFinite(o.productPrice) ? o.productPrice : null;
      const sf = Number.isFinite(o.shippingFee) ? o.shippingFee : null;
      const pricesMatch = pp != null && sf != null && pp > 0 && (pp + sf) === total;

      const lines = [];
      lines.push(`السلام عليكم${name ? ' ' + name : ''} 🌸`);
      lines.push('معاك La Pérla Élégance ✨');
      lines.push('وصلتنا طلبيتك، يعطيك الصحة على الثقة 🤍');
      lines.push('');
      lines.push(`🧾 تفاصيل الطلبية${o.id ? ' رقم ' + clean(o.id) : ''}:`);
      if (clean(o.product)) lines.push(`👗 المنتوج: ${clean(o.product)}`);
      if (clean(o.color)) lines.push(`🎨 اللون: ${clean(o.color)}`);
      if (size) lines.push(`📏 المقاس: ${size.includes('تعرفش') ? 'نشوفوه معاك' : size}`);
      lines.push(`🔢 العدد: ${qty}`);
      const place = [clean(o.wilaya), communeKnown ? commune : ''].filter(Boolean).join(' – ');
      if (place) lines.push(`📍 ${communeKnown && clean(o.wilaya) ? 'الولاية والبلدية' : 'الولاية'}: ${place}`);
      lines.push(`🚚 التوصيل: ${isDesk ? 'تستلميها من مكتب التوصيل' : 'حتى للدار'}`);
      if (pricesMatch) {
        lines.push(`💰 سوم ${qty > 1 ? 'القطع' : 'القطعة'}: ${waMoney(pp)}`);
        lines.push(`🚚 سوم التوصيل: ${waMoney(sf)}`);
      }
      if (total > 0) lines.push(`✅ المجموع${pricesMatch ? '' : ' مع التوصيل'}: ${waMoney(total)}`);
      lines.push('💵 تخلصي غير كي توصلك السلعة');
      lines.push('');
      lines.push('📦 طلبيتك تسجّلت، ونتواصلو معاك في الساعات الجاية باش نبعثوها لمكتب التوصيل 🤍');
      return lines.join('\n');
    }
    function buildOrderWhatsAppUrl(o, waPhone) {
      // api.whatsapp.com (ماشي wa.me): wa.me يكسّر الإيموجي في الرسالة
      return `https://api.whatsapp.com/send?phone=${waPhone}&text=${encodeURIComponent(buildOrderWhatsAppMessage(o))}`;
    }

    async function updateOrderStatus(orderId, newStatus) {
      const idx = allOrdersList.findIndex(o => o.id === orderId);
      if (idx === -1) return;
      allOrdersList[idx].status = newStatus;
      localStorage.setItem('laperla_orders', JSON.stringify(allOrdersList));
      queueOrderWrite(allOrdersList[idx], orderId, { status: newStatus }, { status: newStatus });
      renderOrdersInDashboard();
      if (!(await pushOrderWrite(orderId))) {
        showAdminToast('⚠️ الحالة ما تحفظتش. اضغط «💾 حفظ كل التعديلات».', false);
      }
    }

    // ===== تصدير الطلبيات المؤكدة لملف إكسل بنموذج استيراد ECOM Delivery =====
    let ecomRefPromise = null;
    let visibleOrdersForExport = null; // الطلبيات الظاهرة حالياً (حسب اليوم/الأمس/الكل والبحث)
    function loadScriptOnce(src) {
      return new Promise((resolve, reject) => {
        if (document.querySelector(`script[src="${src}"]`) && window.XLSX) return resolve();
        const s = document.createElement('script');
        s.src = src; s.onload = resolve; s.onerror = () => reject(new Error('تعذّر تحميل مكتبة الإكسل'));
        document.head.appendChild(s);
      });
    }
    function loadEcomRefs() {
      if (!ecomRefPromise) {
        ecomRefPromise = Promise.all([
          fetch('/ecom-data.json').then(r => r.json()),
          fetch('/communes.json').then(r => r.json()),
          window.XLSX ? null : loadScriptOnce('https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js')
        ]).then(([ecom, communes]) => ({ ecom, communes: Array.isArray(communes) ? communes : [] }))
          .catch(e => { ecomRefPromise = null; throw e; });
      }
      return ecomRefPromise;
    }
    function ecomNorm(s) {
      return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');
    }
    function ecomDice(a, b) {
      const bg = s => { const set = new Set(); for (let i = 0; i < s.length - 1; i++) set.add(s.slice(i, i + 2)); return set.size ? set : new Set([s]); };
      const A = bg(a), B = bg(b); let n = 0; A.forEach(x => { if (B.has(x)) n++; });
      return (2 * n) / (A.size + B.size);
    }
    // البلدية في المتجر مكتوبة بالعربية: نترجموها بالفرنسية من communes.json ثم نلقاو اسمها في قائمة إيكوم
    function matchEcomCommune(refs, wilayaNum, communeAr) {
      const list = refs.ecom.communes[String(wilayaNum)] || [];
      const raw = String(communeAr || '').replace(/\(.*\)/, '').trim();
      const hits = refs.communes.filter(c => c.ar_name === raw || ecomNorm(c.name) === ecomNorm(raw));
      const frNames = hits.length ? hits.map(h => h.name) : [raw];
      for (const fr of frNames) {
        const exact = list.find(e => ecomNorm(e) === ecomNorm(fr));
        if (exact) return { name: exact, sure: true };
      }
      let best = null, score = 0;
      frNames.forEach(fr => list.forEach(e => { const d = ecomDice(ecomNorm(fr), ecomNorm(e)); if (d > score) { score = d; best = e; } }));
      if (best && score >= 0.6) return { name: best, sure: false };
      return { name: frNames[0] || raw, sure: false, missing: true };
    }
    function pickEcomDesk(refs, wilayaNum, communeFr) {
      const desks = refs.ecom.desks[String(wilayaNum)] || [];
      if (!desks.length) return null;
      const n = ecomNorm(communeFr);
      return (n && desks.find(d => ecomNorm(d.n).includes(n)))
        || desks.find(d => /\[E-COM\]/i.test(d.n))
        || desks[0];
    }

    // زر «إيكوم» داخل كل طلبية: يحضّر ملف الاستيراد لهذي الطلبية وحدها
    async function sendOrderToEcom(orderId, btn) {
      const o = allOrdersList.find(x => x.id === orderId);
      if (!o) return;
      if (o.status === 'في مكتب التوصيل' || o.status === 'تم التوصيل') {
        if (!confirm(`الطلبية ${o.id} راهي «${o.status}» – يعني تبعثت قبل.\nتحب تحضّر ملفها مرة أخرى؟`)) return;
      } else if (o.status !== 'مؤكدة') {
        if (!confirm(`الطلبية ${o.id} مازالت ماشي «🟢 مؤكدة».\nأكّدها بالهاتف أولاً. تحب تكمّل ولا لا؟`)) return;
      }
      return exportConfirmedToEcom([o], btn);
    }

    async function exportConfirmedToEcom(ordersArg, btnArg) {
      const btn = btnArg || document.getElementById('btn-export-ecom');
      const confirmed = ordersArg || (visibleOrdersForExport || allOrdersList).filter(o => o.status === 'مؤكدة');
      if (!confirmed.length) {
        alert('لا توجد أي طلبية «مؤكدة» في القائمة الظاهرة.\nأكّد الطلبيات بالهاتف وغيّر حالتها إلى 🟢 مؤكدة، ثم صدّرها.\n(الزر يصدّر فقط ما يظهر حسب اليوم/الأمس/الكل والبحث)');
        return;
      }
      if (!ordersArg && !confirm(`سيتم تصدير ${confirmed.length} طلبية مؤكدة ظاهرة في القائمة:\n${confirmed.slice(0, 8).map(o => o.id).join('، ')}${confirmed.length > 8 ? '…' : ''}\n\nمتابعة؟`)) return;
      if (btn) { btn.disabled = true; btn.dataset.label = btn.innerHTML; btn.innerHTML = '⏳ جاري التحضير...'; }
      try {
        const refs = await loadEcomRefs();
        const header = refs.ecom.header;
        const rows = [header];
        const warnings = [];
        confirmed.forEach(o => {
          const wNum = parseInt(o.wilayaCode, 10);
          const isDesk = String(o.shippingType || '').includes('مكتب');
          const com = matchEcomCommune(refs, wNum, o.commune);
          if (com.missing) warnings.push(`${o.id}: البلدية «${o.commune}» غير موجودة في قائمة إيكوم – صحّحها في صفحة الاستيراد`);
          else if (!com.sure) warnings.push(`${o.id}: البلدية «${o.commune}» وُضعت «${com.name}» – تأكد منها`);
          let deskCode = '';
          if (isDesk) {
            const desk = pickEcomDesk(refs, wNum, com.name);
            if (desk) { deskCode = desk.c; warnings.push(`${o.id}: استلام من المكتب ← اختير مكتب «${desk.n}» (${desk.c}) – تأكد مع الزبونة`); }
            else warnings.push(`${o.id}: لا يوجد مكتب إيكوم في هذه الولاية – ستُرسل كتوصيل للمنزل، صحّحها`);
          }
          const article = [o.product, o.color, o.size].map(x => String(x || '').trim()).filter(Boolean).join(' – ');
          rows.push([
            o.customerName || '',
            String(o.phone || ''),
            article.slice(0, 250),
            o.quantity || 1,
            [o.commune, o.wilaya].filter(Boolean).join('، '),
            wNum || '',
            com.name,
            parseInt(o.total, 10) || 0,
            o.id,
            '',
            deskCode,
            '',
            String(o.notes || '').slice(0, 250)
          ]);
        });
        const ws = XLSX.utils.aoa_to_sheet(rows);
        // الهاتف نص باش ما يضيعش الصفر الأول
        for (let r = 1; r < rows.length; r++) { const ref = XLSX.utils.encode_cell({ r, c: 1 }); if (ws[ref]) { ws[ref].t = 's'; ws[ref].z = '@'; } }
        ws['!cols'] = header.map((h, i) => ({ wch: [22, 13, 40, 8, 30, 10, 18, 12, 12, 8, 12, 10, 30][i] || 14 }));
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, 'Commande');
        const d = new Date();
        const stamp = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}_${String(d.getHours()).padStart(2, '0')}${String(d.getMinutes()).padStart(2, '0')}`;
        XLSX.writeFile(wb, `ecom-import_${stamp}.xlsx`);

        let msg = confirmed.length === 1
          ? `✅ تم تجهيز ملف الطلبية ${confirmed[0].id} (${confirmed[0].customerName || ''}).\nارفعه في حساب إيكوم: القائمة ← Importation Excel.`
          : `✅ تم تجهيز ملف فيه ${confirmed.length} طلبية مؤكدة.\nارفعه في حساب إيكوم: القائمة ← Importation Excel.`;
        if (warnings.length) msg += `\n\n⚠️ راجع هذه النقاط قبل الرفع:\n• ` + warnings.join('\n• ');
        alert(msg);

        const statusQ = confirmed.length === 1
          ? `تحب تبدّل حالة الطلبية ${confirmed[0].id} إلى «🔵 في مكتب التوصيل»؟\n(اضغط موافق غير إذا رفعت الملف إلى إيكوم)`
          : `هل تريد تغيير حالة هذه الطلبيات (${confirmed.length}) إلى «🔵 في مكتب التوصيل» حتى لا تُصدَّر مرتين؟\n(اضغط موافق فقط إذا رفعت الملف إلى إيكوم)`;
        if (confirm(statusQ)) {
          for (const o of confirmed) await updateOrderStatus(o.id, 'في مكتب التوصيل');
        }
      } catch (e) {
        alert('⚠️ حدث خطأ أثناء التصدير: ' + (e.message || e));
      } finally {
        if (btn && btn.isConnected) { btn.disabled = false; btn.innerHTML = btn.dataset.label || btn.innerHTML; lucide.createIcons(); }
      }
    }

    function openEditOrderModal(orderId) {
      const order = allOrdersList.find(o => o.id === orderId);
      if (!order) return;

      const wilayaSelect = document.getElementById('edit-order-wilaya');
      wilayaSelect.innerHTML = '';
      let matchedWilaya = false;
      wilayasList.forEach(w => {
        const opt = document.createElement('option');
        const fullLabel = `${w.code} - ${w.name}`;
        opt.value = fullLabel;
        opt.textContent = fullLabel;
        if (order.wilaya === fullLabel || order.wilayaCode === w.code || (order.wilaya && order.wilaya.includes(w.name))) {
          opt.selected = true;
          matchedWilaya = true;
        }
        wilayaSelect.appendChild(opt);
      });
      if (!matchedWilaya && order.wilaya) {
        const customOpt = document.createElement('option');
        customOpt.value = order.wilaya;
        customOpt.textContent = order.wilaya;
        customOpt.selected = true;
        wilayaSelect.prepend(customOpt);
      }

      document.getElementById('edit-order-id').value = order.id;
      document.getElementById('edit-order-title-id').textContent = order.id;
      document.getElementById('edit-order-name').value = order.customerName || '';
      document.getElementById('edit-order-phone').value = order.phone || '';
      document.getElementById('edit-order-commune').value = order.commune || '';
      document.getElementById('edit-order-product').value = order.product || '';
      document.getElementById('edit-order-color').value = order.color || '';
      document.getElementById('edit-order-size').value = order.size || '';
      document.getElementById('edit-order-total').value = parseInt(order.total || 0);
      document.getElementById('edit-order-shipping').value = order.shippingType === 'استلام من مكتب التوصيل' ? 'استلام من مكتب التوصيل' : 'توصيل للمنزل';
      document.getElementById('edit-order-status').value = order.status || 'قيد الانتظار';
      document.getElementById('edit-order-notes').value = order.notes || '';

      document.getElementById('edit-order-modal').classList.remove('hidden');
      lucide.createIcons();
    }

    function closeEditOrderModal() {
      document.getElementById('edit-order-modal').classList.add('hidden');
    }

    async function handleSaveOrderEdit(e) {
      e.preventDefault();
      const orderId = document.getElementById('edit-order-id').value;
      const idx = allOrdersList.findIndex(o => o.id === orderId);
      if (idx === -1) return;

      const saveBtn = document.getElementById('save-order-edit-btn');
      saveBtn.disabled = true;
      saveBtn.textContent = 'جاري الحفظ في Supabase...';

      const existing = allOrdersList[idx];
      const newName = document.getElementById('edit-order-name').value.trim();
      const newPhone = document.getElementById('edit-order-phone').value.trim();
      const newWilaya = document.getElementById('edit-order-wilaya').value;
      const newCommune = document.getElementById('edit-order-commune').value.trim();
      const newProduct = document.getElementById('edit-order-product').value.trim();
      const newColor = document.getElementById('edit-order-color').value.trim();
      const newSize = document.getElementById('edit-order-size').value.trim();
      const newTotal = parseInt(document.getElementById('edit-order-total').value) || 0;
      const newShipping = document.getElementById('edit-order-shipping').value;
      const newStatus = document.getElementById('edit-order-status').value;
      const newNotes = document.getElementById('edit-order-notes').value.trim();

      const wilayaCodeMatch = String(newWilaya || '').match(/^(\d{2})/);
      const wilayaCodeNum = wilayaCodeMatch ? parseInt(wilayaCodeMatch[1], 10) : (parseInt(existing.wilayaCode) || 0);

      const updatedOrder = {
        ...existing,
        customerName: newName,
        phone: newPhone,
        wilaya: newWilaya,
        wilayaCode: wilayaCodeMatch ? wilayaCodeMatch[1] : (existing.wilayaCode || ''),
        commune: newCommune,
        product: newProduct,
        color: newColor,
        size: newSize,
        total: newTotal,
        shippingType: newShipping,
        status: newStatus,
        notes: newNotes
      };

      const variantsPart = [newProduct, newSize ? `مقاس: ${newSize}` : '', newColor ? `لون: ${newColor}` : ''].filter(Boolean).join(' | ');
      const supabasePayload = {
        customer_name: variantsPart ? `${newName} (${variantsPart})` : newName,
        phone: newPhone,
        wilaya_code: wilayaCodeNum,
        wilaya_name: newWilaya,
        commune: newCommune,
        address: encodeOrderMetadataToAddress(`${newShipping} - ${newCommune}`, {
          product: newProduct,
          color: newColor,
          size: newSize,
          total: newTotal,
          shippingType: newShipping,
          notes: newNotes
        }),
        status: newStatus
      };

      try {
        let supaError = null;
        if (existing.supabaseId || existing.fromSupabase) {
          const localFields = {
            customerName: newName, phone: newPhone, wilaya: newWilaya, wilayaCode: updatedOrder.wilayaCode,
            commune: newCommune, product: newProduct, color: newColor, size: newSize, total: newTotal,
            shippingType: newShipping, status: newStatus, notes: newNotes
          };
          queueOrderWrite(existing, orderId, supabasePayload, localFields);
          if (!(await pushOrderWrite(orderId))) supaError = 'not_saved';
        } else {
          const { error } = await db.from('orders').insert([{ order_number: orderId, ...supabasePayload }]);
          supaError = error;
          if (!error) updatedOrder.fromSupabase = true;
        }
        if (supaError) {
          console.error('Supabase order update error:', supaError);
          showAdminToast('⚠️ التعديل ما تحفظش في قاعدة البيانات. اضغط «💾 حفظ كل التعديلات».', false);
        }
      } catch (err) { console.error(err); }

      allOrdersList[idx] = updatedOrder;
      localStorage.setItem('laperla_orders', JSON.stringify(allOrdersList));

      saveBtn.disabled = false;
      saveBtn.innerHTML = `<i data-lucide="save" class="w-4 h-4"></i> حفظ التعديل في Supabase`;
      closeEditOrderModal();
      renderOrdersInDashboard();
    }

    // نافذة تأكيد واضحة بالدارجة (بلاصة نافذة المتصفح الصغيرة)
    function askConfirmDelete(order) {
      return new Promise(resolve => {
        const wrap = document.createElement('div');
        wrap.setAttribute('style', 'position:fixed;inset:0;z-index:90;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;padding:16px');
        const who = order ? `${escHtml(order.customerName || '')} – ${escHtml(order.id || '')}` : '';
        wrap.innerHTML = `
          <div dir="rtl" style="background:#fff;border-radius:18px;max-width:360px;width:100%;padding:20px;text-align:center;box-shadow:0 20px 40px rgba(0,0,0,.25)">
            <div style="font-size:34px">🗑️</div>
            <div style="font-weight:900;font-size:17px;margin-top:6px;color:#171717">نحذفو هاذ الطلبية نهائياً؟</div>
            <div style="font-size:13px;color:#525252;margin-top:6px">${who}</div>
            <div style="font-size:12px;color:#737373;margin-top:6px">ما تقدرش ترجعها من بعد.</div>
            <button type="button" data-a="yes" style="display:block;width:100%;margin-top:16px;padding:12px;border-radius:12px;background:#e11d48;color:#fff;font-weight:900;font-size:15px">إيه، احذفها نهائياً</button>
            <button type="button" data-a="no" style="display:block;width:100%;margin-top:8px;padding:12px;border-radius:12px;background:#f5f5f5;color:#262626;font-weight:900;font-size:15px;border:1px solid #d4d4d4">لا، رجّع</button>
          </div>`;
        const done = (v) => { wrap.remove(); resolve(v); };
        wrap.addEventListener('click', (ev) => {
          const a = ev.target.closest && ev.target.closest('[data-a]');
          if (a) done(a.dataset.a === 'yes');
          else if (ev.target === wrap) done(false);
        });
        document.body.appendChild(wrap);
      });
    }

    function showAdminToast(text, ok = true) {
      const t = document.createElement('div');
      t.setAttribute('dir', 'rtl');
      t.setAttribute('style', `position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:95;padding:12px 18px;border-radius:12px;font-weight:900;font-size:14px;color:#fff;background:${ok ? '#047857' : '#e11d48'};box-shadow:0 10px 25px rgba(0,0,0,.2);max-width:90vw;text-align:center`);
      t.textContent = text;
      document.body.appendChild(t);
      setTimeout(() => t.remove(), ok ? 2500 : 5000);
    }


    /* ================= الطلبيات المكرّرة: نفس رقم الهاتف ونفس المنتج في 7 أيام ================= */
    const phoneKey = (p) => String(p || '').replace(/[^0-9]/g, '').slice(-9);
    // اسم المنتج بلا اللون وبلا «[باقة ...]» (نفس القاعدة تاع order_product_base في Supabase)
    const productBase = (p) => {
      const b = String(p || '').split(' – ')[0].replace(/\s*\[باقة.*$/, '').trim();
      return b === 'قفطان قبايلي 2027' ? 'قفطان الأصالة و الفخامة' : b;
    };
    const sameProduct = (a, b) => (a.productId && b.productId)
      ? a.productId === b.productId
      : productBase(a.productName || a.product) === productBase(b.productName || b.product);
    function findDuplicateOrderIds(list) {
      const ids = new Set();
      const groups = {};
      (list || []).forEach(o => { const k = phoneKey(o.phone); if (k.length === 9) (groups[k] = groups[k] || []).push(o); });
      Object.values(groups).forEach(g => {
        if (g.length < 2) return;
        g.forEach(o => {
          if (o.status === 'في مكتب التوصيل' || o.status === 'تم التوصيل') return;
          if (g.some(x => x !== o && sameProduct(x, o) && Math.abs((x.createdAt || 0) - (o.createdAt || 0)) <= 7 * 86400000)) ids.add(o.id);
        });
      });
      return ids;
    }

    async function deleteDuplicateOrder(orderId) {
      const target = allOrdersList.find(o => o.id === orderId);
      if (!target || !target.supabaseId) return;
      if (!confirm('تمسح الطلبية ' + orderId + ' (' + (target.customerName || '') + ') خاطر مكرّرة؟\nالطلبية الأخرى تاع نفس الرقم ونفس المنتج تبقى.')) return;
      const { error } = await db.rpc('delete_duplicate_order', { p_order_id: target.supabaseId });
      if (error) {
        const m = String(error.message || '');
        const msg = m.includes('not_duplicate') ? 'هذي ماشي مكرّرة، ما تتمسحش.'
          : m.includes('already_shipped') ? 'هذي راهي في التوصيل، ما تتمسحش.'
          : 'ما تمسحتش، عاود.';
        showAdminToast('⚠️ ' + msg, false);
        return;
      }
      rememberDeletedOrder(target, orderId);
      ordersLoadSeq++;
      allOrdersList = allOrdersList.filter(o => o.id !== orderId);
      localStorage.setItem('laperla_orders', JSON.stringify(allOrdersList));
      renderOrdersInDashboard();
      showAdminToast('✅ الطلبية المكرّرة تمسحت');
    }
    async function deleteSingleOrder(orderId) {
      if (storeRole !== 'admin') return;
      const target = allOrdersList.find(o => o.id === orderId);
      if (!(await askConfirmDelete(target))) return;

      // نحذفو من Supabase ونتأكدو بلي راحت فعلاً
      let deleted = false;
      try {
        const q = target && target.supabaseId
          ? db.from('orders').delete().eq('id', target.supabaseId)
          : db.from('orders').delete().eq('order_number', orderId);
        const { error } = await q;
        if (!error) {
          const check = target && target.supabaseId
            ? await db.from('orders').select('id').eq('id', target.supabaseId)
            : await db.from('orders').select('id').eq('order_number', orderId);
          deleted = !check.error && Array.isArray(check.data) && check.data.length === 0;
        }
      } catch (err) {}

      if (!deleted) {
        showAdminToast('⚠️ ما تحذفتش. عاود ادخل للوحة وجرب مرة أخرى.', false);
        return;
      }

      rememberDeletedOrder(target, orderId);
      ordersLoadSeq++; // أي تحديث بدا قبل الحذف ما يتطبقش
      allOrdersList = allOrdersList.filter(o => o.id !== orderId);
      localStorage.setItem('laperla_orders', JSON.stringify(allOrdersList));
      renderOrdersInDashboard();
      showAdminToast('✅ تحذفت نهائياً');
    }

    async function clearAllOrders() {
      if (storeRole !== 'admin') return;
      if (confirm('هل أنت متأكد من مسح جميع الطلبيات المسجلة نهائياً من السيرفر السحابي؟')) {
        try { await db.from('orders').delete().gt('created_at', '1970-01-01'); } catch (err) {}
        allOrdersList = [];
        localStorage.removeItem('laperla_orders');
        renderOrdersInDashboard();
      }
    }

    function switchAdminTab(tab) {
      const tabAnalytics = document.getElementById('admin-analytics-tab');
      const tabOrders = document.getElementById('admin-orders-tab');
      const tabProducts = document.getElementById('admin-products-tab');
      const btnAnalytics = document.getElementById('btn-tab-analytics');
      const btnOrders = document.getElementById('btn-tab-orders');
      const btnProducts = document.getElementById('btn-tab-products');

      tabAnalytics.classList.add('hidden');
      tabOrders.classList.add('hidden');
      tabProducts.classList.add('hidden');

      btnAnalytics.className = 'px-5 py-2.5 rounded-xl bg-white border border-neutral-300 text-neutral-700 text-xs font-black flex items-center gap-1.5';
      btnOrders.className = 'px-5 py-2.5 rounded-xl bg-white border border-neutral-300 text-neutral-700 text-xs font-black flex items-center gap-1.5';
      btnProducts.className = 'px-5 py-2.5 rounded-xl bg-white border border-neutral-300 text-neutral-700 text-xs font-black flex items-center gap-1.5';

      if (tab === 'analytics') {
        tabAnalytics.classList.remove('hidden');
        btnAnalytics.className = 'px-5 py-2.5 rounded-xl gold-btn text-xs font-black shadow-sm flex items-center gap-1.5';
        loadAnalyticsData();
      } else if (tab === 'orders') {
        tabOrders.classList.remove('hidden');
        btnOrders.className = 'px-5 py-2.5 rounded-xl gold-btn text-xs font-black shadow-sm flex items-center gap-1.5';
        loadOrders();
      } else {
        tabProducts.classList.remove('hidden');
        btnProducts.className = 'px-5 py-2.5 rounded-xl gold-btn text-xs font-black shadow-sm flex items-center gap-1.5';
      }
      lucide.createIcons();
    }

    // أسماء المنصات بالدارجة (fb و ig جايين من روابط الإعلانات utm_source)
    const PLATFORMS = {
      Facebook: { label: 'فيسبوك', icon: '🌐', color: '#155dfc' },
      Instagram: { label: 'انستغرام', icon: '📷', color: '#e60076' },
      TikTok: { label: 'تيك توك', icon: '🎵', color: '#171717' },
      Google: { label: 'قوقل', icon: '🔎', color: '#fe9a00' },
      Other: { label: 'منصات أخرى', icon: '➕', color: '#737373' },
      Direct: { label: 'بلا منصة (رابط مباشر، واتساب…)', icon: '🔗', color: '#a1a1a1' },
      Unknown: { label: 'ما نعرفوش (طلبيات قبل 16 ديسمبر)', icon: '❔', color: '#d4d4d4' }
    };
    const PLATFORM_ORDER = ['Facebook', 'Instagram', 'TikTok', 'Google', 'Other', 'Direct', 'Unknown'];
    function normalizePlatform(src) {
      const s = String(src == null ? '' : src).toLowerCase().trim();
      if (!s) return 'Unknown';
      if (s === 'test') return 'Test';
      if (s === 'direct') return 'Direct';
      if (s === 'ig' || s.includes('instagram')) return 'Instagram';
      if (s === 'fb' || s === 'an' || s === 'msg' || s.includes('facebook') || s.includes('messenger')) return 'Facebook';
      if (s.includes('tiktok')) return 'TikTok';
      if (s.includes('google')) return 'Google';
      return 'Other';
    }

    // المدة المختارة: '1' اليوم، '7' آخر 7 أيام، '30' آخر 30 يوم
    let analyticsPeriod = '7';
    let analyticsOrders = null; // [{t, k}]
    let analyticsVisits = null; // [{t, k}]

    function periodStart(period) {
      const now = new Date();
      const startToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
      return startToday - (parseInt(period, 10) - 1) * 86400000;
    }

    function countByPlatform(rows, period) {
      const from = periodStart(period);
      const counts = {};
      let total = 0;
      rows.forEach(r => { if (r.t >= from) { counts[r.k] = (counts[r.k] || 0) + 1; total++; } });
      return { counts, total };
    }

    // بطاقة كبيرة لكل منصة: أيقونة، الاسم، ورقم واحد
    function renderPlatformCards(rows, period, unitWord) {
      const { counts } = countByPlatform(rows, period);
      const keys = PLATFORM_ORDER.filter(k => k !== 'Unknown' && (counts[k] || k === 'Facebook' || k === 'Instagram'));
      const shownTotal = keys.reduce((n, k) => n + (counts[k] || 0), 0);
      const cards = keys.map(k => {
        const p = PLATFORMS[k];
        const n = counts[k] || 0;
        const short = k === 'Direct' ? 'رابط مباشر / واتساب' : p.label;
        return `<div class="rounded-2xl p-3 text-center border-2" style="border-color:${p.color}33;background:${p.color}0d">
            <div class="text-2xl">${p.icon}</div>
            <div class="text-xs font-black text-neutral-700 mt-1">${short}</div>
            <div class="font-black font-mono mt-1" style="font-size:2rem;line-height:1.1;color:${p.color === '#a1a1a1' ? '#525252' : p.color}">${n}</div>
            <div class="text-[11px] font-bold text-neutral-500">${unitWord}</div>
          </div>`;
      }).join('');
      const unknown = counts.Unknown || 0;
      return `<div class="grid grid-cols-2 gap-2">${cards}</div>
        <div class="text-center text-sm font-black text-laperla-brown pt-3">المجموع: ${shownTotal} ${unitWord}</div>
        ${unknown ? `<div class="text-center text-[11px] text-neutral-500 pt-1">و ${unknown} ${unitWord} قدام (قبل 16 ديسمبر) ما نعرفوش منين جاو</div>` : ''}`;
    }

    function renderAnalyticsView() {
      document.querySelectorAll('#analytics-period-btns button').forEach(b => {
        const on = b.dataset.period === analyticsPeriod;
        b.className = 'py-2.5 rounded-xl text-sm font-black ' + (on ? 'gold-btn shadow-sm' : 'bg-white border border-neutral-300 text-neutral-700');
      });
      const ordersBox = document.getElementById('analytics-orders-list');
      if (analyticsOrders) {
        ordersBox.innerHTML = renderPlatformCards(analyticsOrders, analyticsPeriod, 'طلبية') +
          `<p class="text-[11px] text-neutral-500 text-center pt-2">طلبياتك التجريبية من تيليفونك ما تتحسبش.</p>`;
      }
      const visitsBox = document.getElementById('analytics-visits-cards');
      if (visitsBox && analyticsVisits) visitsBox.innerHTML = renderPlatformCards(analyticsVisits, analyticsPeriod, 'زائرة');
    }

    function setAnalyticsPeriod(p) {
      analyticsPeriod = p;
      renderAnalyticsView();
    }

    async function loadAnalyticsData() {
      const container = document.getElementById('analytics-sources-list');
      const ordersBox = document.getElementById('analytics-orders-list');
      renderAnalyticsView();
      const since30 = new Date(Date.now() - 31 * 86400000).toISOString();

      // 1) الطلبيات: المنصة محفوظة مع كل طلبية (الطلبيات اللي تمسحت ما تتحسبش)
      try {
        const { data: ords, error: oErr } = await db.from('orders').select('created_at,source').gte('created_at', since30).limit(5000);
        if (oErr) throw oErr;
        analyticsOrders = (ords || [])
          .map(o => ({ t: new Date(o.created_at).getTime(), k: normalizePlatform(o.source) }))
          .filter(r => r.k !== 'Test');
        renderAnalyticsView();
      } catch (e) {
        ordersBox.innerHTML = `<p class="text-xs text-rose-500 text-center py-4">⚠️ ما قدرناش نجيبو الطلبيات، عاود اضغط «تحديث».</p>`;
      }

      // 2) الزوار + مراحل الطلب (للمدير برك)
      if (storeRole !== 'admin') return;
      try {
        // Supabase يرجّع 1000 سطر برك في كل طلب: نجيبو كامل السطور صفحة بصفحة
        let rawData = [], error = null;
        for (let from = 0; ; from += 1000) {
          const res = await db.from('store_visits').select('*').order('created_at', { ascending: false }).range(from, from + 999);
          if (res.error) { error = res.error; break; }
          rawData = rawData.concat(res.data || []);
          if (!res.data || res.data.length < 1000) break;
        }
        if (error || !rawData) {
          container.innerHTML = `<p class="text-xs text-rose-500 text-center py-4">⚠️ ما قدرناش نجيبو الزوار، عاود اضغط «تحديث».</p>`;
          return;
        }
        // سطور 'step:...' هي مراحل الطلب، ماشي زيارات: نفصلوهم
        const data = rawData.filter(v => !String(v.page || '').startsWith('step:'));
        const stepRows = rawData.filter(v => String(v.page || '').startsWith('step:'));

        const now = new Date();
        const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0).getTime();
        const startOfYesterday = startOfToday - (24 * 60 * 60 * 1000);
        const endOfYesterday = startOfToday - 1;
        const startOfWeek = startOfToday - (6 * 24 * 60 * 60 * 1000);

        let countToday = 0, countYesterday = 0, countWeek = 0;
        data.forEach(v => {
          const vTime = new Date(v.created_at).getTime();
          if (vTime >= startOfToday) countToday++;
          if (vTime >= startOfYesterday && vTime <= endOfYesterday) countYesterday++;
          if (vTime >= startOfWeek) countWeek++;
        });
        document.getElementById('stat-visits-today').textContent = countToday;
        document.getElementById('stat-visits-yesterday').textContent = countYesterday;
        document.getElementById('stat-visits-week').textContent = countWeek;
        document.getElementById('stat-visits-total').textContent = data.length;

        if (data.length === 0) {
          container.innerHTML = `<p class="text-xs text-neutral-400 text-center py-6">مازال حتى زيارة.</p>`;
          return;
        }

        analyticsVisits = data
          .map(v => ({ t: new Date(v.created_at).getTime(), k: normalizePlatform(v.source || 'Direct') }))
          .filter(r => r.k !== 'Test');

        // مراحل الطلب اليوم: عدد الزائرات (بدون تكرار) اللي وصلو لكل مرحلة
        const todayVisitors = new Set(data.filter(v => new Date(v.created_at).getTime() >= startOfToday).map(v => v.session_id)).size;
        const stepSessions = {};
        stepRows.forEach(v => {
          if (new Date(v.created_at).getTime() < startOfToday) return;
          const k = String(v.page).slice(5);
          (stepSessions[k] = stepSessions[k] || new Set()).add(v.session_id);
        });
        const funnelSteps = [
          ['visit', 'دخلو للموقع', todayVisitors],
          ['open', 'فتحو القطعة', (stepSessions.open || new Set()).size],
          ['formview', 'وصلو للاستمارة', (stepSessions.formview || new Set()).size],
          ['size', 'بدّلو المقاس ولا اللون', (stepSessions.size || new Set()).size],
          ['form', 'بداو يعمّرو الاستمارة', (stepSessions.form || new Set()).size],
          ['wilaya', 'اختارو الولاية', (stepSessions.wilaya || new Set()).size],
          ['btn', 'ضغطو على زر الطلب', (stepSessions.btn || new Set()).size],
          ['ok', 'الطلبية تسجلت', (stepSessions.ok || new Set()).size]
        ];
        const stickyCount = (stepSessions.sticky || new Set()).size;
        const funnelTop = Math.max(1, todayVisitors);
        const funnelHtml = `
          <details class="bg-neutral-50 border border-neutral-200 rounded-xl p-3">
            <summary class="font-black text-neutral-900 text-xs cursor-pointer">🧭 اليوم: وين الزبونات يوقفو قبل ما يطلبو؟</summary>
            <div class="space-y-2 pt-3">
            ${funnelSteps.map(([k, label, n]) => {
              const pct = Math.round((n / funnelTop) * 100);
              return `<div class="space-y-1">
                <div class="flex justify-between text-[11px]"><span class="font-bold text-neutral-700">${label}</span><span class="font-mono font-extrabold">${n}</span></div>
                <div class="w-full bg-neutral-200 h-1.5 rounded-full overflow-hidden"><div class="bg-emerald-600 h-full rounded-full" style="width:${pct}%"></div></div>
              </div>`;
            }).join('')}
            <div class="text-[10px] text-neutral-500">الزر الثابت لتحت في الشاشة: ضغطو عليه ${stickyCount} زائرة</div>
            </div>
          </details>`;

        container.innerHTML = `<div class="text-xs font-black text-neutral-700">منين جاو الزوار (نفس المدة اللي اخترت فوق):</div>
          <div id="analytics-visits-cards"></div>` + funnelHtml;
        renderAnalyticsView();
      } catch (err) {
        container.innerHTML = `<p class="text-xs text-rose-500 text-center py-4">صرا مشكل في الحساب، عاود اضغط «تحديث».</p>`;
      }
    }

    function compressImageFile(file, maxWidth = 1400, quality = 0.88) {
      return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = (e) => {
          const img = new Image();
          img.onload = () => {
            const canvas = document.createElement('canvas');
            let width = img.width, height = img.height;
            if (width > maxWidth) { height = Math.round((height * maxWidth) / width); width = maxWidth; }
            canvas.width = width;
            canvas.height = height;
            canvas.getContext('2d').drawImage(img, 0, 0, width, height);
            resolve(canvas.toDataURL('image/jpeg', quality));
          };
          img.src = e.target.result;
        };
        reader.readAsDataURL(file);
      });
    }

    // صور القطعة: نرفعو الصورة الأصلية كيما هي بلا ما نصغّروها ولا نضغطوها (الجودة تبقى كاملة).
    // المتجر يوري للزبونة نسخة خفيفة بمقاس تيليفونها، والأصل يبقى في التخزين.
    function originalImageFile(file) {
      const okType = /^image\/(jpeg|png|webp)$/i.test(file.type || '');
      if (!okType || file.size > 15 * 1024 * 1024) return compressImageFile(file, 2560, 0.92);
      return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = (e) => resolve(e.target.result);
        reader.onerror = () => resolve(compressImageFile(file, 2560, 0.92));
        reader.readAsDataURL(file);
      });
    }

    async function handleMultipleImagesUpload(e) {
      const files = Array.from(e.target.files);
      if (!files || files.length === 0) return;
      // بلا حد أقصى لعدد الصور
      const countEl = document.getElementById('photo-upload-count');
      for (let i = 0; i < files.length; i++) {
        countEl.textContent = `جاري رفع الصورة ${i + 1} من ${files.length}...`;
        currentUploadedImages.push(await uploadImageDataUrl(await originalImageFile(files[i]), 'products'));
      }
      e.target.value = '';
      renderUploadedImagesGrid();
    }

    function renderUploadedImagesGrid() {
      const grid = document.getElementById('multi-images-preview-grid');
      document.getElementById('photo-upload-count').textContent = `${currentUploadedImages.length} صور محددة`;
      const n = currentUploadedImages.length;
      grid.innerHTML = currentUploadedImages.map((src, idx) => `
        <div class="lp-ph" data-idx="${idx}" draggable="true" ondragstart="lpPhDragStart(event,${idx})" ondragover="event.preventDefault()" ondrop="lpPhDrop(event,${idx})">
          <div class="lp-ph-img" onpointerdown="lpPhPress(event,${idx})" oncontextmenu="event.preventDefault()">
            <img src="${src}" alt="صورة المنتج" loading="lazy" draggable="false">
            <span class="lp-ph-num">${idx === 0 ? '★ الغلاف' : 'صورة ' + (idx + 1)}</span>
            <span class="lp-ph-grip" onpointerdown="event.stopPropagation();lpPhGripDown(event,${idx})" title="اسحبي باش تبدّلي البلاصة">✥ اسحبي</span>
          </div>
          <div class="lp-ph-bar">
            <button type="button" class="lp-ph-cover" onclick="moveUploadedImage(${idx},-${idx})" ${idx === 0 ? 'disabled' : ''} title="اجعلها صورة الغلاف">★ غلاف</button>
            <button type="button" class="lp-ph-del" onclick="removeUploadedImage(${idx})" title="حذف الصورة">🗑 حذف</button>
          </div>
        </div>
      `).join('');
    }

    // سحب الصور: بالفأرة (draggable) وبالصبع في التيليفون (✥ اسحبي)
    let lpPhDragFrom = null;
    function lpPhDragStart(ev, idx) { lpPhDragFrom = idx; try { ev.dataTransfer.effectAllowed = 'move'; ev.dataTransfer.setData('text/plain', String(idx)); } catch (e) {} }
    function lpPhDrop(ev, idx) { ev.preventDefault(); if (lpPhDragFrom === null) return; const from = lpPhDragFrom; lpPhDragFrom = null; if (from !== idx) moveUploadedImage(from, idx - from); }
    // ضغطة طويلة على الصورة (ثلث ثانية) ومن بعد تسحبيها؛ ضغطة قصيرة وتحريك = scroll عادي
    function lpPhPress(ev, idx) {
      if (ev.pointerType === 'mouse') return; // بالفأرة: السحب العادي (draggable)
      const x0 = ev.clientX, y0 = ev.clientY;
      const tile = ev.target.closest('.lp-ph');
      let timer = setTimeout(() => { cleanup(); if (navigator.vibrate) try { navigator.vibrate(30); } catch (e) {} lpPhGripDown({ preventDefault() {}, target: tile, clientX: x0, clientY: y0 }, idx); }, 320);
      const early = (e) => { if (Math.abs(e.clientX - x0) > 10 || Math.abs(e.clientY - y0) > 10) { clearTimeout(timer); cleanup(); } };
      const stop = () => { clearTimeout(timer); cleanup(); };
      function cleanup() { document.removeEventListener('pointermove', early); document.removeEventListener('pointerup', stop); document.removeEventListener('pointercancel', stop); }
      document.addEventListener('pointermove', early);
      document.addEventListener('pointerup', stop);
      document.addEventListener('pointercancel', stop);
    }

    function lpPhGripDown(ev, idx) {
      ev.preventDefault();
      const grid = document.getElementById('multi-images-preview-grid');
      const tile = ev.target.closest('.lp-ph');
      if (!grid || !tile) return;
      tile.classList.add('is-drag');
      const noScroll = (e) => { e.preventDefault(); };
      document.addEventListener('touchmove', noScroll, { passive: false });
      let over = idx;
      const mark = (el) => { grid.querySelectorAll('.lp-ph.is-over').forEach(t => t.classList.remove('is-over')); if (el && el !== tile) el.classList.add('is-over'); };
      const move = (e) => {
        e.preventDefault();
        const el = document.elementFromPoint(e.clientX, e.clientY);
        const t = el && el.closest ? el.closest('#multi-images-preview-grid .lp-ph') : null;
        if (t) { over = Number(t.getAttribute('data-idx')); mark(t); }
        if (e.clientY < 70) window.scrollBy(0, -12); else if (e.clientY > window.innerHeight - 90) window.scrollBy(0, 12);
      };
      const up = () => {
        document.removeEventListener('pointermove', move);
        document.removeEventListener('pointerup', up);
        document.removeEventListener('pointercancel', up);
        document.removeEventListener('touchmove', noScroll);
        tile.classList.remove('is-drag'); mark(null);
        if (over !== idx) moveUploadedImage(idx, over - idx);
      };
      document.addEventListener('pointermove', move, { passive: false });
      document.addEventListener('pointerup', up);
      document.addEventListener('pointercancel', up);
    }

    function moveUploadedImage(index, delta) {
      const to = Math.max(0, Math.min(currentUploadedImages.length - 1, index + delta));
      if (to === index) return;
      const [img] = currentUploadedImages.splice(index, 1);
      currentUploadedImages.splice(to, 0, img);
      renderUploadedImagesGrid();
    }

    function removeUploadedImage(index) {
      currentUploadedImages.splice(index, 1);
      renderUploadedImagesGrid();
    }

    async function handleMultipleReviewImagesUpload(e) {
      const files = Array.from(e.target.files);
      if (!files || files.length === 0) return;
      const remainingSlots = 6 - currentUploadedReviewImages.length;
      if (remainingSlots <= 0) { alert("⚠️ الحد الأقصى لصور آراء الزبائن هو 6 صور شاشة لكل منتج."); e.target.value = ''; return; }
      if (files.length > remainingSlots) alert(`ℹ️ سيتم اختيار أول ${remainingSlots} صور فقط.`);
      for (const file of files.slice(0, remainingSlots)) {
        currentUploadedReviewImages.push(await uploadImageDataUrl(await compressImageFile(file, 1080, 0.85), 'reviews'));
      }
      e.target.value = '';
      renderUploadedReviewImagesGrid();
    }

    function renderUploadedReviewImagesGrid() {
      const grid = document.getElementById('multi-review-images-preview-grid');
      document.getElementById('review-photo-upload-count').textContent = `${currentUploadedReviewImages.length} / 6 صور آراء`;
      grid.innerHTML = currentUploadedReviewImages.map((src, idx) => `
        <div class="lp-ph lp-ph-rev">
          <div class="lp-ph-img">
            <img src="${src}" alt="صورة رأي زبون" loading="lazy">
            <span class="lp-ph-num">رأي ${idx + 1}</span>
          </div>
          <div class="lp-ph-bar">
            <button type="button" class="lp-ph-del" onclick="removeUploadedReviewImage(${idx})" title="حذف الصورة">🗑 حذف</button>
          </div>
        </div>
      `).join('');
    }

    function removeUploadedReviewImage(index) {
      currentUploadedReviewImages.splice(index, 1);
      renderUploadedReviewImagesGrid();
    }

    function toggleAdminBundleFields() {
      const enabled = document.getElementById('new-prod-bundle-enabled').checked;
      const box = document.getElementById('admin-bundle-fields');
      if (enabled) { box.classList.remove('hidden'); updateBundlePreviewInAdmin(); }
      else box.classList.add('hidden');
    }

    function updateBundlePreviewInAdmin() {
      const unitPrice = parseInt(document.getElementById('new-prod-price').value) || 0;
      const p2 = parseInt(document.getElementById('bundle-price-2').value) || 0;
      const p3 = parseInt(document.getElementById('bundle-price-3').value) || 0;
      const hint2 = document.getElementById('bundle-save-2-hint');
      const hint3 = document.getElementById('bundle-save-3-hint');

      hint2.textContent = (unitPrice > 0 && p2 > 0 && (unitPrice * 2 - p2) > 0) ? `سيظهر للزبونة: وفّر ${(unitPrice * 2 - p2).toLocaleString('ar-DZ')} دج` : '';
      hint3.textContent = (unitPrice > 0 && p3 > 0 && (unitPrice * 3 - p3) > 0) ? `سيظهر للزبونة: وفّر ${(unitPrice * 3 - p3).toLocaleString('ar-DZ')} دج` : '';
    }

    function toggleSizeBadge(btn, size) {
      btn.classList.toggle('size-badge-active');
      const activeSizes = Array.from(document.querySelectorAll('#admin-size-options .size-badge-active')).map(b => b.innerText.trim());
      document.getElementById('new-prod-sizes').value = activeSizes.join(', ');
      renderAdminVariantsMatrix();
    }

    function renderAdminColorTags() {
      const container = document.getElementById('admin-colors-tags-list');
      document.getElementById('new-prod-colors').value = currentAdminColors.join(', ');

      if (currentAdminColors.length === 0) {
        container.innerHTML = `<span class="text-[11px] text-neutral-400">لم تتم إضافة أي لون بعد. اكتبي لوناً واضغطي إضافة.</span>`;
        renderAdminVariantsMatrix();
        return;
      }

      container.innerHTML = currentAdminColors.map((c, idx) => `
        <span class="inline-flex items-center gap-1.5 bg-white border border-laperla-gold text-laperla-brown px-3 py-1 rounded-xl text-xs font-bold shadow-xs">
          <span class="w-2 h-2 rounded-full bg-laperla-gold"></span>
          <span>${c}</span>
          <button type="button" onclick="removeAdminColor(${idx})" class="text-rose-500 hover:text-rose-700 text-[11px] font-black mr-1" title="حذف هذا اللون">✕</button>
        </span>
      `).join('');

      renderAdminVariantsMatrix();
    }

    function addAdminColor(colorName) {
      const clean = colorName.trim();
      if (clean && !currentAdminColors.includes(clean)) {
        currentAdminColors.push(clean);
        renderAdminColorTags();
      }
    }

    function removeAdminColor(idx) {
      const removedColor = currentAdminColors[idx];
      currentAdminColors.splice(idx, 1);
      currentDisabledVariants = currentDisabledVariants.filter(k => !k.startsWith(`${removedColor}||`));
      renderAdminColorTags();
    }

    function addCustomColorFromInput() {
      const input = document.getElementById('custom-color-input');
      const val = input.value.trim();
      if (val) {
        val.replace(/[+\/\n|]/g, ',').split(',').forEach(c => addAdminColor(c));
        input.value = '';
      }
    }

    function renderAdminVariantsMatrix() {
      const container = document.getElementById('admin-variants-matrix');
      const badge = document.getElementById('variants-summary-badge');
      if (!container) return;

      const sizesStr = document.getElementById('new-prod-sizes').value || '';
      const sizes = sizesStr.split(',').map(s => s.trim()).filter(s => s.length > 0);
      const colors = currentAdminColors;

      if (colors.length === 0 || sizes.length === 0) {
        container.innerHTML = `<p class="col-span-full text-[11px] text-neutral-400 text-center py-2">حددي الألوان والمقاسات أعلاه لعرض جدول المتغيرات.</p>`;
        if (badge) badge.textContent = "0 متغيرات";
        return;
      }

      const combos = [];
      colors.forEach(c => sizes.forEach(s => combos.push({ color: c, size: s, key: `${c}||${s}` })));

      const validKeys = new Set(combos.map(x => x.key));
      currentDisabledVariants = currentDisabledVariants.filter(k => validKeys.has(k));

      if (badge) badge.textContent = `${combos.length - currentDisabledVariants.length} متوفر / ${combos.length} الكل`;

      container.innerHTML = combos.map(item => {
        const isDisabled = currentDisabledVariants.includes(item.key);
        return `
          <div onclick="toggleVariantAvailability('${escAttr(item.color)}', '${escAttr(item.size)}')"
               class="cursor-pointer select-none flex items-center justify-between p-2.5 rounded-xl border transition ${isDisabled ? 'bg-neutral-100 border-neutral-300 opacity-65' : 'bg-white border-laperla-border hover:border-laperla-gold shadow-2xs'}">
            <div class="flex items-center gap-2 text-xs">
              <span class="px-2 py-0.5 rounded-md font-black ${isDisabled ? 'bg-neutral-200 text-neutral-500 line-through' : 'bg-laperla-silk text-laperla-brown'}">${item.size}</span>
              <span class="font-bold ${isDisabled ? 'text-neutral-500 line-through' : 'text-neutral-800'}">${item.color}</span>
            </div>
            <span class="inline-flex items-center gap-1 text-[11px] font-black px-2 py-1 rounded-lg ${isDisabled ? 'bg-rose-100 text-rose-700' : 'bg-emerald-100 text-emerald-700'}">
              <i data-lucide="${isDisabled ? 'eye-off' : 'eye'}" class="w-3.5 h-3.5"></i>
              <span>${isDisabled ? 'مخفي' : 'متوفر'}</span>
            </span>
          </div>
        `;
      }).join('');
      lucide.createIcons();
    }

    function toggleVariantAvailability(color, size) {
      const key = `${color}||${size}`;
      const idx = currentDisabledVariants.indexOf(key);
      if (idx === -1) currentDisabledVariants.push(key);
      else currentDisabledVariants.splice(idx, 1);
      renderAdminVariantsMatrix();
    }

    async function handleSaveProduct(e) {
      e.preventDefault();
      const saveBtn = document.getElementById('save-product-submit-btn');
      saveBtn.disabled = true;
      saveBtn.textContent = "جاري النشر السحابي...";

      const title = document.getElementById('new-prod-title').value.trim();
      const titleFr = document.getElementById('new-prod-title-fr').value.trim();
      const price = parseInt(document.getElementById('new-prod-price').value) || 0;
      const oldPrice = document.getElementById('new-prod-old-price').value.trim();
      const discountPct = parseInt(document.getElementById('new-prod-discount-pct').value) || 0;
      const category = document.getElementById('new-prod-category').value;
      const isSale = document.getElementById('new-prod-is-sale').checked || category === 'sales' || discountPct > 0;
      const isBest = document.getElementById('new-prod-is-best').checked || category === 'bestsellers';
      const sizes = document.getElementById('new-prod-sizes').value || '38, 40, 42, 44';

      const bundleEnabled = document.getElementById('new-prod-bundle-enabled').checked;
      const bundleConfig = {
        enabled: bundleEnabled,
        unitLabel: document.getElementById('bundle-unit-label').value.trim() || 'قطعة',
        price2: parseInt(document.getElementById('bundle-price-2').value) || 0,
        price3: parseInt(document.getElementById('bundle-price-3').value) || 0
      };

      const baseColorsStr = currentAdminColors.length > 0 ? currentAdminColors.join(', ') : 'أزرق جينز, أزرق ليل';
      const encodedColorsStr = encodeProductMetadataToColors(baseColorsStr, currentDisabledVariants, discountPct, bundleConfig);
      const desc = document.getElementById('new-prod-desc').value.trim();

      const productImgsToSave = currentUploadedImages.length > 0 ? currentUploadedImages : [
        'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=800'
      ];
      const reviewImgsToSave = currentUploadedReviewImages.slice(0, 6).map(src => REVIEW_IMG_PREFIX + src);

      const productPayload = {
        name: title,
        title_fr: titleFr,
        price: price,
        old_price: oldPrice,
        category: category,
        is_sale: isSale,
        is_best: isBest,
        sizes: sizes,
        colors: encodedColorsStr,
        description: desc,
        images: [...productImgsToSave, ...reviewImgsToSave],
        image_url: productImgsToSave[0] || ''
      };

      try {
        if (editingProductId) {
          await db.from('products').update(productPayload).eq('id', editingProductId);
          alert("✅ تم حفظ التعديلات سحابياً بنجاح!");
          editingProductId = null;
        } else {
          await db.from('products').insert([productPayload]);
          alert("🎉 تم نشر القطعة الجديدة سحابياً في المتجر!");
        }
      } catch (err) { console.error("Supabase Save Error:", err); }

      await loadLiveProducts();
      resetProductForm();
      saveBtn.disabled = false;
    }

    async function editProduct(id) {
      const prod = await ensureFullProduct(id);
      if (!prod) return;

      editingProductId = prod.id;
      document.getElementById('form-product-mode-title').textContent = `تعديل القطعة: ${prod.title}`;
      document.getElementById('cancel-edit-btn').classList.remove('hidden');
      document.getElementById('save-product-submit-btn').textContent = "💾 حفظ التعديلات سحابياً";

      document.getElementById('new-prod-title').value = prod.title;
      document.getElementById('new-prod-title-fr').value = prod.titleFr || '';
      document.getElementById('new-prod-price').value = prod.price;
      document.getElementById('new-prod-old-price').value = prod.oldPrice || '';
      document.getElementById('new-prod-discount-pct').value = prod.discountPct || '';
      document.getElementById('new-prod-category').value = prod.category || 'women';
      document.getElementById('new-prod-is-sale').checked = prod.isSale || false;
      document.getElementById('new-prod-is-best').checked = prod.isBest || false;
      document.getElementById('new-prod-desc').value = prod.description || '';

      const cfg = prod.bundleConfig || { enabled: false, unitLabel: 'قطعة', price2: 0, price3: 0 };
      document.getElementById('new-prod-bundle-enabled').checked = !!cfg.enabled;
      document.getElementById('bundle-unit-label').value = cfg.unitLabel || 'قطعة';
      document.getElementById('bundle-price-2').value = cfg.price2 || '';
      document.getElementById('bundle-price-3').value = cfg.price3 || '';
      toggleAdminBundleFields();

      document.getElementById('new-prod-sizes').value = prod.sizes || '';
      const prodSizesArr = (prod.sizes || '').split(',').map(s => s.trim());
      document.querySelectorAll('#admin-size-options .size-badge').forEach(b => {
        if (prodSizesArr.includes(b.innerText.trim())) b.classList.add('size-badge-active');
        else b.classList.remove('size-badge-active');
      });

      currentDisabledVariants = Array.isArray(prod.disabledVariants) ? [...prod.disabledVariants] : [];

      let rawColors = prod.colors || 'أزرق جينز, أزرق ليل';
      rawColors = rawColors.replace(/[+\/\n|]/g, ',');
      currentAdminColors = rawColors.split(',').map(c => c.trim()).filter(c => c.length > 0);
      renderAdminColorTags();

      currentUploadedImages = prod.images ? [...prod.images] : [];
      renderUploadedImagesGrid();

      currentUploadedReviewImages = prod.reviewImages ? [...prod.reviewImages].slice(0, 6) : [];
      renderUploadedReviewImagesGrid();

      document.getElementById('form-product-mode-title').scrollIntoView({ behavior: 'smooth' });
    }

    function resetProductForm() {
      editingProductId = null;
      document.getElementById('form-product-mode-title').textContent = "إضافة قطعة جديدة للتشكيلة الفاخرة";
      document.getElementById('cancel-edit-btn').classList.add('hidden');
      document.getElementById('save-product-submit-btn').textContent = "+ نشر القطعة سحابياً لجميع الزبائن";

      ['new-prod-title', 'new-prod-title-fr', 'new-prod-price', 'new-prod-old-price', 'new-prod-discount-pct', 'new-prod-desc', 'new-prod-files', 'new-prod-review-files', 'bundle-price-2', 'bundle-price-3'].forEach(id => {
        document.getElementById(id).value = '';
      });
      document.getElementById('new-prod-is-sale').checked = false;
      document.getElementById('new-prod-is-best').checked = false;
      document.getElementById('new-prod-bundle-enabled').checked = false;
      document.getElementById('bundle-unit-label').value = 'قطعة';
      toggleAdminBundleFields();

      currentUploadedImages = [];
      renderUploadedImagesGrid();
      currentUploadedReviewImages = [];
      renderUploadedReviewImagesGrid();
      currentDisabledVariants = [];
      currentAdminColors = ['أزرق جينز', 'أزرق ليل'];

      document.querySelectorAll('#admin-size-options .size-badge').forEach(b => b.classList.remove('size-badge-active'));
      document.getElementById('new-prod-sizes').value = '';
      renderAdminColorTags();
    }

    function renderAdminProductsList() {
      const container = document.getElementById('admin-products-list');
      container.innerHTML = liveProducts.map((p) => {
        const coverImg = (p.images && p.images.length > 0) ? p.images[0] : '';
        const imgCount = p.images ? p.images.length : 1;
        const reviewCount = Array.isArray(p.reviewImages) ? p.reviewImages.length : 0;
        const hiddenCount = Array.isArray(p.disabledVariants) ? p.disabledVariants.length : 0;
        const hasBundle = p.bundleConfig && p.bundleConfig.enabled;
        const discPct = parseInt(p.discountPct) || 0;

        return `
        <div class="border border-neutral-200 rounded-2xl p-3.5 bg-white shadow-xs flex flex-col justify-between">
          <div class="flex gap-3 items-center">
            <div class="relative w-16 h-20 rounded-xl overflow-hidden border border-neutral-300 flex-shrink-0">
              <img src="${coverImg}" alt="${escAttr(p.title)}" loading="lazy" class="w-full h-full object-cover">
              <span class="absolute bottom-0 inset-x-0 bg-black/60 text-[9px] text-white text-center">${imgCount} صور</span>
            </div>
            <div class="flex-1 text-xs space-y-1">
              <h5 class="font-black text-neutral-900">${p.title}</h5>
              <span class="text-laperla-brown font-black block">${parseInt(p.price).toLocaleString('ar-DZ')} دج</span>
              <p class="text-[10px] text-neutral-400">المقاسات: ${p.sizes || '38, 40, 42'}</p>
              <div class="flex flex-wrap gap-1">
                ${discPct > 0 ? `<span class="inline-block bg-rose-100 text-rose-700 px-1.5 py-0.5 rounded text-[10px] font-black">-${discPct}%</span>` : ''}
                ${hasBundle ? `<span class="inline-block bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded text-[10px] font-black">🎁 باقة مفعلة</span>` : ''}
                ${reviewCount > 0 ? `<span class="inline-block bg-amber-100 text-amber-900 px-1.5 py-0.5 rounded text-[10px] font-black">💬 ${reviewCount} آراء</span>` : ''}
                ${hiddenCount > 0 ? `<span class="inline-block bg-neutral-100 text-neutral-700 border border-neutral-300 px-1.5 py-0.5 rounded text-[10px]">${hiddenCount} مخفي</span>` : ''}
              </div>
            </div>
          </div>
          <div class="mt-3 pt-2.5 border-t border-neutral-100 flex flex-col gap-1.5">
            <button onclick="copyProductAdLink('${p.id}')" class="w-full bg-laperla-silk border border-laperla-gold hover:bg-laperla-cream text-laperla-brown py-1.5 px-2 rounded-lg text-[11px] font-black flex items-center justify-center gap-1.5 transition">
              <i data-lucide="link" class="w-3.5 h-3.5 text-laperla-goldDark"></i> نسخ رابط الإعلان لـ Meta Ads
            </button>
            <div class="admin-only flex gap-2">
              <button onclick="editProduct('${p.id}')" class="flex-1 text-emerald-700 hover:text-emerald-900 font-extrabold flex items-center justify-center gap-1 bg-emerald-50 py-1.5 rounded-lg text-xs"><i data-lucide="edit-3" class="w-3.5 h-3.5"></i> تعديل</button>
              <button onclick="deleteProduct('${p.id}')" class="flex-1 text-rose-600 hover:text-rose-800 font-extrabold flex items-center justify-center gap-1 bg-rose-50 py-1.5 rounded-lg text-xs"><i data-lucide="trash" class="w-3.5 h-3.5"></i> حذف</button>
            </div>
          </div>
        </div>
      `}).join('');
      lucide.createIcons();
    }

    async function deleteProduct(id) {
      if (storeRole !== 'admin') return;
      if (confirm('هل ترغب في إزالة هذه القطعة نهائياً من المتجر السحابي؟')) {
        try { await db.from('products').delete().eq('id', id); } catch (e) {}
        await loadLiveProducts();
      }
    }

    function openAdminModal() {
      const emailEl = document.getElementById('admin-email');
      if (emailEl && !emailEl.value) { try { emailEl.value = localStorage.getItem('laperla_login_email') || ''; } catch (e) {} }
      document.getElementById('admin-login-modal').classList.remove('hidden');
      document.getElementById('secret-pin').focus();
    }

    function closeAdminModal() {
      document.getElementById('admin-login-modal').classList.add('hidden');
      document.getElementById('pin-error').classList.add('hidden');
    }

    async function verifyAdminSecret(e) {
      e.preventDefault();
      const email = document.getElementById('admin-email').value.trim();
      const password = document.getElementById('secret-pin').value;
      const errEl = document.getElementById('pin-error');
      errEl.classList.add('hidden');
      const { data, error } = await db.auth.signInWithPassword({ email, password });
      if (error || !data?.session || !(await resolveStoreRole())) {
        const noRole = !error && data?.session;
        if (data?.session) await db.auth.signOut();
        errEl.textContent = noRole ? '⚠️ هذا الحساب ما عندوش الدخول للوحة (ولا راهو موقّف).' : '⚠️ البريد ولا كلمة السر غالطين! (انتبه للحروف الكبيرة والصغيرة)';
        errEl.classList.remove('hidden');
        return;
      }
      document.getElementById('secret-pin').value = '';
      try { localStorage.setItem('laperla_login_email', email); } catch (e) {}
      isAdminLoggedIn = true;
          try { localStorage.setItem('laperla_is_admin', '1'); } catch (e) {} // جهاز المسير: ما يتحسبش في الإحصائيات
      closeAdminModal();
      document.getElementById('admin-floating-switch').classList.remove('hidden');
      switchToAdminDashboard();
    }

    function toggleAdminVisitorView() {
      const isStoreVisible = !document.getElementById('storefront-view').classList.contains('hidden');
      if (isStoreVisible) {
        switchToAdminDashboard();
      } else {
        document.getElementById('admin-dashboard-view').classList.add('hidden');
        document.getElementById('storefront-view').classList.remove('hidden');
        document.getElementById('current-mode-label').textContent = 'الوضع الحالي: زائر';
        document.getElementById('switch-btn-text').textContent = 'العودة للوحة الإدارة';
      }
      lucide.createIcons();
    }

    /* ================= الأدوار: المدير (فريد) والمسيّرين ================= */
    let storeRole = null;
    async function resolveStoreRole() {
      storeRole = null;
      try {
        const { data, error } = await db.rpc('my_store_role');
        let role = !error && data ? data.role : null;
        if (error) {
          // احتياط: إلا ما خدمتش الدالة، المدير يدخل بالإيميل تاعو كيما قبل
          const { data: u } = await db.auth.getUser();
          if ((u?.user?.email || '').toLowerCase() === CONFIG.ADMIN_EMAIL.toLowerCase()) role = 'admin';
        }
        if (role !== 'admin' && role !== 'manager') return false;
        storeRole = role;
        document.body.classList.toggle('role-manager', role === 'manager');
        const nameEl = document.getElementById('admin-welcome-name');
        if (nameEl) nameEl.textContent = role === 'manager' ? ((data && data.name) || 'المسيّر') : 'فريد';
        return true;
      } catch (e) { return false; }
    }

    // أسعار التوصيل: تتقرا من جدول shipping_rates في Supabase (الأرقام المكتوبة فوق احتياط برك)
    let shippingRatesLoaded = false;
    async function loadShippingRatesFromDb() {
      try {
        const { data, error } = await db.from('shipping_rates').select('wilaya_code,domicile_price,bureau_price');
        if (error || !data) return false;
        data.forEach(r => {
          const code = String(r.wilaya_code).padStart(2, '0');
          const home = Number(r.domicile_price), desk = Number(r.bureau_price);
          if (home > 0 && desk > 0) shippingRatesByWilaya[code] = { home, desk };
        });
        shippingRatesLoaded = true;
        return true;
      } catch (e) { return false; }
    }

    async function renderShippingRatesView() {
      const box = document.getElementById('shipping-rates-view');
      if (!box) return;
      if (!shippingRatesLoaded) { box.innerHTML = '<p class="col-span-full text-neutral-400">جاري التحميل...</p>'; await loadShippingRatesFromDb(); }
      if (storeRole === 'admin') {
        box.innerHTML = `<p class="col-span-full text-sky-900 font-bold">بدّل السومة وضغط «💾 حفظ أسعار التوصيل». تبان في المتجر دغيا.</p>` + wilayasList.map(w => {
          const r = shippingRatesByWilaya[w.code] || { home: '', desk: '' };
          return `<div class="bg-white border border-sky-100 rounded-lg px-2 py-1.5"><span class="font-black text-neutral-800">${escHtml(w.code)} ${escHtml(w.name)}</span>
            <div class="flex gap-1 mt-1 items-center"><span>🏠</span><input type="number" inputmode="numeric" min="0" step="50" data-ship-code="${escHtml(w.code)}" data-ship-kind="home" value="${r.home}" class="w-full p-1 border border-sky-200 rounded text-[11px]" dir="ltr"></div>
            <div class="flex gap-1 mt-1 items-center"><span>🏢</span><input type="number" inputmode="numeric" min="0" step="50" data-ship-code="${escHtml(w.code)}" data-ship-kind="desk" value="${r.desk}" class="w-full p-1 border border-sky-200 rounded text-[11px]" dir="ltr"></div></div>`;
        }).join('') + `<div class="col-span-full flex items-center gap-2 mt-2"><button type="button" onclick="saveShippingRates()" class="px-4 py-2 rounded-xl text-xs font-black" style="background:#075985;color:#fff">💾 حفظ أسعار التوصيل</button><span id="shipping-save-msg" class="font-bold"></span></div>`;
        return;
      }
      box.innerHTML = wilayasList.map(w => {
        const r = shippingRatesByWilaya[w.code];
        if (!r) return '';
        return `<div class="bg-white border border-sky-100 rounded-lg px-2 py-1.5"><span class="font-black text-neutral-800">${escHtml(w.code)} ${escHtml(w.name)}</span><br><span class="text-neutral-600">🏠 ${Number(r.home).toLocaleString('ar-DZ')} دج • 🏢 ${Number(r.desk).toLocaleString('ar-DZ')} دج</span></div>`;
      }).join('');
    }

    const STAFF_ERRORS = {
      not_allowed: 'هذي للمدير برك.', name_required: 'اكتب اسم المسيّر.', bad_email: 'الإيميل ماشي صحيح.',
      password_short: 'كلمة السر لازم 8 حروف ولا أكثر.', email_exists: 'هذا الإيميل عندو حساب من قبل.', not_found: 'ما لقيناش هذا المسيّر.'
    };
    function staffErr(error) {
      const msg = String(error?.message || '');
      const key = Object.keys(STAFF_ERRORS).find(k => msg.includes(k));
      return key ? STAFF_ERRORS[key] : 'صرا مشكل، عاود.';
    }

    async function loadStaffList() {
      const list = document.getElementById('staff-list');
      if (!list || storeRole !== 'admin') return;
      list.innerHTML = '<p class="text-[11px] text-neutral-400">جاري التحميل...</p>';
      const { data, error } = await db.from('store_staff').select('id,name,email,active,created_at').order('created_at', { ascending: true });
      if (error) { list.innerHTML = '<p class="text-[11px] text-rose-600">ما قدرناش نجيبو المسيّرين، عاود.</p>'; return; }
      if (!data.length) { list.innerHTML = '<p class="text-[11px] text-neutral-500">مازال ما زدت حتى مسيّر.</p>'; return; }
      list.innerHTML = data.map(m => `
        <div class="bg-white border border-indigo-100 rounded-xl p-2.5 flex flex-wrap items-center gap-2 text-xs">
          <span class="font-black text-neutral-900">${escHtml(m.name)}</span>
          <span class="text-neutral-500 font-mono" dir="ltr">${escHtml(m.email)}</span>
          <span class="px-2 py-0.5 rounded-md font-black ${m.active ? 'bg-emerald-100 text-emerald-800' : 'bg-neutral-200 text-neutral-600'}">${m.active ? '🟢 يخدم' : '⏸️ موقّف'}</span>
          <span class="flex-1"></span>
          <button type="button" onclick="setStaffActive('${escAttr(m.id)}', ${m.active ? 'false' : 'true'})" class="px-2.5 py-1 rounded-lg font-black ${m.active ? 'bg-rose-50 text-rose-700 border border-rose-200' : 'bg-emerald-50 text-emerald-700 border border-emerald-200'}">${m.active ? 'وقّفو' : 'رجّعو يخدم'}</button>
          <button type="button" onclick="resetStaffPassword('${escAttr(m.id)}')" class="px-2.5 py-1 rounded-lg font-black bg-indigo-50 text-indigo-700 border border-indigo-200">🔑 كلمة سر جديدة</button>
        </div>`).join('');
    }

    async function addStaffMember() {
      if (storeRole !== 'admin') return;
      const name = document.getElementById('staff-name-input').value.trim();
      const email = document.getElementById('staff-email-input').value.trim();
      const pass = document.getElementById('staff-pass-input').value.trim();
      const { error } = await db.rpc('staff_create', { p_name: name, p_email: email, p_password: pass });
      if (error) { showAdminToast('⚠️ ' + staffErr(error), false); return; }
      document.getElementById('staff-name-input').value = '';
      document.getElementById('staff-email-input').value = '';
      document.getElementById('staff-pass-input').value = '';
      showAdminToast('✅ تزاد ' + name + '. الإيميل: ' + email.toLowerCase() + ' • كلمة السر: ' + pass);
      loadStaffList();
    }

    async function setStaffActive(id, active) {
      if (storeRole !== 'admin') return;
      if (!active && !confirm('توقّف هذا المسيّر؟ ما يقدرش يدخل حتى ترجعو.')) return;
      const { error } = await db.rpc('staff_set_active', { p_staff_id: id, p_active: active });
      if (error) { showAdminToast('⚠️ ' + staffErr(error), false); return; }
      showAdminToast(active ? '✅ رجع يخدم' : '✅ توقّف، ما يقدرش يدخل');
      loadStaffList();
    }

    async function resetStaffPassword(id) {
      if (storeRole !== 'admin') return;
      const passEl = document.getElementById('staff-pass-input');
      const pass = (passEl.value || '').trim();
      if (!pass) { showAdminToast('⚠️ اكتب كلمة السر الجديدة في خانة «كلمة سر» الفوق، ومن بعد اضغط 🔑', false); passEl.focus(); return; }
      const { error } = await db.rpc('staff_set_password', { p_staff_id: id, p_password: pass });
      if (error) { showAdminToast('⚠️ ' + staffErr(error), false); return; }
      passEl.value = '';
      showAdminToast('✅ كلمة السر الجديدة: ' + pass);
    }

    function switchToAdminDashboard() {
      document.getElementById('storefront-view').classList.add('hidden');
      document.getElementById('admin-dashboard-view').classList.remove('hidden');
      document.getElementById('current-mode-label').textContent = 'وضع الإدارة: نشط';
      document.getElementById('switch-btn-text').textContent = 'معاينة المتجر كزبون';
      loadAnalyticsData();
      loadOrders();
      initOrdersRealtime();
      loadLiveProducts();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      lucide.createIcons();
    }

    async function logoutAdmin() {
      isAdminLoggedIn = false;
      if (storeRole === 'manager') { try { localStorage.removeItem('laperla_orders'); localStorage.removeItem('laperla_pending_order_writes'); } catch (e) {} }
      try { await db.auth.signOut(); } catch (e) {}
      window.location.href = '/';
    }
  

    /* ================= تخزين الصور في Supabase Storage (بلاصة base64 في قاعدة البيانات) ================= */
    const IMAGES_BUCKET = 'product-images';

    function dataUrlToBlob(dataUrl) {
      const [meta, b64] = String(dataUrl).split(',');
      const mime = (meta.match(/data:([^;]+)/) || [])[1] || 'image/jpeg';
      const bin = atob(b64);
      const arr = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
      return new Blob([arr], { type: mime });
    }

    async function uploadImageDataUrl(dataUrl, folder) {
      if (typeof dataUrl !== 'string' || !dataUrl.startsWith('data:')) return dataUrl;
      try {
        const blob = dataUrlToBlob(dataUrl);
        const ext = blob.type === 'image/png' ? 'png' : (blob.type === 'image/webp' ? 'webp' : 'jpg');
        const path = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 10)}.${ext}`;
        const { error } = await db.storage.from(IMAGES_BUCKET).upload(path, blob, {
          contentType: blob.type, cacheControl: '31536000', upsert: false
        });
        if (error) throw error;
        return db.storage.from(IMAGES_BUCKET).getPublicUrl(path).data.publicUrl;
      } catch (e) {
        console.warn('upload failed, keeping inline image', e);
        return dataUrl;
      }
    }

    async function migrateImagesToStorage() {
      const btn = document.getElementById('migrate-images-btn');
      const status = document.getElementById('migrate-images-status');
      if (!confirm('نقل كل صور المنتجات القديمة من قاعدة البيانات إلى التخزين؟ (يصير الموقع أخف بزاف)')) return;
      btn.disabled = true;
      let moved = 0, failed = 0, updatedProducts = 0;
      try {
        const { data: rows, error } = await db.from('products').select('id,images,image_url');
        if (error) throw error;
        for (let r = 0; r < rows.length; r++) {
          const row = rows[r];
          status.textContent = `المنتج ${r + 1} من ${rows.length}... (${moved} صورة تنقلت)`;
          let changed = false;
          const newImages = [];
          for (const img of (Array.isArray(row.images) ? row.images : [])) {
            if (typeof img !== 'string') { newImages.push(img); continue; }
            const isReview = img.startsWith(REVIEW_IMG_PREFIX);
            const raw = isReview ? img.slice(REVIEW_IMG_PREFIX.length) : img;
            if (raw.startsWith('data:')) {
              const url = await uploadImageDataUrl(raw, isReview ? 'reviews' : 'products');
              if (url.startsWith('data:')) { failed++; newImages.push(img); }
              else { moved++; changed = true; newImages.push(isReview ? REVIEW_IMG_PREFIX + url : url); }
            } else newImages.push(img);
          }
          const update = {};
          if (changed) update.images = newImages;
          if (typeof row.image_url === 'string' && row.image_url.startsWith('data:')) {
            const firstProduct = newImages.find(x => typeof x === 'string' && !x.startsWith(REVIEW_IMG_PREFIX) && !x.startsWith('data:'));
            const url = firstProduct || await uploadImageDataUrl(row.image_url, 'products');
            if (!url.startsWith('data:')) { update.image_url = url; if (!firstProduct) moved++; }
            else failed++;
          }
          if (Object.keys(update).length) {
            const { error: upErr } = await db.from('products').update(update).eq('id', row.id);
            if (upErr) failed++; else updatedProducts++;
          }
        }
        status.textContent = `✅ كملت: ${moved} صورة تنقلت، ${updatedProducts} منتج تحدّث${failed ? `، ${failed} ما تنقلوش` : ''}.`;
        await loadLiveProducts();
      } catch (e) {
        status.textContent = '⚠️ صرا مشكل: ' + (e.message || e);
      }
      btn.disabled = false;
    }

    async function saveShippingRates() {
      const msg = document.getElementById('shipping-save-msg');
      if (storeRole !== 'admin') { if (msg) msg.textContent = 'هذي للمدير برك.'; return; }
      const rows = {};
      document.querySelectorAll('#shipping-rates-view input[data-ship-code]').forEach(inp => {
        const code = inp.getAttribute('data-ship-code');
        const v = Math.round(Number(inp.value));
        rows[code] = rows[code] || {};
        rows[code][inp.getAttribute('data-ship-kind')] = v;
      });
      const changed = [];
      for (const code of Object.keys(rows)) {
        const r = rows[code];
        if (!(r.home > 0) || !(r.desk > 0)) { if (msg) { msg.style.color = '#be123c'; msg.textContent = `⚠️ سومة ناقصة في الولاية ${code}`; } return; }
        const old = shippingRatesByWilaya[code];
        if (!old || old.home !== r.home || old.desk !== r.desk) {
          const w = wilayasList.find(x => x.code === code);
          changed.push({ wilaya_code: Number(code), wilaya_name: w ? w.name : code, domicile_price: r.home, bureau_price: r.desk });
        }
      }
      if (!changed.length) { if (msg) { msg.style.color = '#075985'; msg.textContent = 'ما تبدّل والو.'; } return; }
      if (msg) { msg.style.color = '#075985'; msg.textContent = 'جاري الحفظ...'; }
      const { error } = await db.from('shipping_rates').upsert(changed, { onConflict: 'wilaya_code' });
      if (error) { if (msg) { msg.style.color = '#be123c'; msg.textContent = '⚠️ ما تحفظش، عاود.'; } return; }
      changed.forEach(r => { shippingRatesByWilaya[String(r.wilaya_code).padStart(2, '0')] = { home: r.domicile_price, desk: r.bureau_price }; });
      if (msg) { msg.style.color = '#047857'; msg.textContent = `✅ تحفظ (${changed.length} ولاية)`; }
    }

    // ===== إحصائيات حسب الولاية والأكثر مبيعا (31/12) =====
    let salesStatsDays = 30;
    function setSalesStatsPeriod(d) {
      salesStatsDays = d;
      document.querySelectorAll('#sales-stats-period button').forEach(b => {
        const on = Number(b.getAttribute('data-days')) === d;
        b.style.background = on ? '#171717' : '#fff'; b.style.color = on ? '#fff' : '#171717';
      });
      loadSalesStats();
    }
    async function loadSalesStats() {
      const box = document.getElementById('sales-stats-body');
      if (!box) return;
      box.innerHTML = '<p class="text-xs text-neutral-400 text-center py-4">جاري الحساب...</p>';
      try {
        let q = db.from('orders').select('created_at,wilaya_name,wilaya_code,product_name,quantity,status,source').limit(5000);
        if (salesStatsDays > 0) q = q.gte('created_at', new Date(Date.now() - salesStatsDays * 86400000).toISOString());
        const { data, error } = await q;
        if (error) throw error;
        const rows = (data || []).filter(o => normalizePlatform(o.source) !== 'Test');
        if (!rows.length) { box.innerHTML = '<p class="text-xs text-neutral-400 text-center py-4">ما كاين حتى طلبية في هاذ المدة.</p>'; return; }
        const isCancel = (s) => /ملغ|مرفوض|رجع/.test(String(s || ''));
        const isDone = (s) => /تم التوصيل/.test(String(s || ''));
        const byW = {}, byP = {};
        rows.forEach(o => {
          const wk = (o.wilaya_name || ('ولاية ' + (o.wilaya_code || '?'))).replace(/^\d+\s*-\s*/, '');
          const w = byW[wk] = byW[wk] || { n: 0, done: 0, cancel: 0 };
          w.n++; if (isDone(o.status)) w.done++; if (isCancel(o.status)) w.cancel++;
          if (!isCancel(o.status)) {
            const pk = String(o.product_name || 'بلا اسم').replace(/\s*\[باقة.*?\]\s*/, '');
            const pr = byP[pk] = byP[pk] || { pcs: 0, orders: 0, done: 0 };
            pr.pcs += Number(o.quantity) || 1; pr.orders++; if (isDone(o.status)) pr.done++;
          }
        });
        const wl = Object.entries(byW).sort((a, b) => b[1].n - a[1].n);
        const pl = Object.entries(byP).sort((a, b) => b[1].pcs - a[1].pcs);
        const maxW = wl[0][1].n;
        box.innerHTML = `
          <h5 class="text-xs font-black mt-1 mb-2">🏆 الأكثر مبيعا <span class="text-neutral-500 font-bold">(بلا الملغاة)</span></h5>
          <div class="space-y-1 mb-4">${pl.length ? pl.map(([k, v], i) => `<div class="flex justify-between items-center bg-white border border-neutral-200 px-2 py-1.5 text-xs"><span class="font-black">${i + 1}. ${escHtml(k)}</span><span class="font-bold">${v.pcs} قطعة · ${v.done} توصلت</span></div>`).join('') : '<p class="text-xs text-neutral-400">والو</p>'}</div>
          <h5 class="text-xs font-black mb-2">📍 حسب الولاية</h5>
          <div class="space-y-1">${wl.map(([k, v]) => `<div class="bg-white border border-neutral-200 px-2 py-1.5 text-xs"><div class="flex justify-between"><span class="font-black">${escHtml(k)}</span><span class="font-bold">${v.n} طلبية · ✅ ${v.done} · ❌ ${v.cancel}</span></div><div style="height:4px;background:#EDE8E0;margin-top:4px"><div style="height:4px;background:#722C3B;width:${Math.round(v.n / maxW * 100)}%"></div></div></div>`).join('')}</div>`;
      } catch (e) {
        box.innerHTML = '<p class="text-xs text-rose-500 text-center py-4">⚠️ ما قدرناش نحسبو، عاود.</p>';
      }
    }
