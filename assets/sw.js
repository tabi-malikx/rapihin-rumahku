/* Rapihin Rumahku service worker.
   Deploy note: this file must be served from the site root as /sw.js
   (copy assets/sw.js to the root when publishing) so its scope covers
   the whole app. The page registers "sw.js" automatically when present.
   It makes the installed app open offline; documents stay in the
   browser storage the app already uses. */
var CACHE = "rapihin-rumahku-v4";
var CORE = ["./", "assets/manifest.webmanifest", "logo.png", "icons/icon-192.png", "icons/icon-512.png"];

self.addEventListener("install", function (e) {
  e.waitUntil(
    caches.open(CACHE)
      .then(function (c) { return c.addAll(CORE); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys()
      .then(function (keys) {
        return Promise.all(keys.filter(function (k) { return k !== CACHE; })
          .map(function (k) { return caches.delete(k); }));
      })
      .then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);
  /* Google picture suggestions must always be live. */
  if (url.origin === self.location.origin && url.pathname.indexOf("/api/") > -1) return;

  if (req.mode === "navigate") {
    /* Network first so updates arrive; cached page when offline. */
    e.respondWith(
      fetch(req).then(function (r) {
        var copy = r.clone();
        caches.open(CACHE).then(function (c) { c.put("./", copy); });
        return r;
      }).catch(function () { return caches.match("./"); })
    );
    return;
  }

  /* Cache first for pictures, icons, fonts and export libraries. */
  e.respondWith(
    caches.match(req).then(function (hit) {
      if (hit) return hit;
      return fetch(req).then(function (r) {
        if (r && (r.ok || r.type === "opaque")) {
          var copy = r.clone();
          caches.open(CACHE).then(function (c) { c.put(req, copy); });
        }
        return r;
      });
    })
  );
});
