(function () {
  const { D, $, $$, cardHTML, esc } = window.Luma;

  $('#hero-img').src = D.imageUrl(D.hero, 2000);
  $('#story-a').src = D.imageUrl(D.story[0], 900, 1125);
  $('#story-b').src = D.imageUrl(D.story[1], 700, 933);

  // featured categories: the first image of the first in-stock product in each category
  $('#cat-grid').innerHTML = D.categories.map((c) => {
    const items = D.products.filter((p) => p.cat === c.slug);
    const cover = items[0];
    return `<a class="cat-tile" href="shop.html?cat=${c.slug}">
      <img src="${D.imageUrl(cover.images[0], 600, 800)}" alt="" loading="lazy">
      <div class="cat-tile-body"><h3>${esc(c.name)}<span class="count">${items.length} styles</span></h3>
      <span class="go" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></div>
    </a>`;
  }).join('');

  // picks tabs
  const panel = $('#picks-panel');
  const render = (tab) => {
    const list = D.products.filter((p) => p.tags.includes(tab) && p.stock).slice(0, 8);
    panel.innerHTML = list.map(cardHTML).join('');
  };
  const tabs = $$('.tab');
  const select = (btn) => {
    tabs.forEach((t) => { const on = t === btn; t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1; });
    panel.setAttribute('aria-labelledby', btn.id);
    render(btn.dataset.tab);
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(t));
    t.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      const next = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
      next.focus(); select(next);
    });
  });
  render('best');
})();
