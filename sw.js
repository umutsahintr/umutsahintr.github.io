/* TaiFA servis dosyası (2026-12-12): telefona kurulan site. Her zaman önce internetten alır (güncelleme gecikmez);
   internet yoksa daha önce açılmış sayfayı, o da yoksa /cevrimdisi.html'i gösterir.
   Yalnız bu sitenin kendi dosyaları saklanır: karne, hesap ve sunucu istekleri buradan geçmez.
   Saklanan adresten soru işaretinden sonrası atılır (karne kodu ya da giriş bağlantısı saklanmasın). */
var DEPO = "taifa-1";
var ILK = ["/", "/menu.js", "/gorsel/logo.png", "/gorsel/tai.png", "/cevrimdisi.html", "/gorsel/tai-yanindayim.png", "/gorsel/simge-32.png"];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(DEPO).then(function (d) { return d.addAll(ILK); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (L) {
    return Promise.all(L.map(function (k) { return k.indexOf("taifa-") === 0 && k !== DEPO ? caches.delete(k) : null; }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener("fetch", function (e) {
  var q = e.request, u = new URL(q.url);
  if (q.method !== "GET" || u.origin !== location.origin || q.headers.has("range")) return;
  if (/\.(pdf|mp4|zip)$/i.test(u.pathname)) return; // büyük dosyalar saklanmaz
  var anahtar = u.origin + u.pathname.replace(/index\.html$/, "");
  // ortak betikler (menu.js, hesap.js…) her açılışta sorulur; değişmediyse yeniden inmez. Yoksa yüklemeden sonra 10 dakika yeni sayfa eski menüyle açılıyordu (2027-01-02)
  var sor = /\.js$/.test(u.pathname) && !u.search ? { cache: "no-cache" } : undefined;
  e.respondWith(fetch(q, sor).then(function (y) {
    if (y.ok && y.type === "basic" && !y.redirected) {
      var kopya = y.clone();
      e.waitUntil(caches.open(DEPO).then(function (d) { return d.put(anahtar, kopya); }).catch(function () {}));
    }
    if (!sor || !y.ok) return y;
    var b = new Headers(y.headers); b.set("Cache-Control", "no-cache"); // tarayıcının belleği de saklamasın
    return new Response(y.body, { status: y.status, statusText: y.statusText, headers: b });
  }, function (hata) {
    return caches.open(DEPO).then(function (d) {
      return d.match(anahtar).then(function (s) {
        if (s) return s;
        if (q.mode === "navigate") return d.match("/cevrimdisi.html").then(function (c) { if (c) return c; throw hata; });
        throw hata;
      });
    });
  }));
});
