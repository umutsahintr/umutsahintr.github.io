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
   2026-12-10: Ücretsiz Kaynaklar (solda en altta "Kaynaklar" başlığı, üst şeritte kendi düğmesi; LGS → #8, YKS → #12). Önceki: _eski/menu_2026-12-10_ucretsiz_kaynaklar_oncesi.js 
   2026-12-23: PC'de (1100 px ve üstü) sol menünün yerine üstte sabit iki satırlık bant (#ust-bant); her aday yalnız seçtiği sınıfın araçlarını görür. Önceki: _eski/2026-12-23_ust_bant_oncesi/ */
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
    { herkes: 1 },  // buradan sonrası herkes için
    ["/baglam-gucu.html", "Okuma Antrenmanı"],  // 2026-12-08: sayfa, kart ve arama başlığı da bu adı taşır (kullanıcı kararı: her aracın tek adı)
    ["/renk/", "Rengini Bul"],  // 2026-12-08: sayfa, kart ve arama başlığı da bu adı taşır
    ["/oyss.html", "OYSS Senaryoları", "OYSS"]  // 2026-12-12: kendi kutusu kalktı; 5–7 ve 9–11 için sınıf satırında da var, buradan 8. sınıf da ulaşır. Üçüncü ad: üst şeritteki kısa hâli
  ];
  // 2026-12-12 (kullanıcı, görselle onayladı): LGS kutusunun altında "Ortaokul 5. 6. 7.", YKS kutusunun altında "Lise 9. 10. 11."; sınıfa basınca o sınıfın üç bağlantısı açılır
  // (PC'de menünün sağında küçük pencere; telefon ve tablette "Ortaokul ▾ / Lise ▾" düğmesinin listesinde). "Kaynaklar" ve "OYSS" kutuları kalktı. Önceki: _eski/menu_2026-12-12_ortaokul_lise_oncesi.js
  var SINIF_BAG = [["/karnemi-analiz-et.html?sinif=", "Karnemi Analiz Et"], ["/oyss.html#", "Yazılı Senaryoları"], ["/ucretsiz-kaynaklar.html#", "Ücretsiz MEB Kaynakları"], ["/yillik-plan.html#", "MEB Yıllık Planları"]];  // 2026-12-22: LGS/YKS grubuna satır eklenmedi (PC menüsü 540–1090 px yükseklikte taşıyordu); 8 ve 12 ana sayfadaki Müfredat Sayacı'ndan
  var yol = location.pathname.replace(/index\.html$/, "");
  var html = document.documentElement;
  var GENIS = "(min-width:1100px)"; // PC üst bandı bu genişlikten itibaren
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
    "@media print{#umut-modul-nav,#ust-bant{display:none!important}html{padding-top:0!important}}" +
    // sayfa içi bağlantılar menünün altında kalmasın
    "html{scroll-padding-top:calc(var(--umut-nav-h,0px) + var(--tai-bas-h,0px))}";
  // sayfaların kendi yapışkan öğeleri menünün altına yapışsın
  // (telefonda menü sabit olmadığı için yalnız geniş ekranda)
  // (eski robot sayfasının yapışkan şeridi için kural vardı; robot kalktı, 2026-12-05)
  css += "#umut-modul-nav .umut-acilir a{color:var(--yazi,#0B1F44)}#umut-modul-nav{background:var(--yuzey,#fff);border-bottom:1px solid var(--cizgi,#DCE3EE);box-shadow:none}#umut-modul-nav a,.umut-grup>button,#umut-hesap{font-family:'Onest',system-ui,-apple-system,'Segoe UI',Arial,sans-serif!important;font-weight:500!important;color:var(--yazi,#0B1F44)}#umut-modul-nav a:hover,.umut-grup>button:hover{color:var(--vurgu-yazi,#B84D00)}#umut-modul-nav a[aria-current],.umut-grup.aktif>button,.umut-grup.g-yks.aktif>button{background:var(--dugme,#0B1F44)!important;color:var(--dugme-yazi,#fff)!important}.umut-grup>button::after{color:var(--yazi3,#5E6B82)}.umut-grup.aktif>button::after{color:inherit}.g-lgs>button,.g-yks>button{background:transparent}.umut-acilir,.g-lgs .umut-acilir,.g-yks .umut-acilir{background:var(--yuzey,#fff);border:1px solid var(--cizgi,#DCE3EE);box-shadow:0 18px 40px -12px rgba(0,0,0,.25)}#umut-modul-nav .umut-acilir a:hover{background:var(--yuzey2,#E9EEF6);color:var(--yazi,#0B1F44)}#umut-hesap{background:var(--dugme,#0B1F44);color:var(--dugme-yazi,#fff);border:none;font-weight:600!important;padding:8px 16px}#umut-hesap:hover{background:var(--dugme,#0B1F44);color:var(--dugme-yazi,#fff);opacity:.88}#umut-hesap .u-harf{background:var(--vurgu,#FF7A00)}#tai-tema{flex:none;width:40px;height:40px;border-radius:50%;border:1px solid var(--cizgi2,#B9C4D6);background:transparent;color:var(--yazi,#0B1F44);display:inline-grid;place-items:center;cursor:pointer;padding:0;margin-left:6px}#tai-tema:hover{background:var(--yuzey2,#E9EEF6)}#tai-tema svg{width:19px;height:19px}#tai-tema .t-gunes{display:none}html[data-tema=koyu] #tai-tema .t-gunes{display:block}html[data-tema=koyu] #tai-tema .t-ay{display:none}#umut-modul-nav a:focus-visible,#umut-hesap:focus-visible,#tai-tema:focus-visible{outline:2.5px solid var(--vurgu,#FF7A00);outline-offset:2px}@media(max-width:700px){#tai-tema{order:1;width:42px;height:42px;margin-left:auto}#umut-hesap{margin-left:6px}}@media not all and (min-width:1100px){html.umut-ana #umut-modul-nav{padding:14px 16px 0;align-items:center}html.umut-ana #umut-modul-nav .umut-logo{margin-right:auto}html.umut-ana #umut-modul-nav .umut-logo img{height:32px}html.umut-ana #umut-hesap{background:var(--dugme,#0B1F44);color:var(--dugme-yazi,#fff);border:none;box-shadow:none;font-weight:600!important;height:42px}html.umut-ana #tai-tema{order:0;margin-left:0}}";
  css += "@media(max-width:700px){.g-lgs .umut-acilir{left:0;right:auto}}@media(min-width:701px) and (max-width:919px){#umut-hesap{padding:0}}"; // 2026-12-11: telefonda LGS listesi ekran dışına taşmasın; dar tablette simge ezilmesin
  if (yol === "/lgs-puan.html") css += "@media(min-width:701px){.sonuc{top:calc(var(--umut-nav-h,0px) + var(--tai-bas-h,0px) + 12px)!important}}";
  css += "@media(max-width:700px){html{scroll-padding-top:0}}";
  // 2026-12-23: PC üst bandı (yapısı aşağıda, #ust-bant)
  var LG = "#ust-bant[data-sinif='8']", lgs = "@media " + GENIS + "{html " + LG + "{--ub-y:#FF7A00;--ub-z:#FFE6D0;--ub-i:#0B1F44;--ub-i2:#0B1F44;--ub-c:#F2A25C;--ub-v:#0B1F44;--ub-h:#FFD3A8;--ub-hy:#0B1F44}" +
    "html " + LG + " .ub-ust .ub-d[aria-pressed=true]{color:#fff}html " + LG + " .ub-logo img{content:url(/gorsel/logo-lgs.png)}" +
    "html " + LG + " #umut-hesap .u-harf,html " + LG + " #umut-kutu .u-sayi{background:#0B1F44;color:#fff}html " + LG + " .ub-sag>a:hover{background:#FF9A3D}" +
    "html " + LG + " .ub-panel{--ub-y:#fff;--ub-i2:#43516B;--ub-c:#D5DCE8;color:var(--ub-i)}html " + LG + " .ub-panel .ub-tamam{color:#fff}" +
    "html[data-tema=koyu] " + LG + " .ub-alt{--ub-z:#0C1A36;--ub-c:#2C416B;--ub-i:#F1F4FA;--ub-i2:#B9C4D8;--ub-v:#FF7A00}" +
    "html[data-tema=koyu] " + LG + " .ub-panel{--ub-y:#081226;--ub-i:#F1F4FA;--ub-i2:#B9C4D8;--ub-c:#2C416B;--ub-v:#FF7A00}html[data-tema=koyu] " + LG + " .ub-ust .ub-panel .ub-d[aria-pressed=true],html[data-tema=koyu] " + LG + " .ub-panel .ub-tamam{color:#0B1F44}}";
  css += "#ust-bant{display:none}@media " + GENIS + "{#umut-modul-nav{display:none!important}html[data-tema=koyu]{--zemin:#0F2140!important;--bg:#0F2140!important}" +
    "#ust-bant{--ub-y:#fff;--ub-z:#EDF1F8;--ub-i:#0B1F44;--ub-i2:#43516B;--ub-c:#D5DCE8;--ub-v:#FF7A00;display:block;position:fixed;top:0;left:0;right:0;z-index:1000;background:var(--ub-y);color:var(--ub-i);border-bottom:1px solid var(--ub-c);font:500 16px/1.3 'Onest',system-ui,-apple-system,'Segoe UI',Arial,sans-serif;text-align:left}" +
    "html[data-tema=koyu] #ust-bant{--ub-y:#081226;--ub-z:#0C1A36;--ub-i:#F1F4FA;--ub-i2:#B9C4D8;--ub-c:#2C416B;--ub-h:#FF8A1F;--ub-hy:#0B1F44}" +
    "#ust-bant *{box-sizing:border-box}#ust-bant [hidden]{display:none!important}" +
    "#ust-bant .ub-ust,#ust-bant .ub-ic{display:flex;align-items:center;max-width:1360px;margin:0 auto;padding:0 24px;white-space:nowrap}" +
    "#ust-bant .ub-ust{height:60px;gap:14px}#ust-bant .ub-logo{flex:none;margin-right:6px;border-radius:8px}#ust-bant .ub-logo img{display:block;height:36px;width:auto}" +
    "#ust-bant .ub-sinif{position:relative;display:flex;align-items:center;gap:6px}#ust-bant .ub-soru{margin-right:4px;font:700 18px/1 'Bricolage Grotesque','Onest',system-ui,sans-serif}#ust-bant .ub-sinif>i{width:1px;height:24px;margin:0 4px;background:var(--ub-c)}" +
    "#ust-bant button{font-family:inherit;cursor:pointer}" +
    "#ust-bant .ub-d{min-width:40px;min-height:40px;padding:0 13px;border:1px solid var(--ub-c);border-radius:11px;background:none;color:var(--ub-i);font-size:16px;font-weight:600;line-height:1}#ust-bant .ub-d:hover{border-color:var(--ub-v)}" +
    "#ust-bant .ub-d[aria-pressed=true]{background:var(--ub-v);border-color:var(--ub-v);color:#0B1F44;font-weight:700}#ust-bant .ub-d:disabled{opacity:.45;cursor:default}" +
    "#ust-bant .ub-deg{min-height:40px;padding:0 8px;border:0;background:none;color:var(--ub-i2);font-size:16px;font-weight:600;text-decoration:underline;text-decoration-color:var(--ub-v);text-decoration-thickness:2px;text-underline-offset:5px}#ust-bant .ub-deg:hover{color:var(--ub-i)}" +
    "#ust-bant .ub-panel{position:absolute;top:calc(100% + 8px);left:0;z-index:2;width:430px;padding:18px;background:var(--ub-y);border:1px solid var(--ub-c);border-radius:16px;white-space:normal}#ust-bant .ub-panel>b{display:block;margin:0 0 12px;font:700 21px/1.2 'Bricolage Grotesque','Onest',system-ui,sans-serif}" +
    "#ust-bant .ub-kutular{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}#ust-bant .ub-panel .ub-d{min-height:46px;padding:0 4px}" +
    "#ust-bant .ub-cok{display:flex;align-items:center;gap:10px;min-height:44px;margin-top:10px;cursor:pointer}#ust-bant .ub-cok input{width:20px;height:20px;margin:0;accent-color:var(--ub-v)}#ust-bant .ub-not{margin:2px 0 0;color:var(--ub-i2)}" +
    "#ust-bant .ub-kaldir{display:block;width:100%;min-height:44px;margin-top:8px;border:0;background:none;color:var(--ub-i2);font-size:16px;font-weight:600;text-decoration:underline;text-underline-offset:4px}#ust-bant .ub-kaldir[hidden]{display:none}#ust-bant .ub-tamam{width:100%;min-height:46px;margin-top:10px;border:0;border-radius:11px;background:var(--ub-v);color:#0B1F44;font-size:17px;font-weight:700}#ust-bant .ub-tamam:disabled{opacity:.45;cursor:default}" +
    "#ust-bant .ub-sag{margin-left:auto;display:flex;align-items:center;gap:4px}#ust-bant .ub-sag>a{display:flex;align-items:center;min-height:40px;padding:0 10px;border-radius:9px;color:var(--ub-i2);font-weight:500;text-decoration:none}#ust-bant .ub-sag>a:hover{color:var(--ub-i);background:var(--ub-z)}#ust-bant .ub-sag>a[aria-current]{color:var(--ub-i);font-weight:700;box-shadow:inset 0 -3px 0 var(--ub-v);border-radius:0}" +
    "#ust-bant #tai-tema{flex:none;width:40px;height:40px;margin:0;border:0;color:var(--ub-i)}#ust-bant #umut-hesap{flex:none;min-height:42px;margin:0 0 0 4px;padding:0 15px;border:0;border-radius:11px;background:var(--ub-h,#0B1F44);color:var(--ub-hy,#fff);font-size:16px;gap:8px}#ust-bant #umut-hesap .u-simge{display:none!important}#ust-bant #umut-hesap .u-harf{width:26px;height:26px;font-size:14px;color:#0B1F44}#ust-bant #umut-hesap .u-yazi{display:inline}" +
    "#ust-bant .ub-alt{background:var(--ub-z);border-top:1px solid var(--ub-c)}#ust-bant.ub-bos .ub-alt{display:none}#ust-bant .ub-ic{height:46px;gap:4px;padding:0 13px}" +
    "#ust-bant .ub-ic a{display:flex;align-items:center;height:46px;padding:0 11px;border-bottom:3px solid transparent;border-top:3px solid transparent;color:var(--ub-i2);font-weight:500;text-decoration:none}#ust-bant .ub-ic a:hover{color:var(--ub-i);border-bottom-color:var(--ub-c)}#ust-bant .ub-ic a:first-child{color:var(--ub-i);font-weight:700}#ust-bant .ub-ic a[aria-current]{color:var(--ub-i);font-weight:700;border-bottom-color:var(--ub-v)}" +
    "#ust-bant a:focus-visible,#ust-bant button:focus-visible{outline:2.5px solid var(--ub-v);outline-offset:-2px}}" +
    "@media(min-width:1100px) and (max-width:1279px){#ust-bant .ub-ust{gap:8px;padding:0 14px}#ust-bant .ub-ic{gap:2px;padding:0 7px}#ust-bant .ub-ic a{padding:0 7px}#ust-bant .ub-sinif{gap:4px}#ust-bant .ub-sinif>.ub-d{padding:0 9px}#ust-bant .ub-sag{gap:2px}#ust-bant .ub-sag>a{padding:0 5px}" +
    "#ust-bant #umut-hesap:not(.girildi) .u-yazi{display:none}#ust-bant #umut-hesap:not(.girildi) .u-kisa{display:inline}#ust-bant #umut-hesap{padding:0 12px}#ust-bant #umut-hesap .u-harf{display:none}}" + lgs;
  // 2026-12-12 (kullanıcı): telefonda logo, LGS, YKS, ay/güneş ve "Giriş" tek satıra sığar (önceden 411 px altında "Giriş" alt satıra düşüyordu). 345 px altında "Giriş" yalnız simge
  css += "@media(max-width:411px){html:not(.umut-ana) #umut-modul-nav .umut-logo{padding-right:0!important;margin-right:0!important}html:not(.umut-ana) #umut-modul-nav .umut-logo img{height:26px}" +
    "html:not(.umut-ana) .umut-grup>button{padding-left:10px;padding-right:8px}html:not(.umut-ana) #tai-tema{width:38px;height:42px;border:none;margin-left:auto}" +
    "html:not(.umut-ana) #umut-hesap{order:1;margin-left:0}html:not([data-tema-destek]):not(.umut-ana) #umut-hesap{margin-left:auto}html:not(.umut-ana) .g-yks .umut-acilir{left:-100px;right:auto;transform:none}html:not(.umut-ana) #umut-hesap:not(.girildi){height:42px;padding:0 9px 0 7px;gap:4px;font-size:15px}}" +
    "@media(max-width:345px){html:not(.umut-ana) .g-lgs .umut-acilir{left:-30px}html:not(.umut-ana) #umut-modul-nav .umut-logo img{height:23px}html:not(.umut-ana) #umut-hesap:not(.girildi){width:38px;padding:0;justify-content:center}html:not(.umut-ana) #umut-hesap:not(.girildi) .u-kisa{display:none}}";
  css += ".snf,.snf-p{display:none}.snf-d{font:600 16px/1.1 'Onest',system-ui,Arial,sans-serif;color:var(--yazi,#0B1F44);background:none;border:1px solid var(--cizgi2,#B9C4D6);border-radius:9px;cursor:pointer}" +
    ".snf-d:hover{border-color:var(--vurgu,#FF7A00)}.snf-d:focus-visible,.snf-p a:focus-visible{outline:2.5px solid var(--vurgu,#FF7A00);outline-offset:2px}" +
    "#umut-modul-nav .snf-d[aria-expanded=true],#umut-modul-nav .snf-d[aria-current]{background:var(--vurgu,#FF7A00);border-color:var(--vurgu,#FF7A00);color:#0B1F44}" +
    ".snf-ad{display:block;padding:2px 12px 6px;font:700 20px/1.2 'Bricolage Grotesque','Onest',system-ui,sans-serif;letter-spacing:-.02em;color:var(--yazi,#0B1F44)}" +
    // telefon ve tablet
    "@media not all and " + GENIS + "{.snf-s{display:flex;gap:8px;padding:6px 6px 10px}.snf-s .snf-d{flex:1;min-height:44px}.g-snf .umut-acilir{min-width:260px}.g-snf .snf-ad{padding:4px 14px 6px}}" +
    // tablet: "Ana Sayfa" gizli (logo götürür), hesap yalnız simge; 860 px ve üstü tek satır, altında iki düzenli satır (üstte sınavlar ve sınıflar, altta herkes için olanlar)
    "@media(min-width:701px) and (max-width:1099px){#umut-modul-nav>a[href='/']:not(.umut-logo){display:none}#umut-hesap{width:40px;height:40px;padding:0!important;justify-content:center;margin-left:0}#umut-hesap .u-yazi{display:none}#umut-hesap .u-simge{display:block}#tai-tema{margin-left:0}}" +
    "@media(min-width:860px) and (max-width:959px){#umut-modul-nav{gap:4px}#umut-modul-nav>a.u-herk,.umut-grup>button{padding-left:7px!important;padding-right:7px!important}}" +
    "@media(min-width:701px) and (max-width:859px){#umut-modul-nav{padding:8px 12px}.umut-kir{order:2;display:block;flex-basis:100%;height:0}#umut-modul-nav>a.u-herk{order:3;flex:1 1 auto;text-align:center}#umut-modul-nav .umut-grup>button{padding-left:14px;padding-right:12px}}" +
    "@media(max-width:700px){#umut-modul-nav .g-snf{order:3;flex:1 1 40%}.g-snf>button{width:100%}.g-snf .umut-acilir{left:0;right:auto}.g-snf[data-ad=Lise] .umut-acilir{left:auto;right:0}#umut-modul-nav>a.u-herk{order:4;flex:1 1 auto!important}}";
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
    "@media " + GENIS + "{.tai-bas{position:sticky;top:var(--umut-nav-h,0px);z-index:800;transition:padding .28s ease,border-radius .28s ease}.tai-bas>img{transition:width .28s ease,height .28s ease}.tai-bas h1{transition:font-size .28s ease}.tai-bas p{transition:opacity .2s ease}.tai-bas.dar{padding:6px 16px;border-radius:0 0 14px 14px;border-top-width:3px}" +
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

  var nav = document.createElement("nav");  // telefon ve tablet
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
    SNF.forEach(function (x) { var bu = x[0] === n, g = x[1].closest(".g-snf");
      if (bu) { x[1].setAttribute("aria-current", "true"); satir = g; } else x[1].removeAttribute("aria-current");
      if (bu && g && x[1].getAttribute("aria-expanded") !== "true") x[1].click(); });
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
  var sonraki = [], herk = false, sonH = null, SNF = [];
  // sınıfın üç bağlantısı
  var sinifBag = function (kutu, n) { kutu.textContent = ""; var b = bas("snf-ad", n + ". sınıf"); kutu.appendChild(b);
    SINIF_BAG.forEach(function (x) { var a = document.createElement("a"); a.href = x[0] + n; a.textContent = x[1]; kutu.appendChild(a); }); };
  var dugme = function (n, bas1) { var b = document.createElement("button"); b.type = "button"; b.className = "snf-d"; b.textContent = n + "."; b.setAttribute("aria-label", n + ". sınıf"); b.setAttribute("aria-expanded", "false");
    b.addEventListener("click", function (e) { e.stopPropagation(); bas1(b); }); SNF.push([n, b]); return b; };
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
    if (m.herkes) { herk = true; return; }
    if (!m.alt) { var b = bag(m); if (b.bu) aktifA = b.a; if (herk) { b.a.classList.add("u-herk"); sonH = b.a; }
      if (m[2]) { b.a.classList.add("umut-tek"); b.a.textContent = ""; b.a.appendChild(bas("u-ust", m[2])); b.a.appendChild(bas("u-yan", m[1])); b.a.setAttribute("aria-label", m[1]); }
      nav.appendChild(b.a); return; }
    var g = document.createElement("div"); g.className = "umut-grup g-" + m.ad.toLowerCase();  // g-lgs / g-yks: pastel renk
    var d = document.createElement("button"); d.type = "button"; d.textContent = m.ad; d.setAttribute("aria-expanded", "false");
    var l = document.createElement("div"); l.className = "umut-acilir";
    m.alt.forEach(function (s) { var b = bag(s); if (b.bu) { g.classList.add("aktif"); if (!aktifA) aktifA = d; } l.appendChild(b.a); });
    grupAc(g, d);
    g.appendChild(d); g.appendChild(l); gruplar.push(g); nav.appendChild(g);
    if (m.sinif) sonraki.push(m.sinif);
    if (sonraki.length === 2) { sonraki.forEach(function (sf) { nav.appendChild(sinifGrup(sf)); }); sonraki = []; } // ikisi yan yana: LGS, YKS, Ortaokul, Lise
  });
  if (sonH) sonH.classList.add("u-son");
  var kir = document.createElement("span"); kir.className = "umut-kir"; kir.setAttribute("aria-hidden", "true"); nav.appendChild(kir); // telefonda satır başı
  // 2026-12-23 (kullanıcı, görselle onayladı) PC üst bandı: sol menünün yerine iki satır, üstte sabit. Üst satır: logo, seçilen sınıf, herkese açık araçlar, hesap.
  // Alt satır: yalnız seçilen sınıfın araçları. Seçim "taifaSinif" = { l: ["8","10"], a: "8" }, yalnız bu cihazda. Sayfalar kilitlenmez: başka sınıfın sayfası da açılır.
  // Telefon ve tablet eski şeridi (#umut-modul-nav) kullanır. Taslak: belgeler/arayuz_onerisi/ust_bant_2026-12-23/
  var bant = document.createElement("nav"); bant.id = "ust-bant"; bant.setAttribute("aria-label", "Menü");
  (function () {
    var HEPSI = ["5", "6", "7", "8", "9", "10", "11", "12"], EN_COK = 4, elle = "", panel = null, sonL = "";
    var ad = function (n, kisa) { return n === "8" ? "LGS" : n === "12" ? "YKS" : kisa ? n : n + ". sınıf"; };
    var oku = function () { var v = null; try { v = JSON.parse(localStorage.getItem("taifaSinif")); } catch (e) {}
      var l = v && Array.isArray(v.l) ? HEPSI.filter(function (n) { return v.l.indexOf(n) >= 0; }).slice(0, EN_COK) : [];
      return { l: l, a: l.indexOf(v && v.a) >= 0 ? v.a : l[0] || "" }; };
    // 2026-12-23 (giriş soruları): iki çocuklu veli sınıf yerine çocuğunun adını görür ("Ece · LGS"); yalnız iki sınıf varken, sığsın diye kısa
    var cocuk = function (n) { var k = null; try { k = JSON.parse(localStorage.getItem("taifaKim")); } catch (e) {}
      if (!k || k.r === "ogretmen" || !Array.isArray(k.o) || k.o.length < 2) return "";
      var t = k.o.filter(function (o) { return (o.s === "m" ? "12" : o.s) === n; }).map(function (o) { return String(o.ad || "").split(" ")[0]; }).filter(Boolean).join(", ");
      return t.length > 16 ? "" : t; };
    var yaz = function (l, a) { l = HEPSI.filter(function (n) { return l.indexOf(n) >= 0; }); try { localStorage.setItem("taifaSinif", JSON.stringify({ l: l, a: a })); } catch (e) {} };
    var DIYEZ = ["/ucretsiz-kaynaklar.html", "/oyss.html", "/yillik-plan.html"];
    // açık sayfa hangi sınıfın? ("" = herkesin)
    var sayfaninki = function () {
      if (/^\/(lgs-|ozel-yabanci)/.test(yol)) return "8";
      if (/^\/yks-/.test(yol)) return "12";
      var n = "";
      if (yol === "/karnemi-analiz-et.html") { var s = new URLSearchParams(location.search); n = s.get("sinav") === "lgs" ? "8" : s.get("sinav") === "yks" ? "12" : s.get("sinif") || ""; }
      else if (DIYEZ.indexOf(yol) >= 0) n = location.hash === "#dyk" ? "12" : location.hash.slice(1);
      return HEPSI.indexOf(n) >= 0 ? n : "";
    };
    var araclar = function (n) {
      if (n === "8") return MODULLER.filter(function (m) { return m.ad === "LGS"; })[0].alt.slice(0, 5).concat([["/oyss.html?yazili=1#8", "Yazılı Senaryoları"], ["/ucretsiz-kaynaklar.html#8", "Ücretsiz MEB Kaynakları"]]); // 8. sınıfın yalnız 1. yazılı dosyaları var
      if (n === "12") return MODULLER.filter(function (m) { return m.ad === "YKS"; })[0].alt;
      return [0, 1, 3, 2].map(function (i) { return [SINIF_BAG[i][0] + n, SINIF_BAG[i][1]]; });
    };
    var e = function (t, c, y) { var x = document.createElement(t); if (c) x.className = c; if (y) x.textContent = y; if (t === "button") x.type = "button"; return x; };
    var ic = e("div", "ub-ust"), sol = e("div", "ub-sinif"), sag = e("div", "ub-sag"), alt = e("div", "ub-alt"), altIc = e("div", "ub-ic");
    var lg = e("a", "ub-logo"); lg.href = "/"; lg.setAttribute("aria-label", "TaiFA ana sayfa"); lg.appendChild(li.cloneNode()); ic.appendChild(lg);
    [["/baglam-gucu.html", "Okuma Antrenmanı"], ["/renk/", "Rengini Bul"], ["/#sayac", "Sınav Sayacı"]].forEach(function (m) { var a = e("a", "", m[1]); a.href = m[0];
      if (yol === m[0]) a.setAttribute("aria-current", "page"); sag.appendChild(a); });
    ic.appendChild(sol); ic.appendChild(sag); alt.appendChild(altIc); bant.appendChild(ic); bant.appendChild(alt);

    var kapa = function (odak) { if (!panel) return; panel.remove(); panel = null; var d = sol.querySelector(".ub-deg"); if (d) { d.setAttribute("aria-expanded", "false"); if (odak) d.focus(); } };
    // 2026-12-23 (kullanıcı: "değiştirdiğimde hiçbir şey değişmemiş gibi görünüyor"): sınıf değişince sayfa da değişir.
    // Aynı aracın o sınıfa ait sayfası açılır (LGS Puan → YKS Puan); o sınıfta yoksa ana sayfa o sınıfın araçlarıyla gelir.
    var karsiligi = function (n) {
      if (yol === "/karnemi-analiz-et.html") return yol + (n === "8" ? "?sinav=lgs" : n === "12" ? "?sinav=yks" : "?sinif=" + n);
      if (yol === "/oyss.html") return n === "12" ? "/" : n === "8" ? "/oyss.html?yazili=1#8" : yol + location.search + "#" + n;
      if (DIYEZ.indexOf(yol) >= 0) return yol + "#" + n;
      var es = { "8": ["/yks-", "/lgs-"], "12": ["/lgs-", "/yks-"] }[n];
      return es && yol.indexOf(es[0]) === 0 ? es[1] + yol.slice(5) : "/";
    };
    var gec = function (n) {
      var once = window.TAI_SINIF || "", p = sayfaninki(), S = oku(); elle = n; if (S.l.indexOf(n) >= 0) yaz(S.l, n);
      if (yol === "/") { ciz(); window.scrollTo(0, 0); return; }
      if (p === n || (!p && once === n && sonL)) { ciz(); return; }
      if (yol === "/karnemi-analiz-et.html") { try { sessionStorage.removeItem("karneAcikAnaliz"); } catch (x) {} } // açık analiz yeni sınıfta kendiliğinden geri gelmesin (denemeler kayıtlı kalır)
      var h = karsiligi(n), u = new URL(h, location.href);
      if (u.pathname === location.pathname && u.search === location.search) { location.hash = n; ciz(); window.scrollTo(0, 0); } else location.href = h;
    };
    var panelAc = function () {
      var S = oku(), sayfa = sayfaninki(), secili = S.l.length ? S.l.slice() : sayfa ? [sayfa] : [], cok = secili.length > 1;
      panel = e("div", "ub-panel"); panel.setAttribute("role", "group"); panel.setAttribute("aria-label", "Sınıf seç");
      panel.appendChild(e("b", "", "Hangi sınıf?"));
      var k = e("div", "ub-kutular"), D = HEPSI.map(function (n) { var b = e("button", "ub-d", ad(n)); b.addEventListener("click", function () {
        if (!cok) { yaz([n], n); kapa(); gec(n); odakla(); return; }
        var i = secili.indexOf(n); if (i >= 0) secili.splice(i, 1); else secili.push(n); tazele(); }); k.appendChild(b); return [n, b]; });
      var et = e("label", "ub-cok"), on = e("input"); on.type = "checkbox"; on.checked = cok; et.appendChild(on); et.appendChild(document.createTextNode("Birden çok sınıf seçeceğim"));
      var not = e("p", "ub-not"), tm = e("button", "ub-tamam", "Tamam");
      var tazele = function () { D.forEach(function (x) { var v = secili.indexOf(x[0]) >= 0; x[1].setAttribute("aria-pressed", v ? "true" : "false"); x[1].disabled = cok && !v && secili.length >= EN_COK; });
        not.hidden = !(cok && secili.length >= EN_COK); tm.hidden = !cok; tm.disabled = !secili.length; };
      not.textContent = "En çok " + EN_COK + " sınıf seçebilirsin.";
      on.addEventListener("change", function () { cok = on.checked; if (!cok) secili = secili.slice(0, 1); tazele(); });
      tm.addEventListener("click", function () { var a = secili.indexOf(aktif()) >= 0 ? aktif() : HEPSI.filter(function (n) { return secili.indexOf(n) >= 0; })[0]; yaz(secili, a); kapa(); gec(a); odakla(); });
      var kl = e("button", "ub-kaldir", "Seçimi kaldır"); kl.hidden = !S.l.length;
      kl.addEventListener("click", function () { yaz([], ""); elle = ""; if (yol !== "/") { location.href = "/"; return; } ciz(); window.scrollTo(0, 0); });
      [k, et, not, tm, kl].forEach(function (x) { panel.appendChild(x); }); tazele(); sol.appendChild(panel); (k.querySelector("[aria-pressed=true]") || k.firstChild).focus();
    };
    var odakla = function () { var d = sol.querySelector(".ub-deg"); if (d) d.focus({ preventScroll: true }); };
    // elle seçilen > sayfanın sınıfı (seçilenler arasındaysa ya da hiç seçim yoksa) > son kullanılan
    var aktif = function () { var S = oku(), p = sayfaninki(); if (elle && S.l.indexOf(elle) >= 0) return elle; if (p && (!S.l.length || S.l.indexOf(p) >= 0)) return p; return S.a; };
    var ciz = function () {
      var S = oku(), n = aktif(), p = sayfaninki(); kapa(); sol.textContent = ""; altIc.textContent = "";
      sonL = S.l.join(); if (S.l.length && n !== S.a) yaz(S.l, n);
      bant.classList.toggle("ub-bos", !n); bant.setAttribute("data-sinif", n);
      if (!n) { sol.appendChild(e("span", "ub-soru", "Sınıfın")); HEPSI.forEach(function (x, i) { if (i === 4) sol.appendChild(e("i")); var b = e("button", "ub-d", ad(x, true)); if (x !== "8" && x !== "12") b.setAttribute("aria-label", ad(x));
        b.addEventListener("click", function () { yaz([x], x); gec(x); odakla(); }); sol.appendChild(b); }); }
      else {
        var L = S.l.length ? S.l : [n]; L.forEach(function (x) { var c = L.length === 2 ? cocuk(x) : "", b = e("button", "ub-d", (c ? c + " · " : "") + ad(x, L.length > 2)); b.setAttribute("aria-pressed", x === n ? "true" : "false"); if (L.length > 2) b.setAttribute("aria-label", ad(x));
          b.addEventListener("click", function () { if (x !== aktif()) gec(x); }); sol.appendChild(b); });
        var d = e("button", "ub-deg", "Değiştir"); d.setAttribute("aria-label", "Sınıfı değiştir"); d.setAttribute("aria-expanded", "false"); d.addEventListener("click", function (o) { o.stopPropagation(); if (panel) kapa(); else { d.setAttribute("aria-expanded", "true"); panelAc(); } }); sol.appendChild(d);
        araclar(n).forEach(function (m) { var a = e("a", "", m[1]); a.href = m[0]; if (m[0].split(/[?#]/)[0] === yol && (!p || p === n)) a.setAttribute("aria-current", "page"); altIc.appendChild(a); });
      }
      boy(); window.TAI_SINIF = n; window.dispatchEvent(new Event("taifa-sinif"));
    };
    var boy = function () { if (window.matchMedia(GENIS).matches && bant.parentNode) html.style.setProperty("--umut-nav-h", bant.offsetHeight + "px"); };
    document.addEventListener("click", function (o) { if (panel && !panel.contains(o.target)) kapa(); });
    document.addEventListener("keydown", function (o) { if (o.key === "Escape") kapa(true); });
    window.addEventListener("hashchange", function () { elle = ""; ciz(); });
    window.addEventListener("taifa-kim", function () { elle = ""; ciz(); });
    window.addEventListener("storage", function (o) { if (o.key !== "taifaSinif") return; var y = oku().l.join(); if (y !== sonL) ciz(); }); // başka sekmede sınıf listesi değiştiyse; yalnız etkin sınıf değiştiyse dokunma (iki sekme birbirinin üstüne yazmasın)
    bant.sag = sag; bant.logo = lg.firstChild; ciz();
  })();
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
      li.src = bant.logo.src = k ? "/gorsel/logo-koyu.png" : "/gorsel/logo.png";
      try { localStorage.setItem("taiTema", k ? "koyu" : "acik"); } catch (x) {}
      etiket(); });
    nav.appendChild(td);
  }
  nav.appendChild(hd);
  diyezSec();
  if (!document.querySelector("script[src='/hesap.js']")) { var hs = document.createElement("script"); hs.src = "/hesap.js"; hs.async = true; (document.head || html).appendChild(hs); }
  var kapat = function () { gruplar.forEach(function (x) { x.classList.remove("acik"); x.querySelector("button").setAttribute("aria-expanded", "false"); }); };
  document.addEventListener("click", kapat);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") kapat(); });

  // Menü sayfa gövdesinin (body) hemen üstüne konur: sayfanın kendi düzeni menüyü etkilemez
  html.insertBefore(nav, document.body);
  html.insertBefore(bant, document.body);

  var genis = window.matchMedia ? window.matchMedia(GENIS) : { matches: false };
  // hesap ve tema düğmesi tektir: PC'de üst banda, telefon ve tablette şeride geçer
  var yerles = function () { var y = genis.matches ? bant.sag : nav, t = document.getElementById("tai-tema") || td, k = document.getElementById("umut-kutu");
    if (hd.parentNode === y) return; if (k) y.appendChild(k); if (t) y.appendChild(t); y.appendChild(hd); };
  function olc() {
    yerles();
    html.style.setProperty("--umut-nav-h", (genis.matches ? bant : nav).offsetHeight + "px");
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
