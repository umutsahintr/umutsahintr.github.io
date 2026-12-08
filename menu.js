/* Ortak modül menüsü — taifakocluk.com
   Her sayfada <body>'nin hemen altına şu satır konur:  <script src="/menu.js"></script>
   Yeni bir modül eklemek için yalnız aşağıdaki MODULLER listesine bir satır eklemek yeter
   (sınava özel araç LGS / YKS grubunun alt listesine, ortak araç düz satır olarak).
   Menü sayfa kaydırılınca da en üstte sabit kalır; yüksekliğini --umut-nav-h değişkeniyle sayfaya bildirir.
   2026-12-07: LGS ▾ ve YKS ▾ açılır grupları (ana sayfadaki LGS / YKS düğmeleriyle aynı düzen). Eski düz menü: _eski/menu_2026-12-07_gruplama_oncesi.js
   2026-12-08: TaiFA kimliği — beyaz şerit, solda logo (/gorsel/logo.png; PDF logodan, alt yazısız), turuncu #FF7A00 / mavi #0D47A1 / koyu #1F2937. Önceki: _eski/menu_2026-12-08_taifa_tasarim_oncesi.js
   2026-12-08: iç sayfaların ortak yazı tipi ve sayfa başı (.tai-bas: Tai + başlık) da buradan gelir. Önceki: _eski/menu_2026-12-08_ortak_baslik_oncesi.js
   2026-12-08: telefonda iki düzenli satır (üstte logo + LGS / YKS, altta öbür bağlantılar), yazı 15 px, dokunma alanı en az 40 px; menüde işi anlatan adlar
   ("Okuma Antrenmanı", "Rengini Bul"; sayfaların kendi başlıkları değişmedi). Önceki: _eski/menu_2026-12-08_telefon_menusu_oncesi.js
   2026-12-08: geniş ekranda (1100 px ve üstü) menü solda sabit bir sütun olur: gruplar hep açık, başlıklı. Ana sayfada menü yalnız bu genişlikte görünür
   (telefon ve tablette ana sayfa menüsüz kalır). OYSS başlığı eklendi. Önceki: _eski/menu_2026-12-08_sol_menu_oncesi.js */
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
    { ad: "OYSS", tek: ["/oyss.html", "Senaryo Kitapçıkları"] },  // 2026-12-08: üst şeritte "OYSS" düğmesi; solda "OYSS" başlığı altında bağlantı
    { baslik: "Herkes için" },  // yalnız sol menüde görünen ara başlık
    ["/baglam-gucu.html", "Okuma Antrenmanı"],  // 2026-12-08: sayfa, kart ve arama başlığı da bu adı taşır (kullanıcı kararı: her aracın tek adı)
    ["/renk/", "Rengini Bul"]  // 2026-12-08: sayfa, kart ve arama başlığı da bu adı taşır
  ];
  var yol = location.pathname.replace(/index\.html$/, "");
  var html = document.documentElement;
  var GENIS = "(min-width:1100px)", YAN = 264; // sol menü: bu genişlikten itibaren; sütun genişliği (px)
  if (yol === "/") html.classList.add("umut-ana");

  var T = "#FF7A00", M = "#0D47A1", K = "#1F2937";
  var css =
    // ekrana sabitlenir; sayfa, menü yüksekliği kadar aşağıdan başlar (sayfanın kendi yükseklik ayarı menüyü etkilemez)
    "html{padding-top:var(--umut-nav-h,58px)!important}" +
    "#umut-modul-nav{position:fixed;top:0;left:0;right:0;z-index:1000;display:flex;flex-wrap:wrap;gap:6px;justify-content:center;align-items:center;" +
    "background:#fff;padding:9px 14px;margin:0;box-sizing:border-box;border-bottom:3px solid " + T + ";box-shadow:0 2px 12px rgba(31,41,55,.10)}" +
    "#umut-modul-nav .umut-logo{margin-right:auto;border:none!important;padding:0!important;background:none!important;display:flex;align-items:center}" +
    "#umut-modul-nav .umut-logo img{height:34px;width:auto;display:block}" +
    "#umut-modul-nav a{flex:none;background:transparent;color:" + K + ";border:1.5px solid transparent;border-radius:999px;padding:7px 14px;" +
    "font:700 15px 'Plus Jakarta Sans','Segoe UI',Arial,Helvetica,sans-serif;line-height:1.3;text-decoration:none;white-space:nowrap;display:inline-block}" +
    "#umut-modul-nav a:hover{color:" + T + "}" +
    "#umut-modul-nav a[aria-current]{background:" + M + ";color:#fff}" +
    // LGS ▾ / YKS ▾ grupları: düğmeye basınca altında beyaz liste açılır
    ".umut-grup{position:relative;flex:none}" +
    ".umut-grup>button{background:transparent;color:" + K + ";border:1.5px solid transparent;border-radius:999px;padding:7px 12px 7px 14px;font:700 15px 'Plus Jakarta Sans','Segoe UI',Arial,Helvetica,sans-serif;line-height:1.3;cursor:pointer;white-space:nowrap}" +
    ".umut-grup>button:hover{color:" + T + "}" +
    ".umut-grup>button::after{content:' \\25BE';color:" + T + "}" +
    ".umut-grup.aktif>button{background:" + M + ";color:#fff}.umut-grup.aktif>button::after{color:#fff}" +
    ".umut-acilir{display:none;position:absolute;top:calc(100% + 8px);left:50%;transform:translateX(-50%);min-width:220px;background:#fff;border-radius:14px;padding:6px;border:1px solid #E5E7EB;box-shadow:0 14px 34px rgba(31,41,55,.18);z-index:1001}" +
    ".umut-grup.acik .umut-acilir{display:block}" +
    "#umut-modul-nav .umut-acilir a{display:block;border:none;border-radius:9px;color:" + K + ";background:transparent;padding:10px 12px;font-size:15px}" +
    "#umut-modul-nav .umut-acilir a:hover{background:#FFF1E5;color:" + T + "}" +
    "#umut-modul-nav .umut-acilir a[aria-current]{background:" + M + ";color:#fff}" +
    // telefonda iki satır: üstte logo + LGS / YKS düğmeleri, altta öbür bağlantılar (araya .umut-kir satır başı girer); açılır liste sağa yaslanır
    // birkaç satır olduğu için telefonda sabit değil: sayfanın en üstünde durur, kaydırınca yukarı gider
    ".umut-kir{display:none}" +
    "@media(max-width:700px){#umut-modul-nav{position:absolute;gap:6px 4px;padding:8px}#umut-modul-nav .umut-logo img{height:32px}.umut-grup{order:1}.umut-kir{order:2;display:block;flex-basis:100%;height:0}" +
    "#umut-modul-nav>a:not(.umut-logo){order:3;flex:1 1 auto;text-align:center}#umut-modul-nav a,.umut-grup>button{padding:10px 8px;font-size:15px}" +
    ".umut-grup>button{padding:10px 12px 10px 14px;border-color:#D5DAE1}.umut-grup.aktif>button{border-color:" + M + "}.umut-acilir{left:auto;right:0;transform:none;min-width:240px}" +
    "#umut-modul-nav .umut-acilir a{font-size:16px;padding:12px 14px;text-align:left}}" +
    // dar telefon (360 px ve altı): alt satır tek satırda kalsın diye iç boşluk azalır; çok dar ekranda "Ana Sayfa" gizlenir (logo ana sayfaya götürür)
    "@media(max-width:374px){#umut-modul-nav>a:not(.umut-logo){padding:10px 3px;font-size:14.5px}#umut-modul-nav .umut-logo img{height:28px}.umut-grup>button{padding:10px 8px 10px 10px}#umut-modul-nav .umut-grup>a.umut-tek{padding:10px 10px}}@media(max-width:339px){#umut-modul-nav>a[href='/']:not(.umut-logo){display:none}}" +
    // tek bağlantılı başlık (OYSS): üst şeritte başlık adı görünür, solda alt ad; ara başlıklar yalnız solda
    ".umut-grup>a.umut-tek{padding:7px 14px}.umut-tek .u-yan,.umut-baslik,.umut-gbas{display:none}" +
    "@media(max-width:700px){#umut-modul-nav .umut-grup>a.umut-tek{padding:10px 14px;border-color:#D5DAE1}#umut-modul-nav .umut-grup>a.umut-tek[aria-current]{border-color:" + M + "}}" +
    // ana sayfa: menü yalnız geniş ekranda (telefon ve tablette ana sayfanın kendi düzeni kalır)
    "@media not all and " + GENIS + "{html.umut-ana #umut-modul-nav{display:none}html.umut-ana{padding-top:0!important}}" +
    // geniş ekran: solda sabit sütun
    "@media " + GENIS + "{html{padding-top:0!important;padding-left:" + YAN + "px!important}" +
    "#umut-modul-nav{top:0;bottom:0;left:0;right:auto;width:" + YAN + "px;flex-direction:column;flex-wrap:nowrap;align-items:stretch;justify-content:flex-start;gap:2px;" +
    "padding:20px 14px 28px;border-bottom:none;border-top:4px solid " + T + ";border-right:1px solid #E5E7EB;box-shadow:6px 0 28px -18px rgba(31,41,55,.30);overflow-y:auto}" +
    "#umut-modul-nav .umut-logo{margin:0 0 14px;padding:0 8px!important}#umut-modul-nav .umut-logo img{width:170px;height:auto}" +
    "#umut-modul-nav a{display:block;white-space:normal;text-align:left;border:none;border-radius:12px;padding:10px 14px;font-size:16px}" +
    "#umut-modul-nav a:hover,#umut-modul-nav .umut-acilir a:hover{background:#FFF1E5;color:" + T + "}" +
    "#umut-modul-nav a[aria-current],#umut-modul-nav a[aria-current]:hover{background:" + M + ";color:#fff}" +
    ".umut-grup{margin-top:10px}.umut-grup>button{display:none}" +
    ".umut-gbas,.umut-baslik{display:block;margin:12px 0 4px;padding:0 14px 6px;border-bottom:2px solid #E5E7EB;color:" + M + ";font:800 17px 'Plus Jakarta Sans','Segoe UI',Arial,Helvetica,sans-serif;letter-spacing:.2px}" +
    ".umut-grup .umut-gbas{margin-top:0}" +
    ".umut-acilir{display:block;position:static;transform:none;min-width:0;padding:0;border:none;border-radius:0;box-shadow:none;background:none}" +
    "#umut-modul-nav .umut-acilir a{padding:10px 14px;font-size:16px}" +
    ".umut-tek .u-ust{display:none}.umut-tek .u-yan{display:inline}}" +
    // tablet (701–1099 px): üst şerit tek satırda kalsın diye iç boşluk azalır; 860 px altında "Ana Sayfa" gizlenir (logo ana sayfaya götürür)
    "@media(min-width:701px) and (max-width:1099px){#umut-modul-nav a,#umut-modul-nav .umut-grup>a.umut-tek,.umut-grup>button{padding-left:10px;padding-right:10px}}" +
    "@media(min-width:701px) and (max-width:859px){#umut-modul-nav>a[href='/']:not(.umut-logo){display:none}}" +
    "@media print{#umut-modul-nav{display:none!important}html{padding-left:0!important}}" +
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

  // TaiFA ortak görünüm (2026-12-08): yazı tipi ve sayfa başı. Sayfa yalnız şunu yazar:
  //   <header class="tai-bas"><img src="/gorsel/tai-….png" alt=""><div><h1>Başlık <span>turuncu</span></h1><p>açıklama</p></div></header>
  // Renkler sayfanın kendi değişkenleri varsa onlara uyar (--surface, --text, --border), yoksa TaiFA renkleri.
  if (!document.querySelector("link[href*='Plus+Jakarta+Sans']")) {
    var yt = document.createElement("link"); yt.rel = "stylesheet";
    yt.href = "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,500;0,600;0,700;0,800;1,700&display=swap";
    (document.head || html).appendChild(yt);
  }
  var YT = "'Plus Jakarta Sans','Segoe UI',system-ui,-apple-system,Arial,sans-serif";
  var stil2 = document.createElement("style");
  stil2.id = "tai-ortak-stil";
  stil2.textContent =
    ".tai-bas{display:flex;align-items:center;gap:16px;background:var(--surface,#fff);color:var(--text," + K + ");border:1px solid var(--border,#E5E7EB);border-top:4px solid " + T + ";border-radius:18px;" +
    "padding:14px 18px;margin:0 0 16px;text-align:left;box-shadow:0 1px 2px rgba(31,41,55,.05),0 12px 28px -18px rgba(31,41,55,.30)}" +
    ".tai-bas>img{flex:none;width:76px;height:76px;border-radius:50%;background:#EEF2F8;object-fit:cover}" +
    ".tai-bas>div{flex:1;min-width:0}" +
    ".tai-bas h1{margin:0;padding:0;font:800 clamp(21px,3.6vw,30px)/1.2 " + YT + ";letter-spacing:-.3px;color:inherit;text-transform:none}" +
    ".tai-bas h1 span{color:" + T + "}" +
    ".tai-bas p{margin:4px 0 0;font:500 16px/1.5 " + YT + ";color:inherit;opacity:.78}" +
    "@media(max-width:560px){.tai-bas{gap:12px;padding:12px 14px;border-radius:16px}.tai-bas>img{width:58px;height:58px}.tai-bas p{font-size:16px}}" +
    "@media print{.tai-bas>img{display:none}}";
  (document.head || html).appendChild(stil2);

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
  var bas = function (sinif, ad) { var s = document.createElement("span"); s.className = sinif; s.textContent = ad; return s; };
  MODULLER.forEach(function (m) {
    if (m.baslik) { var h = bas("umut-baslik", m.baslik); h.setAttribute("aria-hidden", "true"); nav.appendChild(h); return; }
    if (m.tek) { // tek bağlantılı başlık: üst şeritte başlık adıyla düğme, solda başlık + alt ad
      var gt = document.createElement("div"); gt.className = "umut-grup umut-tekli";
      var bt = bag(m.tek); bt.a.className = "umut-tek"; bt.a.textContent = "";
      bt.a.appendChild(bas("u-ust", m.ad)); bt.a.appendChild(bas("u-yan", m.tek[1]));
      if (bt.bu) { gt.classList.add("aktif"); aktifA = bt.a; }
      var gb = bas("umut-gbas", m.ad); gb.setAttribute("aria-hidden", "true");
      gt.appendChild(gb); gt.appendChild(bt.a); nav.appendChild(gt); return;
    }
    if (!m.alt) { var b = bag(m); if (b.bu) aktifA = b.a; nav.appendChild(b.a); return; }
    var g = document.createElement("div"); g.className = "umut-grup";
    var gbas = bas("umut-gbas", m.ad); gbas.setAttribute("aria-hidden", "true"); g.appendChild(gbas);
    var d = document.createElement("button"); d.type = "button"; d.textContent = m.ad; d.setAttribute("aria-expanded", "false");
    var l = document.createElement("div"); l.className = "umut-acilir";
    m.alt.forEach(function (s) { var b = bag(s); if (b.bu) { g.classList.add("aktif"); if (!aktifA) aktifA = d; } l.appendChild(b.a); });
    d.addEventListener("click", function (e) {
      e.stopPropagation(); var ac = !g.classList.contains("acik");
      gruplar.forEach(function (x) { x.classList.remove("acik"); x.querySelector("button").setAttribute("aria-expanded", "false"); });
      if (ac) { g.classList.add("acik"); d.setAttribute("aria-expanded", "true"); }
    });
    g.appendChild(d); g.appendChild(l); gruplar.push(g); nav.appendChild(g);
  });
  var kir = document.createElement("span"); kir.className = "umut-kir"; kir.setAttribute("aria-hidden", "true"); nav.appendChild(kir); // telefonda satır başı
  var kapat = function () { gruplar.forEach(function (x) { x.classList.remove("acik"); x.querySelector("button").setAttribute("aria-expanded", "false"); }); };
  document.addEventListener("click", kapat);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") kapat(); });

  // Menü sayfa gövdesinin (body) hemen üstüne konur: sayfanın kendi düzeni menüyü etkilemez
  html.insertBefore(nav, document.body);

  var genis = window.matchMedia ? window.matchMedia(GENIS) : { matches: false };
  function olc() {
    // sol sütunda ya da gizliyken (ana sayfa, dar ekran) sayfanın üstünde menü payı yok
    html.style.setProperty("--umut-nav-h", (genis.matches ? 0 : nav.offsetHeight) + "px");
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
