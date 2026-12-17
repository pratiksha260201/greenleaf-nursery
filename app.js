/* ============================================================
   GREENLEAF NURSERY — Catalog, Prices, Basket & Contact Logic
   ============================================================ */

(function () {
  "use strict";

  const STORAGE_KEYS = {
    basket: "greenleaf_inquiry_basket",
    currency: "greenleaf_currency"
  };

  const state = {
    activeCategory: "all",
    search: "",
    sortBy: "category",
    currency: loadJSON(STORAGE_KEYS.currency, "INR"), // "INR" or "USD"
    basket: loadJSON(STORAGE_KEYS.basket, []),
    selectedVariants: {} // { [plantId]: variantIndex }
  };

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {
      // Ignore storage errors
    }
  }

  function escapeHTML(str) {
    const div = document.createElement("div");
    div.textContent = String(str);
    return div.innerHTML;
  }

  function formatPrice(inrAmount) {
    if (state.currency === "USD") {
      const usd = Math.max(1, Math.round(inrAmount / 80));
      return `$${usd}`;
    }
    return `₹${inrAmount.toLocaleString("en-IN")}`;
  }

  function getSelectedVariant(plant) {
    const idx = state.selectedVariants[plant.id] || 0;
    return plant.variants[idx] || plant.variants[0];
  }

  function showToast(msg) {
    let toast = document.getElementById("nursery-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "nursery-toast";
      toast.className = "toast";
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.remove("hidden");
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.add("hidden"), 2200);
  }

  // Currency Toggle
  const currencyBtn = document.getElementById("currency-toggle-btn");
  const currencyLabel = document.getElementById("currency-label");

  function syncCurrencyUI() {
    if (currencyLabel) {
      currencyLabel.textContent = state.currency === "USD" ? "$ USD" : "₹ INR";
    }
  }

  if (currencyBtn) {
    currencyBtn.addEventListener("click", () => {
      state.currency = state.currency === "INR" ? "USD" : "INR";
      saveJSON(STORAGE_KEYS.currency, state.currency);
      syncCurrencyUI();
      renderAll();
    });
  }

  // Basket Logic
  const basketDrawer = document.getElementById("basket-drawer");
  const basketItemsEl = document.getElementById("basket-items");
  const basketTotalEl = document.getElementById("basket-total");
  const basketCountEl = document.getElementById("basket-count");
  const openBasketBtn = document.getElementById("open-basket-btn");
  const closeBasketBtn = document.getElementById("close-basket-btn");
  const basketBackdrop = document.getElementById("basket-backdrop");

  function addToBasket(plantId, variantIdx) {
    const plant = PLANTS_CATALOG.find((p) => p.id === plantId);
    if (!plant) return;
    const variant = plant.variants[variantIdx] || plant.variants[0];
    const key = `${plant.id}::${variant.label}`;

    const existing = state.basket.find((item) => item.key === key);
    if (existing) {
      existing.qty += 1;
    } else {
      state.basket.push({
        key,
        plantId: plant.id,
        name: plant.name,
        variantLabel: variant.label,
        priceInr: variant.priceInr,
        qty: 1
      });
    }
    saveJSON(STORAGE_KEYS.basket, state.basket);
    renderBasket();
    renderContactSelection();
    showToast(`Added ${plant.name} (${variant.label}) to Inquiry List`);
  }

  function updateBasketQty(key, delta) {
    const idx = state.basket.findIndex((item) => item.key === key);
    if (idx === -1) return;
    state.basket[idx].qty += delta;
    if (state.basket[idx].qty <= 0) {
      state.basket.splice(idx, 1);
    }
    saveJSON(STORAGE_KEYS.basket, state.basket);
    renderBasket();
    renderContactSelection();
  }

  function getBasketSummary() {
    const totalCount = state.basket.reduce((sum, item) => sum + item.qty, 0);
    const totalInr = state.basket.reduce((sum, item) => sum + item.priceInr * item.qty, 0);
    return { totalCount, totalInr };
  }

  function renderBasket() {
    const { totalCount, totalInr } = getBasketSummary();
    if (basketCountEl) basketCountEl.textContent = String(totalCount);
    if (basketTotalEl) basketTotalEl.textContent = formatPrice(totalInr);
    if (!basketItemsEl) return;

    if (state.basket.length === 0) {
      basketItemsEl.innerHTML = `
        <p style="color: var(--text-muted); font-size: 0.94rem; line-height: 1.6;">
          Your inquiry list is empty. Browse our plant categories and click <strong>+ Add</strong> on any plant to build your price estimate.
        </p>
      `;
      return;
    }

    basketItemsEl.innerHTML = state.basket
      .map(
        (item) => `
      <div class="basket-row">
        <div>
          <h4>${escapeHTML(item.name)}</h4>
          <small>${escapeHTML(item.variantLabel)} · ${formatPrice(item.priceInr)} each</small>
        </div>
        <div class="qty-controls">
          <button type="button" class="qty-btn" data-qty-key="${escapeHTML(item.key)}" data-qty-delta="-1" aria-label="Decrease quantity">−</button>
          <strong>${item.qty}</strong>
          <button type="button" class="qty-btn" data-qty-key="${escapeHTML(item.key)}" data-qty-delta="1" aria-label="Increase quantity">+</button>
        </div>
      </div>
    `
      )
      .join("");
  }

  function openBasket() {
    renderBasket();
    if (basketDrawer) basketDrawer.classList.remove("hidden");
  }

  function closeBasket() {
    if (basketDrawer) basketDrawer.classList.add("hidden");
  }

  if (openBasketBtn) openBasketBtn.addEventListener("click", openBasket);
  if (closeBasketBtn) closeBasketBtn.addEventListener("click", closeBasket);
  if (basketBackdrop) basketBackdrop.addEventListener("click", closeBasket);

  // ============================================================
  // HOME PAGE CATALOG RENDERING
  // ============================================================
  const categoryCardsGrid = document.getElementById("category-cards-grid");
  const filterPillsEl = document.getElementById("category-filter-pills");
  const catalogContainer = document.getElementById("catalog-container");
  const searchInput = document.getElementById("plant-search");
  const sortSelect = document.getElementById("sort-select");

  const plantModal = document.getElementById("plant-modal");
  const modalContent = document.getElementById("modal-content");
  const modalCloseBtn = document.getElementById("modal-close-btn");
  const modalBackdrop = document.getElementById("modal-backdrop");

  function renderCategoryOverview() {
    if (!categoryCardsGrid) return;
    categoryCardsGrid.innerHTML = PLANT_CATEGORIES.map((cat) => {
      const count = PLANTS_CATALOG.filter((p) => p.category === cat.id).length;
      const active = state.activeCategory === cat.id ? "active" : "";
      return `
        <button type="button" class="cat-card ${active}" data-select-category="${escapeHTML(cat.id)}">
          <img src="${escapeHTML(cat.image)}" alt="${escapeHTML(cat.name)}" loading="lazy" />
          <div class="cat-card-body">
            <h3>${escapeHTML(cat.name)}</h3>
            <div class="cat-card-meta">
              <span>${count} varieties</span>
              <span class="cat-card-price">From ${formatPrice(cat.startingPrice)}</span>
            </div>
          </div>
        </button>
      `;
    }).join("");
  }

  function renderFilterPills() {
    if (!filterPillsEl) return;
    const allBtn = `<button type="button" class="filter-pill ${state.activeCategory === "all" ? "active" : ""}" data-select-category="all">All Categories (${PLANTS_CATALOG.length})</button>`;
    const catBtns = PLANT_CATEGORIES.map((cat) => {
      const count = PLANTS_CATALOG.filter((p) => p.category === cat.id).length;
      const active = state.activeCategory === cat.id ? "active" : "";
      return `<button type="button" class="filter-pill ${active}" data-select-category="${escapeHTML(cat.id)}">${escapeHTML(cat.name)} (${count})</button>`;
    }).join("");
    filterPillsEl.innerHTML = allBtn + catBtns;
  }

  function renderPlantCard(plant) {
    const cat = PLANT_CATEGORIES.find((c) => c.id === plant.category);
    const activeVarIdx = state.selectedVariants[plant.id] || 0;
    const activeVar = getSelectedVariant(plant);

    const variantButtons = plant.variants
      .map(
        (v, idx) => `
      <button
        type="button"
        class="variant-btn ${idx === activeVarIdx ? "active" : ""}"
        data-plant-variant="${escapeHTML(plant.id)}"
        data-variant-idx="${idx}"
      >
        ${escapeHTML(v.label)}
      </button>
    `
      )
      .join("");

    return `
      <article class="plant-card">
        <div class="plant-media">
          <img src="${escapeHTML(plant.image)}" alt="${escapeHTML(plant.name)}" loading="lazy" />
          <span class="plant-badge">${escapeHTML(plant.badge)}</span>
          <span class="plant-stock">${escapeHTML(plant.stock)}</span>
        </div>

        <div class="plant-body">
          <span class="plant-cat-label">${escapeHTML(cat ? cat.name : plant.category)}</span>
          <h3 class="plant-name">${escapeHTML(plant.name)}</h3>
          <div class="plant-botanical">${escapeHTML(plant.botanical)}</div>

          <div class="plant-care-row">
            <span class="care-chip">☀️ ${escapeHTML(plant.sunlight)}</span>
            <span class="care-chip">💧 ${escapeHTML(plant.water)}</span>
          </div>

          <div class="variant-row" role="group" aria-label="Pot sizes for ${escapeHTML(plant.name)}">
            ${variantButtons}
          </div>

          <div class="plant-footer">
            <div class="plant-price">${formatPrice(activeVar.priceInr)}</div>
            <div class="plant-actions">
              <button type="button" class="btn-info-sm" data-quick-view="${escapeHTML(plant.id)}">Details</button>
              <button type="button" class="btn-add-sm" data-add-plant="${escapeHTML(plant.id)}">+ Add</button>
            </div>
          </div>
        </div>
      </article>
    `;
  }

  function getFilteredPlants() {
    const q = state.search.trim().toLowerCase();
    return PLANTS_CATALOG.filter((plant) => {
      if (state.activeCategory !== "all" && plant.category !== state.activeCategory) {
        return false;
      }
      if (!q) return true;
      const cat = PLANT_CATEGORIES.find((c) => c.id === plant.category);
      const haystack = [
        plant.name,
        plant.botanical,
        plant.description,
        plant.placement,
        cat ? cat.name : ""
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }

  function renderCatalog() {
    if (!catalogContainer) return;
    const filtered = getFilteredPlants();

    if (filtered.length === 0) {
      catalogContainer.innerHTML = `
        <div style="text-align: center; padding: 3rem 1rem; background: var(--bg-card); border-radius: var(--radius-md); border: 1px solid var(--border);">
          <h3 style="font-family: var(--font-display); font-size: 1.6rem; margin: 0 0 0.4rem;">No matching plants found</h3>
          <p style="color: var(--text-muted); margin: 0;">Try clearing your search or selecting "All Categories".</p>
        </div>
      `;
      return;
    }

    // Category-wise grouped sections when sortBy === "category"
    if (state.sortBy === "category") {
      const catsToShow = PLANT_CATEGORIES.filter((cat) =>
        filtered.some((p) => p.category === cat.id)
      );

      catalogContainer.innerHTML = catsToShow
        .map((cat) => {
          const plants = filtered.filter((p) => p.category === cat.id);
          return `
            <div class="category-group" id="cat-group-${escapeHTML(cat.id)}">
              <div class="category-group-head">
                <h3>${escapeHTML(cat.name)}</h3>
                <p>${escapeHTML(cat.shortDesc)} · ${plants.length} varieties</p>
              </div>
              <div class="plants-grid">
                ${plants.map(renderPlantCard).join("")}
              </div>
            </div>
          `;
        })
        .join("");
      return;
    }

    // Flat sorted grid
    const sorted = [...filtered].sort((a, b) => {
      const priceA = getSelectedVariant(a).priceInr;
      const priceB = getSelectedVariant(b).priceInr;
      if (state.sortBy === "price-asc") return priceA - priceB;
      if (state.sortBy === "price-desc") return priceB - priceA;
      return a.name.localeCompare(b.name);
    });

    catalogContainer.innerHTML = `
      <div class="plants-grid">
        ${sorted.map(renderPlantCard).join("")}
      </div>
    `;
  }

  function openPlantModal(plantId) {
    if (!plantModal || !modalContent) return;
    const plant = PLANTS_CATALOG.find((p) => p.id === plantId);
    if (!plant) return;
    const cat = PLANT_CATEGORIES.find((c) => c.id === plant.category);
    const activeVar = getSelectedVariant(plant);

    modalContent.innerHTML = `
      <div class="modal-grid">
        <img src="${escapeHTML(plant.image)}" alt="${escapeHTML(plant.name)}" />
        <div>
          <p class="eyebrow">${escapeHTML(cat ? cat.name : plant.category)}</p>
          <h2 id="modal-plant-name" style="font-family: var(--font-display); font-size: 2rem; margin: 0 0 0.2rem;">${escapeHTML(plant.name)}</h2>
          <p style="font-style: italic; color: var(--text-subtle); margin: 0 0 0.85rem; font-size: 0.9rem;">${escapeHTML(plant.botanical)}</p>
          <p style="color: var(--text-muted); font-size: 0.94rem; margin: 0 0 1rem;">${escapeHTML(plant.description)}</p>

          <div class="modal-specs">
            <div class="spec-box"><span>Sunlight</span><strong>${escapeHTML(plant.sunlight)}</strong></div>
            <div class="spec-box"><span>Watering</span><strong>${escapeHTML(plant.water)}</strong></div>
            <div class="spec-box"><span>Placement</span><strong>${escapeHTML(plant.placement)}</strong></div>
            <div class="spec-box"><span>Selected Size</span><strong>${escapeHTML(activeVar.label)}</strong></div>
          </div>

          <div style="display: flex; align-items: center; justify-content: space-between; gap: 1rem; margin-top: 1.1rem;">
            <strong style="font-size: 1.5rem; color: var(--primary);">${formatPrice(activeVar.priceInr)}</strong>
            <button type="button" class="btn-primary" data-add-plant="${escapeHTML(plant.id)}">+ Add to Inquiry List</button>
          </div>
        </div>
      </div>
    `;
    plantModal.classList.remove("hidden");
  }

  function closePlantModal() {
    if (plantModal) plantModal.classList.add("hidden");
  }

  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closePlantModal);
  if (modalBackdrop) modalBackdrop.addEventListener("click", closePlantModal);

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      state.search = e.target.value;
      renderCatalog();
    });
  }

  if (sortSelect) {
    sortSelect.addEventListener("change", (e) => {
      state.sortBy = e.target.value;
      renderCatalog();
    });
  }

  // ============================================================
  // CONTACT US PAGE LOGIC
  // ============================================================
  const contactSelectedBox = document.getElementById("contact-selected-box");
  const contactSelectedCount = document.getElementById("contact-selected-count");
  const contactSelectedList = document.getElementById("contact-selected-list");
  const contactSelectedTotal = document.getElementById("contact-selected-total");
  const contactForm = document.getElementById("contact-form");
  const formError = document.getElementById("form-error");
  const formSuccess = document.getElementById("form-success");
  const successSummary = document.getElementById("success-summary");
  const whatsappSendLink = document.getElementById("whatsapp-send-link");
  const newInquiryBtn = document.getElementById("new-inquiry-btn");
  const closeDrawerUseForm = document.getElementById("close-drawer-use-form");

  function renderContactSelection() {
    if (!contactSelectedBox) return;
    const { totalCount, totalInr } = getBasketSummary();
    if (totalCount === 0) {
      contactSelectedBox.classList.add("hidden");
      return;
    }
    contactSelectedBox.classList.remove("hidden");
    contactSelectedCount.textContent = String(totalCount);
    contactSelectedTotal.textContent = formatPrice(totalInr);
    contactSelectedList.innerHTML = state.basket
      .map(
        (item) =>
          `<li>${escapeHTML(item.qty)} × ${escapeHTML(item.name)} (${escapeHTML(item.variantLabel)}) — ${formatPrice(item.priceInr * item.qty)}</li>`
      )
      .join("");
  }

  if (closeDrawerUseForm) {
    closeDrawerUseForm.addEventListener("click", closeBasket);
  }

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      formError.classList.add("hidden");

      const name = document.getElementById("cust-name").value.trim();
      const phone = document.getElementById("cust-phone").value.trim();
      const email = document.getElementById("cust-email").value.trim();
      const topic = document.getElementById("cust-topic").value;
      const message = document.getElementById("cust-message").value.trim();

      if (!name || !phone || !message) {
        formError.textContent = "Please enter your Name, Phone Number, and Message before submitting.";
        formError.classList.remove("hidden");
        return;
      }

      const checkedCats = Array.from(contactForm.querySelectorAll('input[name="cat"]:checked')).map(
        (el) => el.value
      );

      const { totalCount, totalInr } = getBasketSummary();
      const lines = [
        `Hello GreenLeaf Nursery!`,
        `Name: ${name}`,
        `Phone: ${phone}`,
        email ? `Email: ${email}` : null,
        `Topic: ${topic}`,
        checkedCats.length ? `Categories: ${checkedCats.join(", ")}` : null,
        totalCount > 0
          ? `Selected Plants (${totalCount}, Est. ${formatPrice(totalInr)}): ` +
            state.basket.map((i) => `${i.qty}x ${i.name} (${i.variantLabel})`).join("; ")
          : null,
        `Message: ${message}`
      ]
        .filter(Boolean)
        .join("\n");

      const waUrl = `https://wa.me/${NURSERY_INFO.whatsapp}?text=${encodeURIComponent(lines)}`;
      if (whatsappSendLink) whatsappSendLink.href = waUrl;

      successSummary.textContent = `Thank you, ${name}. Our nursery team will contact you at ${phone}${totalCount > 0 ? ` regarding your ${totalCount} selected plant(s)` : ""}.`;
      contactForm.classList.add("hidden");
      formSuccess.classList.remove("hidden");
    });
  }

  if (newInquiryBtn) {
    newInquiryBtn.addEventListener("click", () => {
      contactForm.reset();
      formSuccess.classList.add("hidden");
      contactForm.classList.remove("hidden");
    });
  }

  // Global Event Delegation
  document.addEventListener("click", (e) => {
    const catBtn = e.target.closest("[data-select-category]");
    if (catBtn) {
      state.activeCategory = catBtn.dataset.selectCategory;
      renderCategoryOverview();
      renderFilterPills();
      renderCatalog();
      const catalogSec = document.getElementById("catalog-section");
      if (catalogSec && catBtn.classList.contains("cat-card")) {
        catalogSec.scrollIntoView({ behavior: "smooth" });
      }
      return;
    }

    const varBtn = e.target.closest("[data-plant-variant]");
    if (varBtn) {
      const plantId = varBtn.dataset.plantVariant;
      state.selectedVariants[plantId] = Number(varBtn.dataset.variantIdx) || 0;
      renderCatalog();
      return;
    }

    const addBtn = e.target.closest("[data-add-plant]");
    if (addBtn) {
      const plantId = addBtn.dataset.addPlant;
      const idx = state.selectedVariants[plantId] || 0;
      addToBasket(plantId, idx);
      return;
    }

    const viewBtn = e.target.closest("[data-quick-view]");
    if (viewBtn) {
      openPlantModal(viewBtn.dataset.quickView);
      return;
    }

    const qtyBtn = e.target.closest("[data-qty-key]");
    if (qtyBtn) {
      updateBasketQty(qtyBtn.dataset.qtyKey, Number(qtyBtn.dataset.qtyDelta));
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closePlantModal();
      closeBasket();
    }
  });

  function renderAll() {
    renderCategoryOverview();
    renderFilterPills();
    renderCatalog();
    renderBasket();
    renderContactSelection();
  }

  // Init
  syncCurrencyUI();
  renderAll();
})();
