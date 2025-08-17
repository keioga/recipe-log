self.addEventListener("install", e => {
  e.waitUntil(
    caches.open("recipe-log-cache").then(cache => {
      return cache.addAll(["index.html", "style.css", "app.js", "manifest.json"]);
    })
  );
});

self.addEventListener("fetch", e => {
  e.respondWith(
    caches.match(e.request).then(response => {
      return response || fetch(e.request);
    })
  );
});