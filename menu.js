/* Ortak modül menüsü — taifakocluk.com
   Her sayfada <body>'nin hemen altına şu satır konur:  <script src="/menu.js"></script>
   Yeni bir modül eklemek için yalnız aşağıdaki MODULLER listesine bir satır eklemek yeter
   (sınava özel araç LGS / YKS grubunun alt listesine, ortak araç düz satır olarak).
   Menü sayfa kaydırılınca da en üstte sabit kalır; yüksekliğini --umut-nav-h değişkeniyle sayfaya bildirir.
   2026-12-07: LGS ▾ ve YKS ▾ açılır grupları (ana sayfadaki LGS / YKS düğmeleriyle aynı düzen). Eski düz menü: _eski/menu_2026-12-07_gruplama_oncesi.js
   2026-12-08: TaiFA kimliği — beyaz şerit, solda logo (/gorsel/logo.png; PDF logodan, alt yazısız), turuncu #FF7A00 / mavi #0D47A1 / koyu #1F2937. Önceki: _eski/menu_2026-12-08_taifa_tasarim_oncesi.js */
(function () {
  var MODULLER = [
    ["/", "Ana Sayfa"],  // 2026-12-05: kök adres "Ölçme ve Değerlendirme Araçları" giriş sayfası; Ek Yerleştirme Robotu kaldırıldı (yedek: GitHub_yukleme/_eski)
    { ad: "LGS", alt: [
      ["/lgs-puan.html", "LGS Puan ve Yüzdelik"],
      ["/lgs-konu-dagilimi.html", "LGS Konu Dağılımı"],  // 2026-12-07
      ["/karnemi-analiz-et.html?sinav=lgs", "Karnemi Analiz Et"] ] },  // ?sinav: sayfa o sınavın örnek karnesini gösterir · karne sayfası LGS ve YKS karnesini okur: iki grupta da
    { ad: "YKS", alt: [
      ["/yks-puan.html", "YKS Puan ve Sıra"],  // 2026-12-06: Karnemi Analiz Et içinden ayrı modül yapıldı
      ["/yks-konu-dagilimi.html", "YKS Konu Dağılımı"],  // 2026-12-07 (TYT, SAY, EA, SÖZ, DİL)
      ["/karnemi-analiz-et.html?sinav=yks", "Karnemi Analiz Et"] ] },
    ["/baglam-gucu.html", "Bağlam Gücü"],
    ["/renk/", "Rengimi Belli Ediyorum"]
  ];
  var yol = location.pathname.replace(/index\.html$/, "");
  var html = document.documentElement;

  var T = "#FF7A00", M = "#0D47A1", K = "#1F2937";
  var css =
    // ekrana sabitlenir; sayfa, menü yüksekliği kadar aşağıdan başlar (sayfanın kendi yükseklik ayarı menüyü etkilemez)
    "html{padding-top:var(--umut-nav-h,58px)!important}" +
    "#umut-modul-nav{position:fixed;top:0;left:0;right:0;z-index:1000;display:flex;flex-wrap:wrap;gap:6px;justify-content:center;align-items:center;" +
    "background:#fff;padding:9px 14px;margin:0;box-sizing:border-box;border-bottom:3px solid " + T + ";box-shadow:0 2px 12px rgba(31,41,55,.10)}" +
    "#umut-modul-nav .umut-logo{margin-right:auto;border:none!important;padding:0!important;background:none!important;display:flex;align-items:center}" +
    "#umut-modul-nav .umut-logo img{height:34px;width:auto;display:block}" +
    "#umut-modul-nav a{flex:none;background:transparent;color:" + K + ";border:1.5px solid transparent;border-radius:999px;padding:7px 14px;" +
    "font:700 14px 'Plus Jakarta Sans','Segoe UI',Arial,Helvetica,sans-serif;line-height:1.3;text-decoration:none;white-space:nowrap;display:inline-block}" +
    "#umut-modul-nav a:hover{color:" + T + "}" +
    "#umut-modul-nav a[aria-current]{background:" + M + ";color:#fff}" +
    // LGS ▾ / YKS ▾ grupları: düğmeye basınca altında beyaz liste açılır
    ".umut-grup{position:relative;flex:none}" +
    ".umut-grup>button{background:transparent;color:" + K + ";border:1.5px solid transparent;border-radius:999px;padding:7px 12px 7px 14px;font:700 14px 'Plus Jakarta Sans','Segoe UI',Arial,Helvetica,sans-serif;line-height:1.3;cursor:pointer;white-space:nowrap}" +
    ".umut-grup>button:hover{color:" + T + "}" +
    ".umut-grup>button::after{content:' \\25BE';color:" + T + "}" +
    ".umut-grup.aktif>button{background:" + M + ";color:#fff}.umut-grup.aktif>button::after{color:#fff}" +
    ".umut-acilir{display:none;position:absolute;top:calc(100% + 8px);left:50%;transform:translateX(-50%);min-width:220px;background:#fff;border-radius:14px;padding:6px;border:1px solid #E5E7EB;box-shadow:0 14px 34px rgba(31,41,55,.18);z-index:1001}" +
    ".umut-grup.acik .umut-acilir{display:block}" +
    "#umut-modul-nav .umut-acilir a{display:block;border:none;border-radius:9px;color:" + K + ";background:transparent;padding:9px 12px;font-size:14px}" +
    "#umut-modul-nav .umut-acilir a:hover{background:#FFF1E5;color:" + T + "}" +
    "#umut-modul-nav .umut-acilir a[aria-current]{background:" + M + ";color:#fff}" +
    // telefonda logo üst satırda ortada, düğmeler altında sarar: hepsi görünür, yana kaydırmak gerekmez
    // birkaç satır olduğu için telefonda sabit değil: sayfanın en üstünde durur, kaydırınca yukarı gider
    "@media(max-width:700px){#umut-modul-nav{position:absolute;gap:4px;padding:8px 8px 7px}#umut-modul-nav .umut-logo{flex-basis:100%;justify-content:center;margin:0 0 4px}#umut-modul-nav .umut-logo img{height:28px}#umut-modul-nav a,.umut-grup>button{padding:5px 10px;font-size:12.5px}#umut-modul-nav .umut-acilir a{font-size:14px;padding:10px 12px}}" +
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

  // sekme ve telefon ana ekranı simgesi (sayfanın kendi simgesi yoksa)
  if (!document.querySelector("link[rel~='icon']")) {
    [["icon", "/gorsel/simge-32.png"], ["apple-touch-icon", "/gorsel/simge-180.png"]].forEach(function (s) {
      var l = document.createElement("link"); l.rel = s[0]; l.href = s[1]; (document.head || html).appendChild(l); });
  }

  var nav = document.createElement("nav");
  nav.id = "umut-modul-nav";
  nav.setAttribute("aria-label", "Modüller");
  var aktifA = null;
  // solda logo (ana sayfaya götürür); "Ana Sayfa" düğmesi de kalır
  var logo = document.createElement("a"); logo.className = "umut-logo"; logo.href = "/"; logo.setAttribute("aria-label", "TaiFA ana sayfa");
  var li = document.createElement("img"); li.src = "/gorsel/logo.png"; li.alt = "TaiFA"; li.width = 103; li.height = 34; logo.appendChild(li); nav.appendChild(logo);
  var bag = function (m) {
    var a = document.createElement("a");
    a.href = m[0];
    a.textContent = m[1];
    var yer = m[0].split("?"), soru = yer[1] ? "?" + yer[1] : ""; // ?sinav=… bağlantısı yalnız aynı sınavdan gelince seçili görünür
    var bu = (yol === yer[0] || (yer[0] !== "/" && yol.indexOf(yer[0]) === 0)) && (!soru || location.search.indexOf(yer[1]) >= 0);
    if (bu) a.setAttribute("aria-current", "page");
    return { a: a, bu: bu };
  };
  var gruplar = [];
  MODULLER.forEach(function (m) {
    if (!m.alt) { var b = bag(m); if (b.bu) aktifA = b.a; nav.appendChild(b.a); return; }
    var g = document.createElement("div"); g.className = "umut-grup";
    var d = document.createElement("button"); d.type = "button"; d.textContent = m.ad; d.setAttribute("aria-expanded", "false");
    var l = document.createElement("div"); l.className = "umut-acilir";
    m.alt.forEach(function (s) { var b = bag(s); if (b.bu) { g.classList.add("aktif"); if (!aktifA) aktifA = d; } l.appendChild(b.a); });
    d.addEventListener("click", function (e) {
      e.stopPropagation(); var ac = !g.classList.contains("acik");
      gruplar.forEach(function (x) { x.classList.remove("acik"); x.firstChild.setAttribute("aria-expanded", "false"); });
      if (ac) { g.classList.add("acik"); d.setAttribute("aria-expanded", "true"); }
    });
    g.appendChild(d); g.appendChild(l); gruplar.push(g); nav.appendChild(g);
  });
  var kapat = function () { gruplar.forEach(function (x) { x.classList.remove("acik"); x.firstChild.setAttribute("aria-expanded", "false"); }); };
  document.addEventListener("click", kapat);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") kapat(); });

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
