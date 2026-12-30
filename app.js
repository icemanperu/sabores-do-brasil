/* ==========================================================================
   Sabores do Brasil — Lógica interactiva del catálogo y pedido por WhatsApp
   Sin servidor, sin pagos en línea, con persistencia local (localStorage).
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.SITE_DATA;
  if (!DATA) return;

  const STORAGE_KEY = "sabores_do_brasil_order_v1";

  /* -------------------- Estado de la aplicación -------------------- */
  let activeFilter = "todos";
  let lastFocusedTrigger = null;
  let toastTimer = null;
  let clearConfirmTimer = null;
  let awaitingClearConfirm = false;

  const defaultForm = {
    name: "",
    date: "",
    deliveryType: "",
    address: "",
    comments: "",
  };

  let state = loadState();

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { items: [], form: { ...defaultForm } };
      const parsed = JSON.parse(raw);
      const validItems = Array.isArray(parsed.items)
        ? parsed.items
            .map((item) => ({
              key: String(item.key || ""),
              productId: String(item.productId || ""),
              option: String(item.option || ""),
              qty: Math.max(1, parseInt(item.qty, 10) || 1),
            }))
            .filter((item) => item.productId && findProduct(item.productId))
        : [];
      return {
        items: validItems,
        form: { ...defaultForm, ...(parsed.form || {}) },
      };
    } catch (_err) {
      return { items: [], form: { ...defaultForm } };
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_err) {
      // Si el almacenamiento está bloqueado (modo incógnito estricto), el pedido igual funciona en memoria.
    }
  }

  function findProduct(id) {
    return DATA.products.find((p) => p.id === id);
  }

  function getTotalUnits() {
    return state.items.reduce((sum, item) => sum + item.qty, 0);
  }

  function getTodayISO() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function formatDateDisplay(isoDate) {
    if (!isoDate) return "";
    const parts = isoDate.split("-");
    if (parts.length !== 3) return isoDate;
    return `${parts[2]}/${parts[1]}/${parts[0]}`;
  }

  /* -------------------- Referencias al DOM -------------------- */
  const el = {
    siteHeader: document.getElementById("siteHeader"),
    menuToggle: document.getElementById("menuToggle"),
    mobileNav: document.getElementById("mobileNav"),
    headerBrand: document.getElementById("headerBrand"),
    headerCartBtn: document.getElementById("headerCartBtn"),
    headerCartCount: document.getElementById("headerCartCount"),
    heroBrand: document.getElementById("heroBrand"),
    heroSlogan: document.getElementById("heroSlogan"),
    heroMainPhrase: document.getElementById("heroMainPhrase"),
    heroIntro: document.getElementById("heroIntro"),
    heroWhatsappBtn: document.getElementById("heroWhatsappBtn"),
    heroGallery: document.getElementById("heroGallery"),
    storyText: document.getElementById("storyText"),
    handmadeSealTitle: document.getElementById("handmadeSealTitle"),
    handmadeSealText: document.getElementById("handmadeSealText"),
    catalogPriceNote: document.getElementById("catalogPriceNote"),
    filterBar: document.getElementById("filterBar"),
    catalogContainer: document.getElementById("catalogContainer"),
    orderingIntro: document.getElementById("orderingIntro"),
    stepsGrid: document.getElementById("stepsGrid"),
    closingTitle: document.getElementById("closingTitle"),
    closingSubtitle: document.getElementById("closingSubtitle"),
    closingText: document.getElementById("closingText"),
    contactLabel: document.getElementById("contactLabel"),
    contactPhoneLink: document.getElementById("contactPhoneLink"),
    closingWhatsappBtn: document.getElementById("closingWhatsappBtn"),
    closingWhatsappLabel: document.getElementById("closingWhatsappLabel"),
    footerBrand: document.getElementById("footerBrand"),
    footerText: document.getElementById("footerText"),
    floatingCartBtn: document.getElementById("floatingCartBtn"),
    floatingCartCount: document.getElementById("floatingCartCount"),
    toast: document.getElementById("toast"),
    drawerBackdrop: document.getElementById("drawerBackdrop"),
    orderDrawer: document.getElementById("orderDrawer"),
    drawerCloseBtn: document.getElementById("drawerCloseBtn"),
    drawerItemSummary: document.getElementById("drawerItemSummary"),
    drawerPriceNote: document.getElementById("drawerPriceNote"),
    orderEmptyState: document.getElementById("orderEmptyState"),
    browseMenuBtn: document.getElementById("browseMenuBtn"),
    orderItemsList: document.getElementById("orderItemsList"),
    clearOrderWrap: document.getElementById("clearOrderWrap"),
    clearOrderBtn: document.getElementById("clearOrderBtn"),
    orderForm: document.getElementById("orderForm"),
    customerName: document.getElementById("customerName"),
    desiredDate: document.getElementById("desiredDate"),
    deliveryDomicilio: document.getElementById("deliveryDomicilio"),
    deliveryRecojo: document.getElementById("deliveryRecojo"),
    addressField: document.getElementById("addressField"),
    customerAddress: document.getElementById("customerAddress"),
    customerComments: document.getElementById("customerComments"),
    errName: document.getElementById("errName"),
    errDate: document.getElementById("errDate"),
    errDelivery: document.getElementById("errDelivery"),
    errAddress: document.getElementById("errAddress"),
    formSummaryError: document.getElementById("formSummaryError"),
    messagePreviewText: document.getElementById("messagePreviewText"),
    sendWhatsappBtn: document.getElementById("sendWhatsappBtn"),
    copyMessageBtn: document.getElementById("copyMessageBtn"),
  };

  /* -------------------- Utilidades DOM -------------------- */
  function createEl(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function createPhotoElement(src, alt, productName, objectPosition, eager) {
    const img = document.createElement("img");
    img.src = src;
    img.alt = alt;
    img.loading = eager ? "eager" : "lazy";
    img.decoding = "async";
    if (objectPosition) img.style.objectPosition = objectPosition;
    img.addEventListener("error", () => {
      const placeholder = createEl("div", "product-placeholder");
      placeholder.setAttribute("role", "img");
      placeholder.setAttribute("aria-label", productName);
      placeholder.appendChild(createEl("span", "product-placeholder-brand", "Sabores do Brasil"));
      placeholder.appendChild(createEl("span", "product-placeholder-name", productName));
      img.replaceWith(placeholder);
    });
    return img;
  }

  function showToast(message) {
    clearTimeout(toastTimer);
    el.toast.textContent = message;
    el.toast.hidden = false;
    toastTimer = setTimeout(() => {
      el.toast.hidden = true;
    }, 2600);
  }

  /* -------------------- Hidratar textos y enlaces -------------------- */
  function hydrateStaticContent() {
    const { business, copy } = DATA;
    const directWaUrl = `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(
      business.whatsappDefaultGreeting
    )}`;

    el.headerBrand.textContent = business.brand;
    el.heroBrand.textContent = business.brand;
    el.heroSlogan.textContent = business.slogan;
    el.heroMainPhrase.textContent = business.mainPhrase;
    el.heroIntro.textContent = copy.introduction;
    el.heroWhatsappBtn.href = directWaUrl;

    el.storyText.textContent = copy.story;
    el.handmadeSealTitle.textContent = copy.handmadeSealTitle;
    el.handmadeSealText.textContent = copy.handmadeSealText;

    el.catalogPriceNote.textContent = business.priceNote;
    el.drawerPriceNote.textContent = business.priceNote;
    el.orderingIntro.textContent = copy.orderingIntro;

    el.closingTitle.textContent = copy.closingTitle;
    el.closingSubtitle.textContent = copy.closingSubtitle;
    el.closingText.textContent = copy.closingText;
    el.contactLabel.textContent = copy.contactLabel;
    el.contactPhoneLink.textContent = business.displayPhone;
    el.contactPhoneLink.href = `tel:+${business.whatsappNumber}`;
    el.closingWhatsappBtn.href = directWaUrl;
    el.closingWhatsappLabel.textContent = copy.closingButton;
    el.footerBrand.textContent = `${business.brand} · ${business.slogan}`;
    el.footerText.textContent = copy.footer;

    // Fecha mínima: hoy
    el.desiredDate.min = getTodayISO();

    // Si en el futuro se agrega logo en data/menu.js, lo muestra automáticamente
    if (business.logoPath) {
      const mark = document.querySelector(".brand-mark");
      if (mark) {
        const logoImg = document.createElement("img");
        logoImg.src = business.logoPath;
        logoImg.alt = `Logo de ${business.brandName}`;
        logoImg.style.width = "30px";
        logoImg.style.height = "30px";
        logoImg.style.objectFit = "contain";
        logoImg.style.borderRadius = "6px";
        mark.innerHTML = "";
        mark.appendChild(logoImg);
      }
    }
  }

  /* -------------------- Render Hero Gallery -------------------- */
  function renderHeroGallery() {
    el.heroGallery.innerHTML = "";
    DATA.heroPhotos.forEach((photo, idx) => {
      const figure = createEl("figure", "hero-photo-card");
      const img = createPhotoElement(photo.src, photo.alt, photo.label, "50% 50%", idx === 0);
      figure.appendChild(img);
      figure.appendChild(createEl("figcaption", "hero-photo-caption", photo.label));
      el.heroGallery.appendChild(figure);
    });
  }

  /* -------------------- Render Filtros -------------------- */
  function renderFilters() {
    el.filterBar.innerHTML = "";
    const filters = [
      { id: "todos", label: "Todos", count: DATA.products.length },
      ...DATA.categories.map((cat) => ({
        id: cat.id,
        label: cat.name,
        count: DATA.products.filter((p) => p.category === cat.id).length,
      })),
    ];

    filters.forEach((f) => {
      const btn = createEl("button", `filter-tab${activeFilter === f.id ? " active" : ""}`);
      btn.type = "button";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(activeFilter === f.id));
      btn.dataset.filter = f.id;
      btn.appendChild(createEl("span", "", f.label));
      btn.appendChild(createEl("span", "filter-count", String(f.count)));
      btn.addEventListener("click", () => {
        if (activeFilter === f.id) return;
        activeFilter = f.id;
        renderFilters();
        renderCatalog();
      });
      el.filterBar.appendChild(btn);
    });
  }

  /* -------------------- Render Catálogo -------------------- */
  function renderCatalog() {
    el.catalogContainer.innerHTML = "";
    const categoriesToShow =
      activeFilter === "todos"
        ? DATA.categories
        : DATA.categories.filter((c) => c.id === activeFilter);

    categoriesToShow.forEach((cat) => {
      const block = createEl("section", "category-block");
      block.id = `cat-${cat.id}`;
      block.setAttribute("aria-labelledby", `heading-${cat.id}`);

      const header = createEl("div", "category-header");
      const titleRow = createEl("div", "category-title-row");
      const title = createEl("h3", "category-title", cat.name);
      title.id = `heading-${cat.id}`;
      titleRow.appendChild(title);
      titleRow.appendChild(createEl("span", "category-subtitle", `— ${cat.subtitle}`));
      header.appendChild(titleRow);
      header.appendChild(createEl("p", "category-desc", cat.description));
      block.appendChild(header);

      const grid = createEl("div", "products-grid");
      const products = DATA.products.filter((p) => p.category === cat.id);
      products.forEach((product) => {
        grid.appendChild(buildProductCard(product));
      });
      block.appendChild(grid);
      el.catalogContainer.appendChild(block);
    });
  }

  function buildProductCard(product) {
    const card = createEl("article", "product-card");
    card.dataset.productId = product.id;

    // Foto
    const media = createEl("div", "product-media");
    media.appendChild(
      createPhotoElement(
        product.image,
        product.alt,
        product.name,
        product.objectPosition || "50% 50%",
        false
      )
    );
    card.appendChild(media);

    // Cuerpo
    const body = createEl("div", "product-body");
    body.appendChild(createEl("h4", "product-name", product.name));
    body.appendChild(createEl("p", "product-desc", product.description));

    // Opciones requeridas (Coxinhas / Sonhos)
    let selectedOption = "";
    if (product.optionGroup && Array.isArray(product.optionGroup.choices)) {
      selectedOption = product.optionGroup.choices[0].value;
      const group = createEl("fieldset", "option-group");
      group.appendChild(createEl("legend", "option-label", product.optionGroup.label));

      const pillsWrap = createEl("div", "option-pills");
      product.optionGroup.choices.forEach((choice, idx) => {
        const pill = createEl(
          "button",
          `option-pill${idx === 0 ? " selected" : ""}`,
          choice.label
        );
        pill.type = "button";
        pill.setAttribute("aria-pressed", String(idx === 0));
        pill.dataset.value = choice.value;
        pill.addEventListener("click", () => {
          selectedOption = choice.value;
          pillsWrap.querySelectorAll(".option-pill").forEach((other) => {
            const isSel = other === pill;
            other.classList.toggle("selected", isSel);
            other.setAttribute("aria-pressed", String(isSel));
          });
        });
        pillsWrap.appendChild(pill);
      });

      group.appendChild(pillsWrap);
      body.appendChild(group);
    }

    // Controles: selector de cantidad + botón Agregar
    const controls = createEl("div", "product-controls");
    const stepper = createEl("div", "qty-stepper");

    const minusBtn = createEl("button", "qty-btn", "−");
    minusBtn.type = "button";
    minusBtn.setAttribute("aria-label", `Disminuir cantidad de ${product.name}`);

    const qtyInput = createEl("input", "qty-input");
    qtyInput.type = "number";
    qtyInput.min = "1";
    qtyInput.max = "999";
    qtyInput.value = "1";
    qtyInput.inputMode = "numeric";
    qtyInput.setAttribute("aria-label", `Cantidad de ${product.name}`);

    const plusBtn = createEl("button", "qty-btn", "+");
    plusBtn.type = "button";
    plusBtn.setAttribute("aria-label", `Aumentar cantidad de ${product.name}`);

    minusBtn.addEventListener("click", () => {
      const current = Math.max(1, parseInt(qtyInput.value, 10) || 1);
      qtyInput.value = String(Math.max(1, current - 1));
    });

    plusBtn.addEventListener("click", () => {
      const current = Math.max(1, parseInt(qtyInput.value, 10) || 1);
      qtyInput.value = String(Math.min(999, current + 1));
    });

    qtyInput.addEventListener("change", () => {
      const val = parseInt(qtyInput.value, 10);
      qtyInput.value = String(isNaN(val) || val < 1 ? 1 : Math.min(999, val));
    });

    stepper.append(minusBtn, qtyInput, plusBtn);

    const addBtn = createEl("button", "add-btn", "Agregar");
    addBtn.type = "button";
    addBtn.setAttribute("aria-label", `Agregar ${product.name} a mi pedido`);
    addBtn.addEventListener("click", () => {
      const qty = Math.max(1, Math.min(999, parseInt(qtyInput.value, 10) || 1));
      addItemToOrder(product, selectedOption, qty);
      qtyInput.value = "1";

      // Feedback visual sutil
      addBtn.classList.add("added");
      addBtn.textContent = "✓ Agregado";
      setTimeout(() => {
        addBtn.classList.remove("added");
        addBtn.textContent = "Agregar";
      }, 1100);
    });

    controls.append(stepper, addBtn);
    body.appendChild(controls);
    card.appendChild(body);
    return card;
  }

  /* -------------------- Render Pasos -------------------- */
  function renderSteps() {
    const icons = [
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/></svg>',
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8 12h8"/><path d="M12 8v8"/></svg>',
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/></svg>',
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20s-7-4.5-9-9.5C1.5 6.8 4.4 4 7.7 4c1.9 0 3.4 1 4.3 2.4C12.9 5 14.4 4 16.3 4 19.6 4 22.5 6.8 21 10.5 19 15.5 12 20 12 20Z"/></svg>',
    ];

    el.stepsGrid.innerHTML = "";
    DATA.orderingSteps.forEach((step, idx) => {
      const li = createEl("li", "step-card reveal");
      const top = createEl("div", "step-top");
      top.appendChild(createEl("span", "step-number", step.number));
      const iconWrap = createEl("span", "step-icon");
      iconWrap.innerHTML = icons[idx] || "";
      top.appendChild(iconWrap);
      li.appendChild(top);
      li.appendChild(createEl("h3", "step-title", step.title));
      li.appendChild(createEl("p", "step-text", step.text));
      el.stepsGrid.appendChild(li);
    });
  }

  /* -------------------- Lógica del pedido -------------------- */
  function addItemToOrder(product, option, qty) {
    const key = option ? `${product.id}__${option}` : product.id;
    const existing = state.items.find((item) => item.key === key);
    if (existing) {
      existing.qty = Math.min(999, existing.qty + qty);
    } else {
      state.items.push({
        key,
        productId: product.id,
        option: option || "",
        qty,
      });
    }
    saveState();
    updateOrderUI();
    bumpCartBadge();

    const label = option ? `${product.whatsappName} (${option})` : product.name;
    showToast(`Agregado: ${qty} × ${label}`);
  }

  function updateItemQty(key, newQty) {
    const item = state.items.find((i) => i.key === key);
    if (!item) return;
    if (newQty <= 0) {
      state.items = state.items.filter((i) => i.key !== key);
    } else {
      item.qty = Math.min(999, newQty);
    }
    saveState();
    updateOrderUI();
  }

  function removeItem(key) {
    state.items = state.items.filter((i) => i.key !== key);
    saveState();
    updateOrderUI();
  }

  function bumpCartBadge() {
    el.floatingCartBtn.classList.remove("bump");
    void el.floatingCartBtn.offsetWidth;
    el.floatingCartBtn.classList.add("bump");
  }

  function updateOrderUI() {
    const total = getTotalUnits();
    el.floatingCartCount.textContent = String(total);
    el.headerCartCount.textContent = String(total);
    el.headerCartCount.hidden = total === 0;

    el.drawerItemSummary.textContent =
      total === 1 ? "1 unidad seleccionada" : `${total} unidades seleccionadas`;

    const hasItems = state.items.length > 0;
    el.orderEmptyState.hidden = hasItems;
    el.clearOrderWrap.hidden = !hasItems;
    el.orderItemsList.innerHTML = "";

    state.items.forEach((item) => {
      const product = findProduct(item.productId);
      if (!product) return;

      const li = createEl("li", "order-item");
      const thumb = document.createElement("img");
      thumb.className = "order-item-thumb";
      thumb.src = product.image;
      thumb.alt = product.name;
      thumb.loading = "lazy";
      li.appendChild(thumb);

      const info = createEl("div", "order-item-info");
      const top = createEl("div", "order-item-top");
      const titleBox = createEl("div");
      titleBox.appendChild(createEl("p", "order-item-name", product.name));
      if (item.option) {
        titleBox.appendChild(createEl("span", "order-item-option", item.option));
      }
      top.appendChild(titleBox);

      const removeBtn = createEl("button", "remove-item-btn");
      removeBtn.type = "button";
      removeBtn.setAttribute(
        "aria-label",
        `Quitar ${product.name}${item.option ? ` (${item.option})` : ""}`
      );
      removeBtn.innerHTML =
        '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/></svg>';
      removeBtn.addEventListener("click", () => removeItem(item.key));
      top.appendChild(removeBtn);
      info.appendChild(top);

      const bottom = createEl("div", "order-item-bottom");
      const stepper = createEl("div", "qty-stepper order-item-stepper");

      const minusBtn = createEl("button", "qty-btn", "−");
      minusBtn.type = "button";
      minusBtn.setAttribute("aria-label", `Restar una unidad de ${product.name}`);
      minusBtn.addEventListener("click", () => updateItemQty(item.key, item.qty - 1));

      const qtyVal = createEl("input", "qty-input");
      qtyVal.type = "number";
      qtyVal.min = "1";
      qtyVal.max = "999";
      qtyVal.value = String(item.qty);
      qtyVal.inputMode = "numeric";
      qtyVal.setAttribute("aria-label", `Cantidad de ${product.name}`);
      qtyVal.addEventListener("change", () => {
        const parsed = parseInt(qtyVal.value, 10);
        updateItemQty(item.key, isNaN(parsed) ? 1 : parsed);
      });

      const plusBtn = createEl("button", "qty-btn", "+");
      plusBtn.type = "button";
      plusBtn.setAttribute("aria-label", `Sumar una unidad de ${product.name}`);
      plusBtn.addEventListener("click", () => updateItemQty(item.key, item.qty + 1));

      stepper.append(minusBtn, qtyVal, plusBtn);
      bottom.appendChild(stepper);
      bottom.appendChild(
        createEl("span", "order-item-qty-tag", item.qty === 1 ? "1 ud." : `${item.qty} uds.`)
      );
      info.appendChild(bottom);

      li.appendChild(info);
      el.orderItemsList.appendChild(li);
    });

    if (hasItems && !el.formSummaryError.hidden && el.formSummaryError.dataset.type === "empty") {
      el.formSummaryError.hidden = true;
    }

    updateMessagePreview();
  }

  /* -------------------- Sincronizar formulario -------------------- */
  function hydrateFormFromState() {
    el.customerName.value = state.form.name || "";
    el.desiredDate.value = state.form.date || "";
    el.customerAddress.value = state.form.address || "";
    el.customerComments.value = state.form.comments || "";

    el.deliveryDomicilio.checked = state.form.deliveryType === "domicilio";
    el.deliveryRecojo.checked = state.form.deliveryType === "recojo";
    el.addressField.hidden = state.form.deliveryType !== "domicilio";
  }

  function bindFormEvents() {
    el.customerName.addEventListener("input", () => {
      state.form.name = el.customerName.value;
      clearFieldError(el.customerName, el.errName);
      saveState();
      updateMessagePreview();
    });

    el.desiredDate.addEventListener("change", () => {
      state.form.date = el.desiredDate.value;
      clearFieldError(el.desiredDate, el.errDate);
      saveState();
      updateMessagePreview();
    });

    [el.deliveryDomicilio, el.deliveryRecojo].forEach((radio) => {
      radio.addEventListener("change", () => {
        if (radio.checked) {
          state.form.deliveryType = radio.value;
          el.addressField.hidden = radio.value !== "domicilio";
          el.errDelivery.hidden = true;
          if (radio.value === "recojo") {
            clearFieldError(el.customerAddress, el.errAddress);
          }
          saveState();
          updateMessagePreview();
        }
      });
    });

    el.customerAddress.addEventListener("input", () => {
      state.form.address = el.customerAddress.value;
      clearFieldError(el.customerAddress, el.errAddress);
      saveState();
      updateMessagePreview();
    });

    el.customerComments.addEventListener("input", () => {
      state.form.comments = el.customerComments.value;
      saveState();
      updateMessagePreview();
    });

    el.clearOrderBtn.addEventListener("click", () => {
      if (!awaitingClearConfirm) {
        awaitingClearConfirm = true;
        el.clearOrderBtn.textContent = "¿Confirmar vaciar pedido?";
        clearConfirmTimer = setTimeout(() => {
          awaitingClearConfirm = false;
          el.clearOrderBtn.textContent = "Vaciar pedido";
        }, 3500);
        return;
      }
      clearTimeout(clearConfirmTimer);
      awaitingClearConfirm = false;
      el.clearOrderBtn.textContent = "Vaciar pedido";
      state.items = [];
      saveState();
      updateOrderUI();
      showToast("Pedido vaciado");
    });

    el.sendWhatsappBtn.addEventListener("click", handleSendWhatsapp);
    el.copyMessageBtn.addEventListener("click", handleCopyMessage);
  }

  function clearFieldError(inputEl, errorEl) {
    if (inputEl) inputEl.classList.remove("invalid");
    if (errorEl) errorEl.hidden = true;
  }

  function setFieldError(inputEl, errorEl, msg) {
    if (inputEl) inputEl.classList.add("invalid");
    if (errorEl) {
      errorEl.textContent = msg;
      errorEl.hidden = false;
    }
  }

  /* -------------------- Mensaje exacto para WhatsApp -------------------- */
  function buildWhatsappMessage() {
    const lines = ["Hola, Sabores do Brasil. Quiero hacer un pedido:"];

    if (state.items.length === 0) {
      lines.push("- (Agrega productos del cardápio)");
    } else {
      state.items.forEach((item) => {
        const product = findProduct(item.productId);
        if (!product) return;
        const label = item.option
          ? `${product.whatsappName} (${item.option})`
          : product.whatsappName;
        lines.push(`- ${item.qty} x ${label}`);
      });
    }

    const name = (state.form.name || "").trim();
    const dateText = state.form.date ? formatDateDisplay(state.form.date) : "";
    let deliveryText = "";
    if (state.form.deliveryType === "domicilio") {
      const addr = (state.form.address || "").trim();
      deliveryText = addr ? `domicilio y dirección: ${addr}` : "domicilio";
    } else if (state.form.deliveryType === "recojo") {
      deliveryText = "recojo";
    }

    const comments = (state.form.comments || "").trim();

    lines.push(`Nombre: ${name || "[nombre]"}`);
    lines.push(`Fecha deseada: ${dateText || "[fecha]"}`);
    lines.push(`Entrega: ${deliveryText || "[domicilio y dirección / recojo]"}`);
    lines.push(`Comentarios: ${comments || "Sin comentarios"}`);
    lines.push("¿Me confirman precio y disponibilidad?");

    return lines.join("\n");
  }

  function updateMessagePreview() {
    el.messagePreviewText.textContent = buildWhatsappMessage();
  }

  /* -------------------- Validación y envío -------------------- */
  function validateOrder() {
    let valid = true;
    let firstInvalid = null;

    clearFieldError(el.customerName, el.errName);
    clearFieldError(el.desiredDate, el.errDate);
    el.errDelivery.hidden = true;
    clearFieldError(el.customerAddress, el.errAddress);
    el.formSummaryError.hidden = true;
    delete el.formSummaryError.dataset.type;

    if (state.items.length === 0) {
      el.formSummaryError.textContent =
        "Agrega al menos un producto del cardápio antes de enviar tu pedido.";
      el.formSummaryError.dataset.type = "empty";
      el.formSummaryError.hidden = false;
      return false;
    }

    const name = el.customerName.value.trim();
    if (!name) {
      setFieldError(el.customerName, el.errName, "Por favor, escribe tu nombre.");
      valid = false;
      firstInvalid = firstInvalid || el.customerName;
    }

    const dateVal = el.desiredDate.value.trim();
    if (!dateVal) {
      setFieldError(el.desiredDate, el.errDate, "Selecciona la fecha deseada para tu pedido.");
      valid = false;
      firstInvalid = firstInvalid || el.desiredDate;
    } else if (dateVal < getTodayISO()) {
      setFieldError(
        el.desiredDate,
        el.errDate,
        "Por favor, elige la fecha de hoy o una fecha futura."
      );
      valid = false;
      firstInvalid = firstInvalid || el.desiredDate;
    }

    const deliveryType = el.deliveryDomicilio.checked
      ? "domicilio"
      : el.deliveryRecojo.checked
        ? "recojo"
        : "";

    if (!deliveryType) {
      el.errDelivery.textContent = "Elige si deseas entrega a domicilio o recojo personal.";
      el.errDelivery.hidden = false;
      valid = false;
      firstInvalid = firstInvalid || el.deliveryDomicilio;
    } else if (deliveryType === "domicilio" && !el.customerAddress.value.trim()) {
      setFieldError(
        el.customerAddress,
        el.errAddress,
        "Escribe la dirección para la entrega a domicilio."
      );
      valid = false;
      firstInvalid = firstInvalid || el.customerAddress;
    }

    if (!valid && firstInvalid) {
      el.formSummaryError.textContent = "Revisa los campos obligatorios marcados arriba.";
      el.formSummaryError.hidden = false;
      firstInvalid.focus({ preventScroll: false });
    }

    return valid;
  }

  function handleSendWhatsapp() {
    if (!validateOrder()) return;

    const message = buildWhatsappMessage();
    const url = `https://wa.me/${DATA.business.whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    showToast("Abriendo WhatsApp con tu pedido...");
  }

  async function handleCopyMessage() {
    if (!validateOrder()) return;
    const message = buildWhatsappMessage();
    try {
      await navigator.clipboard.writeText(message);
      showToast("Mensaje copiado. ¡Pégalo en WhatsApp!");
    } catch (_err) {
      const details = document.getElementById("messagePreviewDetails");
      if (details) details.open = true;
      showToast("Revisa y copia el mensaje desde la vista previa.");
    }
  }

  /* -------------------- Control del Drawer -------------------- */
  function openDrawer(triggerEl) {
    lastFocusedTrigger = triggerEl || document.activeElement;
    el.drawerBackdrop.hidden = false;
    el.orderDrawer.hidden = false;
    document.body.classList.add("drawer-open");
    el.floatingCartBtn.setAttribute("aria-expanded", "true");
    el.headerCartBtn.setAttribute("aria-expanded", "true");
    updateOrderUI();
    el.drawerCloseBtn.focus();
  }

  function closeDrawer() {
    el.drawerBackdrop.hidden = true;
    el.orderDrawer.hidden = true;
    document.body.classList.remove("drawer-open");
    el.floatingCartBtn.setAttribute("aria-expanded", "false");
    el.headerCartBtn.setAttribute("aria-expanded", "false");
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === "function") {
      lastFocusedTrigger.focus();
    }
  }

  function bindNavigationAndDrawer() {
    el.floatingCartBtn.addEventListener("click", () => openDrawer(el.floatingCartBtn));
    el.headerCartBtn.addEventListener("click", () => openDrawer(el.headerCartBtn));
    el.drawerCloseBtn.addEventListener("click", closeDrawer);
    el.drawerBackdrop.addEventListener("click", closeDrawer);

    el.browseMenuBtn.addEventListener("click", () => {
      closeDrawer();
      const target = document.getElementById("cardapio");
      if (target) target.scrollIntoView({ behavior: "smooth" });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !el.orderDrawer.hidden) {
        closeDrawer();
      }
      if (e.key === "Escape" && !el.mobileNav.hidden) {
        el.mobileNav.hidden = true;
        el.menuToggle.setAttribute("aria-expanded", "false");
      }
    });

    // Menú móvil
    el.menuToggle.addEventListener("click", () => {
      const isOpen = el.menuToggle.getAttribute("aria-expanded") === "true";
      el.menuToggle.setAttribute("aria-expanded", String(!isOpen));
      el.mobileNav.hidden = isOpen;
    });

    el.mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        el.mobileNav.hidden = true;
        el.menuToggle.setAttribute("aria-expanded", "false");
      });
    });

    // Sombra sutil en cabecera al hacer scroll
    const onScroll = () => {
      el.siteHeader.classList.toggle("scrolled", window.scrollY > 12);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* -------------------- Animaciones suaves al hacer scroll -------------------- */
  function initScrollReveal() {
    const items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach((node) => node.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -24px 0px" }
    );

    items.forEach((node) => observer.observe(node));
  }

  /* -------------------- Inicialización -------------------- */
  hydrateStaticContent();
  renderHeroGallery();
  renderFilters();
  renderCatalog();
  renderSteps();
  hydrateFormFromState();
  bindFormEvents();
  bindNavigationAndDrawer();
  updateOrderUI();
  initScrollReveal();
})();
