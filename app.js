(function () {
  const cfg = window.LITTLENOOK_CONFIG;
  const categories = window.LITTLENOOK_CATEGORIES;
  const menuItems = window.LITTLENOOK_MENU;

  let currentLang = "vi";
  let activeCategory = "all";
  let searchQuery = "";
  let orderMode = "dinein";
  // Map of itemId -> quantity
  const cart = new Map();

  const I18N = {
    vi: {
      tagline: cfg.taglineVi,
      navMenu: "Thực đơn",
      navReserve: "Đặt bàn",
      navStory: "Không gian",
      navVisit: "Địa chỉ",
      cartBtn: "Giỏ hàng",
      heroPill: "Góc nhỏ bình yên giữa lòng Hội An",
      heroTitle: "Brunch ấm áp & cà phê thủ công mỗi sáng",
      heroSubtitle:
        "Ẩn mình trong con hẻm nhỏ yên tĩnh đường Cửa Đại, Little Nook phục vụ bánh mì sourdough nhà làm, bagel, granola bowl và cà phê kem muối đậm đà.",
      ctaOrder: "Đặt món qua WhatsApp →",
      ctaReserve: "Đặt bàn trước",
      ctaMap: "Xem chỉ đường Google Maps",
      heroDelivery: "Ship trong khu vực Hội An · Free ship bán kính 1km",
      floatTitle: "Nhận đơn trực tiếp qua WhatsApp",
      floatSub: "Chọn món → Gửi đơn → Quán xác nhận ngay",
      noticeText:
        "✨ Thực đơn & giá hiện tại là bản mẫu — bạn có thể chọn món và thử tính năng gửi đơn về WhatsApp ngay bên dưới.",
      menuTitle: "Thực đơn hôm nay",
      menuSub: "Chọn món bạn thích, sau đó nhấn giỏ hàng để gửi đơn về WhatsApp của quán.",
      searchPlaceholder: "Tìm món ăn, đồ uống...",
      storyTitle: "Một góc nhỏ chậm rãi",
      storyP1:
        "Little Nook ra đời với mong muốn giữ lại một khoảng sân nhỏ rợp bóng cây xanh, nơi bạn có thể thưởng thức bữa brunch tươi mới và ly cà phê sáng trong sự yên bình của Hội An.",
      storyP2:
        "Tất cả bánh mì sourdough, sốt pesto và granola đều được chuẩn bị thủ công mỗi ngày tại bếp của quán.",
      visitTitle: "Ghé thăm Little Nook",
      labelAddress: "Địa chỉ",
      labelHours: "Giờ mở cửa",
      labelPhone: "WhatsApp / Điện thoại",
      openMaps: "Mở Google Maps →",
      floatingTap: "Nhấn để kiểm tra & gửi WhatsApp",
      floatingCta: "Đặt đơn →",
      drawerTitle: "Đơn hàng của bạn",
      emptyCart: "Chưa có món nào trong giỏ hàng.\nHãy chọn món từ thực đơn nhé!",
      modeLabel: "Hình thức",
      modeDinein: "Tại quán",
      modeTakeaway: "Mang đi",
      modeDelivery: "Giao hàng",
      deliveryNotice:
        "🛵 <strong>Chính sách giao hàng:</strong> Ship trong khu vực Hội An · <strong>Free ship</strong> trong bán kính 1km.",
      nameLabel: "Tên của bạn *",
      namePlaceholder: "VD: Minh Anh",
      tableLabel: "Số bàn / Vị trí ngồi",
      tablePlaceholder: "VD: Bàn số 3 (sân vườn)",
      addressLabel: "Địa chỉ giao hàng *",
      addressPlaceholder: "VD: 120 Trần Hưng Đạo, Hội An",
      pickupLabel: "Thời gian dự kiến đến lấy",
      pickupPlaceholder: "VD: Khoảng 15 phút nữa",
      phoneLabel: "Số điện thoại / WhatsApp",
      notesLabel: "Ghi chú món ăn",
      notesPlaceholder: "VD: Ít đá, không hành, mang ra cùng lúc...",
      formError: "Vui lòng nhập tên của bạn trước khi gửi đơn.",
      totalLabel: "Tổng cộng",
      sendWhatsapp: "Gửi đơn qua WhatsApp",
      copyOrder: "Sao chép nội dung đơn hàng",
      copied: "Đã sao chép nội dung đơn!",
      addBtn: "+ Thêm",
      noResults: "Không tìm thấy món phù hợp.",
      reservePill: "Giữ chỗ trước · Không cần chờ",
      reserveTitle: "Đặt bàn qua WhatsApp",
      reserveSub:
        "Bạn có thể chỉ đặt bàn trước hoặc chọn thêm món trong thực đơn để quán chuẩn bị sẵn khi bạn đến.",
      reserveH1: "✓ Giữ bàn sân vườn hoặc trong nhà theo yêu cầu",
      reserveH2: "✓ Tùy chọn kèm món ăn từ giỏ hàng hoặc chỉ đặt bàn",
      reserveH3: "✓ Xác nhận trực tiếp qua WhatsApp của quán",
      reserveNameLabel: "Tên người đặt *",
      reserveTablesLabel: "Số lượng bàn *",
      reserveDateLabel: "Ngày đến",
      reserveTimeLabel: "Lúc mấy giờ *",
      reserveNotesLabel: "Ghi chú (khu vực ngồi, số người...)",
      reserveNotesPlaceholder: "VD: 4 người, ngồi khu sân vườn...",
      reserveError: "Vui lòng nhập tên người đặt, số bàn và giờ đến.",
      reserveSubmit: "Chốt đặt bàn qua WhatsApp",
      copyReserve: "Sao chép thông tin đặt bàn",
      copiedReserve: "Đã sao chép thông tin đặt bàn!",
    },
    en: {
      tagline: cfg.taglineEn,
      navMenu: "Menu",
      navReserve: "Book Table",
      navStory: "Our Nook",
      navVisit: "Visit",
      cartBtn: "Cart",
      heroPill: "A quiet brunch & coffee hideaway in Hội An",
      heroTitle: "Warm brunch & artisan coffee every morning",
      heroSubtitle:
        "Tucked down a peaceful alley off Cửa Đại Street, Little Nook serves homemade sourdough toasts, fresh bagels, granola bowls, and signature salted cream coffee.",
      ctaOrder: "Order via WhatsApp →",
      ctaReserve: "Book a Table",
      ctaMap: "Open Google Maps",
      heroDelivery: "Delivery in Hội An area · Free shipping within 1km",
      floatTitle: "Direct WhatsApp Ordering",
      floatSub: "Pick dishes → Send order → Instant confirmation",
      noticeText:
        "✨ Sample menu & prices — feel free to add items and test the WhatsApp ordering flow below.",
      menuTitle: "Today's Menu",
      menuSub: "Pick your favorites, then open the cart to send your order straight to our WhatsApp.",
      searchPlaceholder: "Search dishes, coffee...",
      storyTitle: "A slow, cozy corner",
      storyP1:
        "Little Nook was created as a sheltered garden courtyard where you can slow down over freshly made brunch plates and specialty Vietnamese coffee.",
      storyP2:
        "Our sourdough, basil pesto, and toasted granola are prepared fresh in-house every day.",
      visitTitle: "Visit Little Nook",
      labelAddress: "Address",
      labelHours: "Opening Hours",
      labelPhone: "WhatsApp / Phone",
      openMaps: "Open Google Maps →",
      floatingTap: "Tap to review & send via WhatsApp",
      floatingCta: "Checkout →",
      drawerTitle: "Your Order",
      emptyCart: "Your cart is empty.\nAdd some brunch or coffee from the menu!",
      modeLabel: "Order Type",
      modeDinein: "Dine-in",
      modeTakeaway: "Takeaway",
      modeDelivery: "Delivery",
      deliveryNotice:
        "🛵 <strong>Delivery info:</strong> Delivery within Hội An area · <strong>Free shipping</strong> within 1km radius.",
      nameLabel: "Your Name *",
      namePlaceholder: "e.g. Alex",
      tableLabel: "Table Number / Seating",
      tablePlaceholder: "e.g. Table 3 (Courtyard)",
      addressLabel: "Delivery Address *",
      addressPlaceholder: "e.g. 120 Tran Hung Dao, Hoi An",
      pickupLabel: "Estimated Pickup Time",
      pickupPlaceholder: "e.g. In 15 minutes",
      phoneLabel: "Phone / WhatsApp",
      notesLabel: "Order Notes",
      notesPlaceholder: "e.g. Less ice, no onions, extra napkins...",
      formError: "Please enter your name before sending the order.",
      totalLabel: "Total",
      sendWhatsapp: "Send Order via WhatsApp",
      copyOrder: "Copy Order Summary",
      copied: "Order summary copied!",
      addBtn: "+ Add",
      noResults: "No matching items found.",
      reservePill: "Reserve ahead · Skip the wait",
      reserveTitle: "Book a Table via WhatsApp",
      reserveSub:
        "Book just a table, or optionally include dishes from your cart so we can have them ready when you arrive.",
      reserveH1: "✓ Garden courtyard or indoor seating on request",
      reserveH2: "✓ Optional pre-order from your menu cart",
      reserveH3: "✓ Instant confirmation via our WhatsApp",
      reserveNameLabel: "Your Name *",
      reserveTablesLabel: "Number of Tables *",
      reserveDateLabel: "Date",
      reserveTimeLabel: "Arrival Time *",
      reserveNotesLabel: "Notes (seating area, party size...)",
      reserveNotesPlaceholder: "e.g. 4 guests, garden courtyard...",
      reserveError: "Please enter your name, number of tables, and arrival time.",
      reserveSubmit: "Confirm Table via WhatsApp",
      copyReserve: "Copy Reservation Details",
      copiedReserve: "Reservation details copied!",
    },
  };

  // DOM Elements
  const categoryPillsEl = document.getElementById("categoryPills");
  const menuGridEl = document.getElementById("menuGrid");
  const menuSearchEl = document.getElementById("menuSearch");
  const headerCartCountEl = document.getElementById("headerCartCount");
  const floatingCartBarEl = document.getElementById("floatingCartBar");
  const floatingCartSummaryEl = document.getElementById("floatingCartSummary");
  const cartDrawerEl = document.getElementById("cartDrawer");
  const drawerBackdropEl = document.getElementById("drawerBackdrop");
  const emptyCartStateEl = document.getElementById("emptyCartState");
  const cartItemsListEl = document.getElementById("cartItemsList");
  const orderFormEl = document.getElementById("orderForm");
  const drawerFooterEl = document.getElementById("drawerFooter");
  const cartTotalEl = document.getElementById("cartTotal");
  const formErrorEl = document.getElementById("formError");

  function formatPrice(amount) {
    return amount.toLocaleString("vi-VN") + cfg.currency;
  }

  function applyStaticInfo() {
    document.getElementById("year").textContent = new Date().getFullYear();
    document.getElementById("heroAddress").textContent = cfg.address;
    document.getElementById("visitAddress").textContent = cfg.address;
    document.getElementById("heroHours").textContent = cfg.hours[currentLang];
    document.getElementById("visitHours").textContent = cfg.hours[currentLang];
    document.getElementById("visitPhone").textContent = cfg.displayPhone;
    document.getElementById("visitPhone").href = "tel:" + cfg.displayPhone.replace(/\s+/g, "");
    document.getElementById("heroMapsLink").href = cfg.googleMapsUrl;
    document.getElementById("visitMapsLink").href = cfg.googleMapsUrl;
  }

  function applyTranslations() {
    const dict = I18N[currentLang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) {
        el.innerHTML = dict[key].replace(/\n/g, "<br />");
      }
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (dict[key]) {
        el.placeholder = dict[key];
      }
    });
    updateLocationFieldLabels();
    applyStaticInfo();
    renderCategories();
    renderMenu();
    renderCart();
    updateReserveCartUI();
  }

  function updateReserveCartUI() {
    const { totalQty, totalPrice } = getCartTotals();
    const checkbox = document.getElementById("reserveIncludeCart");
    const label = document.getElementById("reserveCartLabel");
    if (!checkbox || !label) return;

    if (totalQty > 0) {
      checkbox.disabled = false;
      checkbox.checked = true;
      label.innerHTML =
        currentLang === "vi"
          ? `Đặt kèm <strong>${totalQty} món</strong> đang có trong giỏ hàng (<strong>${formatPrice(totalPrice)}</strong>)`
          : `Include <strong>${totalQty} item(s)</strong> from your cart (<strong>${formatPrice(totalPrice)}</strong>)`;
    } else {
      checkbox.checked = false;
      checkbox.disabled = true;
      label.innerHTML =
        currentLang === "vi"
          ? `Chỉ đặt bàn (chưa có món trong giỏ — <a href="#menu">chọn thêm món nếu muốn</a>)`
          : `Table only (cart is empty — <a href="#menu">browse menu to pre-order</a>)`;
    }
  }

  function updateLocationFieldLabels() {
    const dict = I18N[currentLang];
    const labelEl = document.getElementById("locationLabel");
    const inputEl = document.getElementById("customerLocation");
    const deliveryNoticeEl = document.getElementById("deliveryNotice");
    if (orderMode === "dinein") {
      labelEl.textContent = dict.tableLabel;
      inputEl.placeholder = dict.tablePlaceholder;
      deliveryNoticeEl.classList.remove("visible");
    } else if (orderMode === "delivery") {
      labelEl.textContent = dict.addressLabel;
      inputEl.placeholder = dict.addressPlaceholder;
      deliveryNoticeEl.classList.add("visible");
    } else {
      labelEl.textContent = dict.pickupLabel;
      inputEl.placeholder = dict.pickupPlaceholder;
      deliveryNoticeEl.classList.remove("visible");
    }
  }

  function renderCategories() {
    categoryPillsEl.innerHTML = categories
      .map(
        (cat) => `
      <button
        type="button"
        class="category-pill ${cat.id === activeCategory ? "active" : ""}"
        data-cat="${cat.id}"
      >
        ${cat[currentLang]}
      </button>
    `
      )
      .join("");
  }

  function renderMenu() {
    const q = searchQuery.trim().toLowerCase();
    const filtered = menuItems.filter((item) => {
      const matchesCat = activeCategory === "all" || item.category === activeCategory;
      const matchesSearch =
        !q ||
        item.name[currentLang].toLowerCase().includes(q) ||
        item.description[currentLang].toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });

    if (filtered.length === 0) {
      menuGridEl.innerHTML = `<p style="grid-column: 1 / -1; text-align:center; color: var(--text-muted); padding: 36px 0;">${I18N[currentLang].noResults}</p>`;
      return;
    }

    menuGridEl.innerHTML = filtered
      .map((item) => {
        const qty = cart.get(item.id) || 0;
        const badgeHtml = item.badge
          ? `<span class="menu-badge">${item.badge[currentLang]}</span>`
          : "";

        const actionHtml =
          qty === 0
            ? `<button type="button" class="add-btn" data-add="${item.id}">${I18N[currentLang].addBtn}</button>`
            : `<div class="qty-stepper">
                <button type="button" data-dec="${item.id}" aria-label="Decrease">−</button>
                <span>${qty}</span>
                <button type="button" data-inc="${item.id}" aria-label="Increase">+</button>
              </div>`;

        return `
        <article class="menu-card">
          <div class="menu-card-media">
            <img src="${item.image}" alt="${item.name[currentLang]}" loading="lazy" />
            ${badgeHtml}
          </div>
          <div class="menu-card-body">
            <h3 class="menu-card-title">${item.name[currentLang]}</h3>
            <p class="menu-card-desc">${item.description[currentLang]}</p>
            <div class="menu-card-footer">
              <span class="menu-price">${formatPrice(item.price)}</span>
              ${actionHtml}
            </div>
          </div>
        </article>
      `;
      })
      .join("");
  }

  function getCartTotals() {
    let totalQty = 0;
    let totalPrice = 0;
    const items = [];

    cart.forEach((qty, id) => {
      const item = menuItems.find((m) => m.id === id);
      if (item && qty > 0) {
        totalQty += qty;
        totalPrice += item.price * qty;
        items.push({ item, qty });
      }
    });

    return { totalQty, totalPrice, items };
  }

  function renderCart() {
    const { totalQty, totalPrice, items } = getCartTotals();

    headerCartCountEl.textContent = totalQty;
    cartTotalEl.textContent = formatPrice(totalPrice);

    if (totalQty > 0) {
      floatingCartBarEl.classList.remove("hidden");
      const unit = currentLang === "vi" ? "món" : totalQty === 1 ? "item" : "items";
      floatingCartSummaryEl.textContent = `${totalQty} ${unit} · ${formatPrice(totalPrice)}`;
      emptyCartStateEl.style.display = "none";
      cartItemsListEl.style.display = "flex";
      orderFormEl.style.display = "flex";
      drawerFooterEl.style.display = "flex";
    } else {
      floatingCartBarEl.classList.add("hidden");
      emptyCartStateEl.style.display = "block";
      cartItemsListEl.style.display = "none";
      orderFormEl.style.display = "none";
      drawerFooterEl.style.display = "none";
    }

    cartItemsListEl.innerHTML = items
      .map(
        ({ item, qty }) => `
      <div class="cart-item">
        <div class="cart-item-info">
          <strong>${item.name[currentLang]}</strong>
          <span>${formatPrice(item.price * qty)}</span>
        </div>
        <div class="cart-item-actions">
          <div class="mini-qty">
            <button type="button" data-dec="${item.id}">−</button>
            <span>${qty}</span>
            <button type="button" data-inc="${item.id}">+</button>
          </div>
        </div>
      </div>
    `
      )
      .join("");
  }

  function updateQty(id, delta) {
    const next = (cart.get(id) || 0) + delta;
    if (next <= 0) {
      cart.delete(id);
    } else {
      cart.set(id, next);
    }
    renderMenu();
    renderCart();
    updateReserveCartUI();
  }

  function openDrawer() {
    cartDrawerEl.classList.add("open");
    drawerBackdropEl.classList.add("open");
    cartDrawerEl.setAttribute("aria-hidden", "false");
  }

  function closeDrawer() {
    cartDrawerEl.classList.remove("open");
    drawerBackdropEl.classList.remove("open");
    cartDrawerEl.setAttribute("aria-hidden", "true");
  }

  function buildWhatsAppMessage() {
    const { totalPrice, items } = getCartTotals();
    const name = document.getElementById("customerName").value.trim();
    const location = document.getElementById("customerLocation").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();
    const notes = document.getElementById("orderNotes").value.trim();

    const modeLabels = {
      dinein: currentLang === "vi" ? "Tại quán (Dine-in)" : "Dine-in",
      takeaway: currentLang === "vi" ? "Mang đi (Takeaway)" : "Takeaway",
      delivery: currentLang === "vi" ? "Giao hàng (Delivery)" : "Delivery",
    };

    const lines = [];
    lines.push(`🌿 *ĐƠN ĐẶT MÓN — LITTLE NOOK HỘI AN*`);
    lines.push(`────────────────────`);
    lines.push(`👤 *Khách hàng:* ${name}`);
    lines.push(`🍽️ *Hình thức:* ${modeLabels[orderMode]}`);
    if (location) {
      const locTag =
        orderMode === "dinein"
          ? "Bàn/Vị trí"
          : orderMode === "delivery"
          ? "Địa chỉ"
          : "Giờ lấy";
      lines.push(`📍 *${locTag}:* ${location}`);
    }
    if (orderMode === "delivery") {
      lines.push(`🛵 *Khu vực ship:* Trong Hội An (Free ship bán kính 1km)`);
    }
    if (phone) lines.push(`📞 *SĐT:* ${phone}`);
    lines.push(`────────────────────`);
    lines.push(`📋 *CHI TIẾT MÓN:*`);

    items.forEach(({ item, qty }, index) => {
      lines.push(
        `${index + 1}. ${item.name[currentLang]} x${qty} — ${formatPrice(item.price * qty)}`
      );
    });

    lines.push(`────────────────────`);
    lines.push(`💰 *TỔNG CỘNG: ${formatPrice(totalPrice)}*`);
    if (notes) lines.push(`📝 *Ghi chú:* ${notes}`);
    lines.push(``);
    lines.push(`Cảm ơn Little Nook! 🙏`);

    return lines.join("\n");
  }

  function buildReservationMessage() {
    const name = document.getElementById("reserveName").value.trim();
    const tables = document.getElementById("reserveTables").value.trim();
    const date = document.getElementById("reserveDate").value;
    const time = document.getElementById("reserveTime").value;
    const phone = document.getElementById("reservePhone").value.trim();
    const notes = document.getElementById("reserveNotes").value.trim();
    const includeCart = document.getElementById("reserveIncludeCart").checked;
    const { totalQty, totalPrice, items } = getCartTotals();

    const lines = [];
    lines.push(`🪑 *ĐẶT BÀN — LITTLE NOOK HỘI AN*`);
    lines.push(`────────────────────`);
    lines.push(`👤 *Người đặt:* ${name}`);
    lines.push(`🪑 *Số lượng:* ${tables} bàn`);
    lines.push(`🕒 *Thời gian:* ${time}${date ? ` (ngày ${date})` : ""}`);
    if (phone) lines.push(`📞 *SĐT:* ${phone}`);
    lines.push(`────────────────────`);

    if (includeCart && totalQty > 0) {
      lines.push(`🍽️ *ĐẶT MÓN KÈM THEO:*`);
      items.forEach(({ item, qty }, index) => {
        lines.push(
          `${index + 1}. ${item.name[currentLang]} x${qty} — ${formatPrice(item.price * qty)}`
        );
      });
      lines.push(`💰 *TỔNG MÓN: ${formatPrice(totalPrice)}*`);
    } else {
      lines.push(`🍽️ *Đặt món trước:* Không (Chỉ đặt bàn)`);
    }

    if (notes) lines.push(`📝 *Ghi chú:* ${notes}`);
    lines.push(``);
    lines.push(`Nhờ Little Nook xác nhận giúp mình nhé! 🙏`);

    return lines.join("\n");
  }

  // Event Listeners
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".lang-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentLang = btn.dataset.lang;
      applyTranslations();
    });
  });

  categoryPillsEl.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-cat]");
    if (!btn) return;
    activeCategory = btn.dataset.cat;
    renderCategories();
    renderMenu();
  });

  menuSearchEl.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderMenu();
  });

  document.addEventListener("click", (e) => {
    const addBtn = e.target.closest("[data-add]");
    if (addBtn) {
      updateQty(addBtn.dataset.add, 1);
      return;
    }
    const incBtn = e.target.closest("[data-inc]");
    if (incBtn) {
      updateQty(incBtn.dataset.inc, 1);
      return;
    }
    const decBtn = e.target.closest("[data-dec]");
    if (decBtn) {
      updateQty(decBtn.dataset.dec, -1);
      return;
    }
  });

  document.getElementById("openCartBtn").addEventListener("click", openDrawer);
  document.getElementById("floatingCartBtn").addEventListener("click", openDrawer);
  document.getElementById("closeDrawerBtn").addEventListener("click", closeDrawer);
  drawerBackdropEl.addEventListener("click", closeDrawer);

  document.getElementById("modePills").addEventListener("click", (e) => {
    const pill = e.target.closest("[data-mode]");
    if (!pill) return;
    document.querySelectorAll(".mode-pill").forEach((p) => p.classList.remove("active"));
    pill.classList.add("active");
    orderMode = pill.dataset.mode;
    updateLocationFieldLabels();
  });

  document.getElementById("sendWhatsappBtn").addEventListener("click", () => {
    const nameInput = document.getElementById("customerName");
    if (!nameInput.value.trim()) {
      formErrorEl.classList.add("visible");
      nameInput.focus();
      return;
    }
    formErrorEl.classList.remove("visible");

    const message = buildWhatsAppMessage();
    const waUrl = `https://wa.me/${cfg.whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
  });

  document.getElementById("copyOrderBtn").addEventListener("click", async () => {
    const nameInput = document.getElementById("customerName");
    if (!nameInput.value.trim()) {
      formErrorEl.classList.add("visible");
      nameInput.focus();
      return;
    }
    formErrorEl.classList.remove("visible");

    const message = buildWhatsAppMessage();
    try {
      await navigator.clipboard.writeText(message);
      const btn = document.getElementById("copyOrderBtn");
      const oldText = btn.textContent;
      btn.textContent = I18N[currentLang].copied;
      setTimeout(() => {
        btn.textContent = oldText;
      }, 2000);
    } catch {
      alert(message);
    }
  });

  // Reservation listeners
  const reserveDateEl = document.getElementById("reserveDate");
  if (reserveDateEl && !reserveDateEl.value) {
    reserveDateEl.value = new Date().toISOString().split("T")[0];
  }

  function validateReserveForm() {
    const nameEl = document.getElementById("reserveName");
    const tablesEl = document.getElementById("reserveTables");
    const timeEl = document.getElementById("reserveTime");
    const errEl = document.getElementById("reserveError");
    if (!nameEl.value.trim() || !tablesEl.value || Number(tablesEl.value) < 1 || !timeEl.value) {
      errEl.classList.add("visible");
      if (!nameEl.value.trim()) nameEl.focus();
      return false;
    }
    errEl.classList.remove("visible");
    return true;
  }

  document.getElementById("sendReserveWhatsappBtn").addEventListener("click", () => {
    if (!validateReserveForm()) return;
    const message = buildReservationMessage();
    const waUrl = `https://wa.me/${cfg.whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
  });

  document.getElementById("copyReserveBtn").addEventListener("click", async () => {
    if (!validateReserveForm()) return;
    const message = buildReservationMessage();
    try {
      await navigator.clipboard.writeText(message);
      const btn = document.getElementById("copyReserveBtn");
      const oldText = btn.textContent;
      btn.textContent = I18N[currentLang].copiedReserve;
      setTimeout(() => {
        btn.textContent = oldText;
      }, 2000);
    } catch {
      alert(message);
    }
  });

  // Init
  applyTranslations();
})();
