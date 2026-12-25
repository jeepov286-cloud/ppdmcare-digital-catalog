/* ============================================================
   PPDMCARE DIGITAL CATALOG — FULL APPLICATION & ADMIN CMS
   Light Mode: Dark Yellow & White Background
   Dark Mode:  Dark Yellow & Dark Green Background
   ============================================================ */

(function () {
  const DATA = window.PPDMCARE_DATA;
  const STORAGE_THEME = "ppdmcare_theme";
  const STORAGE_LANG = "ppdmcare_lang";
  const STORAGE_CART = "ppdmcare_pos_cart";
  const STORAGE_ORDERS = "ppdmcare_pos_orders";
  const STORAGE_PRODUCTS = "ppdmcare_products_v2";
  const STORAGE_VIDEO = "ppdmcare_home_video_v2";
  const SESSION_ADMIN = "ppdmcare_admin_logged_in";

  const ADMIN_USER = "admin";
  const ADMIN_PASS = "ppdmcare2026";

  // Crisp shared inline SVG icons
  const ICONS = {
    eye: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`,
    cartPlus: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>`,
    poster: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>`,
    edit: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>`,
    trash: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>`,
    receipt: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>`,
    play: `<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>`,
    box: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>`,
    dollar: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>`,
    layers: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
    video: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg>`
  };

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      showToast("Storage ពេញ — សូមប្រើរូបភាព/វីដេអូទំហំតូចជាងនេះ ឬ Link URL!");
      return false;
    }
  }

  // Hydrate editable products & video into DATA
  const defaultProductsSnapshot = JSON.parse(JSON.stringify(DATA.products));
  const savedProducts = loadJson(STORAGE_PRODUCTS, null);
  if (Array.isArray(savedProducts) && savedProducts.length > 0) {
    DATA.products = savedProducts;
  }

  const defaultVideo = DATA.defaultVideo || {
    title: "PPDMCARE Brand Story 2026",
    subtitle: "វីដេអូណែនាំផលិតផល PDMCARE & Samros Charnai",
    url: ""
  };

  const state = {
    view: "home",
    theme: localStorage.getItem(STORAGE_THEME) || "light",
    lang: localStorage.getItem(STORAGE_LANG) || "km",
    activeCategory: "all",
    activeBrand: "PDMCARE",
    skuLayout: "grid",
    bookBrandFilter: "all",
    bookSpreadMode: true,
    bookPageIndex: 0,
    posterMode: "master",
    posterTheme: "yellow-brand",
    posterBrand: "all",
    singlePosterSku: DATA.products[0]?.sku || "PDM-001",
    singlePosterStyle: "yellow",
    posBrandFilter: "all",
    posTier: "retail",
    cart: loadJson(STORAGE_CART, []),
    orders: loadJson(STORAGE_ORDERS, []),
    isAdmin: sessionStorage.getItem(SESSION_ADMIN) === "true",
    adminTab: "products",
    homeVideo: loadJson(STORAGE_VIDEO, defaultVideo),
    pendingImageDataUrl: "",
    pendingVideoDataUrl: ""
  };

  function persistProducts() {
    saveJson(STORAGE_PRODUCTS, DATA.products);
    const badge = document.getElementById("skuCountBadge");
    if (badge) badge.textContent = DATA.products.length;
  }

  function fmtUsd(num) {
    return "$" + Number(num || 0).toFixed(2);
  }

  function fmtKhr(usd) {
    const khr = Math.round((Number(usd) || 0) * DATA.exchangeRateKhr);
    return khr.toLocaleString("en-US") + " ៛";
  }

  function getProductBySku(sku) {
    return DATA.products.find((p) => p.sku === sku);
  }

  function getPriceByTier(product, tier) {
    if (tier === "member") return product.priceMember;
    if (tier === "vip") return product.priceVip;
    return product.priceRetail;
  }

  function getBenefits(product) {
    return state.lang === "km" ? (product.benefitsKm || []) : (product.benefitsEn || product.benefitsKm || []);
  }

  function getCategoryLabel(catId) {
    const cat = DATA.categories.find((c) => c.id === catId);
    if (!cat) return catId;
    return state.lang === "km" ? cat.nameKm : cat.nameEn;
  }

  function showToast(msg) {
    const container = document.getElementById("toastContainer");
    if (!container) return;
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    container.appendChild(el);
    setTimeout(() => el.remove(), 2900);
  }

  function getYouTubeEmbedUrl(url) {
    if (!url) return "";
    try {
      const m = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/);
      if (m && m[1]) return `https://www.youtube.com/embed/${m[1]}?rel=0`;
    } catch {
      return "";
    }
    return "";
  }

  function buildVideoEmbedHtml(videoObj, allowPlaceholderClick = true) {
    const url = (videoObj?.url || "").trim();
    const yt = getYouTubeEmbedUrl(url);
    if (yt) {
      return `<iframe src="${yt}" title="${videoObj.title || 'PPDMCARE Video'}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
    }
    if (url) {
      return `<video src="${url}" controls playsinline preload="metadata"></video>`;
    }
    return `
      <div class="video-placeholder">
        <button type="button" class="video-play-ring" ${allowPlaceholderClick ? 'data-nav="admin"' : ''} aria-label="Add Catalog Video">
          ${ICONS.play}
        </button>
        <h4>${videoObj?.title || "PPDMCARE Brand Story 2026"}</h4>
        <p>${allowPlaceholderClick ? "ចុច Admin → វីដេអូ Home Page ដើម្បីដាក់ YouTube Link ឬ Upload MP4" : "មិនទាន់មានវីដេអូនៅឡើយទេ — សូមបញ្ចូល URL ឬ Upload MP4"}</p>
      </div>
    `;
  }

  /* ============================================================
     THEME & LANGUAGE
     ============================================================ */
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const label = document.getElementById("themeText");
    if (label) {
      label.textContent = state.theme === "light" ? "Light" : "Dark";
    }
    localStorage.setItem(STORAGE_THEME, state.theme);
  }

  function applyLanguage() {
    const dict = DATA.i18n[state.lang] || DATA.i18n.km;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });
    const langLabel = document.getElementById("langLabel");
    if (langLabel) {
      langLabel.textContent = state.lang === "km" ? "KM" : "EN";
    }
    updateAdminNavLabel();
    localStorage.setItem(STORAGE_LANG, state.lang);
    renderAllActiveViews();
  }

  function updateAdminNavLabel() {
    const lbl = document.getElementById("taskbarAdminLabel");
    if (lbl) {
      lbl.textContent = state.isAdmin
        ? (state.lang === "km" ? "Admin ✓" : "Admin ✓")
        : (state.lang === "km" ? "Login / Admin" : "Admin Login");
    }
  }

  /* ============================================================
     NAVIGATION
     ============================================================ */
  function navigateTo(targetView, opts = {}) {
    if (targetView === "admin" && !state.isAdmin) {
      targetView = "login";
    }

    state.view = targetView;

    if (opts.category) state.activeCategory = opts.category;
    if (opts.brand) state.activeBrand = opts.brand;
    if (opts.bookBrand) {
      state.bookBrandFilter = opts.bookBrand;
      state.bookPageIndex = 0;
    }
    if (opts.posterBrand) {
      state.posterBrand = opts.posterBrand;
      const sel = document.getElementById("posterBrandSelect");
      if (sel) sel.value = opts.posterBrand;
    }
    if (opts.singlePosterSku) {
      state.singlePosterSku = opts.singlePosterSku;
      state.posterMode = "single";
    }
    if (opts.adminTab) {
      state.adminTab = opts.adminTab;
    }

    const viewMap = {
      home: "view-home",
      "all-sku": "view-all-sku",
      category: "view-category",
      pdmcare: "view-brand",
      "samros-charnai": "view-brand",
      "catalog-book": "view-catalog-book",
      "price-poster": "view-price-poster",
      "sales-pos": "view-sales-pos",
      login: "view-login",
      admin: "view-admin"
    };

    if (targetView === "pdmcare") state.activeBrand = "PDMCARE";
    if (targetView === "samros-charnai") state.activeBrand = "Samros Charnai";

    document.querySelectorAll(".view-section").forEach((sec) => sec.classList.remove("active"));
    const section = document.getElementById(viewMap[targetView] || "view-home");
    if (section) section.classList.add("active");

    document.querySelectorAll(".taskbar-nav .nav-link").forEach((btn) => {
      const btnNav = btn.getAttribute("data-nav");
      const isActive = btnNav === targetView || (targetView === "login" && btnNav === "admin");
      btn.classList.toggle("active", isActive);
    });

    document.querySelectorAll(".mobile-bottom-nav .mb-nav-btn").forEach((btn) => {
      const btnNav = btn.getAttribute("data-nav");
      const isActive = btnNav === targetView || (targetView === "login" && btnNav === "admin");
      btn.classList.toggle("active", isActive);
    });

    document.getElementById("taskbarNav")?.classList.remove("open");
    renderAllActiveViews();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function buildTaskbarDropdown() {
    const menu = document.getElementById("categoryDropdownMenu");
    if (!menu) return;
    const allItem = `<button class="dropdown-item" data-cat-pick="all"><span>All Categories</span><small>${DATA.products.length} SKUs</small></button>`;
    const catItems = DATA.categories
      .map((cat) => {
        const count = DATA.products.filter((p) => p.category === cat.id).length;
        const label = state.lang === "km" ? cat.nameKm : cat.nameEn;
        return `<button class="dropdown-item" data-cat-pick="${cat.id}"><span>${cat.icon} ${label}</span><small>${count}</small></button>`;
      })
      .join("");
    menu.innerHTML = allItem + catItems;

    menu.querySelectorAll("[data-cat-pick]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        navigateTo("category", { category: btn.getAttribute("data-cat-pick") });
      });
    });
  }

  /* ============================================================
     SHARED 1/3 PART PRODUCT CARD
     ============================================================ */
  function createOneThirdCardHtml(product) {
    const benefits = getBenefits(product);
    const catLabel = getCategoryLabel(product.category);
    const titlePrimary = state.lang === "km" ? product.nameKm : product.nameEn;
    const titleSecondary = state.lang === "km" ? product.nameEn : product.nameKm;
    const detailLabel = state.lang === "km" ? "Detail" : "Detail";

    return `
      <article class="part-card">
        <div class="part-card-media">
          <img src="${product.image}" alt="${product.nameEn}" loading="lazy" />
          <div class="part-tag-row">
            <span class="sku-badge">${product.sku}</span>
            <span class="brand-chip">${product.brand}</span>
          </div>
        </div>
        <div class="part-card-body">
          <span class="part-category">${catLabel}</span>
          <h3 class="part-title">${titlePrimary}</h3>
          <div class="part-subtitle-km">${titleSecondary}</div>
          <ul class="part-benefits">
            ${benefits.slice(0, 3).map((b) => `<li>${b}</li>`).join("")}
          </ul>
          <div class="part-card-footer">
            <div class="part-price">
              <strong>${fmtUsd(product.priceRetail)}</strong>
              <small>${product.packSize}</small>
            </div>
            <div class="part-actions">
              <button class="btn btn-outline btn-sm" data-detail-sku="${product.sku}">${ICONS.eye}<span>${detailLabel}</span></button>
              <button class="btn btn-primary btn-sm" data-add-sku="${product.sku}" title="Add to Sales POS">${ICONS.cartPlus}<span>POS</span></button>
            </div>
          </div>
        </div>
      </article>
    `;
  }

  /* ============================================================
     1. HOME VIEW (WITH VIDEO SHOWCASE)
     ============================================================ */
  function renderHome() {
    const thumbs = document.getElementById("heroCoverThumbs");
    if (thumbs) {
      thumbs.innerHTML = DATA.products
        .slice(0, 3)
        .map((p) => `<img src="${p.image}" alt="${p.nameEn}" />`)
        .join("");
    }
    const statSkus = document.getElementById("homeStatSkus");
    if (statSkus) statSkus.textContent = DATA.products.length + " SKUs";

    renderHomeVideo();

    const featuredGrid = document.getElementById("homeFeaturedGrid");
    if (featuredGrid) {
      const featured = DATA.products.filter((p) => p.featured).slice(0, 6);
      featuredGrid.innerHTML = (featured.length ? featured : DATA.products.slice(0, 6)).map(createOneThirdCardHtml).join("");
    }
  }

  function renderHomeVideo() {
    const stage = document.getElementById("homeVideoStage");
    const titleEl = document.getElementById("homeVideoTitleLabel");
    const subEl = document.getElementById("homeVideoSubtitle");
    if (titleEl && state.homeVideo?.title) titleEl.textContent = state.homeVideo.title;
    if (subEl && state.homeVideo?.subtitle) subEl.textContent = state.homeVideo.subtitle;
    if (stage) stage.innerHTML = buildVideoEmbedHtml(state.homeVideo, true);
  }

  /* ============================================================
     2. DIGITAL CATALOG BOOK (1/3 PART PER PAGE)
     ============================================================ */
  function renderCatalogBook() {
    const filtered =
      state.bookBrandFilter === "all"
        ? DATA.products
        : DATA.products.filter((p) => p.brand === state.bookBrandFilter);

    const sheets = [];
    for (let i = 0; i < filtered.length; i += 3) {
      sheets.push(filtered.slice(i, i + 3));
    }

    const isSpread = state.bookSpreadMode && window.innerWidth > 1120 && sheets.length > 1;
    const step = isSpread ? 2 : 1;
    const maxPages = Math.max(1, Math.ceil(sheets.length / step));

    if (state.bookPageIndex >= maxPages) state.bookPageIndex = maxPages - 1;
    if (state.bookPageIndex < 0) state.bookPageIndex = 0;

    const frame = document.getElementById("catalogBookFrame");
    const indicator = document.getElementById("bookPageIndicator");
    const pillsWrap = document.getElementById("bookPagePills");
    const spreadLabel = document.getElementById("bookSpreadLabel");

    if (spreadLabel) {
      spreadLabel.textContent = state.bookSpreadMode ? "Spread View (2 Pages)" : "Single Page View";
    }

    const startSheetIdx = state.bookPageIndex * step;
    const visibleSheets = sheets.slice(startSheetIdx, startSheetIdx + step);

    frame.classList.toggle("single-sheet", !isSpread || visibleSheets.length === 1);

    frame.innerHTML = visibleSheets
      .map((sheetProducts, idx) => {
        const sheetNumber = startSheetIdx + idx + 1;
        return `
          <div class="book-sheet">
            <div class="book-sheet-header">
              <h4>PPDMCARE Catalog • Page ${sheetNumber}</h4>
              <span>1/3 Part Product Boxes (${sheetProducts.length}/3)</span>
            </div>
            <div class="sheet-one-third-rows">
              ${sheetProducts
                .map((p, partIdx) => {
                  const benefits = getBenefits(p);
                  const title = state.lang === "km" ? p.nameKm : p.nameEn;
                  const sub = state.lang === "km" ? p.nameEn : p.nameKm;
                  return `
                    <div class="book-part-box">
                      <div class="book-part-img">
                        <img src="${p.image}" alt="${p.nameEn}" />
                        <span class="book-part-num">Part ${partIdx + 1}/3 • ${p.sku}</span>
                      </div>
                      <div class="book-part-info">
                        <h5>${title}</h5>
                        <span class="km-name">${sub} • ${p.brand}</span>
                        <ul>
                          ${benefits.map((b) => `<li>${b}</li>`).join("")}
                        </ul>
                        <div class="book-part-bottom">
                          <span class="book-part-price">${fmtUsd(p.priceRetail)} <small style="font-weight:500;color:var(--text-muted)">(${p.packSize})</small></span>
                          <div class="part-actions">
                            <button class="btn btn-outline btn-sm" data-detail-sku="${p.sku}">${ICONS.eye}<span>Detail</span></button>
                            <button class="btn btn-primary btn-sm" data-add-sku="${p.sku}">${ICONS.cartPlus}<span>លក់</span></button>
                          </div>
                        </div>
                      </div>
                    </div>
                  `;
                })
                .join("")}
            </div>
          </div>
        `;
      })
      .join("");

    if (indicator) {
      indicator.textContent = `Spread ${state.bookPageIndex + 1} / ${maxPages} (${filtered.length} SKUs)`;
    }

    if (pillsWrap) {
      pillsWrap.innerHTML = Array.from({ length: maxPages }, (_, idx) => {
        return `<button class="page-dot-btn ${idx === state.bookPageIndex ? "active" : ""}" data-page-idx="${idx}">${idx + 1}</button>`;
      }).join("");
      pillsWrap.querySelectorAll("[data-page-idx]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.bookPageIndex = Number(btn.getAttribute("data-page-idx"));
          renderCatalogBook();
        });
      });
    }

    document.querySelectorAll("#bookBrandFilter .pill").forEach((pill) => {
      pill.classList.toggle("active", pill.getAttribute("data-book-filter") === state.bookBrandFilter);
    });
  }

  /* ============================================================
     3. ALL SKU VIEW
     ============================================================ */
  function populateCategoryDropdowns() {
    const skuCat = document.getElementById("allSkuCategoryFilter");
    if (skuCat && skuCat.options.length <= 1) {
      DATA.categories.forEach((cat) => {
        const opt = document.createElement("option");
        opt.value = cat.id;
        opt.textContent = `${cat.icon} ${cat.nameEn} (${cat.nameKm})`;
        skuCat.appendChild(opt);
      });
    }
    const adminCat = document.getElementById("adminCategory");
    if (adminCat && adminCat.options.length === 0) {
      DATA.categories.forEach((cat) => {
        const opt = document.createElement("option");
        opt.value = cat.id;
        opt.textContent = `${cat.icon} ${cat.nameEn} (${cat.nameKm})`;
        adminCat.appendChild(opt);
      });
    }
    const badge = document.getElementById("skuCountBadge");
    if (badge) badge.textContent = DATA.products.length;
  }

  function renderAllSku() {
    const query = (document.getElementById("allSkuSearch")?.value || "").trim().toLowerCase();
    const brand = document.getElementById("allSkuBrandFilter")?.value || "all";
    const category = document.getElementById("allSkuCategoryFilter")?.value || "all";
    const sort = document.getElementById("allSkuSort")?.value || "featured";

    let list = DATA.products.filter((p) => {
      const matchBrand = brand === "all" || p.brand === brand;
      const matchCat = category === "all" || p.category === category;
      const hay = `${p.sku} ${p.nameEn} ${p.nameKm} ${p.brand} ${(p.benefitsKm || []).join(" ")} ${(p.benefitsEn || []).join(" ")}`.toLowerCase();
      return matchBrand && matchCat && (!query || hay.includes(query));
    });

    if (sort === "price-asc") list.sort((a, b) => a.priceRetail - b.priceRetail);
    else if (sort === "price-desc") list.sort((a, b) => b.priceRetail - a.priceRetail);
    else if (sort === "name") list.sort((a, b) => a.nameEn.localeCompare(b.nameEn));
    else list.sort((a, b) => Number(b.featured) - Number(a.featured));

    const countEl = document.getElementById("allSkuResultCount");
    if (countEl) countEl.textContent = `បង្ហាញ ${list.length} / ${DATA.products.length} SKUs`;

    const container = document.getElementById("allSkuContainer");
    if (!container) return;

    if (list.length === 0) {
      container.innerHTML = `<div class="cart-empty">មិនមានផលិតផលត្រូវនឹងការស្វែងរកឡើយ (No matching SKU found).</div>`;
      return;
    }

    if (state.skuLayout === "grid") {
      container.innerHTML = `<div class="one-third-grid">${list.map(createOneThirdCardHtml).join("")}</div>`;
    } else {
      container.innerHTML = `
        <div class="history-table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>រូប</th>
                <th>SKU</th>
                <th>ផលិតផល</th>
                <th>ម៉ាក</th>
                <th>តម្លៃរាយ</th>
                <th>Member</th>
                <th>VIP</th>
                <th>Stock</th>
                <th>សកម្មភាព</th>
              </tr>
            </thead>
            <tbody>
              ${list
                .map(
                  (p) => `
                <tr>
                  <td><img class="table-thumb" src="${p.image}" alt="${p.nameEn}" /></td>
                  <td><strong>${p.sku}</strong></td>
                  <td>
                    <strong>${state.lang === "km" ? p.nameKm : p.nameEn}</strong><br />
                    <small style="color:var(--text-muted)">${p.packSize}</small>
                  </td>
                  <td>${p.brand}</td>
                  <td><strong>${fmtUsd(p.priceRetail)}</strong></td>
                  <td>${fmtUsd(p.priceMember)}</td>
                  <td>${fmtUsd(p.priceVip)}</td>
                  <td>${p.stock}</td>
                  <td>
                    <div class="part-actions">
                      <button class="btn btn-outline btn-sm" data-detail-sku="${p.sku}">${ICONS.eye}<span>Detail</span></button>
                      <button class="btn btn-primary btn-sm" data-add-sku="${p.sku}">${ICONS.cartPlus}<span>POS</span></button>
                    </div>
                  </td>
                </tr>`
                )
                .join("")}
            </tbody>
          </table>
        </div>
      `;
    }
  }

  /* ============================================================
     4. CATEGORY & 5. BRAND VIEWS
     ============================================================ */
  function renderCategoryView() {
    const overview = document.getElementById("categoryOverviewGrid");
    const grid = document.getElementById("categoryProductsGrid");
    const heading = document.getElementById("selectedCategoryHeading");
    if (!overview || !grid) return;

    overview.innerHTML = DATA.categories
      .map((c) => {
        const count = DATA.products.filter((p) => p.category === c.id).length;
        const active = state.activeCategory === c.id ? "active" : "";
        return `
          <button class="cat-card ${active}" data-select-cat="${c.id}">
            <span class="cat-icon">${c.icon}</span>
            <strong>${state.lang === "km" ? c.nameKm : c.nameEn}</strong>
            <small>${count} Products • ${c.nameEn}</small>
          </button>
        `;
      })
      .join("");

    overview.querySelectorAll("[data-select-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeCategory = btn.getAttribute("data-select-cat");
        renderCategoryView();
      });
    });

    const filtered =
      state.activeCategory === "all"
        ? DATA.products
        : DATA.products.filter((p) => p.category === state.activeCategory);

    if (heading) {
      heading.textContent =
        state.activeCategory === "all"
          ? `ផលិតផលទាំងអស់ (${filtered.length})`
          : `${getCategoryLabel(state.activeCategory)} (${filtered.length})`;
    }

    grid.innerHTML = filtered.map(createOneThirdCardHtml).join("");
  }

  function renderBrandView() {
    const brandObj = DATA.brands[state.activeBrand] || DATA.brands.PDMCARE;
    const hero = document.getElementById("brandHeroPanel");
    const grid = document.getElementById("brandProductsGrid");
    const heading = document.getElementById("brandCatalogHeading");

    const products = DATA.products.filter((p) => p.brand === brandObj.name);

    if (hero) {
      hero.innerHTML = `
        <div>
          <span class="brand-pill">${brandObj.badge}</span>
          <h2 style="font-family:var(--font-display);font-size:2.2rem;margin:0 0 0.4rem;">${brandObj.name}</h2>
          <p style="font-weight:600;color:var(--brand-gold);margin:0 0 0.6rem;">
            ${state.lang === "km" ? brandObj.taglineKm : brandObj.taglineEn}
          </p>
          <p style="color:var(--text-secondary);margin:0;">
            ${state.lang === "km" ? brandObj.descriptionKm : brandObj.descriptionEn}
          </p>
        </div>
        <div>
          <img src="${brandObj.image}" alt="${brandObj.name}" />
        </div>
      `;
    }

    if (heading) heading.textContent = `${brandObj.name} Collection (${products.length} SKUs)`;
    if (grid) grid.innerHTML = products.map(createOneThirdCardHtml).join("");
  }

  /* ============================================================
     6. PRICE LIST POSTER VIEW & PNG EXPORT
     ============================================================ */
  function renderPricePosterView() {
    const masterPanel = document.getElementById("masterPosterPanel");
    const singlePanel = document.getElementById("singlePosterPanel");

    document.querySelectorAll("#posterModeTabs .pill").forEach((pill) => {
      pill.classList.toggle("active", pill.getAttribute("data-poster-mode") === state.posterMode);
    });

    if (state.posterMode === "master") {
      masterPanel.classList.remove("hidden");
      singlePanel.classList.add("hidden");
      renderMasterPoster();
    } else {
      masterPanel.classList.add("hidden");
      singlePanel.classList.remove("hidden");
      renderSinglePoster();
    }
  }

  function renderMasterPoster() {
    const sheet = document.getElementById("masterPosterSheet");
    const tbody = document.getElementById("masterPosterTbody");
    const footerHotline = document.getElementById("posterFooterHotline");
    const hotlineVal = document.getElementById("posterHotlineInput")?.value || "012 888 999";

    if (sheet) sheet.className = `master-poster-sheet theme-${state.posterTheme}`;
    if (footerHotline) footerHotline.textContent = `ទំនាក់ទំនងកម្ម៉ង់ទិញ៖ ${hotlineVal}`;

    const list =
      state.posterBrand === "all"
        ? DATA.products
        : DATA.products.filter((p) => p.brand === state.posterBrand);

    if (tbody) {
      tbody.innerHTML = list
        .map((p) => {
          const benefit1 = getBenefits(p)[0] || "";
          return `
            <tr>
              <td>
                <div class="poster-sku-cell">
                  <img src="${p.image}" alt="${p.nameEn}" />
                  <div>
                    <strong>${p.sku}</strong><br />
                    <small>${p.brand}</small>
                  </div>
                </div>
              </td>
              <td>
                <strong>${p.nameKm}</strong><br />
                <small style="opacity:0.85">${p.nameEn} — ${benefit1}</small>
              </td>
              <td>${p.packSize}</td>
              <td class="poster-price-strong">${fmtUsd(p.priceRetail)}</td>
              <td><strong>${fmtUsd(p.priceMember)}</strong></td>
              <td><strong>${fmtUsd(p.priceVip)}</strong></td>
              <td class="no-print">
                <div class="part-actions">
                  <button class="btn btn-outline btn-sm" data-make-poster="${p.sku}">${ICONS.poster}<span>Poster</span></button>
                  <button class="btn btn-primary btn-sm" data-add-sku="${p.sku}">${ICONS.cartPlus}<span>POS</span></button>
                </div>
              </td>
            </tr>
          `;
        })
        .join("");
    }
  }

  function populateSinglePosterSelect() {
    const sel = document.getElementById("singlePosterSkuSelect");
    if (!sel) return;
    sel.innerHTML = DATA.products
      .map((p) => `<option value="${p.sku}">${p.sku} — ${p.nameEn} (${fmtUsd(p.priceRetail)})</option>`)
      .join("");
    if (getProductBySku(state.singlePosterSku)) sel.value = state.singlePosterSku;
    else if (DATA.products[0]) {
      state.singlePosterSku = DATA.products[0].sku;
      sel.value = state.singlePosterSku;
    }
  }

  function renderSinglePoster() {
    populateSinglePosterSelect();
    const product = getProductBySku(state.singlePosterSku) || DATA.products[0];
    const card = document.getElementById("singlePosterCard");
    if (!card || !product) return;

    const ribbon = document.getElementById("singlePosterBadgeInput")?.value || "SPECIAL OFFER";
    const contact = document.getElementById("singlePosterContactInput")?.value || "Tel: 012 888 999";

    card.className = `single-poster-card style-${state.singlePosterStyle}`;
    card.innerHTML = `
      <div class="sp-header">
        <span style="font-weight:700;letter-spacing:0.1em;font-size:0.78rem;">${product.brand.toUpperCase()} • ${product.sku}</span>
        <span class="sp-ribbon">${ribbon}</span>
      </div>
      <div class="sp-image-wrap">
        <img src="${product.image}" alt="${product.nameEn}" />
      </div>
      <h3 class="sp-title">${product.nameEn}</h3>
      <div class="sp-km">${product.nameKm} • ${product.packSize}</div>
      <ul class="sp-benefits">
        ${(product.benefitsKm || []).map((b) => `<li>✦ ${b}</li>`).join("")}
      </ul>
      <div class="sp-price-boxes">
        <div class="sp-price-tile">
          <small>លក់រាយ (Retail)</small>
          <strong>${fmtUsd(product.priceRetail)}</strong>
        </div>
        <div class="sp-price-tile">
          <small>សមាជិក (Member)</small>
          <strong>${fmtUsd(product.priceMember)}</strong>
        </div>
        <div class="sp-price-tile">
          <small>តម្លៃដុំ (VIP 5+)</small>
          <strong>${fmtUsd(product.priceVip)}</strong>
        </div>
      </div>
      <div class="sp-footer">
        <strong>PPDMCARE OFFICIAL STORE</strong> • ${contact}
      </div>
    `;
  }

  function downloadSinglePosterPng() {
    const product = getProductBySku(state.singlePosterSku) || DATA.products[0];
    if (!product) return;
    const ribbon = document.getElementById("singlePosterBadgeInput")?.value || "SPECIAL OFFER";
    const contact = document.getElementById("singlePosterContactInput")?.value || "Tel: 012 888 999";

    const canvas = document.createElement("canvas");
    canvas.width = 900;
    canvas.height = 1140;
    const ctx = canvas.getContext("2d");

    const bgMap = {
      yellow: ["#D99E00", "#A37200", "#FFFFFF", "#FFF2CC", "#061E16", "#E6AD1A"],
      obsidian: ["#0B2B20", "#051610", "#F7F5EE", "#DDA20E", "#D49A00", "#FFFFFF"],
      cream: ["#FFFFFF", "#FAF5E4", "#161D19", "#B37E00", "#061E16", "#E6AD1A"],
      rose: ["#3D1D26", "#200D13", "#FDF7F8", "#E6AD1A", "#D49A00", "#FFFFFF"]
    };
    const [c1, c2, txtColor, accentColor, ribBg, ribTxt] = bgMap[state.singlePosterStyle] || bgMap.yellow;

    const grad = ctx.createLinearGradient(0, 0, 900, 1140);
    grad.addColorStop(0, c1);
    grad.addColorStop(1, c2);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 900, 1140);

    const frameStroke = state.singlePosterStyle === "yellow" ? "#FFF2CC" : "#D49A00";
    ctx.strokeStyle = frameStroke;
    ctx.lineWidth = 6;
    ctx.strokeRect(24, 24, 852, 1092);

    ctx.fillStyle = accentColor;
    ctx.font = "bold 22px sans-serif";
    ctx.fillText(`${product.brand.toUpperCase()} • ${product.sku}`, 56, 78);

    ctx.fillStyle = ribBg;
    ctx.fillRect(540, 48, 304, 40);
    ctx.fillStyle = ribTxt;
    ctx.font = "bold 18px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(ribbon.slice(0, 26), 692, 74);
    ctx.textAlign = "left";

    const img = new Image();
    img.onload = () => {
      const boxX = 56, boxY = 115, boxW = 788, boxH = 490;
      const pad = 16;
      ctx.save();
      ctx.fillStyle = "rgba(255,255,255,0.96)";
      ctx.fillRect(boxX, boxY, boxW, boxH);
      const iw = img.naturalWidth || img.width || boxW;
      const ih = img.naturalHeight || img.height || boxH;
      const scale = Math.min((boxW - pad * 2) / iw, (boxH - pad * 2) / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      const dx = boxX + (boxW - dw) / 2;
      const dy = boxY + (boxH - dh) / 2;
      ctx.drawImage(img, dx, dy, dw, dh);
      ctx.strokeStyle = frameStroke;
      ctx.lineWidth = 3;
      ctx.strokeRect(boxX, boxY, boxW, boxH);
      ctx.restore();

      ctx.fillStyle = txtColor;
      ctx.font = "bold 36px Georgia, serif";
      ctx.fillText(product.nameEn, 56, 658);

      ctx.fillStyle = accentColor;
      ctx.font = "600 22px sans-serif";
      ctx.fillText(`${product.nameKm}  |  ${product.packSize}`, 56, 698);

      ctx.fillStyle = txtColor;
      ctx.font = "21px sans-serif";
      (product.benefitsKm || []).slice(0, 3).forEach((b, idx) => {
        ctx.fillText(`✦ ${b}`, 56, 754 + idx * 38);
      });

      const tiers = [
        ["RETAIL PRICE", fmtUsd(product.priceRetail)],
        ["MEMBER (-15%)", fmtUsd(product.priceMember)],
        ["VIP AGENT (5+)", fmtUsd(product.priceVip)]
      ];
      tiers.forEach(([lbl, val], idx) => {
        const bx = 56 + idx * 270;
        ctx.fillStyle = "rgba(255,255,255,0.12)";
        ctx.fillRect(bx, 890, 248, 108);
        ctx.strokeStyle = frameStroke;
        ctx.lineWidth = 2;
        ctx.strokeRect(bx, 890, 248, 108);

        ctx.fillStyle = txtColor;
        ctx.font = "bold 16px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(lbl, bx + 124, 926);

        ctx.fillStyle = accentColor;
        ctx.font = "bold 34px sans-serif";
        ctx.fillText(val, bx + 124, 974);
      });

      ctx.textAlign = "center";
      ctx.fillStyle = txtColor;
      ctx.font = "bold 21px sans-serif";
      ctx.fillText(`PPDMCARE OFFICIAL STORE  •  ${contact}`, 450, 1068);

      const link = document.createElement("a");
      link.download = `${product.sku}-poster.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
      showToast(`ទាញយក Poster ${product.sku} បានជោគជ័យ!`);
    };
    img.src = product.image;
  }

  function downloadMasterPosterPng() {
    const list =
      state.posterBrand === "all"
        ? DATA.products
        : DATA.products.filter((p) => p.brand === state.posterBrand);
    const hotlineVal = document.getElementById("posterHotlineInput")?.value || "012 888 999";

    const rowH = 66;
    const width = 1200;
    const height = 260 + list.length * rowH + 110;
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");

    const isDark = state.posterTheme === "obsidian-vip";
    ctx.fillStyle = isDark ? "#061E16" : "#FFFFFF";
    ctx.fillRect(0, 0, width, height);

    const textCol = isDark ? "#F7F5EE" : "#161D19";
    const goldCol = isDark ? "#DDA20E" : "#B37E00";

    ctx.strokeStyle = "#C48B00";
    ctx.lineWidth = 5;
    ctx.strokeRect(20, 20, width - 40, height - 40);

    ctx.fillStyle = goldCol;
    ctx.font = "bold 38px Georgia, serif";
    ctx.fillText("PPDMCARE OFFICIAL PRICE LIST POSTER (2026)", 54, 86);

    ctx.fillStyle = textCol;
    ctx.font = "20px sans-serif";
    ctx.fillText("PDMCARE Clinical Wellness × Samros Charnai Botanical Luxury", 54, 122);

    ctx.fillStyle = isDark ? "rgba(212,154,0,0.20)" : "rgba(196,139,0,0.12)";
    ctx.fillRect(50, 155, width - 100, 48);
    ctx.fillStyle = goldCol;
    ctx.font = "bold 18px sans-serif";
    ctx.fillText("SKU", 66, 186);
    ctx.fillText("PRODUCT NAME", 190, 186);
    ctx.fillText("PACK", 640, 186);
    ctx.fillText("RETAIL", 830, 186);
    ctx.fillText("MEMBER", 950, 186);
    ctx.fillText("VIP (5+)", 1065, 186);

    list.forEach((p, idx) => {
      const y = 240 + idx * rowH;
      ctx.fillStyle = idx % 2 === 0 ? "rgba(196,139,0,0.05)" : "transparent";
      ctx.fillRect(50, y - 36, width - 100, rowH - 6);

      ctx.fillStyle = goldCol;
      ctx.font = "bold 18px sans-serif";
      ctx.fillText(p.sku, 66, y);

      ctx.fillStyle = textCol;
      ctx.font = "bold 18px sans-serif";
      ctx.fillText(p.nameEn.slice(0, 38), 190, y - 8);
      ctx.font = "15px sans-serif";
      ctx.fillText(p.nameKm.slice(0, 42), 190, y + 14);

      ctx.fillText(p.packSize.slice(0, 18), 640, y);

      ctx.fillStyle = goldCol;
      ctx.font = "bold 20px sans-serif";
      ctx.fillText(fmtUsd(p.priceRetail), 830, y);
      ctx.fillStyle = textCol;
      ctx.fillText(fmtUsd(p.priceMember), 950, y);
      ctx.fillText(fmtUsd(p.priceVip), 1065, y);
    });

    ctx.fillStyle = goldCol;
    ctx.font = "bold 20px sans-serif";
    ctx.fillText(`ORDER HOTLINE: ${hotlineVal}`, 54, height - 56);

    const link = document.createElement("a");
    link.download = `ppdmcare-price-poster-${state.posterBrand}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
    showToast("ទាញយក Master Price Poster PNG បានជោគជ័យ!");
  }

  /* ============================================================
     7. SALES POS
     ============================================================ */
  function addToCart(sku) {
    const product = getProductBySku(sku);
    if (!product) return;

    const existing = state.cart.find((item) => item.sku === sku);
    if (existing) {
      if (existing.qty >= product.stock) {
        showToast(`ស្តុក ${sku} មានត្រឹម ${product.stock} ប៉ុណ្ណោះ!`);
        return;
      }
      existing.qty += 1;
    } else {
      state.cart.push({ sku, qty: 1 });
    }
    saveJson(STORAGE_CART, state.cart);
    updateCartBadges();
    if (state.view === "sales-pos") renderPosCart();
    showToast(`បានបន្ថែម ${product.sku} ចូលផ្ទាំងលក់!`);
  }

  function updateCartQty(sku, delta) {
    const item = state.cart.find((c) => c.sku === sku);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) state.cart = state.cart.filter((c) => c.sku !== sku);
    saveJson(STORAGE_CART, state.cart);
    updateCartBadges();
    renderPosCart();
  }

  function updateCartBadges() {
    const totalCount = state.cart.reduce((sum, i) => sum + i.qty, 0);
    const badge = document.getElementById("taskbarCartCount");
    const mobileBadge = document.getElementById("mobileCartCount");
    if (badge) badge.textContent = totalCount;
    if (mobileBadge) mobileBadge.textContent = totalCount;
  }

  function renderPosView() {
    updatePosStats();
    renderPosSkuGrid();
    renderPosCart();
    renderSalesHistory();
  }

  function updatePosStats() {
    const ordersCount = document.getElementById("posTotalOrdersCount");
    const revenueEl = document.getElementById("posTotalRevenue");
    const totalRev = state.orders.reduce((sum, o) => sum + Number(o.grandTotal || 0), 0);
    if (ordersCount) ordersCount.textContent = state.orders.length;
    if (revenueEl) revenueEl.textContent = fmtUsd(totalRev);
  }

  function renderPosSkuGrid() {
    const grid = document.getElementById("posSkuGrid");
    if (!grid) return;
    const query = (document.getElementById("posSearchInput")?.value || "").trim().toLowerCase();

    const list = DATA.products.filter((p) => {
      const matchBrand = state.posBrandFilter === "all" || p.brand === state.posBrandFilter;
      const hay = `${p.sku} ${p.nameEn} ${p.nameKm}`.toLowerCase();
      return matchBrand && (!query || hay.includes(query));
    });

    document.querySelectorAll("#posBrandFilter .pill").forEach((pill) => {
      pill.classList.toggle("active", pill.getAttribute("data-pos-brand") === state.posBrandFilter);
    });

    grid.innerHTML = list
      .map((p) => {
        const unitPrice = getPriceByTier(p, state.posTier);
        return `
          <div class="pos-sku-tile">
            <img src="${p.image}" alt="${p.nameEn}" />
            <small style="color:var(--brand-gold);font-weight:700">${p.sku} • Stock: ${p.stock}</small>
            <h5>${state.lang === "km" ? p.nameKm : p.nameEn}</h5>
            <div class="pos-tile-foot">
              <strong>${fmtUsd(unitPrice)}</strong>
              <button class="btn btn-primary btn-sm" data-add-sku="${p.sku}">${ICONS.cartPlus}<span>Add</span></button>
            </div>
          </div>
        `;
      })
      .join("");
  }

  function renderPosCart() {
    const wrap = document.getElementById("posCartItems");
    if (!wrap) return;

    document.querySelectorAll("#posTierSelector .pill").forEach((pill) => {
      pill.classList.toggle("active", pill.getAttribute("data-tier") === state.posTier);
    });

    if (state.cart.length === 0) {
      wrap.innerHTML = `<div class="cart-empty">កន្ត្រកលក់ទំនេរ — សូមចុច + Add លើផលិតផលខាងឆ្វេង</div>`;
    } else {
      wrap.innerHTML = state.cart
        .map((item) => {
          const p = getProductBySku(item.sku);
          if (!p) return "";
          const price = getPriceByTier(p, state.posTier);
          return `
            <div class="cart-row">
              <div class="cart-row-info">
                <strong>${p.sku} • ${state.lang === "km" ? p.nameKm : p.nameEn}</strong>
                <small>${fmtUsd(price)} × ${item.qty} = <b>${fmtUsd(price * item.qty)}</b></small>
              </div>
              <div class="qty-controls">
                <button class="qty-btn" data-qty-sku="${p.sku}" data-delta="-1">−</button>
                <span>${item.qty}</span>
                <button class="qty-btn" data-qty-sku="${p.sku}" data-delta="1">+</button>
              </div>
            </div>
          `;
        })
        .join("");
    }

    recalcPosTotals();
  }

  function recalcPosTotals() {
    const subtotal = state.cart.reduce((sum, item) => {
      const p = getProductBySku(item.sku);
      return sum + (p ? getPriceByTier(p, state.posTier) * item.qty : 0);
    }, 0);

    const discPct = Math.max(0, Math.min(80, Number(document.getElementById("posDiscountInput")?.value || 0)));
    const deliveryFee = state.cart.length > 0 ? Math.max(0, Number(document.getElementById("posDeliveryInput")?.value || 0)) : 0;
    const discAmt = subtotal * (discPct / 100);
    const grandTotal = Math.max(0, subtotal - discAmt + deliveryFee);

    document.getElementById("posSubtotal").textContent = fmtUsd(subtotal);
    document.getElementById("posDiscountAmt").textContent = "-" + fmtUsd(discAmt);
    document.getElementById("posDeliveryAmt").textContent = fmtUsd(deliveryFee);
    document.getElementById("posGrandTotal").textContent = fmtUsd(grandTotal);
    document.getElementById("posGrandTotalKhr").textContent = fmtKhr(grandTotal);

    return { subtotal, discPct, discAmt, deliveryFee, grandTotal };
  }

  function completeSale() {
    if (state.cart.length === 0) {
      showToast("សូមជ្រើសរើសផលិតផលយ៉ាងហោចណាស់ ១ មុខ!");
      return;
    }

    const totals = recalcPosTotals();
    const custName = (document.getElementById("custName")?.value || "").trim() || "Walk-in Customer";
    const custPhone = (document.getElementById("custPhone")?.value || "").trim() || "N/A";
    const custAddress = (document.getElementById("custAddress")?.value || "").trim() || "Phnom Penh";
    const payment = document.getElementById("posPaymentMethod")?.value || "ABA KHQR";

    const items = state.cart.map((c) => {
      const p = getProductBySku(c.sku);
      const unitPrice = getPriceByTier(p, state.posTier);
      p.stock = Math.max(0, p.stock - c.qty);
      return { sku: p.sku, nameEn: p.nameEn, nameKm: p.nameKm, qty: c.qty, unitPrice, lineTotal: unitPrice * c.qty };
    });

    persistProducts();

    const invoice = {
      id: "INV-" + String(Date.now()).slice(-6),
      date: new Date().toLocaleString(),
      custName,
      custPhone,
      custAddress,
      tier: state.posTier.toUpperCase(),
      payment,
      items,
      ...totals
    };

    state.orders.unshift(invoice);
    saveJson(STORAGE_ORDERS, state.orders);
    state.cart = [];
    saveJson(STORAGE_CART, state.cart);
    updateCartBadges();
    renderPosView();
    openReceiptModal(invoice);
    showToast(`ចេញវិក្កយបត្រ ${invoice.id} បានជោគជ័យ!`);
  }

  function openReceiptModal(invoice) {
    const modal = document.getElementById("receiptModal");
    const content = document.getElementById("receiptContent");
    if (!modal || !content) return;

    content.innerHTML = `
      <div class="receipt-box">
        <div class="receipt-head">
          <img src="assets/images/pdmcare-logo.png" alt="PDMCARE Logo" class="receipt-logo-img" />
          <h3>PPDMCARE OFFICIAL</h3>
          <small>PDMCARE × Samros Charnai • Sales Receipt</small><br />
          <small><strong>${invoice.id}</strong> • ${invoice.date}</small>
        </div>
        <p style="margin:0.35rem 0;">
          <strong>Customer:</strong> ${invoice.custName} (${invoice.custPhone})<br />
          <strong>Address:</strong> ${invoice.custAddress}<br />
          <strong>Tier / Payment:</strong> ${invoice.tier} • ${invoice.payment}
        </p>
        <table class="receipt-table">
          <thead><tr><th>Item</th><th>Qty</th><th>Total</th></tr></thead>
          <tbody>
            ${invoice.items.map((i) => `<tr><td>${i.sku} - ${i.nameEn}</td><td>${i.qty}</td><td>${fmtUsd(i.lineTotal)}</td></tr>`).join("")}
          </tbody>
        </table>
        <div class="total-line"><span>Subtotal</span><strong>${fmtUsd(invoice.subtotal)}</strong></div>
        <div class="total-line"><span>Discount (${invoice.discPct}%)</span><strong>-${fmtUsd(invoice.discAmt)}</strong></div>
        <div class="total-line"><span>Delivery</span><strong>${fmtUsd(invoice.deliveryFee)}</strong></div>
        <div class="total-line grand">
          <span>TOTAL PAID</span>
          <div class="grand-values"><strong>${fmtUsd(invoice.grandTotal)}</strong><small>${fmtKhr(invoice.grandTotal)}</small></div>
        </div>
        <p style="text-align:center;margin-top:0.8rem;color:var(--text-muted);font-size:0.78rem;">សូមអរគុណសម្រាប់ការគាំទ្រ PPDMCARE Digital Catalog!</p>
      </div>
    `;
    modal.classList.remove("hidden");
  }

  function renderSalesHistory() {
    const tbody = document.getElementById("salesHistoryTbody");
    if (!tbody) return;
    if (state.orders.length === 0) {
      tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;color:var(--text-muted);">មិនទាន់មានប្រវត្តិលក់នៅឡើយទេ</td></tr>`;
      return;
    }

    tbody.innerHTML = state.orders
      .map(
        (o) => `
      <tr>
        <td><strong>${o.id}</strong></td>
        <td>${o.date}</td>
        <td>${o.custName}<br /><small style="color:var(--text-muted)">${o.custPhone}</small></td>
        <td>${o.tier} • ${o.payment}</td>
        <td>${o.items.reduce((s, i) => s + i.qty, 0)} pcs</td>
        <td><strong>${fmtUsd(o.grandTotal)}</strong></td>
        <td><button class="btn btn-outline btn-sm" data-view-receipt="${o.id}">${ICONS.receipt}<span>Receipt</span></button></td>
      </tr>`
      )
      .join("");
  }

  function exportSalesCsv() {
    if (state.orders.length === 0) {
      showToast("មិនមានទិន្នន័យសម្រាប់ Export ទេ!");
      return;
    }
    const header = ["InvoiceID", "Date", "Customer", "Phone", "Tier", "Payment", "Subtotal", "Discount", "Delivery", "GrandTotalUSD"];
    const rows = state.orders.map((o) => [
      o.id, `"${o.date}"`, `"${o.custName}"`, `"${o.custPhone}"`, o.tier, `"${o.payment}"`,
      o.subtotal.toFixed(2), o.discAmt.toFixed(2), o.deliveryFee.toFixed(2), o.grandTotal.toFixed(2)
    ]);
    const csv = [header.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "ppdmcare-sales-history.csv";
    a.click();
    URL.revokeObjectURL(url);
    showToast("បានទាញយក Sales History CSV!");
  }

  /* ============================================================
     8. ADMIN MANAGEMENT PANEL
     ============================================================ */
  function renderAdminView() {
    if (!state.isAdmin) {
      navigateTo("login");
      return;
    }
    populateCategoryDropdowns();

    // KPI Cards
    const statsGrid = document.getElementById("adminStatsGrid");
    if (statsGrid) {
      const totalStock = DATA.products.reduce((s, p) => s + Number(p.stock || 0), 0);
      const totalBenefits = DATA.products.reduce((s, p) => s + (p.benefitsKm || []).length, 0);
      const hasVideo = state.homeVideo?.url ? "Active" : "Empty";
      statsGrid.innerHTML = `
        <div class="admin-stat-card"><div><small>Total SKUs</small><strong>${DATA.products.length}</strong></div><div class="admin-stat-icon">${ICONS.box}</div></div>
        <div class="admin-stat-card"><div><small>Total Stock Units</small><strong>${totalStock}</strong></div><div class="admin-stat-icon">${ICONS.layers}</div></div>
        <div class="admin-stat-card"><div><small>Product Benefits</small><strong>${totalBenefits}</strong></div><div class="admin-stat-icon">${ICONS.dollar}</div></div>
        <div class="admin-stat-card"><div><small>Home Catalog Video</small><strong>${hasVideo}</strong></div><div class="admin-stat-icon">${ICONS.video}</div></div>
      `;
    }

    // Active tab highlight
    document.querySelectorAll("#adminTabs .pill").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-admin-tab") === state.adminTab);
    });

    ["Products", "Editor", "Prices", "Video"].forEach((name) => {
      const el = document.getElementById("adminTab" + name);
      if (el) el.classList.toggle("hidden", name.toLowerCase() !== state.adminTab);
    });

    if (state.adminTab === "products") renderAdminProductsTable();
    if (state.adminTab === "prices") renderAdminPricesTable();
    if (state.adminTab === "video") renderAdminVideoTab();
  }

  function renderAdminProductsTable() {
    const tbody = document.getElementById("adminProductsTbody");
    if (!tbody) return;
    tbody.innerHTML = DATA.products
      .map(
        (p) => `
      <tr>
        <td><img class="table-thumb" src="${p.image}" alt="${p.nameEn}" /></td>
        <td><strong>${p.sku}</strong></td>
        <td>
          <strong>${p.nameKm}</strong><br />
          <small style="color:var(--text-muted)">${p.nameEn}</small>
        </td>
        <td>${p.brand}<br /><small style="color:var(--text-muted)">${p.category}</small></td>
        <td>
          <strong style="color:var(--brand-gold)">${fmtUsd(p.priceRetail)}</strong> /
          ${fmtUsd(p.priceMember)} /
          ${fmtUsd(p.priceVip)}
        </td>
        <td>${p.stock}</td>
        <td>
          <div class="part-actions">
            <button class="btn btn-outline btn-sm" data-admin-edit="${p.sku}">${ICONS.edit}<span>កែប្រែ</span></button>
            <button class="btn btn-danger btn-sm" data-admin-delete="${p.sku}">${ICONS.trash}<span>លុប</span></button>
          </div>
        </td>
      </tr>`
      )
      .join("");
  }

  function addBenefitRow(kmVal = "", enVal = "") {
    const wrap = document.getElementById("adminBenefitsList");
    if (!wrap) return;
    const row = document.createElement("div");
    row.className = "benefit-edit-row";
    row.innerHTML = `
      <input type="text" class="text-input benefit-km" placeholder="អត្ថប្រយោជន៍ (ខ្មែរ)" value="${kmVal.replace(/"/g, '&quot;')}" />
      <input type="text" class="text-input benefit-en" placeholder="Benefit (English)" value="${enVal.replace(/"/g, '&quot;')}" />
      <button type="button" class="btn btn-danger btn-sm remove-benefit-btn" title="Remove row">${ICONS.trash}</button>
    `;
    row.querySelector(".remove-benefit-btn").addEventListener("click", () => row.remove());
    wrap.appendChild(row);
  }

  function resetAdminEditorForm() {
    document.getElementById("adminEditorHeading").textContent = "បញ្ចូលផលិតផលថ្មី (Add New Product)";
    document.getElementById("adminEditOriginalSku").value = "";
    document.getElementById("adminSku").value = "";
    document.getElementById("adminBrand").value = "PDMCARE";
    document.getElementById("adminCategory").value = DATA.categories[0].id;
    document.getElementById("adminNameKm").value = "";
    document.getElementById("adminNameEn").value = "";
    document.getElementById("adminPackSize").value = "";
    document.getElementById("adminBadge").value = "NEW";
    document.getElementById("adminStock").value = "25";
    document.getElementById("adminPriceRetail").value = "";
    document.getElementById("adminPriceMember").value = "";
    document.getElementById("adminPriceVip").value = "";
    document.getElementById("adminIngredients").value = "";
    document.getElementById("adminUsageKm").value = "";
    document.getElementById("adminImgUrl").value = "";
    document.getElementById("adminFeatured").checked = false;
    state.pendingImageDataUrl = "";
    document.getElementById("adminImgPreview").src = "assets/images/pdmcare-collagen-elixir.svg";

    const list = document.getElementById("adminBenefitsList");
    if (list) list.innerHTML = "";
    addBenefitRow("", "");
    addBenefitRow("", "");
    addBenefitRow("", "");
  }

  function loadProductIntoEditor(sku) {
    const p = getProductBySku(sku);
    if (!p) return;
    populateCategoryDropdowns();
    state.adminTab = "editor";
    renderAdminView();

    document.getElementById("adminEditorHeading").textContent = `កែប្រែផលិតផល៖ ${p.sku}`;
    document.getElementById("adminEditOriginalSku").value = p.sku;
    document.getElementById("adminSku").value = p.sku;
    document.getElementById("adminBrand").value = p.brand;
    document.getElementById("adminCategory").value = p.category;
    document.getElementById("adminNameKm").value = p.nameKm || "";
    document.getElementById("adminNameEn").value = p.nameEn || "";
    document.getElementById("adminPackSize").value = p.packSize || "";
    document.getElementById("adminBadge").value = p.badge || "";
    document.getElementById("adminStock").value = p.stock ?? 0;
    document.getElementById("adminPriceRetail").value = p.priceRetail;
    document.getElementById("adminPriceMember").value = p.priceMember;
    document.getElementById("adminPriceVip").value = p.priceVip;
    document.getElementById("adminIngredients").value = p.ingredients || "";
    document.getElementById("adminUsageKm").value = p.usageKm || "";
    document.getElementById("adminImgUrl").value = p.image.startsWith("data:") ? "" : p.image;
    document.getElementById("adminImgPreview").src = p.image;
    document.getElementById("adminFeatured").checked = Boolean(p.featured);
    state.pendingImageDataUrl = p.image.startsWith("data:") ? p.image : "";

    const list = document.getElementById("adminBenefitsList");
    if (list) list.innerHTML = "";
    const kmArr = p.benefitsKm || [];
    const enArr = p.benefitsEn || [];
    const count = Math.max(kmArr.length, enArr.length, 1);
    for (let i = 0; i < count; i++) {
      addBenefitRow(kmArr[i] || "", enArr[i] || "");
    }
  }

  function saveAdminProduct(e) {
    e.preventDefault();
    const origSku = document.getElementById("adminEditOriginalSku").value.trim();
    const sku = document.getElementById("adminSku").value.trim().toUpperCase();
    if (!sku) return;

    const kmRows = Array.from(document.querySelectorAll("#adminBenefitsList .benefit-km")).map((el) => el.value.trim());
    const enRows = Array.from(document.querySelectorAll("#adminBenefitsList .benefit-en")).map((el) => el.value.trim());
    const benefitsKm = kmRows.filter(Boolean);
    const benefitsEn = enRows.filter(Boolean);

    const urlInput = document.getElementById("adminImgUrl").value.trim();
    const finalImg = urlInput || state.pendingImageDataUrl || document.getElementById("adminImgPreview").src || "assets/images/pdmcare-collagen-elixir.svg";

    const newProduct = {
      sku,
      brand: document.getElementById("adminBrand").value,
      category: document.getElementById("adminCategory").value,
      nameKm: document.getElementById("adminNameKm").value.trim(),
      nameEn: document.getElementById("adminNameEn").value.trim(),
      packSize: document.getElementById("adminPackSize").value.trim() || "1 Unit",
      badge: document.getElementById("adminBadge").value.trim() || "NEW",
      stock: Math.max(0, Number(document.getElementById("adminStock").value || 0)),
      priceRetail: Number(document.getElementById("adminPriceRetail").value || 0),
      priceMember: Number(document.getElementById("adminPriceMember").value || 0),
      priceVip: Number(document.getElementById("adminPriceVip").value || 0),
      ingredients: document.getElementById("adminIngredients").value.trim(),
      usageKm: document.getElementById("adminUsageKm").value.trim(),
      featured: document.getElementById("adminFeatured").checked,
      image: finalImg,
      benefitsKm: benefitsKm.length ? benefitsKm : ["គុណភាពខ្ពស់ និងសុវត្ថិភាពសម្រាប់ស្បែក"],
      benefitsEn: benefitsEn.length ? benefitsEn : (benefitsKm.length ? benefitsKm : ["Premium quality & skin-safe formula"])
    };

    const existingIdx = DATA.products.findIndex((p) => p.sku === (origSku || sku));
    if (existingIdx >= 0) {
      DATA.products[existingIdx] = newProduct;
      showToast(`បានកែប្រែផលិតផល ${sku} រួចរាល់!`);
    } else {
      DATA.products.unshift(newProduct);
      showToast(`បានបន្ថែមផលិតផលថ្មី ${sku} រួចរាល់!`);
    }

    persistProducts();
    state.adminTab = "products";
    renderAdminView();
  }

  function renderAdminPricesTable() {
    const tbody = document.getElementById("adminPricesTbody");
    if (!tbody) return;
    tbody.innerHTML = DATA.products
      .map(
        (p) => `
      <tr data-price-row="${p.sku}">
        <td><strong>${p.sku}</strong></td>
        <td>
          <strong>${p.nameKm}</strong><br />
          <small style="color:var(--text-muted)">${p.nameEn}</small>
        </td>
        <td><input type="number" step="0.01" min="0" class="text-input inline-price-input pr-retail" value="${p.priceRetail}" /></td>
        <td><input type="number" step="0.01" min="0" class="text-input inline-price-input pr-member" value="${p.priceMember}" /></td>
        <td><input type="number" step="0.01" min="0" class="text-input inline-price-input pr-vip" value="${p.priceVip}" /></td>
        <td><input type="number" min="0" class="text-input inline-price-input pr-stock" value="${p.stock}" /></td>
      </tr>`
      )
      .join("");
  }

  function saveAllAdminPrices() {
    document.querySelectorAll("#adminPricesTbody tr[data-price-row]").forEach((row) => {
      const sku = row.getAttribute("data-price-row");
      const p = getProductBySku(sku);
      if (!p) return;
      p.priceRetail = Number(row.querySelector(".pr-retail").value || p.priceRetail);
      p.priceMember = Number(row.querySelector(".pr-member").value || p.priceMember);
      p.priceVip = Number(row.querySelector(".pr-vip").value || p.priceVip);
      p.stock = Math.max(0, Number(row.querySelector(".pr-stock").value || 0));
    });
    persistProducts();
    renderAdminView();
    showToast("បានរក្សាទុកតារាងតម្លៃទាំងអស់រួចរាល់!");
  }

  function renderAdminVideoTab() {
    const titleInp = document.getElementById("adminVideoTitle");
    const subInp = document.getElementById("adminVideoSubtitle");
    const urlInp = document.getElementById("adminVideoUrl");
    const prev = document.getElementById("adminVideoPreview");

    if (titleInp) titleInp.value = state.homeVideo?.title || "";
    if (subInp) subInp.value = state.homeVideo?.subtitle || "";
    if (urlInp) urlInp.value = (state.homeVideo?.url || "").startsWith("data:") ? "" : (state.homeVideo?.url || "");
    if (prev) prev.innerHTML = buildVideoEmbedHtml(state.homeVideo, false);
  }

  /* ============================================================
     PRODUCT DETAIL MODAL & QUICK SEARCH MODAL
     ============================================================ */
  function openProductDetail(sku) {
    const p = getProductBySku(sku);
    const modal = document.getElementById("productDetailModal");
    const content = document.getElementById("productDetailContent");
    if (!p || !modal || !content) return;

    const kmList = p.benefitsKm || [];
    const enList = p.benefitsEn || [];

    content.innerHTML = `
      <div class="detail-image-box">
        <img src="${p.image}" alt="${p.nameEn}" />
      </div>
      <div>
        <div class="detail-meta-pills">
          <span class="sku-badge">${p.sku}</span>
          <span class="pill active">${p.brand}</span>
          <span class="pill">${p.badge}</span>
          <span class="pill">Stock: ${p.stock}</span>
        </div>
        <h2 id="detailModalTitle" style="font-family:var(--font-display);margin:0 0 0.2rem;font-size:1.7rem;">${p.nameEn}</h2>
        <p style="margin:0 0 0.4rem;color:var(--brand-gold);font-weight:600;">${p.nameKm} • ${p.packSize}</p>

        <div class="detail-price-strip">
          <div class="detail-price-box"><small>Retail Price</small><strong>${fmtUsd(p.priceRetail)}</strong></div>
          <div class="detail-price-box"><small>Member (-15%)</small><strong>${fmtUsd(p.priceMember)}</strong></div>
          <div class="detail-price-box"><small>VIP Agent (5+)</small><strong>${fmtUsd(p.priceVip)}</strong></div>
        </div>

        <div class="detail-section">
          <h4>✦ អត្ថប្រយោជន៍ផលិតផល (Benefits)</h4>
          <ul>
            ${kmList.map((b, i) => `<li>${b} ${enList[i] ? `<small style="color:var(--text-muted)">(${enList[i]})</small>` : ""}</li>`).join("")}
          </ul>
        </div>

        <div class="detail-section">
          <h4>🧪 សារធាតុផ្សំសំខាន់ៗ (Key Ingredients)</h4>
          <p style="margin:0;font-size:0.85rem;color:var(--text-secondary);">${p.ingredients || "N/A"}</p>
        </div>

        <div class="detail-section">
          <h4>📖 របៀបប្រើប្រាស់ (Usage)</h4>
          <p style="margin:0;font-size:0.85rem;color:var(--text-secondary);">${p.usageKm || "N/A"}</p>
        </div>

        <div class="detail-actions">
          <button class="btn btn-primary" data-add-sku="${p.sku}">${ICONS.cartPlus}<span>បន្ថែមចូលផ្ទាំងលក់ (POS)</span></button>
          <button class="btn btn-gold" data-make-poster="${p.sku}">${ICONS.poster}<span>បង្កើត Poster</span></button>
          ${state.isAdmin ? `<button class="btn btn-outline" data-admin-edit-modal="${p.sku}">${ICONS.edit}<span>កែក្នុង Admin</span></button>` : ""}
        </div>
      </div>
    `;
    modal.classList.remove("hidden");
  }

  function renderGlobalSearch(query) {
    const res = document.getElementById("globalSearchResults");
    if (!res) return;
    const q = (query || "").trim().toLowerCase();
    const list = DATA.products.filter((p) => {
      if (!q) return true;
      return `${p.sku} ${p.nameEn} ${p.nameKm} ${p.brand} ${(p.benefitsKm || []).join(" ")}`.toLowerCase().includes(q);
    });
    res.innerHTML = list
      .slice(0, 8)
      .map(
        (p) => `
      <div class="search-result-row" data-detail-sku="${p.sku}">
        <div class="search-result-left">
          <img src="${p.image}" alt="${p.nameEn}" />
          <div>
            <strong>${p.sku} — ${p.nameEn}</strong><br />
            <small style="color:var(--text-muted)">${p.nameKm} • ${p.brand}</small>
          </div>
        </div>
        <strong style="color:var(--brand-gold)">${fmtUsd(p.priceRetail)}</strong>
      </div>`
      )
      .join("");
  }

  function renderAllActiveViews() {
    buildTaskbarDropdown();
    renderHome();
    if (state.view === "catalog-book") renderCatalogBook();
    if (state.view === "all-sku") renderAllSku();
    if (state.view === "category") renderCategoryView();
    if (state.view === "pdmcare" || state.view === "samros-charnai") renderBrandView();
    if (state.view === "price-poster") renderPricePosterView();
    if (state.view === "sales-pos") renderPosView();
    if (state.view === "admin") renderAdminView();
  }

  /* ============================================================
     EVENT BINDINGS
     ============================================================ */
  function bindEvents() {
    document.addEventListener("click", (e) => {
      const navTarget = e.target.closest("[data-nav]");
      if (navTarget) {
        navigateTo(navTarget.getAttribute("data-nav"));
        return;
      }

      const detailBtn = e.target.closest("[data-detail-sku]");
      if (detailBtn) {
        document.getElementById("quickSearchModal")?.classList.add("hidden");
        openProductDetail(detailBtn.getAttribute("data-detail-sku"));
        return;
      }

      const addBtn = e.target.closest("[data-add-sku]");
      if (addBtn) {
        addToCart(addBtn.getAttribute("data-add-sku"));
        return;
      }

      const makePosterBtn = e.target.closest("[data-make-poster]");
      if (makePosterBtn) {
        document.getElementById("productDetailModal")?.classList.add("hidden");
        navigateTo("price-poster", { singlePosterSku: makePosterBtn.getAttribute("data-make-poster") });
        return;
      }

      const adminEditModal = e.target.closest("[data-admin-edit-modal]");
      if (adminEditModal) {
        document.getElementById("productDetailModal")?.classList.add("hidden");
        navigateTo("admin", { adminTab: "editor" });
        loadProductIntoEditor(adminEditModal.getAttribute("data-admin-edit-modal"));
        return;
      }

      const adminEdit = e.target.closest("[data-admin-edit]");
      if (adminEdit) {
        loadProductIntoEditor(adminEdit.getAttribute("data-admin-edit"));
        return;
      }

      const adminDelete = e.target.closest("[data-admin-delete]");
      if (adminDelete) {
        const sku = adminDelete.getAttribute("data-admin-delete");
        if (confirm(`តើអ្នកពិតជាចង់លុបផលិតផល ${sku} មែនទេ?`)) {
          DATA.products = DATA.products.filter((p) => p.sku !== sku);
          persistProducts();
          renderAdminView();
          showToast(`បានលុបផលិតផល ${sku}!`);
        }
        return;
      }

      const qtyBtn = e.target.closest("[data-qty-sku]");
      if (qtyBtn) {
        updateCartQty(qtyBtn.getAttribute("data-qty-sku"), Number(qtyBtn.getAttribute("data-delta")));
        return;
      }

      const receiptBtn = e.target.closest("[data-view-receipt]");
      if (receiptBtn) {
        const order = state.orders.find((o) => o.id === receiptBtn.getAttribute("data-view-receipt"));
        if (order) openReceiptModal(order);
      }
    });

    document.getElementById("mobileMenuBtn")?.addEventListener("click", () => {
      document.getElementById("taskbarNav")?.classList.toggle("open");
    });

    document.getElementById("themeToggleBtn")?.addEventListener("click", () => {
      state.theme = state.theme === "light" ? "dark" : "light";
      applyTheme();
    });

    document.getElementById("langToggleBtn")?.addEventListener("click", () => {
      state.lang = state.lang === "km" ? "en" : "km";
      applyLanguage();
    });

    // Admin Login Form
    document.getElementById("adminLoginForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const user = document.getElementById("loginUsername").value.trim();
      const pass = document.getElementById("loginPassword").value;
      const errBox = document.getElementById("loginErrorBox");

      if (user === ADMIN_USER && pass === ADMIN_PASS) {
        state.isAdmin = true;
        sessionStorage.setItem(SESSION_ADMIN, "true");
        errBox.classList.add("hidden");
        updateAdminNavLabel();
        showToast("ចូលប្រព័ន្ធ Admin បានជោគជ័យ!");
        navigateTo("admin", { adminTab: "products" });
      } else {
        errBox.textContent = "Username ឬ Password មិនត្រឹមត្រូវទេ! (admin / ppdmcare2026)";
        errBox.classList.remove("hidden");
      }
    });

    document.getElementById("adminLogoutBtn")?.addEventListener("click", () => {
      state.isAdmin = false;
      sessionStorage.removeItem(SESSION_ADMIN);
      updateAdminNavLabel();
      showToast("បានចាកចេញពី Admin រួចរាល់");
      navigateTo("home");
    });

    document.getElementById("adminResetDataBtn")?.addEventListener("click", () => {
      if (confirm("តើអ្នកចង់ Reset ទិន្នន័យផលិតផល និងតម្លៃទៅលំនាំដើមវិញមែនទេ?")) {
        localStorage.removeItem(STORAGE_PRODUCTS);
        localStorage.removeItem(STORAGE_VIDEO);
        DATA.products = JSON.parse(JSON.stringify(defaultProductsSnapshot));
        state.homeVideo = { ...defaultVideo };
        persistProducts();
        renderAllActiveViews();
        showToast("បាន Reset ទិន្នន័យទៅលំនាំដើមវិញ!");
      }
    });

    document.querySelectorAll("#adminTabs .pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.adminTab = btn.getAttribute("data-admin-tab");
        if (state.adminTab === "editor" && !document.getElementById("adminEditOriginalSku").value) {
          resetAdminEditorForm();
        }
        renderAdminView();
      });
    });

    document.getElementById("adminNewProductBtn")?.addEventListener("click", () => {
      resetAdminEditorForm();
      state.adminTab = "editor";
      renderAdminView();
    });

    document.getElementById("adminClearEditorBtn")?.addEventListener("click", resetAdminEditorForm);
    document.getElementById("adminAddBenefitRowBtn")?.addEventListener("click", () => addBenefitRow("", ""));
    document.getElementById("adminProductForm")?.addEventListener("submit", saveAdminProduct);
    document.getElementById("adminSaveAllPricesBtn")?.addEventListener("click", saveAllAdminPrices);

    // Admin Product Image Upload — Auto-Scale proportionally to fit 4:3 website box (800×600)
    document.getElementById("triggerAdminImgUploadBtn")?.addEventListener("click", () => {
      document.getElementById("adminImageFile")?.click();
    });
    document.getElementById("adminImageFile")?.addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const rawDataUrl = reader.result;
        const img = new Image();
        img.onload = () => {
          const targetW = 800;
          const targetH = 600;
          const pad = 24;
          const canvas = document.createElement("canvas");
          canvas.width = targetW;
          canvas.height = targetH;
          const ctx = canvas.getContext("2d");

          // Clean white studio background so PNG/JPG fits seamlessly
          ctx.fillStyle = "#FFFFFF";
          ctx.fillRect(0, 0, targetW, targetH);

          // Scale proportionally (contain) — never crop or stretch
          const iw = img.naturalWidth || img.width;
          const ih = img.naturalHeight || img.height;
          const scale = Math.min((targetW - pad * 2) / iw, (targetH - pad * 2) / ih);
          const drawW = Math.round(iw * scale);
          const drawH = Math.round(ih * scale);
          const offsetX = Math.round((targetW - drawW) / 2);
          const offsetY = Math.round((targetH - drawH) / 2);

          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = "high";
          ctx.drawImage(img, offsetX, offsetY, drawW, drawH);

          let scaledDataUrl = "";
          try {
            scaledDataUrl = canvas.toDataURL("image/webp", 0.90);
            if (!scaledDataUrl.startsWith("data:image/webp")) {
              scaledDataUrl = canvas.toDataURL("image/jpeg", 0.88);
            }
          } catch {
            scaledDataUrl = rawDataUrl;
          }

          state.pendingImageDataUrl = scaledDataUrl;
          document.getElementById("adminImgPreview").src = scaledDataUrl;
          document.getElementById("adminImgUrl").value = "";
          showToast("បាន Auto-Scale រូបភាព Fit ជាមួយប្រអប់រួចរាល់ — សូមចុច Save Product");
        };
        img.onerror = () => {
          state.pendingImageDataUrl = rawDataUrl;
          document.getElementById("adminImgPreview").src = rawDataUrl;
          document.getElementById("adminImgUrl").value = "";
          showToast("បានផ្ទុករូបភាពរួចរាល់ — សូមចុច Save Product");
        };
        img.src = rawDataUrl;
      };
      reader.readAsDataURL(file);
    });
    document.getElementById("adminImgUrl")?.addEventListener("input", (e) => {
      const val = e.target.value.trim();
      if (val) document.getElementById("adminImgPreview").src = val;
    });

    // Admin Home Video Manager
    document.getElementById("triggerAdminVideoUploadBtn")?.addEventListener("click", () => {
      document.getElementById("adminVideoFile")?.click();
    });
    document.getElementById("adminVideoFile")?.addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      if (file.size > 4 * 1024 * 1024) {
        showToast("Video ធំជាង 4MB — សូមប្រើ YouTube Link ឬ Direct MP4 URL ដើម្បីរក្សាទុកបានល្អ!");
      }
      const reader = new FileReader();
      reader.onload = () => {
        state.pendingVideoDataUrl = reader.result;
        const tempVid = {
          title: document.getElementById("adminVideoTitle").value.trim() || "PPDMCARE Video",
          subtitle: document.getElementById("adminVideoSubtitle").value.trim(),
          url: reader.result
        };
        document.getElementById("adminVideoPreview").innerHTML = buildVideoEmbedHtml(tempVid, false);
        showToast("បានផ្ទុក Video Preview — សូមចុច រក្សាទុកវីដេអូ");
      };
      reader.readAsDataURL(file);
    });

    document.getElementById("adminSaveVideoBtn")?.addEventListener("click", () => {
      const urlVal = document.getElementById("adminVideoUrl").value.trim();
      const updated = {
        title: document.getElementById("adminVideoTitle").value.trim() || "PPDMCARE Brand Story 2026",
        subtitle: document.getElementById("adminVideoSubtitle").value.trim() || "វីដេអូណែនាំផលិតផល PDMCARE & Samros Charnai",
        url: urlVal || state.pendingVideoDataUrl || (state.homeVideo?.url || "")
      };
      state.homeVideo = updated;
      state.pendingVideoDataUrl = "";
      saveJson(STORAGE_VIDEO, state.homeVideo);
      renderAdminVideoTab();
      renderHomeVideo();
      renderAdminView();
      showToast("បានរក្សាទុកវីដេអូ Home Page រួចរាល់!");
    });

    document.getElementById("adminClearVideoBtn")?.addEventListener("click", () => {
      state.homeVideo = { ...defaultVideo, url: "" };
      state.pendingVideoDataUrl = "";
      localStorage.removeItem(STORAGE_VIDEO);
      renderAdminVideoTab();
      renderHomeVideo();
      renderAdminView();
      showToast("បានលុបវីដេអូ Home Page!");
    });

    // Book controls
    document.querySelectorAll("#bookBrandFilter .pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        state.bookBrandFilter = pill.getAttribute("data-book-filter");
        state.bookPageIndex = 0;
        renderCatalogBook();
      });
    });
    document.getElementById("bookSpreadToggleBtn")?.addEventListener("click", () => {
      state.bookSpreadMode = !state.bookSpreadMode;
      state.bookPageIndex = 0;
      renderCatalogBook();
    });
    document.getElementById("prevPageBtn")?.addEventListener("click", () => {
      state.bookPageIndex = Math.max(0, state.bookPageIndex - 1);
      renderCatalogBook();
    });
    document.getElementById("nextPageBtn")?.addEventListener("click", () => {
      state.bookPageIndex += 1;
      renderCatalogBook();
    });

    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openSearchModal();
      }
      if (e.key === "Escape") {
        document.querySelectorAll(".modal-backdrop").forEach((m) => m.classList.add("hidden"));
      }
      if (state.view === "catalog-book") {
        if (e.key === "ArrowLeft") {
          state.bookPageIndex = Math.max(0, state.bookPageIndex - 1);
          renderCatalogBook();
        } else if (e.key === "ArrowRight") {
          state.bookPageIndex += 1;
          renderCatalogBook();
        }
      }
    });

    ["allSkuSearch", "allSkuBrandFilter", "allSkuCategoryFilter", "allSkuSort"].forEach((id) => {
      document.getElementById(id)?.addEventListener("input", renderAllSku);
      document.getElementById(id)?.addEventListener("change", renderAllSku);
    });
    document.querySelectorAll("[data-sku-layout]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.skuLayout = btn.getAttribute("data-sku-layout");
        document.querySelectorAll("[data-sku-layout]").forEach((b) => b.classList.toggle("active", b === btn));
        renderAllSku();
      });
    });
    document.getElementById("resetCategoryBtn")?.addEventListener("click", () => {
      state.activeCategory = "all";
      renderCategoryView();
    });
    document.getElementById("brandOpenBookBtn")?.addEventListener("click", () => {
      navigateTo("catalog-book", { bookBrand: state.activeBrand });
    });
    document.getElementById("brandOpenPosterBtn")?.addEventListener("click", () => {
      navigateTo("price-poster", { posterBrand: state.activeBrand });
    });

    document.querySelectorAll("#posterModeTabs .pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        state.posterMode = pill.getAttribute("data-poster-mode");
        renderPricePosterView();
      });
    });
    document.getElementById("posterThemeSelect")?.addEventListener("change", (e) => {
      state.posterTheme = e.target.value;
      renderMasterPoster();
    });
    document.getElementById("posterBrandSelect")?.addEventListener("change", (e) => {
      state.posterBrand = e.target.value;
      renderMasterPoster();
    });
    document.getElementById("posterHotlineInput")?.addEventListener("input", renderMasterPoster);
    document.getElementById("singlePosterSkuSelect")?.addEventListener("change", (e) => {
      state.singlePosterSku = e.target.value;
      renderSinglePoster();
    });
    document.getElementById("singlePosterStyleSelect")?.addEventListener("change", (e) => {
      state.singlePosterStyle = e.target.value;
      renderSinglePoster();
    });
    ["singlePosterBadgeInput", "singlePosterContactInput"].forEach((id) => {
      document.getElementById(id)?.addEventListener("input", renderSinglePoster);
    });
    document.getElementById("downloadSinglePosterBtn")?.addEventListener("click", downloadSinglePosterPng);
    document.getElementById("downloadMasterPosterBtn")?.addEventListener("click", downloadMasterPosterPng);
    document.getElementById("addSinglePosterToCartBtn")?.addEventListener("click", () => addToCart(state.singlePosterSku));
    document.getElementById("printPosterBtn")?.addEventListener("click", () => window.print());

    document.getElementById("posSearchInput")?.addEventListener("input", renderPosSkuGrid);
    document.querySelectorAll("#posBrandFilter .pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        state.posBrandFilter = pill.getAttribute("data-pos-brand");
        renderPosSkuGrid();
      });
    });
    document.querySelectorAll("#posTierSelector .pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        state.posTier = pill.getAttribute("data-tier");
        renderPosSkuGrid();
        renderPosCart();
      });
    });
    ["posDiscountInput", "posDeliveryInput"].forEach((id) => {
      document.getElementById(id)?.addEventListener("input", recalcPosTotals);
    });
    document.getElementById("clearCartBtn")?.addEventListener("click", () => {
      state.cart = [];
      saveJson(STORAGE_CART, state.cart);
      updateCartBadges();
      renderPosCart();
    });
    document.getElementById("completeSaleBtn")?.addEventListener("click", completeSale);
    document.getElementById("toggleSalesHistoryBtn")?.addEventListener("click", () => {
      document.getElementById("posWorkspace")?.classList.add("hidden");
      document.getElementById("salesHistoryPanel")?.classList.remove("hidden");
      renderSalesHistory();
    });
    document.getElementById("backToPosBtn")?.addEventListener("click", () => {
      document.getElementById("salesHistoryPanel")?.classList.add("hidden");
      document.getElementById("posWorkspace")?.classList.remove("hidden");
    });
    document.getElementById("exportSalesCsvBtn")?.addEventListener("click", exportSalesCsv);

    document.getElementById("closeDetailModalBtn")?.addEventListener("click", () => {
      document.getElementById("productDetailModal")?.classList.add("hidden");
    });
    document.getElementById("productDetailModal")?.addEventListener("click", (e) => {
      if (e.target.id === "productDetailModal") e.target.classList.add("hidden");
    });

    function openSearchModal() {
      const m = document.getElementById("quickSearchModal");
      const inp = document.getElementById("globalSearchInput");
      if (!m) return;
      m.classList.remove("hidden");
      renderGlobalSearch("");
      setTimeout(() => inp?.focus(), 50);
    }

    document.getElementById("quickSearchBtn")?.addEventListener("click", openSearchModal);
    document.getElementById("closeSearchModalBtn")?.addEventListener("click", () => {
      document.getElementById("quickSearchModal")?.classList.add("hidden");
    });
    document.getElementById("quickSearchModal")?.addEventListener("click", (e) => {
      if (e.target.id === "quickSearchModal") e.target.classList.add("hidden");
    });
    document.getElementById("globalSearchInput")?.addEventListener("input", (e) => {
      renderGlobalSearch(e.target.value);
    });

    document.getElementById("closeReceiptModalBtn")?.addEventListener("click", () => {
      document.getElementById("receiptModal")?.classList.add("hidden");
    });
    document.getElementById("doneReceiptBtn")?.addEventListener("click", () => {
      document.getElementById("receiptModal")?.classList.add("hidden");
    });
    document.getElementById("printReceiptBtn")?.addEventListener("click", () => window.print());
  }

  function init() {
    applyTheme();
    populateCategoryDropdowns();
    updateCartBadges();
    updateAdminNavLabel();
    bindEvents();
    applyLanguage();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
