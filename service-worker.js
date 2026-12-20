const CACHE_NAME = "glamour-pwa-shell-v1";
const APP_BASE = "/GLAMOUR-VIRTUAL-TRY-ON/";
const SHELL = [
  APP_BASE,
  APP_BASE + "manifest.webmanifest",
  APP_BASE + "icons/icon-192.png",
  APP_BASE + "icons/icon-512.png"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

// Network-first for page navigation. Only same-origin app pages are cached.
// Other requests (including Firebase/Supabase and external scripts) pass through.
self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (request.mode !== "navigate") return;
  if (!url.pathname.startsWith(APP_BASE)) return;

  event.respondWith(
    fetch(request).then(response => {
      if (response && response.ok) {
        const copy = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
      }
      return response;
    }).catch(async () => {
      const cached = await caches.match(request);
      return cached || await caches.match(APP_BASE);
    })
  );
});
