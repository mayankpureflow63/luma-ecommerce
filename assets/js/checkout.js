(function () {
  const { D, Store, $, $$, esc, money, I, SHIPPING } = window.Luma;
  const root = $('#checkout-root');

  const STATES = ['Andaman and Nicobar Islands', 'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chandigarh', 'Chhattisgarh', 'Dadra and Nagar Haveli and Daman and Diu', 'Delhi', 'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jammu and Kashmir', 'Jharkhand', 'Karnataka', 'Kerala', 'Ladakh', 'Lakshadweep', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Puducherry', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal'];

  const field = (id, label, opts = {}) => `
    <div class="field ${opts.span ? 'span-2' : ''}">
      <label for="${id}">${label}${opts.optional ? ' <span class="muted" style="font-weight:400">(optional)</span>' : ' <span class="req" aria-hidden="true">*</span>'}</label>
      <input class="input" id="${id}" name="${id}" type="${opts.type || 'text'}" ${opts.ac ? `autocomplete="${opts.ac}"` : ''} ${opts.im ? `inputmode="${opts.im}"` : ''} ${opts.ph ? `placeholder="${opts.ph}"` : ''} ${opts.max ? `maxlength="${opts.max}"` : ''} ${opts.optional ? '' : 'required aria-required="true"'} aria-describedby="${id}-err${opts.hint ? ` ${id}-hint` : ''}">
      ${opts.hint ? `<p class="field-hint" id="${id}-hint">${opts.hint}</p>` : ''}
      <p class="field-error" id="${id}-err"></p>
    </div>`;

  /* ---------- empty cart guard ---------- */
  if (!Store.cart().length) {
    root.innerHTML = `
      <div class="empty">
        <div class="empty-icon">${I.bag}</div>
        <h2>There’s nothing to check out yet</h2>
        <p>Your cart is empty. Add a few favourites and come back here to place your order.</p>
        <div class="btns"><a class="btn btn-dark" href="shop.html">Start shopping</a>${Store.wishlist().length ? '<a class="btn btn-outline" href="wishlist.html">Go to wishlist</a>' : ''}</div>
      </div>`;
    return;
  }

  root.innerHTML = `
    <div class="two-col">
      <form class="checkout-form" id="co-form" novalidate>
        <div class="error-summary" id="err-summary" tabindex="-1" hidden></div>

        <fieldset class="co-step">
          <legend class="co-step-title"><span class="num">1</span> Contact details</legend>
          <div class="fields cols-2">
            ${field('email', 'Email address', { type: 'email', ac: 'email', ph: 'name@example.com', hint: 'We’ll send your order confirmation here.' })}
            ${field('phone', 'Mobile number', { type: 'tel', ac: 'tel', im: 'tel', ph: '98765 43210', hint: '10-digit Indian mobile number, for delivery updates.' })}
          </div>
        </fieldset>

        <fieldset class="co-step">
          <legend class="co-step-title"><span class="num">2</span> Shipping address</legend>
          <div class="fields cols-2">
            ${field('name', 'Full name', { ac: 'name', span: true })}
            ${field('address1', 'Address line 1', { ac: 'address-line1', ph: 'House / flat no., building, street', span: true })}
            ${field('address2', 'Address line 2', { ac: 'address-line2', ph: 'Area, landmark', span: true, optional: true })}
            ${field('city', 'City', { ac: 'address-level2' })}
            <div class="field">
              <label for="state">State <span class="req" aria-hidden="true">*</span></label>
              <select class="select" id="state" name="state" autocomplete="address-level1" required aria-required="true" aria-describedby="state-err">
                <option value="">Select state</option>${STATES.map((s) => `<option>${s}</option>`).join('')}
              </select>
              <p class="field-error" id="state-err"></p>
            </div>
            ${field('pin', 'PIN code', { ac: 'postal-code', im: 'numeric', ph: '560001', max: 6 })}
            <div class="field"><span class="label">Country</span><input class="input" value="India" disabled aria-label="Country"></div>
          </div>
        </fieldset>

        <fieldset class="co-step">
          <legend class="co-step-title"><span class="num">3</span> Shipping method</legend>
          <div class="radio-cards" id="ship-methods">
            <label class="radio-card"><input type="radio" name="ship" value="standard" checked>
              <span class="rc-main"><span class="rc-title">Standard delivery</span><span class="rc-sub" style="display:block">3–5 working days · free over ${money(SHIPPING.freeOver)}</span></span>
              <span class="rc-price" id="std-price"></span></label>
            <label class="radio-card"><input type="radio" name="ship" value="express">
              <span class="rc-main"><span class="rc-title">Express delivery</span><span class="rc-sub" style="display:block">1–2 working days, to major cities</span></span>
              <span class="rc-price">${money(SHIPPING.express)}</span></label>
          </div>
        </fieldset>

        <fieldset class="co-step">
          <legend class="co-step-title"><span class="num">4</span> Payment method</legend>
          <div class="demo-banner" role="note">${I.lock}<div><strong>Demo mode.</strong> No real payment is taken. Use test card <code>4242 4242 4242 4242</code>, any future expiry date and any 3-digit CVV, or the test UPI ID <code>test@okluma</code>.</div></div>
          <div class="radio-cards" id="pay-methods">
            <label class="radio-card"><input type="radio" name="pay" value="card" checked><span class="rc-main"><span class="rc-title">Credit / debit card</span><span class="rc-sub" style="display:block">Visa, Mastercard, RuPay</span></span></label>
            <label class="radio-card"><input type="radio" name="pay" value="upi"><span class="rc-main"><span class="rc-title">UPI</span><span class="rc-sub" style="display:block">Pay with any UPI app</span></span></label>
            <label class="radio-card"><input type="radio" name="pay" value="cod"><span class="rc-main"><span class="rc-title">Cash on delivery</span><span class="rc-sub" style="display:block">Pay when your order arrives</span></span></label>
          </div>
          <div class="pay-panel" data-pay="card">
            <div class="fields cols-2">
              ${field('cardname', 'Name on card', { ac: 'cc-name', span: true })}
              ${field('cardnum', 'Card number', { ac: 'cc-number', im: 'numeric', ph: '4242 4242 4242 4242', max: 19, span: true })}
              ${field('cardexp', 'Expiry (MM/YY)', { ac: 'cc-exp', im: 'numeric', ph: 'MM/YY', max: 5 })}
              ${field('cardcvv', 'CVV', { ac: 'cc-csc', im: 'numeric', ph: '123', max: 4, type: 'password' })}
            </div>
          </div>
          <div class="pay-panel" data-pay="upi" hidden>
            <div class="fields">${field('upi', 'UPI ID', { ph: 'yourname@bank', hint: 'For example name@okhdfcbank or 9876543210@ybl' })}</div>
          </div>
          <div class="pay-panel" data-pay="cod" hidden>
            <p class="muted" style="font-size:.94rem">Pay in cash or by UPI when your order is delivered. Please keep the exact amount ready.</p>
          </div>
        </fieldset>

        <button class="btn btn-dark btn-block" type="submit" id="place-btn">${I.lock} <span>Place order</span></button>
        <p class="field-hint" style="text-align:center">By placing your order you agree to Luma’s terms of sale. This is a demo store, so no order will be shipped.</p>
      </form>

      <aside class="summary" aria-labelledby="sum-title" id="co-summary"></aside>
    </div>`;

  /* ---------- summary ---------- */
  const method = () => $('input[name="ship"]:checked').value;
  const payMethod = () => $('input[name="pay"]:checked').value;
  let itemsOpen = false; // phones: items collapsed under the total
  const renderSummary = () => {
    const t = Store.totals(method());
    const n = t.lines.reduce((s, l) => s + l.qty, 0);
    const stdT = Store.totals('standard');
    $('#std-price').textContent = stdT.shipping === 0 ? 'Free' : money(SHIPPING.standard);
    $('#co-summary').innerHTML = `
      <div class="sum-head"><h2 id="sum-title">Order summary</h2>
        <button type="button" class="sum-toggle" aria-expanded="${itemsOpen}" aria-controls="sum-items">${itemsOpen ? 'Hide' : 'Show'} ${n} item${n === 1 ? '' : 's'} ${I.chevron}</button></div>
      <ul class="sum-items" id="sum-items">
        ${t.lines.map((l) => `<li class="sum-item">
          <span class="thumb"><img ${D.imgAttrs(D.imagesFor(l.p, l.color)[0], 60, 75, '60px')} alt=""><b aria-label="Quantity ${l.qty}">${l.qty}</b></span>
          <span><span class="nm">${esc(l.p.name)}</span><span class="meta" style="display:block">Size ${esc(l.size)} · ${esc(l.color)}</span></span>
          <span>${money(l.total)}</span></li>`).join('')}
      </ul>
      <div class="sum-row"><span>Subtotal</span><span>${money(t.subtotal)}</span></div>
      ${t.savings > 0 ? `<div class="sum-row save"><span>You save</span><span>−${money(t.savings)}</span></div>` : ''}
      <div class="sum-row"><span>Shipping (${method() === 'express' ? 'Express' : 'Standard'})</span><span>${t.shipping === 0 ? 'Free' : money(t.shipping)}</span></div>
      <div class="sum-total"><span>Total<small>Inclusive of all taxes</small></span><span>${money(t.total)}</span></div>
      <a class="link-btn" href="cart.html" style="justify-self:start">Edit cart</a>`;
    $('#co-summary').classList.toggle('items-open', itemsOpen);
    $('.sum-toggle').addEventListener('click', () => { itemsOpen = !itemsOpen; renderSummary(); });
    $('#place-btn span').textContent = `Place order · ${money(t.total)}`;
  };
  renderSummary();
  $$('input[name="ship"]').forEach((r) => r.addEventListener('change', renderSummary));
  $$('input[name="pay"]').forEach((r) => r.addEventListener('change', () => {
    $$('.pay-panel').forEach((p) => (p.hidden = p.dataset.pay !== payMethod()));
    $$('.pay-panel input').forEach((i) => { if (i.closest('.pay-panel').hidden) clearErr(i); });
  }));

  /* ---------- input formatting ---------- */
  const cardnum = $('#cardnum');
  cardnum.addEventListener('input', () => { const d = cardnum.value.replace(/\D/g, '').slice(0, 16); cardnum.value = d.replace(/(\d{4})(?=\d)/g, '$1 '); });
  const cardexp = $('#cardexp');
  cardexp.addEventListener('input', (e) => {
    let d = cardexp.value.replace(/\D/g, '').slice(0, 4);
    if (d.length === 1 && +d > 1) d = '0' + d;
    cardexp.value = d.length > 2 ? d.slice(0, 2) + '/' + d.slice(2) : (d.length === 2 && e.inputType !== 'deleteContentBackward' ? d + '/' : d);
  });
  $('#cardcvv').addEventListener('input', (e) => (e.target.value = e.target.value.replace(/\D/g, '').slice(0, 4)));
  $('#pin').addEventListener('input', (e) => (e.target.value = e.target.value.replace(/\D/g, '').slice(0, 6)));

  /* ---------- validation ---------- */
  const luhn = (num) => { let s = 0; let alt = false; for (let i = num.length - 1; i >= 0; i--) { let n = +num[i]; if (alt) { n *= 2; if (n > 9) n -= 9; } s += n; alt = !alt; } return s % 10 === 0; };
  const rules = {
    email: (v) => !v ? 'Enter your email address.' : !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? 'Enter a valid email address, like name@example.com.' : '',
    phone: (v) => { const d = v.replace(/[\s-]/g, '').replace(/^(\+91|0)/, ''); return !v ? 'Enter your mobile number.' : !/^[6-9]\d{9}$/.test(d) ? 'Enter a valid 10-digit mobile number starting with 6, 7, 8 or 9.' : ''; },
    name: (v) => !v ? 'Enter your full name.' : v.length < 3 || !/^[\p{L} .'-]+$/u.test(v) ? 'Enter your full name using letters only.' : '',
    address1: (v) => !v ? 'Enter your street address.' : v.length < 5 ? 'Address looks too short. Add your house number and street.' : '',
    address2: () => '',
    city: (v) => !v ? 'Enter your city.' : !/^[\p{L} .'-]{2,}$/u.test(v) ? 'Enter a valid city name.' : '',
    state: (v) => !v ? 'Select your state.' : '',
    pin: (v) => !v ? 'Enter your PIN code.' : !/^[1-9]\d{5}$/.test(v) ? 'Enter a valid 6-digit PIN code.' : '',
    cardname: (v) => !v ? 'Enter the name shown on your card.' : !/^[\p{L} .'-]{2,}$/u.test(v) ? 'Use letters only.' : '',
    cardnum: (v) => { const d = v.replace(/\s/g, ''); return !d ? 'Enter your card number.' : d.length < 16 || !luhn(d) ? 'Enter a valid 16-digit card number. In demo mode, use 4242 4242 4242 4242.' : ''; },
    cardexp: (v) => {
      if (!v) return 'Enter the card expiry date.';
      const m = /^(\d{2})\/(\d{2})$/.exec(v);
      if (!m || +m[1] < 1 || +m[1] > 12) return 'Enter the expiry as MM/YY.';
      const now = new Date(); const exp = new Date(2000 + +m[2], +m[1], 0, 23, 59);
      return exp < now ? 'This card has expired. Use a future date.' : '';
    },
    cardcvv: (v) => !v ? 'Enter the CVV.' : !/^\d{3,4}$/.test(v) ? 'CVV is the 3 or 4 digits on the back of your card.' : '',
    upi: (v) => !v ? 'Enter your UPI ID.' : !/^[\w.-]{2,}@[a-zA-Z]{2,}$/.test(v) ? 'Enter a valid UPI ID, like name@bank.' : '',
  };
  const labels = { email: 'Email address', phone: 'Mobile number', name: 'Full name', address1: 'Address line 1', city: 'City', state: 'State', pin: 'PIN code', cardname: 'Name on card', cardnum: 'Card number', cardexp: 'Expiry', cardcvv: 'CVV', upi: 'UPI ID' };

  const setErr = (el, msg) => { el.setAttribute('aria-invalid', 'true'); $('#' + el.id + '-err').innerHTML = `${msg}`; };
  const clearErr = (el) => { el.removeAttribute('aria-invalid'); const e = $('#' + el.id + '-err'); if (e) e.textContent = ''; };
  const check = (el) => {
    const fn = rules[el.id];
    if (!fn) return '';
    const msg = fn(el.value.trim());
    if (msg) setErr(el, msg); else clearErr(el);
    return msg;
  };
  const activeFields = () => {
    const base = ['email', 'phone', 'name', 'address1', 'city', 'state', 'pin'];
    if (payMethod() === 'card') base.push('cardname', 'cardnum', 'cardexp', 'cardcvv');
    if (payMethod() === 'upi') base.push('upi');
    return base.map((id) => $('#' + id));
  };
  // validate on blur; re-validate live once a field has shown an error
  $$('#co-form .input, #co-form .select').forEach((el) => {
    el.addEventListener('blur', () => { if (el.value.trim()) check(el); });
    el.addEventListener('input', () => { if (el.getAttribute('aria-invalid') === 'true') check(el); });
    el.addEventListener('change', () => { if (el.tagName === 'SELECT') check(el); });
  });

  /* ---------- submit ---------- */
  $('#co-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const errs = activeFields().map((el) => ({ el, msg: check(el) })).filter((x) => x.msg);
    const sum = $('#err-summary');
    if (errs.length) {
      sum.hidden = false;
      sum.innerHTML = `<strong>Please fix ${errs.length} ${errs.length === 1 ? 'thing' : 'things'} before placing your order:</strong>
        <ul>${errs.map((x) => `<li><a href="#${x.el.id}">${labels[x.el.id]}: ${x.msg}</a></li>`).join('')}</ul>`;
      $$('a', sum).forEach((a) => a.addEventListener('click', (ev) => { ev.preventDefault(); const t = $(a.getAttribute('href')); t.focus(); t.scrollIntoView({ block: 'center' }); }));
      sum.focus();
      sum.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    sum.hidden = true;

    const t = Store.totals(method());
    if (t.lines.some((l) => !l.p.stock)) {
      sum.hidden = false;
      sum.innerHTML = '<strong>Some items in your cart are out of stock.</strong> <a href="cart.html">Return to your cart</a> to remove them.';
      sum.focus();
      return;
    }

    const btn = $('#place-btn');
    btn.disabled = true;
    btn.querySelector('span').textContent = 'Processing test payment…';

    const v = (id) => $('#' + id).value.trim();
    const d = new Date();
    const orderNo = 'LUMA-' + String(d.getFullYear()).slice(2) + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0') + '-' + Math.random().toString(36).slice(2, 7).toUpperCase();
    const pm = payMethod();
    const order = {
      number: orderNo,
      date: d.toISOString(),
      email: v('email'), phone: v('phone'),
      address: { name: v('name'), line1: v('address1'), line2: v('address2'), city: v('city'), state: v('state'), pin: v('pin') },
      shipping: { method: method(), cost: t.shipping, eta: method() === 'express' ? '1–2 working days' : '3–5 working days' },
      payment: pm === 'card' ? `Test card ending ${v('cardnum').replace(/\s/g, '').slice(-4)}` : pm === 'upi' ? `UPI (${v('upi')})` : 'Cash on delivery',
      items: t.lines.map((l) => ({ id: l.p.id, name: l.p.name, image: D.imagesFor(l.p, l.color)[0], size: l.size, color: l.color, qty: l.qty, unit: l.unit, total: l.total })),
      subtotal: t.subtotal, savings: t.savings, total: t.total,
    };
    setTimeout(() => {
      Store.saveOrder(order);
      Store.clearCart();
      location.replace('thank-you.html?order=' + encodeURIComponent(orderNo));
    }, 1100);
  });
})();
