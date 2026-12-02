// Offline support. The page itself comes from the network when possible (so updates show up),
// built files (hashed names, never change) and fonts come from the cache first.
// Supabase and other hosts are never touched.
// The build (site/vite.config.js) fills in every built file, so the whole app works offline after the first visit.
const FILES = __FILES__;
const CACHE = 'packetcraft-__VERSION__'; // new build → new cache, old ones are deleted on activate
const HOME = new URL('./', self.location).href;

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll([HOME, ...FILES])));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

const put = (key, res) => caches.open(CACHE).then((c) => c.put(key, res));

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const fonts = url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';
  if (url.origin !== self.location.origin && !fonts) return;
  if (req.mode === 'navigate') {
    // one app page: every navigation is index.html with a different #/route (or ?code= from a login link)
    e.respondWith(fetch(req).then((res) => { if (res.ok) put(HOME, res.clone()); return res; }).catch(() => caches.match(HOME)));
    return;
  }
  e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((res) => {
    if (res.ok || res.type === 'opaque') put(req, res.clone());
    return res;
  })));
});
