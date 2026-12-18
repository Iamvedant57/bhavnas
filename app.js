(() => {
  const WHATSAPP_NUMBER = "919823607753";

  const CATEGORIES = [
    { id: "all", label: "All Products" },
    { id: "signature-cakes", label: "Signature Cakes" },
    { id: "designer-cakes", label: "Designer & Bento" },
    { id: "pastries", label: "Pastries & Desserts" },
    { id: "cookies-toast", label: "Cookies & Toast" },
    { id: "pizza-snacks", label: "Pizza & Snacks" },
    { id: "party-breads", label: "Party & Breads" }
  ];

  const PRODUCTS = [
    {
      id: "lotus-biscoff-cake",
      name: "Lotus Biscoff Celebration Cake",
      category: "signature-cakes",
      badge: "Best Seller",
      rating: 4.9,
      reviews: 64,
      popularity: 100,
      image: "assets/images/biscoff-cake.jpg",
      variants: [
        { label: "500g", price: 549 },
        { label: "1 kg", price: 999 }
      ]
    },
    {
      id: "panda-birthday-cake",
      name: "Panda Theme Birthday Cake",
      category: "designer-cakes",
      badge: "Kids Favourite",
      rating: 4.9,
      reviews: 41,
      popularity: 95,
      image: "assets/images/panda-cake.jpg",
      variants: [
        { label: "500g", price: 499 },
        { label: "1 kg", price: 949 }
      ]
    },
    {
      id: "choco-truffle-pastry",
      name: "Belgian Chocolate Pastry Box",
      category: "pastries",
      badge: "Fresh Daily",
      rating: 4.9,
      reviews: 52,
      popularity: 94,
      image: "assets/images/photo-5.jpg",
      variants: [
        { label: "2 Pcs", price: 130 },
        { label: "6 Pcs Box", price: 360 }
      ]
    },
    {
      id: "photo-designer-cake",
      name: "Custom Photo Designer Cake",
      category: "designer-cakes",
      badge: "100% Pure Veg",
      rating: 5.0,
      reviews: 38,
      popularity: 92,
      image: "assets/images/photo-6.jpg",
      variants: [
        { label: "500g", price: 599 },
        { label: "1 kg", price: 1099 }
      ]
    },
    {
      id: "choco-drip-bento",
      name: "Chocolate Drip Heart Bento Cake",
      category: "designer-cakes",
      badge: "Trending",
      rating: 4.8,
      reviews: 29,
      popularity: 90,
      image: "assets/images/choco-drip-cake.jpg",
      variants: [
        { label: "350g Bento", price: 349 },
        { label: "500g", price: 449 }
      ]
    },
    {
      id: "peach-heart-bento",
      name: "Butterscotch Heart Bento Cake",
      category: "signature-cakes",
      badge: "100% Pure Veg",
      rating: 4.9,
      reviews: 24,
      popularity: 86,
      image: "assets/images/peach-heart-cake.jpg",
      variants: [
        { label: "350g Bento", price: 329 },
        { label: "500g", price: 429 }
      ]
    },
    {
      id: "matilda-cake-tub",
      name: "Viral Matilda Chocolate Cake",
      category: "pastries",
      badge: "₹99 Special",
      rating: 4.9,
      reviews: 47,
      popularity: 97,
      image: "assets/images/cake-showcase.jpg",
      variants: [
        { label: "Single Tub", price: 99 },
        { label: "500g Cake", price: 449 }
      ]
    },
    {
      id: "paneer-cheese-pizza",
      name: "Fresh Paneer & Veggie Pizza",
      category: "pizza-snacks",
      badge: "Hot & Fresh",
      rating: 4.8,
      reviews: 33,
      popularity: 88,
      image: "assets/images/pizza.jpg?v=2",
      variants: [
        { label: "Regular (7\")", price: 149 },
        { label: "Medium (9\")", price: 229 }
      ]
    },
    {
      id: "assorted-cookie-tubs",
      name: "Bhavna's Bakery Cookie Tubs",
      category: "cookies-toast",
      badge: "Crispy",
      rating: 4.9,
      reviews: 36,
      popularity: 85,
      image: "assets/images/cookie-tubs.jpg",
      variants: [
        { label: "1 Tub (250g)", price: 120 },
        { label: "Combo of 3", price: 330 }
      ]
    },
    {
      id: "aata-milk-toast",
      name: "Aata & Milk Crispy Toast Pack",
      category: "cookies-toast",
      badge: "Daily Bake",
      rating: 4.8,
      reviews: 27,
      popularity: 80,
      image: "assets/images/toast-boxes.jpg?v=2",
      variants: [
        { label: "1 Box", price: 65 },
        { label: "Combo (2 Boxes)", price: 120 }
      ]
    },
    {
      id: "rabadi-malai-cake",
      name: "Royal Rabadi Malai Cake",
      category: "signature-cakes",
      badge: "Amravati Hit",
      rating: 4.9,
      reviews: 31,
      popularity: 89,
      image: "assets/images/hero-banner.jpg",
      variants: [
        { label: "500g", price: 499 },
        { label: "1 kg", price: 929 }
      ]
    },
    {
      id: "bhaji-pav-party-pack",
      name: "Bhaji Pav & Party Celebration Kit",
      category: "party-breads",
      badge: "Party Pack",
      rating: 4.8,
      reviews: 19,
      popularity: 76,
      image: "assets/images/bakery-shelves.jpg",
      variants: [
        { label: "Pav Pack", price: 60 },
        { label: "Party Props Kit", price: 249 }
      ]
    }
  ];

  // State
  let selectedCategory = "all";
  let maxPrice = 1200;
  let searchQuery = "";
  let sortBy = "popular";
  const selectedVariantIdx = {};
  PRODUCTS.forEach((p) => {
    selectedVariantIdx[p.id] = 0;
  });

  let cart = loadCart();
  let lastWhatsAppMessage = "";

  // DOM References
  const categoryListEl = document.getElementById("categoryList");
  const priceRangeEl = document.getElementById("priceRangeInput");
  const priceReadoutEl = document.getElementById("priceReadout");
  const resetFiltersBtn = document.getElementById("resetFiltersBtn");
  const emptyResetBtn = document.getElementById("emptyResetBtn");
  const searchInputEl = document.getElementById("catalogSearchInput");
  const sortSelectEl = document.getElementById("sortSelect");
  const productsGridEl = document.getElementById("productsGrid");
  const resultsCountEl = document.getElementById("resultsCount");
  const emptyStateEl = document.getElementById("emptyState");

  const cartDrawer = document.getElementById("cartDrawer");
  const cartBackdrop = document.getElementById("cartBackdrop");
  const cartEmptyState = document.getElementById("cartEmptyState");
  const cartItemsList = document.getElementById("cartItemsList");
  const checkoutForm = document.getElementById("whatsappCheckoutForm");
  const cartSubtotalEl = document.getElementById("cartSubtotal");
  const deliveryAddressRow = document.getElementById("deliveryAddressRow");
  const custAddressInput = document.getElementById("custAddress");
  const orderSentPreview = document.getElementById("orderSentPreview");
  const reopenWhatsappLink = document.getElementById("reopenWhatsappLink");
  const copyOrderMsgBtn = document.getElementById("copyOrderMsgBtn");

  const customCakeModal = document.getElementById("customCakeModal");
  const customCakeForm = document.getElementById("customCakeForm");

  const toastBanner = document.getElementById("toastBanner");
  const toastText = document.getElementById("toastText");
  let toastTimeout = null;

  function loadCart() {
    try {
      const raw = localStorage.getItem("bhavnas_cake_cart_v1");
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem("bhavnas_cake_cart_v1", JSON.stringify(cart));
    } catch {
      // Ignore storage quota issues
    }
  }

  function getCategoryCount(catId) {
    if (catId === "all") return PRODUCTS.length;
    return PRODUCTS.filter((p) => p.category === catId).length;
  }

  function renderCategories() {
    categoryListEl.innerHTML = CATEGORIES.map((cat) => {
      const activeClass = cat.id === selectedCategory ? "active" : "";
      return `
        <li>
          <button type="button" class="category-btn ${activeClass}" data-cat="${cat.id}">
            <span>${cat.label}</span>
            <span class="cat-count">${getCategoryCount(cat.id)}</span>
          </button>
        </li>
      `;
    }).join("");

    categoryListEl.querySelectorAll(".category-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedCategory = btn.dataset.cat;
        renderCategories();
        renderProducts();
      });
    });
  }

  function getFilteredProducts() {
    const q = searchQuery.trim().toLowerCase();
    let list = PRODUCTS.filter((product) => {
      const matchesCat = selectedCategory === "all" || product.category === selectedCategory;
      const basePrice = product.variants[selectedVariantIdx[product.id]].price;
      const matchesPrice = basePrice <= maxPrice;
      const matchesQuery =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.badge.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q);
      return matchesCat && matchesPrice && matchesQuery;
    });

    if (sortBy === "price-asc") {
      list.sort(
        (a, b) =>
          a.variants[selectedVariantIdx[a.id]].price - b.variants[selectedVariantIdx[b.id]].price
      );
    } else if (sortBy === "price-desc") {
      list.sort(
        (a, b) =>
          b.variants[selectedVariantIdx[b.id]].price - a.variants[selectedVariantIdx[a.id]].price
      );
    } else if (sortBy === "rating") {
      list.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
    } else {
      list.sort((a, b) => b.popularity - a.popularity);
    }

    return list;
  }

  function renderProducts() {
    const items = getFilteredProducts();
    resultsCountEl.textContent =
      items.length === PRODUCTS.length
        ? `Showing 1–${items.length} of ${PRODUCTS.length} results`
        : `Showing ${items.length} of ${PRODUCTS.length} results`;

    if (items.length === 0) {
      productsGridEl.innerHTML = "";
      emptyStateEl.classList.remove("hidden");
      return;
    }

    emptyStateEl.classList.add("hidden");
    productsGridEl.innerHTML = items
      .map((product) => {
        const vIdx = selectedVariantIdx[product.id] || 0;
        const activeVariant = product.variants[vIdx];
        const variantButtons = product.variants
          .map(
            (v, idx) => `
            <button type="button" class="variant-pill ${idx === vIdx ? "active" : ""}" data-id="${product.id}" data-vidx="${idx}">
              ${v.label}
            </button>`
          )
          .join("");

        return `
          <article class="product-card">
            <div class="product-media">
              <img src="${product.image}" alt="${product.name}" loading="lazy" />
              <span class="product-badge">${product.badge}</span>
              <span class="product-veg-tag" title="100% Pure Veg"><span></span></span>
            </div>
            <div class="product-body">
              <h3 class="product-title">${product.name}</h3>
              <div class="product-rating">
                <span class="stars" aria-hidden="true">★★★★★</span>
                <span>${product.rating.toFixed(1)} (${product.reviews})</span>
              </div>
              <div class="variant-pills">${variantButtons}</div>
              <div class="product-price-row">
                <span class="product-price">₹${activeVariant.price}</span>
                <span class="product-unit-note">${activeVariant.label}</span>
              </div>
              <div class="product-actions-row">
                <button type="button" class="add-to-cart-btn" data-add-id="${product.id}">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <circle cx="9" cy="21" r="1" />
                    <circle cx="20" cy="21" r="1" />
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                  </svg>
                  <span>Add to Cart</span>
                </button>
                <button type="button" class="quick-wa-btn" data-wa-id="${product.id}" title="Quick Order this item on WhatsApp" aria-label="Quick Order ${product.name} on WhatsApp">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 14.11c-.24.68-1.42 1.3-1.95 1.38-.5.08-1.14.11-1.84-.11-.43-.14-.98-.32-1.69-.63-2.98-1.29-4.92-4.29-5.07-4.49-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.59-.37.79-.37.2 0 .39 0 .56.01.18.01.42-.07.66.5.24.59.82 2.02.89 2.17.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.44.52-.15.15-.3.31-.13.61.17.3.76 1.26 1.64 2.04 1.13 1.01 2.08 1.32 2.38 1.47.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.72.81 2.02.96.3.15.49.22.56.35.07.13.07.73-.17 1.41z" />
                  </svg>
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    // Bind variant selection
    productsGridEl.querySelectorAll(".variant-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        const id = pill.dataset.id;
        selectedVariantIdx[id] = Number(pill.dataset.vidx);
        renderProducts();
      });
    });

    // Bind Add to Cart
    productsGridEl.querySelectorAll("[data-add-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        addToCart(btn.dataset.addId);
      });
    });

    // Bind Quick WhatsApp Order (adds item & opens cart drawer ready to send, or instant message)
    productsGridEl.querySelectorAll("[data-wa-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        addToCart(btn.dataset.waId, true);
      });
    });
  }

  function addToCart(productId, openDrawerImmediately = false) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;
    const variant = product.variants[selectedVariantIdx[productId] || 0];
    const key = `${product.id}::${variant.label}`;

    const existing = cart.find((item) => item.key === key);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({
        key,
        id: product.id,
        name: product.name,
        variant: variant.label,
        price: variant.price,
        image: product.image,
        qty: 1
      });
    }

    saveCart();
    renderCart();
    if (openDrawerImmediately) {
      openCartDrawer();
    } else {
      showToast(`${product.name} (${variant.label}) added to order`);
    }
  }

  function updateCartQty(key, delta) {
    const idx = cart.findIndex((i) => i.key === key);
    if (idx === -1) return;
    cart[idx].qty += delta;
    if (cart[idx].qty <= 0) {
      cart.splice(idx, 1);
    }
    saveCart();
    renderCart();
  }

  function updateCartBadges() {
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    ["heroCartCount", "barCartCount", "fabCartCount"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.textContent = String(totalCount);
    });
  }

  function renderCart() {
    updateCartBadges();
    orderSentPreview.classList.add("hidden");

    if (cart.length === 0) {
      cartEmptyState.classList.remove("hidden");
      cartItemsList.innerHTML = "";
      checkoutForm.classList.add("hidden");
      cartSubtotalEl.textContent = "₹0";
      return;
    }

    cartEmptyState.classList.add("hidden");
    checkoutForm.classList.remove("hidden");

    let subtotal = 0;
    cartItemsList.innerHTML = cart
      .map((item) => {
        const lineTotal = item.price * item.qty;
        subtotal += lineTotal;
        return `
          <div class="cart-item-row">
            <img src="${item.image}" alt="${item.name}" />
            <div class="cart-item-info">
              <h4>${item.name}</h4>
              <div class="cart-item-variant">${item.variant} · ₹${item.price} each</div>
              <div class="cart-item-price">₹${lineTotal}</div>
            </div>
            <div class="qty-controls">
              <button type="button" data-qty-key="${item.key}" data-delta="-1" aria-label="Decrease quantity">-</button>
              <span>${item.qty}</span>
              <button type="button" data-qty-key="${item.key}" data-delta="1" aria-label="Increase quantity">+</button>
            </div>
          </div>
        `;
      })
      .join("");

    cartSubtotalEl.textContent = `₹${subtotal}`;

    cartItemsList.querySelectorAll("[data-qty-key]").forEach((btn) => {
      btn.addEventListener("click", () => {
        updateCartQty(btn.dataset.qtyKey, Number(btn.dataset.delta));
      });
    });
  }

  function openCartDrawer() {
    cartBackdrop.classList.remove("hidden");
    cartDrawer.classList.add("open");
    cartDrawer.setAttribute("aria-hidden", "false");
  }

  function closeCartDrawer() {
    cartBackdrop.classList.add("hidden");
    cartDrawer.classList.remove("open");
    cartDrawer.setAttribute("aria-hidden", "true");
  }

  function openCustomModal() {
    customCakeModal.classList.remove("hidden");
  }

  function closeCustomModal() {
    customCakeModal.classList.add("hidden");
  }

  function showToast(message) {
    toastText.textContent = message;
    toastBanner.classList.remove("hidden");
    if (toastTimeout) clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toastBanner.classList.add("hidden");
    }, 3400);
  }

  function buildWhatsAppUrl(text) {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  }

  // Filter Event Listeners
  priceRangeEl.addEventListener("input", () => {
    maxPrice = Number(priceRangeEl.value);
    priceReadoutEl.textContent = `Up to ₹${maxPrice}`;
    renderProducts();
  });

  function resetAllFilters() {
    selectedCategory = "all";
    maxPrice = 1200;
    searchQuery = "";
    sortBy = "popular";
    priceRangeEl.value = "1200";
    priceReadoutEl.textContent = "Up to ₹1,200";
    searchInputEl.value = "";
    sortSelectEl.value = "popular";
    renderCategories();
    renderProducts();
  }

  resetFiltersBtn.addEventListener("click", resetAllFilters);
  emptyResetBtn.addEventListener("click", resetAllFilters);

  searchInputEl.addEventListener("input", () => {
    searchQuery = searchInputEl.value;
    renderProducts();
  });

  sortSelectEl.addEventListener("change", () => {
    sortBy = sortSelectEl.value;
    renderProducts();
  });

  // Delivery address toggle
  document.querySelectorAll('input[name="orderType"]').forEach((radio) => {
    radio.addEventListener("change", () => {
      const isDelivery = radio.value.includes("Home Delivery");
      deliveryAddressRow.classList.toggle("hidden", !isDelivery);
      custAddressInput.required = isDelivery;
    });
  });

  // Cart Checkout -> Send to WhatsApp
  checkoutForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (cart.length === 0) return;

    const name = document.getElementById("custName").value.trim();
    const phone = document.getElementById("custPhone").value.trim();
    const orderType = document.querySelector('input[name="orderType"]:checked').value;
    const address = custAddressInput.value.trim();
    const dateVal = document.getElementById("orderDate").value || "Today";
    const timeSlot = document.getElementById("orderTime").value;
    const cakeMsg = document.getElementById("cakeMessage").value.trim();

    let total = 0;
    const itemLines = cart
      .map((item, idx) => {
        const lineTotal = item.price * item.qty;
        total += lineTotal;
        return `${idx + 1}. ${item.name} (${item.variant}) × ${item.qty} = ₹${lineTotal}`;
      })
      .join("\n");

    const lines = [
      "🎂 *NEW ORDER — BHAVNA'S CAKES & BAKERY*",
      "📍 Rathi Nagar, Amravati (100% Pure Veg)",
      "",
      `*Customer:* ${name}`,
      `*Phone:* ${phone}`,
      `*Order Type:* ${orderType}`,
      address ? `*Delivery Address:* ${address}` : null,
      `*Needed:* ${dateVal} (${timeSlot})`,
      cakeMsg ? `*Cake Message:* "${cakeMsg}"` : null,
      "",
      "*Order Items:*",
      itemLines,
      "",
      `*Total Payable:* ₹${total}`,
      "",
      "Please confirm my order. Thank you!"
    ].filter(Boolean);

    lastWhatsAppMessage = lines.join("\n");
    const waUrl = buildWhatsAppUrl(lastWhatsAppMessage);

    reopenWhatsappLink.href = waUrl;
    orderSentPreview.classList.remove("hidden");
    window.open(waUrl, "_blank", "noopener,noreferrer");
  });

  copyOrderMsgBtn.addEventListener("click", async () => {
    if (!lastWhatsAppMessage) return;
    try {
      await navigator.clipboard.writeText(lastWhatsAppMessage);
      copyOrderMsgBtn.textContent = "Copied!";
      setTimeout(() => {
        copyOrderMsgBtn.textContent = "Copy Message";
      }, 2000);
    } catch {
      copyOrderMsgBtn.textContent = "Select & Copy";
    }
  });

  // Custom Cake Modal -> Send to WhatsApp
  customCakeForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("ccName").value.trim();
    const phone = document.getElementById("ccPhone").value.trim();
    const flavour = document.getElementById("ccFlavour").value;
    const weight = document.getElementById("ccWeight").value;
    const theme = document.getElementById("ccTheme").value;
    const dateVal = document.getElementById("ccDate").value || "Flexible";
    const msg = document.getElementById("ccMessage").value.trim() || "None";

    const text = [
      "🎂 *CUSTOM CAKE INQUIRY — BHAVNA'S CAKES & BAKERY*",
      "",
      `*Name:* ${name}`,
      `*Phone:* ${phone}`,
      `*Flavour:* ${flavour}`,
      `*Weight:* ${weight}`,
      `*Theme / Style:* ${theme}`,
      `*Event Date:* ${dateVal}`,
      `*Message on Cake:* ${msg}`,
      "",
      "Please share availability & pricing on WhatsApp!"
    ].join("\n");

    window.open(buildWhatsAppUrl(text), "_blank", "noopener,noreferrer");
    closeCustomModal();
    showToast("Opening WhatsApp with your custom cake details!");
  });

  // Drawer & Modal Triggers
  ["heroCartBtn", "barCartBtn", "floatingCartBtn", "toastViewCartBtn"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("click", openCartDrawer);
  });

  document.getElementById("closeCartBtn").addEventListener("click", closeCartDrawer);
  cartBackdrop.addEventListener("click", closeCartDrawer);
  document.getElementById("browseMenuBtn").addEventListener("click", () => {
    closeCartDrawer();
    document.getElementById("products").scrollIntoView({ behavior: "smooth" });
  });

  ["openCustomCakeBtn", "heroOrderNowBtn", "openCustomFromBarBtn", "sidebarCustomCakeBtn", "aboutOrderBtn"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("click", openCustomModal);
  });

  document.getElementById("closeCustomModalBtn").addEventListener("click", closeCustomModal);
  customCakeModal.addEventListener("click", (e) => {
    if (e.target === customCakeModal) closeCustomModal();
  });

  // Mobile Menu Toggle
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const pillNavLinks = document.getElementById("pillNavLinks");
  mobileMenuBtn.addEventListener("click", () => {
    const isOpen = pillNavLinks.classList.toggle("open");
    mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  // Default Date to Today
  const todayIso = new Date().toISOString().split("T")[0];
  document.getElementById("orderDate").value = todayIso;
  document.getElementById("ccDate").value = todayIso;

  // Initial Render
  renderCategories();
  renderProducts();
  renderCart();
})();
