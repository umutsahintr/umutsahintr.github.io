/* Ortak modül menüsü — umutsahintr.github.io
   Her sayfada <body>'nin hemen altına şu satır konur:  <script src="/menu.js"></script>
   Yeni bir modül eklemek için yalnız aşağıdaki MODULLER listesine bir satır eklemek yeter.
   Menü sayfa kaydırılınca da en üstte sabit kalır; yüksekliğini --umut-nav-h değişkeniyle sayfaya bildirir. */
(function () {
  var MODULLER = [
    ["/", "Ana Sayfa"],  // 2026-12-05: kök adres "Ölçme ve Değerlendirme Araçları" giriş sayfası; Ek Yerleştirme Robotu kaldırıldı (yedek: GitHub_yukleme/_eski)
    // ["/simulator.html", "Puan ve Sıra Simülatörü"],  // eskidi: dosya sitede duruyor, menüde gösterilmiyor (2026-11-30)
    ["/renk/", "Rengimi Belli Ediyorum"],
    ["/baglam-gucu.html", "Bağlam Gücü"],
    ["/lgs-puan.html", "LGS Puan ve Yüzdelik"],
    ["/karnemi-analiz-et.html", "Karnemi Analiz Et"]
  ];
  var yol = location.pathname.replace(/index\.html$/, "");
  var html = document.documentElement;

  var css =
    // ekrana sabitlenir; sayfa, menü yüksekliği kadar aşağıdan başlar (sayfanın kendi yükseklik ayarı menüyü etkilemez)
    "html{padding-top:var(--umut-nav-h,54px)!important}" +
    "#umut-modul-nav{position:fixed;top:0;left:0;right:0;z-index:1000;display:flex;flex-wrap:wrap;gap:8px;justify-content:center;align-items:center;" +
    "background:#16305c;padding:10px 12px;margin:0;box-sizing:border-box;box-shadow:0 2px 8px rgba(0,0,0,.18)}" +
    "#umut-modul-nav a{flex:none;background:transparent;color:#fff;border:1.5px solid #fff;border-radius:999px;padding:7px 16px;" +
    "font:700 14px Arial,Helvetica,sans-serif;line-height:1.3;text-decoration:none;white-space:nowrap;display:inline-block}" +
    "#umut-modul-nav a[aria-current]{background:#fff;color:#16305c}" +
    // telefonda küçük düğmeler alt satıra geçer: hepsi görünür, yana kaydırmak gerekmez (2026-12-03)
    // birkaç satır olduğu için telefonda sabit değil: sayfanın en üstünde durur, kaydırınca yukarı gider
    "@media(max-width:700px){#umut-modul-nav{position:absolute;gap:6px;padding:7px 8px}#umut-modul-nav a{padding:5px 11px;font-size:12.5px;border-width:1.2px}}" +
    "@media print{#umut-modul-nav{display:none!important}}" +
    // sayfa içi bağlantılar menünün altında kalmasın
    "html{scroll-padding-top:var(--umut-nav-h,0px)}";
  // sayfaların kendi yapışkan öğeleri menünün altına yapışsın
  // (telefonda menü sabit olmadığı için yalnız geniş ekranda)
  // (eski robot sayfasının yapışkan şeridi için kural vardı; robot kalktı, 2026-12-05)
  if (yol === "/lgs-puan.html") css += "@media(min-width:701px){.sonuc{top:calc(var(--umut-nav-h,0px) + 12px)!important}}";
  css += "@media(max-width:700px){html{scroll-padding-top:0}}";
  var stil = document.createElement("style");
  stil.id = "umut-modul-nav-stil";
  stil.textContent = css;
  (document.head || html).appendChild(stil);

  var nav = document.createElement("nav");
  nav.id = "umut-modul-nav";
  nav.setAttribute("aria-label", "Modüller");
  var aktifA = null;
  MODULLER.forEach(function (m) {
    var a = document.createElement("a");
    a.href = m[0];
    a.textContent = m[1];
    if (yol === m[0] || (m[0] !== "/" && yol.indexOf(m[0]) === 0)) { a.setAttribute("aria-current", "page"); aktifA = a; }
    nav.appendChild(a);
  });

  // Menü sayfa gövdesinin (body) hemen üstüne konur: sayfanın kendi düzeni menüyü etkilemez
  html.insertBefore(nav, document.body);

  function olc() {
    html.style.setProperty("--umut-nav-h", nav.offsetHeight + "px");
    // telefonda bulunulan sayfanın düğmesi görünür alanda olsun
    if (aktifA && nav.scrollWidth > nav.clientWidth) nav.scrollLeft = aktifA.offsetLeft - (nav.clientWidth - aktifA.offsetWidth) / 2;
  }
  olc();
  window.addEventListener("resize", olc);
  window.addEventListener("load", olc);

  // Sayfanın kendi eski menüsü varsa kaldır (iki menü olmasın)
  function eskileriSil() {
    var hepsi = document.querySelectorAll("#umut-modul-nav");
    for (var i = 0; i < hepsi.length; i++) if (hepsi[i] !== nav) hepsi[i].parentNode.removeChild(hepsi[i]);
    olc();
  }
  eskileriSil();
  document.addEventListener("DOMContentLoaded", eskileriSil);
})();
