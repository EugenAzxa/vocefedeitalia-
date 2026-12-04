/* =========================================================
   VoceFede - service worker for the installable app

   Network first: visitors always get the latest site when online.
   Every page and file they open is kept in a cache, so pages they
   have visited before still open without internet.
   Videos and audio are left to the browser (they use range requests
   and are too big to keep).
   ========================================================= */
var CACHE = "vf-app-v1";
var CORE = ["./", "app.html", "manifest.webmanifest", "assets/app/icons/icon-192.png"];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(CORE); }).catch(function () {}));
  self.skipWaiting();
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET" || req.headers.has("range")) return;
  var url = new URL(req.url);
  if (url.origin !== location.origin) return;
  if (/\.(mp4|webm|mp3|m4a|wav|ogg)$/i.test(url.pathname)) return;

  e.respondWith(
    fetch(req).then(function (res) {
      if (res && res.ok && res.type === "basic") {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copy); });
      }
      return res;
    }).catch(function () {
      return caches.match(req).then(function (hit) {
        if (hit) return hit;
        return caches.match(req, { ignoreSearch: true }).then(function (hit2) {
          if (hit2) return hit2;
          if (req.mode === "navigate") return caches.match("./");
          return Response.error();
        });
      });
    })
  );
});
