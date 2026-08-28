const CACHE = "parivahan-shell-v2";
const OFFLINE = ["/", "/sos", "/illustrations/golden-hour.webp", "/icons/app-192.png"];
self.addEventListener("install", (event) => { event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(OFFLINE))); self.skipWaiting(); });
self.addEventListener("activate", (event) => { event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))); self.clients.claim(); });
self.addEventListener("fetch", (event) => { if (event.request.method !== "GET") return; event.respondWith(caches.match(event.request).then((cached) => cached || fetch(event.request).then((response) => { const copy=response.clone(); caches.open(CACHE).then((cache) => cache.put(event.request,copy)); return response; }).catch(() => caches.match("/sos")))); });
