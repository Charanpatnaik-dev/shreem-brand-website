(function () {
  var WHATSAPP_PHONE = "919059090627";

  var PRODUCTS = {
    "hair-oil": {
      id: "hair-oil",
      name: "SHREEM Herbal Hair Oil",
      shortTitle: "Herbal Hair Oil",
      mrp: 270,
      volume: "100 mL",
      cutoutImage: "./assets/cutouts/hair-oil-v3.png",
      ritual:
        "Warm a small amount between your palms, massage gently into the scalp for five minutes, and leave overnight or for two hours before washing.",
      ingredients: [
        {
          name: "Coconut Oil",
          role: "Deep-conditioning base that penetrates the hair shaft to reduce dryness.",
        },
        {
          name: "Sesame Oil",
          role: "Traditional nourishing carrier rich in natural lipids for scalp comfort.",
        },
        {
          name: "Mandaram",
          role: "Hibiscus petals traditionally steeped to support strength and natural luster.",
        },
        {
          name: "Amla",
          role: "Indian gooseberry prized for fortifying hair follicles from root to tip.",
        },
        {
          name: "Aloe Vera",
          role: "Soothing botanical extract that balances scalp moisture naturally.",
        },
        {
          name: "Fenugreek Seeds",
          role: "Protein-rich seeds steeped to soften strands and ease tangling.",
        },
        {
          name: "Rosemary",
          role: "Aromatic herb known to invigorate the scalp during massage.",
        },
        {
          name: "Neem Leaves",
          role: "Purifying botanical leaves that help keep the scalp clean and calm.",
        },
        {
          name: "Flaxseeds",
          role: "Omega-dense seeds that impart smooth texture and natural bounce.",
        },
      ],
    },
    "joint-pain-oil": {
      id: "joint-pain-oil",
      name: "SHREEM Herbal Joint Pain Relief Oil",
      shortTitle: "Joint Pain Relief Oil",
      mrp: 240,
      volume: "50 mL",
      cutoutImage: "./assets/cutouts/joint-pain-oil-v3.png",
      ritual:
        "Spray or apply directly over the affected joint or muscle area and massage in slow circular strokes until absorbed.",
      ingredients: [
        {
          name: "Sesame Oil",
          role: "Classic Ayurvedic warming base designed for deep tissue massage.",
        },
        {
          name: "Almond Oil",
          role: "Lightweight emollient that helps the blend glide smoothly over skin.",
        },
        {
          name: "Coconut Oil",
          role: "Stabilizing natural carrier that aids clean absorption without stickiness.",
        },
        {
          name: "Turmeric",
          role: "Golden rhizome valued in traditional care for soothing stiff joints.",
        },
        {
          name: "Aloe Vera",
          role: "Calming botanical base that keeps massaged skin supple.",
        },
        {
          name: "Ginger",
          role: "Warming root that brings gentle heat to tired muscles and joints.",
        },
        {
          name: "Fenugreek",
          role: "Traditional botanical seed used to comfort overworked limbs.",
        },
        {
          name: "Rosemary",
          role: "Crisp herbal infusion that refreshes fatigued areas.",
        },
        {
          name: "Neem",
          role: "Time-tested purifying leaf supporting balanced topical care.",
        },
        {
          name: "Clove",
          role: "Aromatic bud offering concentrated warmth to targeted areas.",
        },
        {
          name: "Eucalyptus",
          role: "Cooling-yet-penetrating botanical leaf for brisk relief.",
        },
        {
          name: "Peppermint",
          role: "Clean mentholated finish that cools and relaxes surface tension.",
        },
      ],
    },
  };

  var state = {
    heroActiveId: "hair-oil",
    ledgerProductId: "hair-oil",
    ledgerIngredientIndex: 0,
    quantities: {
      "hair-oil": 0,
      "joint-pain-oil": 0,
    },
    customerName: "",
    customerCity: "",
    pointerOffset: { x: 0, y: 0 },
  };

  // DOM Elements
  var headerOrderBtn = document.getElementById("header-order-btn");
  var headerOrderLabel = document.getElementById("header-order-label");

  var heroStage = document.getElementById("hero-stage");
  var heroBottleHair = document.getElementById("hero-bottle-hair");
  var heroBottleJoint = document.getElementById("hero-bottle-joint");
  var stageProductTitle = document.getElementById("stage-product-title");
  var stageProductVolume = document.getElementById("stage-product-volume");
  var stageProductMrp = document.getElementById("stage-product-mrp");
  var stageIngredientsNote = document.getElementById("stage-ingredients-note");
  var stageAddBtn = document.getElementById("stage-add-btn");
  var heroSelectBtns = document.querySelectorAll("[data-hero-select]");

  var catalogAddBtns = document.querySelectorAll("[data-add-product]");
  var inspectLinks = document.querySelectorAll("[data-inspect-product]");

  var ledgerTabs = document.querySelectorAll("[data-ledger-product]");
  var ingredientCardsGrid = document.getElementById("ingredient-cards-grid");
  var detailProductName = document.getElementById("detail-product-name");
  var detailCounter = document.getElementById("detail-counter");
  var detailIngredientName = document.getElementById("detail-ingredient-name");
  var detailIngredientRole = document.getElementById("detail-ingredient-role");
  var detailRitualText = document.getElementById("detail-ritual-text");

  var drawer = document.getElementById("whatsapp-drawer");
  var drawerCloseBtn = document.getElementById("drawer-close-btn");
  var drawerItemsList = document.getElementById("drawer-items-list");
  var customerNameInput = document.getElementById("wa-customer-name");
  var customerCityInput = document.getElementById("wa-customer-city");
  var copyMessageBtn = document.getElementById("copy-message-btn");
  var copyBtnLabel = document.getElementById("copy-btn-label");
  var drawerMessagePreview = document.getElementById("drawer-message-preview");
  var drawerBottleCount = document.getElementById("drawer-bottle-count");
  var drawerTotalAmount = document.getElementById("drawer-total-amount");
  var drawerSendWhatsApp = document.getElementById("drawer-send-whatsapp");

  function padTwo(num) {
    return num < 10 ? "0" + num : String(num);
  }

  function buildWhatsAppUrl(message) {
    return "https://wa.me/" + WHATSAPP_PHONE + "?text=" + encodeURIComponent(message);
  }

  function applyHeroBottleTransforms() {
    var isHair = state.heroActiveId === "hair-oil";
    var px = state.pointerOffset.x;
    var py = state.pointerOffset.y;

    if (heroBottleHair) {
      heroBottleHair.classList.toggle("is-active", isHair);
      heroBottleHair.style.transform =
        "translate3d(" +
        px * 0.6 +
        "px, " +
        py * 0.6 +
        "px, 0) scale(" +
        (isHair ? "1.05" : "0.94") +
        ")";
    }

    if (heroBottleJoint) {
      heroBottleJoint.classList.toggle("is-active", !isHair);
      heroBottleJoint.style.transform =
        "translate3d(" +
        px * -0.5 +
        "px, " +
        py * -0.5 +
        "px, 0) scale(" +
        (!isHair ? "1.06" : "0.94") +
        ")";
    }
  }

  function renderHeroStage() {
    var activeProduct = PRODUCTS[state.heroActiveId];
    stageProductTitle.textContent = activeProduct.shortTitle;
    stageProductVolume.textContent = activeProduct.volume;
    stageProductMrp.textContent = "₹" + activeProduct.mrp + " MRP";
    stageIngredientsNote.textContent =
      activeProduct.ingredients.length + " whole botanical ingredients · Hand-bottled";
    stageAddBtn.textContent = "Add " + activeProduct.shortTitle + " to Order";

    heroSelectBtns.forEach(function (btn) {
      var id = btn.getAttribute("data-hero-select");
      var active = id === state.heroActiveId;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });

    applyHeroBottleTransforms();
  }

  function renderIngredientLedger() {
    var product = PRODUCTS[state.ledgerProductId];
    var ingredients = product.ingredients;
    if (state.ledgerIngredientIndex >= ingredients.length) {
      state.ledgerIngredientIndex = 0;
    }

    ledgerTabs.forEach(function (tab) {
      var id = tab.getAttribute("data-ledger-product");
      var active = id === state.ledgerProductId;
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
        item.name +
        "</span>";

      btn.addEventListener("click", function () {
        state.ledgerIngredientIndex = idx;
        renderIngredientLedger();
      });

      ingredientCardsGrid.appendChild(btn);
    });

    var current = ingredients[state.ledgerIngredientIndex];
    detailProductName.textContent = product.name;
    detailCounter.textContent =
      padTwo(state.ledgerIngredientIndex + 1) + " / " + padTwo(ingredients.length);
    detailIngredientName.textContent = current.name;
    detailIngredientRole.textContent = current.role;
    detailRitualText.textContent = product.ritual;
  }

  function buildOrderMessage() {
    var keys = ["hair-oil", "joint-pain-oil"];
    var selected = keys.filter(function (id) {
      return state.quantities[id] > 0;
    });

    if (selected.length === 0) {
      return "Hello SHREEM, I would like to inquire about ordering your handcrafted herbal oils.";
    }

    var totalAmount = 0;
    var lines = ["Hello SHREEM, I would like to place an order:", ""];

    selected.forEach(function (id) {
      var p = PRODUCTS[id];
      var qty = state.quantities[id];
      var sub = p.mrp * qty;
      totalAmount += sub;
      lines.push("• " + p.name + " (" + p.volume + ") × " + qty + " = ₹" + sub);
    });

    lines.push("");
    lines.push("Total MRP: ₹" + totalAmount);

    if (state.customerName.trim()) {
      lines.push("Name: " + state.customerName.trim());
    }
    if (state.customerCity.trim()) {
      lines.push("Delivery City / Address: " + state.customerCity.trim());
    }

    return lines.join("\n");
  }

  function renderOrderState() {
    var totalBottles = state.quantities["hair-oil"] + state.quantities["joint-pain-oil"];
    var totalAmount =
      state.quantities["hair-oil"] * PRODUCTS["hair-oil"].mrp +
      state.quantities["joint-pain-oil"] * PRODUCTS["joint-pain-oil"].mrp;

    headerOrderLabel.textContent =
      totalBottles > 0 ? "WhatsApp Order (" + totalBottles + ")" : "Order on WhatsApp";

    drawerItemsList.innerHTML = "";
    ["hair-oil", "joint-pain-oil"].forEach(function (id) {
      var product = PRODUCTS[id];
      var qty = state.quantities[id];

      var row = document.createElement("div");
      row.className = "drawer-item-row";

      row.innerHTML =
        '<div class="drawer-item-info">' +
        '  <div class="drawer-thumb-box">' +
        '    <img src="' +
        product.cutoutImage +
        '" alt="' +
        product.shortTitle +
        '" referrerpolicy="no-referrer" class="drawer-thumb-img" />' +
        "  </div>" +
        "  <div>" +
        '    <h3 class="drawer-item-title">' +
        product.shortTitle +
        "</h3>" +
        '    <p class="drawer-item-meta tabular-nums">' +
        product.volume +
        " · ₹" +
        product.mrp +
        " MRP</p>" +
        "  </div>" +
        "</div>" +
        '<div class="qty-stepper">' +
        '  <button type="button" class="step-btn" data-step="-1" data-product-id="' +
        id +
        '" ' +
        (qty === 0 ? "disabled" : "") +
        ' aria-label="Decrease ' +
        product.shortTitle +
        ' quantity">−</button>' +
        '  <span class="step-count tabular-nums">' +
        qty +
        "</span>" +
        '  <button type="button" class="step-btn" data-step="1" data-product-id="' +
        id +
        '" aria-label="Increase ' +
        product.shortTitle +
        ' quantity">+</button>' +
        "</div>";

      drawerItemsList.appendChild(row);
    });

    drawerItemsList.querySelectorAll(".step-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var pid = btn.getAttribute("data-product-id");
        var delta = Number(btn.getAttribute("data-step"));
        state.quantities[pid] = Math.max(0, state.quantities[pid] + delta);
        renderOrderState();
      });
    });

    drawerBottleCount.textContent =
      totalBottles + " " + (totalBottles === 1 ? "bottle" : "bottles") + " selected";
    drawerTotalAmount.textContent = String(totalAmount);

    var msg = buildOrderMessage();
    drawerMessagePreview.textContent = msg;
    drawerSendWhatsApp.href = buildWhatsAppUrl(msg);
  }

  function openDrawer() {
    drawer.hidden = false;
    document.body.style.overflow = "hidden";
    renderOrderState();
  }

  function closeDrawer() {
    drawer.hidden = true;
    document.body.style.overflow = "";
  }

  // Hero Stage Events
  heroSelectBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      state.heroActiveId = btn.getAttribute("data-hero-select");
      renderHeroStage();
    });
  });

  heroBottleHair.addEventListener("click", function () {
    state.heroActiveId = "hair-oil";
    renderHeroStage();
  });

  heroBottleJoint.addEventListener("click", function () {
    state.heroActiveId = "joint-pain-oil";
    renderHeroStage();
  });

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

  stageAddBtn.addEventListener("click", function () {
    var id = state.heroActiveId;
    state.quantities[id] = Math.max(1, state.quantities[id]);
    openDrawer();
  });

  // Product Catalog Add Buttons
  catalogAddBtns.forEach(function (btn) {
    var defaultHtml = btn.innerHTML;
    var timerId = null;

    btn.addEventListener("click", function () {
      var id = btn.getAttribute("data-add-product");
      state.quantities[id] += 1;
      renderOrderState();

      btn.innerHTML =
        '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><span>Added to Order</span>';

      if (timerId) {
        window.clearTimeout(timerId);
      }
      timerId = window.setTimeout(function () {
        btn.innerHTML = defaultHtml;
      }, 1500);
    });
  });

  // Product Breakdown Links
  inspectLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      state.ledgerProductId = link.getAttribute("data-inspect-product");
      state.ledgerIngredientIndex = 0;
      renderIngredientLedger();
    });
  });

  // Ledger Tabs
  ledgerTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      state.ledgerProductId = tab.getAttribute("data-ledger-product");
      state.ledgerIngredientIndex = 0;
      renderIngredientLedger();
    });
  });

  // Drawer Events
  headerOrderBtn.addEventListener("click", openDrawer);
  drawerCloseBtn.addEventListener("click", closeDrawer);

  drawer.addEventListener("click", function (e) {
    if (e.target === drawer) {
      closeDrawer();
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !drawer.hidden) {
      closeDrawer();
    }
  });

  customerNameInput.addEventListener("input", function (e) {
    state.customerName = e.target.value;
    renderOrderState();
  });

  customerCityInput.addEventListener("input", function (e) {
    state.customerCity = e.target.value;
    renderOrderState();
  });

  copyMessageBtn.addEventListener("click", function () {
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

  // Initial Render
  renderHeroStage();
  renderIngredientLedger();
  renderOrderState();
})();
