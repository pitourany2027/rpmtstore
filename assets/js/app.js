/**
 * RPMT-STORE Shared App Logic
 * Pure Vanilla JS — zero emojis, crisp inline SVG icons, localStorage cart & wishlist.
 */

(function () {
  'use strict';

  const STORAGE_KEYS = {
    CART: 'rpmt_store_cart_v1',
    WISHLIST: 'rpmt_store_wishlist_v1'
  };

  /* -------------------------------------------------------------------------- */
  /* Crisp Inline SVG Icon Library (No Emojis)                                  */
  /* -------------------------------------------------------------------------- */
  const ICONS = {
    logo: `<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/></svg>`,
    search: `<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
    bag: `<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>`,
    heart: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`,
    heartFilled: `<svg class="w-4 h-4 fill-blue-600 text-blue-600" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`,
    menu: `<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>`,
    close: `<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
    arrowRight: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
    star: `<svg class="w-3.5 h-3.5 fill-amber-400 text-amber-400" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
    plus: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>`,
    minus: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/></svg>`,
    trash: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>`,
    check: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`,
    truck: `<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/></svg>`,
    shield: `<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`,
    refresh: `<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></svg>`,
    info: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>`
  };

  /* -------------------------------------------------------------------------- */
  /* State Helpers                                                              */
  /* -------------------------------------------------------------------------- */
  function getProducts() {
    return window.RPMT_STORE_PRODUCTS || [];
  }

  function formatPrice(amount) {
    return '$' + Number(amount).toFixed(2);
  }

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota errors
    }
  }

  function getCart() {
    return loadJSON(STORAGE_KEYS.CART, []);
  }

  function saveCart(cart) {
    saveJSON(STORAGE_KEYS.CART, cart);
    updateCartBadge();
    renderCartDrawer();
  }

  function getWishlist() {
    return loadJSON(STORAGE_KEYS.WISHLIST, []);
  }

  function toggleWishlist(productId) {
    const list = getWishlist();
    const idx = list.indexOf(productId);
    let added = false;
    if (idx === -1) {
      list.push(productId);
      added = true;
    } else {
      list.splice(idx, 1);
    }
    saveJSON(STORAGE_KEYS.WISHLIST, list);
    showToast(added ? 'Saved to your wishlist' : 'Removed from wishlist');
    return added;
  }

  function addToCart(productId, size, color, qty = 1) {
    const product = getProducts().find((p) => p.id === Number(productId));
    if (!product) return;

    const chosenSize = size || product.sizes[1] || product.sizes[0];
    const chosenColor = color || product.colors[0].name;
    const cart = getCart();

    const existing = cart.find(
      (item) =>
        item.id === product.id &&
        item.size === chosenSize &&
        item.color === chosenColor
    );

    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        size: chosenSize,
        color: chosenColor,
        qty: qty
      });
    }

    saveCart(cart);
    showToast(`${product.name} added to bag`);
    openCartDrawer();
  }

  function updateCartItemQty(index, delta) {
    const cart = getCart();
    if (!cart[index]) return;
    cart[index].qty += delta;
    if (cart[index].qty <= 0) {
      cart.splice(index, 1);
    }
    saveCart(cart);
  }

  function removeCartItem(index) {
    const cart = getCart();
    cart.splice(index, 1);
    saveCart(cart);
  }

  function clearCart() {
    saveCart([]);
  }

  /* -------------------------------------------------------------------------- */
  /* Toast Notification                                                         */
  /* -------------------------------------------------------------------------- */
  function showToast(message) {
    let container = document.getElementById('toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      container.className = 'fixed bottom-5 right-5 z-50 flex flex-col gap-2 pointer-events-none';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className =
      'toast-enter pointer-events-auto flex items-center gap-2.5 bg-slate-900 text-white text-sm font-medium px-4 py-3 rounded-xl shadow-lg border border-slate-800';
    toast.innerHTML = `<span class="flex items-center justify-center w-5 h-5 rounded-full bg-blue-600 text-white shrink-0">${ICONS.check}</span><span>${escapeHtml(message)}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 0.2s ease';
      setTimeout(() => toast.remove(), 220);
    }, 2600);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* -------------------------------------------------------------------------- */
  /* Shared Header, Mobile Menu, Cart Drawer & Footer                           */
  /* -------------------------------------------------------------------------- */
  function renderSharedChrome(activePage) {
    const headerHost = document.getElementById('site-header');
    const footerHost = document.getElementById('site-footer');

    if (headerHost) {
      const navLink = (href, label, key) => {
        const isActive = activePage === key;
        return `<a href="${href}" class="text-sm font-medium transition-colors ${
          isActive
            ? 'text-blue-600'
            : 'text-slate-600 hover:text-blue-600'
        }">${label}</a>`;
      };

      headerHost.innerHTML = `
        <div class="bg-blue-600 text-white text-xs font-medium py-2 px-4 text-center tracking-wide">
          Complimentary express shipping on all orders over \$120 &mdash; Easy 30-day returns
        </div>
        <header class="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
            <div class="flex items-center gap-3">
              <button id="mobile-menu-btn" type="button" aria-label="Open menu" class="md:hidden p-2 -ml-2 text-slate-700 hover:text-blue-600 rounded-lg hover:bg-slate-100 transition">
                ${ICONS.menu}
              </button>
              <a href="index.html" class="flex items-center gap-2.5 text-slate-900 group">
                <span class="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-sm group-hover:bg-blue-700 transition">
                  ${ICONS.logo}
                </span>
                <span class="font-display font-bold text-xl tracking-tight">RPMT-<span class="text-blue-600">STORE</span></span>
              </a>
            </div>

            <nav class="hidden md:flex items-center gap-8">
              ${navLink('index.html', 'Home', 'home')}
              ${navLink('products.html', 'Products', 'products')}
              ${navLink('products.html?category=Outerwear', 'Outerwear', 'outerwear')}
              ${navLink('products.html?category=Shirts', 'Shirts', 'shirts')}
              ${navLink('contact.html', 'Contact', 'contact')}
            </nav>

            <div class="flex items-center gap-2">
              <button id="header-search-btn" type="button" aria-label="Search products" class="p-2.5 text-slate-600 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition">
                ${ICONS.search}
              </button>
              <button id="open-cart-btn" type="button" aria-label="Open shopping bag" class="relative flex items-center gap-2 px-3 py-2 text-slate-700 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition font-medium text-sm">
                ${ICONS.bag}
                <span class="hidden sm:inline">Bag</span>
                <span id="cart-count-badge" class="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 text-xs font-semibold rounded-full bg-blue-600 text-white">0</span>
              </button>
            </div>
          </div>

          <!-- Expandable Header Search Bar -->
          <div id="header-search-bar" class="hidden border-t border-slate-100 bg-slate-50/90">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
              <form id="header-search-form" class="relative flex items-center max-w-2xl mx-auto">
                <span class="absolute left-3.5 text-slate-400 pointer-events-none">${ICONS.search}</span>
                <input id="header-search-input" type="search" placeholder="Search shirts, denim, knitwear, chinos..." class="w-full pl-11 pr-24 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600" />
                <button type="submit" class="absolute right-1.5 px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-lg transition">Search</button>
              </form>
            </div>
          </div>
        </header>

        <!-- Mobile Menu Drawer -->
        <div id="mobile-menu-drawer" class="fixed inset-0 z-50 hidden">
          <div id="mobile-menu-backdrop" class="fixed inset-0 bg-slate-900/50 backdrop-blur-xs"></div>
          <div class="relative w-72 max-w-[85vw] h-full bg-white shadow-2xl flex flex-col p-6">
            <div class="flex items-center justify-between pb-6 border-b border-slate-100">
              <a href="index.html" class="flex items-center gap-2 text-slate-900">
                <span class="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center">${ICONS.logo}</span>
                <span class="font-display font-bold text-lg">RPMT-<span class="text-blue-600">STORE</span></span>
              </a>
              <button id="mobile-menu-close" type="button" aria-label="Close menu" class="p-2 text-slate-500 hover:text-slate-900 rounded-lg hover:bg-slate-100">${ICONS.close}</button>
            </div>
            <nav class="flex flex-col gap-1 py-6">
              <a href="index.html" class="px-3 py-2.5 rounded-lg text-sm font-medium ${activePage === 'home' ? 'bg-blue-50 text-blue-600' : 'text-slate-700 hover:bg-slate-50'}">Home</a>
              <a href="products.html" class="px-3 py-2.5 rounded-lg text-sm font-medium ${activePage === 'products' ? 'bg-blue-50 text-blue-600' : 'text-slate-700 hover:bg-slate-50'}">All Products</a>
              <a href="products.html?category=Shirts" class="px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50">Shirts</a>
              <a href="products.html?category=Outerwear" class="px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50">Outerwear</a>
              <a href="products.html?category=Knitwear" class="px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50">Knitwear</a>
              <a href="products.html?category=Trousers" class="px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50">Trousers</a>
              <a href="contact.html" class="px-3 py-2.5 rounded-lg text-sm font-medium ${activePage === 'contact' ? 'bg-blue-50 text-blue-600' : 'text-slate-700 hover:bg-slate-50'}">Contact Us</a>
            </nav>
            <div class="mt-auto pt-6 border-t border-slate-100 text-xs text-slate-500">
              Clean Everyday Essentials. Designed in Blue &amp; Slate.
            </div>
          </div>
        </div>
      `;
    }

    if (footerHost) {
      footerHost.innerHTML = `
        <footer class="bg-slate-950 text-slate-300 border-t border-slate-900">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
              <div>
                <a href="index.html" class="flex items-center gap-2.5 text-white mb-4">
                  <span class="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center">${ICONS.logo}</span>
                  <span class="font-display font-bold text-xl tracking-tight">RPMT-<span class="text-blue-400">STORE</span></span>
                </a>
                <p class="text-sm text-slate-400 leading-relaxed">
                  Modern everyday wardrobe staples crafted from organic cotton, merino wool, and Japanese-inspired denim.
                </p>
              </div>

              <div>
                <h3 class="text-white font-semibold text-sm uppercase tracking-wider mb-4">Shop</h3>
                <ul class="space-y-2.5 text-sm">
                  <li><a href="products.html" class="hover:text-blue-400 transition">All Clothing</a></li>
                  <li><a href="products.html?category=Shirts" class="hover:text-blue-400 transition">Shirts &amp; Linen</a></li>
                  <li><a href="products.html?category=Outerwear" class="hover:text-blue-400 transition">Outerwear &amp; Denim</a></li>
                  <li><a href="products.html?category=Knitwear" class="hover:text-blue-400 transition">Knitwear &amp; Hoodies</a></li>
                  <li><a href="products.html?category=Trousers" class="hover:text-blue-400 transition">Tailored Trousers</a></li>
                </ul>
              </div>

              <div>
                <h3 class="text-white font-semibold text-sm uppercase tracking-wider mb-4">Customer Care</h3>
                <ul class="space-y-2.5 text-sm">
                  <li><a href="contact.html" class="hover:text-blue-400 transition">Contact Us</a></li>
                  <li><a href="contact.html#faq" class="hover:text-blue-400 transition">Shipping &amp; Delivery</a></li>
                  <li><a href="contact.html#faq" class="hover:text-blue-400 transition">Returns &amp; Exchanges</a></li>
                  <li><a href="product-detail.html?id=1" class="hover:text-blue-400 transition">Size &amp; Fit Guide</a></li>
                </ul>
              </div>

              <div>
                <h3 class="text-white font-semibold text-sm uppercase tracking-wider mb-4">Stay Updated</h3>
                <p class="text-sm text-slate-400 mb-3">Receive early access to seasonal drops and restocks.</p>
                <form id="footer-newsletter-form" class="flex gap-2">
                  <input type="email" required placeholder="you@example.com" class="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                  <button type="submit" class="px-4 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold rounded-xl transition shrink-0">Join</button>
                </form>
              </div>
            </div>

            <div class="mt-12 pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
              <p>&copy; ${new Date().getFullYear()} RPMT-STORE Apparel. All rights reserved.</p>
              <div class="flex items-center gap-6">
                <a href="contact.html" class="hover:text-slate-300 transition">Privacy Policy</a>
                <a href="contact.html" class="hover:text-slate-300 transition">Terms of Service</a>
              </div>
            </div>
          </div>
        </footer>
      `;
    }

    injectCartDrawer();
    bindHeaderEvents();
    updateCartBadge();
    renderCartDrawer();
  }

  function injectCartDrawer() {
    if (document.getElementById('cart-drawer')) return;
    const wrapper = document.createElement('div');
    wrapper.id = 'cart-drawer';
    wrapper.className = 'fixed inset-0 z-50 hidden';
    wrapper.innerHTML = `
      <div id="cart-backdrop" class="drawer-backdrop fixed inset-0 bg-slate-900/50 backdrop-blur-xs opacity-0"></div>
      <aside id="cart-panel" class="drawer-panel fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl flex flex-col translate-x-full">
        <div class="px-6 py-5 border-b border-slate-200 flex items-center justify-between">
          <div class="flex items-center gap-2.5">
            <span class="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">${ICONS.bag}</span>
            <h2 class="font-display font-bold text-lg text-slate-900">Your Bag</h2>
          </div>
          <button id="close-cart-btn" type="button" aria-label="Close bag" class="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition">
            ${ICONS.close}
          </button>
        </div>

        <div id="cart-shipping-banner" class="px-6 py-3 bg-blue-50 border-b border-blue-100 text-xs text-blue-800"></div>

        <div id="cart-items-container" class="flex-1 overflow-y-auto px-6 py-4 space-y-4"></div>

        <div id="cart-footer" class="px-6 py-5 border-t border-slate-200 bg-slate-50 space-y-4"></div>
      </aside>
    `;
    document.body.appendChild(wrapper);

    document.getElementById('close-cart-btn').addEventListener('click', closeCartDrawer);
    document.getElementById('cart-backdrop').addEventListener('click', closeCartDrawer);
  }

  function openCartDrawer() {
    const drawer = document.getElementById('cart-drawer');
    const backdrop = document.getElementById('cart-backdrop');
    const panel = document.getElementById('cart-panel');
    if (!drawer) return;
    drawer.classList.remove('hidden');
    requestAnimationFrame(() => {
      backdrop.classList.remove('opacity-0');
      panel.classList.remove('translate-x-full');
    });
  }

  function closeCartDrawer() {
    const drawer = document.getElementById('cart-drawer');
    const backdrop = document.getElementById('cart-backdrop');
    const panel = document.getElementById('cart-panel');
    if (!drawer) return;
    backdrop.classList.add('opacity-0');
    panel.classList.add('translate-x-full');
    setTimeout(() => {
      drawer.classList.add('hidden');
    }, 280);
  }

  function updateCartBadge() {
    const badge = document.getElementById('cart-count-badge');
    if (!badge) return;
    const totalQty = getCart().reduce((sum, item) => sum + item.qty, 0);
    badge.textContent = String(totalQty);
  }

  function renderCartDrawer() {
    const container = document.getElementById('cart-items-container');
    const footer = document.getElementById('cart-footer');
    const shippingBanner = document.getElementById('cart-shipping-banner');
    if (!container || !footer || !shippingBanner) return;

    const cart = getCart();
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const freeThreshold = 120;
    const remaining = Math.max(0, freeThreshold - subtotal);
    const progress = Math.min(100, (subtotal / freeThreshold) * 100);

    shippingBanner.innerHTML =
      remaining === 0 && subtotal > 0
        ? `<div class="flex items-center gap-2 font-medium text-blue-700">${ICONS.check}<span>You unlocked complimentary express shipping.</span></div>`
        : `<div class="space-y-1.5">
            <p class="font-medium">${subtotal === 0 ? 'Free express shipping on orders over $120' : `Add ${formatPrice(remaining)} more for free express shipping`}</p>
            <div class="w-full h-1.5 bg-blue-200 rounded-full overflow-hidden">
              <div class="h-full bg-blue-600 rounded-full transition-all duration-300" style="width: ${progress}%"></div>
            </div>
          </div>`;

    if (cart.length === 0) {
      container.innerHTML = `
        <div class="h-full flex flex-col items-center justify-center text-center py-12">
          <div class="w-14 h-14 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mb-4">
            ${ICONS.bag}
          </div>
          <p class="font-display font-semibold text-slate-900 mb-1">Your bag is empty</p>
          <p class="text-sm text-slate-500 mb-6 max-w-xs">Explore our latest shirts, denim outerwear, and merino knitwear essentials.</p>
          <a href="products.html" class="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl transition">
            <span>Browse Collection</span>
            ${ICONS.arrowRight}
          </a>
        </div>
      `;
      footer.innerHTML = '';
      footer.classList.add('hidden');
      return;
    }

    footer.classList.remove('hidden');
    container.innerHTML = cart
      .map(
        (item, idx) => `
        <div class="flex gap-4 p-3 bg-white border border-slate-200 rounded-2xl">
          <a href="product-detail.html?id=${item.id}" class="w-20 h-24 rounded-xl bg-slate-100 overflow-hidden shrink-0">
            <img src="${item.image}" alt="${escapeHtml(item.name)}" class="w-full h-full object-cover" />
          </a>
          <div class="flex-1 min-w-0 flex flex-col justify-between">
            <div>
              <div class="flex items-start justify-between gap-2">
                <a href="product-detail.html?id=${item.id}" class="text-sm font-semibold text-slate-900 hover:text-blue-600 truncate">${escapeHtml(item.name)}</a>
                <button type="button" data-cart-remove="${idx}" aria-label="Remove item" class="text-slate-400 hover:text-red-600 p-1 transition">
                  ${ICONS.trash}
                </button>
              </div>
              <p class="text-xs text-slate-500 mt-0.5">${escapeHtml(item.color)} &middot; Size ${escapeHtml(item.size)}</p>
            </div>
            <div class="flex items-center justify-between mt-3">
              <div class="inline-flex items-center border border-slate-200 rounded-lg bg-slate-50">
                <button type="button" data-cart-dec="${idx}" aria-label="Decrease quantity" class="p-1.5 text-slate-600 hover:text-blue-600 transition">${ICONS.minus}</button>
                <span class="px-2.5 text-xs font-semibold text-slate-900">${item.qty}</span>
                <button type="button" data-cart-inc="${idx}" aria-label="Increase quantity" class="p-1.5 text-slate-600 hover:text-blue-600 transition">${ICONS.plus}</button>
              </div>
              <span class="text-sm font-semibold text-slate-900">${formatPrice(item.price * item.qty)}</span>
            </div>
          </div>
        </div>
      `
      )
      .join('');

    footer.innerHTML = `
      <div class="space-y-1.5 text-sm">
        <div class="flex justify-between text-slate-600">
          <span>Subtotal</span>
          <span class="font-medium text-slate-900">${formatPrice(subtotal)}</span>
        </div>
        <div class="flex justify-between text-slate-600">
          <span>Estimated Shipping</span>
          <span class="font-medium text-slate-900">${remaining === 0 ? 'Free' : '$8.00'}</span>
        </div>
        <div class="pt-2 border-t border-slate-200 flex justify-between text-base font-bold text-slate-900">
          <span>Total</span>
          <span>${formatPrice(subtotal + (remaining === 0 ? 0 : 8))}</span>
        </div>
      </div>
      <button id="checkout-btn" type="button" class="w-full py-3.5 px-5 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm rounded-xl shadow-sm transition flex items-center justify-center gap-2">
        <span>Checkout Now</span>
        ${ICONS.arrowRight}
      </button>
    `;

    container.querySelectorAll('[data-cart-inc]').forEach((btn) =>
      btn.addEventListener('click', () => updateCartItemQty(Number(btn.dataset.cartInc), 1))
    );
    container.querySelectorAll('[data-cart-dec]').forEach((btn) =>
      btn.addEventListener('click', () => updateCartItemQty(Number(btn.dataset.cartDec), -1))
    );
    container.querySelectorAll('[data-cart-remove]').forEach((btn) =>
      btn.addEventListener('click', () => removeCartItem(Number(btn.dataset.cartRemove)))
    );

    const checkoutBtn = document.getElementById('checkout-btn');
    if (checkoutBtn) {
      checkoutBtn.addEventListener('click', () => {
        clearCart();
        closeCartDrawer();
        showToast('Order placed! Thank you for shopping with RPMT-STORE.');
      });
    }
  }

  function bindHeaderEvents() {
    const openCartBtn = document.getElementById('open-cart-btn');
    if (openCartBtn) openCartBtn.addEventListener('click', openCartDrawer);

    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mobileDrawer = document.getElementById('mobile-menu-drawer');
    const mobileClose = document.getElementById('mobile-menu-close');
    const mobileBackdrop = document.getElementById('mobile-menu-backdrop');

    if (mobileBtn && mobileDrawer) {
      mobileBtn.addEventListener('click', () => mobileDrawer.classList.remove('hidden'));
      mobileClose?.addEventListener('click', () => mobileDrawer.classList.add('hidden'));
      mobileBackdrop?.addEventListener('click', () => mobileDrawer.classList.add('hidden'));
    }

    const searchBtn = document.getElementById('header-search-btn');
    const searchBar = document.getElementById('header-search-bar');
    const searchForm = document.getElementById('header-search-form');
    const searchInput = document.getElementById('header-search-input');

    if (searchBtn && searchBar) {
      searchBtn.addEventListener('click', () => {
        searchBar.classList.toggle('hidden');
        if (!searchBar.classList.contains('hidden')) {
          searchInput?.focus();
        }
      });
    }

    if (searchForm && searchInput) {
      searchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const query = searchInput.value.trim();
        window.location.href = query
          ? `products.html?search=${encodeURIComponent(query)}`
          : 'products.html';
      });
    }

    const footerForm = document.getElementById('footer-newsletter-form');
    if (footerForm) {
      footerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        footerForm.reset();
        showToast('Subscribed to RPMT-STORE updates.');
      });
    }
  }

  /* -------------------------------------------------------------------------- */
  /* Reusable Product Card Renderer                                             */
  /* -------------------------------------------------------------------------- */
  function createProductCardHTML(product) {
    const wishlist = getWishlist();
    const isSaved = wishlist.includes(product.id);
    const hasDiscount = product.originalPrice && product.originalPrice > product.price;

    return `
      <article class="group bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col hover:border-blue-200 hover:shadow-lg hover:shadow-blue-950/5 transition duration-300">
        <div class="relative aspect-[4/5] bg-slate-100 overflow-hidden">
          <a href="product-detail.html?id=${product.id}" class="block w-full h-full">
            <img src="${product.image}" alt="${escapeHtml(product.name)}" class="product-card-image w-full h-full object-cover" loading="lazy" />
          </a>

          ${
            product.badge
              ? `<span class="absolute top-3 left-3 px-2.5 py-1 text-[11px] font-semibold tracking-wide uppercase rounded-full bg-blue-600 text-white shadow-xs">${escapeHtml(product.badge)}</span>`
              : ''
          }

          <button type="button" data-wishlist-id="${product.id}" aria-label="Save to wishlist" class="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 backdrop-blur border border-slate-200 flex items-center justify-center text-slate-600 hover:text-blue-600 hover:border-blue-200 shadow-xs transition">
            ${isSaved ? ICONS.heartFilled : ICONS.heart}
          </button>

          <div class="absolute inset-x-3 bottom-3 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition duration-200">
            <button type="button" data-quick-add="${product.id}" class="w-full py-2.5 px-4 bg-slate-900/95 hover:bg-blue-600 text-white text-xs font-semibold rounded-xl shadow-md backdrop-blur transition flex items-center justify-center gap-2">
              ${ICONS.plus}
              <span>Quick Add (M)</span>
            </button>
          </div>
        </div>

        <div class="p-4 flex-1 flex flex-col justify-between gap-3">
          <div>
            <div class="flex items-center justify-between gap-2 mb-1">
              <span class="text-xs font-medium text-blue-600">${escapeHtml(product.category)}</span>
              <span class="inline-flex items-center gap-1 text-xs font-medium text-slate-600">
                ${ICONS.star}
                <span>${product.rating.toFixed(1)}</span>
              </span>
            </div>
            <a href="product-detail.html?id=${product.id}" class="font-display font-semibold text-slate-900 hover:text-blue-600 transition line-clamp-1">
              ${escapeHtml(product.name)}
            </a>
            <p class="text-xs text-slate-500 mt-1 line-clamp-2">${escapeHtml(product.shortDescription)}</p>
          </div>

          <div class="flex items-center justify-between pt-2 border-t border-slate-100">
            <div class="flex items-baseline gap-2">
              <span class="text-base font-bold text-slate-900">${formatPrice(product.price)}</span>
              ${
                hasDiscount
                  ? `<span class="text-xs text-slate-400 line-through">${formatPrice(product.originalPrice)}</span>`
                  : ''
              }
            </div>
            <div class="flex items-center gap-1.5">
              ${product.colors
                .slice(0, 3)
                .map(
                  (c) =>
                    `<span title="${escapeHtml(c.name)}" class="w-3.5 h-3.5 rounded-full border border-slate-300" style="background-color: ${c.hex}"></span>`
                )
                .join('')}
            </div>
          </div>
        </div>
      </article>
    `;
  }

  function bindProductCardActions(root = document) {
    root.querySelectorAll('[data-quick-add]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        addToCart(Number(btn.dataset.quickAdd));
      });
    });

    root.querySelectorAll('[data-wishlist-id]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const added = toggleWishlist(Number(btn.dataset.wishlistId));
        btn.innerHTML = added ? ICONS.heartFilled : ICONS.heart;
      });
    });
  }

  /* -------------------------------------------------------------------------- */
  /* Page Initializers                                                          */
  /* -------------------------------------------------------------------------- */
  function initHomePage() {
    renderSharedChrome('home');
    const featuredGrid = document.getElementById('featured-products-grid');
    if (featuredGrid) {
      const featured = getProducts().filter((p) => p.featured).slice(0, 4);
      featuredGrid.innerHTML = featured.map(createProductCardHTML).join('');
      bindProductCardActions(featuredGrid);
    }

    const homeNewsletter = document.getElementById('home-newsletter-form');
    if (homeNewsletter) {
      homeNewsletter.addEventListener('submit', (e) => {
        e.preventDefault();
        homeNewsletter.reset();
        showToast('Welcome! Check your inbox for your 10% welcome code.');
      });
    }
  }

  function initProductsPage() {
    const params = new URLSearchParams(window.location.search);
    const initialCategory = params.get('category') || 'All';
    const initialSearch = params.get('search') || '';

    const activeNav =
      initialCategory === 'Outerwear'
        ? 'outerwear'
        : initialCategory === 'Shirts'
        ? 'shirts'
        : 'products';
    renderSharedChrome(activeNav);

    const grid = document.getElementById('products-grid');
    const countLabel = document.getElementById('products-count');
    const categoryButtons = document.querySelectorAll('[data-filter-category]');
    const sizeButtons = document.querySelectorAll('[data-filter-size]');
    const searchInput = document.getElementById('catalog-search-input');
    const sortSelect = document.getElementById('catalog-sort-select');
    const maxPriceInput = document.getElementById('catalog-max-price');
    const maxPriceValue = document.getElementById('catalog-max-price-value');
    const resetBtn = document.getElementById('reset-filters-btn');

    const state = {
      category: initialCategory,
      size: 'All',
      search: initialSearch,
      sort: 'featured',
      maxPrice: 200
    };

    if (searchInput) searchInput.value = state.search;

    function syncFilterUI() {
      categoryButtons.forEach((btn) => {
        const active = btn.dataset.filterCategory === state.category;
        btn.className = active
          ? 'px-3.5 py-2 rounded-xl text-xs font-semibold bg-blue-600 text-white shadow-xs transition'
          : 'px-3.5 py-2 rounded-xl text-xs font-medium bg-white border border-slate-200 text-slate-600 hover:border-blue-300 hover:text-blue-600 transition';
      });

      sizeButtons.forEach((btn) => {
        const active = btn.dataset.filterSize === state.size;
        btn.className = active
          ? 'px-3 py-1.5 rounded-lg text-xs font-semibold bg-blue-600 text-white transition'
          : 'px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-100 text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition';
      });

      if (maxPriceValue) {
        maxPriceValue.textContent = formatPrice(state.maxPrice);
      }
    }

    function applyFilters() {
      let items = [...getProducts()];

      if (state.category !== 'All') {
        items = items.filter((p) => p.category.toLowerCase() === state.category.toLowerCase());
      }

      if (state.size !== 'All') {
        items = items.filter((p) => p.sizes.includes(state.size));
      }

      if (state.search.trim()) {
        const q = state.search.trim().toLowerCase();
        items = items.filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q) ||
            p.shortDescription.toLowerCase().includes(q)
        );
      }

      items = items.filter((p) => p.price <= state.maxPrice);

      if (state.sort === 'price-asc') {
        items.sort((a, b) => a.price - b.price);
      } else if (state.sort === 'price-desc') {
        items.sort((a, b) => b.price - a.price);
      } else if (state.sort === 'rating') {
        items.sort((a, b) => b.rating - a.rating);
      } else {
        items.sort((a, b) => Number(b.featured) - Number(a.featured));
      }

      if (countLabel) {
        countLabel.textContent = `Showing ${items.length} ${items.length === 1 ? 'item' : 'items'}`;
      }

      if (!grid) return;
      if (items.length === 0) {
        grid.innerHTML = `
          <div class="col-span-full py-16 text-center bg-white border border-slate-200 rounded-2xl">
            <div class="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto mb-3">${ICONS.search}</div>
            <h3 class="font-display font-semibold text-slate-900 mb-1">No matching garments found</h3>
            <p class="text-sm text-slate-500 mb-5">Try adjusting your category, size, or price filter.</p>
            <button id="empty-reset-btn" type="button" class="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl transition">Reset Filters</button>
          </div>
        `;
        document.getElementById('empty-reset-btn')?.addEventListener('click', resetAll);
        return;
      }

      grid.innerHTML = items.map(createProductCardHTML).join('');
      bindProductCardActions(grid);
    }

    function resetAll() {
      state.category = 'All';
      state.size = 'All';
      state.search = '';
      state.sort = 'featured';
      state.maxPrice = 200;
      if (searchInput) searchInput.value = '';
      if (sortSelect) sortSelect.value = 'featured';
      if (maxPriceInput) maxPriceInput.value = '200';
      syncFilterUI();
      applyFilters();
    }

    categoryButtons.forEach((btn) =>
      btn.addEventListener('click', () => {
        state.category = btn.dataset.filterCategory;
        syncFilterUI();
        applyFilters();
      })
    );

    sizeButtons.forEach((btn) =>
      btn.addEventListener('click', () => {
        state.size = btn.dataset.filterSize;
        syncFilterUI();
        applyFilters();
      })
    );

    searchInput?.addEventListener('input', (e) => {
      state.search = e.target.value;
      applyFilters();
    });

    sortSelect?.addEventListener('change', (e) => {
      state.sort = e.target.value;
      applyFilters();
    });

    maxPriceInput?.addEventListener('input', (e) => {
      state.maxPrice = Number(e.target.value);
      syncFilterUI();
      applyFilters();
    });

    resetBtn?.addEventListener('click', resetAll);

    syncFilterUI();
    applyFilters();
  }

  function initProductDetailPage() {
    renderSharedChrome('products');

    const params = new URLSearchParams(window.location.search);
    const id = Number(params.get('id')) || 1;
    const products = getProducts();
    const product = products.find((p) => p.id === id) || products[0];
    if (!product) return;

    document.title = `${product.name} — RPMT-STORE`;

    // Breadcrumb
    const breadcrumbCurrent = document.getElementById('detail-breadcrumb-name');
    const breadcrumbCategory = document.getElementById('detail-breadcrumb-category');
    if (breadcrumbCurrent) breadcrumbCurrent.textContent = product.name;
    if (breadcrumbCategory) {
      breadcrumbCategory.textContent = product.category;
      breadcrumbCategory.href = `products.html?category=${encodeURIComponent(product.category)}`;
    }

    // Gallery
    const mainImage = document.getElementById('detail-main-image');
    const thumbContainer = document.getElementById('detail-thumbnails');
    const gallery = product.gallery && product.gallery.length ? product.gallery : [product.image];

    if (mainImage) {
      mainImage.src = gallery[0];
      mainImage.alt = product.name;
    }

    if (thumbContainer) {
      thumbContainer.innerHTML = gallery
        .map(
          (src, idx) => `
          <button type="button" data-thumb-src="${src}" class="aspect-square rounded-xl overflow-hidden border-2 transition ${
            idx === 0 ? 'border-blue-600 ring-2 ring-blue-100' : 'border-slate-200 hover:border-blue-300'
          }">
            <img src="${src}" alt="${escapeHtml(product.name)} thumbnail ${idx + 1}" class="w-full h-full object-cover" />
          </button>
        `
        )
        .join('');

      thumbContainer.querySelectorAll('[data-thumb-src]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (mainImage) mainImage.src = btn.dataset.thumbSrc;
          thumbContainer.querySelectorAll('[data-thumb-src]').forEach((b) => {
            b.classList.remove('border-blue-600', 'ring-2', 'ring-blue-100');
            b.classList.add('border-slate-200');
          });
          btn.classList.remove('border-slate-200');
          btn.classList.add('border-blue-600', 'ring-2', 'ring-blue-100');
        });
      });
    }

    // Info fields
    const badgeEl = document.getElementById('detail-badge');
    if (badgeEl) {
      if (product.badge) {
        badgeEl.textContent = product.badge;
        badgeEl.classList.remove('hidden');
      } else {
        badgeEl.classList.add('hidden');
      }
    }

    document.getElementById('detail-category').textContent = product.category;
    document.getElementById('detail-title').textContent = product.name;
    document.getElementById('detail-rating').textContent = `${product.rating.toFixed(1)} (${product.reviewCount} reviews)`;
    document.getElementById('detail-price').textContent = formatPrice(product.price);

    const origPriceEl = document.getElementById('detail-original-price');
    if (origPriceEl) {
      if (product.originalPrice && product.originalPrice > product.price) {
        origPriceEl.textContent = formatPrice(product.originalPrice);
        origPriceEl.classList.remove('hidden');
      } else {
        origPriceEl.classList.add('hidden');
      }
    }

    document.getElementById('detail-short-desc').textContent = product.shortDescription;
    document.getElementById('detail-full-desc').textContent = product.description;
    document.getElementById('detail-material').textContent = product.material;
    document.getElementById('detail-care').textContent = product.care;
    document.getElementById('detail-fit').textContent = product.fit;

    // Color & Size selection state
    let selectedColor = product.colors[0].name;
    let selectedSize = product.sizes.includes('M') ? 'M' : product.sizes[0];
    let quantity = 1;

    const selectedColorLabel = document.getElementById('detail-selected-color');
    const colorContainer = document.getElementById('detail-colors');
    if (colorContainer) {
      const renderColors = () => {
        if (selectedColorLabel) selectedColorLabel.textContent = selectedColor;
        colorContainer.innerHTML = product.colors
          .map((c) => {
            const active = c.name === selectedColor;
            return `
              <button type="button" data-color="${escapeHtml(c.name)}" aria-label="${escapeHtml(c.name)}" class="w-9 h-9 rounded-full flex items-center justify-center border-2 transition ${
              active ? 'border-blue-600 scale-105 ring-2 ring-blue-100' : 'border-slate-300 hover:border-slate-400'
            }" style="background-color: ${c.hex}">
                ${active ? `<span class="w-2.5 h-2.5 rounded-full bg-white shadow"></span>` : ''}
              </button>
            `;
          })
          .join('');
        colorContainer.querySelectorAll('[data-color]').forEach((btn) =>
          btn.addEventListener('click', () => {
            selectedColor = btn.dataset.color;
            renderColors();
          })
        );
      };
      renderColors();
    }

    const sizeContainer = document.getElementById('detail-sizes');
    if (sizeContainer) {
      const renderSizes = () => {
        sizeContainer.innerHTML = product.sizes
          .map((s) => {
            const active = s === selectedSize;
            return `
              <button type="button" data-size="${s}" class="h-11 px-4 rounded-xl text-sm font-semibold border transition ${
              active
                ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                : 'bg-white text-slate-700 border-slate-200 hover:border-blue-400 hover:text-blue-600'
            }">
                ${s}
              </button>
            `;
          })
          .join('');
        sizeContainer.querySelectorAll('[data-size]').forEach((btn) =>
          btn.addEventListener('click', () => {
            selectedSize = btn.dataset.size;
            renderSizes();
          })
        );
      };
      renderSizes();
    }

    // Quantity controls
    const qtyDisplay = document.getElementById('detail-qty-value');
    document.getElementById('detail-qty-dec')?.addEventListener('click', () => {
      if (quantity > 1) {
        quantity -= 1;
        if (qtyDisplay) qtyDisplay.textContent = String(quantity);
      }
    });
    document.getElementById('detail-qty-inc')?.addEventListener('click', () => {
      if (quantity < 10) {
        quantity += 1;
        if (qtyDisplay) qtyDisplay.textContent = String(quantity);
      }
    });

    // Add to bag & wishlist buttons
    document.getElementById('detail-add-to-cart')?.addEventListener('click', () => {
      addToCart(product.id, selectedSize, selectedColor, quantity);
    });

    const wishlistBtn = document.getElementById('detail-wishlist-btn');
    if (wishlistBtn) {
      const updateWishlistBtn = (saved) => {
        wishlistBtn.innerHTML = `${saved ? ICONS.heartFilled : ICONS.heart}<span>${saved ? 'Saved' : 'Save'}</span>`;
      };
      updateWishlistBtn(getWishlist().includes(product.id));
      wishlistBtn.addEventListener('click', () => {
        const saved = toggleWishlist(product.id);
        updateWishlistBtn(saved);
      });
    }

    // Size Guide Modal
    const sizeGuideModal = document.getElementById('size-guide-modal');
    document.getElementById('open-size-guide')?.addEventListener('click', () => {
      sizeGuideModal?.classList.remove('hidden');
    });
    document.getElementById('close-size-guide')?.addEventListener('click', () => {
      sizeGuideModal?.classList.add('hidden');
    });
    document.getElementById('size-guide-backdrop')?.addEventListener('click', () => {
      sizeGuideModal?.classList.add('hidden');
    });

    // Detail Tabs
    const tabBtns = document.querySelectorAll('[data-detail-tab]');
    const tabPanels = document.querySelectorAll('[data-detail-panel]');
    tabBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.detailTab;
        tabBtns.forEach((b) => {
          const active = b.dataset.detailTab === target;
          b.className = active
            ? 'pb-3 text-sm font-semibold text-blue-600 border-b-2 border-blue-600 transition'
            : 'pb-3 text-sm font-medium text-slate-500 hover:text-slate-800 border-b-2 border-transparent transition';
        });
        tabPanels.forEach((p) => {
          p.classList.toggle('hidden', p.dataset.detailPanel !== target);
        });
      });
    });

    // Related Products
    const relatedGrid = document.getElementById('related-products-grid');
    if (relatedGrid) {
      const related = products.filter((p) => p.id !== product.id).slice(0, 4);
      relatedGrid.innerHTML = related.map(createProductCardHTML).join('');
      bindProductCardActions(relatedGrid);
    }
  }

  function initContactPage() {
    renderSharedChrome('contact');

    const form = document.getElementById('contact-form');
    const successBanner = document.getElementById('contact-success-banner');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        form.reset();
        successBanner?.classList.remove('hidden');
        showToast('Message received! Our support team will reply within 24 hours.');
      });
    }

    // FAQ Accordion
    document.querySelectorAll('[data-faq-btn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const content = btn.nextElementSibling;
        const icon = btn.querySelector('[data-faq-icon]');
        const isOpen = !content.classList.contains('hidden');
        content.classList.toggle('hidden');
        if (icon) {
          icon.style.transform = isOpen ? 'rotate(0deg)' : 'rotate(180deg)';
        }
      });
    });
  }

  /* -------------------------------------------------------------------------- */
  /* Bootstrap by Page Data Attribute                                           */
  /* -------------------------------------------------------------------------- */
  document.addEventListener('DOMContentLoaded', () => {
    const page = document.body.dataset.page;
    if (page === 'home') initHomePage();
    else if (page === 'products') initProductsPage();
    else if (page === 'product-detail') initProductDetailPage();
    else if (page === 'contact') initContactPage();
  });
})();
