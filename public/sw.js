const CACHE_NAME = "ma-v4";

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.add("/"))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((names) =>
      Promise.all(names.filter((n) => /^ma-v\d+$/.test(n) && n !== CACHE_NAME).map((n) => caches.delete(n)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);

  // Leave byte ranges and seeking to the browser's media stack.
  if (event.request.destination === "audio") return;

  // Never retain private previews or a public page whose link can be revoked.
  if (event.request.method !== "GET" || url.pathname.startsWith("/api/")
    || url.pathname.startsWith("/u/") || url.pathname.startsWith("/profile")) return;

  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith("/_next/static/")) {
    // Cache-first for hashed static assets (safe - URLs change when content changes)
    event.respondWith(
      caches.match(event.request).then(
        (cached) => cached || fetch(event.request).then((res) => {
          if (res && res.status === 200 && res.type === "basic") {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(event.request, clone));
          }
          return res;
        })
      )
    );
    return;
  }

  // HTML and stable public URLs such as /icon.svg can change in place. Keep an offline fallback.
  event.respondWith(
    fetch(event.request)
      .then((res) => {
        if (res && res.status === 200 && res.type === "basic"
          && !/private|no-store/i.test(res.headers.get("cache-control") || "")) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(event.request, clone));
        }
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});
