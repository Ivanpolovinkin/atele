const CACHE_PREFIX = "atele-" + new URL(self.registration.scope).pathname + "-";
const CACHE = CACHE_PREFIX + "ec9ff369064b";
const files = ["./index.html", "./hero.jpg", "./icon.png", "./manifest.webmanifest"];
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
