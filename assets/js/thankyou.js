(function () {
  const { D, Store, $, esc, money, params, I, cardHTML } = window.Luma;
  const root = $('#ty-root');
  const o = Store.lastOrder();
  const wanted = params().get('order');

  if (!o || (wanted && wanted !== o.number)) {
    root.innerHTML = `
      <div class="empty">
        <div class="empty-icon">${I.bag}</div>
        <h1 style="font-size:clamp(1.6rem,1.2rem+1.4vw,2.4rem)">No recent order found</h1>
        <p>We couldn’t find an order to show here. If you’ve just placed one, check your email for the confirmation.</p>
        <div class="btns"><a class="btn btn-dark" href="shop.html">Continue shopping</a><a class="btn btn-outline" href="index.html">Back to home</a></div>
      </div>`;
    return;
  }

  const date = new Date(o.date);
  const fmt = (d) => d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
  const addDays = (n) => { const d = new Date(date); let added = 0; while (added < n) { d.setDate(d.getDate() + 1); if (d.getDay() !== 0) added++; } return d; };
  const eta = o.shipping.method === 'express' ? `${fmt(addDays(1))} – ${fmt(addDays(2))}` : `${fmt(addDays(3))} – ${fmt(addDays(5))}`;
  const count = o.items.reduce((n, i) => n + i.qty, 0);
  const a = o.address;
  const picks = D.products.filter((p) => p.tags.includes('new') && p.stock && !o.items.some((i) => i.id === p.id)).slice(0, 4);

  root.innerHTML = `
    <section class="ty-hero" aria-labelledby="ty-title">
      <div class="ty-check">${I.check}</div>
      <h1 id="ty-title"${a.name.split(' ')[0].length > 9 ? ' class="is-long"' : ''}>Thank you, ${esc(a.name.split(' ')[0])}!</h1>
      <p>Your order is confirmed. We’ve sent a confirmation to <strong>${esc(o.email).replace('@', '<wbr>@')}</strong>. This was a demo order, so no payment was taken and nothing will ship.</p>
      <p class="order-no"><span>Order number</span> <strong>${esc(o.number)}</strong></p>
      <div class="btns" style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin-top:8px">
        <a class="btn btn-dark" href="shop.html">Continue shopping</a>
        <button class="btn btn-outline" type="button" onclick="window.print()">Print receipt</button>
      </div>
    </section>

    <div class="ty-grid">
      <div style="display:grid;gap:24px;align-content:start">
        <section class="ty-card" aria-labelledby="del-title">
          <h2 id="del-title">Delivery</h2>
          <div class="ty-info">
            <div><h3>Estimated arrival</h3><p><strong>${eta}</strong></p><p class="muted">${o.shipping.method === 'express' ? 'Express' : 'Standard'} delivery</p></div>
            <div><h3>Shipping to</h3><p>${esc(a.name)}<br>${esc(a.line1)}${a.line2 ? '<br>' + esc(a.line2) : ''}<br>${esc(a.city)}, ${esc(a.state)} ${esc(a.pin)}<br>India</p></div>
            <div><h3>Contact</h3><p>${esc(o.email).replace('@', '<wbr>@')}<br>${esc(o.phone)}</p></div>
            <div><h3>Payment</h3><p>${esc(o.payment)}</p><p class="muted">Placed ${fmt(date)}</p></div>
          </div>
          <ol class="timeline" aria-label="Order progress">
            <li class="done">Confirmed</li><li>Packed</li><li>Shipped</li><li>Delivered</li>
          </ol>
        </section>
      </div>

      <aside class="summary" aria-labelledby="sum-title" style="position:static">
        <h2 id="sum-title">Order summary · ${count} item${count === 1 ? '' : 's'}</h2>
        <ul class="sum-items" style="max-height:none">
          ${o.items.map((i) => `<li class="sum-item">
            <span class="thumb"><img ${D.imgAttrs(i.image, 60, 75, '60px')} alt=""><b aria-label="Quantity ${i.qty}">${i.qty}</b></span>
            <span><a class="nm" href="product.html?id=${i.id}">${esc(i.name)}</a><span class="meta" style="display:block">Size ${esc(i.size)} · ${esc(i.color)} · ${money(i.unit)} each</span></span>
            <span>${money(i.total)}</span></li>`).join('')}
        </ul>
        <div class="sum-row"><span>Subtotal</span><span>${money(o.subtotal)}</span></div>
        ${o.savings > 0 ? `<div class="sum-row save"><span>You saved</span><span>−${money(o.savings)}</span></div>` : ''}
        <div class="sum-row"><span>Shipping</span><span>${o.shipping.cost === 0 ? 'Free' : money(o.shipping.cost)}</span></div>
        <div class="sum-total"><span>Total paid<small>Inclusive of all taxes · test mode</small></span><span>${money(o.total)}</span></div>
      </aside>
    </div>

    ${picks.length ? `<section class="ty-more" style="padding-bottom:var(--space-section)" aria-labelledby="more-title">
      <div class="section-head"><div><p class="eyebrow">Keep exploring</p><h2 id="more-title">New this season</h2></div><a class="text-link" href="shop.html?new=1">Shop new arrivals ${I.arrow}</a></div>
      <div class="grid-products">${picks.map(cardHTML).join('')}</div>
    </section>` : ''}`;
})();
