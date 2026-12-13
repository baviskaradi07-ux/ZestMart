/* ==========================================================================
   ZestMart — Interactive Quick-Commerce Logic & Behavioral Triggers
   ========================================================================== */

const FREE_DELIVERY_THRESHOLD = 199;

const CATEGORIES = [
  { id: 'all', name: 'All Items', icon: '✨' },
  { id: 'flash', name: 'Flash Steals', icon: '⚡' },
  { id: 'fruits', name: 'Fruits & Veg', icon: '🥑' },
  { id: 'dairy', name: 'Dairy & Bread', icon: '🥛' },
  { id: 'snacks', name: 'Munchies', icon: '🍿' },
  { id: 'drinks', name: 'Cold Drinks', icon: '🥤' },
  { id: 'instant', name: 'Instant Food', icon: '🍜' },
  { id: 'sweet', name: 'Sweet Tooth', icon: '🍫' }
];

const PRODUCTS = [
  {
    id: 1,
    name: 'Hass Avocado (Imported, Ready to Eat)',
    weight: '1 pc (180g - 220g)',
    price: 89,
    mrp: 149,
    category: 'fruits',
    emoji: '🥑',
    flash: true,
    stockLeft: 3,
    stockPercent: 18,
    social: '🔥 184 bought in last hour',
    eta: '8 MINS'
  },
  {
    id: 2,
    name: 'Farm Fresh Alphonso Mango Box',
    weight: '6 pcs (1.2 kg)',
    price: 349,
    mrp: 499,
    category: 'fruits',
    emoji: '🥭',
    flash: true,
    stockLeft: 4,
    stockPercent: 24,
    social: '⭐ #1 Bestseller today',
    eta: '8 MINS'
  },
  {
    id: 3,
    name: 'Amul Taaza Homogenised Toned Milk',
    weight: '1 L Tetra Pack',
    price: 72,
    mrp: 75,
    category: 'dairy',
    emoji: '🥛',
    flash: false,
    social: '⚡ Ordered 420+ times nearby',
    eta: '7 MINS'
  },
  {
    id: 4,
    name: 'Artisanal Sourdough Multigrain Loaf',
    weight: '400 g',
    price: 95,
    mrp: 130,
    category: 'dairy',
    emoji: '🍞',
    flash: true,
    stockLeft: 2,
    stockPercent: 12,
    social: '🔥 Freshly baked batch',
    eta: '8 MINS'
  },
  {
    id: 5,
    name: 'Kettle Cooked Sea Salt & Truffle Chips',
    weight: '115 g',
    price: 65,
    mrp: 99,
    category: 'snacks',
    emoji: '🥔',
    flash: true,
    stockLeft: 5,
    stockPercent: 30,
    social: '🔥 Trending in your area',
    eta: '8 MINS'
  },
  {
    id: 6,
    name: 'Organic Strawberry Punnet (Mahabaleshwar)',
    weight: '200 g',
    price: 79,
    mrp: 120,
    category: 'fruits',
    emoji: '🍓',
    flash: false,
    social: '✨ Handpicked morning harvest',
    eta: '8 MINS'
  },
  {
    id: 7,
    name: 'Cold Brew Hazelnut Iced Coffee Can',
    weight: '250 ml',
    price: 85,
    mrp: 110,
    category: 'drinks',
    emoji: '🧋',
    flash: false,
    social: '⚡ Instant energy favorite',
    eta: '7 MINS'
  },
  {
    id: 8,
    name: 'Korean Spicy Kimchi Ramen Bowl',
    weight: '140 g',
    price: 99,
    mrp: 135,
    category: 'instant',
    emoji: '🍜',
    flash: false,
    social: '🔥 96 bought in last 2 hrs',
    eta: '8 MINS'
  },
  {
    id: 9,
    name: 'Belgian 70% Dark Chocolate Bar',
    weight: '100 g',
    price: 145,
    mrp: 199,
    category: 'sweet',
    emoji: '🍫',
    flash: false,
    social: '💜 Repeat order favorite',
    eta: '8 MINS'
  },
  {
    id: 10,
    name: 'Greek Yogurt — Honey & Fig',
    weight: '120 g',
    price: 48,
    mrp: 60,
    category: 'dairy',
    emoji: '🍨',
    flash: false,
    social: '✨ High protein snack',
    eta: '7 MINS'
  },
  {
    id: 11,
    name: 'Sparkling Valencia Orange Juice',
    weight: '330 ml',
    price: 55,
    mrp: 75,
    category: 'drinks',
    emoji: '🍊',
    flash: false,
    social: '❄️ Chilled delivery guaranteed',
    eta: '8 MINS'
  },
  {
    id: 12,
    name: 'Peri-Peri Roasted Makhana (Fox Nuts)',
    weight: '90 g',
    price: 110,
    mrp: 150,
    category: 'snacks',
    emoji: '🍿',
    flash: false,
    social: '⭐ 4.9★ Rated healthy crunch',
    eta: '8 MINS'
  }
];

const SEARCH_PLACEHOLDERS = [
  'Search "Hass Avocado"...',
  'Search "Amul Milk"...',
  'Search "Korean Ramen"...',
  'Search "Dark Chocolate"...',
  'Search "Cold Brew Coffee"...'
];

// Application State
let cart = { 3: 1 }; // Pre-seeded with 1 item to trigger Endowment Effect
let activeCategory = 'all';
let searchQuery = '';
let countdownSeconds = 14 * 60 + 59;
let placeholderIndex = 0;
let toastTimeout = null;

// DOM References
const categoryStripEl = document.getElementById('categoryStrip');
const flashGridEl = document.getElementById('flashGrid');
const productGridEl = document.getElementById('productGrid');
const flashSectionEl = document.getElementById('flashSection');
const catalogTitleEl = document.getElementById('catalogTitle');
const searchInputEl = document.getElementById('searchInput');
const searchClearEl = document.getElementById('searchClear');

const headerCartCountEl = document.getElementById('headerCartCount');
const headerCartTotalEl = document.getElementById('headerCartTotal');
const headerSavingsPillEl = document.getElementById('headerSavingsPill');

const drawerBackdropEl = document.getElementById('drawerBackdrop');
const cartDrawerEl = document.getElementById('cartDrawer');
const goalTextEl = document.getElementById('goalText');
const goalFillEl = document.getElementById('goalFill');
const cartItemsContainerEl = document.getElementById('cartItemsContainer');
const upsellListEl = document.getElementById('upsellList');
const billCardEl = document.getElementById('billCard');
const drawerFooterEl = document.getElementById('drawerFooter');
const payBtnTotalEl = document.getElementById('payBtnTotal');

const prototypeModalEl = document.getElementById('prototypeModal');
const modalSummaryEl = document.getElementById('modalSummary');
const toastEl = document.getElementById('toast');

/* ==========================================================================
   1. Initialization
   ========================================================================== */
function init() {
  renderCategories();
  renderAllProducts();
  updateCartUI();
  startFlashTimer();
  startSearchPlaceholderCycle();
  bindEvents();
}

/* ==========================================================================
   2. Category & Product Rendering
   ========================================================================== */
function renderCategories() {
  if (!categoryStripEl) return;
  categoryStripEl.innerHTML = CATEGORIES.map(cat => `
    <button class="cat-pill ${activeCategory === cat.id ? 'active' : ''}" data-cat="${cat.id}">
      <span class="cat-icon">${cat.icon}</span>
      <span class="cat-name">${cat.name}</span>
    </button>
  `).join('');
}

function createProductCardHTML(product) {
  const qty = cart[product.id] || 0;
  const discountPct = Math.round(((product.mrp - product.price) / product.mrp) * 100);
  const savings = product.mrp - product.price;

  const stockHTML = product.stockLeft
    ? `
      <div class="stock-meter">
        <div class="stock-text">Only ${product.stockLeft} left at this price!</div>
        <div class="stock-track">
          <div class="stock-fill" style="width: ${product.stockPercent}%"></div>
        </div>
      </div>
    `
    : '';

  const actionHTML = qty === 0
    ? `<button class="add-btn" onclick="updateQty(${product.id}, 1)">ADD</button>`
    : `
      <div class="stepper">
        <button onclick="updateQty(${product.id}, -1)" aria-label="Decrease quantity">−</button>
        <span>${qty}</span>
        <button onclick="updateQty(${product.id}, 1)" aria-label="Increase quantity">+</button>
      </div>
    `;

  return `
    <article class="product-card">
      ${discountPct > 0 ? `<div class="discount-ribbon ${product.flash ? 'hot' : ''}">${discountPct}% OFF</div>` : ''}
      <div class="product-visual">
        <span>${product.emoji}</span>
        <div class="eta-tag">⚡ ${product.eta}</div>
      </div>
      <div class="social-proof">${product.social}</div>
      <h3 class="product-name">${product.name}</h3>
      <div class="product-weight">${product.weight}</div>
      ${stockHTML}
      <div class="product-footer">
        <div class="price-block">
          <span class="price-current">₹${product.price}</span>
          <div>
            <span class="price-mrp">₹${product.mrp}</span>
            <span class="save-tag">Save ₹${savings}</span>
          </div>
        </div>
        ${actionHTML}
      </div>
    </article>
  `;
}

function renderAllProducts() {
  // Flash Steals Section
  const flashProducts = PRODUCTS.filter(p => p.flash);
  if (flashGridEl) {
    flashGridEl.innerHTML = flashProducts.map(createProductCardHTML).join('');
  }

  // Hide flash section when searching or filtering specific non-flash category
  if (flashSectionEl) {
    const showFlash = activeCategory === 'all' && searchQuery.trim() === '';
    flashSectionEl.style.display = showFlash ? 'block' : 'none';
  }

  // Filtered Main Catalog
  let filtered = PRODUCTS.filter(p => {
    const matchesCat =
      activeCategory === 'all' ||
      (activeCategory === 'flash' && p.flash) ||
      p.category === activeCategory;
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  if (catalogTitleEl) {
    const activeCatObj = CATEGORIES.find(c => c.id === activeCategory);
    if (searchQuery.trim() !== '') {
      catalogTitleEl.textContent = `Search Results for "${searchQuery}" (${filtered.length})`;
    } else if (activeCategory === 'all') {
      catalogTitleEl.textContent = 'Fresh Picks & Daily Essentials';
    } else {
      catalogTitleEl.textContent = `${activeCatObj ? activeCatObj.name : 'Products'} (${filtered.length})`;
    }
  }

  if (productGridEl) {
    if (filtered.length === 0) {
      productGridEl.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 48px 20px; background: #fff; border-radius: 16px;">
          <div style="font-size: 44px; margin-bottom: 10px;">🔍</div>
          <h3 style="font-size: 18px; font-weight: 800; margin-bottom: 6px;">No matching items found</h3>
          <p style="font-size: 13.5px; color: #5a606d; margin-bottom: 16px;">Try searching for milk, avocado, chips, or reset filters.</p>
          <button onclick="resetFilters()" style="background: #0c831f; color: #fff; padding: 10px 20px; border-radius: 999px; font-weight: 700;">Show All Products</button>
        </div>
      `;
    } else {
      productGridEl.innerHTML = filtered.map(createProductCardHTML).join('');
    }
  }
}

/* ==========================================================================
   3. Cart Management & Gamified Psychology Updates
   ========================================================================== */
function updateQty(productId, delta) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const currentQty = cart[productId] || 0;
  const nextQty = currentQty + delta;

  if (nextQty <= 0) {
    delete cart[productId];
    showToast(`Removed ${product.name}`);
  } else {
    cart[productId] = nextQty;
    if (delta > 0) {
      showToast(`${product.emoji} Added to basket • ₹${product.mrp - product.price} saved!`);
    }
  }

  renderAllProducts();
  updateCartUI();
}

function getCartTotals() {
  let itemCount = 0;
  let itemTotal = 0;
  let mrpTotal = 0;

  for (const [idStr, qty] of Object.entries(cart)) {
    const product = PRODUCTS.find(p => p.id === Number(idStr));
    if (product && qty > 0) {
      itemCount += qty;
      itemTotal += product.price * qty;
      mrpTotal += product.mrp * qty;
    }
  }

  const totalSavings = mrpTotal - itemTotal;
  const deliveryFee = itemTotal === 0 || itemTotal >= FREE_DELIVERY_THRESHOLD ? 0 : 25;
  const handlingFee = itemTotal > 0 ? 4 : 0;
  const grandTotal = itemTotal + deliveryFee + handlingFee;

  return {
    itemCount,
    itemTotal,
    mrpTotal,
    totalSavings,
    deliveryFee,
    handlingFee,
    grandTotal
  };
}

function updateCartUI() {
  const totals = getCartTotals();

  // Header Cart Button
  if (headerCartCountEl) {
    headerCartCountEl.textContent = totals.itemCount === 0
      ? 'Empty Cart'
      : `${totals.itemCount} ${totals.itemCount === 1 ? 'Item' : 'Items'}`;
  }
  if (headerCartTotalEl) {
    headerCartTotalEl.textContent = totals.itemCount === 0 ? '₹0' : `₹${totals.grandTotal}`;
  }

  // Header Total Savings Pill
  if (headerSavingsPillEl) {
    if (totals.totalSavings > 0) {
      headerSavingsPillEl.innerHTML = `🎉 Saving <strong>₹${totals.totalSavings}</strong>`;
      headerSavingsPillEl.style.transform = 'scale(1.05)';
      setTimeout(() => (headerSavingsPillEl.style.transform = 'scale(1)'), 220);
    } else {
      headerSavingsPillEl.innerHTML = `⚡ 8-Min Delivery`;
    }
  }

  // Gamified Free Delivery Progress Bar
  if (goalTextEl && goalFillEl) {
    if (totals.itemTotal >= FREE_DELIVERY_THRESHOLD) {
      goalTextEl.innerHTML = `🥳 Yay! You unlocked <span>FREE Express Delivery</span> (Saved ₹25)`;
      goalFillEl.style.width = '100%';
    } else {
      const remaining = FREE_DELIVERY_THRESHOLD - totals.itemTotal;
      const pct = Math.min(100, Math.round((totals.itemTotal / FREE_DELIVERY_THRESHOLD) * 100));
      goalTextEl.innerHTML = `Add items worth <span>₹${remaining}</span> more for <span>FREE Delivery</span>`;
      goalFillEl.style.width = `${pct}%`;
    }
  }

  // Cart Items List
  if (cartItemsContainerEl) {
    const entries = Object.entries(cart);
    if (entries.length === 0) {
      cartItemsContainerEl.innerHTML = `
        <div style="text-align: center; padding: 36px 16px;">
          <div style="font-size: 48px; margin-bottom: 10px;">🛒</div>
          <h4 style="font-size: 16px; font-weight: 800; margin-bottom: 4px;">Your basket is feeling lonely</h4>
          <p style="font-size: 13px; color: #5a606d; margin-bottom: 16px;">Add fresh groceries and get them delivered in 8 minutes.</p>
          <button onclick="closeCartDrawer()" style="background: #0c831f; color: #fff; padding: 10px 20px; border-radius: 10px; font-weight: 700;">Start Shopping</button>
        </div>
      `;
    } else {
      cartItemsContainerEl.innerHTML = entries.map(([idStr, qty]) => {
        const p = PRODUCTS.find(item => item.id === Number(idStr));
        if (!p) return '';
        return `
          <div class="cart-item-row">
            <div class="cart-item-emoji">${p.emoji}</div>
            <div class="cart-item-info">
              <div class="cart-item-name">${p.name}</div>
              <div class="cart-item-meta">${p.weight} • ₹${p.price} each</div>
            </div>
            <div class="stepper">
              <button onclick="updateQty(${p.id}, -1)">−</button>
              <span>${qty}</span>
              <button onclick="updateQty(${p.id}, 1)">+</button>
            </div>
          </div>
        `;
      }).join('');
    }
  }

  // Impulse Upsell Suggestions (Items not yet in cart)
  if (upsellListEl) {
    const suggestions = PRODUCTS.filter(p => !cart[p.id]).slice(0, 4);
    upsellListEl.innerHTML = suggestions.map(p => `
      <div class="upsell-chip">
        <div class="upsell-chip-top">
          <span style="font-size: 24px;">${p.emoji}</span>
          <button class="upsell-add" onclick="updateQty(${p.id}, 1)">+ ₹${p.price}</button>
        </div>
        <div style="font-size: 11.5px; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${p.name}</div>
        <div style="font-size: 10.5px; color: #8b92a0;">${p.weight}</div>
      </div>
    `).join('');
  }

  // Bill Breakdown & Footer Visibility
  if (billCardEl && drawerFooterEl) {
    if (totals.itemCount === 0) {
      billCardEl.style.display = 'none';
      drawerFooterEl.style.display = 'none';
    } else {
      billCardEl.style.display = 'block';
      drawerFooterEl.style.display = 'block';
      billCardEl.innerHTML = `
        <div style="font-size: 13.5px; font-weight: 800; margin-bottom: 10px;">Bill Details</div>
        <div class="bill-row">
          <span>Items Total (MRP ₹${totals.mrpTotal})</span>
          <span>₹${totals.itemTotal}</span>
        </div>
        <div class="bill-row">
          <span>Delivery Charge</span>
          <span>${totals.deliveryFee === 0 ? '<strong style="color:#0c831f;">FREE</strong>' : `₹${totals.deliveryFee}`}</span>
        </div>
        <div class="bill-row">
          <span>Handling Charge</span>
          <span>₹${totals.handlingFee}</span>
        </div>
        <div class="bill-row total">
          <span>Grand Total</span>
          <span>₹${totals.grandTotal}</span>
        </div>
        ${totals.totalSavings > 0 ? `<div class="savings-banner">🎉 You are saving ₹${totals.totalSavings + (totals.deliveryFee === 0 ? 25 : 0)} on this order!</div>` : ''}
      `;
      if (payBtnTotalEl) {
        payBtnTotalEl.textContent = `₹${totals.grandTotal}`;
      }
    }
  }
}

/* ==========================================================================
   4. Drawer, Modal & Prototype Payment Handler
   ========================================================================== */
function openCartDrawer() {
  drawerBackdropEl?.classList.add('open');
  cartDrawerEl?.classList.add('open');
}

function closeCartDrawer() {
  drawerBackdropEl?.classList.remove('open');
  cartDrawerEl?.classList.remove('open');
}

function handlePaymentClick() {
  const totals = getCartTotals();
  closeCartDrawer();

  if (modalSummaryEl) {
    modalSummaryEl.innerHTML = `
      Simulated Order: <strong>${totals.itemCount} ${totals.itemCount === 1 ? 'Item' : 'Items'}</strong> • Payable: <strong>₹${totals.grandTotal}</strong><br>
      <span style="color:#0c831f; font-size:12px;">Total Savings Applied: ₹${totals.totalSavings}</span>
    `;
  }
  prototypeModalEl?.classList.add('open');
}

function closePrototypeModal() {
  prototypeModalEl?.classList.remove('open');
}

/* ==========================================================================
   5. Timers, Search Cycle & Toast Feedback
   ========================================================================== */
function startFlashTimer() {
  const timerEl = document.getElementById('flashTimer');
  if (!timerEl) return;

  setInterval(() => {
    if (countdownSeconds <= 0) countdownSeconds = 15 * 60;
    countdownSeconds--;
    const mins = String(Math.floor(countdownSeconds / 60)).padStart(2, '0');
    const secs = String(countdownSeconds % 60).padStart(2, '0');
    timerEl.textContent = `${mins}:${secs}`;
  }, 1000);
}

function startSearchPlaceholderCycle() {
  if (!searchInputEl) return;
  setInterval(() => {
    if (document.activeElement !== searchInputEl && !searchInputEl.value) {
      placeholderIndex = (placeholderIndex + 1) % SEARCH_PLACEHOLDERS.length;
      searchInputEl.setAttribute('placeholder', SEARCH_PLACEHOLDERS[placeholderIndex]);
    }
  }, 2600);
}

function showToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add('show');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toastEl.classList.remove('show');
  }, 2100);
}

function filterByCategory(catId) {
  activeCategory = catId;
  renderCategories();
  renderAllProducts();
}

function resetFilters() {
  activeCategory = 'all';
  searchQuery = '';
  if (searchInputEl) searchInputEl.value = '';
  searchClearEl?.classList.remove('visible');
  renderCategories();
  renderAllProducts();
}

function bindEvents() {
  categoryStripEl?.addEventListener('click', (e) => {
    const btn = e.target.closest('.cat-pill');
    if (!btn) return;
    filterByCategory(btn.dataset.cat);
  });

  searchInputEl?.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    if (searchClearEl) {
      searchClearEl.classList.toggle('visible', searchQuery.trim().length > 0);
    }
    renderAllProducts();
  });

  searchClearEl?.addEventListener('click', () => {
    searchQuery = '';
    if (searchInputEl) searchInputEl.value = '';
    searchClearEl.classList.remove('visible');
    renderAllProducts();
  });

  drawerBackdropEl?.addEventListener('click', closeCartDrawer);

  prototypeModalEl?.addEventListener('click', (e) => {
    if (e.target === prototypeModalEl) closePrototypeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeCartDrawer();
      closePrototypeModal();
    }
  });
}

// Start App
document.addEventListener('DOMContentLoaded', init);
