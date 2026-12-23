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
   (telefon ve tablette ana sayfa menüsüz kalır). OYSS başlığı eklendi. Önceki: _eski/menu_2026-12-08_sol_menu_oncesi.js
   2026-12-08: üyelik — menünün sonunda "Giriş yap" düğmesi (#umut-hesap; girişten sonra baş harf → Hesabım) ve her sayfaya /hesap.js eklenir.
   Firebase'i hesap.js yalnız gerekince yükler. Önceki: _eski/menu_2026-12-08_uyelik_oncesi.js
   2026-12-08: sol menü tasarımı — LGS ve YKS birer pastel dosya (büyük ad dilde, yanında kimin için), "Karnemi Analiz Et" dosyada beyaz kâğıt;
   bağlantılarda LGS/YKS öneki kalktı; hesap düğmesi koyu. Telefonda OYSS alt satırda, "Ana Sayfa" gizli (hesap düğmesi üst satıra sığsın). Önceki: _eski/menu_2026-12-08_sol_menu_tasarim_oncesi.js
   2026-12-10: Ücretsiz Kaynaklar (solda en altta "Kaynaklar" başlığı, üst şeritte kendi düğmesi; LGS → #8, YKS → #12). Önceki: _eski/menu_2026-12-10_ucretsiz_kaynaklar_oncesi.js */
(function () {
  var MODULLER = [
    ["/", "Ana Sayfa"],  // 2026-12-05: kök adres "Ölçme ve Değerlendirme Araçları" giriş sayfası; Ek Yerleştirme Robotu kaldırıldı (yedek: GitHub_yukleme/_eski)
    // 2026-12-08 (kullanıcı): "Karnemi Analiz Et" her grupta en üstte
    // 2026-12-08 sol menü tasarımı: grup adı (LGS / YKS) zaten başlıkta durduğu için bağlantılarda tekrar edilmez; kim = sınavın kimin için olduğu (yalnız solda)
    { ad: "LGS", kim: "8. sınıf", sinif: ["Ortaokul", [5, 6, 7]], alt: [
      ["/karnemi-analiz-et.html?sinav=lgs", "Karnemi Analiz Et"],  // ?sinav: sayfa o sınavın örnek karnesini gösterir · karne sayfası LGS ve YKS karnesini okur: iki grupta da
      ["/lgs-puan.html", "Puan ve Yüzdelik"],
      ["/lgs-tercih.html", "Tercih Robotu"],  // 2026-12-12 (kullanıcı)
      ["/ozel-yabanci-liseler.html", "Özel Yabancı Liseler"],  // 2026-12-12 (kullanıcı)
      ["/lgs-konu-dagilimi.html", "Konu Dağılımı"],  // 2026-12-07
      ["/ucretsiz-kaynaklar.html#8", "Ücretsiz MEB Kaynakları"] ] },  // 2026-12-10: 8. sınıf kaynakları
    { ad: "YKS", kim: "12. sınıf ve mezun", sinif: ["Lise", [9, 10, 11]], alt: [
      ["/karnemi-analiz-et.html?sinav=yks", "Karnemi Analiz Et"],
      ["/yks-puan.html", "Puan ve Sıra"],  // 2026-12-06: Karnemi Analiz Et içinden ayrı modül yapıldı
      ["/yks-tercih.html", "Tercih Robotu"],  // 2026-12-12
      ["/yks-konu-dagilimi.html", "Konu Dağılımı"],  // 2026-12-07 (TYT, SAY, EA, SÖZ, DİL)
      ["/ucretsiz-kaynaklar.html#12", "Ücretsiz MEB Kaynakları"] ] },  // 2026-12-10: 12. sınıf kaynakları
    { baslik: "Herkes için" },  // yalnız sol menüde görünen ara başlık
    ["/#sayac", "Sınav Sayacı"],  // 2026-12-23 (kullanıcı): yalnız PC'nin sol menüsünde; ana sayfada menünün yanında pencere açar, öbür sayfalardan ana sayfaya götürüp açar
    ["/baglam-gucu.html", "Okuma Antrenmanı"],  // 2026-12-08: sayfa, kart ve arama başlığı da bu adı taşır (kullanıcı kararı: her aracın tek adı)
    ["/renk/", "Rengini Bul"],  // 2026-12-08: sayfa, kart ve arama başlığı da bu adı taşır
    ["/oyss.html", "OYSS Senaryoları", "OYSS"]  // 2026-12-12: kendi kutusu kalktı; 5–7 ve 9–11 için sınıf satırında da var, buradan 8. sınıf da ulaşır. Üçüncü ad: üst şeritteki kısa hâli
  ];
  // 2026-12-12 (kullanıcı, görselle onayladı): LGS kutusunun altında "Ortaokul 5. 6. 7.", YKS kutusunun altında "Lise 9. 10. 11."; sınıfa basınca o sınıfın üç bağlantısı açılır
  // (PC'de menünün sağında küçük pencere; telefon ve tablette "Ortaokul ▾ / Lise ▾" düğmesinin listesinde). "Kaynaklar" ve "OYSS" kutuları kalktı. Önceki: _eski/menu_2026-12-12_ortaokul_lise_oncesi.js
  var SINIF_BAG = [["/karnemi-analiz-et.html?sinif=", "Karnemi Analiz Et"], ["/oyss.html#", "Yazılı Senaryoları"], ["/ucretsiz-kaynaklar.html#", "Ücretsiz MEB Kaynakları"], ["/yillik-plan.html#", "MEB Yıllık Planları"]];  // 2026-12-22: LGS/YKS grubuna satır eklenmedi (PC menüsü 540–1090 px yükseklikte taşıyordu); 8 ve 12 ana sayfadaki Müfredat Sayacı'ndan
  var yol = location.pathname.replace(/index\.html$/, "");
  var html = document.documentElement;
  var GENIS = "(min-width:1100px)", YAN = 264; // sol menü: bu genişlikten itibaren; sütun genişliği (px)
  if (yol === "/") html.classList.add("umut-ana");
  var DESTEK = html.hasAttribute("data-tema-destek"), tema = "acik";
  try { tema = localStorage.getItem("taiTema") || (window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches ? "koyu" : "acik"); } catch (e) {}
  if (DESTEK && tema === "koyu") html.setAttribute("data-tema", "koyu");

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
    // telefon (2026-12-08): üst satır logo + LGS + YKS + hesap; OYSS alt satıra iner (üst satırda yer kalmayınca hesap düğmesi tek başına bir satıra düşüyordu);
    // "Ana Sayfa" telefonda gizli (logo ana sayfaya götürür)
    "@media(max-width:700px){#umut-modul-nav>a[href='/']:not(.umut-logo){display:none}.umut-grup.umut-tekli{order:3;flex:1 1 auto;text-align:center}" +
    // 2026-12-10: "Kaynaklar" eklenince alt satıra dört bağlantı sığmadı (375 px'te 367 px gerekiyor): alt bağlantılar ikişer ikişer, eşit genişlikte
    "#umut-modul-nav>a:not(.umut-logo),.umut-grup.umut-tekli{flex:1 1 40%!important}" +
    "#umut-modul-nav .umut-grup>a.umut-tek{display:block;padding:10px 8px}#umut-modul-nav .umut-grup>a.umut-tek[aria-current]{background:" + M + ";color:#fff}}" +
    // ana sayfa: menü yalnız geniş ekranda (telefon ve tablette ana sayfanın kendi düzeni kalır)
    "@media not all and " + GENIS + "{html.umut-ana #umut-modul-nav{display:none}html.umut-ana{padding-top:0!important}}" +
    // geniş ekran: solda sabit sütun (2026-12-08 tasarım: LGS ve YKS birer renkli dosya; dilli başlık + gövde, "Karnemi Analiz Et" gövdede beyaz kâğıt)
    "@media " + GENIS + "{html{padding-top:0!important;padding-left:" + YAN + "px!important}" +
    "#umut-modul-nav{top:0;bottom:0;left:0;right:auto;width:" + YAN + "px;flex-direction:column;flex-wrap:nowrap;align-items:stretch;justify-content:flex-start;gap:0;" +
    "padding:24px 16px 32px;background:#fff;border:none;border-right:1px solid #E6E8EC;box-shadow:none;overflow-y:auto;scrollbar-width:thin}" +
    "#umut-modul-nav .umut-logo{order:-3;margin:0 0 20px;padding:0 4px!important}#umut-modul-nav .umut-logo img{width:150px;height:auto}" +
    "#umut-modul-nav a{display:block;white-space:normal;text-align:left;border:none;border-radius:10px;padding:9px 12px;font:600 16px/1.35 " + "'Plus Jakarta Sans','Segoe UI',Arial,sans-serif;color:" + K + "}" +
    "#umut-modul-nav a:hover{background:#F2F4F7;color:" + K + "}" +
    "#umut-modul-nav a:focus-visible,#umut-hesap:focus-visible{outline:2.5px solid " + T + ";outline-offset:2px}" +
    "#umut-modul-nav>a[href='/']:not(.umut-logo){order:-1;margin:0}" +
    "#umut-modul-nav>a[aria-current],#umut-modul-nav>a[aria-current]:hover{background:#F2F4F7;color:" + K + ";font-weight:800}" +
    ".umut-grup{margin-top:22px}.umut-grup>button{display:none}" +
    // dosya: dil (sınav adı) solda, yanında kimin için olduğu; gövde dilin altından başlar, dilin sağında içe kıvrık köşe
    ".umut-gbas{display:flex;align-items:flex-end;gap:10px;margin:0}" +
    ".umut-gbas .u-dil{position:relative;display:block;padding:9px 16px 5px;border-radius:14px 14px 0 0;background:var(--z);color:var(--m);font:800 28px/1 'Plus Jakarta Sans','Segoe UI',Arial,sans-serif;letter-spacing:-.6px}" +
    ".umut-gbas .u-dil::after{content:'';position:absolute;right:-12px;bottom:0;width:12px;height:12px;background:radial-gradient(circle at 100% 0,transparent 11.5px,var(--z) 12px)}" +
    ".umut-gbas .u-kim{padding:0 0 7px 4px;color:#5B6472;font:600 16px/1.2 'Plus Jakarta Sans','Segoe UI',Arial,sans-serif}" +
    ".umut-acilir{display:block;position:static;transform:none;min-width:0;padding:8px;border:none;border-radius:0 16px 16px 16px;box-shadow:none;background:var(--z)}" +
    "#umut-modul-nav .umut-acilir a{padding:9px 12px;font-size:16px;font-weight:600}" +
    "#umut-modul-nav .umut-acilir a:hover{background:rgba(255,255,255,.65);color:var(--m)}" +
    // Karnemi Analiz Et: gövdenin içindeki beyaz kâğıt (her grupta en üstte, en belirgin)
    "#umut-modul-nav .umut-acilir a:first-child{background:#fff;color:var(--m);font-weight:800;font-size:17px;padding:13px 14px;margin:0 0 4px;box-shadow:0 1px 0 var(--c),0 0 0 1px var(--c)}" +
    "#umut-modul-nav .umut-acilir a:first-child:hover{box-shadow:0 0 0 1.5px var(--m)}" +
    "#umut-modul-nav .umut-acilir a[aria-current],#umut-modul-nav .umut-acilir a[aria-current]:hover{background:var(--m);color:#fff;font-weight:800;box-shadow:none}" +
    ".g-lgs{--z:#DFE9FA;--c:#C3D5F2;--m:#0D47A1}.g-yks{--z:#FCE3CF;--c:#F2C6A2;--m:#B4430A}" +
    // OYSS ve "Herkes için": dosya yok, yalnız başlık; böylece göz önce iki dosyaya gider
    ".umut-tekli{margin-top:26px}" +
    ".umut-tekli .umut-gbas{align-items:baseline;padding:0 12px 4px}.umut-tekli .u-dil{padding:0;border-radius:0;background:none;color:" + K + ";font-size:20px;letter-spacing:-.2px}.umut-tekli .u-dil::after{display:none}.umut-tekli .u-kim{padding:0}" +
    ".umut-baslik{display:block;margin:22px 0 4px;padding:0 12px;color:" + K + ";font:800 20px/1.2 'Plus Jakarta Sans','Segoe UI',Arial,sans-serif;letter-spacing:-.2px}" +
    "#umut-modul-nav .umut-tekli a[aria-current],#umut-modul-nav>a[aria-current]:not([href='/']){background:" + K + ";color:#fff;font-weight:800}" +
    ".umut-tek .u-ust{display:none}.umut-tek .u-yan{display:inline}}" +
    // tablet (701–1099 px): üst şerit tek satırda kalsın diye iç boşluk azalır; 860 px altında "Ana Sayfa" gizlenir (logo ana sayfaya götürür)
    "@media(min-width:701px) and (max-width:1099px){#umut-modul-nav a,#umut-modul-nav .umut-grup>a.umut-tek,.umut-grup>button{padding-left:10px;padding-right:10px}}" +
    "@media(min-width:701px) and (max-width:859px){#umut-modul-nav>a[href='/']:not(.umut-logo){display:none}}" +
    // 2026-12-10: "Kaynaklar" eklenince dar tablette (768 px) hesap düğmesi ikinci satıra düşüyordu: boşluklar biraz daralır
    "@media(min-width:701px) and (max-width:859px){#umut-modul-nav{gap:4px;padding-left:10px;padding-right:10px}#umut-modul-nav a,#umut-modul-nav .umut-grup>a.umut-tek,.umut-grup>button{padding-left:7px;padding-right:7px}}" +
    // 2026-12-08 (kullanıcı): LGS ve YKS grupları pastel renkle ayrılır (LGS açık mavi, YKS açık şeftali; ana sayfadaki sütunlarla aynı aile)
    ".g-lgs>button{background:#EAF2FF}.g-yks>button{background:#FFF0E3}" +
    ".g-lgs .umut-acilir{background:#F4F8FF}.g-yks .umut-acilir{background:#FFF7F0}" +
    "@media not all and " + GENIS + "{#umut-modul-nav .g-yks a[aria-current],#umut-modul-nav .g-yks a[aria-current]:hover{background:#C2410C;color:#fff}}.umut-grup.g-yks.aktif>button{background:#C2410C}" +
    // hesap düğmesi (hesap.js içini günceller): üst şeritte "Giriş yap" ya da baş harf yuvarlağı; telefonda yalnız simge; solda logonun hemen altında turuncu dolu (kullanıcı: altta görünmüyordu, 2026-12-08)
    "#umut-hesap{flex:none;display:inline-flex;align-items:center;gap:8px;background:#fff;color:" + M + ";border:1.5px solid " + M + ";border-radius:999px;padding:6px 14px;margin-left:6px;" +
    "font:700 15px 'Plus Jakarta Sans','Segoe UI',Arial,Helvetica,sans-serif;line-height:1.3;cursor:pointer;white-space:nowrap}" +
    "#umut-hesap:hover{background:#FFF1E5;color:" + T + ";border-color:" + T + "}" +
    "#umut-hesap .u-simge{display:none;width:20px;height:20px}#umut-hesap .u-harf{display:inline-flex;align-items:center;justify-content:center;width:30px;height:30px;border-radius:50%;background:" + T + ";color:#fff;font-weight:800;font-size:16px}" +
    "#umut-hesap.girildi{padding:3px;border-color:" + T + "}#umut-hesap.girildi .u-yazi{display:none}" +
    "@media(max-width:700px){#umut-hesap{order:1;margin-left:2px;width:42px;height:42px;padding:0;justify-content:center}#umut-hesap .u-yazi{display:none}#umut-hesap .u-simge{display:block}#umut-hesap.girildi{padding:0}#umut-hesap .u-harf{width:34px;height:34px}}" +
    // dar telefon: üst satıra sığsın diye 38 px; 360 px altında alt satıra iner, yer açılsın diye "Ana Sayfa" gizlenir (logo ana sayfaya götürür)
    "@media(max-width:374px){#umut-hesap{width:38px;height:38px;margin-left:0}#umut-hesap .u-harf{width:30px;height:30px}}@media(max-width:359px){#umut-modul-nav>a[href='/']:not(.umut-logo){display:none}#umut-hesap{order:3}}" +
    // dar tablet: tek satır kalsın diye yalnız simge
    "@media(min-width:701px) and (max-width:919px){#umut-hesap{width:38px;height:38px;padding:0;justify-content:center;margin-left:2px}#umut-hesap .u-yazi{display:none}#umut-hesap .u-simge{display:block}#umut-hesap.girildi{padding:0}}" +
    // solda hesap: logonun altında koyu, tam genişlik; girişten sonra açık zeminde turuncu baş harf + "Hesabım"
    "@media " + GENIS + "{#umut-hesap{order:-2;margin:0 0 10px;padding:11px 14px;gap:10px;border-radius:12px;font-size:16px;justify-content:flex-start;background:" + K + ";border:none;color:#fff}" +
    "#umut-hesap:hover{background:#111827;color:#fff}#umut-hesap .u-simge{display:block;width:22px;height:22px;padding:4px;border-radius:50%;background:" + T + ";color:#fff;box-sizing:content-box}" +
    "#umut-hesap.girildi{padding:8px 12px;background:#F2F4F7;color:" + K + "}#umut-hesap.girildi:hover{background:#E9ECF1}#umut-hesap.girildi .u-yazi{display:inline}}" +
    // 2026-12-08 (kullanıcı: "mobilde nasıl oturum açacağız"): telefonda giriş düğmesi yazılı olur.
    // İç sayfalar: simgenin yanında "Giriş" (giriş yapılınca yalnız baş harf). Ana sayfa (menüsüz): sağ üstte yalnız hesap düğmesi, tam yazıyla.
    ".u-kisa{display:none}" +
    "@media(max-width:700px){#umut-hesap:not(.girildi){width:auto;padding:0 12px 0 9px;gap:5px;font-weight:800;font-size:15px}#umut-hesap:not(.girildi) .u-kisa{display:inline}}" +
    "@media(max-width:374px){#umut-hesap:not(.girildi){padding:0 9px 0 7px;font-size:14.5px}}" +
    "@media not all and " + GENIS + "{html.umut-ana #umut-modul-nav{display:flex!important;position:relative;justify-content:flex-end;background:none;border:none;box-shadow:none;padding:10px 12px 0}" +
    "html.umut-ana #umut-modul-nav>*:not(#umut-hesap):not(.umut-logo):not(#tai-tema){display:none!important}" +
    "html.umut-ana #umut-hesap{width:auto;height:44px;margin:0;padding:0 14px 0 10px;gap:7px;background:" + M + ";border-color:" + M + ";color:#fff;font-weight:800;font-size:15px;box-shadow:0 4px 14px rgba(13,71,161,.25)}" +
    "html.umut-ana #umut-hesap .u-kisa{display:none}html.umut-ana #umut-hesap .u-yazi{display:inline}html.umut-ana #umut-hesap .u-simge{display:block}" +
    "html.umut-ana #umut-hesap.girildi{padding:0 14px 0 4px;background:#fff;color:" + K + ";border-color:" + T + "}html.umut-ana #umut-hesap.girildi .u-yazi{display:inline}html.umut-ana #umut-hesap .u-harf{width:34px;height:34px}}" +
    "@media print{#umut-modul-nav{display:none!important}html{padding-left:0!important}}" +
    // sayfa içi bağlantılar menünün altında kalmasın
    "html{scroll-padding-top:calc(var(--umut-nav-h,0px) + var(--tai-bas-h,0px))}";
  // sayfaların kendi yapışkan öğeleri menünün altına yapışsın
  // (telefonda menü sabit olmadığı için yalnız geniş ekranda)
  // (eski robot sayfasının yapışkan şeridi için kural vardı; robot kalktı, 2026-12-05)
  css += "#umut-modul-nav .umut-acilir a{color:var(--yazi,#0B1F44)}@media(min-width:1100px){#umut-modul-nav .umut-acilir a{color:var(--yazi2,#43516B)}#umut-modul-nav .umut-acilir a:hover{color:var(--yazi,#0B1F44)}#umut-modul-nav .umut-acilir a:first-child{color:var(--yazi,#0B1F44)}}#umut-modul-nav{background:var(--yuzey,#fff);border-bottom:1px solid var(--cizgi,#DCE3EE);box-shadow:none}#umut-modul-nav a,.umut-grup>button,#umut-hesap{font-family:'Onest',system-ui,-apple-system,'Segoe UI',Arial,sans-serif!important;font-weight:500!important;color:var(--yazi,#0B1F44)}#umut-modul-nav a:hover,.umut-grup>button:hover{color:var(--vurgu-yazi,#B84D00)}#umut-modul-nav a[aria-current],.umut-grup.aktif>button,.umut-grup.g-yks.aktif>button{background:var(--dugme,#0B1F44)!important;color:var(--dugme-yazi,#fff)!important}.umut-grup>button::after{color:var(--yazi3,#5E6B82)}.umut-grup.aktif>button::after{color:inherit}.g-lgs>button,.g-yks>button{background:transparent}.umut-acilir,.g-lgs .umut-acilir,.g-yks .umut-acilir{background:var(--yuzey,#fff);border:1px solid var(--cizgi,#DCE3EE);box-shadow:0 18px 40px -12px rgba(0,0,0,.25)}#umut-modul-nav .umut-acilir a:hover{background:var(--yuzey2,#E9EEF6);color:var(--yazi,#0B1F44)}#umut-hesap{background:var(--dugme,#0B1F44);color:var(--dugme-yazi,#fff);border:none;font-weight:600!important;padding:8px 16px}#umut-hesap:hover{background:var(--dugme,#0B1F44);color:var(--dugme-yazi,#fff);opacity:.88}#umut-hesap .u-harf{background:var(--vurgu,#FF7A00)}#tai-tema{flex:none;width:40px;height:40px;border-radius:50%;border:1px solid var(--cizgi2,#B9C4D6);background:transparent;color:var(--yazi,#0B1F44);display:inline-grid;place-items:center;cursor:pointer;padding:0;margin-left:6px}#tai-tema:hover{background:var(--yuzey2,#E9EEF6)}#tai-tema svg{width:19px;height:19px}#tai-tema .t-gunes{display:none}html[data-tema=koyu] #tai-tema .t-gunes{display:block}html[data-tema=koyu] #tai-tema .t-ay{display:none}#umut-modul-nav a:focus-visible,#umut-hesap:focus-visible,#tai-tema:focus-visible{outline:2.5px solid var(--vurgu,#FF7A00);outline-offset:2px}@media(max-width:700px){#tai-tema{order:1;width:42px;height:42px;margin-left:auto}#umut-hesap{margin-left:6px}}@media(min-width:1100px){#umut-modul-nav{background:var(--zemin,#F2F5FA);border-bottom:none;border-right:1px solid var(--cizgi,#DCE3EE);padding:26px 18px 32px}#umut-modul-nav .umut-logo{margin:0 0 22px}#umut-modul-nav .umut-logo img{width:132px}#tai-tema{position:absolute;top:24px;right:16px;margin:0}#umut-hesap{border-radius:999px;justify-content:center;padding:11px 16px;font-size:16px;background:var(--dugme,#0B1F44);color:var(--dugme-yazi,#fff)}#umut-hesap:hover{background:var(--dugme,#0B1F44)}#umut-hesap .u-simge{background:none;padding:0;width:20px;height:20px;color:inherit}#umut-hesap.girildi{background:var(--yuzey2,#E9EEF6);color:var(--yazi,#0B1F44)}#umut-modul-nav a{font-size:16px;color:var(--yazi2,#43516B)}#umut-modul-nav a:hover{background:var(--yuzey2,#E9EEF6);color:var(--yazi,#0B1F44)}#umut-modul-nav>a[aria-current],#umut-modul-nav>a[aria-current]:hover,#umut-modul-nav .umut-acilir a[aria-current],#umut-modul-nav .umut-acilir a[aria-current]:hover,#umut-modul-nav .umut-tekli a[aria-current],#umut-modul-nav>a[aria-current]:not([href='/']){background:var(--yuzey2,#E9EEF6)!important;color:var(--yazi,#0B1F44)!important;font-weight:600!important;box-shadow:inset 3px 0 0 var(--vurgu,#FF7A00)!important}.umut-grup{margin-top:26px}.umut-gbas{align-items:baseline;gap:10px;padding:0 12px 6px}.umut-gbas .u-dil{background:none!important;padding:0!important;border-radius:0;color:var(--yazi,#0B1F44)!important;font:800 26px/1 'Bricolage Grotesque','Onest',system-ui,sans-serif!important;letter-spacing:-.03em!important}.umut-gbas .u-dil::after{display:none}.umut-gbas .u-kim{padding:0!important;color:var(--yazi3,#5E6B82)!important;font:500 15px/1.2 'Onest',system-ui,-apple-system,'Segoe UI',Arial,sans-serif!important}.umut-acilir,.g-lgs .umut-acilir,.g-yks .umut-acilir{background:none!important;border:none!important;box-shadow:none!important;padding:0!important;border-radius:0!important}#umut-modul-nav .umut-acilir a{padding:8px 12px;font-weight:500!important}#umut-modul-nav .umut-acilir a:first-child{background:var(--yuzey,#fff);box-shadow:0 0 0 1px var(--cizgi,#DCE3EE);color:var(--yazi,#0B1F44);font-weight:600!important;font-size:16px;padding:11px 12px;margin:0 0 6px}#umut-modul-nav .umut-acilir a:first-child::before{content:'';display:inline-block;width:7px;height:7px;border-radius:50%;background:var(--vurgu,#FF7A00);margin:0 9px 2px 0;vertical-align:middle}#umut-modul-nav .umut-acilir a:first-child:hover{box-shadow:0 0 0 1px var(--cizgi2,#B9C4D6)}.umut-tekli{margin-top:26px}.umut-tekli .umut-gbas{padding:0 12px 6px}.umut-tekli .u-dil{font-size:20px!important}.umut-baslik{margin:26px 0 6px;color:var(--yazi,#0B1F44);font:700 20px/1.2 'Bricolage Grotesque','Onest',system-ui,sans-serif;letter-spacing:-.02em}}@media not all and (min-width:1100px){html.umut-ana #umut-modul-nav{padding:14px 16px 0;align-items:center}html.umut-ana #umut-modul-nav .umut-logo{margin-right:auto}html.umut-ana #umut-modul-nav .umut-logo img{height:32px}html.umut-ana #umut-hesap{background:var(--dugme,#0B1F44);color:var(--dugme-yazi,#fff);border:none;box-shadow:none;font-weight:600!important;height:42px}html.umut-ana #tai-tema{order:0;margin-left:0}}";
  css += "@media(max-width:700px){.g-lgs .umut-acilir{left:0;right:auto}}@media(min-width:701px) and (max-width:919px){#umut-hesap{padding:0}}"; // 2026-12-11: telefonda LGS listesi ekran dışına taşmasın; dar tablette simge ezilmesin
  if (yol === "/lgs-puan.html") css += "@media(min-width:701px){.sonuc{top:calc(var(--umut-nav-h,0px) + var(--tai-bas-h,0px) + 12px)!important}}";
  css += "@media(max-width:700px){html{scroll-padding-top:0}}";
  // 2026-12-11 (kullanıcı): solda her grup (LGS, YKS, OYSS, Herkes için, Kaynaklar) kendi kutusunda; başlık ve bağlantıları bir arada görünsün
  css += "@media " + GENIS + "{" +
    "#umut-modul-nav .umut-grup{margin-top:10px!important;padding:6px 6px 6px;background:var(--uk-z,#E9EEF6);border:1px solid var(--cizgi,#DCE3EE);border-radius:14px}" +
    "#umut-modul-nav .umut-grup .umut-acilir{background:transparent;padding:4px 0 0;border-radius:0}" +
    "#umut-modul-nav .umut-grup .umut-gbas .u-dil{background:none;padding:4px 8px 2px}#umut-modul-nav .umut-grup .umut-gbas .u-dil::after{display:none}" +
    "#umut-modul-nav .umut-tekli .umut-gbas{padding:4px 8px 2px}" +
    "#umut-modul-nav .umut-baslik{margin:10px 0 0!important;padding:10px 14px 4px;background:var(--uk-z,#E9EEF6);border:1px solid var(--cizgi,#DCE3EE);border-bottom:none;border-radius:14px 14px 0 0}" +
    "#umut-modul-nav>a.u-herk{margin:0!important;border-radius:0;background:var(--uk-z,#E9EEF6);border:1px solid var(--cizgi,#DCE3EE);border-top:none;border-bottom:none}" +
    "#umut-modul-nav>a.u-herk.u-son{border-bottom:1px solid var(--cizgi,#DCE3EE);border-radius:0 0 14px 14px;padding-bottom:10px}" +
    "html[data-tema=koyu]{--uk-z:#11223F}}";
  css += "@media " + GENIS + " and (max-height:1090px){#umut-modul-nav .umut-grup{margin-top:8px!important;padding:4px 6px}#umut-modul-nav .umut-baslik{margin-top:8px!important;padding:8px 14px 2px}#umut-modul-nav .umut-grup .umut-acilir a,#umut-modul-nav>a.u-herk,#umut-modul-nav .umut-tekli a.umut-tek{padding-top:5px!important;padding-bottom:5px!important}#umut-modul-nav .umut-grup .umut-acilir a:first-child{padding:8px 12px!important;margin-bottom:2px}#umut-modul-nav .umut-grup .umut-gbas .u-dil{font-size:24px}}";
  css += "@media " + GENIS + " and (max-height:930px){#umut-modul-nav .umut-grup{margin-top:6px!important;padding:3px 6px}#umut-modul-nav .umut-baslik{margin-top:6px!important;padding:6px 12px 1px}#umut-modul-nav .umut-grup .umut-acilir a,#umut-modul-nav>a.u-herk,#umut-modul-nav .umut-tekli a.umut-tek{padding-top:3px!important;padding-bottom:3px!important}#umut-modul-nav .umut-grup .umut-acilir a:first-child{padding:6px 10px!important;margin-bottom:2px}#umut-modul-nav .umut-grup .umut-gbas .u-dil{font-size:21px}}";
  css += "@media " + GENIS + " and (max-height:822px){#umut-modul-nav .umut-gbas .u-kim{white-space:nowrap}#umut-modul-nav .umut-grup a,#umut-modul-nav>a.u-herk{padding-left:8px!important;padding-right:6px!important}}";
  css += "@media " + GENIS + " and (max-height:822px){#umut-modul-nav .umut-grup{margin-top:4px!important;padding:2px 5px}#umut-modul-nav .umut-baslik{margin-top:4px!important;padding:4px 12px 0}#umut-modul-nav .umut-grup .umut-acilir a,#umut-modul-nav>a.u-herk,#umut-modul-nav .umut-tekli a.umut-tek{padding-top:1px!important;padding-bottom:1px!important}#umut-modul-nav .umut-grup .umut-acilir a:first-child{padding:4px 10px!important;margin-bottom:2px}#umut-modul-nav .umut-grup .umut-gbas .u-dil{font-size:18px}}";
  css += "@media " + GENIS + " and (max-height:718px){#umut-modul-nav .umut-grup{margin-top:3px!important;padding:1px 4px}#umut-modul-nav .umut-baslik{margin-top:3px!important;font-size:17px!important;padding:3px 10px 0}#umut-modul-nav .umut-grup a,#umut-modul-nav>a.u-herk{line-height:1.2!important}#umut-modul-nav .umut-grup .umut-acilir a:first-child{padding:3px 8px!important}#umut-modul-nav .umut-grup .umut-gbas .u-dil{font-size:17px;padding-top:2px}}";
  css += "@media " + GENIS + " and (max-height:656px){#umut-modul-nav .umut-grup a,#umut-modul-nav>a.u-herk{line-height:1.08!important}#umut-modul-nav .umut-grup,#umut-modul-nav .umut-baslik{margin-top:2px!important}}"; // 2026-12-12: LGS'ye beşinci satır eklendi
  css += "@media " + GENIS + " and (max-height:584px){#umut-modul-nav{padding-top:4px!important;padding-bottom:4px!important}#umut-modul-nav .umut-logo{margin-bottom:6px!important}#umut-modul-nav .umut-grup,#umut-modul-nav .umut-baslik{margin-top:1px!important}}"; // 2026-12-12: YKS'ye beşinci satır eklendi
  // 2026-12-11 (kullanıcı videosu): PC'de alçak pencerede sol menü sığmıyor, kendi içinde kayıyordu. Aralıklar sıkışır; menü kaydırılınca sayfa birlikte kaymaz.
  css += "@media " + GENIS + "{#umut-modul-nav{overscroll-behavior:contain}}" +
    "@media " + GENIS + " and (max-height:1090px){#umut-modul-nav{padding-top:16px;padding-bottom:16px}#umut-modul-nav .umut-logo{margin-bottom:10px}.umut-grup,.umut-baslik{margin-top:12px!important}" +
    "#umut-modul-nav a,#umut-modul-nav .umut-acilir a{padding-top:6px;padding-bottom:6px}#umut-modul-nav .umut-acilir a:first-child{padding-top:9px;padding-bottom:9px}}" +
    // 1080p ekranda %125 ölçek, 768p ve 720p ekranlar: kullanılabilir yükseklik 590–860 px (2026-12-11, kullanıcı)
    "@media " + GENIS + " and (max-height:930px){#umut-modul-nav{padding-top:12px;padding-bottom:12px}#umut-modul-nav .umut-logo img{width:124px}#umut-modul-nav .umut-logo{margin-bottom:6px}.umut-grup,.umut-baslik{margin-top:8px!important}" +
    "#umut-modul-nav a,#umut-modul-nav .umut-acilir a{padding-top:3px;padding-bottom:3px;line-height:1.3}#umut-modul-nav .umut-acilir a:first-child{padding-top:6px;padding-bottom:6px;margin-bottom:2px}.umut-gbas .u-dil{font-size:22px;padding:6px 12px 3px}.umut-acilir{padding:5px 8px}}" +
    "@media " + GENIS + " and (max-height:718px){.umut-gbas .u-dil{font-size:19px;padding:4px 10px 2px}.umut-gbas .u-kim{font-size:15px;padding-bottom:4px}#umut-modul-nav a,#umut-modul-nav .umut-acilir a{padding-top:2px;padding-bottom:2px}#umut-modul-nav .umut-acilir a:first-child{padding-top:4px;padding-bottom:4px}.umut-grup,.umut-baslik{margin-top:6px!important}}" +
    "@media " + GENIS + " and (max-height:686px){#umut-modul-nav{padding-top:8px;padding-bottom:8px}#umut-modul-nav .umut-logo img{width:104px}#umut-modul-nav .umut-logo{margin-bottom:10px}#umut-modul-nav a,#umut-modul-nav .umut-acilir a{padding-top:1px;padding-bottom:1px;line-height:1.25}#umut-modul-nav .umut-acilir a:first-child{padding-top:3px;padding-bottom:3px}.umut-grup,.umut-baslik{margin-top:4px!important}.umut-acilir{padding:3px 8px}}" +
    "@media " + GENIS + " and (max-height:614px){#umut-modul-nav>a[href='/']:not(.umut-logo){display:none}#umut-modul-nav .umut-logo img{width:92px}.umut-gbas .u-dil{font-size:17px}#umut-hesap{padding-top:5px!important;padding-bottom:5px!important}#tai-tema{width:32px!important;height:32px!important}}" +
    // tema düğmesi logonun hizasında kalsın (sıkışan kademelerde üst boşluk azalıyor)
    "@media " + GENIS + " and (max-height:1090px){#tai-tema{top:16px}}@media " + GENIS + " and (max-height:930px){#tai-tema{top:8px}}@media " + GENIS + " and (max-height:686px){#tai-tema{top:5px;width:34px;height:34px}}";
  // 2026-12-12 ajanda kulakçığı (kullanıcı, görselle onayladı): PC'de açık sayfanın etiketi kutusundan sola taşar, önde durur, sayfanın zeminiyle
  // çizgisiz birleşir. Menü zemini sayfadan koyu. Biçim <i class="u-kulak">; yeri ve sayfa rengi (--uk-sayfa) kulakKur'da ölçülür. Taslak: belgeler/tasarim/kulakcik_taslak.jpg
  css += "@media " + GENIS + "{html{--uk-menu:#D9E1ED;--uk-z:#E6ECF5;--uk-kenar:#B3C0D4;--uk-kutu:#CBD6E6;--uk-sayfa:#F2F5FA;--uk-yazi:#0B1F44;--uk-golge:rgba(11,31,68,.28)}" +
    "html[data-tema=koyu]{--zemin:#0F2140!important;--bg:#0F2140!important;--uk-menu:#040A15;--uk-z:#0B1730;--uk-kenar:#3D5F99;--uk-kutu:#1C3158;--uk-golge:rgba(0,0,0,.75)}" +
    "#umut-modul-nav{border-right:0!important;background:linear-gradient(var(--uk-kenar),var(--uk-kenar)) right top/1px 100% no-repeat,var(--uk-menu)!important;overflow-x:hidden}" +
    "#umut-modul-nav .umut-grup{border-color:var(--uk-kutu)!important}" +
    "#umut-modul-nav a[aria-current]:not(.umut-logo),#umut-modul-nav a[aria-current]:not(.umut-logo):hover{position:relative;z-index:5;background:none!important;box-shadow:none!important;border-color:transparent!important;color:var(--uk-yazi)!important;font-weight:700!important}" +
    ".u-kulak{position:absolute;z-index:-1;top:-4px;bottom:-4px;left:var(--kl,-8px);right:var(--kr,-8px);box-sizing:border-box;background:var(--uk-sayfa);border:1px solid var(--uk-kenar);border-right:0;border-radius:14px 0 0 14px;" +
    "box-shadow:-4px 6px 13px var(--uk-golge),inset 4px 0 0 var(--vurgu,#FF7A00);clip-path:inset(-24px 0 -24px -24px);pointer-events:none}" +
    ".u-kulak::before,.u-kulak::after{content:'';position:absolute;right:0;width:12px;height:12px}" +
    ".u-kulak::before{top:-12px;background:radial-gradient(circle at 0 0,transparent 10.5px,var(--uk-kenar) 11px,var(--uk-kenar) 11.5px,var(--uk-sayfa) 12px)}" +
    ".u-kulak::after{bottom:-12px;background:radial-gradient(circle at 0 100%,transparent 10.5px,var(--uk-kenar) 11px,var(--uk-kenar) 11.5px,var(--uk-sayfa) 12px)}" +
    "#umut-modul-nav a[aria-current]:not(.umut-logo){margin-top:5px!important;margin-bottom:7px!important}" + "}" +
    "@media " + GENIS + " and (max-height:822px){.u-kulak{top:-2px;bottom:-2px}#umut-modul-nav a[aria-current]:not(.umut-logo){margin-top:3px!important;margin-bottom:4px!important}}" +
    "@media not all and " + GENIS + "{.u-kulak{display:none}}";
  // 2026-12-12 (kullanıcı): telefonda logo, LGS, YKS, ay/güneş ve "Giriş" tek satıra sığar (önceden 411 px altında "Giriş" alt satıra düşüyordu). 345 px altında "Giriş" yalnız simge
  css += "@media(max-width:411px){html:not(.umut-ana) #umut-modul-nav .umut-logo{padding-right:0!important;margin-right:0!important}html:not(.umut-ana) #umut-modul-nav .umut-logo img{height:26px}" +
    "html:not(.umut-ana) .umut-grup>button{padding-left:10px;padding-right:8px}html:not(.umut-ana) #tai-tema{width:38px;height:42px;border:none;margin-left:auto}" +
    "html:not(.umut-ana) #umut-hesap{order:1;margin-left:0}html:not([data-tema-destek]):not(.umut-ana) #umut-hesap{margin-left:auto}html:not(.umut-ana) .g-yks .umut-acilir{left:-100px;right:auto;transform:none}html:not(.umut-ana) #umut-hesap:not(.girildi){height:42px;padding:0 9px 0 7px;gap:4px;font-size:15px}}" +
    "@media(max-width:345px){html:not(.umut-ana) .g-lgs .umut-acilir{left:-30px}html:not(.umut-ana) #umut-modul-nav .umut-logo img{height:23px}html:not(.umut-ana) #umut-hesap:not(.girildi){width:38px;padding:0;justify-content:center}html:not(.umut-ana) #umut-hesap:not(.girildi) .u-kisa{display:none}}";
  css += ".snf,.snf-p{display:none}.snf-d{font:600 16px/1.1 'Onest',system-ui,Arial,sans-serif;color:var(--yazi,#0B1F44);background:none;border:1px solid var(--cizgi2,#B9C4D6);border-radius:9px;cursor:pointer}" +
    ".snf-d:hover{border-color:var(--vurgu,#FF7A00)}.snf-d:focus-visible,.snf-p a:focus-visible{outline:2.5px solid var(--vurgu,#FF7A00);outline-offset:2px}" +
    "#umut-modul-nav .snf-d[aria-expanded=true],#umut-modul-nav .snf-d[aria-current]{background:var(--vurgu,#FF7A00);border-color:var(--vurgu,#FF7A00);color:#0B1F44}" +
    ".snf-ad{display:block;padding:2px 12px 6px;font:700 20px/1.2 'Bricolage Grotesque','Onest',system-ui,sans-serif;letter-spacing:-.02em;color:var(--yazi,#0B1F44)}" +
    // PC: satır ve sağda açılan pencere
    "@media " + GENIS + "{#umut-modul-nav .g-snf{display:none}.snf{position:relative;display:flex;align-items:center;gap:5px;margin:5px 2px 2px;padding:7px 4px 4px 8px;border-top:1px solid var(--uk-kutu)}" +
    ".snf-b{flex:1;font:700 17px/1 'Bricolage Grotesque','Onest',system-ui,sans-serif;color:var(--yazi,#0B1F44)}.snf-d{min-width:34px;padding:6px 7px}" +
    ".snf.secili{z-index:5;border-top-color:transparent;margin-top:9px;margin-bottom:5px;padding-top:4px}.snf.secili .snf-b,.snf.secili .snf-d:not([aria-current]):not([aria-expanded=true]){color:var(--uk-yazi)}" +
    ".snf.secili .snf-d:not([aria-current]):not([aria-expanded=true]){border-color:var(--uk-kenar)}" +
    ".snf-p{display:block;position:fixed;left:" + (YAN + 8) + "px;z-index:1002;width:270px;padding:16px 10px 12px;background:var(--yuzey,#fff);border:1px solid var(--cizgi2,#B9C4D6);border-radius:16px;box-shadow:0 18px 40px -12px rgba(0,0,0,.45)}" +
    "#umut-modul-nav .snf-p a{padding:10px 12px!important;color:var(--yazi,#0B1F44);line-height:1.3!important}#umut-modul-nav .snf-p a:hover{background:var(--yuzey2,#E9EEF6)}}" +
    "@media " + GENIS + " and (max-height:930px){.snf{margin-top:3px;padding-top:4px;padding-bottom:2px}.snf-d{padding:4px 6px}}" +
    "@media " + GENIS + " and (max-height:718px){.snf{margin-top:1px;padding-top:3px;padding-bottom:1px}.snf-d{padding:2px 6px}.snf.secili{margin-top:5px;margin-bottom:3px;padding-top:2px}}" +
    // telefon ve tablet
    "@media not all and " + GENIS + "{.snf-s{display:flex;gap:8px;padding:6px 6px 10px}.snf-s .snf-d{flex:1;min-height:44px}.g-snf .umut-acilir{min-width:260px}.g-snf .snf-ad{padding:4px 14px 6px}}" +
    // tablet: "Ana Sayfa" gizli (logo götürür), hesap yalnız simge; 860 px ve üstü tek satır, altında iki düzenli satır (üstte sınavlar ve sınıflar, altta herkes için olanlar)
    "@media(min-width:701px) and (max-width:1099px){#umut-modul-nav>a[href='/']:not(.umut-logo){display:none}#umut-hesap{width:40px;height:40px;padding:0!important;justify-content:center;margin-left:0}#umut-hesap .u-yazi{display:none}#umut-hesap .u-simge{display:block}#tai-tema{margin-left:0}}" +
    "@media(min-width:860px) and (max-width:959px){#umut-modul-nav{gap:4px}#umut-modul-nav>a.u-herk,.umut-grup>button{padding-left:7px!important;padding-right:7px!important}}" +
    "@media(min-width:701px) and (max-width:859px){#umut-modul-nav{padding:8px 12px}.umut-kir{order:2;display:block;flex-basis:100%;height:0}#umut-modul-nav>a.u-herk{order:3;flex:1 1 auto;text-align:center}#umut-modul-nav .umut-grup>button{padding-left:14px;padding-right:12px}}" +
    "@media(max-width:700px){#umut-modul-nav .g-snf{order:3;flex:1 1 40%}.g-snf>button{width:100%}.g-snf .umut-acilir{left:0;right:auto}.g-snf[data-ad=Lise] .umut-acilir{left:auto;right:0}#umut-modul-nav>a.u-herk{order:4;flex:1 1 auto!important}}";
  css += "@media " + GENIS + " and (max-height:562px){#umut-modul-nav .umut-grup a,#umut-modul-nav>a.u-herk{line-height:1.02!important}#umut-modul-nav{padding-top:2px!important;padding-bottom:2px!important}#umut-modul-nav .umut-logo{margin-bottom:3px!important}}"; // 2026-12-23: Sınav Sayacı satırı eklendi
  css += "@media not all and " + GENIS + "{#umut-modul-nav>a.u-syc{display:none!important}}";
  var stil = document.createElement("style");
  stil.id = "umut-modul-nav-stil";
  stil.textContent = css;
  (document.head || html).appendChild(stil);

  // TaiFA ortak görünüm (2026-12-08): yazı tipi ve sayfa başı. Sayfa yalnız şunu yazar:
  //   <header class="tai-bas"><img src="/gorsel/tai-….png" alt=""><div><h1>Başlık <span>turuncu</span></h1><p>açıklama</p></div></header>
  // Renkler sayfanın kendi değişkenleri varsa onlara uyar (--surface, --text, --border), yoksa TaiFA renkleri.
  if (!document.querySelector("link[href*='Plus+Jakarta+Sans']")) {
    var yt = document.createElement("link"); yt.rel = "stylesheet";
    yt.href = "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,500;0,600;0,700;0,800;1,700&family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&family=Onest:wght@400;500;600&display=swap";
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
    "@media print{.tai-bas>img{display:none}}" +
    // 2026-12-11 (kullanıcı): PC'de sayfa başı ekranın üstünde donuk kalır (hangi sayfada olduğun hep görünür); kaydırınca incelir (açıklama gizlenir)
    "@media " + GENIS + "{.tai-bas{position:sticky;top:0;z-index:800;transition:padding .28s ease,border-radius .28s ease}.tai-bas>img{transition:width .28s ease,height .28s ease}.tai-bas h1{transition:font-size .28s ease}.tai-bas p{transition:opacity .2s ease}.tai-bas.dar{padding:6px 16px;border-radius:0 0 14px 14px;border-top-width:3px}" +
    ".tai-bas.dar>img{width:40px!important;height:40px!important}html body .tai-bas.dar h1{font-size:24px!important}.tai-bas.dar p{display:none}" +
    // yeni tasarımdaki sayfalarda başlığın zemini yok: donunca altındaki yazı görünmesin diye sayfa zemini verilir
    "html body .tai-bas.seffaf{background:var(--zemin,var(--bg,#fff))!important}html body .tai-bas.seffaf.dar{padding:8px 0!important;border-bottom:1px solid var(--cizgi,var(--border,#DCE3EE))!important;border-radius:0!important}}" +
    "@media print{.tai-bas{position:static!important}}";
  // donuk sayfa başı: 120 px'ten sonra incelir, 40 px'in üstüne dönünce eski hâline gelir (arada boşluk var ki titremesin)
  var taiBasKur = function () {
    var gm = window.matchMedia(GENIS);
    var ayar = function () {
      var tb = document.querySelector(".tai-bas"); if (!tb) return; // bazı sayfalar başlığı sonradan kurar: her seferinde aranır
      if (!tb.dataset.sf) { tb.dataset.sf = "1"; var bg = getComputedStyle(tb).backgroundColor; if (bg === "transparent" || bg === "rgba(0, 0, 0, 0)") tb.classList.add("seffaf"); }
      if (!gm.matches) { tb.classList.remove("dar"); html.style.setProperty("--tai-bas-h", "0px"); return; }
      var y = window.scrollY; if (y > 120) tb.classList.add("dar"); else if (y < 40) tb.classList.remove("dar");
      html.style.setProperty("--tai-bas-h", (tb.classList.contains("dar") ? tb.offsetHeight : 0) + "px");
    };
    ayar(); window.addEventListener("scroll", ayar, { passive: true }); window.addEventListener("resize", ayar);
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", taiBasKur); else taiBasKur();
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
  var li = document.createElement("img"); li.src = DESTEK && tema === "koyu" ? "/gorsel/logo-koyu.png" : "/gorsel/logo.png"; li.alt = "TaiFA"; li.width = 103; li.height = 34; logo.appendChild(li); nav.appendChild(logo);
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
  // açık sayfanın etiketi: Ücretsiz MEB Kaynakları ve OYSS'de adresteki sınıf belirler (#8 → LGS, #12 → YKS, 5–7 → Ortaokul, 9–11 → Lise satırı)
  var diyezSec = function () {
    var dz = yol === "/ucretsiz-kaynaklar.html" || yol === "/oyss.html" || yol === "/yillik-plan.html";
    var n = dz ? parseInt(location.hash.slice(1), 10) : yol === "/karnemi-analiz-et.html" ? parseInt((location.search.match(/[?&]sinif=(\d+)/) || [])[1], 10) : 0;
    var satir = null;
    SNF.forEach(function (x) { var bu = x[0] === n, r = x[1].closest(".snf"), g = x[1].closest(".g-snf");
      if (bu) { x[1].setAttribute("aria-current", "true"); if (r) satir = r; } else x[1].removeAttribute("aria-current");
      if (bu && g && x[1].getAttribute("aria-expanded") !== "true") x[1].click(); });
    [].forEach.call(nav.querySelectorAll(".snf"), function (r) { r.classList.toggle("secili", r === satir); });
    [].forEach.call(nav.querySelectorAll(".g-snf"), function (g) { g.classList.toggle("aktif", !!g.querySelector("[aria-current]")); });
    if (satir) aktifA = nav.querySelector(".g-snf.aktif>button");
    if (!dz) return;
    [].forEach.call(nav.querySelectorAll("a[aria-current]"), function (a) { a.removeAttribute("aria-current"); var g = a.closest(".umut-grup"); if (g) g.classList.remove("aktif"); });
    if (satir) return;
    var ayni = [].filter.call(nav.querySelectorAll("a"), function (a) { return a.pathname === yol && !a.closest(".snf-p,.g-snf"); }), sec = null;
    ayni.forEach(function (a) { if (a.hash ? a.hash === "#" + n : yol === "/oyss.html") sec = a; });
    if (!sec) return;
    sec.setAttribute("aria-current", "page");
    var gr = sec.closest(".umut-grup"); if (gr) gr.classList.add("aktif");
    aktifA = gr ? gr.querySelector("button") : sec;
  };
  var bas = function (sinif, ad) { var s = document.createElement("span"); s.className = sinif; s.textContent = ad; return s; };
  // grup başlığı (yalnız solda görünür): dil = sınav adı, yanında kimin için olduğu
  var gbasKur = function (m) { var s = document.createElement("span"); s.className = "umut-gbas"; s.setAttribute("aria-hidden", "true");
    s.appendChild(bas("u-dil", m.ad)); if (m.kim) s.appendChild(bas("u-kim", m.kim)); return s; };
  var sonraki = [], herk = false, sonH = null, acikP = null, SNF = [];
  // sınıfın üç bağlantısı
  var sinifBag = function (kutu, n) { kutu.textContent = ""; var b = bas("snf-ad", n + ". sınıf"); kutu.appendChild(b);
    SINIF_BAG.forEach(function (x) { var a = document.createElement("a"); a.href = x[0] + n; a.textContent = x[1]; kutu.appendChild(a); }); };
  var pKapat = function (odak) { if (!acikP) return; var b = acikP.b; acikP.p.remove(); acikP = null; b.setAttribute("aria-expanded", "false"); if (odak) b.focus(); };
  var dugme = function (n, bas1) { var b = document.createElement("button"); b.type = "button"; b.className = "snf-d"; b.textContent = n + "."; b.setAttribute("aria-label", n + ". sınıf"); b.setAttribute("aria-expanded", "false");
    b.addEventListener("click", function (e) { e.stopPropagation(); bas1(b); }); SNF.push([n, b]); return b; };
  // PC: kutunun altındaki satır
  var sinifSatir = function (g, sf) { var r = document.createElement("div"); r.className = "snf"; r.setAttribute("role", "group"); r.setAttribute("aria-label", sf[0]); r.appendChild(bas("snf-b", sf[0]));
    sf[1].forEach(function (n) { r.appendChild(dugme(n, function (b) {
      var ayni = acikP && acikP.b === b; pKapat(); if (ayni) return;
      var p = document.createElement("div"); p.className = "snf-p"; sinifBag(p, n); b.after(p); b.setAttribute("aria-expanded", "true"); acikP = { b: b, p: p };
      var y = b.getBoundingClientRect(); p.style.top = Math.max(10, Math.min(y.top + y.height / 2 - p.offsetHeight / 2, window.innerHeight - p.offsetHeight - 10)) + "px";
    })); });
    g.appendChild(r); };
  // telefon ve tablet: kendi düğmesi
  var sinifGrup = function (sf) { var g = document.createElement("div"); g.className = "umut-grup g-snf"; g.dataset.ad = sf[0];
    var d = document.createElement("button"); d.type = "button"; d.textContent = sf[0]; d.setAttribute("aria-expanded", "false");
    var l = document.createElement("div"); l.className = "umut-acilir"; var sira = document.createElement("div"); sira.className = "snf-s"; var ic = document.createElement("div"); ic.className = "snf-ic"; ic.appendChild(bas("snf-ad", "Kaçıncı sınıftasın?"));
    sf[1].forEach(function (n) { sira.appendChild(dugme(n, function (b) { [].forEach.call(sira.children, function (x) { x.setAttribute("aria-expanded", x === b ? "true" : "false"); }); sinifBag(ic, n); })); });
    l.appendChild(sira); l.appendChild(ic); l.addEventListener("click", function (e) { if (!e.target.closest("a")) e.stopPropagation(); });
    grupAc(g, d); g.appendChild(d); g.appendChild(l); gruplar.push(g); return g; };
  var grupAc = function (g, d) { d.addEventListener("click", function (e) {
    e.stopPropagation(); var ac = !g.classList.contains("acik");
    gruplar.forEach(function (x) { x.classList.remove("acik"); x.querySelector("button").setAttribute("aria-expanded", "false"); });
    if (ac) { g.classList.add("acik"); d.setAttribute("aria-expanded", "true"); } }); };
  MODULLER.forEach(function (m) {
    if (m.baslik) { herk = true; var h = bas("umut-baslik", m.baslik); h.setAttribute("aria-hidden", "true"); nav.appendChild(h); return; }
    if (!m.alt) { var b = bag(m); if (b.bu) aktifA = b.a; if (herk) { b.a.classList.add("u-herk"); sonH = b.a; } if (m[0] === "/#sayac") b.a.classList.add("u-syc");
      if (m[2]) { b.a.classList.add("umut-tek"); b.a.textContent = ""; b.a.appendChild(bas("u-ust", m[2])); b.a.appendChild(bas("u-yan", m[1])); b.a.setAttribute("aria-label", m[1]); }
      nav.appendChild(b.a); return; }
    var g = document.createElement("div"); g.className = "umut-grup g-" + m.ad.toLowerCase();  // g-lgs / g-yks: pastel renk
    g.appendChild(gbasKur(m));
    var d = document.createElement("button"); d.type = "button"; d.textContent = m.ad; d.setAttribute("aria-expanded", "false");
    var l = document.createElement("div"); l.className = "umut-acilir";
    m.alt.forEach(function (s) { var b = bag(s); if (b.bu) { g.classList.add("aktif"); if (!aktifA) aktifA = d; } l.appendChild(b.a); });
    grupAc(g, d);
    g.appendChild(d); g.appendChild(l); gruplar.push(g); nav.appendChild(g);
    if (m.sinif) { sinifSatir(g, m.sinif); sonraki.push(m.sinif); }
    if (sonraki.length === 2) { sonraki.forEach(function (sf) { nav.appendChild(sinifGrup(sf)); }); sonraki = []; } // ikisi yan yana: LGS, YKS, Ortaokul, Lise
  });
  if (sonH) sonH.classList.add("u-son");
  var kir = document.createElement("span"); kir.className = "umut-kir"; kir.setAttribute("aria-hidden", "true"); nav.appendChild(kir); // telefonda satır başı
  // hesap düğmesi: içini hesap.js günceller (giriş yapılınca baş harf); hesap.js her sayfaya buradan eklenir
  var hd = document.createElement("button"); hd.type = "button"; hd.id = "umut-hesap"; hd.setAttribute("aria-label", "Üye ol / Giriş yap");
  hd.innerHTML = '<svg class="u-simge" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/></svg><span class="u-yazi">Üye ol / Giriş yap</span><span class="u-kisa" aria-hidden="true">Giriş</span>';
  hd.addEventListener("click", function (e) { e.stopPropagation(); if (window.Hesap) window.Hesap.ac(); });
  if (DESTEK) {
    var td = document.createElement("button"); td.type = "button"; td.id = "tai-tema";
    var etiket = function () { td.setAttribute("aria-label", html.getAttribute("data-tema") === "koyu" ? "Açık temaya geç" : "Koyu temaya geç"); };
    td.innerHTML = '<svg class="t-ay" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg><svg class="t-gunes" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2v2.2M12 19.8V22M4.2 4.2l1.6 1.6M18.2 18.2l1.6 1.6M2 12h2.2M19.8 12H22M4.2 19.8l1.6-1.6M18.2 5.8l1.6-1.6"/></svg>';
    etiket();
    td.addEventListener("click", function (e) { e.stopPropagation();
      var k = html.getAttribute("data-tema") !== "koyu";
      if (k) html.setAttribute("data-tema", "koyu"); else html.removeAttribute("data-tema");
      li.src = k ? "/gorsel/logo-koyu.png" : "/gorsel/logo.png";
      try { localStorage.setItem("taiTema", k ? "koyu" : "acik"); } catch (x) {}
      etiket(); });
    nav.appendChild(td);
  }
  nav.appendChild(hd);
  diyezSec();
  if (!document.querySelector("script[src='/hesap.js']")) { var hs = document.createElement("script"); hs.src = "/hesap.js"; hs.async = true; (document.head || html).appendChild(hs); }
  var kapat = function () { gruplar.forEach(function (x) { x.classList.remove("acik"); x.querySelector("button").setAttribute("aria-expanded", "false"); }); };
  document.addEventListener("click", kapat);
  document.addEventListener("click", function (e) { if (acikP && (!acikP.p.contains(e.target) || e.target.closest("a"))) pKapat(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") pKapat(true); });
  window.addEventListener("resize", function () { pKapat(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") kapat(); });

  // Menü sayfa gövdesinin (body) hemen üstüne konur: sayfanın kendi düzeni menüyü etkilemez
  html.insertBefore(nav, document.body);

  var genis = window.matchMedia ? window.matchMedia(GENIS) : { matches: false };
  // 2026-12-11 (kullanıcı): PC'de sol menü yukarı aşağı oynamaz; imleç menüdeyken tekerlek sayfayı da kaydırmaz.
  // Menü her yükseklikte sığacak biçimde sıkışır (CSS); yine de sığmazsa (çok alçak pencere) yalnız menü kayar, sayfaya geçmez.
  nav.addEventListener("wheel", function (e) { if (!genis.matches || e.ctrlKey) return;
    var asagi = e.deltaY > 0, tasar = nav.scrollHeight > nav.clientHeight + 1;
    if (!tasar || (asagi && nav.scrollTop + nav.clientHeight >= nav.scrollHeight - 1) || (!asagi && nav.scrollTop <= 0)) e.preventDefault(); }, { passive: false });
  function olc() {
    // sol sütunda ya da gizliyken (ana sayfa, dar ekran) sayfanın üstünde menü payı yok
    html.style.setProperty("--umut-nav-h", (genis.matches ? 0 : nav.offsetHeight) + "px");
    // telefonda bulunulan sayfanın düğmesi görünür alanda olsun
    if (aktifA && nav.scrollWidth > nav.clientWidth) nav.scrollLeft = aktifA.offsetLeft - (nav.clientWidth - aktifA.offsetWidth) / 2;
  }
  olc();
  window.addEventListener("resize", olc);
  window.addEventListener("load", olc);

  // ajanda kulakçığı: menünün sol kenarından 3 px içeride başlar, sayfanın başladığı yerde biter; rengi sayfanın o anki zemini
  var kulakKur = function () {
    var bul = function () { return nav.querySelector(".snf.secili") || nav.querySelector("a[aria-current]:not(.umut-logo)"); }, a = bul();
    var k = document.createElement("i"); k.className = "u-kulak"; k.setAttribute("aria-hidden", "true"); if (a) a.appendChild(k);
    window.addEventListener("hashchange", function () { diyezSec(); a = bul(); if (a) a.appendChild(k); else k.remove(); ikisi(); });
    var gm = window.matchMedia(GENIS);
    var renk = function () {
      var bos = /^(transparent|rgba\(0, 0, 0, 0\))$/, r = document.body ? getComputedStyle(document.body).backgroundColor : "transparent";
      if (bos.test(r)) r = getComputedStyle(html).backgroundColor; if (bos.test(r)) r = "rgb(255, 255, 255)";
      var s = r.match(/[\d.]+/g) || [255, 255, 255];
      html.style.setProperty("--uk-sayfa", r);
      html.style.setProperty("--uk-yazi", s[0] * .299 + s[1] * .587 + s[2] * .114 > 140 ? "#0B1F44" : "#FFFFFF");
    };
    var yer = function () {
      if (!gm.matches || !a) return;
      var n = nav.getBoundingClientRect(), r = a.getBoundingClientRect();
      k.style.setProperty("--kl", (n.left + 3 - r.left - a.clientLeft) + "px"); k.style.setProperty("--kr", (r.right - a.clientLeft - n.left - nav.clientWidth) + "px");
    };
    var ikisi = function () { renk(); yer(); };
    ikisi(); window.addEventListener("load", ikisi); window.addEventListener("resize", ikisi);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(ikisi);
    if (window.MutationObserver) { var g = new MutationObserver(function () { renk(); setTimeout(renk, 400); }), o = { attributes: true, attributeFilter: ["data-tema", "data-theme", "class"] }; g.observe(html, o); if (document.body) g.observe(document.body, o); }
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", kulakKur); else kulakKur();

  // Sayfanın kendi eski menüsü varsa kaldır (iki menü olmasın)
  function eskileriSil() {
    var hepsi = document.querySelectorAll("#umut-modul-nav");
    for (var i = 0; i < hepsi.length; i++) if (hepsi[i] !== nav) hepsi[i].parentNode.removeChild(hepsi[i]);
    olc();
  }
  eskileriSil();
  document.addEventListener("DOMContentLoaded", eskileriSil);
})();

/* 2026-12-12: site telefona uygulama gibi kurulabilir (uygulama.webmanifest + sw.js). Önceki: _eski/menu_2026-12-12_uygulama_oncesi.js
   Telefon ve tablette: ana sayfada altta tek satırlık öneri (✕ ile bir daha çıkmaz), her sayfanın sonunda kalıcı bağlantı.
   Kurulu uygulamadan açılınca hiçbiri görünmez. Android'de telefonun kendi penceresi, iPhone'da üç adımlık tarif açılır. */
(function () {
  var html = document.documentElement, N = navigator, ua = N.userAgent;
  var ekle = function (ad, oz) { var e = document.createElement(ad); for (var k in oz) e[k] = oz[k]; return e; };
  if (!document.querySelector("link[rel=manifest]")) (document.head || html).appendChild(ekle("link", { rel: "manifest", href: "/uygulama.webmanifest" }));
  if ("serviceWorker" in N) window.addEventListener("load", function () { N.serviceWorker.register("/sw.js", { updateViaCache: "none" }).catch(function () {}); });

  // 2026-12-23: "Geri bildirim yaz" düğmesi (hesap.js data-geri-bildirim); ana sayfa ve iletişim de kullanır
  (document.head || html).appendChild(ekle("style", { textContent: "button.tai-gb{font:700 17px/1.2 'Onest','Segoe UI',system-ui,sans-serif;min-height:48px;padding:11px 22px;margin:0 0 12px;border:2px solid #FF7A00;border-radius:12px;background:transparent;color:#0B1F44;cursor:pointer}html[data-tema=koyu] button.tai-gb{color:#F1F4FA}button.tai-gb:hover{background:#FF7A00;color:#0B1F44}button.tai-gb:focus-visible{outline:3px solid #FF7A00;outline-offset:2px}@media print{button.tai-gb{display:none}}" }));

  // 2026-12-17: sayfa sonu bağlantıları, her cihazda (ana sayfanınki kendi footer'ında; süreli etkinlik ve gizli ekranlarda yok)
  if (!/^\/($|index\.html|baglam-gucu|renk|sinifim|kutum)/.test(location.pathname)) {
    var altKur = function () {
      (document.head || html).appendChild(ekle("style", { textContent: ".tai-alt{display:flex;flex-wrap:wrap;justify-content:center;gap:4px 22px;margin:28px auto 12px;padding:0 16px;font-family:'Onest','Plus Jakarta Sans','Segoe UI',system-ui,Arial,sans-serif}" +
        ".tai-alt a{padding:10px 2px;color:var(--yazi,var(--koyu,#0B1F44));font-size:16px;font-weight:600;text-decoration:underline;text-underline-offset:4px}html[data-tema=koyu] .tai-alt a{color:#F1F4FA}@media print{.tai-alt{display:none!important}}" +
        ".tai-alt .tai-il{flex-basis:100%;margin:0 0 4px;text-align:center;font-size:16px;line-height:1.6;color:var(--yazi2,#43516B)}.tai-alt .tai-il a{padding:0;font-weight:600;white-space:nowrap}html[data-tema=koyu] .tai-alt .tai-il{color:#C3CEE0}" }));
      // 2026-12-22: iletişim ve Instagram her sayfanın sonunda (kullanıcı; bilgeceoku.com incelemesinden)
      var n = ekle("nav", { className: "tai-alt", innerHTML: "<p class='tai-il'><button type='button' class='tai-gb' data-geri-bildirim>Geri bildirim yaz</button><br>Soru ve önerin için <a href='mailto:taifamember@gmail.com'>taifamember@gmail.com</a><br>Gelişmeleri takip et: <a href='https://www.instagram.com/umutsahin.tr' rel='noopener'>Instagram @umutsahin.tr</a></p><a href='/hakkimizda.html'>Hakkımızda</a><a href='/iletisim.html'>İletişim</a><a href='/gizlilik.html'>Gizlilik</a><a href='/kvkk.html'>KVKK</a>" });
      document.body.insertBefore(n, document.querySelector(".tai-kurbag"));
    };
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", altKur); else altKur();
  }
  if (N.standalone === true || (window.matchMedia && matchMedia("(display-mode: standalone)").matches)) return; // zaten uygulamadan açıldı
  var ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && N.maxTouchPoints > 1);
  if (!ios && !/Android/.test(ua)) return; // bilgisayarda tarayıcının kendi kurma düğmesi var
  var icinde = /FBAN|FBAV|FB_IAB|Instagram|WhatsApp|Line\/|Snapchat|TikTok|musical_ly|; wv\)/i.test(ua); // başka uygulamanın içindeki tarayıcı kuramaz
  var ana = location.pathname === "/" || location.pathname === "/index.html", istek = null, serit = null, bag = null;
  var oku = function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, yaz = function (k) { try { localStorage.setItem(k, "1"); } catch (e) {} };

  var css = ".tai-kur,.tai-kurbag,.tai-kurp{font-family:'Onest','Plus Jakarta Sans','Segoe UI',system-ui,Arial,sans-serif;box-sizing:border-box}" +
    ".tai-kur{position:fixed;left:10px;right:10px;bottom:calc(10px + env(safe-area-inset-bottom,0px));z-index:900;max-width:520px;margin:0 auto;display:flex;align-items:center;gap:10px;padding:8px 6px 8px 10px;background:var(--yuzey,#fff);color:var(--yazi,#0B1F44);border:1px solid var(--cizgi2,var(--cizgi,#C9D3E3));border-radius:14px}" +
    ".tai-kur img{flex:none;width:40px;height:40px}.tai-kur span{flex:1;min-width:0;font-size:16px;line-height:1.25;font-weight:600}" +
    ".tai-kur button,.tai-kurp button{font-family:inherit;font-weight:700;font-size:16px;line-height:1.2;border:none;cursor:pointer}" +
    ".tai-kur .e,.tai-kurp button{min-height:44px;padding:0 18px;border-radius:10px;background:#0D47A1;color:#fff}" +
    ".tai-kur .x{flex:none;width:40px;height:44px;background:none;color:inherit;font-size:20px}" +
    ".tai-kurbag{display:block;width:max-content;max-width:100%;margin:18px auto 24px;padding:12px 16px;background:none;border:none;color:var(--yazi,#0B1F44);font-size:16px;font-weight:600;line-height:1.3;text-decoration:underline;text-underline-offset:4px;cursor:pointer}" +
    ".tai-kurp{width:min(420px,calc(100vw - 32px));padding:22px 20px;border:none;border-radius:18px;background:var(--yuzey,#fff);color:var(--yazi,#0B1F44)}.tai-kurp::backdrop{background:rgba(11,31,68,.55)}" +
    ".tai-kurp h2{margin:0 0 12px;font-size:22px;line-height:1.2;color:inherit}.tai-kurp ol{margin:0 0 18px;padding-left:24px}.tai-kurp li,.tai-kurp p{margin:0 0 10px;font-size:17px;line-height:1.45;color:inherit}.tai-kurp button{width:100%}.tai-kurp svg{width:22px;height:22px;vertical-align:-5px}" +
    "@media print{.tai-kur,.tai-kurbag{display:none!important}}";
  (document.head || html).appendChild(ekle("style", { textContent: css }));

  var PAYLAS = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V3M8 7l4-4 4 4M7 11H5v10h14V11h-2"/></svg>';
  function tarif() {
    var ic = icinde ? "<p>Bu sayfa başka bir uygulamanın içinde açık. Önce sayfayı " + (ios ? "Safari" : "Chrome") + " ile aç: <b>taifakocluk.com</b>. Sonra yeniden dene.</p>"
      : ios && /GSA\//.test(ua) ? "<p>Bu sayfa Google uygulamasında açık. Ekleme Safari'de yapılıyor:</p><ol><li><b>Paylaş</b> düğmesine bas " + PAYLAS + ", <b>Safari'de Aç</b>'ı seç.</li><li>Safari'de yine <b>Paylaş</b>'a bas " + PAYLAS + " (göremezsen önce <b>⋯</b> düğmesine bas).</li><li>Listeyi kaydır, <b>Ana Ekrana Ekle</b>'yi seç.</li><li><b>Ekle</b>'ye bas.</li></ol>"  // 2026-12-12: Google uygulamasında açılan sayfada seçenek çıkmıyor (kullanıcının iPhone'u)
      : ios ? "<ol><li>Tarayıcıda <b>Paylaş</b> düğmesine bas " + PAYLAS + " (göremezsen önce <b>⋯</b> düğmesine bas).</li><li>Listeyi kaydır, <b>Ana Ekrana Ekle</b>'yi seç.</li><li><b>Ekle</b>'ye bas.</li></ol><p>Listede <b>Ana Ekrana Ekle</b> yoksa aynı listeden <b>Safari'de Aç</b>'a bas, sonra bu adımları Safari'de yap.</p>"
      : "<ol><li>Tarayıcının menüsünü aç (<b>⋮</b> ya da <b>☰</b>).</li><li><b>Ana ekrana ekle</b> ya da <b>Uygulamayı yükle</b>'yi seç.</li><li>Onayla.</li></ol>";
    var p = ekle("dialog", { className: "tai-kurp", innerHTML: "<h2>TaiFA'yı telefonuna ekle</h2>" + ic + "<button type='button'>Tamam</button>" });
    p.querySelector("button").onclick = function () { p.close(); };
    p.addEventListener("close", function () { p.remove(); });
    document.body.appendChild(p); if (p.showModal) p.showModal(); else p.setAttribute("open", "");
  }
  function seritKapat() { if (serit) { serit.remove(); serit = null; document.body.style.paddingBottom = ""; } }
  function kur() {
    if (!istek) return tarif();
    var i = istek; istek = null; i.prompt();
    i.userChoice.then(function (s) { if (s.outcome === "accepted") seritKapat(); });
  }
  function seritAc() {
    if (serit || !ana || icinde || oku("taiKurGizle")) return;
    serit = ekle("div", { className: "tai-kur", innerHTML: "<img src='/gorsel/uygulama-192.png' alt=''><span>TaiFA'yı telefonuna ekle</span><button type='button' class='e'>Ekle</button><button type='button' class='x' aria-label='Kapat'>✕</button>" });
    serit.querySelector(".e").onclick = kur;
    serit.querySelector(".x").onclick = function () { yaz("taiKurGizle"); seritKapat(); };
    document.body.appendChild(serit); document.body.style.paddingBottom = (serit.offsetHeight + 20) + "px"; // sayfanın sonu şeridin altında kalmasın
  }
  window.addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); istek = e; if (document.body) seritAc(); });
  window.addEventListener("appinstalled", function () { yaz("taiKurGizle"); seritKapat(); if (bag) bag.remove(); });
  var hazir = function () {
    if (/^\/(baglam-gucu|renk)/.test(location.pathname)) return; // süreli etkinlikte dikkat dağıtmasın
    bag = ekle("button", { type: "button", className: "tai-kurbag", textContent: "TaiFA'yı telefonuna ekle" }); bag.onclick = kur; document.body.appendChild(bag);
    if (ios || istek) seritAc(); // Android'de yalnız telefon kurmaya hazır olunca (kuruluysa hiç çıkmaz)
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", hazir); else hazir();
})();
