// Offline support. The page itself comes from the network when possible (so updates show up),
// built files (hashed names, never change) and fonts come from the cache first.
// Supabase and other hosts are never touched.
// The build (site/vite.config.js) fills in every built file, so the whole app works offline after the first visit.
const FILES = ["assets/blocks-DxhuarFu.js","assets/builder-CQP7YVmo.js","assets/common-CNsyfb-6.js","assets/core-B80zu5V4.js","assets/defender-DsOQiKoJ.js","assets/dist-pHgv9sDV.js","assets/dnsdetective-D65oiscj.js","assets/gamelogic-paMuCcLL.js","assets/glossary.de-DAw5tR-B.js","assets/hero-DiGM5C5W.js","assets/i18n-D2J1CDvC.js","assets/index-BN03QKpm.css","assets/index-CA4u5Wao.js","assets/journey-BqZsStEv.js","assets/modules.de-C3SGccK8.js","assets/modules.en-DCbnQZ6d.js","assets/net6-DwTpp0qv.js","assets/racer-CEQa4I0S.js","assets/runner-CkhWh33E.js","assets/sfx-BVSXs3sx.js","assets/sniffer-B8bfjolB.js","assets/srs-BuliAyYL.js","assets/subnetblocks-BaOw0Qe2.js","assets/tower-BeYx50nW.js","assets/widgets-Dy9v5ZJ_.js"];
const CACHE = 'packetcraft-54ccce3a92'; // new build → new cache, old ones are deleted on activate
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
