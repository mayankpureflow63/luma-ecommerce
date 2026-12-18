(function () {
  const { D, Store, $, $$, esc, money, byId, catBySlug, priceHTML, cardHTML, toast, I, params, SHIPPING, MAIN_SIZES } = window.Luma;
  const root = $('#pdp-root');
  const p = byId(params().get('id'));

  if (!p) {
    document.title = 'Product not found — Luma';
    root.innerHTML = `
      <div class="empty">
        <div class="empty-icon">${I.search}</div>
        <h1 style="font-size:clamp(1.6rem,1.2rem+1.4vw,2.4rem)">We can’t find that product</h1>
        <p>It may have sold out or the link may be wrong. Browse the full collection instead.</p>
        <div class="btns"><a class="btn btn-dark" href="shop.html">Shop all products</a><a class="btn btn-outline" href="index.html">Back to home</a></div>
      </div>`;
    $('#related-wrap').hidden = true;
    return;
  }

  const cat = catBySlug(p.cat);
  document.title = `${p.name} — Luma`;
  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.content = p.desc;

  const wantColor = params().get('color');
  const startColor = p.colors.some((c) => c.name === wantColor) ? wantColor : p.colors[0].name;
  const sel = { img: 0, color: startColor, size: p.sizes.length === 1 ? p.sizes[0] : null, qty: 1 };
  let imgs = D.imagesFor(p, sel.color);
  const tags = [];
  if (!p.stock) tags.push('<span class="tag tag-muted">Sold out</span>');
  else if (p.sale != null) tags.push('<span class="tag tag-accent">Sale</span>');
  if (p.tags.includes('new')) tags.push('<span class="tag">New</span>');

  root.innerHTML = `
    <header class="page-head" style="padding-bottom:20px">
      <ol class="crumbs" aria-label="Breadcrumb">
        <li><a href="index.html">Home</a></li>
        <li><a href="shop.html">Shop</a></li>
        <li><a href="shop.html?cat=${cat.slug}">${esc(cat.name)}</a></li>
        <li><span aria-current="page">${esc(p.name)}</span></li>
      </ol>
    </header>
    <div class="pdp">
      <div class="gallery" aria-label="Product images">
        <div class="gallery-main">
          <img id="main-img" ${D.imgAttrs(imgs[0], 800, 1000, MAIN_SIZES)} alt="${esc(p.name)} in ${esc(sel.color)}, image 1 of ${imgs.length}" width="1100" height="1375">
          ${tags.length ? `<div class="card-tags">${tags.join('')}</div>` : ''}
          <div class="gallery-nav">
            <button type="button" class="prev" aria-label="Previous image">${I.arrow}</button>
            <button type="button" class="next" aria-label="Next image">${I.arrow}</button>
          </div>
        </div>
        <div class="thumbs" role="group" aria-label="Choose image">
          ${imgs.map((src, i) => `<button type="button" data-img="${i}" aria-label="Show image ${i + 1}" aria-current="${i === 0}"><img ${D.imgAttrs(src, 100, 125, '84px')} alt=""></button>`).join('')}
        </div>
      </div>

      <div class="pdp-info">
        <p class="card-cat"><a href="shop.html?cat=${cat.slug}">${esc(cat.name)}</a></p>
        <h1>${esc(p.name)}</h1>
        <p class="price">${priceHTML(p)}</p>
        <p class="tax">Inclusive of all taxes · SKU ${esc(p.sku)}</p>
        <p class="pdp-desc">${esc(p.desc)}</p>
        <p class="stock${p.stock ? '' : ' out'}">${p.stock ? 'In stock, ready to ship' : 'Out of stock'}</p>

        <div class="opt">
          <div class="opt-head"><strong>Colour: <span class="sel" id="sel-color">${esc(sel.color)}</span></strong></div>
          <div class="swatch-opts" role="radiogroup" aria-label="Colour">
            ${p.colors.map((c) => `<button type="button" role="radio" aria-checked="${c.name === sel.color}" aria-label="${esc(c.name)}" title="${esc(c.name)}" data-color="${esc(c.name)}" style="--sw:${c.hex}" tabindex="${c.name === sel.color ? 0 : -1}"></button>`).join('')}
          </div>
        </div>

        <div class="opt">
          <div class="opt-head"><strong id="size-label">Size: <span class="sel" id="sel-size">${sel.size ? esc(sel.size) : 'Select a size'}</span></strong><span class="muted">Fit: ${esc(p.fit)}</span></div>
          <div class="size-grid" role="radiogroup" aria-labelledby="size-label" id="size-grid" style="--cols:${Math.min(6, p.sizes.length)}">
            ${p.sizes.map((s, i) => `<button type="button" role="radio" aria-checked="${sel.size === s}" data-size="${esc(s)}" tabindex="${(sel.size ? sel.size === s : i === 0) ? 0 : -1}">${esc(s)}</button>`).join('')}
          </div>
          <p class="field-error" id="size-error" role="alert"></p>
        </div>

        <div class="buy-row">
          <div class="qty" aria-label="Quantity">
            <button type="button" data-q="-1" aria-label="Decrease quantity">${I.minus}</button>
            <input id="qty" type="number" inputmode="numeric" min="1" max="10" value="1" aria-label="Quantity">
            <button type="button" data-q="1" aria-label="Increase quantity">${I.plus}</button>
          </div>
          <button class="btn btn-dark btn-add" type="button" id="add-btn" ${p.stock ? '' : 'disabled aria-disabled="true"'}>${p.stock ? `${I.bag} Add to cart` : 'Out of stock'}</button>
          <button class="wish-toggle" type="button" data-wish="${p.id}" aria-pressed="${Store.inWishlist(p.id)}" aria-label="Save to wishlist">${I.heart}</button>
        </div>
        ${p.stock ? '' : '<p class="oos-note">This item is currently out of stock. Save it to your wishlist and check back soon.</p>'}

        <ul class="pdp-perks">
          <li>${I.truck} Free shipping on orders over ${money(SHIPPING.freeOver)}. Delivery in 3–5 working days.</li>
          <li>${I.returns} Free returns and exchanges within 30 days.</li>
          <li>${I.shield} Secure checkout. This demo store takes no real payment.</li>
        </ul>

        <div class="specs">
          <details open>
            <summary>Specifications ${I.chevron}</summary>
            <div class="body">
              <table class="spec-table">
                <tr><th scope="row">Product name</th><td>${esc(p.name)}</td></tr>
                <tr><th scope="row">Category</th><td>${esc(cat.name)}</td></tr>
                <tr><th scope="row">Price</th><td>${p.sale != null ? `${money(p.sale)} <span class="muted">(MRP ${money(p.price)})</span>` : money(p.price)}</td></tr>
                <tr><th scope="row">Sizes</th><td>${p.sizes.map(esc).join(', ')}</td></tr>
                <tr><th scope="row">Colours</th><td>${p.colors.map((c) => esc(c.name)).join(', ')}</td></tr>
                <tr><th scope="row">Material</th><td>${esc(p.material)}</td></tr>
                <tr><th scope="row">Fit</th><td>${esc(p.fit)}</td></tr>
                <tr><th scope="row">Stock status</th><td>${p.stock ? 'In stock' : 'Out of stock'}</td></tr>
                <tr><th scope="row">SKU</th><td>${esc(p.sku)}</td></tr>
              </table>
            </div>
          </details>
          <details>
            <summary>Care instructions ${I.chevron}</summary>
            <div class="body"><p>${esc(p.care)}</p></div>
          </details>
          <details>
            <summary>Shipping &amp; returns ${I.chevron}</summary>
            <div class="body"><p>Standard delivery (3–5 working days) costs ${money(SHIPPING.standard)}, or is free on orders over ${money(SHIPPING.freeOver)}. Express delivery (1–2 working days) costs ${money(SHIPPING.express)}. Unworn items can be returned within 30 days for a full refund.</p></div>
          </details>
        </div>
      </div>
    </div>`;

  /* ---------- gallery ---------- */
  const mainImg = $('#main-img');
  let dimTimer;
  const showImg = (i) => {
    sel.img = (i + imgs.length) % imgs.length;
    const src = imgs[sel.img];
    // swap straight away when the photo is ready; only dim if it is taking a while
    clearTimeout(dimTimer);
    dimTimer = setTimeout(() => { mainImg.style.opacity = '.4'; }, 200);
    const pre = new Image();
    pre.onload = pre.onerror = () => {
      if (src !== imgs[sel.img]) return; // a newer click won
      clearTimeout(dimTimer);
      D.setImg(mainImg, src, 800, 1000, MAIN_SIZES); mainImg.style.opacity = '1';
    };
    D.setImg(pre, src, 800, 1000, MAIN_SIZES);
    mainImg.alt = `${p.name} in ${sel.color}, image ${sel.img + 1} of ${imgs.length}`;
    $$('.thumbs button').forEach((b) => b.setAttribute('aria-current', String(+b.dataset.img === sel.img)));
  };
  // once the page has loaded, fetch the other photos and colours so switching is instant
  const warmPhotos = () => [...imgs, ...p.colors.map((c) => D.imagesFor(p, c.name)[0])].forEach((src) => { const im = new Image(); im.fetchPriority = 'low'; D.setImg(im, src, 800, 1000, MAIN_SIZES); });
  if (!(navigator.connection && navigator.connection.saveData)) {
    if (document.readyState === 'complete') warmPhotos(); else window.addEventListener('load', warmPhotos, { once: true });
  }
  $$('.thumbs button').forEach((b) => b.addEventListener('click', () => showImg(+b.dataset.img)));
  $('.gallery-nav .prev').addEventListener('click', () => showImg(sel.img - 1));
  $('.gallery-nav .next').addEventListener('click', () => showImg(sel.img + 1));
  // swipe on touch
  let x0 = null;
  mainImg.parentElement.addEventListener('touchstart', (e) => (x0 = e.touches[0].clientX), { passive: true });
  mainImg.parentElement.addEventListener('touchend', (e) => {
    if (x0 == null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 40) showImg(sel.img + (dx < 0 ? 1 : -1));
    x0 = null;
  });

  /* ---------- radio groups (colour, size) with arrow-key support ---------- */
  const radioGroup = (container, attr, onPick) => {
    const btns = $$(`[data-${attr}]`, container);
    const pick = (b) => {
      btns.forEach((x) => { const on = x === b; x.setAttribute('aria-checked', String(on)); x.tabIndex = on ? 0 : -1; });
      onPick(b.dataset[attr]);
    };
    btns.forEach((b, i) => {
      b.addEventListener('click', () => pick(b));
      b.addEventListener('keydown', (e) => {
        const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
        if (!d) return;
        e.preventDefault();
        const n = btns[(i + d + btns.length) % btns.length];
        n.focus(); pick(n);
      });
    });
  };
  radioGroup($('.swatch-opts'), 'color', (v) => {
    sel.color = v; $('#sel-color').textContent = v;
    // switch the gallery to this colour's photos
    imgs = D.imagesFor(p, v);
    $$('.thumbs button img').forEach((im, i) => { if (imgs[i]) D.setImg(im, imgs[i], 100, 125, '84px'); });
    showImg(0);
    const u = new URL(location.href);
    if (v === p.colors[0].name) u.searchParams.delete('color'); else u.searchParams.set('color', v);
    history.replaceState(null, '', u.pathname.split('/').pop() + u.search);
  });
  radioGroup($('#size-grid'), 'size', (v) => {
    sel.size = v; $('#sel-size').textContent = v;
    $('#size-error').textContent = ''; $('#size-grid').classList.remove('has-error');
  });

  /* ---------- quantity ---------- */
  const qtyInput = $('#qty');
  const setQty = (n) => { sel.qty = Math.max(1, Math.min(10, n || 1)); qtyInput.value = sel.qty; $('[data-q="-1"]').disabled = sel.qty <= 1; $('[data-q="1"]').disabled = sel.qty >= 10; };
  $$('[data-q]').forEach((b) => b.addEventListener('click', () => setQty(sel.qty + +b.dataset.q)));
  qtyInput.addEventListener('change', () => setQty(parseInt(qtyInput.value, 10)));
  setQty(1);

  /* ---------- add to cart ---------- */
  $('#add-btn').addEventListener('click', () => {
    if (!p.stock) return;
    if (!sel.size) {
      $('#size-error').textContent = 'Please select a size to continue.';
      $('#size-grid').classList.add('has-error');
      $('#size-grid button').focus();
      return;
    }
    const r = Store.addToCart(p.id, sel.size, sel.color, sel.qty);
    if (!r.ok) { toast(r.msg); return; }
    $$('[data-cart-count]').forEach((b) => { b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); });
    toast(`Added ${sel.qty} × ${esc(p.name)} (${esc(sel.size)}, ${esc(sel.color)})`, { href: 'cart.html', label: 'View cart' });
  });

  /* ---------- related ---------- */
  const related = D.products.filter((x) => x.cat === p.cat && x.id !== p.id);
  const fill = D.products.filter((x) => x.cat !== p.cat && x.tags.includes('best') && x.stock);
  $('#related').innerHTML = [...related, ...fill].slice(0, 4).map(cardHTML).join('');
  $('#related-link').href = `shop.html?cat=${cat.slug}`;
  $('#related-link').firstChild.textContent = `Shop all ${cat.name} `;
})();
