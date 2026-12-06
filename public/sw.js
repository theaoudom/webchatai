/* DomAI service worker: makes the site installable, opens pages you've visited fast, and shows
   /offline when there's no connection. Never caches the API (AI replies are always fresh) or
   Next.js data requests. Bump VERSION to drop old caches. */
const VERSION = 'v1';
const PAGES = `pages-${VERSION}`;
const ASSETS = `assets-${VERSION}`;
const OFFLINE_URL = '/offline';
const MAX_PAGES = 60;

// Saves the offline page and the build files it loads (scripts, styles, font), so it works with no connection.
async function precacheOffline() {
  const res = await fetch(new Request(OFFLINE_URL, { cache: 'reload' }));
  if (!res.ok) return;
  const html = await res.clone().text();
  await (await caches.open(PAGES)).put(OFFLINE_URL, res);
  const files = [...new Set(html.match(/\/_next\/static\/[^"'\s)\\]+/g) || [])];
  const assets = await caches.open(ASSETS);
  await Promise.all(files.map((f) => assets.add(f).catch(() => {})));
}

self.addEventListener('install', (event) => {
  event.waitUntil(precacheOffline().then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keep = [PAGES, ASSETS];
    for (const key of await caches.keys()) if (!keep.includes(key)) await caches.delete(key);
    await self.clients.claim();
  })());
});

async function trim(cacheName, max) {
  const cache = await caches.open(cacheName);
  const keys = await cache.keys();
  for (let i = 0; i < keys.length - max; i++) await cache.delete(keys[i]);
}

// Pages: network first (always the latest), the saved copy when offline, else the offline page.
async function page(request) {
  try {
    const res = await fetch(request);
    if (res.ok && res.type === 'basic') {
      const cache = await caches.open(PAGES);
      await cache.put(request, res.clone());
      trim(PAGES, MAX_PAGES);
    }
    return res;
  } catch (e) {
    const cache = await caches.open(PAGES);
    return (await cache.match(request, { ignoreSearch: true })) || (await cache.match(OFFLINE_URL)) || Response.error();
  }
}

// Build files have a hash in their name and never change: cache first.
async function immutable(request) {
  const cache = await caches.open(ASSETS);
  const hit = await cache.match(request);
  if (hit) return hit;
  const res = await fetch(request);
  if (res.ok) cache.put(request, res.clone());
  return res;
}

// Other files (icons, images, fonts, sounds): the saved copy now, refreshed in the background.
async function staleWhileRevalidate(event, request) {
  const cache = await caches.open(ASSETS);
  const hit = await cache.match(request);
  const fresh = fetch(request).then((res) => { if (res.ok && res.type === 'basic') cache.put(request, res.clone()); return res; });
  if (hit) { event.waitUntil(fresh.catch(() => {})); return hit; }
  return fresh;
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return; // ads, analytics, fonts from Google: leave alone
  if (url.pathname.startsWith('/api/') || url.pathname.startsWith('/apk/') || url.pathname === '/sw.js') return;
  // Next.js client navigations fetch page data with an RSC header or ?_rsc=: never cache those.
  if (request.headers.get('RSC') || url.searchParams.has('_rsc') || request.headers.get('Next-Router-Prefetch')) return;

  if (request.mode === 'navigate') { event.respondWith(page(request)); return; }
  if (url.pathname.startsWith('/_next/static/')) { event.respondWith(immutable(request)); return; }
  if (/\.(png|jpe?g|webp|gif|svg|ico|woff2?|mp3|ogg|wav)$/i.test(url.pathname)) event.respondWith(staleWhileRevalidate(event, request));
});
