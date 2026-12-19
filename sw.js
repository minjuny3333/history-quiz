/* 온라인이면 항상 최신 파일을 받고, 오프라인이면 저장해 둔 파일로 연다. */
const CACHE = 'history-range-v1';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'data/q-h1a.js', 'data/q-h1b.js', 'data/q-h2a.js', 'data/q-h2b.js', 'data/q3-h1.js', 'data/q3-h2.js', 'data/notes.js', 'icons/icon-192.png', 'icons/icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('index.html'))));
});
