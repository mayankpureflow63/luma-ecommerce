/* Luma service worker: makes every click open fast, even on a bad connection.
   - keeps the page shells, CSS and JS on the device
   - page click: fresh copy from the network if it answers quickly, otherwise the saved copy
   - any request that gets stuck on a dead connection is retried on a separate one
   Registered by core.js as sw.js?v=N, so each release (new ?v) gets a clean cache. */
const V = new URL(self.location).searchParams.get('v') || '0';
const CACHE = 'luma-' + V;
const PAGES = ['index.html', 'shop.html', 'product.html', 'about.html', 'wishlist.html', 'cart.html', 'checkout.html', 'thank-you.html'];
const ASSETS = ['css/styles.css', 'js/data.js', 'js/core.js', 'js/home.js', 'js/shop.js', 'js/product.js', 'js/wishlist.js', 'js/cart.js', 'js/checkout.js', 'js/thankyou.js'];
const at = (path) => new URL(path, self.registration.scope).href;

const CLICK_WAIT = 300; // ms to wait for a fresh page before showing the saved one
const RELOAD_WAIT = 3000; // a manual refresh should prefer the fresh page

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

// fetch; if nothing has come back after `ms`, also ask over a separate connection and use whichever answers first
// (credentials: 'omit' makes the browser use a different connection; no-store avoids queueing behind the stuck one)
function steady(req, ms, init) {
  return new Promise((resolve, reject) => {
    const main = new AbortController();
    let open = 1;
    let settled = false;
    const win = (res, rescued) => { if (settled) return; settled = true; clearTimeout(timer); if (rescued) main.abort(); resolve(res); };
    const lose = (err) => { open -= 1; if (!settled && open === 0) { settled = true; clearTimeout(timer); reject(err); } };
    const timer = setTimeout(() => {
      open += 1;
      fetch(typeof req === 'string' ? req : req.url, { credentials: 'omit', cache: 'no-store' }).then((r) => win(r, true), lose);
    }, ms);
    fetch(req, { ...init, signal: main.signal }).then((r) => win(r, false), lose);
  });
}

const keep = async (key, res) => {
  if (res.ok && res.type === 'basic' && !res.redirected) await (await caches.open(CACHE)).put(key, res);
};

self.addEventListener('install', (e) => {
  self.skipWaiting();
  const files = [...PAGES.map(at), ...ASSETS.map((a) => at('assets/' + a + '?v=' + V))];
  e.waitUntil(Promise.allSettled(files.map(async (url) => keep(url, await steady(url, 1200, { cache: 'no-cache' })))));
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const old = (await caches.keys()).filter((k) => k.startsWith('luma-') && k !== CACHE);
    await Promise.all(old.map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

async function openPage(e, key) {
  const fresh = steady(e.request, 800).then((res) => { e.waitUntil(keep(key, res.clone())); return res; });
  e.waitUntil(fresh.catch(() => {}));
  const saved = await caches.match(key, { cacheName: CACHE });
  if (!saved) return fresh;
  const patience = e.request.cache === 'reload' || e.request.cache === 'no-cache' ? RELOAD_WAIT : CLICK_WAIT;
  return Promise.race([fresh.catch(() => saved), wait(patience).then(() => saved)]);
}

async function asset(e) {
  const saved = await caches.match(e.request, { cacheName: CACHE });
  if (saved) return saved;
  const res = await steady(e.request, 1000);
  e.waitUntil(keep(e.request, res.clone()));
  return res;
}

self.addEventListener('fetch', (e) => {
  const { request } = e;
  const url = new URL(request.url);
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;

  if (request.mode === 'navigate') {
    const file = url.pathname.split('/').pop() || 'index.html';
    if (PAGES.includes(file)) e.respondWith(openPage(e, at(file))); // ?id= and ?cat= share one saved shell
    return;
  }
  if (url.searchParams.has('v') && /\.(css|js)$/.test(url.pathname)) { e.respondWith(asset(e)); return; }
  if (request.destination === 'image') {
    const slow = /2g|3g/.test((navigator.connection && navigator.connection.effectiveType) || '');
    e.respondWith(steady(request, slow ? 5000 : 1500));
  }
});
