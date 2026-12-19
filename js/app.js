/* ============================================================
   PPDMCARE DIGITAL CATALOG — FULL APPLICATION LOGIC
   ============================================================ */

(function () {
  const DATA = window.PPDMCARE_DATA;
  const STORAGE_THEME = "ppdmcare_theme";
  const STORAGE_LANG = "ppdmcare_lang";
  const STORAGE_CART = "ppdmcare_pos_cart";
  const STORAGE_ORDERS = "ppdmcare_pos_orders";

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
    singlePosterSku: DATA.products[0].sku,
    singlePosterStyle: "yellow",
    posBrandFilter: "all",
    posTier: "retail",
    cart: loadJson(STORAGE_CART, []),
    orders: loadJson(STORAGE_ORDERS, [])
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
    } catch {
      // ignore storage quota errors
    }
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
    return state.lang === "km" ? product.benefitsKm : product.benefitsEn;
  }

  function getCategoryLabel(catId) {
    const cat = DATA.categories.find((c) => c.id === catId);
    if (!cat) return catId;
    return state.lang === "km" ? cat.nameKm : cat.nameEn;
  }

  function showToast(msg) {
    const container = document.getElementById("toastContainer");
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    container.appendChild(el);
    setTimeout(() => {
      el.remove();
    }, 2800);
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
      langLabel.textContent = state.lang === "km" ? "KM 🇰🇭" : "EN 🇬🇧";
    }
    localStorage.setItem(STORAGE_LANG, state.lang);
    renderAllActiveViews();
  }

  /* ============================================================
     NAVIGATION & TASK BAR
     ============================================================ */
  function navigateTo(targetView, opts = {}) {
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

    const viewMap = {
      home: "view-home",
      "all-sku": "view-all-sku",
      category: "view-category",
      pdmcare: "view-brand",
      "samros-charnai": "view-brand",
      "catalog-book": "view-catalog-book",
      "price-poster": "view-price-poster",
      "sales-pos": "view-sales-pos"
    };

    if (targetView === "pdmcare") state.activeBrand = "PDMCARE";
    if (targetView === "samros-charnai") state.activeBrand = "Samros Charnai";

    document.querySelectorAll(".view-section").forEach((sec) => {
      sec.classList.remove("active");
    });

    const targetId = viewMap[targetView] || "view-home";
    const section = document.getElementById(targetId);
    if (section) section.classList.add("active");

    document.querySelectorAll(".taskbar-nav .nav-link").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-nav") === targetView);
    });

    const nav = document.getElementById("taskbarNav");
    if (nav) nav.classList.remove("open");

    renderAllActiveViews();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function buildTaskbarDropdown() {
    const menu = document.getElementById("categoryDropdownMenu");
    if (!menu) return;
    const allItem = `<button class="dropdown-item" data-cat-pick="all"><span>✨ All Categories</span><small>${DATA.products.length} SKUs</small></button>`;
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
        const catId = btn.getAttribute("data-cat-pick");
        navigateTo("category", { category: catId });
      });
    });
  }

  /* ============================================================
     SHARED 1/3 PART PRODUCT CARD RENDERER
     ============================================================ */
  function createOneThirdCardHtml(product) {
    const benefits = getBenefits(product);
    const catLabel = getCategoryLabel(product.category);
    const titlePrimary = state.lang === "km" ? product.nameKm : product.nameEn;
    const titleSecondary = state.lang === "km" ? product.nameEn : product.nameKm;
    const detailLabel = state.lang === "km" ? "មើល Detail" : "View Detail";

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
              <button class="btn btn-outline btn-sm" data-detail-sku="${product.sku}">${detailLabel}</button>
              <button class="btn btn-primary btn-sm" data-add-sku="${product.sku}" title="Add to Sales POS">+ POS</button>
            </div>
          </div>
        </div>
      </article>
    `;
  }

  /* ============================================================
     1. HOME VIEW RENDERER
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

    const featuredGrid = document.getElementById("homeFeaturedGrid");
    if (featuredGrid) {
      const featured = DATA.products.filter((p) => p.featured).slice(0, 6);
      featuredGrid.innerHTML = featured.map(createOneThirdCardHtml).join("");
    }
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
                  const detailText = state.lang === "km" ? "មើល Detail" : "View Detail";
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
                            <button class="btn btn-outline btn-sm" data-detail-sku="${p.sku}">${detailText}</button>
                            <button class="btn btn-primary btn-sm" data-add-sku="${p.sku}">+ លក់</button>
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
  function populateSkuFilters() {
    const catSelect = document.getElementById("allSkuCategoryFilter");
    if (catSelect && catSelect.options.length <= 1) {
      DATA.categories.forEach((cat) => {
        const opt = document.createElement("option");
        opt.value = cat.id;
        opt.textContent = `${cat.icon} ${cat.nameEn} (${cat.nameKm})`;
        catSelect.appendChild(opt);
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
      const hay = `${p.sku} ${p.nameEn} ${p.nameKm} ${p.brand} ${p.benefitsKm.join(" ")} ${p.benefitsEn.join(" ")}`.toLowerCase();
      const matchQuery = !query || hay.includes(query);
      return matchBrand && matchCat && matchQuery;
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
                      <button class="btn btn-outline btn-sm" data-detail-sku="${p.sku}">Detail</button>
                      <button class="btn btn-primary btn-sm" data-add-sku="${p.sku}">+ POS</button>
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
     6. PRICE LIST POSTER VIEW & CANVAS PNG EXPORT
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

    if (sheet) {
      sheet.className = `master-poster-sheet theme-${state.posterTheme}`;
    }
    if (footerHotline) {
      footerHotline.textContent = `ទំនាក់ទំនងកម្ម៉ង់ទិញ៖ ${hotlineVal}`;
    }

    const list =
      state.posterBrand === "all"
        ? DATA.products
        : DATA.products.filter((p) => p.brand === state.posterBrand);

    if (tbody) {
      tbody.innerHTML = list
        .map((p) => {
          const benefit1 = getBenefits(p)[0];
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
                  <button class="btn btn-outline btn-sm" data-make-poster="${p.sku}">Poster</button>
                  <button class="btn btn-gold btn-sm" data-add-sku="${p.sku}">+ POS</button>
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
    sel.value = state.singlePosterSku;
  }

  function renderSinglePoster() {
    populateSinglePosterSelect();
    const product = getProductBySku(state.singlePosterSku) || DATA.products[0];
    const card = document.getElementById("singlePosterCard");
    if (!card) return;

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
        ${product.benefitsKm.map((b) => `<li>✦ ${b}</li>`).join("")}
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
    const ribbon = document.getElementById("singlePosterBadgeInput")?.value || "SPECIAL OFFER";
    const contact = document.getElementById("singlePosterContactInput")?.value || "Tel: 012 888 999";

    const canvas = document.createElement("canvas");
    canvas.width = 900;
    canvas.height = 1140;
    const ctx = canvas.getContext("2d");

    const bgMap = {
      yellow: ["#FACC15", "#E5A400", "#18150D", "#18150D", "#18150D", "#FACC15"],
      obsidian: ["#1B1911", "#0D0C08", "#FAF6E8", "#FACC15", "#FACC15", "#18150D"],
      cream: ["#FFFDF8", "#FEF5D1", "#18150D", "#B47400", "#18150D", "#FACC15"],
      rose: ["#3D1D26", "#200D13", "#FDF7F8", "#FACC15", "#FACC15", "#18150D"]
    };
    const [c1, c2, txtColor, accentColor, ribBg, ribTxt] = bgMap[state.singlePosterStyle] || bgMap.yellow;

    const grad = ctx.createLinearGradient(0, 0, 900, 1140);
    grad.addColorStop(0, c1);
    grad.addColorStop(1, c2);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 900, 1140);

    const frameStroke = state.singlePosterStyle === "yellow" ? "#18150D" : "#FACC15";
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
      ctx.save();
      ctx.drawImage(img, 56, 115, 788, 490);
      ctx.strokeStyle = frameStroke;
      ctx.lineWidth = 3;
      ctx.strokeRect(56, 115, 788, 490);
      ctx.restore();

      ctx.fillStyle = txtColor;
      ctx.font = "bold 36px Georgia, serif";
      ctx.fillText(product.nameEn, 56, 658);

      ctx.fillStyle = accentColor;
      ctx.font = "600 22px sans-serif";
      ctx.fillText(`${product.nameKm}  |  ${product.packSize}`, 56, 698);

      ctx.fillStyle = txtColor;
      ctx.font = "21px sans-serif";
      product.benefitsKm.slice(0, 3).forEach((b, idx) => {
        ctx.fillText(`✦ ${b}`, 56, 754 + idx * 38);
      });

      const tiers = [
        ["RETAIL PRICE", fmtUsd(product.priceRetail)],
        ["MEMBER (-15%)", fmtUsd(product.priceMember)],
        ["VIP AGENT (5+)", fmtUsd(product.priceVip)]
      ];
      tiers.forEach(([lbl, val], idx) => {
        const bx = 56 + idx * 270;
        ctx.fillStyle = state.singlePosterStyle === "yellow" ? "rgba(24,21,13,0.10)" : "rgba(250,204,21,0.16)";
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

    ctx.fillStyle = state.posterTheme === "ivory-classic" ? "#FFFDF8" : state.posterTheme === "obsidian-vip" ? "#15130D" : "#FFF8D9";
    ctx.fillRect(0, 0, width, height);

    const textCol = state.posterTheme === "obsidian-vip" ? "#FAF6E8" : "#18150D";
    const goldCol = state.posterTheme === "obsidian-vip" ? "#FACC15" : "#B47400";

    ctx.strokeStyle = "#F5B800";
    ctx.lineWidth = 5;
    ctx.strokeRect(20, 20, width - 40, height - 40);

    ctx.fillStyle = goldCol;
    ctx.font = "bold 38px Georgia, serif";
    ctx.fillText("PPDMCARE OFFICIAL PRICE LIST POSTER (2026)", 54, 86);

    ctx.fillStyle = textCol;
    ctx.font = "20px sans-serif";
    ctx.fillText("PDMCARE Clinical Wellness × Samros Charnai Botanical Luxury", 54, 122);

    ctx.fillStyle = "rgba(245,184,0,0.22)";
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
      ctx.fillStyle = idx % 2 === 0 ? "rgba(255,255,255,0.03)" : "transparent";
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
     7. SALES POS & CHECKOUT SYSTEM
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
    showToast(`បានបន្ថែម ${product.sku} (${product.nameEn}) ចូលផ្ទាំងលក់!`);
  }

  function updateCartQty(sku, delta) {
    const item = state.cart.find((c) => c.sku === sku);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
      state.cart = state.cart.filter((c) => c.sku !== sku);
    }
    saveJson(STORAGE_CART, state.cart);
    updateCartBadges();
    renderPosCart();
  }

  function updateCartBadges() {
    const totalCount = state.cart.reduce((sum, i) => sum + i.qty, 0);
    const badge = document.getElementById("taskbarCartCount");
    if (badge) badge.textContent = totalCount;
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
              <button class="btn btn-primary btn-sm" data-add-sku="${p.sku}">+ Add</button>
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
      return {
        sku: p.sku,
        nameEn: p.nameEn,
        nameKm: p.nameKm,
        qty: c.qty,
        unitPrice,
        lineTotal: unitPrice * c.qty
      };
    });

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
          <thead>
            <tr><th>Item</th><th>Qty</th><th>Total</th></tr>
          </thead>
          <tbody>
            ${invoice.items
              .map(
                (i) => `
              <tr>
                <td>${i.sku} - ${i.nameEn}</td>
                <td>${i.qty}</td>
                <td>${fmtUsd(i.lineTotal)}</td>
              </tr>`
              )
              .join("")}
          </tbody>
        </table>
        <div class="total-line"><span>Subtotal</span><strong>${fmtUsd(invoice.subtotal)}</strong></div>
        <div class="total-line"><span>Discount (${invoice.discPct}%)</span><strong>-${fmtUsd(invoice.discAmt)}</strong></div>
        <div class="total-line"><span>Delivery</span><strong>${fmtUsd(invoice.deliveryFee)}</strong></div>
        <div class="total-line grand">
          <span>TOTAL PAID</span>
          <div class="grand-values">
            <strong>${fmtUsd(invoice.grandTotal)}</strong>
            <small>${fmtKhr(invoice.grandTotal)}</small>
          </div>
        </div>
        <p style="text-align:center;margin-top:0.8rem;color:var(--text-muted);font-size:0.78rem;">
          សូមអរគុណសម្រាប់ការគាំទ្រ PPDMCARE Digital Catalog!
        </p>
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
        <td><button class="btn btn-outline btn-sm" data-view-receipt="${o.id}">Receipt</button></td>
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
      o.id,
      `"${o.date}"`,
      `"${o.custName}"`,
      `"${o.custPhone}"`,
      o.tier,
      `"${o.payment}"`,
      o.subtotal.toFixed(2),
      o.discAmt.toFixed(2),
      o.deliveryFee.toFixed(2),
      o.grandTotal.toFixed(2)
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
     PRODUCT DETAIL MODAL & QUICK SEARCH MODAL
     ============================================================ */
  function openProductDetail(sku) {
    const p = getProductBySku(sku);
    const modal = document.getElementById("productDetailModal");
    const content = document.getElementById("productDetailContent");
    if (!p || !modal || !content) return;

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
          <div class="detail-price-box">
            <small>Retail Price</small>
            <strong>${fmtUsd(p.priceRetail)}</strong>
          </div>
          <div class="detail-price-box">
            <small>Member (-15%)</small>
            <strong>${fmtUsd(p.priceMember)}</strong>
          </div>
          <div class="detail-price-box">
            <small>VIP Agent (5+)</small>
            <strong>${fmtUsd(p.priceVip)}</strong>
          </div>
        </div>

        <div class="detail-section">
          <h4>✦ អត្ថប្រយោជន៍ផលិតផល (Benefits)</h4>
          <ul>
            ${p.benefitsKm.map((b, i) => `<li>${b} <small style="color:var(--text-muted)">(${p.benefitsEn[i]})</small></li>`).join("")}
          </ul>
        </div>

        <div class="detail-section">
          <h4>🧪 សារធាតុផ្សំសំខាន់ៗ (Key Ingredients)</h4>
          <p style="margin:0;font-size:0.85rem;color:var(--text-secondary);">${p.ingredients}</p>
        </div>

        <div class="detail-section">
          <h4>📖 របៀបប្រើប្រាស់ (Usage)</h4>
          <p style="margin:0;font-size:0.85rem;color:var(--text-secondary);">${p.usageKm}</p>
        </div>

        <div class="detail-actions">
          <button class="btn btn-primary" data-add-sku="${p.sku}">🛒 បន្ថែមចូលផ្ទាំងលក់ (Add to POS)</button>
          <button class="btn btn-gold" data-make-poster="${p.sku}">🖼️ បង្កើត Poster ផលិតផលនេះ</button>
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
      return `${p.sku} ${p.nameEn} ${p.nameKm} ${p.brand} ${p.benefitsKm.join(" ")}`.toLowerCase().includes(q);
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
  }

  /* ============================================================
     EVENT BINDINGS
     ============================================================ */
  function bindEvents() {
    document.addEventListener("click", (e) => {
      const navTarget = e.target.closest("[data-nav]");
      if (navTarget) {
        const dest = navTarget.getAttribute("data-nav");
        navigateTo(dest);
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

      const qtyBtn = e.target.closest("[data-qty-sku]");
      if (qtyBtn) {
        updateCartQty(qtyBtn.getAttribute("data-qty-sku"), Number(qtyBtn.getAttribute("data-delta")));
        return;
      }

      const receiptBtn = e.target.closest("[data-view-receipt]");
      if (receiptBtn) {
        const id = receiptBtn.getAttribute("data-view-receipt");
        const order = state.orders.find((o) => o.id === id);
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
    document.getElementById("addSinglePosterToCartBtn")?.addEventListener("click", () => {
      addToCart(state.singlePosterSku);
    });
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
    populateSkuFilters();
    updateCartBadges();
    bindEvents();
    applyLanguage();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
