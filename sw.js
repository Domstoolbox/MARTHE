/* Garde une copie de l'agenda dans l'appareil pour qu'il s'ouvre même sans internet.
   Avec internet : on prend toujours la version en ligne (et on met la copie à jour). */
var CACHE = "marthe-v3";
var FICHIERS = ["./", "index.html", "icone.png", "veille.mp4", "renne.png"];
self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FICHIERS); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener("fetch", function (e) {
  var r = e.request;
  if (r.method !== "GET" || new URL(r.url).origin !== location.origin) return;   /* Google : jamais intercepté */
  e.respondWith(new Promise(function (ok) {
    var fini = false;
    function depuisCopie() {
      if (fini) return; fini = true;
      caches.match(r, { ignoreSearch: true }).then(function (c) { ok(c || caches.match("index.html")); });
    }
    var minuterie = setTimeout(depuisCopie, 6000);   /* internet trop lent : on montre la copie */
    fetch(r).then(function (rep) {
      clearTimeout(minuterie);
      if (rep.ok) { var copie = rep.clone(); caches.open(CACHE).then(function (c) { c.put(r, copie); }); }
      if (!fini) { fini = true; ok(rep); }
    }, function () { clearTimeout(minuterie); depuisCopie(); });
  }));
});
