const CACHE = 'absensi57-v3';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(
  caches.keys().then((k) => Promise.all(k.filter((n) => n !== CACHE).map((n) => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const req = e.request, url = new URL(req.url);
  const lib = ['cdn.jsdelivr.net', 'cdnjs.cloudflare.com'].includes(url.hostname);
  if (req.method !== 'GET' || (url.origin !== location.origin && !lib)) return; // data absensi tidak disimpan
  const net = () => fetch(req).then((r) => {
    if (r.ok) { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
    return r;
  });
  e.respondWith(lib ? caches.match(req).then((m) => m || net()) : net().catch(() => caches.match(req)));
});
