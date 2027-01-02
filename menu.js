/* Telefonda sağ kenarda duran ince şerit (2026-12-24, kullanıcının tarifi): her araç ana sayfadaki kartının renginde bir sekme; basınca yalnız o sekme genişler, simgesi ve adı çıkar; bir daha basınca sayfaya gidilir.
   TaiCubuk([{ad, adres, simge, simdi, renk}]) kurar ya da yeniler; renk = karne|puan|net|tercih|ozel|konu|yazili|plan|kule|kaynak|ev. TaiCubuk([]) kaldırır. */
(function () {
  if (window.TaiCubuk) return;
  // renkler ana sayfadaki kartların (.r-*) aynısı: --z zemin, --c alt kenar, --i simge
  var css =
    "#tcubuk{--tc-y:min(44px,calc((100vh - 84px)/var(--tc-n)));position:fixed;z-index:840;right:env(safe-area-inset-right,0px);top:min(64%,calc(100% - var(--tc-y)*var(--tc-n)/2 - 12px));width:18px;margin:0;padding:0;transform:translateY(-50%);-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}" +
    "#tcubuk a{--y:#0B1F44;--s:var(--i);position:relative;display:block;height:var(--tc-y);margin:0;padding:0;border:0;background:none;text-decoration:none;outline:none;-webkit-tap-highlight-color:transparent}html[data-tema=koyu] #tcubuk a{--y:#F1F4FA}" +
    "#tcubuk .t-ev{--k:#0B1F44;--z:#0B1F44;--c:#43516B;--i:#0B1F44;--y:#fff;--s:#fff}html[data-tema=koyu] #tcubuk .t-ev{--k:#98A8C2;--z:#F1F4FA;--c:#98A8C2;--i:#F1F4FA;--y:#0B1F44;--s:#0B1F44}" +
    "#tcubuk .t-karne{--z:#FFF0E2;--c:#FFC48D;--i:#B84D00;--a:#FF7A00}html[data-tema=koyu] #tcubuk .t-karne{--a:#FFA24A;--z:#28487C;--c:#4A72B4;--i:#FFA24A}" +
    "#tcubuk .t-puan{--z:#EAF1FF;--c:#C3D5FA;--i:#1E4FB0}html[data-tema=koyu] #tcubuk .t-puan{--z:#1B335F;--c:#35568F;--i:#A9C6FF}" +
    "#tcubuk .t-tercih{--z:#E8F6ED;--c:#BBE2C8;--i:#1B6B3A}html[data-tema=koyu] #tcubuk .t-tercih{--z:#173B34;--c:#2F6653;--i:#9FE0B8}" +
    "#tcubuk .t-net{--z:#FDEBE7;--c:#F3C1B6;--i:#A93A22}html[data-tema=koyu] #tcubuk .t-net{--z:#4A2C30;--c:#80504C;--i:#FFB8A8}" +
    "#tcubuk .t-ozel{--z:#F2EDFD;--c:#D7C8F6;--i:#6236B0}html[data-tema=koyu] #tcubuk .t-ozel{--z:#2D2C5E;--c:#544F97;--i:#CDB9FF}" +
    "#tcubuk .t-konu{--z:#E3F5F7;--c:#AFDDE4;--i:#0B6570}html[data-tema=koyu] #tcubuk .t-konu{--z:#143E50;--c:#2B6A7E;--i:#93DCE8}" +
    "#tcubuk .t-yazili{--z:#FDECF2;--c:#F4C5D6;--i:#A3245A}html[data-tema=koyu] #tcubuk .t-yazili{--z:#402A4B;--c:#75496F;--i:#FFB5CF}" +
    "#tcubuk .t-plan{--z:#F1F6DF;--c:#D2DFA4;--i:#50680F}html[data-tema=koyu] #tcubuk .t-plan{--z:#33401F;--c:#5F7435;--i:#CFE58A}" +
    "#tcubuk .t-oyun{--z:#E6E9FB;--c:#BEC5F0;--i:#38439B}html[data-tema=koyu] #tcubuk .t-oyun{--z:#23305F;--c:#4A5899;--i:#BFC8FF}" +
    "#tcubuk .t-kule{--z:#F6EFE6;--c:#E1CFB8;--i:#6B4A2E}html[data-tema=koyu] #tcubuk .t-kule{--z:#40362D;--c:#6F5E4B;--i:#E8CDA8}" +
    "#tcubuk .t-kaynak{--z:#FFF7DE;--c:#EBD998;--i:#7A5600}html[data-tema=koyu] #tcubuk .t-kaynak{--z:#473D1F;--c:#786526;--i:#F2D67E}" +
    "#tcubuk i{position:absolute;inset:0;z-index:1;touch-action:none}" + // parmağın bastığı yer
    "#tcubuk b{position:absolute;right:0;top:50%;box-sizing:border-box;width:14px;height:calc(100% - 4px);overflow:hidden;border-radius:7px 0 0 7px;background:var(--k,var(--c));transform:translateY(-50%);pointer-events:none;transition:width .28s cubic-bezier(.35,.4,.25,1),height .28s cubic-bezier(.35,.4,.25,1),border-radius .25s,background-color .18s,box-shadow .18s}" +
    "#tcubuk a[aria-current] b{width:18px;background:var(--a,var(--i))}#tcubuk a[aria-current] b>span{padding-right:28px}" +
    "#tcubuk b>span{position:absolute;left:0;top:0;bottom:0;display:flex;align-items:center;gap:11px;padding:0 12px 0 16px;color:var(--y);font:600 17px/1 'Onest',system-ui,-apple-system,'Segoe UI',Arial,sans-serif;white-space:nowrap;opacity:0;transition:opacity .1s}" +
    "#tcubuk svg{flex:none;width:22px;height:22px;color:var(--s)}#tcubuk svg.ok{width:18px;height:18px;margin-left:2px;color:var(--y);opacity:.75}" +
    "#tcubuk a.acik{z-index:2}#tcubuk a.acik b,#tcubuk a.acik[aria-current] b{height:max(48px,100%);border-radius:16px 0 0 16px;background:var(--z);box-shadow:0 4px 0 var(--c),0 0 0 1px var(--c);pointer-events:auto}#tcubuk a.acik b>span{opacity:1;transition:opacity .16s .12s}" +
    "#tcubuk a:focus-visible b{outline:2.5px solid #FF7A00;outline-offset:3px}" +
    "@media(prefers-reduced-motion:reduce){#tcubuk b{transition:background-color .15s}#tcubuk a.acik b>span{transition:opacity .15s}}" +
    // sayfa sağdan küçük bir pay bırakır; ekrana sabit alt düğmeler de şeridin altına girmez
    "@media(max-width:1099px){html.tc-var body{padding-right:8px}html.tc-var button.serit,html.tc-var .tai-kur{right:22px}}" +
    "@media(min-width:1100px){#tcubuk{display:none}}@media print{#tcubuk{display:none!important}html.tc-var body{padding-right:0}}" +
    "html.pp-acik #tcubuk,body.islbarli #tcubuk{display:none}";
  var html = document.documentElement, cubuk = null, l = [], acik = -1, onceAcik = false, tur = "", y0 = 0, x0 = 0, surer = false, kaydi = false, odakla = false, kay0 = 0;
  var ac = function (n) {
    if (n === acik) return;
    if (l[acik]) { l[acik].classList.remove("acik"); l[acik].querySelector("b").style.width = ""; }
    acik = n; if (l[n]) { l[n].classList.add("acik"); var b = l[n].querySelector("b"); b.style.width = b.firstChild.offsetWidth + "px"; kay0 = window.pageYOffset; }
  };
  var hangi = function (y) { var k = cubuk.getBoundingClientRect(); return Math.max(0, Math.min(l.length - 1, Math.floor((y - k.top) / k.height * l.length))); };
  var sekme = function (t) { while (t && t !== cubuk) { if (t.nodeName === "A") return l.indexOf(t); t = t.parentNode; } return -1; };
  // şeridin hemen solundaki boş yer de sekme sayılır; altında düğme, bağlantı ya da basılan bir şey varsa o çalışır
  var bosYer = function (o) {
    if (o.clientX < innerWidth - 44) return false;
    var k = cubuk.getBoundingClientRect(); if (!k.height || o.clientY < k.top || o.clientY > k.bottom) return false;
    var t = o.target; return !!(t && t.closest) && !t.closest("a,button,input,select,textarea,label,summary,[role=button],[tabindex],[onclick],dialog") && getComputedStyle(t).cursor !== "pointer";
  };
  var cizim = function (d, c) { return '<svg class="' + c + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + d + '"/></svg>'; };
  var kur = function () {
    var s = document.createElement("style"); s.textContent = css; document.head.appendChild(s);
    try { s.sheet.insertRule("body:has(dialog[open]) #tcubuk{display:none}", s.sheet.cssRules.length); } catch (x) {}
    cubuk = document.createElement("nav"); cubuk.id = "tcubuk"; cubuk.setAttribute("aria-label", "Araçların");
    cubuk.addEventListener("pointerdown", function (o) {
      var n = sekme(o.target); if (n < 0) return;
      tur = o.pointerType; y0 = o.clientY; kaydi = false; onceAcik = n === acik; if (tur === "mouse") return;
      surer = !!o.target.closest("i"); ac(n);
    });
    cubuk.addEventListener("pointermove", function (o) {
      if (!surer) return; if (Math.abs(o.clientY - y0) > 8) kaydi = true; if (kaydi) ac(hangi(o.clientY));
    });
    cubuk.addEventListener("pointerover", function (o) { if (o.pointerType === "mouse") ac(sekme(o.target)); });
    cubuk.addEventListener("pointerleave", function (o) { if (o.pointerType === "mouse") ac(-1); });
    cubuk.addEventListener("click", function (o) {
      var n = sekme(o.target); if (n < 0) return; var parmak = o.detail > 0 && tur && tur !== "mouse";
      if (parmak && (kaydi || !onceAcik)) { o.preventDefault(); return; }
      if (l[n].hasAttribute("aria-current")) { o.preventDefault(); ac(-1); window.scrollTo(0, 0); return; } // zaten bu sayfada: başa döner, girilen bilgi silinmez
      ac(-1);
    });
    cubuk.addEventListener("contextmenu", function (o) { if (tur !== "mouse") o.preventDefault(); });
    cubuk.addEventListener("dragstart", function (o) { o.preventDefault(); });
    cubuk.addEventListener("focusin", function (o) { try { if (o.target.matches(":focus-visible")) { ac(sekme(o.target)); odakla = true; } } catch (x) {} });
    cubuk.addEventListener("focusout", function () { if (odakla) { odakla = false; ac(-1); } });
    document.addEventListener("pointerdown", function (o) { x0 = o.clientX; if (cubuk && !cubuk.contains(o.target)) { y0 = o.clientY; ac(-1); } }, true);
    document.addEventListener("pointerup", function (o) {
      if (cubuk && !surer && cubuk.parentNode && o.pointerType !== "mouse" && !cubuk.contains(o.target) && Math.abs(o.clientY - y0) < 8 && Math.abs(o.clientX - x0) < 8 && bosYer(o)) ac(hangi(o.clientY));
      surer = false;
    });
    document.addEventListener("pointercancel", function () { surer = false; });
    document.addEventListener("keydown", function (o) { if (o.key === "Escape") ac(-1); });
    window.addEventListener("scroll", function () { if (acik >= 0 && !surer && Math.abs(window.pageYOffset - kay0) > 6) ac(-1); }, { passive: true });
    window.addEventListener("pageshow", function () { ac(-1); });
  };
  window.TaiCubuk = function (sekmeler) {
    if (!sekmeler || !sekmeler.length) { if (cubuk) { ac(-1); cubuk.remove(); l = []; } html.classList.remove("tc-var"); return; }
    if (!cubuk) kur();
    ac(-1); cubuk.textContent = ""; cubuk.style.setProperty("--tc-n", sekmeler.length);
    l = sekmeler.map(function (m) {
      var a = document.createElement("a"), i = document.createElement("i"), b = document.createElement("b"), s = document.createElement("span");
      a.href = m.adres; a.draggable = false; a.setAttribute("aria-label", m.ad); if (m.simdi) a.setAttribute("aria-current", "page");
      a.className = "t-" + (m.renk || "ev"); // bulunulan sayfada ok yok: gidilecek yer değil
      s.innerHTML = cizim(m.simge, "") + (m.simdi ? "" : cizim("M9 5l7 7-7 7", "ok")); s.insertBefore(document.createTextNode(m.ad), s.childNodes[1] || null); b.appendChild(s); a.appendChild(b); a.appendChild(i); cubuk.appendChild(a); return a;
    });
    html.classList.add("tc-var"); if (!cubuk.parentNode) document.body.appendChild(cubuk);
  };
})();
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
   2026-12-23: telefon ve tablette tek sıralık bant (logo, sınıf, Menü, hesap); sınıf seçimi PC ile ortak. Önceki: _eski/2026-12-23_telefon_bandi_oncesi/
   2026-12-23: PC'de (1100 px ve üstü) sol menünün yerine üstte sabit iki satırlık bant (#ust-bant); her aday yalnız seçtiği sınıfın araçlarını görür. Önceki: _eski/2026-12-23_ust_bant_oncesi/ */
(function () {
  var MODULLER = [
    ["/", "Ana Sayfa"],  // 2026-12-05: kök adres "Ölçme ve Değerlendirme Araçları" giriş sayfası; Ek Yerleştirme Robotu kaldırıldı (yedek: GitHub_yukleme/_eski)
    // 2026-12-08 (kullanıcı): "Karnemi Analiz Et" her grupta en üstte
    // 2026-12-08 sol menü tasarımı: grup adı (LGS / YKS) zaten başlıkta durduğu için bağlantılarda tekrar edilmez; kim = sınavın kimin için olduğu (yalnız solda)
    { ad: "LGS", kim: "8. sınıf", sinif: ["Ortaokul", [5, 6, 7]], alt: [
      ["/karnemi-analiz-et.html?sinav=lgs", "Karnemi Analiz Et"],  // ?sinav: sayfa o sınavın örnek karnesini gösterir · karne sayfası LGS ve YKS karnesini okur: iki grupta da
      ["/lgs-konu-dagilimi.html", "Konu Dağılımı"],  // 2026-12-07
      ["/lgs-kat-kat-matematik.html", "Kat Kat Matematik"],  // 2027-01-01 (kullanıcı): LGS kulesi
      ["/lgs-puan.html", "Puan ve Yüzdelik"],
      ["/lgs-tercih.html", "Tercih Robotu"],  // 2026-12-12 (kullanıcı)
      ["/lgs-liseni-bul.html", "Liseni Bul"],  // 2026-12-29 (kullanıcı): lise seçme oyunu, tam ekran; bandı sayfanın kendi stili gizler
      ["/ozel-yabanci-liseler.html", "Özel Yabancı Liseler"],  // 2026-12-12 (kullanıcı)
      ["/ucretsiz-kaynaklar.html#8", "Ücretsiz MEB Kaynakları"] ] },  // 2026-12-10: 8. sınıf kaynakları
    { ad: "YKS", kim: "12. sınıf ve mezun", sinif: ["Lise", [9, 10, 11]], alt: [
      ["/karnemi-analiz-et.html?sinav=yks", "Karnemi Analiz Et"],
      ["/yks-konu-dagilimi.html", "Konu Dağılımı"],  // 2026-12-07 (TYT, SAY, EA, SÖZ, DİL)
      ["/yks-kat-kat-matematik.html", "Kat Kat Matematik"],  // 2026-12-29 (kullanıcı): matematiğe nereden başlanır
      ["/yks-puan.html", "Puan ve Sıra"],  // 2026-12-06: Karnemi Analiz Et içinden ayrı modül yapıldı
      ["/yks-netleri.html", "Bölüm Netleri"],  // 2026-12-26 (kullanıcı): 2026'da kaç net hangi bölümü kazandı
      ["/yks-tercih.html", "Tercih Robotu"],  // 2026-12-12
      ["/ucretsiz-kaynaklar.html#12", "Ücretsiz MEB Kaynakları"] ] }  // 2026-12-10: 12. sınıf kaynakları
  ];
  var HERKES = [["/baglam-gucu.html", "Okuma Antrenmanı"], ["/renk/", "Rengini Bul"], ["/#sayac", "Sınav Sayacı"]];  // sınıf ayırmayan araçlar
  var NETLER = ["/yks-netleri.html", "Bölüm Netleri", "YKS’de istediğin üniversite bölümüne kaç net gerek?"]; // 2026-12-27: sınıf seçilmemişken de girişi olur; sınıf seçilince yalnız YKS araçlarında (iki kez çıkmaz)
  var SINIF_BAG = [["/karnemi-analiz-et.html?sinif=", "Karnemi Analiz Et"], ["/oyss.html#", "Yazılı Senaryoları"], ["/ucretsiz-kaynaklar.html#", "Ücretsiz MEB Kaynakları"], ["/yillik-plan.html#", "MEB Yıllık Planları"]];  // 2026-12-22: LGS/YKS grubuna satır eklenmedi (PC menüsü 540–1090 px yükseklikte taşıyordu); 8 ve 12 ana sayfadaki Müfredat Sayacı'ndan
  var yol = location.pathname.replace(/index\.html$/, "");
  var html = document.documentElement;
  var GENIS = "(min-width:1100px)"; // PC üst bandı bu genişlikten itibaren
  if (yol === "/") html.classList.add("umut-ana");
  var DESTEK = html.hasAttribute("data-tema-destek"), tema = "acik";
  try { tema = localStorage.getItem("taiTema") || (window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches ? "koyu" : "acik"); } catch (e) {}
  if (DESTEK && tema === "koyu" && window.matchMedia(GENIS).matches) html.setAttribute("data-tema", "koyu"); // koyu görünüm yalnız PC'de (kullanıcı, 2026-12-27)

  var T = "#FF7A00", M = "#0D47A1", K = "#1F2937";
  // 2026-12-23 (kullanıcı, görselle onayladı): telefon ve tablette tek sıralık bant: logo, sınıf, Menü, hesap. Eski üç sıralık şerit ve açılır listeler kalktı.
  // Sınıf ve Menü alttan açılan pencerelerdir (dialog.tb-p). Önceki: _eski/2026-12-23_telefon_bandi_oncesi/
  var NV = "#umut-modul-nav", YZ = "'Onest',system-ui,-apple-system,'Segoe UI',Arial,sans-serif", DAR = "@media not all and " + GENIS;
  var css = "summary{-webkit-user-select:none;user-select:none}" + // hızlı iki kez basınca açılan yazı seçili kalmasın (kullanıcı, 2026-12-27)
    // sayfa, menü yüksekliği kadar aşağıdan başlar (sayfanın kendi yükseklik ayarı menüyü etkilemez)
    "html{padding-top:var(--umut-nav-h,60px)!important;scroll-padding-top:calc(var(--umut-nav-h,0px) + var(--tai-bas-h,0px))}" +
    NV + "{--tb-y:var(--yuzey,#fff);--tb-i:var(--yazi,#0B1F44);--tb-c:var(--cizgi,#DCE3EE);--tb-k:transparent;--tb-v:#0B1F44;--tb-vy:#fff;" +
    "position:fixed;top:0;left:0;right:0;z-index:1000;display:flex;align-items:center;gap:8px;height:60px;padding:0 12px;margin:0;box-sizing:border-box;background:var(--tb-y);color:var(--tb-i);border-bottom:1px solid var(--tb-c);font:600 16px/1.2 " + YZ + "}" +
    "html[data-tema=koyu] " + NV + "{--tb-v:#F1F4FA;--tb-vy:#0B1F44}" +
    // 2026-12-25 (kullanıcı): bant her sınıfta beyaz; LGS'de turuncu olması kaldırıldı
    NV + " .umut-logo{flex:none;margin-right:auto;display:flex;align-items:center;min-height:44px}" + NV + " .umut-logo img{display:block;height:29px;width:auto}" +
    NV + " .tb-d{flex:none;min-height:44px;padding:0 13px;display:inline-flex;align-items:center;gap:8px;border:1px solid var(--tb-c);border-radius:12px;background:var(--tb-k);color:var(--tb-i);font:inherit;font-weight:700;white-space:nowrap;cursor:pointer}" +
    NV + " .tb-s::after{content:'';width:7px;height:7px;margin-top:-4px;border:solid;border-width:0 2.4px 2.4px 0;transform:rotate(45deg)}" +
    NV + " .tb-s.var{background:var(--tb-v);border-color:var(--tb-v);color:var(--tb-vy)}" + NV + " .tb-s:not(.var){background:#FF7A00;border-color:#FF7A00;color:#0B1F44}" +
    NV + " #tai-tema{display:none}" +
    // hesap düğmesi (içini hesap.js günceller): sığarsa "Giriş" yazılı, sığmazsa yalnız simge (.tb-dar, olc() koyar)
    "#umut-hesap{flex:none;display:inline-flex;align-items:center;justify-content:center;gap:6px;box-sizing:border-box;border:1px solid var(--tb-c);border-radius:999px;background:var(--tb-k);color:var(--tb-i);font:600 16px/1.3 " + YZ + ";white-space:nowrap;cursor:pointer}" +
    "#umut-hesap .u-simge{width:21px;height:21px;flex:none}#umut-hesap .u-harf{display:inline-flex;align-items:center;justify-content:center;width:34px;height:34px;border-radius:50%;background:#FF7A00;color:#0B1F44;font-weight:800;font-size:16px}#umut-hesap .u-yazi,.u-kisa{display:none}" +
    NV + " #umut-hesap{font-weight:700;height:44px;min-width:44px;padding:0 13px 0 10px}" + NV + " #umut-hesap:not(.girildi) .u-kisa{display:inline}" + NV + ".tb-dar #umut-hesap,"+ NV + " #umut-hesap.girildi{width:44px;padding:0}" + NV + ".tb-dar #umut-hesap .u-kisa{display:none!important}" +
    "#tai-tema{flex:none;width:40px;height:40px;border-radius:50%;border:1px solid var(--cizgi2,#B9C4D6);background:transparent;color:var(--yazi,#0B1F44);display:inline-grid;place-items:center;cursor:pointer;padding:0}#tai-tema:hover{background:var(--yuzey2,#E9EEF6)}#tai-tema svg{width:19px;height:19px}#tai-tema .t-gunes{display:none}html[data-tema=koyu] #tai-tema .t-gunes{display:block}html[data-tema=koyu] #tai-tema .t-ay{display:none}" +
    NV + " a:focus-visible," + NV + " button:focus-visible{outline:2.5px solid #0B1F44;outline-offset:2px}html[data-tema=koyu] " + NV + " :focus-visible{outline-color:#F1F4FA}" +
    // telefonda bant sabit değil: kaydırınca yukarı gider (sayfaların kendi sabit satırlarına yer kalır); tablette sabit
    "@media(max-width:700px){" + NV + "{position:absolute}html{scroll-padding-top:0}}" +
    "@media(max-width:359px){" + NV + "{gap:5px;padding:0 8px}" + NV + " .umut-logo img{height:23px}" + NV + " .tb-d{padding:0 9px;gap:6px}}" +
    // alttan açılan pencere
    "dialog.tb-p{--p-z:#F2F5FA;--p-y:#fff;--p-i:#0B1F44;--p-i2:#43516B;--p-c:#D5DCE8;--p-v:#0B1F44;--p-vy:#fff;--p-s:#FFF0E2;position:fixed;inset:auto 0 0;width:100%;max-width:560px;max-height:calc(100dvh - 24px);margin:0 auto;padding:18px 16px calc(18px + env(safe-area-inset-bottom,0px));box-sizing:border-box;overflow-y:auto;overscroll-behavior:contain;border:0;border-radius:22px 22px 0 0;background:var(--p-z);color:var(--p-i);font:400 16px/1.4 " + YZ + ";text-align:left}" +
    "html[data-tema=koyu] dialog.tb-p{--p-z:#0F2140;--p-y:#172C50;--p-i:#F1F4FA;--p-i2:#C3CEE0;--p-c:#2C4878;--p-v:#F1F4FA;--p-vy:#0B1F44;--p-s:#28487C}" +
    "dialog.tb-p::backdrop{background:rgba(5,14,32,.55)}dialog.tb-p *{box-sizing:border-box}dialog.tb-p [hidden]{display:none!important}dialog.tb-p button{font-family:inherit;cursor:pointer}" +
    ".tb-p .tb-bas{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:0 0 12px}.tb-p h2{margin:0;padding:0;font:800 25px/1.15 'Bricolage Grotesque'," + YZ + ";letter-spacing:-.02em;color:inherit;outline:none}" +
    ".tb-p .tb-x{flex:none;width:44px;height:44px;display:grid;place-items:center;border:1px solid var(--p-c);border-radius:12px;background:var(--p-y);color:var(--p-i);font-size:24px;line-height:1;padding:0}" +
    ".tb-p h3{margin:14px 0 8px;font:600 16px/1.3 " + YZ + ";color:var(--p-i2)}" +
    ".tb-p .tb-l{padding:0 16px;border:1px solid var(--p-c);border-radius:16px;background:var(--p-y);overflow:hidden}" +
    ".tb-p .tb-l>*{display:flex;align-items:center;justify-content:space-between;gap:12px;width:calc(100% + 32px);min-height:48px;margin:0 -16px;padding:8px 18px 8px 16px;border:0;border-radius:0;border-top:1px solid var(--p-c);background:none;color:var(--p-i);font-size:17px;font-weight:600;line-height:1.25;text-align:left;text-decoration:none}.tb-p .tb-l>:first-child{border-top:0}" +
    ".tb-p .tb-l>*::after{content:'';flex:none;width:8px;height:8px;border:solid var(--p-i2);border-width:2.4px 2.4px 0 0;transform:rotate(45deg)}.tb-p .tb-acik{flex:1}.tb-p .tb-acik small{display:block;margin-top:2px;font-size:16px;font-weight:400;line-height:1.3;color:var(--p-i2)}.tb-p .tb-l>[aria-current]{background:var(--p-s);font-weight:700}" +
    ".tb-p .tb-iki{display:grid;grid-template-columns:1fr 1fr;gap:8px}.tb-p .tb-uc{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:8px}" +
    ".tb-p .tb-k{min-height:50px;padding:6px 8px;border:1px solid var(--p-c);border-radius:12px;background:var(--p-y);color:var(--p-i);font-size:17px;font-weight:700;line-height:1.2}.tb-p .tb-iki .tb-k{min-height:64px}.tb-p .tb-k b{display:block;font:800 22px/1.1 'Bricolage Grotesque'," + YZ + "}.tb-p .tb-k small{display:block;margin-top:2px;font-size:16px;font-weight:400;color:var(--p-i2)}" +
    ".tb-p .tb-k[aria-pressed=true]{background:var(--p-v);border-color:var(--p-v);color:var(--p-vy)}.tb-p .tb-k[aria-pressed=true] small{color:inherit}.tb-p .tb-k:disabled{opacity:.45;cursor:default}" +
    ".tb-p .tb-cok{display:flex;align-items:center;gap:12px;min-height:48px;margin-top:8px;cursor:pointer}.tb-p .tb-cok input{width:24px;height:24px;margin:0;accent-color:#FF7A00}.tb-p .tb-not{margin:0 0 6px;color:var(--p-i2)}" +
    ".tb-p .tb-tm,.tb-p .tb-kl{display:block;width:100%;min-height:50px;margin-top:8px;border:1px solid var(--p-c);border-radius:14px;background:none;color:var(--p-i);font-size:17px;font-weight:700}.tb-p .tb-tm{background:#FF7A00;border-color:#FF7A00;color:#0B1F44}.tb-p .tb-tm:disabled{opacity:.45;cursor:default}" +
    ".tb-p a:focus-visible,.tb-p button:focus-visible,.tb-p input:focus-visible{outline:2.5px solid #FF7A00;outline-offset:-2px}" +
    "@media(min-width:561px) and (max-width:1099px){dialog.tb-p{bottom:16px;border-radius:22px;padding:22px 20px}}" +
    // PC'de araç satırının başında sınıfın kendi sayfasına dönüş
    ".tb-p .tb-l svg{flex:none;width:20px;height:20px;margin-right:-2px}.tb-p .tb-l svg+span{flex:1}" +
    NV + " .tb-s[hidden]{display:none!important}" + NV + " .tb-eve{display:inline-flex;align-items:center;gap:7px}" + NV + " .tb-eve::after{display:none!important}@media print{" + NV + ",#ust-bant,dialog.tb-p{display:none!important}html{padding-top:0!important}}";
  // 2026-12-28: telefonda (en çok 700 px) Menü ve sınıf penceresi yeni görünümde (belgeler/arayuz_onerisi/mobil_menu_2026-12-28). Tablet ve PC yukarıdaki kurallarla kalır.
  // Kurallar sayfaların kendi "mob" katmanına girer: karne sayfasının "body *" kuralları pencereyi bozmasın diye.
  var TEL = "(max-width:700px)", TP = "dialog.tb-p:not(#_)", tk = function (s, d) { return s.split("|").map(function (x) { return TP + x; }).join(",") + "{" + d.split(";").join("!important;") + "!important}"; };
  css += "@layer mob{@media screen and " + TEL + "{" +
    tk("", "--p-z:#fff;--p-y:#EEF3FB;--p-i:#0B1F44;--p-i2:#43516B;--p-3:#5E6B82;--p-s:#D6E2F6;--p-ana:#FFCF9C;color-scheme:light;padding:0 16px calc(20px + env(safe-area-inset-bottom,0px));scroll-padding:76px 0 20px;background:var(--p-z);color:var(--p-i);font-family:" + YZ + ";font-size:18px;font-weight:400;line-height:24px;letter-spacing:0") +
    tk(".tb-ss", "font-family:'Source Sans 3','Segoe UI',sans-serif") +
    TP + "::backdrop{background:rgba(11,31,68,.45)!important}" +
    tk(" *", "font-family:inherit;font-weight:inherit;letter-spacing:0;box-shadow:none") +
    // başlık ve kapatma düğmesi uzun menüde de yerinde durur
    tk(" .tb-bas", "position:sticky;top:0;z-index:1;margin:0 -16px;padding:14px 16px 10px 20px;background:var(--p-z)") +
    tk(" h2", "font-size:26px;line-height:32px;font-weight:500;color:var(--p-i)") +
    tk(" .tb-x", "position:relative;width:48px;height:48px;border:0;border-radius:24px;background:var(--p-y);font-size:0") +
    tk(" .tb-x::before| .tb-x::after", "content:'';position:absolute;left:15px;top:23px;width:18px;height:2px;border-radius:1px;background:var(--p-i);transform:rotate(45deg)") + tk(" .tb-x::after", "transform:rotate(-45deg)") +
    tk(" h3", "margin:18px 4px 8px;font-size:18px;line-height:24px;font-weight:500;color:var(--p-i)") +
    tk(" .tb-l", "padding:6px;border:0;border-radius:22px;background:var(--p-y)") +
    tk(" .tb-l>*", "width:100%;min-height:50px;margin:0;padding:8px 14px 8px 12px;border:0;border-radius:16px;font-size:18px;line-height:24px;font-weight:400;color:var(--p-i)") +
    tk(" .tb-l>*::after", "width:8px;height:8px;border:solid var(--p-3);border-width:1.6px 1.6px 0 0") +
    tk(" .tb-l>:active", "background:var(--p-s)") +
    tk(" .tb-l svg", "width:22px;height:22px;stroke-width:1.6") +
    tk(" .tb-acik small", "margin-top:0;font-size:16px;line-height:21px;color:var(--p-i2)") +
    // açık sayfa ve seçili sınıf: dolgu + söz
    tk(" .tb-l>[aria-current]", "background:var(--p-s);font-weight:500") +
    tk(" .tb-l>[aria-current]::after", "content:'Buradasın';width:auto;height:auto;border:0;transform:none;font-size:16px;line-height:24px;font-weight:400;color:var(--p-i)") + tk(" .tb-l>[aria-current=true]::after", "content:'Seçili'") +
    tk(" .tb-k", "position:relative;min-height:56px;border:0;border-radius:18px;background:var(--p-y);color:var(--p-i);font-size:20px;line-height:24px;font-weight:400") +
    tk(" .tb-iki .tb-k", "min-height:80px") +
    tk(" .tb-k b", "font-size:26px;line-height:30px;font-weight:500") + tk(" .tb-k small", "margin-top:0;font-size:16px;line-height:21px;font-weight:400;color:var(--p-i2)") +
    tk(" .tb-k[aria-pressed=true]", "background:var(--p-s);color:var(--p-i);font-weight:500") + tk(" .tb-k[aria-pressed=true] small", "color:var(--p-i)") +
    // seçili sınıfın köşesinde onay işareti
    tk(" .tb-k[aria-pressed=true]::before", "content:'';position:absolute;top:8px;right:8px;width:22px;height:22px;border-radius:11px;background:var(--p-ana)") +
    tk(" .tb-k[aria-pressed=true]::after", "content:'';position:absolute;top:13px;right:16px;width:5px;height:9px;border:solid var(--p-i);border-width:0 2px 2px 0;transform:rotate(45deg)") +
    tk(" .tb-cok", "min-height:52px;margin-top:10px;padding:0 4px;font-size:18px;line-height:24px") +
    tk(" .tb-cok input", "appearance:none;-webkit-appearance:none;position:relative;flex:none;width:28px;height:28px;border:0;border-radius:9px;background:#C3CEE0") + tk(" .tb-cok input:checked", "background:var(--p-ana)") +
    tk(" .tb-cok input:checked::after", "content:'';position:absolute;left:10px;top:5px;width:7px;height:13px;border:solid var(--p-i);border-width:0 2px 2px 0;transform:rotate(45deg)") +
    tk(" .tb-not", "margin:0 4px 4px;font-size:17px;line-height:24px;color:var(--p-i2)") +
    tk(" .tb-tm| .tb-kl", "min-height:54px;margin-top:10px;border:0;border-radius:27px;font-size:19px;line-height:24px;font-weight:500;color:var(--p-i)") + tk(" .tb-tm", "background:var(--p-ana)") + tk(" .tb-kl", "background:var(--p-y)") +
    "}}";
  // Bandın yazısı (Source Sans 3) PC'de hemen istenir; gelene kadar genişliği ona eşitlenmiş "TaiFA Yedek" görünür, bant kaymaz
  var yzPC = function () { if (!window.matchMedia(GENIS).matches || document.querySelector("link[href*='Source+Sans+3']")) return; var l = document.createElement("link"); l.rel = "stylesheet"; l.href = "https://fonts.googleapis.com/css2?family=Source+Sans+3:wght@400;500&display=swap"; (document.head || html).appendChild(l); };
  yzPC(); if (window.matchMedia(GENIS).addEventListener) window.matchMedia(GENIS).addEventListener("change", yzPC);
  if (yol === "/lgs-puan.html") css += "@media(min-width:701px){.sonuc{top:calc(var(--umut-nav-h,0px) + var(--tai-bas-h,0px) + 12px)!important}}";
  // 2026-12-28: PC üst bandı açık tonlarda (belgeler/arayuz_onerisi/ust_bant_acik_2026-12-28/bant.css): çizgi yok, seçili sınıf alttaki araç satırına bağlı sekme, açık sayfa beyaz dolgu
  css += "@font-face{font-family:'TaiFA Yedek';font-weight:400;src:local('Segoe UI');size-adjust:94.7%}@font-face{font-family:'TaiFA Yedek';font-weight:500;src:local('Segoe UI Semibold'),local('Segoe UI');size-adjust:92.9%}" +
    "#ust-bant{display:none}@media (min-width:1100px){#umut-modul-nav{display:none!important}html[data-tema=koyu]{--zemin:#0F2140!important;--bg:#0F2140!important}" +
    "#ust-bant{--ub-y:#fff;--ub-k:#EEF3FB;--ub-kh:#E1EAF8;--ub-z:#D6E2F6;--ub-s:#fff;--ub-sh:rgba(255,255,255,.5);--ub-i:#0B1F44;--ub-a:#FFCF9C;--ub-ah:#FFC07F;--ub-o:#0B1F44;--ub-v:#FF7A00;display:block;position:fixed;top:0;left:0;right:0;z-index:1000;background:var(--ub-y);color:var(--ub-i);font:400 18px/1.3 'Source Sans 3','TaiFA Yedek','Segoe UI',sans-serif;letter-spacing:0;text-align:left}" +
    "html[data-tema=koyu] #ust-bant{--ub-y:#0B1730;--ub-k:#182B4D;--ub-kh:#213A66;--ub-z:#213A66;--ub-s:#3C5F9B;--ub-sh:#2F4E82;--ub-i:#F1F4FA;--ub-a:#FFB366;--ub-ah:#FFC48A;--ub-o:#FF8A1F;--ub-v:#FF8A1F}" +
    "#ust-bant *{box-sizing:border-box}#ust-bant [hidden]{display:none!important}" +
    "#ust-bant .ub-ust,#ust-bant .ub-ic{display:flex;align-items:center;max-width:1360px;margin:0 auto;padding:0 24px;white-space:nowrap}" +
    "#ust-bant .ub-ust{height:60px;gap:18px}#ust-bant.ub-ana{padding-bottom:1px}#ust-bant .ub-logo{flex:none;border-radius:8px}#ust-bant .ub-logo img{display:block;height:36px;width:auto}" +
    "#ust-bant button{font-family:inherit;letter-spacing:0;cursor:pointer}" +
    "#ust-bant .ub-sinif{display:flex;align-items:center;align-self:stretch;gap:6px}#ust-bant .ub-sinif>i{width:10px}" +
    "#ust-bant .ub-d{position:relative;min-width:42px;height:40px;margin:0;padding:0 13px;border:0;border-radius:14px;background:var(--ub-k);color:var(--ub-i);font-size:18px;font-weight:400;line-height:1}#ust-bant .ub-d:hover{background:var(--ub-kh)}#ust-bant .ub-d:disabled{opacity:.45;cursor:default}" +
    "#ust-bant .ub-eve{display:inline-flex;align-items:center;gap:8px}#ust-bant .ub-eve svg{stroke-width:2}" +
    "#ust-bant .ub-d[aria-pressed=true]{align-self:flex-end;height:54px;padding-bottom:6px;border-radius:14px 14px 0 0;background:var(--ub-z);font-weight:500}" +
    "#ust-bant .ub-d[aria-pressed=true]::before{content:'';position:absolute;left:-10px;right:-10px;bottom:0;height:10px;pointer-events:none;background:radial-gradient(circle at 0 0,transparent 9.5px,var(--ub-z) 10px) left/10px 10px no-repeat,radial-gradient(circle at 100% 0,transparent 9.5px,var(--ub-z) 10px) right/10px 10px no-repeat}" +
    "#ust-bant .ub-d.kendi::after{content:'';position:absolute;left:12px;right:12px;bottom:4px;height:3px;border-radius:2px;background:var(--ub-v)}#ust-bant .ub-d.kendi[aria-pressed=true]::after{bottom:10px}" +
    "#ust-bant .ub-sag{margin-left:auto;display:flex;align-items:center;gap:4px}#ust-bant .ub-sag>a{display:flex;align-items:center;height:40px;padding:0 11px;border-radius:14px;color:var(--ub-i);font-weight:400;text-decoration:none}#ust-bant .ub-sag>a:hover{background:var(--ub-k)}#ust-bant .ub-sag>a[aria-current]{background:var(--ub-z);font-weight:500}" +
    "#ust-bant #umut-kutu .u-sayi,#ust-bant #umut-kutu .u-sayi.sifir{height:24px;background:var(--ub-a);color:#0B1F44;font:500 16px/1 'Source Sans 3','TaiFA Yedek','Segoe UI',sans-serif}#ust-bant #umut-kutu .u-sayi.sifir{background:var(--ub-kh);color:var(--ub-i)}" +
    "#ust-bant #tai-tema{flex:none;width:40px;height:40px;margin:0;border:0;border-radius:14px;color:var(--ub-i)}#ust-bant #tai-tema:hover{background:var(--ub-k)}" +
    "#ust-bant #umut-hesap{flex:none;height:42px;margin:0 0 0 6px;padding:0 18px;border:0;border-radius:21px;background:var(--ub-a);color:#0B1F44;font:500 18px/1 'Source Sans 3','TaiFA Yedek','Segoe UI',sans-serif;gap:9px}#ust-bant #umut-hesap:hover{background:var(--ub-ah)}#ust-bant #umut-hesap .u-simge{display:none!important}#ust-bant #umut-hesap .u-yazi{display:inline}" +
    "#ust-bant #umut-hesap.girildi{padding:0 16px 0 6px;background:var(--ub-k);color:var(--ub-i);font-weight:400}#ust-bant #umut-hesap.girildi:hover{background:var(--ub-kh)}#ust-bant #umut-hesap .u-harf{width:30px;height:30px;background:var(--ub-a);color:#0B1F44;font-size:17px;font-weight:500}" +
    "#ust-bant .ub-alt{background:var(--ub-z)}#ust-bant.ub-ana .ub-alt{display:none}#ust-bant .ub-ic{height:48px;gap:2px;padding:0 13px}" +
    "#ust-bant .ub-ic a{display:flex;align-items:center;height:48px;padding:0 13px;border:solid transparent;border-width:5px 0;border-radius:19px;background:transparent padding-box;color:var(--ub-i);font-weight:400;text-decoration:none}#ust-bant .ub-ic a:hover{background-color:var(--ub-sh)}#ust-bant .ub-ic a[aria-current]{background-color:var(--ub-s);font-weight:500}" +
    "#ust-bant .ub-soz{padding:0 6px 0 11px}#ust-bant .ub-soz+a{background-color:var(--ub-sh)}#ust-bant .ub-soz+a:hover{background-color:var(--ub-s)}" +
    "#ust-bant .ub-ic .ub-ev{gap:7px;margin-right:14px}#ust-bant .ub-ic .ub-ev svg{width:20px;height:20px;flex:none;stroke-width:1.9}" +
    "#ust-bant a:focus-visible,#ust-bant button:focus-visible{outline:2.5px solid var(--ub-o);outline-offset:-2px}}" +
    "@media (min-width:1100px) and (max-width:1439px){#ust-bant .ub-ust{gap:12px}#ust-bant .ub-sinif{gap:5px}#ust-bant .ub-sinif>i{width:8px}#ust-bant .ub-d{min-width:40px;padding:0 11px}#ust-bant .ub-sag{gap:2px}#ust-bant .ub-sag>a{padding:0 8px}#ust-bant .ub-ic a{padding:0 11px}#ust-bant .ub-ic{padding:0 15px}#ust-bant .ub-ic .ub-ev{margin-right:6px}#ust-bant:has(#umut-kutu) .ub-sag>a{padding:0 6px;font-size:17px}}" +
    "@media (min-width:1100px) and (max-width:1365px){#ust-bant:has(#umut-kutu) #umut-hesap.girildi{width:42px;padding:0}#ust-bant:has(#umut-kutu) #umut-hesap.girildi .u-yazi{display:none}}" +
    "@media (min-width:1100px) and (max-width:1279px){#ust-bant .ub-ust{gap:10px;padding:0 14px}#ust-bant .ub-ic{gap:0;padding:0 6px}#ust-bant .ub-ic a{padding:0 8px;font-size:17px}#ust-bant .ub-ic .ub-ev{margin-right:2px}#ust-bant .ub-ic .ub-ev span{display:none}#ust-bant .ub-sinif{gap:4px}#ust-bant .ub-sinif>i{width:6px}#ust-bant .ub-d{min-width:36px;padding:0 9px}#ust-bant .ub-sag{gap:0}#ust-bant .ub-sag>a{padding:0 7px;font-size:17px}#ust-bant:has(#umut-kutu) .ub-sag>a{padding:0 4px;font-size:16px}#ust-bant:has(#umut-kutu) .ub-ust{gap:6px}#ust-bant:has(#umut-kutu) .ub-d{min-width:34px;padding:0 7px}#ust-bant:has(#umut-kutu) #tai-tema{width:34px}#ust-bant:has(#umut-kutu) #umut-hesap{margin:0}#ust-bant #umut-hesap:not(.girildi) .u-yazi{display:none}#ust-bant #umut-hesap:not(.girildi) .u-kisa{display:inline}}" +
    // 2026-12-29: 9 bağlantılı satır (YKS) dar ekrana sığsın
    "@media (min-width:1100px){#ust-bant .ub-ic:has(a:nth-of-type(9)) a{padding:0 12px}}@media (min-width:1100px) and (max-width:1439px){#ust-bant .ub-ic:has(a:nth-of-type(9)) a{padding:0 11px}}@media (min-width:1100px) and (max-width:1365px){#ust-bant .ub-ic:has(a:nth-of-type(9)) a{padding:0 8px;font-size:17px}}@media (min-width:1100px) and (max-width:1179px){#ust-bant .ub-ic:has(a:nth-of-type(9)) a{padding:0 6px}}" +
    "@media (min-width:1366px){#ust-bant .ub-ic:has(a[href*=liseni]):has(a:nth-of-type(9)) a{padding:0 8px}}@media (min-width:1100px) and (max-width:1179px){#ust-bant .ub-ic:has(a[href*=liseni]):has(a:nth-of-type(9)) a{padding:0 4px}}" + // LGS araç adları daha uzun, sekizi de sığsın
    // 2027-01-01: LGS'de araç dokuz oldu (Kat Kat Matematik); en dar PC'de iki uzun ad iki satıra iner, hiçbir ad gizlenmez
    "@media (min-width:1366px) and (max-width:1599px){#ust-bant .ub-ic:has(a:nth-of-type(10)):has(a[href*=liseni]) a{padding:0 7px;font-size:17px}}" +
    "@media (min-width:1280px) and (max-width:1439px){#ust-bant .ub-ic:has(a:nth-of-type(10)):has(a[href*=liseni]) a{padding:0 6px;font-size:17px}#ust-bant .ub-ic:has(a:nth-of-type(10)):has(a[href*=liseni]){gap:0;padding:0 8px}}" +
    "@media (min-width:1280px) and (max-width:1365px){#ust-bant .ub-ic:has(a:nth-of-type(10)):has(a[href*=liseni]) .ub-ev span{display:none}}" +
    "@media (min-width:1100px) and (max-width:1279px){#ust-bant .ub-ic:has(a:nth-of-type(10)):has(a[href*=liseni]) a{padding:0 4px}}" +
    "@media (min-width:1100px) and (max-width:1219px){#ust-bant .ub-ic:has(a:nth-of-type(10)):has(a[href*=liseni]) :is(a[href*=ucretsiz],a[href*=yabanci]){box-sizing:content-box;width:6.1em;height:38px;font-size:16px;line-height:17px;white-space:normal}}";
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
      if (!gm.matches || tb.hasAttribute("data-kayar")) { tb.classList.remove("dar"); html.style.setProperty("--tai-bas-h", "0px"); return; }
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
  nav.setAttribute("aria-label", "Menü");
  // solda logo (ana sayfaya götürür); "Ana Sayfa" düğmesi de kalır
  var logo = document.createElement("a"); logo.className = "umut-logo"; logo.href = "/"; logo.setAttribute("aria-label", "TaiFA ana sayfa");
  var li = document.createElement("img"); li.src = html.getAttribute("data-tema") === "koyu" ? "/gorsel/logo-koyu.png" : "/gorsel/logo.png"; li.alt = "TaiFA"; li.width = 103; li.height = 34; logo.appendChild(li); nav.appendChild(logo);
  // 2026-12-23 (kullanıcı, görselle onayladı) PC üst bandı: sol menünün yerine iki satır, üstte sabit. Üst satır: logo, seçilen sınıf, herkese açık araçlar, hesap.
  // Alt satır: yalnız seçilen sınıfın araçları. Seçim "taifaSinif" = { l: ["8","10"], a: "8" }, yalnız bu cihazda. Sayfalar kilitlenmez: başka sınıfın sayfası da açılır.
  // Telefon ve tablet bandı (#umut-modul-nav) aynı seçimi kullanır. Taslak: belgeler/arayuz_onerisi/ust_bant_2026-12-23/
  var dar = function () { nav.classList.remove("tb-dar"); var hs = nav.querySelector("#umut-hesap"); if (nav.scrollWidth > nav.clientWidth || (hs && hs.getBoundingClientRect().right > nav.clientWidth - 8)) nav.classList.add("tb-dar"); }; // sığmazsa hesap düğmesi yalnız simge
  var bant = document.createElement("nav"); bant.id = "ust-bant"; bant.setAttribute("aria-label", "Menü");
  (function () {
    var HEPSI = ["5", "6", "7", "8", "9", "10", "11", "12"], EN_COK = 4, sonL = "";
    var ad = function (n, kisa) { return n === "8" ? "LGS" : n === "12" ? "YKS" : kisa ? n : n + ". sınıf"; };
    var oku = function () { var v = null; try { v = JSON.parse(localStorage.getItem("taifaSinif")); } catch (e) {}
      var l = v && Array.isArray(v.l) ? HEPSI.filter(function (n) { return v.l.indexOf(n) >= 0; }).slice(0, EN_COK) : [];
      return { l: l, a: v && (v.a === "" || HEPSI.indexOf(v.a) >= 0) ? v.a : l[0] || "" }; }; // l = kendi sınıfları, a = açık olan ("" = Hepsi); a, l dışında da olabilir
    // 2026-12-23 (giriş soruları): iki çocuklu veli sınıf yerine çocuğunun adını görür ("Ece · LGS"); yalnız iki sınıf varken, sığsın diye kısa
    var cocuk = function (n) { var k = null; try { k = JSON.parse(localStorage.getItem("taifaKim")); } catch (e) {}
      if (!k || k.r === "ogretmen" || !Array.isArray(k.o) || k.o.length < 2) return "";
      var t = k.o.filter(function (o) { return (o.s === "m" ? "12" : o.s) === n; }).map(function (o) { return String(o.ad || "").split(" ")[0]; }).filter(Boolean).join(", ");
      return t.length > 16 ? "" : t; };
    var yaz = function (l, a) { l = HEPSI.filter(function (n) { return l.indexOf(n) >= 0; }); try { localStorage.setItem("taifaSinif", JSON.stringify({ l: l, a: a })); } catch (e) {} };
    // açık sınıfı yazar; birden çok sınıf seçmiş velinin ya da öğretmenin listesi (l) buna hiç karışmaz
    var sakla = function (n) { var S = oku(); yaz(S.l.length > 1 ? S.l : n ? [n] : [], n); };
    window.TAI_COCUK = function (n) { return cocuk(n); };
    var DIYEZ = ["/ucretsiz-kaynaklar.html", "/oyss.html", "/yillik-plan.html"];
    // açık sayfa hangi sınıfın? ("" = herkesin)
    var sayfaninki = function () {
      if (/^\/(lgs-|ozel-yabanci)/.test(yol)) return "8";
      if (/^\/yks-/.test(yol)) return "12";
      var n = "";
      if (yol === "/karnemi-analiz-et.html") { var s = new URLSearchParams(location.search); n = s.get("sinav") === "lgs" ? "8" : s.get("sinav") === "yks" ? "12" : s.get("sinif") || ""; }
      else if (DIYEZ.indexOf(yol) >= 0) n = location.hash === "#dyk" ? "12" : location.hash.slice(1).split("/")[0] || (yol === "/yillik-plan.html" ? "8" : ""); // yıllık plan sınıfsız adreste 8 ile açılır
      return HEPSI.indexOf(n) >= 0 ? n : "";
    };
    var araclar = function (n) {
      if (n === "8") return MODULLER.filter(function (m) { return m.ad === "LGS"; })[0].alt.slice(0, -1).concat([["/oyss.html?yazili=2#8", "Yazılı Senaryoları"], ["/ucretsiz-kaynaklar.html#8", "Ücretsiz MEB Kaynakları"]]);
      if (n === "12") { var y = MODULLER.filter(function (m) { return m.ad === "YKS"; })[0].alt.slice(); y.splice(y.length - 1, 0, ["/oyss.html?yazili=2#12", "Yazılı Senaryoları"]); return y; } // 12. sınıfın yalnız 2. yazılı dosyaları var
      return [0, 1, 3, 2].map(function (i) { return [SINIF_BAG[i][0] + n, SINIF_BAG[i][1]]; });
    };
    var e = function (t, c, y) { var x = document.createElement(t); if (c) x.className = c; if (y) x.textContent = y; if (t === "button") x.type = "button"; return x; };
    var ic = e("div", "ub-ust"), sol = e("div", "ub-sinif"), sag = e("div", "ub-sag"), alt = e("div", "ub-alt"), altIc = e("div", "ub-ic");
    var lg = e("a", "ub-logo"); lg.href = "/"; lg.setAttribute("aria-label", "TaiFA ana sayfa"); lg.appendChild(li.cloneNode()); ic.appendChild(lg);
    var netA = function () { var a = e("a", "", "Üniversite " + NETLER[1]); a.href = NETLER[0]; a.title = NETLER[2]; return a; }, ubNet = netA(); // sınıf seçilmemişken "bölüm"ün ne olduğu belli değil: başına Üniversite yazılır
    HERKES.forEach(function (m) { var a = e("a", "", m[1]); a.href = m[0];
      if (yol === m[0]) a.setAttribute("aria-current", "page"); sag.appendChild(a); });
    sag.appendChild(ubNet); ic.appendChild(sol); ic.appendChild(sag); alt.appendChild(altIc); bant.appendChild(ic); bant.appendChild(alt);

    // 2026-12-23 (kullanıcı: "değiştirdiğimde hiçbir şey değişmemiş gibi görünüyor"): sınıf değişince sayfa da değişir.
    // Aynı aracın o sınıfa ait sayfası açılır (LGS Puan → YKS Puan); o sınıfta yoksa ana sayfa o sınıfın araçlarıyla gelir.
    var karsiligi = function (n) {
      if (yol === "/karnemi-analiz-et.html") return yol + (n === "8" ? "?sinav=lgs" : n === "12" ? "?sinav=yks" : "?sinif=" + n);
      if (yol === "/oyss.html") return n === "12" ? "/oyss.html?yazili=2#12" : yol + location.search + "#" + n;
      if (DIYEZ.indexOf(yol) >= 0) return yol + "#" + n;
      var es = { "8": ["/yks-", "/lgs-"], "12": ["/lgs-", "/yks-"] }[n];
      var h = es && yol.indexOf(es[0]) === 0 ? es[1] + yol.slice(5) : ""; // 2026-12-27: karşılığı o sınıfın araçlarında yoksa (Bölüm Netleri'nin LGS'si) ana sayfa açılır
      return h && araclar(n).some(function (m) { return m[0].split(/[?#]/)[0] === h; }) ? h : "/#sinif-" + n;
    };
    var genisMi = function () { return window.matchMedia(GENIS).matches; };
    var gec = function (n) {
      var p = sayfaninki(); 
      if (yol === "/") { sakla(n); ciz(); return; }
      if (p === n) { sakla(n); ciz(); return; }
      if (!p && genisMi() && DIYEZ.indexOf(yol) < 0 && yol !== "/karnemi-analiz-et.html") { sakla(n); ciz(); return; } // ortak sayfa (Okuma Antrenmanı, Rengini Bul…): yerinde kalır, yalnız araç satırı değişir
      if (yol === "/karnemi-analiz-et.html") { try { sessionStorage.removeItem("karneAcikAnaliz"); } catch (x) {} } // açık analiz yeni sınıfta kendiliğinden geri gelmesin (denemeler kayıtlı kalır)
      var h = karsiligi(n), u = new URL(h, location.href);
      if (h.charAt(1) === "#" && p) { var m = araclar(p).filter(function (x) { return x[0].split("?")[0].split("#")[0] === yol; })[0]; if (m) try { sessionStorage.setItem("taifaYok", JSON.stringify({ n: n, ad: m[1] })); } catch (x) {} } // ana sayfa sebebini söyler
      sakla(n);
      if (u.pathname === location.pathname && u.search === location.search) { location.hash = n; ciz(); window.scrollTo(0, 0); } else location.href = h;
    };
    // Hepsi: seçim yok. Ortak sayfada yerinde kalır, sınıfın sayfasında ana sayfaya döner. Telefondaki "Seçimi kaldır" listeyi de boşaltır.
    var kaldir = function (tam) { var p = sayfaninki(); if (tam === true) yaz([], ""); else sakla(""); if (yol !== "/" && (p || !genisMi() || DIYEZ.indexOf(yol) >= 0 || yol === "/karnemi-analiz-et.html")) { location.href = "/"; return; } ciz(); };
    var DUG = {}, dugKur = function (n, y) { var b = e("button", "ub-d", y); DUG[n] = b; b.addEventListener("click", function () { if (n === aktif()) return; if (n) gec(n); else kaldir(); }); sol.appendChild(b); };
    sol.setAttribute("role", "group"); sol.setAttribute("aria-label", "Sınıfın"); dugKur("", "Hepsi");
    HEPSI.forEach(function (n, i) { if (i === 4) sol.appendChild(e("i")); dugKur(n, ad(n, true)); });
    // 2026-12-25: ana sayfada sınıf bantta değil sayfada seçilir; bir sınıf ekranı açıkken aynı yerde "Ana sayfa" durur
    var EV = "<svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 11l8-7 8 7v9h-5v-6H9v6H4z\"/></svg><span>Ana sayfa</span>", evd = e("button", "ub-d ub-eve"); evd.innerHTML = EV; evd.addEventListener("click", function () { if (window.TAI_MSU_KAPA) window.TAI_MSU_KAPA(); kaldir(); window.scrollTo(0, 0); });
    if (yol === "/") { Object.keys(DUG).forEach(function (x) { DUG[x].hidden = true; }); sol.querySelector("i").hidden = true; sol.appendChild(evd); }
    // ---------- telefon ve tablet: tek sıralık bant (#umut-modul-nav) ve alttan açılan iki pencere ----------
    var sd = e("button", "tb-d tb-s"), md = e("button", "tb-d", "Menü"), tp = null;
    [sd, md].forEach(function (b) { b.setAttribute("aria-haspopup", "dialog"); nav.appendChild(b); });
    // Pencerenin yazı tipi (Source Sans 3): yalnız telefonda, sayfada yoksa bir kez istenir. Pencere hangi yazıyla açıldıysa kapanana kadar öyle kalır, sıçramaz.
    var yzHazir = false, yzIste = function () {
      if (yzHazir || !document.fonts || !document.fonts.load || !window.matchMedia(TEL).matches) return;
      var bak = function () { Promise.all(["400", "500"].map(function (k) { return document.fonts.load(k + " 18px 'Source Sans 3'", "Aığş"); })).then(function (r) { yzHazir = r[0].length > 0 && r[1].length > 0; }, function () {}); };
      if (document.querySelector("link[href*='Source+Sans+3']")) { bak(); return; }
      var l = e("link"); l.rel = "stylesheet"; l.onload = bak; l.href = "https://fonts.googleapis.com/css2?family=Source+Sans+3:wght@400;500&display=swap"; document.head.appendChild(l);
    };
    if (document.readyState === "complete") yzIste(); else window.addEventListener("load", yzIste);
    if (window.matchMedia(TEL).addEventListener) window.matchMedia(TEL).addEventListener("change", yzIste);
    var pencere = function (ad, donus) {
      var p = e("dialog", "tb-p"), bs = e("div", "tb-bas"), h = e("h2", "", ad), x = e("button", "tb-x", "×"); h.id = "tb-ad"; h.tabIndex = -1; p.setAttribute("aria-labelledby", "tb-ad"); x.setAttribute("aria-label", "Kapat");
      bs.appendChild(h); bs.appendChild(x); p.appendChild(bs); x.addEventListener("click", function () { p.kapat(); });
      p.addEventListener("click", function (o) { if (o.target === p) { var r = p.getBoundingClientRect(); if (o.clientY < r.top || o.clientY > r.bottom || o.clientX < r.left || o.clientX > r.right) p.kapat(); } }); // perdeye basınca kapanır
      // kapanış aynı anda biter (tarayıcının "close" olayı geç gelebiliyor): menüden açılan üyelik penceresi bunun üstüne binmesin
      var acik = true; p.kapat = function () { if (!acik) return; acik = false; if (p.open && p.close) p.close(); p.remove(); tp = null; html.style.overflow = ""; donus.focus({ preventScroll: true }); };
      p.addEventListener("cancel", function (o) { o.preventDefault(); p.kapat(); }); p.addEventListener("close", p.kapat);
      p.goster = function () { if (yzHazir) p.classList.add("tb-ss"); document.body.appendChild(p); html.style.overflow = "hidden"; tp = p; if (p.showModal) p.showModal(); else p.setAttribute("open", ""); h.focus({ preventScroll: true }); };
      return p;
    };
    var sinifPen = function () {
      var S = oku(), a = aktif(), secili = S.l.length > 1 ? S.l.slice() : a ? [a] : [], cok = secili.length > 1, p = pencere("Hangi sınıf?", sd), D = [];
      var kutu = function (kap, n, ic) { var b = e("button", "tb-k"); b.innerHTML = ic; if (ic === n) b.setAttribute("aria-label", ad(n)); b.addEventListener("click", function () {
        if (!cok) { p.kapat(); yaz([n], n); gec(n); return; }
        var i = secili.indexOf(n); if (i >= 0) secili.splice(i, 1); else secili.push(n); tazele(); }); kap.appendChild(b); D.push([n, b]); };
      if (S.l.length > 1) { var g = e("div", "tb-l"); g.style.marginBottom = "14px"; S.l.forEach(function (n) { var c = cocuk(n), b = e("button", "", (c ? c + " · " : "") + ad(n)); if (n === a) b.setAttribute("aria-current", "true"); b.addEventListener("click", function () { p.kapat(); if (n !== aktif()) gec(n); }); g.appendChild(b); }); p.appendChild(g); }
      var iki = e("div", "tb-iki"), uc = e("div", "tb-uc"); kutu(iki, "8", "<b>LGS</b><small>8. sınıf</small>"); kutu(iki, "12", "<b>YKS</b><small>12. sınıf ve mezun</small>");
      ["5", "6", "7", "9", "10", "11"].forEach(function (n) { kutu(uc, n, n); });
      var et = e("label", "tb-cok"), on = e("input"), not = e("p", "tb-not", "En çok " + EN_COK + " sınıf seçebilirsin."), tm = e("button", "tb-tm", "Tamam"), kl = e("button", "tb-kl", "Seçimi kaldır");
      on.type = "checkbox"; on.checked = cok; et.appendChild(on); et.appendChild(document.createTextNode("Birden çok sınıf seçmek istiyorum")); kl.hidden = !a && S.l.length < 2;
      var tazele = function () { D.forEach(function (x) { var v = secili.indexOf(x[0]) >= 0; x[1].setAttribute("aria-pressed", v ? "true" : "false"); x[1].disabled = cok && !v && secili.length >= EN_COK; }); not.hidden = !(cok && secili.length >= EN_COK); tm.hidden = !cok; tm.disabled = !secili.length; };
      on.addEventListener("change", function () { cok = on.checked; if (!cok) secili = secili.slice(0, 1); tazele(); });
      tm.addEventListener("click", function () { var n = secili.indexOf(aktif()) >= 0 ? aktif() : HEPSI.filter(function (x) { return secili.indexOf(x) >= 0; })[0]; p.kapat(); yaz(secili, n); gec(n); });
      kl.addEventListener("click", function () { p.kapat(); kaldir(true); });
      [iki, uc, et, not, tm, kl].forEach(function (x) { p.appendChild(x); }); tazele(); p.goster();
    };
    var evBag = function (n, c) { var a = e("a", c); a.href = "/#sinif-" + n; a.appendChild(e("span", "", (cocuk(n) ? cocuk(n) + " · " : "") + ad(n) + " sayfası")); a.insertAdjacentHTML("afterbegin", '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/></svg>'); return a; };
    // telefon ve tablet: sağ kenardaki ince renkli şerit (TaiCubuk, dosyanın başında). Ana sayfada yok, araçlar zaten orada
    var RENK = [["Karnemi", "karne", "M5 3h14v18H5zM9 8h6M9 12h6M9 16h3"], ["Konu", "konu", "M4 5h16v14H4zM4 10h16M10 5v14"], ["Puan", "puan", "M4 19V11M10 19V5M16 19v-6M21 19H3"], ["Tercih", "tercih", "M9 6h11M9 12h11M9 18h11M4 6l1 1 1.6-2M4 12l1 1 1.6-2M4 18l1 1 1.6-2"], ["Bölüm", "net", "M12 6a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM12 13V9M4 5l1.4 1.4M20 5l-1.4 1.4M12 2v1"], ["Özel", "ozel", "M3 20h18M5 20V9l7-5 7 5v11M10 20v-5h4v5"], ["Yazılı", "yazili", "M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5"], ["Ücretsiz", "kaynak", "M12 6c-2-1.6-5-2-8-2v14c3 0 6 .4 8 2 2-1.6 5-2 8-2V4c-3 0-6 .4-8 2zM12 6v14"], ["MEB", "plan", "M5 5h14v15H5zM5 10h14M9 3v4M15 3v4"], ["Liseni", "oyun", "M12 2.5c2.6 1.8 4 4.4 4 7.5V16H8v-6c0-3.1 1.4-5.7 4-7.5zM8 12l-3.5 4v3L8 17.5M16 12l3.5 4v3L16 17.5M12 8v2.5M10.5 19v2.5M13.5 19v2.5"], ["Kat Kat", "kule", "M6 21V4h12v17M3 21h18M6 10h12M6 15h12"]];
    var cubukCiz = function (n) { if (yol === "/" || !n) { window.TaiCubuk([]); return; } var p0 = sayfaninki();
      window.TaiCubuk([{ ad: ad(n) + " sayfası", adres: "/#sinif-" + n, simge: "M4 11l8-7 8 7v9h-5v-6H9v6H4z", renk: "ev" }].concat(araclar(n).map(function (m) { var r = RENK.filter(function (x) { return m[1].indexOf(x[0]) === 0; })[0] || RENK[7];
        return { ad: m[1], adres: m[0], simge: r[2], renk: r[1], simdi: m[0].split(/[?#]/)[0] === yol && (!p0 || p0 === n) }; }))); };
    var menuPen = function () {
      var n = aktif(), p0 = sayfaninki(), ana = yol === "/", p = pencere(n && !ana ? ad(n) + " araçların" : "Menü", md), ek = e("div", "tb-l");
      var dug = function (y, f) { var b = e("button", "", y); b.addEventListener("click", function () { p.kapat(); f(); }); ek.appendChild(b); };
      if (n && !ana) { var l = e("div", "tb-l"), ev = evBag(n, ""); ev.addEventListener("click", function () { p.kapat(); }); l.appendChild(ev); araclar(n).forEach(function (m) { var a = e("a", "", m[1]); a.href = m[0]; if (m[0].split(/[?#]/)[0] === yol && (!p0 || p0 === n)) a.setAttribute("aria-current", "page"); a.addEventListener("click", function () { p.kapat(); }); l.appendChild(a); }); p.appendChild(l); p.appendChild(e("h3", "", "Her sınıf için")); } // ana sayfada araçlar zaten sayfada
      if (!n && !ana) dug("Sınıfını seç", sinifPen);
      HERKES.concat(n ? [] : [NETLER]).forEach(function (m) { var a = e("a", "", m[2] ? "" : m[1]); if (m[2]) { var y = e("span", "tb-acik"); y.appendChild(e("span", "", m[1])); y.appendChild(e("small", "", m[2])); a.appendChild(y); } a.href = m[0]; if (yol === m[0]) a.setAttribute("aria-current", "page"); a.addEventListener("click", function () { p.kapat(); }); ek.appendChild(a); });
      if (!hd.classList.contains("girildi")) dug("Üye ol / Giriş yap", function () { hd.click(); });
      p.appendChild(ek); p.goster();
    };
    sd.addEventListener("click", function () { if (yol === "/") { if (window.TAI_MSU_KAPA) window.TAI_MSU_KAPA(); kaldir(); window.scrollTo(0, 0); } else sinifPen(); }); md.addEventListener("click", menuPen);
    if (window.matchMedia(GENIS).addEventListener) window.matchMedia(GENIS).addEventListener("change", function () { if (tp) tp.kapat(); });
    var telCiz = function (n) { cubukCiz(n); if (n) nav.setAttribute("data-sinif", n); else nav.removeAttribute("data-sinif"); sd.textContent = n ? ad(n) : "Sınıf seç"; sd.classList.toggle("var", !!n); sd.setAttribute("aria-label", n ? ad(n) + ", sınıfı değiştir" : "Sınıf seç"); if (yol === "/") window.TAI_EV(n); };
    window.TAI_EV = function (n) { if (yol === "/") { sd.hidden = !n; evd.hidden = !n; if (n) { sd.innerHTML = EV; sd.classList.add("tb-eve"); sd.removeAttribute("aria-haspopup"); sd.setAttribute("aria-label", "Ana sayfa, bütün sınıflar"); } if (!window.matchMedia(GENIS).matches) dar(); } };
    // bant hep açık sayfanın sınıfını söyler; sınıfı olmayan sayfada (ana sayfa, ortak sayfalar) son seçilen
    var aktif = function () { return sayfaninki() || oku().a; };
    // sayfaya varış (açılış, geri tuşu, sayfanın kendi sınıf düğmesi): açık sınıf kayda geçer. Başkasının karnesi açılırken geçmez.
    var varis = function (geri, ilk) {
      var h = { "#lgs": "8", "#yks": "12", "#mufredat": "8", "#mufredat-yks": "12" }[location.hash] || (/^#sinif-(5|6|7|8|9|10|11|12)$/.exec(location.hash) || [])[1], p = sayfaninki(), s = history.state;
      if (yol === "/" && h) { sakla(h); if (location.hash.indexOf("#mufredat") < 0) try { history.replaceState(s, "", location.pathname + location.search); } catch (x) {} }
      else if (yol === "/" && geri && s && typeof s.sinif === "string") sakla(s.sinif); // geri tuşu ve yenileme (kullanıcı, 2027-01-02): ana sayfa bırakıldığı gibi gelir
      else if (yol === "/") { if (ilk && oku().a) yaz(oku().l, ""); } // 2026-12-25 (kullanıcı): siteye her gelişte ana sayfa baştan açılır, son seçilen sınıf geri gelmez
      else if (p && location.search.indexOf("ogretmen=") < 0 && location.search.indexOf("kod=") < 0 && oku().a !== p) sakla(p);
    };
    var ciz = function () {
      var S = oku(), n = aktif(), p = sayfaninki(); sonL = S.l.join(); altIc.textContent = "";
      ubNet.style.display = yol === "/" && !n ? "" : "none"; bant.classList.toggle("ub-ana", yol === "/"); bant.setAttribute("data-sinif", n);
      Object.keys(DUG).forEach(function (x) { var c = x && cocuk(x), y = x ? (c ? c + ", " : "") + ad(x) : "Hepsi, bütün sınıflar"; DUG[x].setAttribute("aria-pressed", x === n ? "true" : "false"); DUG[x].setAttribute("aria-label", y); DUG[x].title = c ? y : ""; DUG[x].classList.toggle("kendi", S.l.length > 1 && S.l.indexOf(x) >= 0); });
      if (yol === "/") { try { history.replaceState(Object.assign({}, history.state, { sinif: n }), ""); } catch (x) {} }
      else if (!n) altIc.appendChild(e("span", "ub-soz", "Sınıfını seç, araçların burada görünsün.")), altIc.appendChild(netA());
      else {
        var ev = evBag(n, "ub-ev"); ev.setAttribute("aria-label", ad(n) + " sayfası"); ev.title = ad(n) + " sayfası"; altIc.appendChild(ev);
        araclar(n).forEach(function (m) { var a = e("a", "", m[1]); a.href = m[0]; if (m[0].split("?")[0].split("#")[0] === yol && (!p || p === n)) a.setAttribute("aria-current", "page"); altIc.appendChild(a); });
      }
      telCiz(n); boy(); window.TAI_SINIF = n; window.dispatchEvent(new Event("taifa-sinif"));
    };
    var boy = function () { if (!window.matchMedia(GENIS).matches) dar(); else if (bant.parentNode) html.style.setProperty("--umut-nav-h", bant.offsetHeight + "px"); };
    window.addEventListener("hashchange", function () { varis(); ciz(); });
    window.addEventListener("pageshow", function (o) { if (o.persisted) { varis(true); ciz(); } }); // geri tuşu sayfayı bellekten getirdi
    window.addEventListener("taifa-kim", function () { ciz(); });
    window.addEventListener("storage", function (o) { if (o.key !== "taifaSinif") return; var y = oku().l.join(); if (y !== sonL) ciz(); }); // başka sekmede sınıf listesi değiştiyse; yalnız etkin sınıf değiştiyse dokunma (iki sekme birbirinin üstüne yazmasın)
    window.TAI_SINIF_SEC = function (n) { if (!n) { kaldir(); return; } if (genisMi()) sakla(n); else yaz([n], n); gec(n); sd.focus({ preventScroll: true }); }; // ana sayfadaki sınıf kartları
    bant.sag = sag; bant.araclar = araclar; bant.herkes = HERKES; bant.logo = lg.firstChild; var gz = performance.getEntriesByType && performance.getEntriesByType("navigation")[0]; varis(gz && (gz.type === "back_forward" || gz.type === "reload"), true); ciz();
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
      tema = k ? "koyu" : "acik"; try { localStorage.setItem("taiTema", tema); } catch (x) {}
      etiket(); });
    nav.appendChild(td);
    // pencere daralınca açık renge, genişleyince seçilen renge döner
    window.matchMedia(GENIS).addEventListener("change", function (e) { var k = e.matches && tema === "koyu";
      if (k) html.setAttribute("data-tema", "koyu"); else html.removeAttribute("data-tema");
      li.src = bant.logo.src = k ? "/gorsel/logo-koyu.png" : "/gorsel/logo.png"; etiket(); });
  }
  nav.appendChild(hd);
  if (!document.querySelector("script[src='/hesap.js']")) { var hs = document.createElement("script"); hs.src = "/hesap.js"; hs.async = true; (document.head || html).appendChild(hs); }

  // Menü sayfa gövdesinin (body) hemen üstüne konur: sayfanın kendi düzeni menüyü etkilemez
  html.insertBefore(nav, document.body);
  html.insertBefore(bant, document.body);

  var genis = window.matchMedia ? window.matchMedia(GENIS) : { matches: false };
  // hesap ve tema düğmesi tektir: PC'de üst banda, telefon ve tablette şeride geçer
  var yerles = function () { var y = genis.matches ? bant.sag : nav, t = document.getElementById("tai-tema") || td, k = document.getElementById("umut-kutu");
    if (hd.parentNode === y) return; if (k) y.appendChild(k); if (t) y.appendChild(t); y.appendChild(hd); };
  function olc() {
    yerles(); if (!genis.matches) dar();
    html.style.setProperty("--umut-nav-h", (genis.matches ? bant : nav).offsetHeight + "px");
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
  (document.head || html).appendChild(ekle("style", { textContent: "button.tai-gb{font:700 17px/1.2 'Onest','Segoe UI',system-ui,sans-serif;min-height:48px;padding:11px 22px;margin:0 0 12px;border:2px solid #FF7A00;border-radius:12px;background:transparent;color:#0B1F44;cursor:pointer}html[data-tema=koyu] button.tai-gb{color:#F1F4FA}button.tai-gb:hover{background:#FF7A00;color:#0B1F44}button.tai-gb:focus-visible{outline:3px solid #FF7A00;outline-offset:2px}@media print{button.tai-gb{display:none}}" +
    "@media(min-width:1100px){html button.tai-gb{min-height:48px;padding:0 24px;border:0;border-radius:16px;background:#D6E2F6;color:#0B1F44;font:500 18px/1.2 'Source Sans 3','TaiFA Yedek','Segoe UI',sans-serif;letter-spacing:0}html button.tai-gb:hover{background:#C6D6F0;color:#0B1F44}html button.tai-gb:focus-visible{outline:2.5px solid #0B1F44;outline-offset:2px}" +
    "html[data-tema=koyu] button.tai-gb{background:#2F4E82;color:#F1F4FA}html[data-tema=koyu] button.tai-gb:hover{background:#3C5F9B;color:#F1F4FA}html[data-tema=koyu] button.tai-gb:focus-visible{outline-color:#FF8A1F}" +
    "html nav.tai-alt,html nav.tai-alt .tai-il{font:400 18px/1.6 'Source Sans 3','TaiFA Yedek','Segoe UI',sans-serif;letter-spacing:0}html nav.tai-alt a,html nav.tai-alt .tai-il a{font-size:18px;font-weight:400;text-decoration-thickness:1px}}" }));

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
/* DUYURU-BAS */
/* Ana sayfanın en üstündeki duyuru alanı (2026-12-26): Kat Kat Matematik (biçimi index.html "duy-kule" stilinde), Liseni Bul, Bölüm Netleri ve OYSS afişi aynı yerde sırayla akar (PC ve tablet görünümü index.html "duyuru" stilinde); parmakla ya da noktalarla geçilir. Netler 2026 verisinden (ornek_ders.js). Düğmenin (.tkn) biçimi index.html'de, YKS kartıyla ortak. */
(function () {
  "use strict";
  var d = document, KAYIT = "taifaAfisKapali", AD = "bolumnet1", AL = "lisebul1", AK = "kule2", oku = ""; // çarpı yalnız o ziyarette kapatır, her yeni girişte geri gelir (kullanıcı, 2026-12-29)
  if (!/^\/(index\.html)?$/.test(location.pathname)) return;
  try { oku = sessionStorage.getItem(KAYIT) || ""; } catch (e) {}
  oku = oku.split(","); var nKap = oku.indexOf(AD) >= 0, lKap = oku.indexOf(AL) >= 0;
  // Liseni Bul haritasındaki üç lise: ad, 2026 taban puanı, ilin haritadaki yeri (%); puanlar lgs26.js'ten, yıl değişince yenilenir
  var LS = [["Kabataş Erkek Lisesi", "500,00", 17, 18.2], ["Ankara Fen Lisesi", "494,42", 36.5, 36.4], ["İzmir Fen Lisesi", "492,18", 6.4, 55.4]];
  // 2026'da bölüme giren bir aday AYT Matematik netini değiştirirse kalan derslerde gereken net (ornek_ders.js üretir)
  // [bölüm, adayın diploma notu, adayın neti, düğmenin kendi kendine döndüğü net, durak netleri, satırlar: ad, soru sayısı, her durakta gereken net]
  var P = [["Marmara Hukuk",89.6,24.75,34,[2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,24.75,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40],["TYT",120,[119.25,117.25,115,113,111,109,106.75,104.5,102,99.75,97.5,95,92.75,91.5,90,88.5,87.5,85.75,84.5,83.5,82.5,81.25,80.25,79.5,79.5,78.5,77.75,77,76.25,75.5,74.5,73.5,72.5,71.5,70.5,69.75,69.25,68.5,67.5,66.5]],["Edebiyat ve Sosyal",40,[40,40,40,40,40,40,40,40,40,40,40,40,40,39.75,39.25,39,38.5,38.25,38,37.5,36.75,36.25,35.75,35.25,35.25,34.5,33.75,33,32.25,31.5,31,30.5,29.75,29.25,28.5,27.75,27,26.25,25.75,25]]],
    ["Ege Tıp",95.7,36.75,31,[29,30,31,32,33,34,35,36,36.75,37,38,39,40],["TYT",120,[118.75,116.75,114.5,112.75,111.5,110.25,108.75,107.25,106.5,106.5,105.5,104.5,103.5]],["AYT Fen",40,[40,40,40,39.75,39.25,38.75,38.5,38,37.5,37.25,36.75,36,35.25]]],
    ["Ege Bilgisayar Mühendisliği",95.4,30.25,20,[10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,30.25,31,32,33,34,35,36,37,38,39,40],["TYT",120,[119.5,117.5,115.25,113.25,111.75,110.25,109,107.5,106.25,105.25,104,102.75,101.5,100.25,99.25,98.25,97.25,95.75,94.5,93.25,92.25,92.25,92.25,91.25,90.25,89.25,88.25,87.25,86.25,85.25,84.25,83.25]],["AYT Fen",40,[40,40,40,40,39.5,39,38.5,38,37.5,37,36.25,35.75,35.25,34.75,34,33.5,32.75,32.25,31.75,31.25,30.75,30.25,29.5,28.75,28.25,27.5,26.75,26.25,25.5,24.75,24.25,23.5]]]];
  var B = "'Bricolage Grotesque',Onest,sans-serif", css =
    "#duy{position:relative;z-index:1;overflow:hidden;background:#0B1F44}#duy[hidden]{display:none}#duy *{box-sizing:border-box}#dy-r{display:flex;transition:transform .65s cubic-bezier(.3,.8,.3,1)}#dy-r>*{flex:0 0 100%;min-width:0}" +
    "#dy-r>#afis{display:flex;align-items:center;padding-bottom:26px}#dy-r>#afis>.a-ic{flex:1 1 auto;width:100%}#dy-r>#afis .a-kap{top:-6px}" +
    "#duy .d-nk{position:absolute;z-index:5;left:50%;bottom:0;display:flex;transform:translateX(-50%);color:#fff}#duy .d-nk.a{color:#0B1F44}#duy .d-nk button{width:44px;height:44px;padding:14px 0 0;border:0;background:none;color:inherit;cursor:pointer}#duy .d-nk button::before{content:'';display:block;width:12px;height:12px;margin:auto;border:2px solid;border-radius:6px;transition:width .3s}#duy .d-nk .on::before{width:32px;background:currentColor}" +
    ".m-bas,.m-or,.m-tai{display:none}#nba{position:relative;display:flex;background:#0B1F44;color:#fff;font-family:Onest,system-ui,sans-serif}html[data-tema=koyu] #nba{background:#122749}" +
    "#nba .n-ic{flex:1;display:grid;grid-template:'k k' auto 'c c' auto 's s' auto 'n d' 1fr 'f d' auto 'g d' 1fr/minmax(0,1fr) auto;align-content:center;width:100%;max-width:1180px;margin:0 auto;padding:13px 16px 35px}" +
    "#nba h2{grid-area:k;margin:0 0 14px;padding-right:30px;font:800 clamp(29px,8.4vw,34px)/1.03 " + B + ";letter-spacing:-.035em;color:#fff;text-wrap:balance}#nba h2 b{font-size:1.4em;line-height:0;letter-spacing:-.045em;color:#FF7A00}@media(max-width:759px){#nba h2{margin-bottom:9px;padding:5px 0 0}#nba h2 b{font-size:1.32em}}" +
    // ışıklı cam: üç dalga, tek ibre
    "#nba .n-cam{--e:88px;--g:92px;--b:16px;--cm:radial-gradient(56% 130% at 50% 60%,#fff 26%,#FFEBD6 68%,#FFD2A1 100%);z-index:0;grid-area:c;position:relative;margin:0 -16px;padding:9px var(--b) 7px;color:#0B1F44;border:solid transparent;border-width:4px 0;background:var(--cm) padding-box,linear-gradient(90deg,#22417A,#6F8DC4 18%,#2A4A86 36%,#8FA9D8 55%,#22417A 74%,#5E80BC 90%,#22417A) border-box}" +
    "#nba .n-cam p{margin:0;font-size:17px;line-height:1.2}#nba .n-cam .n-bol{font-size:19px;font-weight:700;white-space:nowrap}#nba .n-tam{display:none}#nba .n-bl{position:relative;margin-top:6px}#nba .n-st{display:grid;grid-template-columns:var(--e) minmax(0,1fr) var(--g);align-items:center;height:39px;border-top:1px solid #0B1F4426}#nba .n-st span{font-size:16px;font-weight:600;line-height:1.05}#nba .n-st b{text-align:right;font:800 27px/1 " + B + ";letter-spacing:-.03em;font-variant-numeric:tabular-nums}" +
    "#nba .n-bn{position:relative;height:100%;overflow:hidden;-webkit-mask:linear-gradient(90deg,transparent,#000 22%,#000 78%,transparent);mask:linear-gradient(90deg,transparent,#000 22%,#000 78%,transparent)}#nba .n-bn div{position:absolute;left:50%;top:0;bottom:0;will-change:transform;background:repeating-linear-gradient(90deg,#0B1F44 0 2px,transparent 2px calc(var(--p)*5)) -1px 100%/100% 14px no-repeat,repeating-linear-gradient(90deg,#0B1F4490 0 1px,transparent 1px var(--p)) 0 100%/100% 8px no-repeat}#nba .n-bn i{position:absolute;top:5px;transform:translateX(-50%);padding:0 2px;border-radius:4px;background:#FFFAF4;font:600 16px/1 Onest,sans-serif}" +
    "#nba .n-ib{position:absolute;z-index:-1;top:0;bottom:-7px;left:calc(var(--e) + (100% - var(--e) - var(--g))/2 - 1.5px);width:3px;background:#FF7A00}" +
    "#nba .n-yz{display:contents}#nba .n-yz p{margin:0;font-size:17px;line-height:1.2}#nba .n-yz .n-ds{grid-area:s;margin-top:10px;font-weight:600}#nba .n-yz .n-not{grid-area:n;align-self:end;font-size:21px;font-weight:700;white-space:nowrap}#nba .n-not b{font:800 50px/.95 " + B + ";letter-spacing:-.045em;font-variant-numeric:tabular-nums}#nba .n-yz .n-dar{grid-area:f;margin-top:4px;color:#D5DEEE;white-space:nowrap}#nba .n-dar b{display:block;color:#FF9A3D;font-size:20px;font-weight:700}" +
    "#nba .n-git{grid-area:g;justify-self:start;align-self:start;display:inline-flex;align-items:center;justify-content:center;min-height:48px;margin-top:8px;padding:0 17px;border-radius:999px;background:#FF7A00;color:#0B1F44;font-size:18px;font-weight:700;text-decoration:none;white-space:nowrap}#nba .n-git:hover{background:#FF962E}" +
    "#nba .tkn{--c:162px;grid-area:d;margin:6px -4px 0 0;cursor:grab;touch-action:pan-y;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}#nba .tkn:active{cursor:grabbing}" +
    "#duy a:focus-visible,#duy .d-nk button:focus-visible,#nba button:focus-visible{outline:3px solid currentColor;outline-offset:-3px}#nba .n-git:focus-visible{outline-color:#fff;outline-offset:3px}#nba .tkn:focus{outline:0}#nba .tkn:focus-visible{outline:3px solid #fff;outline-offset:2px;border-radius:50%}" +
    "#nba .n-kap{position:absolute;right:0;top:0;z-index:2;width:44px;height:44px;padding:11px;border:0;background:none;color:#fff;cursor:pointer}#nba .n-kap svg{display:block;fill:none;stroke:currentColor;stroke-width:2.6;stroke-linecap:round}" +
    "@media(max-width:699px){#dy-r>#afis h2{font-size:clamp(34px,10.6vw,44px);max-width:none;padding-right:34px}#dy-r>#afis .a-des{position:relative;right:auto;top:auto;width:112px;height:135px;margin:14px auto 0;left:-8px}#dy-r>#afis .a-sin{margin-top:18px}}" +
    "@media(max-width:359px){#nba .tkn{--c:146px}#nba .n-not b{font-size:42px}#nba .n-git{padding:0 12px;font-size:17px}#nba .n-cam .n-bol{font-size:17.5px}#nba .n-yz .n-ds{font-size:16px;letter-spacing:-.01em}}" +
    "@media(min-width:760px){#nba .n-ic{grid-template:'k k d' auto 's s d' auto 'n g d' auto 'c c c' auto/auto 1fr auto;column-gap:34px;padding:26px 32px 48px}#nba h2{margin:0;font-size:40px;padding:0}#nba .n-yz .n-ds{margin-top:8px;font-size:19px}#nba .n-yz .n-not{align-self:center}#nba .n-not b{display:inline-block;font-size:58px}#nba .n-dar{display:none}#nba .n-git{align-self:center;margin:0;min-height:56px;padding:0 26px;font-size:20px}#nba .tkn{--c:212px;margin:-6px 26px 14px 0}#nba .n-cam{--e:180px;--g:110px;--b:20px;display:grid;grid-template-columns:1fr auto;gap:0 20px;margin:0;padding:12px var(--b);border-width:5px;border-radius:14px}#nba .n-cam .n-bol{font-size:22px}#nba .n-cam .n-ust,#nba .n-cam .n-dn{font-size:clamp(17px,1.4vw,18px);white-space:nowrap}#nba .n-cam .n-ust{text-align:right}#nba .n-bol,#nba .n-bl,#nba .n-tam{grid-column:1/-1}#nba .n-ib{bottom:0}#nba .n-cam .n-tam{display:block;min-height:2.6em;padding-top:8px;border-top:1px solid #0B1F4426;font-size:19px;line-height:1.3}#nba .n-tam b{font-weight:700;color:#A84600}#nba .n-st span{font-size:18px}#nba .n-st b{font-size:32px}}" +
    "@media(min-width:1100px){#nba .n-ic{grid-template:'k d d' auto 'c d d' 1fr 'c s s' auto 'c n g' auto/minmax(0,1fr) auto auto;column-gap:30px;padding:28px 40px 48px}#nba h2{margin:0 0 18px;font-size:clamp(44px,3.95vw,52px)}#nba .tkn{--c:246px;margin:0 auto;align-self:center;justify-self:center}#nba .n-not b{min-width:2.05em;text-align:right}#nba .n-yz .n-ds{justify-self:center;margin:6px 0 4px;font-size:20px}#nba .n-git{justify-self:start;min-height:58px;padding:0 28px;font-size:21px}#nba .n-cam{--e:190px;--g:122px;--b:24px;align-self:stretch;align-content:center;border-radius:16px}#nba .n-st{height:50px}#nba .n-st b{font-size:36px}#nba .n-st span{font-size:20px}#nba .n-bn i{font-size:19px;top:6px}#nba .n-cam .n-bol{font-size:24px}#nba .n-kap{right:14px;top:8px}}" +
    "#lsb{position:relative;display:flex;color:#fff;font-family:'Source Sans 3','Segoe UI',sans-serif}#lsb .l-ic{position:relative;box-sizing:border-box;flex:1;min-height:314px;padding:44px 16px 18px}#lsb h2{position:relative;z-index:3;margin:0;font:500 27px/1.12 'Source Sans 3','Segoe UI',sans-serif;color:#fff;text-wrap:balance}#lsb h2 b{font-weight:500;color:#FFB366}#lsb .l-s{position:relative;z-index:3;margin:7px 0 0;font-size:16px;line-height:21px;color:#C9D6EE}#lsb .l-u{display:none}#lsb .l-hr{position:absolute;z-index:1;left:14px;top:128px;width:270px;aspect-ratio:1080/487;background:url(gorsel/duyuru-lise.webp) 0 0/100% 100% no-repeat}#lsb .l-n{position:absolute;left:calc(var(--x) + 13px);top:var(--y);transform:translateY(-50%);font-size:16px;line-height:1.2;white-space:nowrap;color:#fff;text-shadow:0 0 5px #0B1F44,0 0 2px #0B1F44}#lsb .l-n::before{content:'';position:absolute;left:-19px;top:50%;width:12px;height:12px;margin-top:-6px;border-radius:50%;background:#E30A17}#lsb .l-n b{margin-left:5px;font-size:18px;font-weight:500}#lsb .l-git{position:absolute;z-index:3;left:16px;bottom:18px;display:inline-flex;align-items:center;min-height:48px;padding:0 20px;border-radius:24px;background:#FF9A3D;color:#0B1F44;font-size:18px;font-weight:500;text-decoration:none;white-space:nowrap}#lsb .l-ad{position:absolute;z-index:3;left:152px;bottom:18px;line-height:48px;font-size:16px;white-space:nowrap;color:#C9D6EE}#lsb .l-tai{position:absolute;z-index:2;right:4px;bottom:0;width:100px;aspect-ratio:436/565;background:url(gorsel/duyuru-lise-tai.webp) 0 0/100% 100% no-repeat}#lsb .l-kap{position:absolute;z-index:4;right:4px;top:0;width:44px;height:44px;padding:11px;border:0;background:none;color:#fff;cursor:pointer}#lsb .l-kap svg{display:block;width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round}#nba .n-ayt{display:none}@media(max-width:375px){#lsb .l-tai{width:84px}}" +
    "@media print{#duy{display:none}}";
  function tr(x) { return String(x).replace(".", ","); }
  function kur() {
    var st = d.createElement("style"); st.textContent = css; d.head.appendChild(st);
    var D = d.createElement("div"); D.id = "duy"; D.innerHTML = '<p class="m-bas">Duyuru</p><div id="dy-r"><section id="kkm" aria-label="Kat Kat Matematik: matematiğe nereden başlamalısın, LGS ve YKS"><button type="button" class="kk-kap" aria-label="Bu duyuruyu kapat"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button><div class="kk-ic"><div class="kk-yz"><h2>Matematiğe nereden başlamalısın?</h2><p class="kk-s"><b>Kat Kat Matematik</b>’te konular alttan üste, çalışma sırasıyla. Her katta çıkmış sınav sorularını çözersin.</p></div><div class="kk-ik"><a class="kk-k kk-lgs" href="lgs-kat-kat-matematik.html" aria-label="LGS, 8. sınıf: konu sırasını gör"><i class="kk-kule" aria-hidden="true"></i><b>LGS</b><span>8. sınıf</span><i class="kk-tai" aria-hidden="true"></i><span class="kk-git"><span>Konu</span> <span>sırasını gör</span></span></a><a class="kk-k kk-yks" href="yks-kat-kat-matematik.html" aria-label="YKS, 12. sınıf ve mezun: konu sırasını gör"><i class="kk-kule" aria-hidden="true"></i><b>YKS</b><span>12. sınıf ve mezun</span><i class="kk-tai" aria-hidden="true"></i><span class="kk-git"><span>Konu</span> <span>sırasını gör</span></span></a></div></div></section><section id="lsb" aria-label="Liseni Bul: LGS’de hangi lise kaç puanla alıyor"><button type="button" class="l-kap" aria-label="Bu duyuruyu kapat"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button><div class="l-ic"><h2><b>LGS’de</b> hangi lise kaç puanla alıyor?</h2><p class="l-s">İlini seç, 2026’da en az kaç puanla girildiğini gör.<span class="l-u"> Beğendiklerini listene ekle, PDF olarak kaydet.</span></p>' +
      '<div class="l-hr">' + LS.map(function (l) { return '<span class="l-n" style="--x:' + l[2] + '%;--y:' + l[3] + '%">' + l[0] + " <b>" + l[1] + "</b> puan</span>"; }).join("") + '</div><a class="l-git" href="lgs-liseni-bul.html">Haritayı aç</a><span class="l-ad">Liseni Bul</span><i class="l-tai" aria-hidden="true"></i></div></section><section id="nba" aria-label="Bölüm Netleri: YKS’de istediğin bölüme hangi dersten kaç net gerek">' +
      '<button type="button" class="n-kap" aria-label="Bu duyuruyu kapat"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button><div class="n-ic"><h2></h2>' +
      '<div class="n-cam"><p class="n-bol"></p><p class="n-dn"></p><p class="n-ayt"><span>AYT Matematik</span><b></b></p><p class="n-ust"></p><div class="n-bl">' + '<div class="n-st"><span></span><div class="n-bn" aria-hidden="true"><div></div></div><b></b></div>'.repeat(2) + '<i class="n-ib" aria-hidden="true"></i></div><p class="n-tam"></p></div><div class="m-or"></div>' +
      '<div class="n-yz"><p class="n-ds">Çevir, AYT Matematik netini değiştir</p><p class="n-not"><b></b> net</p><p class="n-dar"></p><a class="n-git" href="yks-netleri.html">Bölümünü ara</a></div>' +
      '<div class="tkn" role="slider" tabindex="0" aria-label="AYT Matematik neti" aria-valuemax="40"><i class="t-e"></i><svg viewBox="0 0 200 200" aria-hidden="true"></svg><i class="t-k"></i><i class="t-b"></i><b class="t-s" aria-hidden="true">Çevir</b><i class="t-i"></i></div><i class="m-tai" aria-hidden="true"></i>' +
      '</div></section></div><div class="d-nk"></div>';
    var R = D.querySelector("#dy-r"), N = D.querySelector("#nba"), q = function (s) { return D.querySelector(s) || N.querySelector(s); }, nk = q(".d-nk"), K = q(".tkn"), S = [].slice.call(D.querySelectorAll(".n-st")), b = 0, y = 0, nt = P[0][2], dur = false, tur = 0, t = 0, son = 0, uz = false, gor = true, x0 = null, y1, PX = 14, eski = "";
    q("#nba h2").innerHTML = "<b>YKS’de</b> istediğin bölüme hangi dersten kaç net gerek?";
    function bant() { // bölüm değişince cetveller yeniden basılır
      PX = innerWidth >= 1100 ? 20 : innerWidth >= 760 ? 18 : 13;
      q(".n-bol").textContent = "Örnek: " + P[b][0]; q(".n-dn").textContent = "Diploma notu " + tr(P[b][1]) + " olan aday için"; S.forEach(function (s, i) {
        var o = P[b][i + 5], h = "", v = s.querySelector(".n-bn div"); for (var k = 0; k <= o[1]; k += 5) h += '<i style="left:' + k * PX + 'px">' + k + "</i>";
        s.firstChild.textContent = o[0]; v.style.cssText = "--p:" + PX + "px;width:" + (o[1] * PX + 2) + "px"; v.innerHTML = h; }); eski = "";
      // telefonda cetvel ve düğme yok: aynı adayın kendi netleri üç satırda (index.html #mob "telefonda duyuru")
      var p = P[b], j = p[4].indexOf(p[2]); q(".m-or").innerHTML = "<p>Örnek: " + p[0] + "</p><p>2026’da giren aday, diploma notu " + tr(p[1]) + "</p><dl>" + [["TYT", p[5][2][j]], ["AYT Matematik", p[2]], [p[6][0], p[6][2][j]]].map(function (s) { return "<div><dt>" + s[0] + "</dt><dd><b>" + tr(s[1]) + "</b> net</dd></div>"; }).join("") + "</dl>";
      // düğmenin eteği: net arttıkça saat yönünde döner, okunan sayı üstteki işaretin altına gelir; puana yetmeyen netler sönük
      var e = "", z = ""; for (var n = 0; n <= 40; n++) { var a = (20 - n) * 6.75, w = n < P[b][4][0] ? .3 : 1; e += '<path d="M100 9v' + (n % 5 ? 6 : 11) + '" transform="rotate(' + a + ' 100 100)" opacity="' + (n % 5 ? w * .6 : w) + (n % 5 ? '"/>' : '" stroke-width="2.4"/>'); if (n % 10 === 0) z += '<text x="100" y="38" opacity="' + (w < 1 ? .45 : 1) + '" transform="rotate(' + a + ' 100 100)">' + n + "</text>"; }
      q(".tkn svg").innerHTML = '<g stroke="#fff" stroke-width="1.5">' + e + "</g>" + z; K.setAttribute("aria-valuemin", P[b][4][0]); yaz();
    }
    function durak(n) { return P[b][4].reduce(function (y, x) { return Math.abs(x - n) < Math.abs(y - n) ? x : y; }); }
    function yaz() { // cetvel ve düğme akıcı döner; yazılan netler yalnız hesaplanmış duraklarınki
      var p = P[b], N = p[4], a = 0, n = durak(nt), j = N.indexOf(n), j0 = N.indexOf(p[2]), F = 0; while (a < N.length - 2 && N[a + 1] <= nt) a++; var f = (nt - N[a]) / (N[a + 1] - N[a]);
      S.forEach(function (s, i) { var o = p[i + 5][2]; s.querySelector(".n-bn div").style.transform = "translateX(" + (-(o[a] + (o[a + 1] - o[a]) * f) * PX).toFixed(2) + "px)"; F += o[j] - o[j0]; });
      K.style.setProperty("--a", ((nt - 20) * 6.75).toFixed(2) + "deg"); if (eski === j) return; eski = j;
      S.forEach(function (s, i) { s.lastChild.textContent = tr(p[i + 5][2][j]); }); q(".n-not b").textContent = q(".n-ayt b").textContent = tr(n);
      q(".n-ust").textContent = j === j0 ? "2026’da giren bir adayın netleri" : "Kalan derslerde gereken net";
      q(".n-dar").innerHTML = j === j0 ? "Bu adayın<b>kendi neti</b>" : "Kalan derslerden<b>" + tr(Math.abs(F)) + (F > 0 ? " net fazla" : " net az") + "</b>";
      q(".n-tam").innerHTML = j === j0 ? "Bu aday AYT Matematikte " + tr(n) + " net yaptı. Düğmeyi çevirince kalan derslerde gereken net değişir." : "AYT Matematikte " + tr(p[2]) + " yerine " + tr(n) + " net yaparsan kalan derslerde toplam <b>" + tr(Math.abs(F)) + (F > 0 ? " net fazla</b> yapman gerekir." : " net az</b> yapman yeter.");
      K.setAttribute("aria-valuenow", n); K.setAttribute("aria-valuetext", tr(n) + " net. " + q(".n-tam").textContent);
    }
    function dizi() { return [].slice.call(R.children); }
    // hangi afiş önde; öbürü klavyeye ve okuyucuya kapalı
    function git(n) {
      var L = dizi(); if (!L.length) { D.hidden = true; return; } y = (n + L.length) % L.length; R.style.transform = "translateX(" + -100 * y + "%)"; t = 0;
      L.forEach(function (e, i) { e.inert = i !== y; }); nk.style.display = L.length < 2 ? "none" : ""; nk.classList.toggle("a", L[y].id === "afis");
      nk.innerHTML = ""; L.forEach(function (e, i) { var o = d.createElement("button"); o.type = "button"; o.className = i === y ? "on" : ""; o.setAttribute("aria-label", { afis: "OYSS kitapçıklarını göster", lsb: "Liseni Bul'u göster", kkm: "Kat Kat Matematik'i göster" }[e.id] || "Bölüm Netleri'ni göster"); if (i === y) o.setAttribute("aria-current", "true"); o.onclick = function () { kes(); git(i); }; nk.appendChild(o); });
    }
    // kendi kendine akar: Kat Kat Matematik, Liseni Bul, sonra düğme adayın netinden başlayıp döner, sonra OYSS afişi; her turda sıradaki bölüm; üç turdan sonra ya da kullanınca durur. Sayfa kaydırmak, fareyle üstünde durmak yalnız bekletir
    function kay(n) { R.style.pointerEvents = "none"; setTimeout(function () { R.style.pointerEvents = ""; }, 800); git(n); }
    function sira() { tur++; b = (b + 1) % P.length; nt = P[b][tur >= 3 ? 3 : 2]; bant(); if (tur >= 3) kes(); }
    function akis(z) {
      if (dur) return; requestAnimationFrame(akis); var g = Math.min(60, z - son); son = z; if (uz || !gor || D.hidden) return; t += g;
      if (dizi()[y] === N) { var p = Math.max(0, Math.min(1, (t - 1900) / 3600)); p = p < .5 ? 2 * p * p : 1 - 2 * (1 - p) * (1 - p); p = P[b][2] + (P[b][3] - P[b][2]) * p; if (nt !== p) { nt = p; yaz(); } if (t > 8300) { if (y < dizi().length - 1) kay(y + 1); else if (y) { sira(); kay(0); } else { t = 0; sira(); } } }
      else if (t > 6500) { if (y === dizi().length - 1) sira(); kay(y + 1); }
    }
    function kes() { dur = true; }
    function ayar(n) { nt = Math.max(P[b][4][0], Math.min(40, n)); yaz(); }
    var ds = 0; function otur() { var h = durak(nt), m = ++ds; (function f() { if (m !== ds) return; nt += (h - nt) * .3; if (Math.abs(h - nt) < .05) nt = h; yaz(); if (nt !== h) requestAnimationFrame(f); })(); }
    // çevirme: fareyle daire çizerek, parmakla sağa sola; dikey hareket sayfayı kaydırır
    K.addEventListener("pointerdown", function (e) {
      if (e.button) return; var r = K.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2, ac = function (o) { return Math.atan2(o.clientY - cy, o.clientX - cx) * 180 / Math.PI; }, dk = e.pointerType !== "mouse", b0 = dk ? e.clientX : ac(e), ilk = 0, by = nt; ds++;
      var g = function (o) { if (o.pointerId !== e.pointerId) return; if (dk) { if (!ilk && Math.abs(o.clientX - b0) < 5) return; if (!ilk) { ilk = 1; b0 = o.clientX; } kes(); ayar(by + (o.clientX - b0) / 5); return; } var f = ac(o) - b0; b0 = ac(o); if (f > 180) f -= 360; if (f < -180) f += 360; kes(); by = Math.max(P[b][4][0], Math.min(40, by + f / 6.75)); ayar(by); };
      var s = function (o) { if (o.pointerId !== e.pointerId) return; removeEventListener("pointermove", g); removeEventListener("pointerup", s); removeEventListener("pointercancel", s); if (dur) otur(); };
      addEventListener("pointermove", g); addEventListener("pointerup", s); addEventListener("pointercancel", s);
    });
    K.addEventListener("keydown", function (e) { var f = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1, PageUp: 5, PageDown: -5, Home: -40, End: 40 }[e.key]; if (!f) return; e.preventDefault(); kes(); ds++; var N = P[b][4]; ayar(N[Math.max(0, Math.min(N.length - 1, N.indexOf(durak(nt)) + f))]); });
    D.addEventListener("focusin", function (e) { if (e.target.matches(":focus-visible")) kes(); });
    D.addEventListener("pointerover", function (e) { if (e.pointerType === "mouse") uz = true; }); D.addEventListener("pointerleave", function () { uz = false; });
    R.addEventListener("touchstart", function (e) { uz = true; x0 = K.contains(e.target) ? null : e.touches[0].clientX; y1 = e.touches[0].clientY; }, { passive: true });
    R.addEventListener("touchcancel", function () { uz = false; }); R.addEventListener("touchend", function (e) { uz = false; if (x0 === null) return; var o = e.changedTouches[0], f = o.clientX - x0; if (Math.abs(f) > 45 && Math.abs(f) > Math.abs(o.clientY - y1) * 1.4) { var n = y + (f < 0 ? 1 : -1); if (n >= 0 && n < dizi().length) { kes(); git(n); } } });
    q(".n-kap").addEventListener("click", function () { try { sessionStorage.setItem(KAYIT, [sessionStorage.getItem(KAYIT) || "", AD].join(",")); } catch (e) {} kes(); N.remove(); git(Math.min(y, dizi().length - 1)); });
    q(".l-kap").addEventListener("click", function () { try { sessionStorage.setItem(KAYIT, [sessionStorage.getItem(KAYIT) || "", AL].join(",")); } catch (e) {} kes(); q("#lsb").remove(); git(Math.min(y, dizi().length - 1)); });
    q(".kk-kap").addEventListener("click", function () { try { sessionStorage.setItem(KAYIT, [sessionStorage.getItem(KAYIT) || "", AK].join(",")); } catch (e) {} kes(); q("#kkm").remove(); git(0); });
    if (oku.indexOf(AK) >= 0) q("#kkm").remove();
    if (nKap) N.remove(); if (lKap) q("#lsb").remove();
    new MutationObserver(function () { git(Math.min(y, dizi().length - 1)); }).observe(R, { childList: true });
    if (window.IntersectionObserver) new IntersectionObserver(function (e) { gor = e[e.length - 1].intersectionRatio > .4; }, { threshold: [0, .4, .5] }).observe(D);
    var g0 = innerWidth; addEventListener("resize", function () { if (innerWidth !== g0) { g0 = innerWidth; bant(); } });
    // sınıf seçilince alan kalkar; OYSS afişi o sınıfın araçlarının altına kendi taşınır
    window.TAI_DUY = { yer: R, goster: function (n) { D.hidden = !!n || !dizi().length; } };
    d.body.insertBefore(D, d.body.firstChild); bant(); TAI_DUY.goster(window.TAI_SINIF || ""); git(0); requestAnimationFrame(function (z) { son = z; akis(z); });
  }
  if (d.body) kur(); else { var o = new MutationObserver(function () { if (d.body) { o.disconnect(); kur(); } }); o.observe(d.documentElement, { childList: true }); }
})();
/* TaiFA duyuru afişi (2026-12-24). Yalnız ana sayfa, üst bandın altında. Okutmaz, gösterir: gerçek kitapçık kapakları deste gibi döner, sınıf düğmesi doğrudan o sınıfın kitapçıklarını açar. */
(function () {
  "use strict";
  var d = document, S = ["5", "6", "7", "8", "9", "10", "11"], KAYIT = "taifaAfisKapali", AD = "kitapcik3", G = "(min-width:1100px)";
  if (!/^\/(index\.html)?$/.test(location.pathname)) return;
  try { if ((sessionStorage.getItem(KAYIT) || "").split(",").indexOf(AD) >= 0) return; } catch (e) {}
  if (Date.now() >= new Date(2027, 0, 13).getTime()) return; // son yazılı 12 Ocak 2027; yeni duyuruda bu tarih de değişir
  var css =
    "#afis{--z:#FF7A00;--y:#0B1F44;--k:#0B1F44;--ky:#fff;position:relative;z-index:1;overflow:hidden;background:var(--z);color:var(--y);font-family:'Bricolage Grotesque','Onest',system-ui,sans-serif}" +
    "#afis[data-s='8']{--z:#0B1F44;--y:#fff;--k:#FF7A00;--ky:#0B1F44}html[data-tema=koyu] #afis[data-s='8']{--z:#213C68}" +
    "#afis *{box-sizing:border-box}#afis[hidden],#afis [hidden]{display:none!important}" +
    // seçilen sınıfın afişi: araçların altında, köşeli kart; yalnız o sınıfın kapağı ve tek düğme
    "#afis.a-kendi{margin-top:26px;border-radius:24px}#afis.a-kendi h2{max-width:calc(100% - 34px);font-size:clamp(28px,8.6vw,36px)}#afis.a-kendi .a-des{top:auto;bottom:-22px;right:14px}#afis.a-kendi .a-ac{padding:0 18px;font-size:20px}#afis .a-ac{position:relative;z-index:3;display:inline-grid;place-items:center;min-height:60px;margin-top:20px;padding:0 24px;border-radius:16px;background:var(--k);color:var(--ky);font-weight:800;font-size:22px;letter-spacing:-.02em;text-decoration:none;transition:transform .12s}#afis .a-ac:active{transform:scale(.97)}#afis .a-ac:focus-visible{outline:3px solid var(--y);outline-offset:3px}" +
    "#afis .a-ic{position:relative;max-width:1180px;margin:0 auto;padding:22px 16px 20px}" +
    "#afis h2{position:relative;z-index:3;margin:0;max-width:62vw;font:800 clamp(28px,9.1vw,40px)/1 'Bricolage Grotesque','Onest',sans-serif;letter-spacing:-.035em;color:var(--y)}" +
    "#afis .a-sin{position:relative;z-index:3;display:grid;grid-template-columns:repeat(7,1fr);gap:6px;margin-top:20px}" +
    "#afis .a-sin a{display:grid;place-items:center;height:58px;border-radius:15px;background:var(--k);color:var(--ky);font-weight:800;font-size:26px;letter-spacing:-.02em;text-decoration:none;-webkit-tap-highlight-color:transparent;transition:transform .16s,background-color .25s,color .25s}" +
    "#afis .a-sin a.on{background:#fff;color:#0B1F44;transform:translateY(-5px)}#afis .a-sin a:active{transform:scale(.94)}" +
    "#afis .a-sin a:focus-visible,#afis button:focus-visible{outline:3px solid var(--y);outline-offset:3px}" +
    "#afis p{position:relative;z-index:3;margin:12px 0 0;font:600 20px/1.3 'Onest',system-ui,sans-serif;color:var(--y)}" +
    "#afis .a-des{position:absolute;z-index:1;right:26px;top:44px;width:88px;height:106px}" +
    "#afis .a-des a{position:absolute;inset:0;border-radius:9px;background:#fff center top/cover no-repeat;transform-origin:50% 120%;transition:transform .7s cubic-bezier(.3,1.25,.4,1),opacity .35s;-webkit-tap-highlight-color:transparent}" +
    "#afis[data-s='8'] .a-des a{box-shadow:0 0 0 2px #fff}#afis p a{color:inherit;text-decoration:underline;text-decoration-thickness:2.5px;text-underline-offset:5px}" +
    "#afis .a-kap{position:absolute;z-index:4;right:0;top:0;display:grid;place-items:center;width:44px;height:44px;margin:0;padding:0;border:0;background:none;color:var(--y);cursor:pointer}#afis .a-kap svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2.6;stroke-linecap:round}" +
    "@media(max-width:349px){#afis .a-des{right:14px;width:72px;height:87px}}" +
    "@media(min-width:700px){#afis .a-ic{padding:34px 32px 32px}#afis h2{font-size:52px;max-width:400px}#afis .a-sin{max-width:396px;gap:9px;margin-top:26px}#afis .a-sin a{height:66px;font-size:31px}#afis p{font-size:20px}#afis .a-des{right:80px;top:44px;width:200px;height:240px}}" +
    "@media " + G + "{#afis .a-ic{padding:44px 40px 42px;min-height:372px}#afis h2{font-size:clamp(57px,5.15vw,66px);max-width:min(660px,52vw)}#afis .a-sin{max-width:min(640px,49vw);gap:12px;margin-top:32px}#afis .a-sin a{height:84px;font-size:42px;border-radius:20px}#afis .a-sin a:hover{background:#fff;color:#0B1F44;transform:translateY(-5px)}#afis p{font-size:22px;margin-top:16px}#afis .a-des{right:120px;top:40px;width:270px;height:324px}#afis .a-des a{border-radius:14px}#afis .a-kap{right:14px;top:10px}#afis .a-kap svg{width:28px;height:28px}}" +
    "@media(min-width:700px){#afis.a-kendi h2{font-size:42px;max-width:min(360px,50vw)}#afis.a-kendi .a-des{right:70px;top:44px;bottom:auto}}" +
    "@media " + G + "{#afis.a-kendi{margin-top:32px;border-radius:28px}#afis.a-kendi h2{font-size:50px;max-width:510px}#afis.a-kendi .a-ac{min-height:76px;margin-top:30px;padding:0 34px;border-radius:20px;font-size:28px}#afis.a-kendi .a-ac:hover{background:#fff;color:#0B1F44}#afis.a-kendi .a-des{right:84px;top:46px}}" +
    "@media print{#afis{display:none}}";
  function el(a, s, u) { var e = d.createElement(a); if (s) e.className = s; if (u) u.appendChild(e); return e; }
  function kur() {
    var st = el("style", "", d.head); st.textContent = css;
    var k = el("section"); k.id = "afis"; k.setAttribute("aria-label", "Duyuru");
    var ic = el("div", "a-ic", k), h = el("h2", "", ic), BAS; BAS = "OYSS 2.\u00a0yazılı örnek soru kitapçıkların hazır"; h.textContent = BAS;
    el("p", "m-bas", ic).textContent = "Duyuru"; el("i", "m-tai", ic).setAttribute("aria-hidden", "true"); // yalnız telefonda görünür
    var des = el("div", "a-des", ic), sn = el("div", "a-sin", ic), K = [], B = [], sira = S.map(function (x, i) { return i; });
    S.forEach(function (n, i) {
      var u = "/oyss.html?yazili=2#" + n, c = el("a", "", des), b = el("a", "", sn);
      c.href = b.href = u; c.tabIndex = -1; c.setAttribute("aria-hidden", "true"); c.style.backgroundImage = "url(/gorsel/kitapcik-" + n + ".webp)";
      b.textContent = n; b.setAttribute("aria-label", n + ". sınıf kitapçıkları"); K.push(c); B.push(b);
      b.addEventListener("pointerenter", function (o) { if (o.pointerType === "mouse") { dur = true; one(i); } });
    });
    var alt = el("p", "", ic), aci = el("a", "a-ac", ic); alt.textContent = "Sınıfına dokun, dersini seç."; aci.textContent = "Kitapçıkları aç";
    var kp = el("button", "a-kap", ic); kp.type = "button"; kp.setAttribute("aria-label", "Duyuruyu kapat"); kp.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
    kp.addEventListener("click", function () { try { sessionStorage.setItem(KAYIT, [sessionStorage.getItem(KAYIT) || "", AD].join(",")); } catch (e) {} clearInterval(saat); k.remove(); window.TAI_AFIS = null; });
    var dur = false, tur = 0, saat, kendi = "";
    // deste: 0 = öndeki; arkadakiler sağa doğru yelpaze gibi açılır
    function diz() { sira.forEach(function (x, y) { K[x].style.zIndex = 10 - y; K[x].style.transform = "translateX(" + (y ? -14 + y * 9 : -10) + "%) rotate(" + (-7 + y * 6.5) + "deg) scale(" + (1 - y * .035) + ")"; K[x].style.opacity = y > (kendi ? 0 : 4) ? 0 : 1; }); B.forEach(function (b, x) { b.classList.toggle("on", x === sira[0]); }); }
    function one(i) { while (sira[0] !== i) sira.push(sira.shift()); diz(); }
    function sonraki() {
      if (dur || kendi || k.hidden || d.hidden) return; var e = K[sira[0]]; e.style.transform = matchMedia(G).matches ? "translate(4%,120%) rotate(-10deg)" : "translate(170%,-6%) rotate(22deg)"; // öndeki kapak çekilir, PC'de aşağı, telefonda sağa çıkıp destenin arkasına gider
      setTimeout(function () { if (!kendi) sira.push(sira.shift()); diz(); }, 330); if (++tur >= S.length * 2) clearInterval(saat);
    }
    // Seçim yoksa en üstte, bütün sınıflarla. 5–7 ve 9–11 seçilince araçların altında, yalnız o sınıfın kitapçığı. LGS, MSÜ ve YKS ekranında afiş yok (2026-12-24, kullanıcı şikâyeti + 3 hakem); 8. sınıfın kitapçığına üstteki 8 düğmesinden gidilir (2026-12-25).
    // Ana sayfa sınıfı her değiştirişinde çağırır (index.html "uygula")
    window.TAI_AFIS = function (n) {
      var y = d.querySelector(".secim"); kendi = n !== "8" && S.indexOf(n) >= 0 ? n : ""; k.hidden = !!n && (!kendi || !y); k.classList.toggle("a-kendi", !!kendi); k.classList.toggle("a-lise", +kendi > 8); // telefonda lisede kravatlı, ortaokulda kazaklı Tai
      sn.hidden = alt.hidden = !!kendi; aci.hidden = !kendi; h.textContent = (kendi ? kendi + ". sınıf " : "") + BAS;
      if (kendi) { aci.href = "/oyss.html?yazili=2#" + kendi; while (S[sira[0]] !== kendi) sira.push(sira.shift()); y = d.querySelector(".hf") || y; if (y && y.nextElementSibling !== k) y.after(k); }
      else { var yr = window.TAI_DUY && TAI_DUY.yer || d.body; if (yr !== d.body ? k.parentNode !== yr : yr.firstChild !== k) yr.insertBefore(k, yr === d.body ? yr.firstChild : null); }
      if (window.TAI_DUY) TAI_DUY.goster(n);
      diz();
    };
    TAI_AFIS(window.TAI_SINIF || "");
    // Windows'ta animasyonu kapalı bilgisayarda da döner (kullanıcının bilgisayarı böyle; "geçiş sert" demişti); iki turdan sonra durur
    K.forEach(function (c, i) { c.style.transform = "translate(190%,30%) rotate(50deg)"; c.style.zIndex = 10 - i; }); k.offsetWidth;
    K.slice().reverse().forEach(function (c, j) { c.style.transitionDelay = j * 90 + "ms"; }); setTimeout(diz, 250); setTimeout(function () { K.forEach(function (c) { c.style.transitionDelay = ""; }); }, 1600);
    saat = setInterval(sonraki, 2200);
  }
  if (d.body) kur(); else { var g = new MutationObserver(function () { if (d.body) { g.disconnect(); kur(); } }); g.observe(d.documentElement, { childList: true }); }
})();
/* DUYURU-SON */

/* SABIT-BANT-BAS 2027-01-02 (kullanıcı): PC'de her sayfada aynı sabit bant, dört buton ve ara sınıf ekranı. Elle düzenlenmez: belgeler/arayuz_onerisi/sabit_bant_2027-01-02/siteye_al.py */
(function () {
  if (window.SABIT_BANT) return; window.SABIT_BANT = 1;
  var CSS = "#ust-bant.sb{--s-z:#0A1428;--s-p:#1C3361;--s-h:rgba(255,255,255,.11);--s-ph:#2F4F8C;--s-y:#F4F1EA;--s-k:#FFC98F;--s-g:#F3EBDD}#ust-bant.sb .ub-ust,#ust-bant.sb .ub-alt{display:none!important}@media (min-width:1100px){html #ust-bant.sb{z-index:1060;display:block!important;visibility:visible!important;height:64px;padding:0;background:var(--s-z);color:var(--s-y);font:400 18px/1.25 'Source Sans 3','TaiFA Yedek','Segoe UI',sans-serif;user-select:none;-webkit-user-select:none}#ust-bant.sb .sb-ic{display:flex;align-items:center;gap:4px;height:64px;max-width:1920px;margin:0 auto;padding:0 clamp(20px,2.1vw,44px);white-space:nowrap}html #ust-bant.sb :is(a,button){box-sizing:border-box;margin:0;background:none;border:0;border-image:none;box-shadow:none;text-shadow:none;text-decoration:none;filter:none;transform:none;letter-spacing:0;font-family:inherit;color:inherit;cursor:pointer}html #ust-bant.sb :is(a,button):focus-visible{outline:2.5px solid #FFB26B;outline-offset:-2px}html #ust-bant.sb .sb-logo{flex:none;display:flex;align-items:center;height:48px;margin-right:12px;padding:0 4px;border-radius:12px}html #ust-bant.sb .sb-logo img{display:block;width:109px;height:36px;border-radius:0;background:none}html #ust-bant.sb .sb-d,html #ust-bant.sb .ub-sag>a,html #ust-bant.sb #sesB,html #ust-bant.sb #umut-hesap,html #ust-bant.sb #tai-tema{display:flex;align-items:center;flex:none;height:44px;min-height:0;border-radius:14px;background:none;font-size:18px;font-weight:400;line-height:1;white-space:nowrap;transition:background .15s}html #ust-bant.sb .sb-d,html #ust-bant.sb .ub-sag>a,html #ust-bant.sb #sesB{padding:0 13px;gap:8px}html #ust-bant.sb .sb-d:hover,html #ust-bant.sb .ub-sag>a:hover,html #ust-bant.sb #sesB:hover,html #ust-bant.sb #tai-tema:hover{background:var(--s-h)}#ust-bant.sb svg{flex:none;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}#ust-bant.sb .sb-d>.sb-ev{width:21px;height:21px}#ust-bant.sb .sb-d>.sb-ok{width:15px;height:15px;stroke-width:2.2;opacity:.8;transition:transform .18s}#ust-bant.sb .sb-d[aria-expanded=true]>.sb-ok{transform:rotate(180deg)}html #ust-bant.sb .sb-d.sb-bur{background:var(--s-p)}html #ust-bant.sb .sb-d.sb-bur:hover,html #ust-bant.sb .sb-d.sb-bur[aria-expanded=true]:hover{background:var(--s-ph)}html #ust-bant.sb .sb-d[aria-expanded=true],html #ust-bant.sb .sb-d[aria-expanded=true]:hover{background:var(--s-p)}#ust-bant.sb .sb-ad{color:var(--s-k);font-weight:500}#ust-bant.sb .sb-yer{position:relative;display:flex;align-items:center}#ust-bant.sb .sb-ad{padding:0 12px 0 10px}#ust-bant.sb .sb-ad:is(:empty,[hidden]){display:none}#ust-bant.sb .sb-p{position:absolute;left:0;top:54px;padding:10px;border-radius:20px;background:var(--s-p);color:var(--s-y)}#ust-bant.sb .sb-p[hidden]{display:none!important}#ust-bant.sb .sb-l{display:grid;grid-template-columns:repeat(2,minmax(232px,auto));grid-auto-flow:column;gap:2px 6px}html #ust-bant.sb .sb-p a{display:flex;align-items:center;min-height:48px;padding:0 16px;border-radius:13px;font-size:19px;font-weight:400;line-height:1.2;color:var(--s-y)}html #ust-bant.sb .sb-p a:hover{background:var(--s-ph)}html #ust-bant.sb .sb-p a[aria-current]{background:var(--s-g);color:#101B31;font-weight:500}#ust-bant.sb .sb-alt{display:flex;gap:6px;margin:10px -10px -10px;padding:8px 10px;border-radius:0 0 20px 20px;background:#142649}#ust-bant.sb .sb-alt a{flex:1;gap:9px;font-size:18px!important}#ust-bant.sb .sb-alt svg{width:20px;height:20px}#ust-bant.sb .ub-sag{display:flex;align-items:center;gap:4px;margin-left:auto}html #ust-bant.sb .ub-sag>a[aria-current]{background:var(--s-p);color:var(--s-k);font-weight:500}html #ust-bant.sb .ub-sag>a.sb-genis{display:none}html #ust-bant.sb #tai-tema{justify-content:center;width:44px;padding:0;color:var(--s-y)}#ust-bant.sb #tai-tema svg{width:21px;height:21px}html #ust-bant.sb #umut-hesap,html #ust-bant.sb #umut-hesap.girildi{margin-left:8px;padding:0 20px;gap:9px;border-radius:22px;background:#E9EEF8;color:#0B1F44;font-weight:500}html #ust-bant.sb #umut-hesap:hover{background:#fff}html #ust-bant.sb #umut-hesap.girildi{padding:0 16px 0 7px;background:rgba(255,255,255,.14);color:var(--s-y);font-weight:400}html #ust-bant.sb #umut-hesap.girildi:hover{background:rgba(255,255,255,.24)}html #ust-bant.sb #sesB svg{width:22px;height:22px}html #ust-bant.sb #sesB{position:static}html #ust-bant.sb #sesB.cagir{background:var(--s-k);color:#101B31;font-weight:500}html #ust-bant.sb .ub-sag>#umut-kutu:not(.var){background:none;color:var(--s-y)}html #ust-bant.sb .ub-sag>#umut-kutu.tek{height:48px;min-width:0;font-size:16px}#ust-bant.sb>#umut-kutu-ser{width:max-content;margin:6px 20px 0 auto!important;padding:0!important}}@media (min-width:1600px){html #ust-bant.sb .ub-sag>a.sb-genis{display:flex}#ust-bant.sb .sb-dar{display:none}}@media (min-width:1366px){html #ust-bant.sb .ub-sag>a.sb-genis[aria-current]{display:flex}}@media (min-width:1100px) and (max-width:1365px){html #ust-bant.sb .sb-d,html #ust-bant.sb .ub-sag>a,html #ust-bant.sb #sesB{padding:0 9px;gap:6px;font-size:17px}html #ust-bant.sb #umut-hesap{padding:0 14px;font-size:17px}#ust-bant.sb .sb-logo{margin-right:4px}#ust-bant.sb .sb-ic{gap:2px;padding:0 16px}#ust-bant.sb .ub-sag{gap:2px}#ust-bant.sb .sb-d>.sb-ev{display:none}html #ust-bant.sb #tai-tema{width:40px}}@media print{#ust-bant.sb{display:none!important}}html.oyun.sb-o #don{display:none!important}@media (min-width:1100px){html.oyun.sb-o #ust{top:64px;padding:3px 18px 16px}html.oyun.sb-o #ust p{margin-top:1px}html.oyun.sb-o #tur{top:calc(50% + 32px);max-height:calc(100% - 84px)}html.oyun.sb-o :is(#lis,#liste,#nok){top:64px}html.oyun.sb-o #ara{z-index:6}}html.sb-404 .tai-alt{display:none!important}html.sb-404 #umut-modul-nav a{padding:0;background:none;border-radius:8px}html.sb-404 #umut-modul-nav img{border-radius:0;background:none}html.sb-404 body{min-height:calc(100vh - var(--umut-nav-h,64px))!important}@media (min-width:1100px) and (max-width:1365px){html #ust-bant.sb:has(#umut-kutu) #umut-hesap.girildi{width:44px;padding:0;justify-content:center}#ust-bant.sb:has(#umut-kutu) #umut-hesap.girildi .u-yazi{display:none}}@media (min-width:1100px){html #ust-bant.sb #umut-hesap:not(.girildi) .u-yazi{display:inline!important}html #ust-bant.sb #umut-hesap .u-kisa{display:none!important}}@media (min-width:1100px){html.oyun.sb-o #ara{top:76px;max-height:calc(100% - 88px)}}html.sb-dur{overflow:hidden!important}@media (min-width:1100px){html.sb-dur #ust-bant.sb{padding-right:var(--sb-kay,0px)}#ust-bant.sb .sb-ekran{position:fixed;left:0;right:0;top:64px;bottom:0;background:var(--s-z);color:var(--s-y);white-space:nowrap;--sb-n:clamp(120px,min(12.5vw,30vh),330px);animation:sb-gel .18s ease-out}#ust-bant.sb .sb-ekran[hidden]{display:none!important}@keyframes sb-gel{from{opacity:0}}#ust-bant.sb .sb-uc{display:flex;height:100%}#ust-bant.sb .sb-bol{position:relative;flex:1 1 0;min-width:0;overflow:hidden;margin:0;padding:0;background:#152750;transition:flex-grow .32s cubic-bezier(.3,0,.1,1),background .2s}#ust-bant.sb .sb-bol:nth-child(2){background:#1B3160}#ust-bant.sb .sb-bol:nth-child(3){background:#213B70}#ust-bant.sb .sb-bol.sb-acik{flex-grow:2.5;background:#2B4C8C}#ust-bant.sb .sb-bol:not(.sb-acik):hover{background:#3C64AE}html #ust-bant.sb .sb-sn{position:absolute;inset:0 auto 0 0;width:100%;min-height:0;height:auto;padding:0;border-radius:0;display:flex;flex-direction:column;align-items:center;justify-content:center;color:var(--s-y);transition:width .32s cubic-bezier(.3,0,.1,1)}html #ust-bant.sb .sb-sn:focus-visible{outline-offset:-8px;border-radius:16px}#ust-bant.sb .sb-sn b{font:600 clamp(64px,6.1vw,190px)/1.05 'Bricolage Grotesque','Source Sans 3',sans-serif;letter-spacing:-.022em;color:#FFFCF6;transition:font-size .32s cubic-bezier(.3,0,.1,1)}#ust-bant.sb .sb-secili .sb-sn b{font-size:clamp(50px,4.5vw,140px)}#ust-bant.sb .sb-bura .sb-sn b{color:var(--s-k)}html #ust-bant.sb .sb-acik .sb-sn{width:38%}#ust-bant.sb .sb-ar{position:absolute;inset:0 0 0 38%;display:flex;overflow:auto;padding:72px clamp(24px,2.6vw,80px) 28px 0;opacity:0;visibility:hidden}#ust-bant.sb .sb-acik .sb-ar{opacity:1;visibility:visible;transition:opacity .2s .16s}#ust-bant.sb .sb-ar>div{width:100%;max-width:min(900px,100%);margin:auto 0}#ust-bant.sb .sb-ar .sb-bs{margin:0 0 10px;padding:0;border:0;background:none;color:#FFD9A8;font:500 clamp(22px,1.75vw,38px)/1.2 'Bricolage Grotesque','Source Sans 3',sans-serif;letter-spacing:-.012em}#ust-bant.sb .sb-ar a+.sb-bs{margin-top:clamp(18px,3.4vh,44px)}html #ust-bant.sb .sb-ar a{display:flex;align-items:center;min-height:clamp(50px,8vh,104px);margin:0 0 6px;padding:4px clamp(18px,1.5vw,36px);border-radius:16px;background:rgba(255,255,255,.1);color:var(--s-y);font-size:clamp(23px,1.85vw,40px);font-weight:400;line-height:1.15}html #ust-bant.sb .sb-ar .sb-or a{min-height:clamp(44px,6.4vh,84px);background:rgba(255,255,255,.05);font-size:clamp(20px,1.5vw,32px)}html #ust-bant.sb .sb-ar a:hover,html #ust-bant.sb .sb-ar .sb-or a:hover{background:#4672C2}html #ust-bant.sb .sb-ar a[aria-current],html #ust-bant.sb .sb-ar .sb-or a[aria-current]{background:var(--s-g);color:#101B31;font-weight:500}html #ust-bant.sb .sb-kapat{position:absolute;right:clamp(14px,1.4vw,28px);top:12px;display:flex;align-items:center;gap:8px;height:48px;min-height:0;padding:0 18px 0 14px;border-radius:24px;background:#0A1428;color:var(--s-y);font-size:19px;font-weight:400;line-height:1}html #ust-bant.sb .sb-kapat:hover{background:#4672C2}#ust-bant.sb .sb-kapat svg{width:22px;height:22px}}@media (min-width:1100px){html.sb-dur #ust-bant.sb .sb-d.sb-bur:not([aria-expanded=true]):not(:hover){background:none}}@media (min-width:1100px) and (max-width:1199px){html #ust-bant.sb .sb-d,html #ust-bant.sb .ub-sag>a,html #ust-bant.sb #sesB{padding:0 7px;gap:5px}}@media (prefers-reduced-motion:reduce){#ust-bant.sb :is(.sb-ekran,.sb-bol,.sb-sn,.sb-ar){transition:none!important;animation:none!important}}@keyframes sb-nefes{0%,100%{scale:1;opacity:.9}50%{scale:1.06;opacity:1}}#ust-bant.sb .sb-uc:not(.sb-secili) .sb-sn b{animation:sb-nefes 3.2s ease-in-out infinite}#ust-bant.sb .sb-uc:not(.sb-secili) .sb-bol:nth-child(2) .sb-sn b{animation-delay:.35s}#ust-bant.sb .sb-uc:not(.sb-secili) .sb-bol:nth-child(3) .sb-sn b{animation-delay:.7s}#ust-bant.sb .sb-uc:not(.sb-secili) .sb-sn:is(:hover,:focus-visible) b{animation-play-state:paused}@media (min-width:1100px){html #ust-bant.sb.sb-sik .ub-sag>a.sb-genis.sb-genis{display:none}#ust-bant.sb.sb-sik .sb-dar.sb-dar{display:block}}@media (min-width:1100px){#ust-bant.sb :is(#sb-porta,#sb-plise){--h:min(100vh - 64px,60vw);--f:clamp(0px,(100vh - 64px - 60vw)*1.2,96px);--k:11,20,48}#ust-bant.sb #sb-porta .sb-bol:nth-child(1){--dar:.54;--li:.54;--pay:2.5vw}#ust-bant.sb #sb-porta .sb-bol:nth-child(2){--dar:.425;--li:.582;--pay:4vw}#ust-bant.sb #sb-porta .sb-bol:nth-child(3){--dar:.37;--li:.5;--pay:2.5vw}#ust-bant.sb :is(#sb-porta,#sb-plise) .sb-bol{background:rgb(var(--k));min-width:calc(var(--h)*var(--dar));transition:flex-grow .32s cubic-bezier(.3,0,.1,1),min-width .32s cubic-bezier(.3,0,.1,1)}#ust-bant.sb :is(#sb-porta,#sb-plise) .sb-bol.sb-acik{min-width:calc(var(--h)*var(--li) + 218px + 6.75vw)}#ust-bant.sb #sb-porta :is(.sb-bol:nth-child(-n+2),.sb-bol:nth-child(3) .sb-sn)::before{content:\"\";position:absolute;left:0;bottom:0;height:var(--h);-webkit-mask:linear-gradient(transparent,#000 var(--f));mask:linear-gradient(transparent,#000 var(--f));transition:filter .2s}#ust-bant.sb #sb-porta .sb-bol:nth-child(1)::before{aspect-ratio:1755/1080;background:linear-gradient(0deg,rgba(var(--k),.72) 12%,rgba(var(--k),.5) 24%,rgba(var(--k),0) 38%),linear-gradient(270deg,rgb(var(--k)),rgba(var(--k),0) 7%),url(/gorsel/sinif/5.webp) right bottom/auto 100% no-repeat}#ust-bant.sb #sb-porta .sb-bol:nth-child(2)::before{aspect-ratio:1688/1080;background:linear-gradient(270deg,rgb(var(--k)),rgba(var(--k),0) 7%),url(/gorsel/sinif/6.webp) right bottom/auto 100% no-repeat}#ust-bant.sb #sb-porta .sb-bol:nth-child(3) .sb-sn{z-index:0}#ust-bant.sb #sb-porta .sb-bol:nth-child(3) .sb-sn::before{z-index:-1;left:50%;margin-left:calc(var(--h)*-.622);width:calc(var(--h)*2.1333);background:linear-gradient(0deg,rgba(var(--k),.72) 12%,rgba(var(--k),.55) 24%,rgba(var(--k),0) 42%),linear-gradient(rgba(var(--k),.2),rgba(var(--k),.2)),url(/gorsel/sinif/7.webp) left top/auto 120% no-repeat}#ust-bant.sb :is(#sb-porta,#sb-plise) .sb-bol:not(.sb-acik):hover::before,#ust-bant.sb :is(#sb-porta,#sb-plise) .sb-bol:not(.sb-acik):hover .sb-sn::before{filter:brightness(1.14)}html #ust-bant.sb :is(#sb-porta,#sb-plise) .sb-sn{justify-content:flex-end;padding-bottom:clamp(44px,8.5vh,130px)}html #ust-bant.sb #sb-porta .sb-acik:nth-child(odd) .sb-sn{width:calc(var(--h)*var(--li))}#ust-bant.sb :is(#sb-porta,#sb-plise) .sb-ar{left:calc(var(--h)*var(--li) - var(--pay));padding-left:calc(var(--pay) + 8px);padding-right:clamp(16px,1.2vw,80px);background:linear-gradient(90deg,rgba(var(--k),0),rgba(var(--k),.72) calc(var(--pay) + 1vw))}}@media (min-width:1100px){#ust-bant.sb :is(#sb-porta,#sb-plise){--n:max(172px,min(var(--h)*.28,14.5vw),(100vw - var(--h)*1.54)/2)}#ust-bant.sb :is(#sb-porta,#sb-plise) .sb-secili .sb-bol:not(.sb-acik){flex:0 0 var(--n);min-width:var(--n)}#ust-bant.sb :is(#sb-porta,#sb-plise) .sb-bol{transition:flex .32s cubic-bezier(.3,0,.1,1),min-width .32s cubic-bezier(.3,0,.1,1)}#ust-bant.sb #sb-porta :is(.sb-bol:nth-child(-n+2),.sb-bol:nth-child(3) .sb-sn)::before{transition:left .32s cubic-bezier(.3,0,.1,1),margin-left .32s cubic-bezier(.3,0,.1,1),filter .25s,opacity .25s}#ust-bant.sb #sb-porta .sb-secili .sb-bol:nth-child(1):not(.sb-acik)::before{left:min(0px,var(--n)/2 - var(--h)*.153)}#ust-bant.sb #sb-porta .sb-secili .sb-bol:nth-child(2):not(.sb-acik)::before{left:min(0px,var(--n)/2 - var(--h)*.16)}#ust-bant.sb #sb-porta .sb-secili .sb-bol:nth-child(3):not(.sb-acik) .sb-sn::before{margin-left:calc(var(--h)*-.5)}#ust-bant.sb :is(#sb-porta,#sb-plise) .sb-secili .sb-bol:not(.sb-acik):not(:hover)::before,#ust-bant.sb :is(#sb-porta,#sb-plise) .sb-secili .sb-bol:not(.sb-acik):not(:hover) .sb-sn::before{filter:saturate(.25);opacity:.38}#ust-bant.sb :is(#sb-porta,#sb-plise) .sb-secili .sb-bol:not(.sb-acik) .sb-sn b{font-size:clamp(44px,3.6vw,110px)}#ust-bant.sb :is(#sb-porta,#sb-plise) .sb-secili .sb-bol:not(.sb-acik):not(:hover) .sb-sn b{color:#B9C4DC}#ust-bant.sb :is(#sb-porta,#sb-plise) .sb-ar>div{max-width:clamp(300px,27vw,760px)}#ust-bant.sb :is(#sb-porta,#sb-plise) .sb-ar{background:linear-gradient(90deg,rgba(var(--k),0),rgba(var(--k),.72) calc(var(--pay) + 1vw),rgba(var(--k),.72) calc(var(--pay) + clamp(300px,27vw,760px)),rgba(var(--k),.12) 100%)}}@media (min-width:1100px){html #ust-bant.sb :is(#sb-porta,#sb-plise){--y:clamp(6px,.5vw,11px)}html #ust-bant.sb :is(#sb-porta,#sb-plise) .sb-kapat{background:linear-gradient(#33497A,#22345F);box-shadow:inset 0 2px 0 rgba(255,255,255,.22),0 5px 0 #0A1430,0 9px 12px rgba(3,8,24,.5);transition:transform .09s ease-out,box-shadow .09s ease-out,filter .15s}html #ust-bant.sb :is(#sb-porta,#sb-plise) .sb-kapat:hover{background:linear-gradient(#33497A,#22345F);filter:brightness(1.25);transform:translateY(-2px)}html #ust-bant.sb :is(#sb-porta,#sb-plise) .sb-kapat:active{transform:translateY(4px);box-shadow:inset 0 3px 6px rgba(3,8,24,.5),0 1px 0 #0A1430}#ust-bant.sb :is(#sb-porta,#sb-plise) .sb-ar{padding-top:56px}}@media (min-width:1100px){#ust-bant.sb :is(#sb-porta,#sb-plise) .sb-ar .sb-bs:first-child{display:none}}@media (min-width:1100px){#ust-bant.sb #sb-plise .sb-bol:nth-child(1){--dar:.53;--li:.665;--pay:2.5vw;--b:1.15;--s:183;--o:325;--u:60;--a:.24}#ust-bant.sb #sb-plise .sb-bol:nth-child(2){--dar:.54;--li:.66;--pay:2.5vw;--b:1.18;--s:141;--o:550}#ust-bant.sb #sb-plise .sb-bol:nth-child(3){--dar:.54;--li:.66;--pay:2.5vw;--b:1;--s:160;--o:640}#ust-bant.sb #sb-plise .sb-bol::before{content:\"\";position:absolute;left:0;bottom:0;height:var(--h);width:calc(var(--h)*(1920*var(--b) - var(--s))/1080);-webkit-mask:linear-gradient(transparent,#000 var(--f));mask:linear-gradient(transparent,#000 var(--f));transition:left .32s cubic-bezier(.3,0,.1,1),filter .25s,opacity .25s;background:linear-gradient(0deg,rgba(var(--k),.78) 12%,rgba(var(--k),.5) 24%,rgba(var(--k),0) 40%),linear-gradient(270deg,rgb(var(--k)),rgba(var(--k),0) 7%),linear-gradient(rgba(var(--k),var(--a,0)),rgba(var(--k),var(--a,0))),var(--r) right calc(var(--h)*var(--u,0)/-1080)/auto calc(var(--b)*100%) no-repeat}#ust-bant.sb #sb-plise .sb-bol:nth-child(1)::before{--r:url(/gorsel/sinif/9.webp) }#ust-bant.sb #sb-plise .sb-bol:nth-child(2)::before{--r:url(/gorsel/sinif/10.webp) }#ust-bant.sb #sb-plise .sb-bol:nth-child(3)::before{--r:url(/gorsel/sinif/11.webp) }#ust-bant.sb #sb-plise .sb-secili .sb-bol:not(.sb-acik)::before{left:min(0px,var(--n)/2 - var(--h)*(var(--o)*var(--b) - var(--s))/1080)}html #ust-bant.sb #sb-plise .sb-acik .sb-sn{width:calc(var(--h)*var(--li))}}@media (min-width:1100px){#ust-bant.sb #sb-plise .sb-uc:not(.sb-secili) .sb-bol::before{left:min(0px,100vw/6 - var(--h)*.323)}}@media (min-width:1100px){#ust-bant.sb :is(#sb-porta,#sb-plise){--d:clamp(44px,min(3.3vw,6.6vh),84px);--d2:clamp(34px,min(2.3vw,4.7vh),58px);--ar:clamp(14px,1.1vw,30px)}html #ust-bant.sb :is(#sb-porta,#sb-plise) .sb-ar a{display:grid;grid-template-columns:var(--d) 1fr;align-content:center;column-gap:var(--ar);width:fit-content;min-height:44px;margin:0 0 clamp(4px,1.1vh,16px);padding:clamp(3px,.5vh,8px) 20px clamp(3px,.5vh,8px) 0;border-radius:calc(var(--d)/2);background:none;color:#FFFCF6}html #ust-bant.sb :is(#sb-porta,#sb-plise) .sb-ar a::before{content:\"\";grid-row:1/3;align-self:center;width:var(--d);height:var(--d);border-radius:50%;background:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%230B1F44' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M5 12h14M13 6l6 6-6 6'/%3E%3C/svg%3E\") 50% 50%/52% no-repeat #B4CDF8;transition:background-color .18s,background-position .18s,transform .18s}html #ust-bant.sb :is(#sb-porta,#sb-plise) .sb-ar a b{font-size:clamp(25px,min(1.8vw,3.9vh),46px);font-weight:500;line-height:1.14;transition:color .18s}html #ust-bant.sb :is(#sb-porta,#sb-plise) .sb-ar a span{font-size:clamp(18px,min(1.16vw,2.5vh),29px);font-weight:400;line-height:1.25;color:#E3EAF8}html #ust-bant.sb :is(#sb-porta,#sb-plise) .sb-ar :is(.sb-or a,a.sb-kc){display:flex;align-items:center;gap:calc((var(--d) - var(--d2))/2 + var(--ar));min-height:44px;margin:0 0 clamp(0px,.5vh,8px) calc((var(--d) - var(--d2))/2);padding:0 14px 0 0;border-radius:30px;background:none;font-size:clamp(19px,min(1.3vw,2.8vh),34px);font-weight:400}html #ust-bant.sb :is(#sb-porta,#sb-plise) .sb-ar :is(.sb-or a,a.sb-kc)::before{flex:none;width:var(--d2);height:var(--d2);background:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23FFFFFF' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M5 12h14M13 6l6 6-6 6'/%3E%3C/svg%3E\") 50% 50%/54% no-repeat #3A5796}html #ust-bant.sb :is(#sb-porta,#sb-plise) .sb-ar a:is(:hover,:focus-visible){background:none}html #ust-bant.sb :is(#sb-porta,#sb-plise) .sb-ar a:is(:hover,:focus-visible)::before{background-color:#FFFFFF;background-position:62% 50%;transform:scale(1.1)}html #ust-bant.sb :is(#sb-porta,#sb-plise) .sb-ar :is(.sb-or a,a.sb-kc):is(:hover,:focus-visible)::before{background-color:#5578C4;background-position:66% 50%}html #ust-bant.sb :is(#sb-porta,#sb-plise) .sb-ar a:active::before{transform:scale(.96)}html #ust-bant.sb :is(#sb-porta,#sb-plise) .sb-ar a:is(:hover,:focus-visible) b,html #ust-bant.sb :is(#sb-porta,#sb-plise) .sb-ar :is(.sb-or a,a.sb-kc):is(:hover,:focus-visible){color:#9CC0FF}html #ust-bant.sb :is(#sb-porta,#sb-plise) .sb-ar a[aria-current],html #ust-bant.sb :is(#sb-porta,#sb-plise) .sb-ar .sb-or a[aria-current]{background:none;color:#FFCF9C;font-weight:500}html #ust-bant.sb :is(#sb-porta,#sb-plise) .sb-ar a[aria-current]::before{background-color:#FFCF9C;background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%230B1F44' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M5 12h14M13 6l6 6-6 6'/%3E%3C/svg%3E\")}#ust-bant.sb :is(#sb-porta,#sb-plise) .sb-ar>div{max-width:none;width:max-content}}@media (min-width:1100px) and (max-width:1365px){#ust-bant.sb :is(#sb-porta,#sb-plise) .sb-secili .sb-bol{--n:126px}#ust-bant.sb :is(#sb-porta,#sb-plise) .sb-secili .sb-bol:not(.sb-acik) .sb-sn b{font-size:34px}#ust-bant.sb :is(#sb-porta,#sb-plise) .sb-ar{padding-right:0}}";
  var D = document, H = D.documentElement, yol = location.pathname.replace(/index\.html$/, ""), PC = matchMedia("(min-width:1100px)");
  var ORTAK, LISTE, SINIF, SEC;
  var ARA = { orta: ["5", "6", "7"], lise: ["9", "10", "11"] };
  // ara sınıf ekranında aracın altındaki kısa söz (Tai'li listeyle aynı); # = sınıf
  var KISA = { "/karnemi-analiz-et.html": "Denemene göre hangi konulara çalışacağın", "/oyss.html": "#. sınıf yazılıların için kitapçıklar", "/yillik-plan.html": "Hangi konu hangi hafta işleniyor", "/ucretsiz-kaynaklar.html": "Dersine ve konuna göre ücretsiz kaynaklar" };
  var EV = '<svg class="sb-ev" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/></svg>', OK = '<svg class="sb-ok" viewBox="0 0 24 24" aria-hidden="true"><path d="m5 9 7 7 7-7"/></svg>';
  var LOGO = '<a class="sb-logo" href="/" aria-label="TaiFA ana sayfa"><img src="/gorsel/logo-koyu.png" alt="TaiFA"></a>';
  var yalin = function (a) { return a.split(/[?#]/)[0]; }, bag = function (m, s) { return '<a href="' + m[0] + '"' + (s ? " " + s : "") + ">" + m[1] + "</a>"; };
  // sahne: Tai'nin açılışında hangi aracın ekranı duruyor (adres hep "/")
  var tai = function () { var k = D.getElementById("tai-acilis"); return H.hasAttribute("data-acilis") && k && k.shadowRoot; };

  function kur(B) {
    ORTAK = B.herkes.slice(0, 2); SEC = B.herkes.slice(2); LISTE = { "8": B.araclar("8"), "12": B.araclar("12") }; SINIF = B.araclar("");
    var sag = B.querySelector(".ub-sag"), ic = D.createElement("div"), acik = null; B.classList.add("sb"); ic.className = "sb-ic";
    var yer = function (k) { return '<div class="sb-yer" data-k="' + k + '"><button type="button" class="sb-d" aria-expanded="false" aria-controls="sb-p' + k + '"></button><div class="sb-p" id="sb-p' + k + '" hidden></div></div>'; };
    ic.innerHTML = LOGO + '<a class="sb-d" href="/">' + EV + 'Ana sayfa</a>' + yer("8") + yer("12") + yer("orta") + yer("lise") + '<span class="sb-ad"></span>'; ic.appendChild(sag); B.appendChild(ic);
    [].forEach.call(sag.querySelectorAll("a"), function (a) { var h = a.getAttribute("href"); if (h === "/yks-netleri.html") a.hidden = true; else if (h !== "/#sayac" && a.id !== "umut-kutu") a.classList.add("sb-genis"); });
    var yerler = [].slice.call(ic.querySelectorAll(".sb-yer"));
    var nerede = function () { // { k: sınıf, ad: aracın adı }
      var g = tai(); if (g) { var o = g.querySelector(".oda"), a = o && o.dataset.yer === "gos" && g.querySelector(".gos .ana"), d = o && o.dataset.yer && g.querySelector(o.dataset.yer === "gos" ? ".gos .geri" : ".yon h2"), t = d ? d.textContent : "", n = /LGS/.test(t) ? "8" : /YKS/.test(t) ? "12" : (/(\d+)\. ?sınıf/.exec(t) || [])[1] || ""; return { k: n, ad: a ? adi(n, a.getAttribute("href") || "") : "" }; }
      if (yol === "/") return { k: window.TAI_SINIF || "", ad: "" };
      var n2 = B.getAttribute("data-sinif") || "", ad = adi(n2, yol); return ad || /^\/(hak|ile|giz|kvkk|404|kutum|sinifim|renk|baglam)/.test(yol) ? { k: ad ? n2 : "", ad: ad } : { k: "", ad: "" };
    };
    var adi = function (n, h) { h = yalin(h); var m = (LISTE[n] || []).concat(SINIF).filter(function (x) { return yalin(x[0]) === h; })[0]; return m ? m[1] : ""; };
    // aracın adı yalnız yer varsa yazar; butonlar hiçbir zaman kalkmaz
    // sığmayınca sırayla: önce sayfa adı, sonra sağdaki Okuma Antrenmanı ve Rengini Bul (listelerde dururlar). En az 12 px boşluk kalır
    var sigdir = function () {
      var a = ic.querySelector(".sb-ad"), son = yerler[yerler.length - 1], bos = function () {
        var s = [].filter.call(sag.children, function (e) { return e.offsetParent; })[0];
        return s ? s.getBoundingClientRect().left - (a.offsetParent ? a : son).getBoundingClientRect().right : 99;
      };
      a.hidden = false; B.classList.remove("sb-sik");
      if (bos() < 12) a.hidden = true;
      if (bos() < 12) B.classList.add("sb-sik");
    };
    addEventListener("resize", sigdir); if (D.fonts) D.fonts.ready.then(sigdir);
    if (window.ResizeObserver) new ResizeObserver(sigdir).observe(sag); // giriş yapınca ve "Gelen kutum" gelince
    // ara sınıf ekranı (kullanıcı, 2027-01-02): bandın altı üç eşit bölüm; basılan sınıf genişler, araçları içinde açılır, öbür ikisi basılır kalır
    var ekran = function (p, ara, N, baslik) {
      p.className = "sb-ekran"; p.setAttribute("role", "dialog"); p.setAttribute("aria-label", baslik);
      var sat = function (m, bu) { return bag(m, bu ? 'aria-current="page"' : ""); };
      p.innerHTML = '<div class="sb-uc">' + ara.map(function (s) {
        var bu = N.k === s, id = "sb-s" + s;
        return '<section class="sb-bol' + (bu ? " sb-bura" : "") + '"><button type="button" class="sb-sn" aria-expanded="false" aria-controls="' + id + '" aria-label="' + s + '. sınıf"><b>' + s + ". sınıf</b></button>" +
          '<div class="sb-ar" id="' + id + '" inert><div>' + SINIF.map(function (m) { return sat([m[0] + s, "<b>" + m[1] + "</b><span>" + (KISA[yalin(m[0])] || "").replace("#", s) + "</span>"], bu && N.ad === m[1]); }).join("") + '<a class="sb-kc" href="/#sinif-' + s + '">Yazılı tarihin ve bu haftanın konuları</a>' +
          '<div class="sb-bs" role="heading" aria-level="2">Ortak araçlar</div><div class="sb-or">' + ORTAK.concat(SEC).map(function (m) { return sat(m, yol === m[0]); }).join("") + "</div></div></div></section>";
      }).join("") + '</div><button type="button" class="sb-kapat"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>Kapat</button>';
    };
    // yenileyen bulunduğu ekranda kalır (kullanıcı, 2027-01-02): açık ekran ve sınıf yalnız bu sekmenin o adımında durur, yeni gelen baştan başlar
    var ilkD = history.state, yaz = function (k, n) { var s = Object.assign({}, history.state); delete s.sb; delete s.sn; if (k) { s.sb = k; if (n) s.sn = n; } history.replaceState(Object.keys(s).length ? s : null, ""); };
    var bolSec = function (p, b) { // b yoksa hepsi kapanır; açık olana yine basmak üçe döndürür
      var ac = b && b.getAttribute("aria-expanded") !== "true";
      [].forEach.call(p.querySelectorAll(".sb-bol"), function (s) { var bu = !!ac && s.firstChild === b; s.classList.toggle("sb-acik", bu); s.firstChild.setAttribute("aria-expanded", bu ? "true" : "false"); s.lastChild.inert = !bu; });
      p.firstChild.classList.toggle("sb-secili", !!ac); yaz(p.parentNode.dataset.k, ac ? b.textContent.replace(/\D/g, "") : "");
    };
    var ciz = function () {
      var N = nerede(), alt = function (k) { return '<div class="sb-alt">' + (k ? '<a href="/#tai-' + k + '">' + (k === "lgs" ? "LGS" : "YKS") + " sayfası</a>" : "") + (k === "yks" ? '<a href="/#msu">MSÜ</a>' : "") + ORTAK.map(function (m) { return bag(m, 'class="sb-dar"' + (yol === m[0] ? ' aria-current="page"' : "")); }).join("") + "</div>"; };
      B.toggleAttribute("data-sahne", !!tai()); sigdir(); // sayfa adı bantta yazmaz: beşinci buton gibi duruyordu (2027-01-02)
      // LGS ve YKS her sayfada aynı yerde, hiç kalkmaz (kullanıcı, 2027-01-02)
      yerler.forEach(function (y) {
        var k = y.dataset.k, ara = ARA[k], bu = ara ? ara.indexOf(N.k) >= 0 : N.k === k, b = y.firstChild, p = y.lastChild, baslik = { "8": "LGS", "12": "YKS", orta: "Ortaokul ara sınıflar", lise: "Lise ara sınıflar" }[k];
        b.classList.toggle("sb-bur", bu); b.innerHTML = "<span>" + baslik + "</span>" + OK;
        if (ara) {
          if (acik !== y) ekran(p, ara, bu ? N : { k: "", ad: "" }, baslik);
        } else {
          var L = LISTE[k]; p.innerHTML = '<div class="sb-l" style="grid-template-rows:repeat(' + Math.ceil(L.length / 2) + ',auto)">' + L.map(function (m) { return bag(m, bu && N.ad === m[1] ? 'aria-current="page"' : ""); }).join("") + "</div>" + alt(k === "8" ? "lgs" : "yks");
        }
      });
    };
    var ac = function (y, odak) { if (acik && acik !== y) kapat(); acik = y; var p = y.lastChild; p.hidden = false;
      if (ARA[y.dataset.k]) { // arkadaki sayfa kaymaz; kaydırma çubuğu kalkınca bant yerinden oynamaz
        bolSec(p, null); B.style.setProperty("--sb-kay", innerWidth - H.clientWidth + "px"); H.classList.add("sb-dur"); y.firstChild.setAttribute("aria-expanded", "true"); if (odak) p.querySelector("button").focus(); return;
      } p.style.left = "0"; y.firstChild.setAttribute("aria-expanded", "true"); var t = p.getBoundingClientRect().right - innerWidth + 12; if (t > 0) p.style.left = -t + "px"; if (odak) p.querySelector("a").focus(); };
    var kapat = function (odak) { if (!acik) return; var y = acik; acik = null; y.lastChild.hidden = true; if (ARA[y.dataset.k]) yaz(); H.classList.remove("sb-dur"); B.style.removeProperty("--sb-kay"); y.firstChild.setAttribute("aria-expanded", "false"); if (odak) y.firstChild.focus(); };
    var ISTE = {}, iste = function (k) { if (ISTE[k] || !ARA[k]) return; ISTE[k] = ARA[k].map(function (n, j) { // resim düşerse (zayıf internet) iki kez daha istenir, gelince o sınıfa verilir; yoksa fon boş kalıyordu
      var i = new Image(), t = 0, u = "/gorsel/sinif/" + n + ".webp"; i.onerror = function () { if (t++ < 3) setTimeout(function () { i.src = u + "?" + t; }, 700 * t); };
      i.onload = function () { if (!t) return; var st = D.getElementById("sabit-bant"); st.textContent = st.textContent.split(u + ")").join(i.src + ")"); }; i.src = u; return i; }); };
    PC.addEventListener("change", function () { if (!PC.matches) kapat(); });
    yerler.forEach(function (y) {
      ["pointerenter", "focusin", "pointerdown"].forEach(function (o) { y.firstChild.addEventListener(o, function () { iste(y.dataset.k); }); });
      y.firstChild.addEventListener("click", function () { acik === y ? kapat() : ac(y); });
      y.addEventListener("mouseenter", function () { if (acik && acik !== y && !ARA[acik.dataset.k] && !ARA[y.dataset.k]) ac(y); }); // listelerden biri açıkken yanındakine geçince o açılır
      y.addEventListener("focusout", function (e) { if (e.relatedTarget && !y.contains(e.relatedTarget) && acik === y) kapat(); });
      y.addEventListener("keydown", function (e) {
        var A = [].slice.call(y.lastChild.querySelectorAll("a,button")).filter(function (a) { return a.offsetParent && !a.closest("[inert]"); }), i = A.indexOf(D.activeElement);
        var sn = e.target.closest && e.target.closest(".sb-sn"); // sağ ve sol ok sınıftan sınıfa geçer
        if (sn && (e.key === "ArrowRight" || e.key === "ArrowLeft")) { e.preventDefault(); var S = [].slice.call(y.querySelectorAll(".sb-sn")); S[(S.indexOf(sn) + (e.key === "ArrowRight" ? 1 : 2)) % 3].focus(); return; }
        if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); if (acik !== y) ac(y, true); else A[(i + (e.key === "ArrowDown" ? 1 : A.length - 1) + (i < 0 && e.key === "ArrowUp" ? 1 : 0)) % A.length].focus(); }
      });
      y.lastChild.addEventListener("click", function (e) {
        var sn = e.target.closest(".sb-sn"); if (sn) { bolSec(y.lastChild, sn); return; }
        if (e.target.closest(".sb-kapat")) { kapat(true); return; }
        var a = e.target.closest("a"); if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return; var u = new URL(a.href); kapat();
        if (u.pathname === "/karnemi-analiz-et.html" && !a.hasAttribute("aria-current")) try { sessionStorage.removeItem("karneAcikAnaliz"); } catch (x) {} // menu.js gec() ile aynı: başka sınıfta eski analiz açılmasın
        if (u.hash === "#sayac" && yol === "/") { kapat(); return; } // pencereyi ana sayfanın kendi dinleyicisi açar; ikinci tıklama geri kapatıyordu
        if (u.pathname === "/" && yol === "/") { e.preventDefault(); location.href = a.href; location.reload(); }
      });
    });
    D.addEventListener("keydown", function (e) { if (e.key === "Escape" && acik) { e.preventDefault(); e.stopPropagation(); kapat(acik.contains(D.activeElement)); } }, true);
    D.addEventListener("pointerdown", function (e) { if (acik && !acik.contains(e.target)) kapat(); }, true);
    ciz(); addEventListener("taifa-sinif", ciz);
    // Tai'nin sınıf seçimi de bu ekranı açar: ara sınıf araçlarına tek kapı (kullanıcı, 2027-01-02)
    window.TAI_SINIF_EKRANI = function (n) { var y = yerler.filter(function (e) { var a = ARA[e.dataset.k]; return a && a.indexOf(String(n)) >= 0; })[0]; if (!y || !PC.matches) return false; if (acik !== y) ac(y); var b = y.querySelector('[aria-controls="sb-s' + n + '"]'); if (b.getAttribute("aria-expanded") !== "true") b.click(); b.focus({ preventScroll: true }); return true; };
    if (ilkD && ilkD.sb && (performance.getEntriesByType("navigation")[0] || {}).type === "reload") { var yn = yerler.filter(function (y) { return y.dataset.k === ilkD.sb; })[0]; if (yn && ARA[ilkD.sb]) { ac(yn); if (ilkD.sn) window.TAI_SINIF_EKRANI(ilkD.sn); } }
    // Tai'nin sahnesi: kendi üst şeridi kalkar, bant onun yerini tutar
    if (yol === "/") {
      var bagla = function () { var g = tai(); if (g && !g.querySelector("#sb-ic-stil")) { var s = D.createElement("style"); s.id = "sb-ic-stil"; s.textContent = ".ust{visibility:hidden!important}.ust *{visibility:hidden!important}.k>.ses{top:80px!important}"; g.appendChild(s); new MutationObserver(ciz).observe(g.querySelector(".oda"), { attributes: true, subtree: true, childList: true, attributeFilter: ["data-yer", "data-hal", "data-g"] }); } ciz(); };
      new MutationObserver(bagla).observe(H, { attributes: true, attributeFilter: ["data-acilis"] }); bagla();
    }
    dispatchEvent(new Event("resize")); // menu.js yeni boyu --umut-nav-h'ye yazar
    return sag;
  }

  function oyun(sag) { // Liseni Bul, PC: "Sesi kapat" banda geçer, "Siteye dön" kalkar. Telefonda sayfa olduğu gibi kalır
    var ses = D.getElementById("sesB"); if (!ses) return; var yr = D.createComment("ses"); ses.parentNode.insertBefore(yr, ses);
    var koy = function () { H.classList.toggle("sb-o", PC.matches); if (PC.matches) sag.insertBefore(ses, sag.firstChild); else yr.parentNode.insertBefore(ses, yr); }; koy(); PC.addEventListener("change", koy);
  }

  var hazir = function (f) { if (D.readyState === "loading") D.addEventListener("DOMContentLoaded", f); else f(); };
  var basla = function () {
    if (!PC.matches || window.SABIT_BANT > 1) return; var B = D.getElementById("ust-bant"); if (!B) return; window.SABIT_BANT = 2;
    var st = D.createElement("style"); st.id = "sabit-bant"; st.textContent = CSS; D.head.appendChild(st);
    var yz = D.createElement("link"); yz.rel = "stylesheet"; yz.href = "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500..600&family=Source+Sans+3:wght@400;500&display=swap";
    yz.onload = function () { if (D.fonts && D.fonts.load) D.fonts.load("600 64px 'Bricolage Grotesque'", "5. sınıf").catch(function () {}); }; D.head.appendChild(yz); // sınıf adları basmadan önce hazır olsun
    var s = kur(B); hazir(function () { D.head.appendChild(st); if (D.querySelector('body>main>a[href="/"]')) H.classList.add("sb-404"); if (H.classList.contains("oyun")) oyun(s); });
  };
  basla(); PC.addEventListener("change", basla);
})();
/* SABIT-BANT-SON */
