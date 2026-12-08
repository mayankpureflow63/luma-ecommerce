(function () {
  const { D, Store, $, $$, esc, money, catBySlug, cardHTML, toast, I, SHIPPING } = window.Luma;
  const root = $('#cart-root');

  const render = () => {
    const t = Store.totals('standard');
    const count = t.lines.reduce((n, l) => n + l.qty, 0);
    $('#cart-sub').textContent = count ? `${count} item${count === 1 ? '' : 's'} in your cart` : '';

    if (!t.lines.length) {
      const picks = D.products.filter((p) => p.tags.includes('best') && p.stock).slice(0, 4);
      root.innerHTML = `
        <div class="empty">
          <div class="empty-icon">${I.bag}</div>
          <h2>Your cart is empty</h2>
          <p>Looks like you haven’t added anything yet. Start with our best sellers or browse the full collection.</p>
          <div class="btns">
            <a class="btn btn-dark" href="shop.html">Start shopping</a>
            ${Store.wishlist().length ? `<a class="btn btn-outline" href="wishlist.html">View wishlist (${Store.wishlist().length})</a>` : ''}
          </div>
          <div class="empty-suggest"><h3>Best sellers</h3><div class="grid-products">${picks.map(cardHTML).join('')}</div></div>
        </div>`;
      return;
    }

    const left = Math.max(0, SHIPPING.freeOver - t.subtotal);
    const pct = Math.min(100, Math.round((t.subtotal / SHIPPING.freeOver) * 100));
    root.innerHTML = `
      <div class="two-col">
        <section aria-label="Cart items">
          <ul>
            ${t.lines.map((l) => `
            <li class="line" data-key="${esc(l.key)}">
              <a class="line-img" href="product.html?id=${l.p.id}" tabindex="-1" aria-hidden="true"><img ${D.imgAttrs(D.imagesFor(l.p, l.color)[0], 120, 150, '120px')} alt="" loading="lazy"></a>
              <div class="line-main">
                <div class="line-top">
                  <div>
                    <p class="line-title"><a href="product.html?id=${l.p.id}">${esc(l.p.name)}</a></p>
                    <p class="line-meta">${esc(catBySlug(l.p.cat).name)} · Size ${esc(l.size)} · ${esc(l.color)}</p>
                    <p class="line-meta">${money(l.unit)} each${l.p.stock ? '' : ' · <strong style="color:var(--danger)">No longer in stock</strong>'}</p>
                  </div>
                  <p class="line-price">${money(l.total)}${l.p.sale != null ? `<s>${money(l.p.price * l.qty)}</s>` : ''}</p>
                </div>
                <div class="line-actions">
                  <div class="qty sm" role="group" aria-label="Quantity for ${esc(l.p.name)}">
                    <button type="button" data-dec aria-label="Decrease quantity" ${l.qty <= 1 ? 'disabled' : ''}>${I.minus}</button>
                    <input type="number" min="1" max="10" value="${l.qty}" aria-label="Quantity" data-qty>
                    <button type="button" data-inc aria-label="Increase quantity" ${l.qty >= 10 ? 'disabled' : ''}>${I.plus}</button>
                  </div>
                  <button type="button" class="link-btn" data-save>${I.heart} Move to wishlist</button>
                  <button type="button" class="link-btn" data-remove>${I.trash} Remove</button>
                </div>
              </div>
            </li>`).join('')}
          </ul>
          <a class="text-link" href="shop.html" style="margin-top:28px">Continue shopping ${I.arrow}</a>
        </section>

        <aside class="summary" aria-labelledby="sum-title">
          <h2 id="sum-title">Order summary</h2>
          <div class="ship-progress">
            ${left > 0 ? `You’re <strong>${money(left)}</strong> away from free shipping.` : `<strong>You’ve unlocked free shipping.</strong>`}
            <div class="ship-bar" aria-hidden="true"><i style="width:${pct}%"></i></div>
          </div>
          <div class="sum-row"><span>Subtotal (${count} item${count === 1 ? '' : 's'})</span><span>${money(t.subtotal)}</span></div>
          ${t.savings > 0 ? `<div class="sum-row save"><span>You save</span><span>−${money(t.savings)}</span></div>` : ''}
          <div class="sum-row"><span>Shipping</span><span>${t.shipping === 0 ? 'Free' : money(t.shipping)}</span></div>
          <div class="sum-total"><span>Estimated total<small>Inclusive of all taxes</small></span><span>${money(t.total)}</span></div>
          <a class="btn btn-dark btn-block" href="checkout.html">Proceed to checkout ${I.arrow}</a>
          <p class="secure-note">${I.lock} Secure checkout · Demo mode, no real payment taken</p>
        </aside>
      </div>`;

    $$('.line', root).forEach((li) => {
      const key = li.dataset.key;
      const line = t.lines.find((l) => l.key === key);
      $('[data-dec]', li).addEventListener('click', () => Store.setQty(key, line.qty - 1));
      $('[data-inc]', li).addEventListener('click', () => Store.setQty(key, line.qty + 1));
      $('[data-qty]', li).addEventListener('change', (e) => Store.setQty(key, parseInt(e.target.value, 10) || 1));
      $('[data-remove]', li).addEventListener('click', () => { Store.removeFromCart(key); toast(`${esc(line.p.name)} removed from cart`); });
      $('[data-save]', li).addEventListener('click', () => {
        if (!Store.inWishlist(line.p.id)) Store.toggleWishlist(line.p.id);
        Store.removeFromCart(key);
        toast(`${esc(line.p.name)} moved to wishlist`, { href: 'wishlist.html', label: 'View' });
      });
    });
  };

  // re-render on any change, keeping focus where possible
  document.addEventListener('luma:update', () => {
    const a = document.activeElement;
    const key = a && a.closest('.line') ? a.closest('.line').dataset.key : null;
    const which = a ? ['data-dec', 'data-inc', 'data-qty'].find((k) => a.hasAttribute(k)) : null;
    render();
    if (key && which) {
      const li = $$('.line', root).find((l) => l.dataset.key === key);
      const el = li && $(`[${which}]`, li);
      if (el && !el.disabled) el.focus(); else if (li) $('[data-qty]', li).focus();
    }
  });
  render();
})();
