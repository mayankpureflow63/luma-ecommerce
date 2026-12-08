(function () {
  const { D, Store, $, $$, esc, byId, cardHTML, toast, I } = window.Luma;
  const root = $('#wish-root');

  const render = () => {
    const ids = Store.wishlist();
    $('#wish-sub').textContent = ids.length ? `${ids.length} saved item${ids.length === 1 ? '' : 's'}. Choose a size and colour, then move them to your cart.` : '';

    if (!ids.length) {
      const picks = D.products.filter((p) => p.tags.includes('new') && p.stock).slice(0, 4);
      root.innerHTML = `
        <div class="empty">
          <div class="empty-icon">${I.heart}</div>
          <h2>Your wishlist is empty</h2>
          <p>Tap the heart on any product to save it here for later. Your wishlist stays saved on this device.</p>
          <div class="btns"><a class="btn btn-dark" href="shop.html">Discover products</a><a class="btn btn-outline" href="shop.html?new=1">New arrivals</a></div>
          <div class="empty-suggest"><h3>Fresh this season</h3><div class="grid-products">${picks.map(cardHTML).join('')}</div></div>
        </div>`;
      return;
    }

    root.innerHTML = `<div class="grid-products wish-grid">${ids.map((id) => {
      const p = byId(id);
      const card = cardHTML(p, { quickAdd: false }).replace(/<\/article>\s*$/, '');
      return `${card}
        <div class="card-actions" data-id="${p.id}">
          <div class="row">
            <div><label class="visually-hidden" for="ws-${p.id}">Size for ${esc(p.name)}</label>
              <select class="select" id="ws-${p.id}" data-size ${p.stock ? '' : 'disabled'}>
                ${p.sizes.length > 1 ? '<option value="">Size</option>' : ''}${p.sizes.map((s) => `<option>${esc(s)}</option>`).join('')}
              </select></div>
            <div><label class="visually-hidden" for="wc-${p.id}">Colour for ${esc(p.name)}</label>
              <select class="select" id="wc-${p.id}" data-color ${p.stock ? '' : 'disabled'}>
                ${p.colors.map((c) => `<option>${esc(c.name)}</option>`).join('')}
              </select></div>
          </div>
          <p class="field-error" data-err role="alert"></p>
          ${p.stock
            ? `<button class="btn btn-dark btn-block" type="button" data-move>${I.bag} Move to cart</button>`
            : `<button class="btn btn-block" type="button" disabled aria-disabled="true">Out of stock</button>`}
          <button class="link-btn" type="button" data-remove style="justify-self:center">${I.trash} Remove</button>
        </div>
      </article>`;
    }).join('')}</div>`;

    $$('.card-actions', root).forEach((box) => {
      const p = byId(box.dataset.id);
      const move = $('[data-move]', box);
      if (move) move.addEventListener('click', () => {
        const size = $('[data-size]', box).value;
        const color = $('[data-color]', box).value;
        if (!size) {
          $('[data-err]', box).textContent = 'Please choose a size.';
          $('[data-size]', box).setAttribute('aria-invalid', 'true');
          $('[data-size]', box).focus();
          return;
        }
        const r = Store.addToCart(p.id, size, color, 1);
        if (!r.ok) { toast(r.msg); return; }
        Store.removeFromWishlist(p.id);
        toast(`${esc(p.name)} moved to cart`, { href: 'cart.html', label: 'View cart' });
      });
      $('[data-color]', box).addEventListener('change', (e) => { const card = box.closest('.card'); if (card) window.Luma.setCardColor(card, e.target.value); });
      $('[data-size]', box).addEventListener('change', (e) => { e.target.removeAttribute('aria-invalid'); $('[data-err]', box).textContent = ''; });
      $('[data-remove]', box).addEventListener('click', () => { Store.removeFromWishlist(p.id); toast(`${esc(p.name)} removed from wishlist`); });
    });
  };

  document.addEventListener('luma:update', render);
  render();
})();
