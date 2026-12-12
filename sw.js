/* Halsa 1.69.0 service worker. Network-first; offline fallback from cache. */
const V = '1.69.0';
const CACHE = 'halsa-v1.69.0-styrka';
const SHELL = ['./', './index.html', './css/app.css?v=' + V,
  './js/01-app.js?v=' + V, './js/02-app-tillagg.js?v=' + V, './js/03-styrka-copilot.js?v=' + V,
  './js/04-bibliotek.js?v=' + V, './js/05-datumval.js?v=' + V, './js/06-flode.js?v=' + V,
  './js/07-copilot-rapport.js?v=' + V, './js/08-garmin.js?v=' + V, './js/09-puls-farskhet.js?v=' + V,
  './js/10-rutor-angra.js?v=' + V, './js/11-meny-kalender.js?v=' + V, './js/12-styrka-analys.js?v=' + V];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(SHELL)));
  self.skipWaiting();
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith('halsa-v1.') && k !== CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin || url.pathname.includes('/api/')) return;
  const isShell = request.mode === 'navigate' || /\/(css|js)\/[^/]+\.(css|js)$/.test(url.pathname);
  if (!isShell) return;
  event.respondWith(fetch(request).then(response => {
    if (response.ok) {
      const copy = response.clone();
      caches.open(CACHE).then(cache => cache.put(request, copy)).catch(() => {});
    }
    return response;
  }).catch(async () => (await caches.match(request)) ||
    (request.mode === 'navigate' ? await caches.match('./index.html') : await caches.match(request, { ignoreSearch: true })) ||
    Response.error()));
});
