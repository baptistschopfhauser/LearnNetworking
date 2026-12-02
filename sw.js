// Offline support. The page itself comes from the network when possible (so updates show up),
// built files (hashed names, never change) and fonts come from the cache first.
// Supabase and other hosts are never touched.
// The build (site/vite.config.js) fills in every built file, so the whole app works offline after the first visit.
const FILES = ["assets/blocks-Dv03UPTP.js","assets/builder-CgPZ5SCA.js","assets/common-DcMBpGUE.js","assets/core-CUtI8vRh.js","assets/defender-H5UPMNcs.js","assets/dist-pHgv9sDV.js","assets/dnsdetective-BLDBXA_5.js","assets/gamelogic-Dfyr3IFw.js","assets/glossary.de-Bw7awA4j.js","assets/hero-DiVyDV5f.js","assets/i18n-D2J1CDvC.js","assets/index-Bv-Ca2iQ.js","assets/index-DhWmdIUy.css","assets/journey-DL6XO2rg.js","assets/modules.de-CZg_0IDJ.js","assets/modules.en-KPLQJKFM.js","assets/net6-DwTpp0qv.js","assets/runner-DTLjF8SZ.js","assets/sfx-BVSXs3sx.js","assets/srs-DY7jNXkY.js","assets/subnetblocks-CiPAsdeO.js","assets/tower-Z5D7Oaw8.js","assets/widgets-BZlmRMhP.js"];
const CACHE = 'packetcraft-0d5cd41a46'; // new build → new cache, old ones are deleted on activate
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
