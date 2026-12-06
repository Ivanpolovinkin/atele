const CACHE_PREFIX = "atele-" + new URL(self.registration.scope).pathname + "-";
const CACHE = CACHE_PREFIX + "61530c6a9bc4";
const files = ["./index.html","./hero.jpg","./icon.png","./manifest.webmanifest","./node-photo-fcs2304-p02-02.jpg","./node-photo-fcs2304-p02-03.jpg","./node-photo-fcs2304-p02-01.jpg","./node-photo-fcs2304-p05-01.jpg","./node-photo-fcs2304-p05-02.jpg","./node-photo-fcs2304-p03-02.jpg","./node-photo-fcs2304-p03-03.jpg","./node-photo-fcs2304-p03-05.jpg","./node-photo-fcs2304-p04-02.jpg","./node-photo-fcs2304-p04-03.jpg","./node-photo-fcs2304-p04-04.jpg","./node-photo-seams-extra.jpg","./node-photo-fcs2304-p09-02.jpg","./node-photo-fcs2304-p12-01.jpg","./node-photo-fcs2304-p12-02.jpg","./node-photo-fcs2304-p11-02.jpg","./node-photo-fcs2304-p11-03.jpg","./node-photo-fcs2304-p12-03.jpg","./node-photo-pocket-a.jpg","./node-photo-pocket-b.jpg","./node-photo-closures-a.jpg","./node-photo-ct-mmb-219-p02-01.jpg","./node-photo-ct-mmb-219-p02-03.jpg","./node-photo-ct-mmb-219-p02-05.jpg","./node-photo-closures-b.jpg","./node-photo-neck-a.jpg","./node-photo-neck-b.jpg","./node-photo-sleeves-a.jpg","./node-photo-sleeves-b.jpg","./node-photo-waist-a.jpg","./node-photo-shape-a.jpg","./node-photo-shape-b.jpg","./node-photo-hems-a.jpg","./node-photo-lining-a.jpg","./node-photo-lining-b.jpg"];
self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(files)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys
    .filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE)
    .map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  const asset = files.find(file => new URL(file, self.registration.scope).href === url.href);
  if (event.request.mode === "navigate" && (url.pathname === new URL(self.registration.scope).pathname || asset === "./index.html")) {
    event.respondWith(caches.open(CACHE).then(cache => cache.match("./index.html")).then(cached => cached || fetch(event.request)));
  } else if (asset) {
    event.respondWith(caches.open(CACHE).then(cache => cache.match(asset)).then(cached => cached || fetch(event.request)));
  }
});
