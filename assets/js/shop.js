(function () {
  const { D, $, $$, cardHTML, esc, money, priceOf, catBySlug, I, params, setNavCurrent } = window.Luma;

  /* ---------- colour families ---------- */
  const FAMILIES = [
    { key: 'black', name: 'Black', hex: '#0A0A0A' },
    { key: 'white', name: 'White', hex: '#FFFFFF' },
    { key: 'grey', name: 'Grey', hex: '#9B9B9B' },
    { key: 'blue', name: 'Blue', hex: '#3E6FB5' },
    { key: 'green', name: 'Green', hex: '#5F7F5A' },
    { key: 'purple', name: 'Lilac', hex: '#B9A5F3' },
    { key: 'pink', name: 'Pink', hex: '#F2B8C6' },
    { key: 'red', name: 'Red & Orange', hex: '#D3502F' },
    { key: 'yellow', name: 'Yellow', hex: '#F2CB3A' },
    { key: 'brown', name: 'Brown', hex: '#8A6A50' },
    { key: 'multi', name: 'Multi', hex: 'conic-gradient(#B9A5F3, #F2CB3A, #3E6FB5, #C8352E, #B9A5F3)' },
  ];
  const family = (name) => {
    const n = name.toLowerCase();
    if (/[/+]|mix|multi|stripe|check/.test(n)) return 'multi';
    if (/grey|gray|charcoal/.test(n)) return 'grey';
    if (/off-white|white/.test(n)) return 'white';
    if (/black/.test(n)) return 'black';
    if (/blue|navy|indigo|sky|wash/.test(n)) return 'blue';
    if (/sage|olive|forest|green/.test(n)) return 'green';
    if (/lilac|purple/.test(n)) return 'purple';
    if (/pink/.test(n)) return 'pink';
    if (/red|maroon|orange/.test(n)) return 'red';
    if (/yellow/.test(n)) return 'yellow';
    if (/mocha|tan|brown/.test(n)) return 'brown';
    return 'multi';
  };
  D.products.forEach((p) => { p._fam = [...new Set(p.colors.map((c) => family(c.name)))]; });

  const SIZE_GROUPS = [
    { label: 'Clothing', sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'] },
    { label: 'Waist', sizes: ['28', '30', '32', '34', '36', '38'] },
    { label: 'Shoes (UK)', sizes: ['UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10', 'UK 11'] },
    { label: 'Socks', sizes: ['S (UK 3–5)', 'M (UK 6–8)', 'L (UK 9–12)'] },
    { label: 'Accessories', sizes: ['One Size'] },
  ];
  const sizeLabel = (s) => s.replace(/^UK /, '').replace(/ \(.*\)$/, '');

  /* ---------- state ---------- */
  const P = params();
  const list = (k) => (P.get(k) ? P.get(k).split(',').filter(Boolean) : []);
  const MAX = 9000;
  const state = {
    q: P.get('q') || '',
    cats: list('cat').filter((c) => catBySlug(c)),
    sizes: list('size'),
    colors: list('color'),
    max: Math.min(MAX, Number(P.get('max')) || MAX),
    sale: P.get('sale') === '1',
    fresh: P.get('new') === '1',
    stock: P.get('stock') === '1',
    sort: P.get('sort') || (P.get('sale') === '1' ? 'discount' : P.get('new') === '1' ? 'newest' : 'featured'),
  };
  const isNew = (p) => p.tags.includes('new');
  const discountOf = (p) => (p.sale != null ? Math.round((1 - p.sale / p.price) * 100) : 0);

  /* ---------- build filter UI ---------- */
  const countIn = (fn) => D.products.filter(fn).length;
  $('#f-cats').innerHTML = D.categories.map((c) => `
    <label class="check"><input type="checkbox" name="cat" value="${c.slug}"> ${esc(c.name)} <span class="n">${countIn((p) => p.cat === c.slug)}</span></label>`).join('');
  $('#f-sizes').innerHTML = SIZE_GROUPS.map((g) => `
    <div><p class="field-hint" style="margin-bottom:6px">${g.label}</p><div class="size-opts">${g.sizes.map((s) => `
      <label><input type="checkbox" name="size" value="${esc(s)}" aria-label="${g.label} size ${esc(s)}"><span>${esc(sizeLabel(s))}</span></label>`).join('')}</div></div>`).join('');
  $('#f-colors').innerHTML = FAMILIES.map((f) => `
    <label class="check"><input type="checkbox" name="color" value="${f.key}"><span class="dot" style="--sw:${f.hex}"></span> ${f.name}</label>`).join('');
  $('#cat-pills').innerHTML = `<a class="pill" href="shop.html" data-pill="">All</a>` +
    D.categories.map((c) => `<a class="pill" href="shop.html?cat=${c.slug}" data-pill="${c.slug}">${esc(c.name)}</a>`).join('');
  $('#filter-open').innerHTML = `${I.filter} Filters <span id="filter-n"></span>`;
  $$('.filters-close.icon-btn').forEach((b) => (b.innerHTML = I.close));

  // reflect state into controls
  const sync = () => {
    $('#f-q').value = state.q;
    $$('input[name="cat"]').forEach((i) => (i.checked = state.cats.includes(i.value)));
    $$('input[name="size"]').forEach((i) => (i.checked = state.sizes.includes(i.value)));
    $$('input[name="color"]').forEach((i) => (i.checked = state.colors.includes(i.value)));
    $('#f-price').value = state.max;
    $('#f-sale').checked = state.sale;
    $('#f-stock').checked = state.stock;
    $('#f-sort').value = state.sort;
  };

  /* ---------- filtering ---------- */
  const norm = (s) => s.toLowerCase().normalize('NFKD').replace(/[^\w\s-]/g, ' ');
  const haystack = (p) => norm([p.name, catBySlug(p.cat).name, p.cat, p.desc, p.material, p.fit, p.sku, ...p.colors.map((c) => c.name)].join(' '));
  const matchesQuery = (p, q) => {
    const words = norm(q).split(/\s+/).filter(Boolean);
    if (!words.length) return true;
    const h = haystack(p);
    // allow simple plurals: "hoodies" -> "hoodie", "tees" -> "tee"
    return words.every((w) => h.includes(w) || (w.length > 3 && w.endsWith('s') && h.includes(w.slice(0, -1))));
  };

  const apply = () => {
    let out = D.products.filter((p) =>
      (!state.cats.length || state.cats.includes(p.cat)) &&
      (!state.sizes.length || p.sizes.some((s) => state.sizes.includes(s))) &&
      (!state.colors.length || p._fam.some((f) => state.colors.includes(f))) &&
      priceOf(p) <= state.max &&
      (!state.sale || p.sale != null) &&
      (!state.fresh || isNew(p)) &&
      (!state.stock || p.stock) &&
      matchesQuery(p, state.q));

    const by = {
      featured: (a, b) => (b.stock - a.stock) || (a.order - b.order),
      newest: (a, b) => (b.tags.includes('new') - a.tags.includes('new')) || (b.order - a.order),
      'price-asc': (a, b) => priceOf(a) - priceOf(b),
      'price-desc': (a, b) => priceOf(b) - priceOf(a),
      discount: (a, b) => (1 - priceOf(b) / b.price) - (1 - priceOf(a) / a.price),
      name: (a, b) => a.name.localeCompare(b.name),
    }[state.sort] || ((a, b) => a.order - b.order);
    out = out.sort(by);
    return out;
  };

  const writeURL = () => {
    const u = new URLSearchParams();
    if (state.q) u.set('q', state.q);
    if (state.cats.length) u.set('cat', state.cats.join(','));
    if (state.sizes.length) u.set('size', state.sizes.join(','));
    if (state.colors.length) u.set('color', state.colors.join(','));
    if (state.max < MAX) u.set('max', state.max);
    if (state.sale) u.set('sale', '1');
    if (state.fresh) u.set('new', '1');
    if (state.stock) u.set('stock', '1');
    if (state.sort !== 'featured') u.set('sort', state.sort);
    const qs = u.toString();
    history.replaceState(null, '', 'shop.html' + (qs ? '?' + qs : ''));
  };

  const chip = (label, fn) => ({ label, fn });
  const render = () => {
    const items = apply();
    const grid = $('#grid');
    const none = $('#no-results');
    grid.innerHTML = items.map((p, i) => cardHTML(p, { eager: i < 4 })).join('');
    grid.hidden = !items.length;
    none.hidden = !!items.length;
    $('#result-count').textContent = `${items.length} ${items.length === 1 ? 'product' : 'products'}`;

    // heading, breadcrumb, menu highlight — Sale and New In are their own collections
    const single = state.cats.length === 1 ? catBySlug(state.cats[0]) : null;
    const mode = state.sale ? 'sale' : state.fresh ? 'new' : 'shop';
    const pool = D.products.filter((p) => (mode === 'sale' ? p.sale != null : mode === 'new' ? isNew(p) : true));
    const COPY = {
      sale: { title: 'Sale', eyebrow: 'Limited time', blurb: 'Premium pieces at even better prices, while stocks last.' },
      new: { title: 'New in', eyebrow: 'New season · AW26', blurb: 'Fresh fabrics, new fits and the latest colours, just landed.' },
    };
    const head = $('#page-head');
    head.classList.toggle('is-collection', mode !== 'shop');
    head.dataset.mode = mode;
    const eb = $('#collection-eyebrow');
    eb.hidden = mode === 'shop';
    if (mode !== 'shop') eb.textContent = COPY[mode].eyebrow + (single ? ' · ' + single.name : '');
    $('#shop-title').textContent = mode !== 'shop' ? COPY[mode].title : single ? single.name : 'Shop all';
    $('#shop-blurb').textContent = mode !== 'shop' ? COPY[mode].blurb : single ? single.blurb : 'Every Luma piece, from first layer to final stride.';
    const stats = $('#collection-stats');
    stats.hidden = mode === 'shop';
    if (mode === 'sale') {
      const best = Math.max(...pool.map(discountOf));
      stats.innerHTML = `<div><dt>Up to</dt><dd>${best}% off</dd></div><div><dt>Styles reduced</dt><dd>${pool.length}</dd></div>`;
    } else if (mode === 'new') {
      stats.innerHTML = `<div><dt>New styles</dt><dd>${pool.length}</dd></div><div><dt>Categories</dt><dd>${new Set(pool.map((p) => p.cat)).size}</dd></div>`;
    }
    const cc = $('#crumb-cat');
    const crumbLabel = mode !== 'shop' ? COPY[mode].title : single ? single.name : '';
    cc.hidden = !crumbLabel;
    if (crumbLabel) cc.firstElementChild.textContent = crumbLabel;
    document.title = (mode !== 'shop' ? COPY[mode].title + (single ? ' · ' + single.name : '') : single ? single.name : 'Shop all') + ' — Luma';
    setNavCurrent(mode);
    // category pills: only categories that exist in this collection; links keep the collection
    const keep = mode === 'sale' ? 'sale=1&' : mode === 'new' ? 'new=1&' : '';
    $$('#cat-pills .pill').forEach((p) => {
      const slug = p.dataset.pill;
      p.hidden = !!slug && !pool.some((x) => x.cat === slug);
      p.href = 'shop.html' + (slug ? '?' + keep + 'cat=' + slug : keep ? '?' + keep.slice(0, -1) : '');
      p.setAttribute('aria-current', String(single ? slug === single.slug : !state.cats.length && slug === ''));
    });
    // keep the chosen category in view in the sideways-scrolling row
    const row = $('#cat-pills');
    const on = $('.pill[aria-current="true"]', row);
    if (on) row.scrollLeft = on.offsetLeft - row.offsetLeft - (row.clientWidth - on.offsetWidth) / 2;

    // search note
    const sn = $('#search-note');
    sn.hidden = !state.q;
    if (state.q) sn.innerHTML = `Results for <strong>“${esc(state.q)}”</strong>`;

    // chips
    const chips = [];
    if (state.q) chips.push(chip(`Search: ${state.q}`, () => (state.q = '')));
    state.cats.forEach((c) => chips.push(chip(catBySlug(c).name, () => (state.cats = state.cats.filter((x) => x !== c)))));
    state.sizes.forEach((s) => chips.push(chip(`Size ${s}`, () => (state.sizes = state.sizes.filter((x) => x !== s)))));
    state.colors.forEach((c) => chips.push(chip(FAMILIES.find((f) => f.key === c)?.name || c, () => (state.colors = state.colors.filter((x) => x !== c)))));
    if (state.max < MAX) chips.push(chip(`Up to ${money(state.max)}`, () => (state.max = MAX)));
    if (state.sale) chips.push(chip('On sale', () => (state.sale = false)));
    if (state.fresh) chips.push(chip('New in', () => (state.fresh = false)));
    if (state.stock) chips.push(chip('In stock', () => (state.stock = false)));
    const af = $('#active-filters');
    af.innerHTML = chips.map((c, i) => `<button type="button" class="chip" data-chip="${i}" aria-label="Remove filter: ${esc(c.label)}">${esc(c.label)} ${I.close}</button>`).join('') +
      (chips.length > 1 ? `<button type="button" class="chip-clear" data-clear>Clear all</button>` : '');
    $$('[data-chip]', af).forEach((b) => b.addEventListener('click', () => { chips[+b.dataset.chip].fn(); sync(); update(); }));
    const clr = $('[data-clear]', af);
    if (clr) clr.addEventListener('click', reset);

    const n = chips.length;
    $('#filter-n').textContent = n ? `(${n})` : '';
    $('#f-apply').textContent = `Show ${items.length} result${items.length === 1 ? '' : 's'}`;
    $('#f-price-val').textContent = money(state.max);

    // designed empty state
    if (!items.length) {
      const suggestions = D.products.filter((p) => p.tags.includes('best') && p.stock).slice(0, 4);
      none.innerHTML = `
        <div class="empty">
          <div class="empty-icon">${I.search}</div>
          <h2>No matches found</h2>
          <p>${state.q ? `We couldn’t find anything for “${esc(state.q)}” with these filters.` : 'No products match all of these filters.'} Try removing a filter, checking the spelling or searching for something broader, like “tee” or “running”.</p>
          <div class="btns">
            <button class="btn btn-dark" type="button" data-reset>Clear all filters</button>
            <a class="btn btn-outline" href="shop.html?new=1">See new arrivals</a>
          </div>
          <div class="empty-suggest">
            <h3>You might like</h3>
            <div class="grid-products">${suggestions.map(cardHTML).join('')}</div>
          </div>
        </div>`;
      $('[data-reset]', none).addEventListener('click', reset);
    }
  };

  const update = () => { writeURL(); render(); };
  const reset = () => {
    Object.assign(state, { q: '', cats: [], sizes: [], colors: [], max: MAX, sale: false, fresh: false, stock: false, sort: 'featured' });
    sync(); update();
  };

  /* ---------- events ---------- */
  const form = $('#filter-form');
  form.addEventListener('change', (e) => {
    const t = e.target;
    const vals = (name) => $$(`input[name="${name}"]:checked`).map((i) => i.value);
    if (t.name === 'cat') state.cats = vals('cat');
    if (t.name === 'size') state.sizes = vals('size');
    if (t.name === 'color') state.colors = vals('color');
    if (t.id === 'f-sale') state.sale = t.checked;
    if (t.id === 'f-stock') state.stock = t.checked;
    update();
  });
  $('#f-price').addEventListener('input', (e) => { state.max = +e.target.value; update(); });
  let qTimer;
  $('#f-q').addEventListener('input', (e) => { clearTimeout(qTimer); qTimer = setTimeout(() => { state.q = e.target.value.trim(); update(); }, 180); });
  $('#f-sort').addEventListener('change', (e) => { state.sort = e.target.value; update(); });
  $('#f-reset').addEventListener('click', reset);

  // category pills: single-category quick filter without page reload
  $('#cat-pills').addEventListener('click', (e) => {
    const a = e.target.closest('[data-pill]');
    if (!a) return;
    e.preventDefault();
    state.cats = a.dataset.pill ? [a.dataset.pill] : [];
    sync(); update();
  });

  // mobile filter sheet
  const sheet = $('#filters');
  const bd = $('#filters-backdrop');
  const openBtn = $('#filter-open');
  const setSheet = (open) => {
    sheet.classList.toggle('open', open);
    bd.hidden = !open;
    openBtn.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('no-scroll', open);
    if (open) $('.filters-close', sheet).focus(); else openBtn.focus();
  };
  openBtn.addEventListener('click', () => setSheet(true));
  $$('.filters-close').forEach((b) => b.addEventListener('click', () => setSheet(false)));
  bd.addEventListener('click', () => setSheet(false));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && sheet.classList.contains('open')) setSheet(false); });
  window.addEventListener('resize', () => { if (window.innerWidth >= 1024 && sheet.classList.contains('open')) setSheet(false); });

  sync();
  render();
})();
