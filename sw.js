// MiniLab 3 Studio offline cache.
// Network first (so updates arrive), cached copy when offline.
// Also keeps the free Web Audio Module plugins and fonts for offline use.
const CACHE = 'ml3-studio-v10';
const CORE = ['./', 'index.html', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png', 'plugins/example-plugins.js'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('ml3-studio-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
function cacheable(u) {
  if (u.origin === self.location.origin) return true;
  if (/(^|\.)webaudiomodules\.com$/.test(u.hostname)) return true;
  if (/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) return true;
  if (u.hostname === 'gleitz.github.io' && /names\.json$/.test(u.pathname)) return true;
  return false; // big sound packs are stored by the app itself
}
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const u = new URL(req.url);
  if (!cacheable(u)) return;
  e.respondWith(fetch(req).then(res => {
    if (res && (res.ok || res.type === 'opaque')) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  }).catch(() => caches.match(req, { ignoreSearch: u.origin === self.location.origin }).then(r => r || (req.mode === 'navigate' ? caches.match('index.html') : undefined))));
});
