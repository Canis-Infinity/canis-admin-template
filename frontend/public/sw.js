/* Only cache the public offline document. Never cache API, RSC or user data. */
const CACHE = "admin-studio-offline-v2"
const OFFLINE = "/offline.html"
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.add(new Request(OFFLINE, { cache: "reload" })))
  )
})
self.addEventListener("activate", (event) => {
  event.waitUntil(
    Promise.all([
      caches
        .keys()
        .then((keys) =>
          Promise.all(
            keys
              .filter(
                (key) =>
                  key.startsWith("admin-studio-offline-") && key !== CACHE
              )
              .map((key) => caches.delete(key))
          )
        ),
      self.clients.claim(),
    ])
  )
})
self.addEventListener("fetch", (event) => {
  const request = event.request
  const url = new URL(request.url)
  if (
    request.method !== "GET" ||
    request.mode !== "navigate" ||
    url.origin !== self.location.origin ||
    url.pathname.startsWith("/api/")
  )
    return
  event.respondWith(
    fetch(request).catch(
      async () =>
        (await caches.match(OFFLINE)) ??
        new Response("目前無法連線，請稍後重新整理。", {
          status: 503,
          headers: { "Content-Type": "text/plain; charset=utf-8" },
        })
    )
  )
})
