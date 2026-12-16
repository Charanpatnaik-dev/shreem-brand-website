(function () {
  var WHATSAPP_PHONE =
    typeof WHATSAPP_CONFIG !== "undefined" && WHATSAPP_CONFIG.phone
      ? WHATSAPP_CONFIG.phone
      : "919059090627";

  var WHATSAPP_DISPLAY =
    typeof WHATSAPP_CONFIG !== "undefined" && WHATSAPP_CONFIG.displayPhone
      ? WHATSAPP_CONFIG.displayPhone
      : "+91 90590 90627";

  var PRODUCT_LIST = typeof PRODUCTS !== "undefined" && Array.isArray(PRODUCTS) ? PRODUCTS : [];
  var UPCOMING_LIST =
    typeof UPCOMING_PRODUCTS !== "undefined" && Array.isArray(UPCOMING_PRODUCTS)
      ? UPCOMING_PRODUCTS
      : [];

  var HERO_PRODUCTS = PRODUCT_LIST.filter(function (p) {
    return !p.isCombo;
  });
  if (HERO_PRODUCTS.length === 0) {
    HERO_PRODUCTS = PRODUCT_LIST;
  }

  var LEDGER_PRODUCTS = HERO_PRODUCTS;

  var productById = {};
  var quantities = {};
  PRODUCT_LIST.forEach(function (item) {
    productById[item.id] = item;
    quantities[item.id] = 0;
  });

  var state = {
    heroActiveId: HERO_PRODUCTS[0] ? HERO_PRODUCTS[0].id : "",
    ledgerProductId: LEDGER_PRODUCTS[0] ? LEDGER_PRODUCTS[0].id : "",
    ledgerIngredientIndex: 0,
    quantities: quantities,
    customerName: "",
    customerPhone: "",
    customerAddress: "",
    touched: {
      name: false,
      phone: false,
      address: false,
    },
    attemptedSubmit: false,
    pointerOffset: { x: 0, y: 0 },
  };

  // DOM Elements
  var headerOrderBtn = document.getElementById("header-order-btn");
  var headerOrderLabel = document.getElementById("header-order-label");
  var heroStatCount = document.getElementById("hero-stat-count");
  var heroChatWhatsApp = document.getElementById("hero-chat-whatsapp");

  var heroStage = document.getElementById("hero-stage");
  var heroStageTabs = document.getElementById("hero-stage-tabs");
  var heroStageBottles = document.getElementById("hero-stage-bottles");
  var stageProductTitle = document.getElementById("stage-product-title");
  var stageProductVolume = document.getElementById("stage-product-volume");
  var stageProductMrp = document.getElementById("stage-product-mrp");
  var stageIngredientsNote = document.getElementById("stage-ingredients-note");
  var stageAddBtn = document.getElementById("stage-add-btn");

  var productGrid = document.getElementById("product-grid");
  var ledgerTabs = document.getElementById("ledger-tabs");
  var ingredientCardsGrid = document.getElementById("ingredient-cards-grid");
  var detailProductName = document.getElementById("detail-product-name");
  var detailCounter = document.getElementById("detail-counter");
  var detailIngredientName = document.getElementById("detail-ingredient-name");
  var detailIngredientRole = document.getElementById("detail-ingredient-role");
  var detailRitualText = document.getElementById("detail-ritual-text");

  var upcomingGrid = document.getElementById("upcoming-grid");
  var upcomingNotifyWhatsApp = document.getElementById("upcoming-notify-whatsapp");
  var footerWhatsAppLink = document.getElementById("footer-whatsapp-link");
  var footerWhatsAppLabel = document.getElementById("footer-whatsapp-label");

  var drawer = document.getElementById("whatsapp-drawer");
  var drawerCloseBtn = document.getElementById("drawer-close-btn");
  var orderForm = document.getElementById("whatsapp-order-form");
  var drawerItemsList = document.getElementById("drawer-items-list");
  var customerNameInput = document.getElementById("wa-customer-name");
  var customerPhoneInput = document.getElementById("wa-customer-phone");
  var customerAddressInput = document.getElementById("wa-customer-address");
  var errorCustomerName = document.getElementById("error-customer-name");
  var errorCustomerPhone = document.getElementById("error-customer-phone");
  var errorCustomerAddress = document.getElementById("error-customer-address");
  var copyMessageBtn = document.getElementById("copy-message-btn");
  var copyBtnLabel = document.getElementById("copy-btn-label");
  var drawerMessagePreview = document.getElementById("drawer-message-preview");
  var drawerBottleCount = document.getElementById("drawer-bottle-count");
  var drawerTotalAmount = document.getElementById("drawer-total-amount");
  var drawerGateHint = document.getElementById("drawer-gate-hint");
  var drawerSendWhatsApp = document.getElementById("drawer-send-whatsapp");
  var drawerDeskNote = document.getElementById("drawer-desk-note");

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function padTwo(num) {
    return num < 10 ? "0" + num : String(num);
  }

  function buildWhatsAppUrl(message) {
    return "https://wa.me/" + WHATSAPP_PHONE + "?text=" + encodeURIComponent(message);
  }

  function sanitizeIndianPhone(raw) {
    var digits = String(raw || "").replace(/\D/g, "");
    if (digits.length === 12 && digits.indexOf("91") === 0) {
      digits = digits.slice(2);
    } else if (digits.length === 11 && digits.indexOf("0") === 0) {
      digits = digits.slice(1);
    }
    return digits.slice(0, 10);
  }

  function validateCustomerDetails() {
    var nameTrimmed = state.customerName.trim();
    var phoneDigits = sanitizeIndianPhone(state.customerPhone);
    var addressTrimmed = state.customerAddress.trim();

    var nameError = "";
    if (!nameTrimmed) {
      nameError = "Full name is required.";
    } else if (nameTrimmed.length < 2) {
      nameError = "Please enter at least 2 characters for your name.";
    }

    var phoneError = "";
    if (!phoneDigits) {
      phoneError = "10-digit Indian mobile number is required.";
    } else if (!/^[6-9]\d{9}$/.test(phoneDigits)) {
      phoneError = "Enter a valid 10-digit Indian mobile number (starts with 6–9).";
    }

    var addressError = "";
    if (!addressTrimmed) {
      addressError = "Delivery address is required.";
    } else if (addressTrimmed.length < 5) {
      addressError = "Please enter your full house/street, area, city, and pincode.";
    }

    return {
      isValid: !nameError && !phoneError && !addressError,
      nameError: nameError,
      phoneError: phoneError,
      addressError: addressError,
      phoneDigits: phoneDigits,
    };
  }

  function initStaticWhatsAppLinks() {
    if (heroStatCount) {
      heroStatCount.textContent = String(HERO_PRODUCTS.length);
    }
    if (heroChatWhatsApp) {
      heroChatWhatsApp.href = buildWhatsAppUrl(
        "Hello SHREEM, I would like to know more about your handcrafted herbal oils."
      );
    }
    if (upcomingNotifyWhatsApp) {
      upcomingNotifyWhatsApp.href = buildWhatsAppUrl(
        "Hello SHREEM, please notify me on WhatsApp when your upcoming herbal products are released."
      );
    }
    if (footerWhatsAppLink) {
      footerWhatsAppLink.href = buildWhatsAppUrl(
        "Hello SHREEM, I would like to get in touch regarding your herbal products."
      );
    }
    if (footerWhatsAppLabel) {
      footerWhatsAppLabel.textContent = "Contact on WhatsApp · " + WHATSAPP_DISPLAY;
    }
    if (drawerDeskNote) {
      drawerDeskNote.textContent = "WhatsApp Desk: " + WHATSAPP_DISPLAY;
    }
  }

  function applyHeroBottleTransforms() {
    if (!heroStageBottles) return;
    var buttons = heroStageBottles.querySelectorAll(".bottle-spotlight");
    var px = state.pointerOffset.x;
    var py = state.pointerOffset.y;

    buttons.forEach(function (btn, idx) {
      var id = btn.getAttribute("data-bottle-id");
      var isActive = id === state.heroActiveId;
      var dir = idx % 2 === 0 ? 1 : -1;
      var factorX = idx % 2 === 0 ? 0.6 : 0.5;
      var factorY = idx % 2 === 0 ? 0.6 : 0.5;
      var activeScale = idx % 2 === 0 ? "1.05" : "1.06";

      btn.classList.toggle("is-active", isActive);
      btn.style.transform =
        "translate3d(" +
        px * dir * factorX +
        "px, " +
        py * dir * factorY +
        "px, 0) scale(" +
        (isActive ? activeScale : "0.94") +
        ")";
    });
  }

  function buildHeroStage() {
    if (!heroStageTabs || !heroStageBottles || HERO_PRODUCTS.length === 0) return;

    heroStageTabs.innerHTML = "";
    heroStageBottles.innerHTML = "";

    HERO_PRODUCTS.forEach(function (product, idx) {
      var tab = document.createElement("button");
      tab.type = "button";
      tab.className = "seg-btn";
      tab.setAttribute("data-hero-select", product.id);
      tab.textContent = product.heroTabLabel || product.shortTitle || product.name;
      tab.addEventListener("click", function () {
        state.heroActiveId = product.id;
        renderHeroStage();
      });
      heroStageTabs.appendChild(tab);

      var bottleBtn = document.createElement("button");
      bottleBtn.type = "button";
      bottleBtn.className = "bottle-spotlight";
      bottleBtn.setAttribute("data-bottle-id", product.id);
      bottleBtn.setAttribute("aria-label", "Highlight " + product.name);
      if (idx === 0) {
        bottleBtn.id = "hero-bottle-hair";
      } else if (idx === 1) {
        bottleBtn.id = "hero-bottle-joint";
      }

      var floatClass = idx % 2 === 0 ? "bottle-float-a" : "bottle-float-b";
      var shadowClass = idx % 2 === 0 ? "shadow-pulse-a" : "shadow-pulse-b";
      var imgSizeClass = idx % 2 === 0 ? "bottle-img-hair" : "bottle-img-joint";

      bottleBtn.innerHTML =
        '<div class="' +
        floatClass +
        '">' +
        '  <img src="' +
        escapeHtml(product.image) +
        '" alt="' +
        escapeHtml(product.imageAlt || product.name) +
        '" referrerpolicy="no-referrer" class="bottle-img ' +
        imgSizeClass +
        '" />' +
        "</div>" +
        '<div class="bottle-shadow ' +
        shadowClass +
        '" aria-hidden="true"></div>';

      bottleBtn.addEventListener("click", function () {
        state.heroActiveId = product.id;
        renderHeroStage();
      });

      heroStageBottles.appendChild(bottleBtn);
    });

    var mist = document.createElement("div");
    mist.className = "stage-base-mist";
    mist.setAttribute("aria-hidden", "true");
    heroStageBottles.appendChild(mist);
  }

  function formatPriceHtml(product) {
    if (product.originalPrice && product.originalPrice > product.price) {
      return (
        '<s class="price-mrp-strike">₹' +
        escapeHtml(product.originalPrice) +
        "</s> ₹" +
        escapeHtml(product.price)
      );
    }
    return "₹" + escapeHtml(product.price);
  }

  function renderHeroStage() {
    var activeProduct = productById[state.heroActiveId] || HERO_PRODUCTS[0];
    if (!activeProduct) return;

    var shortLabel = activeProduct.shortTitle || activeProduct.name;
    stageProductTitle.textContent = shortLabel;
    stageProductVolume.textContent = activeProduct.volume;
    stageProductMrp.innerHTML = formatPriceHtml(activeProduct);
    stageIngredientsNote.textContent =
      activeProduct.ingredients.length + " whole botanical ingredients · Hand-bottled";
    stageAddBtn.textContent = "Add " + shortLabel + " to Order";

    heroStageTabs.querySelectorAll("[data-hero-select]").forEach(function (btn) {
      var id = btn.getAttribute("data-hero-select");
      var active = id === state.heroActiveId;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });

    applyHeroBottleTransforms();
  }

  function buildProductStageHtml(product) {
    if (Array.isArray(product.comboImages) && product.comboImages.length === 2) {
      return (
        '<div class="combo-stage-pair">' +
        '  <img src="' +
        escapeHtml(product.comboImages[0]) +
        '" alt="' +
        escapeHtml(product.imageAlt || product.name) +
        '" referrerpolicy="no-referrer" class="card-bottle-img" />' +
        '  <img src="' +
        escapeHtml(product.comboImages[1]) +
        '" alt="" referrerpolicy="no-referrer" class="card-bottle-img card-bottle-img-secondary" />' +
        "</div>"
      );
    }

    return (
      '<img src="' +
      escapeHtml(product.image) +
      '" alt="' +
      escapeHtml(product.imageAlt || product.name) +
      '" referrerpolicy="no-referrer" class="card-bottle-img" />'
    );
  }

  function buildDrawerThumbHtml(product, shortLabel) {
    if (Array.isArray(product.comboImages) && product.comboImages.length === 2) {
      return (
        '<div class="drawer-thumb-combo">' +
        '  <img src="' +
        escapeHtml(product.comboImages[0]) +
        '" alt="' +
        escapeHtml(shortLabel) +
        '" referrerpolicy="no-referrer" class="drawer-thumb-img" />' +
        '  <img src="' +
        escapeHtml(product.comboImages[1]) +
        '" alt="" referrerpolicy="no-referrer" class="drawer-thumb-img drawer-thumb-img-secondary" />' +
        "</div>"
      );
    }

    return (
      '<img src="' +
      escapeHtml(product.image) +
      '" alt="' +
      escapeHtml(shortLabel) +
      '" referrerpolicy="no-referrer" class="drawer-thumb-img" />'
    );
  }

  function renderProductCatalog() {
    if (!productGrid) return;
    productGrid.innerHTML = "";

    PRODUCT_LIST.forEach(function (product) {
      var card = document.createElement("article");
      card.className = "product-card" + (product.isCombo ? " product-card-featured" : "");

      var shortLabel = product.shortTitle || product.name;
      var botanicalNames = product.ingredients
        .map(function (item) {
          return escapeHtml(item.name);
        })
        .join(" · ");

      var savingsHtml = product.savingsText
        ? '<p class="product-savings tabular-nums">' + escapeHtml(product.savingsText) + "</p>"
        : "";

      var botanicalsTitle = product.isCombo
        ? "Included Formulations (21 Botanicals)"
        : "Key Botanicals (" + product.ingredients.length + ")";

      card.innerHTML =
        '<div class="product-card-stage">' +
        '  <div class="card-glow" aria-hidden="true"></div>' +
        buildProductStageHtml(product) +
        "</div>" +
        '<div class="product-card-body">' +
        "  <div>" +
        '    <div class="product-meta-row">' +
        "      <span>" +
        escapeHtml(product.subtitle) +
        "</span>" +
        '      <span class="tabular-nums meta-volume">' +
        escapeHtml(product.volume) +
        "</span>" +
        "    </div>" +
        '    <div class="product-title-row">' +
        '      <h3 class="product-title">' +
        escapeHtml(shortLabel) +
        "</h3>" +
        '      <p class="product-price tabular-nums">' +
        formatPriceHtml(product) +
        "</p>" +
        "    </div>" +
        savingsHtml +
        '    <p class="product-desc">' +
        escapeHtml(product.description) +
        "</p>" +
        '    <div class="product-botanicals">' +
        '      <div class="botanicals-header">' +
        '        <span class="botanicals-count">' +
        escapeHtml(botanicalsTitle) +
        "</span>" +
        '        <a href="#ingredients" class="text-link-gold" data-inspect-product="' +
        escapeHtml(product.id) +
        '">View Full Breakdown</a>' +
        "      </div>" +
        '      <p class="botanicals-list">' +
        botanicalNames +
        "</p>" +
        "    </div>" +
        "  </div>" +
        '  <div class="product-actions">' +
        '    <button type="button" class="btn btn-primary btn-sm flex-1" data-add-product="' +
        escapeHtml(product.id) +
        '">' +
        '      <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '        <path d="M5 12h14" /><path d="M12 5v14" />' +
        "      </svg>" +
        "      <span>Add to Order</span>" +
        "    </button>" +
        '    <button type="button" class="btn btn-outline btn-sm" data-direct-order="' +
        escapeHtml(product.id) +
        '">' +
        '      <svg class="icon icon-whatsapp" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '        <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />' +
        "      </svg>" +
        "      <span>Order Now</span>" +
        "    </button>" +
        "  </div>" +
        "</div>";

      var addBtn = card.querySelector("[data-add-product]");
      var defaultHtml = addBtn.innerHTML;
      var timerId = null;

      addBtn.addEventListener("click", function () {
        state.quantities[product.id] = (state.quantities[product.id] || 0) + 1;
        renderOrderState();

        addBtn.innerHTML =
          '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><span>Added to Order</span>';

        if (timerId) {
          window.clearTimeout(timerId);
        }
        timerId = window.setTimeout(function () {
          addBtn.innerHTML = defaultHtml;
        }, 1500);
      });

      var directOrderBtn = card.querySelector("[data-direct-order]");
      directOrderBtn.addEventListener("click", function () {
        state.quantities[product.id] = Math.max(1, state.quantities[product.id] || 0);
        openDrawer();
      });

      var inspectLink = card.querySelector("[data-inspect-product]");
      inspectLink.addEventListener("click", function () {
        state.ledgerProductId = product.isCombo && LEDGER_PRODUCTS[0] ? LEDGER_PRODUCTS[0].id : product.id;
        state.ledgerIngredientIndex = 0;
        renderIngredientLedger();
      });

      productGrid.appendChild(card);
    });
  }

  function buildLedgerTabs() {
    if (!ledgerTabs) return;
    ledgerTabs.innerHTML = "";

    LEDGER_PRODUCTS.forEach(function (product) {
      var tab = document.createElement("button");
      tab.type = "button";
      tab.className = "seg-btn";
      tab.setAttribute("data-ledger-product", product.id);
      tab.textContent =
        (product.shortTitle || product.name) + " (" + product.ingredients.length + ")";

      tab.addEventListener("click", function () {
        state.ledgerProductId = product.id;
        state.ledgerIngredientIndex = 0;
        renderIngredientLedger();
      });

      ledgerTabs.appendChild(tab);
    });
  }

  function renderIngredientLedger() {
    var product = productById[state.ledgerProductId] || LEDGER_PRODUCTS[0];
    if (!product) return;

    var ingredients = product.ingredients || [];
    if (state.ledgerIngredientIndex >= ingredients.length) {
      state.ledgerIngredientIndex = 0;
    }

    ledgerTabs.querySelectorAll("[data-ledger-product]").forEach(function (tab) {
      var id = tab.getAttribute("data-ledger-product");
      var active = id === product.id;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", active ? "true" : "false");
    });

    ingredientCardsGrid.innerHTML = "";
    ingredients.forEach(function (item, idx) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className =
        "ingredient-tile" + (idx === state.ledgerIngredientIndex ? " is-selected" : "");
      btn.innerHTML =
        '<span class="ingredient-num tabular-nums">' +
        padTwo(idx + 1) +
        '</span><span class="ingredient-name">' +
        escapeHtml(item.name) +
        "</span>";

      btn.addEventListener("click", function () {
        state.ledgerIngredientIndex = idx;
        renderIngredientLedger();
      });

      ingredientCardsGrid.appendChild(btn);
    });

    var current = ingredients[state.ledgerIngredientIndex] || { name: "", role: "" };
    detailProductName.textContent = product.name;
    detailCounter.textContent =
      padTwo(state.ledgerIngredientIndex + 1) + " / " + padTwo(ingredients.length);
    detailIngredientName.textContent = current.name;
    detailIngredientRole.textContent = current.role;
    detailRitualText.textContent = product.ritual || "";
  }

  function renderUpcomingCatalog() {
    if (!upcomingGrid) return;
    upcomingGrid.innerHTML = "";

    UPCOMING_LIST.forEach(function (item) {
      var card = document.createElement("div");
      card.className = "upcoming-card";

      var msg =
        item.whatsappMessage ||
        'Hello SHREEM, I am interested in the upcoming "' +
          item.name +
          '". Please let me know when it launches.';

      card.innerHTML =
        "<div>" +
        '  <div class="upcoming-meta">' +
        "    <span>" +
        escapeHtml(item.category) +
        "</span>" +
        '    <span aria-hidden="true">·</span>' +
        '    <span class="upcoming-eta">' +
        escapeHtml(item.eta) +
        "</span>" +
        "  </div>" +
        '  <h3 class="upcoming-card-title">' +
        escapeHtml(item.name) +
        "</h3>" +
        '  <p class="upcoming-card-body">' +
        escapeHtml(item.summary) +
        "</p>" +
        "</div>" +
        '<div class="upcoming-card-footer">' +
        '  <a href="' +
        buildWhatsAppUrl(msg) +
        '" target="_blank" rel="noopener noreferrer" class="upcoming-link">' +
        "    Ask About Early Access on WhatsApp" +
        "  </a>" +
        "</div>";

      upcomingGrid.appendChild(card);
    });
  }

  function buildOrderMessage() {
    var selected = PRODUCT_LIST.filter(function (p) {
      return (state.quantities[p.id] || 0) > 0;
    });

    if (selected.length === 0) {
      return "Please select at least one formulation or combo above and complete your delivery details to generate your WhatsApp order message.";
    }

    var totalAmount = 0;
    var lines = ["Hello SHREEM, I would like to place an order:", ""];

    selected.forEach(function (p) {
      var qty = state.quantities[p.id];
      var sub = p.price * qty;
      totalAmount += sub;
      lines.push("• " + p.name + " (" + p.volume + ") × " + qty + " = ₹" + sub);
    });

    lines.push("");
    lines.push("Total: ₹" + totalAmount);

    var nameTrimmed = state.customerName.trim();
    var phoneDigits = sanitizeIndianPhone(state.customerPhone);
    var addressTrimmed = state.customerAddress.trim();

    if (nameTrimmed || phoneDigits || addressTrimmed) {
      lines.push("");
      lines.push("Customer Details:");
      if (nameTrimmed) {
        lines.push("Name: " + nameTrimmed);
      }
      if (phoneDigits) {
        lines.push("Phone: +91 " + phoneDigits);
      }
      if (addressTrimmed) {
        lines.push("Delivery Address: " + addressTrimmed);
      }
    }

    return lines.join("\n");
  }

  function updateFieldFeedback(inputEl, errorEl, errorText, shouldShow) {
    if (!inputEl || !errorEl) return;
    if (shouldShow && errorText) {
      inputEl.classList.add("is-invalid");
      inputEl.setAttribute("aria-invalid", "true");
      errorEl.textContent = errorText;
      errorEl.hidden = false;
    } else {
      inputEl.classList.remove("is-invalid");
      inputEl.setAttribute("aria-invalid", "false");
      errorEl.textContent = "";
      errorEl.hidden = true;
    }
  }

  function renderOrderState() {
    var totalItems = 0;
    var totalAmount = 0;

    PRODUCT_LIST.forEach(function (p) {
      var qty = state.quantities[p.id] || 0;
      totalItems += qty;
      totalAmount += qty * p.price;
    });

    if (headerOrderLabel) {
      headerOrderLabel.textContent =
        totalItems > 0 ? "WhatsApp Order (" + totalItems + ")" : "Order on WhatsApp";
    }

    if (drawerItemsList) {
      drawerItemsList.innerHTML = "";
      PRODUCT_LIST.forEach(function (product) {
        var qty = state.quantities[product.id] || 0;
        var shortLabel = product.shortTitle || product.name;
        var rowSavings = product.savingsText
          ? '<p class="drawer-item-savings tabular-nums">' + escapeHtml(product.savingsText) + "</p>"
          : "";

        var row = document.createElement("div");
        row.className = "drawer-item-row";

        row.innerHTML =
          '<div class="drawer-item-info">' +
          '  <div class="drawer-thumb-box">' +
          buildDrawerThumbHtml(product, shortLabel) +
          "  </div>" +
          "  <div>" +
          '    <h3 class="drawer-item-title">' +
          escapeHtml(shortLabel) +
          "</h3>" +
          '    <p class="drawer-item-meta tabular-nums">' +
          escapeHtml(product.volume) +
          " · " +
          formatPriceHtml(product) +
          "</p>" +
          rowSavings +
          "  </div>" +
          "</div>" +
          '<div class="qty-stepper">' +
          '  <button type="button" class="step-btn" data-step="-1" data-product-id="' +
          escapeHtml(product.id) +
          '" ' +
          (qty === 0 ? "disabled" : "") +
          ' aria-label="Decrease ' +
          escapeHtml(shortLabel) +
          ' quantity">−</button>' +
          '  <span class="step-count tabular-nums">' +
          qty +
          "</span>" +
          '  <button type="button" class="step-btn" data-step="1" data-product-id="' +
          escapeHtml(product.id) +
          '" aria-label="Increase ' +
          escapeHtml(shortLabel) +
          ' quantity">+</button>' +
          "</div>";

        drawerItemsList.appendChild(row);
      });

      drawerItemsList.querySelectorAll(".step-btn").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var pid = btn.getAttribute("data-product-id");
          var delta = Number(btn.getAttribute("data-step"));
          state.quantities[pid] = Math.max(0, (state.quantities[pid] || 0) + delta);
          renderOrderState();
        });
      });
    }

    if (drawerBottleCount) {
      drawerBottleCount.textContent =
        totalItems + " " + (totalItems === 1 ? "item" : "items") + " selected";
    }
    if (drawerTotalAmount) {
      drawerTotalAmount.textContent = String(totalAmount);
    }

    var validation = validateCustomerDetails();

    updateFieldFeedback(
      customerNameInput,
      errorCustomerName,
      validation.nameError,
      state.touched.name || state.attemptedSubmit
    );
    updateFieldFeedback(
      customerPhoneInput,
      errorCustomerPhone,
      validation.phoneError,
      state.touched.phone || state.attemptedSubmit
    );
    updateFieldFeedback(
      customerAddressInput,
      errorCustomerAddress,
      validation.addressError,
      state.touched.address || state.attemptedSubmit
    );

    var msg = buildOrderMessage();
    if (drawerMessagePreview) {
      drawerMessagePreview.textContent = msg;
    }

    var isOrderReady = totalItems > 0 && validation.isValid;

    if (copyMessageBtn) {
      copyMessageBtn.disabled = !isOrderReady;
    }

    if (drawerGateHint) {
      if (isOrderReady) {
        drawerGateHint.hidden = true;
      } else {
        drawerGateHint.hidden = false;
        drawerGateHint.textContent =
          totalItems === 0
            ? "Select at least 1 product above and enter your full name, 10-digit mobile number, and delivery address."
            : "Enter your full name, a valid 10-digit Indian mobile number, and delivery address to order on WhatsApp.";
      }
    }

    if (drawerSendWhatsApp) {
      if (isOrderReady) {
        drawerSendWhatsApp.href = buildWhatsAppUrl(msg);
        drawerSendWhatsApp.setAttribute("target", "_blank");
        drawerSendWhatsApp.setAttribute("rel", "noopener noreferrer");
        drawerSendWhatsApp.setAttribute("aria-disabled", "false");
        drawerSendWhatsApp.setAttribute("tabindex", "0");
        drawerSendWhatsApp.classList.remove("is-disabled");
      } else {
        drawerSendWhatsApp.href = "#whatsapp-order-form";
        drawerSendWhatsApp.removeAttribute("target");
        drawerSendWhatsApp.removeAttribute("rel");
        drawerSendWhatsApp.setAttribute("aria-disabled", "true");
        drawerSendWhatsApp.setAttribute("tabindex", "-1");
        drawerSendWhatsApp.classList.add("is-disabled");
      }
    }
  }

  function focusFirstMissingRequirement() {
    var totalItems = 0;
    PRODUCT_LIST.forEach(function (p) {
      totalItems += state.quantities[p.id] || 0;
    });

    var validation = validateCustomerDetails();
    if (validation.nameError && customerNameInput) {
      customerNameInput.focus();
      return;
    }
    if (validation.phoneError && customerPhoneInput) {
      customerPhoneInput.focus();
      return;
    }
    if (validation.addressError && customerAddressInput) {
      customerAddressInput.focus();
      return;
    }
    if (totalItems === 0 && drawerItemsList) {
      var firstPlus = drawerItemsList.querySelector('[data-step="1"]');
      if (firstPlus) firstPlus.focus();
    }
  }

  function openDrawer() {
    if (!drawer) return;
    drawer.hidden = false;
    document.body.style.overflow = "hidden";
    renderOrderState();
  }

  function closeDrawer() {
    if (!drawer) return;
    drawer.hidden = true;
    document.body.style.overflow = "";
  }

  // Hero Stage Interactions
  if (heroStage) {
    heroStage.addEventListener("mousemove", function (e) {
      var rect = heroStage.getBoundingClientRect();
      var nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      var ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      state.pointerOffset = { x: nx * 8, y: ny * 6 };
      applyHeroBottleTransforms();
    });

    heroStage.addEventListener("mouseleave", function () {
      state.pointerOffset = { x: 0, y: 0 };
      applyHeroBottleTransforms();
    });
  }

  if (stageAddBtn) {
    stageAddBtn.addEventListener("click", function () {
      var id = state.heroActiveId;
      if (id) {
        state.quantities[id] = Math.max(1, state.quantities[id] || 0);
      }
      openDrawer();
    });
  }

  // Drawer Events
  if (headerOrderBtn) {
    headerOrderBtn.addEventListener("click", openDrawer);
  }
  if (drawerCloseBtn) {
    drawerCloseBtn.addEventListener("click", closeDrawer);
  }

  if (drawer) {
    drawer.addEventListener("click", function (e) {
      if (e.target === drawer) {
        closeDrawer();
      }
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && drawer && !drawer.hidden) {
      closeDrawer();
    }
  });

  if (customerNameInput) {
    customerNameInput.addEventListener("input", function (e) {
      state.customerName = e.target.value;
      renderOrderState();
    });
    customerNameInput.addEventListener("blur", function () {
      state.touched.name = true;
      renderOrderState();
    });
  }

  if (customerPhoneInput) {
    customerPhoneInput.addEventListener("input", function (e) {
      var clean = sanitizeIndianPhone(e.target.value);
      if (e.target.value !== clean) {
        e.target.value = clean;
      }
      state.customerPhone = clean;
      renderOrderState();
    });
    customerPhoneInput.addEventListener("blur", function () {
      state.touched.phone = true;
      renderOrderState();
    });
  }

  if (customerAddressInput) {
    customerAddressInput.addEventListener("input", function (e) {
      state.customerAddress = e.target.value;
      renderOrderState();
    });
    customerAddressInput.addEventListener("blur", function () {
      state.touched.address = true;
      renderOrderState();
    });
  }

  if (drawerSendWhatsApp) {
    drawerSendWhatsApp.addEventListener("click", function (e) {
      var totalItems = 0;
      PRODUCT_LIST.forEach(function (p) {
        totalItems += state.quantities[p.id] || 0;
      });
      var validation = validateCustomerDetails();
      if (totalItems === 0 || !validation.isValid) {
        e.preventDefault();
        state.attemptedSubmit = true;
        renderOrderState();
        focusFirstMissingRequirement();
      }
    });
  }

  if (orderForm) {
    orderForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var totalItems = 0;
      PRODUCT_LIST.forEach(function (p) {
        totalItems += state.quantities[p.id] || 0;
      });
      var validation = validateCustomerDetails();
      if (totalItems === 0 || !validation.isValid) {
        state.attemptedSubmit = true;
        renderOrderState();
        focusFirstMissingRequirement();
        return;
      }
      if (drawerSendWhatsApp) {
        drawerSendWhatsApp.click();
      }
    });
  }

  if (copyMessageBtn) {
    copyMessageBtn.addEventListener("click", function () {
      var totalItems = 0;
      PRODUCT_LIST.forEach(function (p) {
        totalItems += state.quantities[p.id] || 0;
      });
      var validation = validateCustomerDetails();
      if (totalItems === 0 || !validation.isValid) {
        state.attemptedSubmit = true;
        renderOrderState();
        focusFirstMissingRequirement();
        return;
      }
      var text = buildOrderMessage();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          copyBtnLabel.textContent = "Copied";
          window.setTimeout(function () {
            copyBtnLabel.textContent = "Copy Text";
          }, 1800);
        });
      }
    });
  }

  // Initial Render
  initStaticWhatsAppLinks();
  buildHeroStage();
  renderHeroStage();
  renderProductCatalog();
  buildLedgerTabs();
  renderIngredientLedger();
  renderUpcomingCatalog();
  renderOrderState();
})();
