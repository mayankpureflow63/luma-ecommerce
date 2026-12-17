/* Luma — shared store, layout (header/footer) and UI helpers */
(function () {
  const D = window.LUMA_DATA;
  const KEYS = { cart: 'luma_cart_v1', wish: 'luma_wishlist_v1', order: 'luma_last_order_v1' };
  const SHIPPING = { freeOver: 2999, standard: 99, express: 249 };
  const CARD_SIZES = '(min-width: 1800px) 18vw, (min-width: 1200px) 22vw, (min-width: 768px) 31vw, 48vw';
  const MAIN_SIZES = '(min-width: 900px) 52vw, 100vw'; // product page photo
  const VERSION = new URL(document.currentScript.src).searchParams.get('v') || '0';

  /* ---------- helpers ---------- */
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const inr = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });
  const money = (n) => inr.format(n);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const byId = (id) => D.products.find((p) => p.id === id);
  const catBySlug = (slug) => D.categories.find((c) => c.slug === slug);
  const priceOf = (p) => (p.sale != null ? p.sale : p.price);
  const params = () => new URLSearchParams(location.search);

  const read = (k, fallback) => {
    try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? fallback : v; } catch (e) { return fallback; }
  };
  const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* storage full or blocked */ } };

  /* ---------- icons ---------- */
  const I = {
    search: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    heart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-9.2-9.4C1.6 7.6 3.9 4 7.4 4c2 0 3.5 1.1 4.6 2.6C13.1 5.1 14.6 4 16.6 4c3.5 0 5.8 3.6 4.6 7.1-1.7 4.8-9.2 9.4-9.2 9.4Z"/></svg>',
    bag: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1 12.5a1 1 0 0 1-1 .9H7a1 1 0 0 1-1-.9L5 8Z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/></svg>',
    menu: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h18M3 12h18M3 17h18"/></svg>',
    close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    chevron: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
    trash: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9 7V4.5h6V7M6.5 7l1 13h9l1-13"/></svg>',
    truck: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 6h11v10h-11zM13.5 9.5h4l3 3.2V16h-7z"/><circle cx="6.5" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></svg>',
    returns: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h11a5 5 0 0 1 0 10H8"/><path d="m8 5-4 4 4 4"/></svg>',
    shield: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.2 7.5 9.5 4.3-1.3 7.5-4.9 7.5-9.5V6L12 3Z"/><path d="m8.8 12 2.2 2.2 4.3-4.4"/></svg>',
    leaf: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19c0-8 5-13 15-14-1 10-6 15-14 15"/><path d="M5 19 13 11"/></svg>',
    minus: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12h12"/></svg>',
    plus: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6v12M6 12h12"/></svg>',
    filter: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M7 12h10M10 18h4"/></svg>',
    lock: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10.5" width="14" height="10" rx="1.5"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/></svg>',
  };

  /* ---------- store ---------- */
  const Store = {
    cart() { return read(KEYS.cart, []).filter((l) => byId(l.id)); },
    wishlist() { return read(KEYS.wish, []).filter((id) => byId(id)); },
    cartCount() { return Store.cart().reduce((n, l) => n + l.qty, 0); },
    inWishlist(id) { return Store.wishlist().includes(id); },

    addToCart(id, size, color, qty = 1) {
      const p = byId(id);
      if (!p || !p.stock) return { ok: false, msg: 'This product is out of stock.' };
      const cart = Store.cart();
      const key = id + '|' + size + '|' + color;
      const line = cart.find((l) => l.key === key);
      if (line) line.qty = Math.min(10, line.qty + qty);
      else cart.push({ key, id, size, color, qty: Math.min(10, qty) });
      write(KEYS.cart, cart);
      Store.emit();
      return { ok: true };
    },
    setQty(key, qty) {
      const cart = Store.cart();
      const line = cart.find((l) => l.key === key);
      if (!line) return;
      line.qty = Math.max(1, Math.min(10, qty));
      write(KEYS.cart, cart);
      Store.emit();
    },
    removeFromCart(key) { write(KEYS.cart, Store.cart().filter((l) => l.key !== key)); Store.emit(); },
    clearCart() { write(KEYS.cart, []); Store.emit(); },

    toggleWishlist(id) {
      let w = Store.wishlist();
      const had = w.includes(id);
      w = had ? w.filter((x) => x !== id) : [id, ...w];
      write(KEYS.wish, w);
      Store.emit();
      return !had;
    },
    removeFromWishlist(id) { write(KEYS.wish, Store.wishlist().filter((x) => x !== id)); Store.emit(); },

    totals(method = 'standard') {
      const lines = Store.cart().map((l) => { const p = byId(l.id); return { ...l, p, unit: priceOf(p), total: priceOf(p) * l.qty }; });
      const subtotal = lines.reduce((s, l) => s + l.total, 0);
      const mrp = lines.reduce((s, l) => s + l.p.price * l.qty, 0);
      let shipping = 0;
      if (lines.length) {
        if (method === 'express') shipping = SHIPPING.express;
        else shipping = subtotal >= SHIPPING.freeOver ? 0 : SHIPPING.standard;
      }
      return { lines, subtotal, savings: mrp - subtotal, shipping, total: subtotal + shipping };
    },

    saveOrder(o) { write(KEYS.order, o); },
    lastOrder() { return read(KEYS.order, null); },

    emit() { document.dispatchEvent(new CustomEvent('luma:update')); },
  };
  // keep tabs in sync
  window.addEventListener('storage', (e) => { if (e.key === KEYS.cart || e.key === KEYS.wish) Store.emit(); });

  /* ---------- layout ---------- */
  const page = document.body.dataset.page || '';
  // menu order: About, (Categories), Shop All, Sale, New In
  const navLinks = [
    { href: 'about.html', label: 'About', key: 'about' },
    { href: 'shop.html', label: 'Shop All', key: 'shop' },
    { href: 'shop.html?sale=1', label: 'Sale', key: 'sale' },
    { href: 'shop.html?new=1', label: 'New In', key: 'new' },
  ];

  function headerHTML() {
    const cats = D.categories.map((c) => `<li><a href="shop.html?cat=${c.slug}">${esc(c.name)}</a></li>`).join('');
    return `
    <a class="skip-link" href="#main">Skip to content</a>
    <header class="site-header" id="site-header">
      <div class="container header-inner">
        <button class="icon-btn menu-toggle" type="button" aria-label="Open menu" aria-controls="mobile-nav" aria-expanded="false">${I.menu}</button>
        <a class="logo" href="index.html" aria-label="Luma home"><img class="logo-dark" src="assets/img/logo-black.svg" alt="Luma" width="116" height="23"><img class="logo-light" src="assets/img/logo-white.svg" alt="Luma" width="116" height="23"></a>
        <nav class="main-nav" aria-label="Main">
          <ul>
            <li><a href="about.html" data-nav="about">About</a></li>
            <li class="has-mega">
              <button type="button" class="mega-trigger" aria-expanded="false" aria-controls="mega">Categories ${I.chevron}</button>
              <div class="mega" id="mega">
                <div class="container mega-inner">
                  <div><p class="eyebrow">Shop by category</p><ul class="mega-list">${cats}</ul></div>
                  <a class="mega-feature" href="shop.html?new=1">
                    <img ${D.imgAttrs(D.story[0], 400, 280, '340px')} alt="" loading="lazy">
                    <span>New season arrivals ${I.arrow}</span>
                  </a>
                </div>
              </div>
            </li>
            <li><a href="shop.html" data-nav="shop">Shop All</a></li>
            <li><a href="shop.html?sale=1" data-nav="sale">Sale</a></li>
            <li><a href="shop.html?new=1" data-nav="new">New In</a></li>
          </ul>
        </nav>
        <div class="header-actions">
          <button class="icon-btn search-toggle" type="button" aria-label="Search" aria-controls="search-panel" aria-expanded="false">${I.search}</button>
          <a class="icon-btn" href="wishlist.html" aria-label="Wishlist">${I.heart}<span class="badge" data-wish-count hidden>0</span></a>
          <a class="icon-btn" href="cart.html" aria-label="Cart">${I.bag}<span class="badge" data-cart-count hidden>0</span></a>
        </div>
      </div>
      <div class="search-panel" id="search-panel" hidden>
        <form class="container search-form" action="shop.html" role="search">
          <label class="visually-hidden" for="site-search">Search products</label>
          ${I.search}
          <input id="site-search" name="q" type="search" placeholder="Search tees, runners, hoodies…" autocomplete="off">
          <button class="btn btn-dark btn-sm" type="submit">Search</button>
          <button class="icon-btn search-close" type="button" aria-label="Close search">${I.close}</button>
        </form>
      </div>
    </header>
    <div class="drawer-backdrop" data-close-drawer hidden></div>
    <aside class="drawer" id="mobile-nav" aria-label="Menu" aria-hidden="true">
      <div class="drawer-head">
        <img src="assets/img/logo-black.svg" alt="Luma" width="96" height="19">
        <button class="icon-btn" type="button" data-close-drawer aria-label="Close menu">${I.close}</button>
      </div>
      <form class="drawer-search" action="shop.html" role="search">
        <label class="visually-hidden" for="drawer-search">Search products</label>
        <input id="drawer-search" name="q" type="search" placeholder="Search products">
        <button type="submit" class="icon-btn" aria-label="Search">${I.search}</button>
      </form>
      <nav aria-label="Mobile">
        <ul class="drawer-links">${navLinks.map((l) => `<li><a href="${l.href}" data-nav="${l.key}">${l.label}</a></li>`).join('')}</ul>
        <p class="eyebrow drawer-eyebrow">Categories</p>
        <ul class="drawer-cats">${cats}</ul>
      </nav>
      <div class="drawer-foot">
        <a href="wishlist.html">Wishlist (<span data-wish-count-plain>0</span>)</a>
        <a href="cart.html">Cart (<span data-cart-count-plain>0</span>)</a>
      </div>
    </aside>
    <div class="toast-region" aria-live="polite" aria-atomic="true"></div>`;
  }

  function footerHTML() {
    const year = new Date().getFullYear();
    const cats = D.categories.slice(0, 6).map((c) => `<li><a href="shop.html?cat=${c.slug}">${esc(c.name)}</a></li>`).join('');
    const cats2 = D.categories.slice(6).map((c) => `<li><a href="shop.html?cat=${c.slug}">${esc(c.name)}</a></li>`).join('');
    return `
    <footer class="site-footer">
      <div class="container footer-grid">
        <div class="footer-brand">
          <a href="index.html" aria-label="Luma home"><img src="assets/img/logo-white.svg" alt="Luma" width="132" height="26"></a>
          <p>Premium sportswear, within reach. Designed for movement since 2002.</p>
          <ul class="footer-perks">
            <li>${I.truck} Free shipping over ${money(SHIPPING.freeOver)}</li>
            <li>${I.returns} 30-day easy returns</li>
            <li>${I.shield} Secure checkout</li>
          </ul>
        </div>
        <div><h2 class="footer-h">Shop</h2><ul>${cats}</ul></div>
        <div><h2 class="footer-h">More</h2><ul>${cats2}</ul></div>
        <div><h2 class="footer-h">Luma</h2><ul>
          <li><a href="about.html">Our story</a></li>
          <li><a href="shop.html?new=1">New arrivals</a></li>
          <li><a href="shop.html?sale=1">Sale</a></li>
          <li><a href="wishlist.html">Wishlist</a></li>
          <li><a href="cart.html">Cart</a></li>
        </ul></div>
        <div><h2 class="footer-h">Customer care</h2><ul class="footer-contact">
          <li>care@luma.example</li>
          <li>+91 80 4000 2002</li>
          <li>Mon–Sat, 10am–7pm IST</li>
          <li>Bengaluru, India</li>
        </ul></div>
      </div>
      <div class="container footer-bottom">
        <p>© ${year} Luma Sportswear. All rights reserved. <span class="footer-demo">Demo store: payments run in test mode only.</span></p>
        <p class="footer-credit">Designed by <img src="assets/img/pureflow-logo.webp" alt="" width="14" height="14" loading="lazy" decoding="async"> <strong>PureFlow Studios</strong></p>
      </div>
    </footer>`;
  }

  function mountLayout() {
    const h = document.getElementById('site-header-slot');
    const f = document.getElementById('site-footer-slot');
    if (h) h.outerHTML = headerHTML();
    if (f) f.outerHTML = footerHTML();
    // pages that open with a full-screen photo get a transparent header over it
    if (document.querySelector('main .hero, main .about-hero')) {
      document.body.classList.add('has-hero');
      $('#site-header').classList.add('is-overlay');
    }
    wireHeader();
    updateCounts();
    // highlight where you are: About, Shop All, Sale or New In
    const q = params();
    setNavCurrent(page === 'about' ? 'about' : page === 'shop' ? (q.get('sale') === '1' ? 'sale' : q.get('new') === '1' ? 'new' : 'shop') : '');
  }

  function setNavCurrent(key) {
    $$('[data-nav]').forEach((a) => { if (a.dataset.nav === key) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  }

  function updateCounts() {
    const c = Store.cartCount();
    const w = Store.wishlist().length;
    $$('[data-cart-count]').forEach((b) => { b.textContent = c > 99 ? '99+' : c; b.hidden = c === 0; });
    $$('[data-wish-count]').forEach((b) => { b.textContent = w; b.hidden = w === 0; });
    $$('[data-cart-count-plain]').forEach((b) => (b.textContent = c));
    $$('[data-wish-count-plain]').forEach((b) => (b.textContent = w));
    const cartLink = $('.header-actions a[href="cart.html"]');
    if (cartLink) cartLink.setAttribute('aria-label', `Cart, ${c} item${c === 1 ? '' : 's'}`);
    const wishLink = $('.header-actions a[href="wishlist.html"]');
    if (wishLink) wishLink.setAttribute('aria-label', `Wishlist, ${w} item${w === 1 ? '' : 's'}`);
  }
  document.addEventListener('luma:update', updateCounts);

  function wireHeader() {
    // sticky shadow
    const header = $('#site-header');
    const onScroll = () => {
      if (!header) return;
      const scrolled = window.scrollY > 8;
      header.classList.toggle('is-scrolled', scrolled);
      // transparent only while sitting on the hero with nothing open
      header.classList.toggle('is-clear', header.classList.contains('is-overlay') && !scrolled && $('#search-panel').hidden);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // search panel
    const panel = $('#search-panel');
    const toggle = $('.search-toggle');
    const openSearch = (open) => {
      panel.hidden = !open;
      onScroll();
      toggle.setAttribute('aria-expanded', String(open));
      if (open) { const q = params().get('q'); const inp = $('#site-search'); if (q) inp.value = q; inp.focus(); }
    };
    toggle.addEventListener('click', () => openSearch(panel.hidden));
    $('.search-close').addEventListener('click', () => { openSearch(false); toggle.focus(); });

    // mega menu (click/keyboard friendly; hover handled in CSS on wide screens)
    const mt = $('.mega-trigger');
    const li = mt.closest('.has-mega');
    mt.addEventListener('click', () => { const o = !li.classList.contains('open'); li.classList.toggle('open', o); mt.setAttribute('aria-expanded', String(o)); });
    document.addEventListener('click', (e) => { if (!li.contains(e.target)) { li.classList.remove('open'); mt.setAttribute('aria-expanded', 'false'); } });

    // drawer
    const drawer = $('#mobile-nav');
    const backdrop = $('.drawer-backdrop');
    const menuBtn = $('.menu-toggle');
    const setDrawer = (open) => {
      drawer.classList.toggle('open', open);
      drawer.setAttribute('aria-hidden', String(!open));
      backdrop.hidden = !open;
      menuBtn.setAttribute('aria-expanded', String(open));
      document.body.classList.toggle('no-scroll', open);
      if (open) $('a, button, input', drawer).focus(); else menuBtn.focus();
    };
    drawer.inert = true;
    menuBtn.addEventListener('click', () => { drawer.inert = false; setDrawer(true); });
    $$('[data-close-drawer]').forEach((b) => b.addEventListener('click', () => { setDrawer(false); drawer.inert = true; }));

    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      if (drawer.classList.contains('open')) { setDrawer(false); drawer.inert = true; }
      if (!panel.hidden) { openSearch(false); toggle.focus(); }
      if (li.classList.contains('open')) { li.classList.remove('open'); mt.setAttribute('aria-expanded', 'false'); mt.focus(); }
    });
    window.addEventListener('resize', () => { if (window.innerWidth >= 1024 && drawer.classList.contains('open')) { setDrawer(false); drawer.inert = true; } });
  }

  /* ---------- toast ---------- */
  let toastTimer;
  function toast(msg, link) {
    const r = $('.toast-region');
    if (!r) return;
    r.innerHTML = `<div class="toast">${I.check}<span>${msg}</span>${link ? `<a href="${link.href}">${link.label}</a>` : ''}</div>`;
    requestAnimationFrame(() => $('.toast', r).classList.add('show'));
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { const t = $('.toast', r); if (t) t.classList.remove('show'); }, 3200);
  }

  /* ---------- product card ---------- */
  function priceHTML(p) {
    if (p.sale != null) {
      const off = Math.round((1 - p.sale / p.price) * 100);
      return `<span class="price-now">${money(p.sale)}</span><s class="price-was">${money(p.price)}</s><span class="price-off">${off}% off</span>`;
    }
    return `<span class="price-now">${money(p.price)}</span>`;
  }
  function badgesHTML(p) {
    const b = [];
    if (!p.stock) b.push('<span class="tag tag-muted">Sold out</span>');
    else if (p.sale != null) b.push('<span class="tag tag-accent">Sale</span>');
    if (p.tags.includes('new')) b.push('<span class="tag">New</span>');
    else if (p.tags.includes('best') && p.stock) b.push('<span class="tag">Best seller</span>');
    return b.length ? `<div class="card-tags">${b.join('')}</div>` : '';
  }
  // Quick add: pick a size straight from the card (first colour), no product page needed
  const shortSize = (s) => s.replace(/^UK /, '').replace(/ \(.*\)$/, '');
  function quickAddHTML(p) {
    if (!p.stock) return '';
    const one = p.sizes.length === 1;
    return `
        <div class="quick-add" role="group" aria-label="Quick add ${esc(p.name)}">
          <span class="qa-label">Quick add</span>
          <div class="qa-sizes">${one
            ? `<button type="button" class="qa-one" data-qa="${p.id}" data-size="${esc(p.sizes[0])}" aria-label="Add ${esc(p.name)} to cart">${I.bag} Add</button>`
            : p.sizes.map((s) => `<button type="button" data-qa="${p.id}" data-size="${esc(s)}" aria-label="Add ${esc(p.name)}, size ${esc(s)}, to cart">${esc(shortSize(s))}</button>`).join('')}</div>
        </div>`;
  }

  function cardHTML(p, opts = {}) {
    const cat = catBySlug(p.cat);
    const wished = Store.inWishlist(p.id);
    return `
    <article class="card${p.stock ? '' : ' is-oos'}" data-product="${p.id}" data-color="${esc(p.colors[0].name)}">
      <div class="card-media">
        <a href="product.html?id=${p.id}" tabindex="-1" aria-hidden="true">
          <img class="img-a" ${D.imgAttrs(p.images[0], 480, 600, CARD_SIZES)} alt="" loading="${opts.eager ? 'eager' : 'lazy'}" width="480" height="600">
          ${isTouch() ? '' : `<img class="img-b" ${D.imgAttrs(p.images[1], 480, 600, CARD_SIZES)} alt="" loading="lazy" fetchpriority="low" width="480" height="600">`}
        </a>
        ${badgesHTML(p)}
        <button class="wish-btn" type="button" data-wish="${p.id}" aria-pressed="${wished}" aria-label="${wished ? 'Remove from' : 'Add to'} wishlist: ${esc(p.name)}">${I.heart}</button>
        ${opts.quickAdd === false ? '' : quickAddHTML(p)}
      </div>
      <div class="card-body">
        <p class="card-cat">${esc(cat.name)}</p>
        <h3 class="card-title"><a href="product.html?id=${p.id}">${esc(p.name)}</a></h3>
        <p class="price">${priceHTML(p)}</p>
        <div class="card-swatches" role="group" aria-label="${p.colors.length} colour${p.colors.length > 1 ? 's' : ''}">
          ${p.colors.map((c, i) => `<button type="button" data-swatch="${esc(c.name)}" style="--sw:${c.hex}" title="${esc(c.name)}" aria-label="Show ${esc(p.name)} in ${esc(c.name)}" aria-pressed="${i === 0}"></button>`).join('')}
        </div>
      </div>
    </article>`;
  }

  // quick add. Desktop: shows on hover. Touch screens: the first tap on the photo shows it
  // (like hover), a second tap on the photo opens the product page.
  const isTouch = () => window.matchMedia('(hover: none)').matches;
  document.addEventListener('click', (e) => {
    const photo = e.target.closest('.card-media > a');
    if (photo && isTouch()) {
      const card = photo.closest('.card');
      if ($('.quick-add', card) && !card.classList.contains('qa-open')) {
        e.preventDefault();
        $$('.card.qa-open').forEach((c) => c.classList.remove('qa-open'));
        card.classList.add('qa-open');
        return;
      }
    }
    const b = e.target.closest('[data-qa]');
    if (!b) { if (!e.target.closest('.quick-add')) $$('.card.qa-open').forEach((c) => c.classList.remove('qa-open')); return; }
    e.preventDefault();
    const p = byId(b.dataset.qa);
    const color = (b.closest('.card') && b.closest('.card').dataset.color) || p.colors[0].name;
    const r = Store.addToCart(p.id, b.dataset.size, color, 1);
    if (!r.ok) { toast(r.msg); return; }
    b.classList.add('is-added');
    setTimeout(() => b.classList.remove('is-added'), 1200);
    $$('[data-cart-count]').forEach((x) => { x.classList.remove('bump'); void x.offsetWidth; x.classList.add('bump'); });
    const card = b.closest('.card');
    if (card) setTimeout(() => card.classList.remove('qa-open'), 600);
    toast(`Added ${esc(p.name)} (${esc(b.dataset.size)}, ${esc(color)})`, { href: 'cart.html', label: 'View cart' });
  });

  // show a card in another colour: swap its photos, remember the colour, carry it to the product page
  function setCardColor(card, color) {
    const p = byId(card.dataset.product);
    if (!p || !p.colors.some((c) => c.name === color)) return;
    card.dataset.color = color;
    const imgs = D.imagesFor(p, color);
    const a = card.querySelector('.img-a');
    const b = card.querySelector('.img-b');
    if (a) D.setImg(a, imgs[0], 480, 600, CARD_SIZES);
    if (b) D.setImg(b, imgs[1] || imgs[0], 480, 600, CARD_SIZES);
    card.querySelectorAll('[data-swatch]').forEach((s) => s.setAttribute('aria-pressed', String(s.dataset.swatch === color)));
    const href = 'product.html?id=' + p.id + (color === p.colors[0].name ? '' : '&color=' + encodeURIComponent(color));
    card.querySelectorAll('a[href^="product.html"]').forEach((l) => l.setAttribute('href', href));
  }
  document.addEventListener('click', (e) => {
    const s = e.target.closest('[data-swatch]');
    if (!s) return;
    e.preventDefault();
    setCardColor(s.closest('.card'), s.dataset.swatch);
  });

  // delegated wishlist toggles on cards
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-wish]');
    if (!b) return;
    e.preventDefault();
    const id = b.dataset.wish;
    const on = Store.toggleWishlist(id);
    const p = byId(id);
    $$(`[data-wish="${id}"]`).forEach((x) => {
      x.setAttribute('aria-pressed', String(on));
      if (x.classList.contains('wish-btn')) x.setAttribute('aria-label', `${on ? 'Remove from' : 'Add to'} wishlist: ${p.name}`);
    });
    toast(on ? `${esc(p.name)} saved to wishlist` : `${esc(p.name)} removed from wishlist`, on ? { href: 'wishlist.html', label: 'View' } : null);
  });

  // newsletter forms (any .newsletter-form)
  document.addEventListener('submit', (e) => {
    const f = e.target.closest('.newsletter-form');
    if (!f) return;
    e.preventDefault();
    const inp = $('input[type="email"]', f);
    const msg = $('.form-msg', f);
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(inp.value.trim());
    inp.setAttribute('aria-invalid', String(!ok));
    if (!ok) { msg.textContent = 'Please enter a valid email address, e.g. name@example.com'; msg.className = 'form-msg is-error'; inp.focus(); return; }
    msg.textContent = 'You’re in. Look out for 10% off your first order in your inbox.';
    msg.className = 'form-msg is-success';
    inp.value = '';
  });

  window.Luma = { D, Store, I, $, $$, money, esc, byId, catBySlug, priceOf, params, cardHTML, priceHTML, toast, SHIPPING, MAIN_SIZES, setNavCurrent, setCardColor };

  mountLayout();

  /* ---------- instant clicks ---------- */
  // a page shown from memory (prepared early, or the Back button) may hold an old cart / wishlist: refresh it
  const refresh = () => {
    Store.emit();
    $$('[data-wish]').forEach((b) => b.setAttribute('aria-pressed', String(Store.inWishlist(b.dataset.wish))));
  };
  document.addEventListener('prerenderingchange', refresh);
  window.addEventListener('pageshow', (e) => { if (e.persisted) refresh(); });

  const saveData = !!(navigator.connection && navigator.connection.saveData);

  // Chrome / Edge / Android: get the page ready while the finger or cursor is still on the link
  if (!saveData && HTMLScriptElement.supports && HTMLScriptElement.supports('speculationrules')) {
    const s = document.createElement('script');
    s.type = 'speculationrules';
    const live = ['cart', 'checkout', 'wishlist', 'thank-you'].map((n) => ({ href_matches: `*/${n}.html*` }));
    s.textContent = JSON.stringify({
      prerender: [{ where: { and: [{ href_matches: '/*' }, { not: { or: live } }] }, eagerness: 'moderate' }],
      prefetch: [{ where: { or: live }, eagerness: 'moderate' }],
    });
    document.head.append(s);
  }

  // every browser: start the product photo as soon as a product link is touched or hovered
  const warmed = new Set();
  const warm = (e) => {
    const a = e.target.closest && e.target.closest('a[href*="product.html?id="]');
    if (!a || saveData || warmed.has(a.href)) return;
    warmed.add(a.href);
    const q = new URL(a.href).searchParams;
    const p = byId(q.get('id'));
    if (p) D.setImg(new Image(), D.imagesFor(p, q.get('color'))[0], 800, 1000, MAIN_SIZES);
  };
  document.addEventListener('touchstart', warm, { passive: true });
  document.addEventListener('mouseover', warm, { passive: true });

  // keep pages, CSS and JS on the device so a click never waits for a slow or stuck connection (see sw.js)
  if ('serviceWorker' in navigator && location.hostname !== 'localhost') {
    const go = () => navigator.serviceWorker.register('sw.js?v=' + VERSION, { updateViaCache: 'none' }).catch(() => {});
    if (document.readyState === 'complete') go(); else window.addEventListener('load', go);
  }
})();
