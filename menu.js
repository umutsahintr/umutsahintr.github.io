/* Telefonda sağ kenarda duran ince şerit (2026-12-24, kullanıcının tarifi): her araç ana sayfadaki kartının renginde bir sekme; basınca yalnız o sekme genişler, simgesi ve adı çıkar; bir daha basınca sayfaya gidilir.
   TaiCubuk([{ad, adres, simge, simdi, renk}]) kurar ya da yeniler; renk = karne|puan|tercih|ozel|konu|yazili|plan|kaynak|ev. TaiCubuk([]) kaldırır. */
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
    "#tcubuk .t-ozel{--z:#F2EDFD;--c:#D7C8F6;--i:#6236B0}html[data-tema=koyu] #tcubuk .t-ozel{--z:#2D2C5E;--c:#544F97;--i:#CDB9FF}" +
    "#tcubuk .t-konu{--z:#E3F5F7;--c:#AFDDE4;--i:#0B6570}html[data-tema=koyu] #tcubuk .t-konu{--z:#143E50;--c:#2B6A7E;--i:#93DCE8}" +
    "#tcubuk .t-yazili{--z:#FDECF2;--c:#F4C5D6;--i:#A3245A}html[data-tema=koyu] #tcubuk .t-yazili{--z:#402A4B;--c:#75496F;--i:#FFB5CF}" +
    "#tcubuk .t-plan{--z:#F1F6DF;--c:#D2DFA4;--i:#50680F}html[data-tema=koyu] #tcubuk .t-plan{--z:#33401F;--c:#5F7435;--i:#CFE58A}" +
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
      ["/lgs-puan.html", "Puan ve Yüzdelik"],
      ["/lgs-tercih.html", "Tercih Robotu"],  // 2026-12-12 (kullanıcı)
      ["/ozel-yabanci-liseler.html", "Özel Yabancı Liseler"],  // 2026-12-12 (kullanıcı)
      ["/ucretsiz-kaynaklar.html#8", "Ücretsiz MEB Kaynakları"] ] },  // 2026-12-10: 8. sınıf kaynakları
    { ad: "YKS", kim: "12. sınıf ve mezun", sinif: ["Lise", [9, 10, 11]], alt: [
      ["/karnemi-analiz-et.html?sinav=yks", "Karnemi Analiz Et"],
      ["/yks-konu-dagilimi.html", "Konu Dağılımı"],  // 2026-12-07 (TYT, SAY, EA, SÖZ, DİL)
      ["/yks-puan.html", "Puan ve Sıra"],  // 2026-12-06: Karnemi Analiz Et içinden ayrı modül yapıldı
      ["/yks-tercih.html", "Tercih Robotu"],  // 2026-12-12
      ["/ucretsiz-kaynaklar.html#12", "Ücretsiz MEB Kaynakları"] ] }  // 2026-12-10: 12. sınıf kaynakları
  ];
  var HERKES = [["/baglam-gucu.html", "Okuma Antrenmanı"], ["/renk/", "Rengini Bul"], ["/#sayac", "Sınav Sayacı"]];  // sınıf ayırmayan araçlar
  var SINIF_BAG = [["/karnemi-analiz-et.html?sinif=", "Karnemi Analiz Et"], ["/oyss.html#", "Yazılı Senaryoları"], ["/ucretsiz-kaynaklar.html#", "Ücretsiz MEB Kaynakları"], ["/yillik-plan.html#", "MEB Yıllık Planları"]];  // 2026-12-22: LGS/YKS grubuna satır eklenmedi (PC menüsü 540–1090 px yükseklikte taşıyordu); 8 ve 12 ana sayfadaki Müfredat Sayacı'ndan
  var yol = location.pathname.replace(/index\.html$/, "");
  var html = document.documentElement;
  var GENIS = "(min-width:1100px)"; // PC üst bandı bu genişlikten itibaren
  if (yol === "/") html.classList.add("umut-ana");
  var DESTEK = html.hasAttribute("data-tema-destek"), tema = "acik";
  try { tema = localStorage.getItem("taiTema") || (window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches ? "koyu" : "acik"); } catch (e) {}
  if (DESTEK && tema === "koyu") html.setAttribute("data-tema", "koyu");

  var T = "#FF7A00", M = "#0D47A1", K = "#1F2937";
  // 2026-12-23 (kullanıcı, görselle onayladı): telefon ve tablette tek sıralık bant: logo, sınıf, Menü, hesap. Eski üç sıralık şerit ve açılır listeler kalktı.
  // Sınıf ve Menü alttan açılan pencerelerdir (dialog.tb-p). Önceki: _eski/2026-12-23_telefon_bandi_oncesi/
  var NV = "#umut-modul-nav", YZ = "'Onest',system-ui,-apple-system,'Segoe UI',Arial,sans-serif", DAR = "@media not all and " + GENIS;
  var css =
    // sayfa, menü yüksekliği kadar aşağıdan başlar (sayfanın kendi yükseklik ayarı menüyü etkilemez)
    "html{padding-top:var(--umut-nav-h,60px)!important;scroll-padding-top:calc(var(--umut-nav-h,0px) + var(--tai-bas-h,0px))}" +
    NV + "{--tb-y:var(--yuzey,#fff);--tb-i:var(--yazi,#0B1F44);--tb-c:var(--cizgi,#DCE3EE);--tb-k:transparent;--tb-v:#0B1F44;--tb-vy:#fff;" +
    "position:fixed;top:0;left:0;right:0;z-index:1000;display:flex;align-items:center;gap:8px;height:60px;padding:0 12px;margin:0;box-sizing:border-box;background:var(--tb-y);color:var(--tb-i);border-bottom:1px solid var(--tb-c);font:600 16px/1.2 " + YZ + "}" +
    "html[data-tema=koyu] " + NV + "{--tb-v:#F1F4FA;--tb-vy:#0B1F44}" +
    // LGS seçiliyken bant turuncu, sınıf düğmesi lacivert (PC bandıyla aynı kural); koyu modda da
    "html " + NV + "[data-sinif='8']{--tb-y:#FF7A00;--tb-i:#0B1F44;--tb-c:#fff;--tb-k:#fff;--tb-v:#0B1F44;--tb-vy:#fff;border-bottom-color:#FF7A00}" + NV + "[data-sinif='8'] .umut-logo img{content:url(/gorsel/logo-lgs.png)}" +
    NV + " .umut-logo{flex:none;margin-right:auto;display:flex;align-items:center;min-height:44px}" + NV + " .umut-logo img{display:block;height:29px;width:auto}" +
    NV + " .tb-d{flex:none;min-height:44px;padding:0 13px;display:inline-flex;align-items:center;gap:8px;border:1px solid var(--tb-c);border-radius:12px;background:var(--tb-k);color:var(--tb-i);font:inherit;font-weight:700;white-space:nowrap;cursor:pointer}" +
    NV + " .tb-s::after{content:'';width:7px;height:7px;margin-top:-4px;border:solid;border-width:0 2.4px 2.4px 0;transform:rotate(45deg)}" +
    NV + " .tb-s.var{background:var(--tb-v);border-color:var(--tb-v);color:var(--tb-vy)}" + NV + " .tb-s:not(.var){background:#FF7A00;border-color:#FF7A00;color:#0B1F44}" +
    NV + " #tai-tema{display:none}" +
    // hesap düğmesi (içini hesap.js günceller): sığarsa "Giriş" yazılı, sığmazsa yalnız simge (.tb-dar, olc() koyar)
    "#umut-hesap{flex:none;display:inline-flex;align-items:center;justify-content:center;gap:6px;box-sizing:border-box;border:1px solid var(--tb-c);border-radius:999px;background:var(--tb-k);color:var(--tb-i);font:600 16px/1.3 " + YZ + ";white-space:nowrap;cursor:pointer}" +
    "#umut-hesap .u-simge{width:21px;height:21px;flex:none}#umut-hesap .u-harf{display:inline-flex;align-items:center;justify-content:center;width:34px;height:34px;border-radius:50%;background:#FF7A00;color:#0B1F44;font-weight:800;font-size:16px}#umut-hesap .u-yazi,.u-kisa{display:none}" +
    NV + " #umut-hesap{font-weight:700;height:44px;min-width:44px;padding:0 13px 0 10px}" + NV + " #umut-hesap:not(.girildi) .u-kisa{display:inline}" + NV + ".tb-dar #umut-hesap,"+ NV + " #umut-hesap.girildi{width:44px;padding:0}" + NV + ".tb-dar #umut-hesap .u-kisa{display:none!important}" +
    NV + "[data-sinif='8'] #umut-hesap .u-harf{background:#0B1F44;color:#fff}" +
    "#tai-tema{flex:none;width:40px;height:40px;border-radius:50%;border:1px solid var(--cizgi2,#B9C4D6);background:transparent;color:var(--yazi,#0B1F44);display:inline-grid;place-items:center;cursor:pointer;padding:0}#tai-tema:hover{background:var(--yuzey2,#E9EEF6)}#tai-tema svg{width:19px;height:19px}#tai-tema .t-gunes{display:none}html[data-tema=koyu] #tai-tema .t-gunes{display:block}html[data-tema=koyu] #tai-tema .t-ay{display:none}" +
    NV + " a:focus-visible," + NV + " button:focus-visible{outline:2.5px solid #0B1F44;outline-offset:2px}html[data-tema=koyu] " + NV + ":not([data-sinif='8']) :focus-visible{outline-color:#F1F4FA}" +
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
    ".tb-p .tb-l>*::after{content:'';flex:none;width:8px;height:8px;border:solid var(--p-i2);border-width:2.4px 2.4px 0 0;transform:rotate(45deg)}.tb-p .tb-l>[aria-current]{background:var(--p-s);font-weight:700}" +
    ".tb-p .tb-iki{display:grid;grid-template-columns:1fr 1fr;gap:8px}.tb-p .tb-uc{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:8px}" +
    ".tb-p .tb-k{min-height:50px;padding:6px 8px;border:1px solid var(--p-c);border-radius:12px;background:var(--p-y);color:var(--p-i);font-size:17px;font-weight:700;line-height:1.2}.tb-p .tb-iki .tb-k{min-height:64px}.tb-p .tb-k b{display:block;font:800 22px/1.1 'Bricolage Grotesque'," + YZ + "}.tb-p .tb-k small{display:block;margin-top:2px;font-size:16px;font-weight:400;color:var(--p-i2)}" +
    ".tb-p .tb-k[aria-pressed=true]{background:var(--p-v);border-color:var(--p-v);color:var(--p-vy)}.tb-p .tb-k[aria-pressed=true] small{color:inherit}.tb-p .tb-k:disabled{opacity:.45;cursor:default}" +
    ".tb-p .tb-cok{display:flex;align-items:center;gap:12px;min-height:48px;margin-top:8px;cursor:pointer}.tb-p .tb-cok input{width:24px;height:24px;margin:0;accent-color:#FF7A00}.tb-p .tb-not{margin:0 0 6px;color:var(--p-i2)}" +
    ".tb-p .tb-tm,.tb-p .tb-kl{display:block;width:100%;min-height:50px;margin-top:8px;border:1px solid var(--p-c);border-radius:14px;background:none;color:var(--p-i);font-size:17px;font-weight:700}.tb-p .tb-tm{background:#FF7A00;border-color:#FF7A00;color:#0B1F44}.tb-p .tb-tm:disabled{opacity:.45;cursor:default}" +
    ".tb-p a:focus-visible,.tb-p button:focus-visible,.tb-p input:focus-visible{outline:2.5px solid #FF7A00;outline-offset:-2px}" +
    "@media(min-width:561px) and (max-width:1099px){dialog.tb-p{bottom:16px;border-radius:22px;padding:22px 20px}}" +
    // PC'de araç satırının başında sınıfın kendi sayfasına dönüş
    "#ust-bant .ub-ic .ub-ev{gap:7px;margin-right:9px;color:var(--ub-i)!important;font-weight:600}#ust-bant .ub-ic .ub-ev svg{width:18px;height:18px;flex:none}#ust-bant .ub-ic .ub-ev[aria-current]{font-weight:700}#ust-bant .ub-ic .ub-ev:not([aria-current])+a{color:var(--ub-i);font-weight:700}.tb-p .tb-l svg{flex:none;width:20px;height:20px;margin-right:-2px}.tb-p .tb-l svg+span{flex:1}#ust-bant .ub-ic .ub-ev::after{content:'';width:1px;height:20px;margin:0 -10px 0 6px;background:var(--ub-c)}@media(min-width:1100px) and (max-width:1339px){#ust-bant .ub-ic .ub-ev span{display:none}#ust-bant .ub-ic .ub-ev{margin-right:6px}}" +
    "@media print{" + NV + ",#ust-bant,dialog.tb-p{display:none!important}html{padding-top:0!important}}";
  if (yol === "/lgs-puan.html") css += "@media(min-width:701px){.sonuc{top:calc(var(--umut-nav-h,0px) + var(--tai-bas-h,0px) + 12px)!important}}";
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
  nav.setAttribute("aria-label", "Menü");
  // solda logo (ana sayfaya götürür); "Ana Sayfa" düğmesi de kalır
  var logo = document.createElement("a"); logo.className = "umut-logo"; logo.href = "/"; logo.setAttribute("aria-label", "TaiFA ana sayfa");
  var li = document.createElement("img"); li.src = DESTEK && tema === "koyu" ? "/gorsel/logo-koyu.png" : "/gorsel/logo.png"; li.alt = "TaiFA"; li.width = 103; li.height = 34; logo.appendChild(li); nav.appendChild(logo);
  // 2026-12-23 (kullanıcı, görselle onayladı) PC üst bandı: sol menünün yerine iki satır, üstte sabit. Üst satır: logo, seçilen sınıf, herkese açık araçlar, hesap.
  // Alt satır: yalnız seçilen sınıfın araçları. Seçim "taifaSinif" = { l: ["8","10"], a: "8" }, yalnız bu cihazda. Sayfalar kilitlenmez: başka sınıfın sayfası da açılır.
  // Telefon ve tablet bandı (#umut-modul-nav) aynı seçimi kullanır. Taslak: belgeler/arayuz_onerisi/ust_bant_2026-12-23/
  var dar = function () { nav.classList.remove("tb-dar"); if (nav.scrollWidth > nav.clientWidth) nav.classList.add("tb-dar"); }; // sığmazsa hesap düğmesi yalnız simge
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
      if (n === "8") return MODULLER.filter(function (m) { return m.ad === "LGS"; })[0].alt.slice(0, 5).concat([["/oyss.html?yazili=2#8", "Yazılı Senaryoları"], ["/ucretsiz-kaynaklar.html#8", "Ücretsiz MEB Kaynakları"]]);
      if (n === "12") { var y = MODULLER.filter(function (m) { return m.ad === "YKS"; })[0].alt.slice(); y.splice(y.length - 1, 0, ["/oyss.html?yazili=2#12", "Yazılı Senaryoları"]); return y; } // 12. sınıfın yalnız 2. yazılı dosyaları var
      return [0, 1, 3, 2].map(function (i) { return [SINIF_BAG[i][0] + n, SINIF_BAG[i][1]]; });
    };
    var e = function (t, c, y) { var x = document.createElement(t); if (c) x.className = c; if (y) x.textContent = y; if (t === "button") x.type = "button"; return x; };
    var ic = e("div", "ub-ust"), sol = e("div", "ub-sinif"), sag = e("div", "ub-sag"), alt = e("div", "ub-alt"), altIc = e("div", "ub-ic");
    var lg = e("a", "ub-logo"); lg.href = "/"; lg.setAttribute("aria-label", "TaiFA ana sayfa"); lg.appendChild(li.cloneNode()); ic.appendChild(lg);
    HERKES.forEach(function (m) { var a = e("a", "", m[1]); a.href = m[0];
      if (yol === m[0]) a.setAttribute("aria-current", "page"); sag.appendChild(a); });
    ic.appendChild(sol); ic.appendChild(sag); alt.appendChild(altIc); bant.appendChild(ic); bant.appendChild(alt);

    var kapa = function (odak) { if (!panel) return; panel.remove(); panel = null; var d = sol.querySelector(".ub-deg"); if (d) { d.setAttribute("aria-expanded", "false"); if (odak) d.focus(); } };
    // 2026-12-23 (kullanıcı: "değiştirdiğimde hiçbir şey değişmemiş gibi görünüyor"): sınıf değişince sayfa da değişir.
    // Aynı aracın o sınıfa ait sayfası açılır (LGS Puan → YKS Puan); o sınıfta yoksa ana sayfa o sınıfın araçlarıyla gelir.
    var karsiligi = function (n) {
      if (yol === "/karnemi-analiz-et.html") return yol + (n === "8" ? "?sinav=lgs" : n === "12" ? "?sinav=yks" : "?sinif=" + n);
      if (yol === "/oyss.html") return n === "12" ? "/oyss.html?yazili=2#12" : yol + location.search + "#" + n;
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
    var kaldir = function () { yaz([], ""); elle = ""; if (yol !== "/") { location.href = "/"; return; } ciz(); window.scrollTo(0, 0); };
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
      kl.addEventListener("click", kaldir);
      [k, et, not, tm, kl].forEach(function (x) { panel.appendChild(x); }); tazele(); sol.appendChild(panel); (k.querySelector("[aria-pressed=true]") || k.firstChild).focus();
    };
    // ---------- telefon ve tablet: tek sıralık bant (#umut-modul-nav) ve alttan açılan iki pencere ----------
    var sd = e("button", "tb-d tb-s"), md = e("button", "tb-d", "Menü"), tp = null;
    [sd, md].forEach(function (b) { b.setAttribute("aria-haspopup", "dialog"); nav.appendChild(b); });
    var pencere = function (ad, donus) {
      var p = e("dialog", "tb-p"), bs = e("div", "tb-bas"), h = e("h2", "", ad), x = e("button", "tb-x", "×"); h.id = "tb-ad"; h.tabIndex = -1; p.setAttribute("aria-labelledby", "tb-ad"); x.setAttribute("aria-label", "Kapat");
      bs.appendChild(h); bs.appendChild(x); p.appendChild(bs); x.addEventListener("click", function () { p.kapat(); });
      p.addEventListener("click", function (o) { if (o.target === p) { var r = p.getBoundingClientRect(); if (o.clientY < r.top || o.clientY > r.bottom || o.clientX < r.left || o.clientX > r.right) p.kapat(); } }); // perdeye basınca kapanır
      // kapanış aynı anda biter (tarayıcının "close" olayı geç gelebiliyor): menüden açılan üyelik penceresi bunun üstüne binmesin
      var acik = true; p.kapat = function () { if (!acik) return; acik = false; if (p.open && p.close) p.close(); p.remove(); tp = null; html.style.overflow = ""; donus.focus({ preventScroll: true }); };
      p.addEventListener("cancel", function (o) { o.preventDefault(); p.kapat(); }); p.addEventListener("close", p.kapat);
      p.goster = function () { document.body.appendChild(p); html.style.overflow = "hidden"; tp = p; if (p.showModal) p.showModal(); else p.setAttribute("open", ""); h.focus({ preventScroll: true }); };
      return p;
    };
    var sinifPen = function () {
      var S = oku(), a = aktif(), secili = S.l.length ? S.l.slice() : a ? [a] : [], cok = secili.length > 1, p = pencere("Hangi sınıf?", sd), D = [];
      var kutu = function (kap, n, ic) { var b = e("button", "tb-k"); b.innerHTML = ic; if (ic === n) b.setAttribute("aria-label", ad(n)); b.addEventListener("click", function () {
        if (!cok) { p.kapat(); yaz([n], n); gec(n); return; }
        var i = secili.indexOf(n); if (i >= 0) secili.splice(i, 1); else secili.push(n); tazele(); }); kap.appendChild(b); D.push([n, b]); };
      if (S.l.length > 1) { var g = e("div", "tb-l"); g.style.marginBottom = "14px"; S.l.forEach(function (n) { var c = cocuk(n), b = e("button", "", (c ? c + " · " : "") + ad(n)); if (n === a) b.setAttribute("aria-current", "true"); b.addEventListener("click", function () { p.kapat(); if (n !== aktif()) gec(n); }); g.appendChild(b); }); p.appendChild(g); }
      var iki = e("div", "tb-iki"), uc = e("div", "tb-uc"); kutu(iki, "8", "<b>LGS</b><small>8. sınıf</small>"); kutu(iki, "12", "<b>YKS</b><small>12. sınıf ve mezun</small>");
      ["5", "6", "7", "9", "10", "11"].forEach(function (n) { kutu(uc, n, n); });
      var et = e("label", "tb-cok"), on = e("input"), not = e("p", "tb-not", "En çok " + EN_COK + " sınıf seçebilirsin."), tm = e("button", "tb-tm", "Tamam"), kl = e("button", "tb-kl", "Seçimi kaldır");
      on.type = "checkbox"; on.checked = cok; et.appendChild(on); et.appendChild(document.createTextNode("Birden çok sınıf seçmek istiyorum")); kl.hidden = !S.l.length;
      var tazele = function () { D.forEach(function (x) { var v = secili.indexOf(x[0]) >= 0; x[1].setAttribute("aria-pressed", v ? "true" : "false"); x[1].disabled = cok && !v && secili.length >= EN_COK; }); not.hidden = !(cok && secili.length >= EN_COK); tm.hidden = !cok; tm.disabled = !secili.length; };
      on.addEventListener("change", function () { cok = on.checked; if (!cok) secili = secili.slice(0, 1); tazele(); });
      tm.addEventListener("click", function () { var n = secili.indexOf(aktif()) >= 0 ? aktif() : HEPSI.filter(function (x) { return secili.indexOf(x) >= 0; })[0]; p.kapat(); yaz(secili, n); gec(n); });
      kl.addEventListener("click", function () { p.kapat(); kaldir(); });
      [iki, uc, et, not, tm, kl].forEach(function (x) { p.appendChild(x); }); tazele(); p.goster();
    };
    // ana sayfaya "LGS sayfası" ile gelindi (#lgs/#yks, sınıf seçili değil): PC bandı o sınıfta kalır; yalnız görünüm, kayıt ve süzme değişmez. Kart kapanınca ya da değişince bant eski hâline döner
    var kart = "", kartOku = function () { return yol === "/" && !oku().l.length ? { "#lgs": "8", "#yks": "12" }[location.hash] || "" : ""; };
    window.addEventListener("taifa-kart", function () { if (kart) { kart = ""; ciz(true); } });
    // sınıfın kendi sayfası: ana sayfada o sınıfın araçları açık (2026-12-24, kullanıcı: "başladığı yere dönmek")
    var evGit = function (n) { return oku().l.length ? "/" : n === "8" ? "/#lgs" : n === "12" ? "/#yks" : "/"; };
    var evBag = function (n, c) { var a = e("a", c); a.href = evGit(n); a.addEventListener("click", function () { if (!oku().l.length && n !== "8" && n !== "12") yaz([n], n); }); a.appendChild(e("span", "", ad(n) + " sayfası")); a.insertAdjacentHTML("afterbegin", '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/></svg>'); return a; }; // ara sınıfın sayfası ancak sınıf seçiliyken var
    // telefon ve tablet: sağ kenardaki ince renkli şerit (TaiCubuk, dosyanın başında). Ana sayfada yok, araçlar zaten orada
    var RENK = [["Karnemi", "karne", "M5 3h14v18H5zM9 8h6M9 12h6M9 16h3"], ["Konu", "konu", "M4 5h16v14H4zM4 10h16M10 5v14"], ["Puan", "puan", "M4 19V11M10 19V5M16 19v-6M21 19H3"], ["Tercih", "tercih", "M9 6h11M9 12h11M9 18h11M4 6l1 1 1.6-2M4 12l1 1 1.6-2M4 18l1 1 1.6-2"], ["Özel", "ozel", "M3 20h18M5 20V9l7-5 7 5v11M10 20v-5h4v5"], ["Yazılı", "yazili", "M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5"], ["Ücretsiz", "kaynak", "M12 6c-2-1.6-5-2-8-2v14c3 0 6 .4 8 2 2-1.6 5-2 8-2V4c-3 0-6 .4-8 2zM12 6v14"], ["MEB", "plan", "M5 5h14v15H5zM5 10h14M9 3v4M15 3v4"]];
    var cubukCiz = function (n) { if (yol === "/" || !n) { window.TaiCubuk([]); return; } var p0 = sayfaninki();
      window.TaiCubuk([{ ad: ad(n) + " sayfası", adres: evGit(n), simge: "M4 11l8-7 8 7v9h-5v-6H9v6H4z", renk: "ev" }].concat(araclar(n).map(function (m) { var r = RENK.filter(function (x) { return m[1].indexOf(x[0]) === 0; })[0] || RENK[7];
        return { ad: m[1], adres: m[0], simge: r[2], renk: r[1], simdi: m[0].split(/[?#]/)[0] === yol && (!p0 || p0 === n) }; }))); };
    document.addEventListener("click", function (o) { var n = aktif(); if (!o.defaultPrevented && o.target.closest && o.target.closest("#tcubuk .t-ev") && n && !oku().l.length && n !== "8" && n !== "12") yaz([n], n); }); // ara sınıfın sayfası ancak sınıf seçiliyken var
    var menuPen = function () {
      var n = aktif(), p0 = sayfaninki(), ana = yol === "/", p = pencere(n && !ana ? ad(n) + " araçların" : "Menü", md), ek = e("div", "tb-l");
      var dug = function (y, f) { var b = e("button", "", y); b.addEventListener("click", function () { p.kapat(); f(); }); ek.appendChild(b); };
      if (n && !ana) { var l = e("div", "tb-l"), ev = evBag(n, ""); ev.addEventListener("click", function () { p.kapat(); }); l.appendChild(ev); araclar(n).forEach(function (m) { var a = e("a", "", m[1]); a.href = m[0]; if (m[0].split(/[?#]/)[0] === yol && (!p0 || p0 === n)) a.setAttribute("aria-current", "page"); a.addEventListener("click", function () { p.kapat(); }); l.appendChild(a); }); p.appendChild(l); p.appendChild(e("h3", "", "Her sınıf için")); } // ana sayfada araçlar zaten sayfada
      if (!n && !ana) dug("Sınıfını seç", sinifPen);
      HERKES.forEach(function (m) { var a = e("a", "", m[1]); a.href = m[0]; if (yol === m[0]) a.setAttribute("aria-current", "page"); a.addEventListener("click", function () { p.kapat(); }); ek.appendChild(a); });
      if (!hd.classList.contains("girildi")) dug("Üye ol / Giriş yap", function () { hd.click(); });
      if (DESTEK) dug(html.getAttribute("data-tema") === "koyu" ? "Açık görünüm" : "Koyu görünüm", function () { document.getElementById("tai-tema").click(); });
      p.appendChild(ek); p.goster();
    };
    sd.addEventListener("click", sinifPen); md.addEventListener("click", menuPen);
    if (window.matchMedia(GENIS).addEventListener) window.matchMedia(GENIS).addEventListener("change", function () { if (tp) tp.kapat(); });
    var telCiz = function (n) { cubukCiz(n); if (n) nav.setAttribute("data-sinif", n); else nav.removeAttribute("data-sinif"); sd.textContent = n ? ad(n) : "Sınıf seç"; sd.classList.toggle("var", !!n); sd.setAttribute("aria-label", n ? ad(n) + ", sınıfı değiştir" : "Sınıf seç"); };
    var odakla = function () { var d = sol.querySelector(".ub-deg"); if (d) d.focus({ preventScroll: true }); };
    // elle seçilen > sayfanın sınıfı (seçilenler arasındaysa ya da hiç seçim yoksa) > son kullanılan
    var aktif = function () { var S = oku(), p = sayfaninki(); if (elle && S.l.indexOf(elle) >= 0) return elle; if (p && (!S.l.length || S.l.indexOf(p) >= 0)) return p; return S.a; };
    var ciz = function (yalniz) {
      if (kart) kart = kartOku(); var S = oku(), asil = aktif(), n = asil || kart, p = sayfaninki(); kapa(); sol.textContent = ""; altIc.textContent = "";
      if (asil) kart = ""; sonL = S.l.join(); if (S.l.length && n !== S.a) yaz(S.l, n);
      bant.classList.toggle("ub-bos", !n); bant.setAttribute("data-sinif", n);
      if (!n) { sol.appendChild(e("span", "ub-soru", "Sınıfın")); HEPSI.forEach(function (x, i) { if (i === 4) sol.appendChild(e("i")); var b = e("button", "ub-d", ad(x, true)); if (x !== "8" && x !== "12") b.setAttribute("aria-label", ad(x));
        b.addEventListener("click", function () { yaz([x], x); gec(x); odakla(); }); sol.appendChild(b); }); }
      else {
        var L = S.l.length ? S.l : [n]; L.forEach(function (x) { var c = L.length === 2 ? cocuk(x) : "", b = e("button", "ub-d", (c ? c + " · " : "") + ad(x, L.length > 2)); b.setAttribute("aria-pressed", x === n ? "true" : "false"); if (L.length > 2) b.setAttribute("aria-label", ad(x));
          b.addEventListener("click", function () { if (x !== aktif()) gec(x); }); sol.appendChild(b); });
        var d = e("button", "ub-deg", "Değiştir"); d.setAttribute("aria-label", "Sınıfı değiştir"); d.setAttribute("aria-expanded", "false"); d.addEventListener("click", function (o) { o.stopPropagation(); if (panel) kapa(); else { d.setAttribute("aria-expanded", "true"); panelAc(); } }); sol.appendChild(d);
        if (yol !== "/" || kart) { var ev = evBag(n, "ub-ev"); if (kart) ev.setAttribute("aria-current", "page"); ev.setAttribute("aria-label", ad(n) + " sayfası"); ev.title = ad(n) + " sayfası"; altIc.appendChild(ev); }
        araclar(n).forEach(function (m) { var a = e("a", "", m[1]); a.href = m[0]; if (m[0].split(/[?#]/)[0] === yol && (!p || p === n)) a.setAttribute("aria-current", "page"); altIc.appendChild(a); });
      }
      telCiz(asil); boy(); if (yalniz) return; window.TAI_SINIF = asil; window.dispatchEvent(new Event("taifa-sinif"));
    };
    var boy = function () { if (!window.matchMedia(GENIS).matches) dar(); else if (bant.parentNode) html.style.setProperty("--umut-nav-h", bant.offsetHeight + "px"); };
    document.addEventListener("click", function (o) { if (panel && !panel.contains(o.target)) kapa(); });
    document.addEventListener("keydown", function (o) { if (o.key === "Escape") kapa(true); });
    window.addEventListener("hashchange", function () { elle = ""; kart = kartOku(); ciz(); });
    window.addEventListener("taifa-kim", function () { elle = ""; ciz(); });
    window.addEventListener("storage", function (o) { if (o.key !== "taifaSinif") return; var y = oku().l.join(); if (y !== sonL) ciz(); }); // başka sekmede sınıf listesi değiştiyse; yalnız etkin sınıf değiştiyse dokunma (iki sekme birbirinin üstüne yazmasın)
    window.TAI_SINIF_SEC = function (n) { yaz([n], n); gec(n); sd.focus({ preventScroll: true }); }; // ana sayfadaki sınıf kartları
    bant.sag = sag; bant.logo = lg.firstChild; kart = kartOku(); ciz();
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
/* DUYURU-BAS */
/* TaiFA duyuru şeridi (2026-12-24). Kullanım: TaiDuyuru([{metin:"Kısa tam cümle.", adres:"/sayfa.html"}, …])
   İsteğe bağlı sinif:["8","12"] → yalnız o sınıf seçiliyken görünür ("" = sınıf seçilmemiş).
   Cümle telefonda en çok iki satırdır (en çok ~65 harf). Üst bandın altında, sayfa akışında durur; sayfayla birlikte kayar. */
(function () {
  "use strict";
  var KAYIT = "taifaDuyuruKapali", G = "(min-width:1100px)", d = document, HAM = [], kok, sakin, yenile, tekrar = [];
  var IK = { kapat: "M6 6l12 12M18 6L6 18", geri: "M14.5 6l-6 6 6 6", ileri: "M9.5 6l6 6-6 6" };
  var ORTAK = "#tai-duyuru{position:relative;z-index:1;box-sizing:border-box;display:flex;height:44px;margin:0;padding:0;overflow:hidden;background:var(--z);color:var(--y);font:500 16px/19px 'Onest',system-ui,-apple-system,'Segoe UI',Arial,sans-serif;letter-spacing:0;text-align:left;transition:opacity .18s}" +
    "#tai-duyuru,#tai-duyuru *{box-sizing:border-box;touch-action:pan-y}" +
    "#tai-duyuru a{color:inherit;text-decoration:none;-webkit-tap-highlight-color:transparent;-webkit-touch-callout:none;-webkit-user-select:none;user-select:none}" +
    "#tai-duyuru button{position:relative;z-index:5;flex:none;display:grid;place-items:center;width:44px;height:100%;min-width:0;min-height:0;margin:0;padding:0;border:0;border-radius:0;background:none;color:inherit;box-shadow:none;cursor:pointer;-webkit-tap-highlight-color:transparent}" +
    "#tai-duyuru button svg{display:block;width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2.25;stroke-linecap:round;stroke-linejoin:round}" +
    "#tai-duyuru :focus-visible{outline:2.5px solid currentColor;outline-offset:-5px;border-radius:10px}" +
    "#tai-duyuru .td-alan{position:relative;flex:1 1 0;min-width:0;height:100%;overflow:hidden}" +
    "#tai-duyuru .td-d{position:absolute;inset:0;display:flex;align-items:center;visibility:hidden}#tai-duyuru .td-d.var{visibility:visible}" +
    // cümle: telefonda iki dengeli satır, genişte tek satır; şeridin boyu hep aynıdır
    "#tai-duyuru .td-b{display:block;font:700 16px/19px 'Bricolage Grotesque','Onest',system-ui,sans-serif;letter-spacing:-.01em;text-wrap:balance}" +
    "@media(min-width:700px){#tai-duyuru .td-b{font-size:17px;line-height:20px}}" +
    "@media " + G + "{#tai-duyuru{height:48px}#tai-duyuru button:hover{background:rgba(127,150,190,.22)}#tai-duyuru .td-kapat{margin-right:12px}}" +
    // sağ kenardaki araç şeridi: sayfanın bıraktığı 8 px'i kapla, alçak ekranda kapatma düğmesi onun altında kalmasın
    "@media(max-width:1099px){html.tc-var #tai-duyuru{margin-right:-8px}}@media(max-width:1099px) and (max-height:500px){html.tc-var #tai-duyuru{padding-right:18px}}" +
    "@media print{#tai-duyuru{display:none!important}}";

  function el(ad, sinif, ust) { var e = d.createElement(ad); if (sinif) e.className = sinif; if (ust) ust.appendChild(e); return e; }
  function simge(b, ad) { b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + IK[ad] + '"' + "/></svg>"; }
  function dugme(ust, sinif, ik, etiket, is) { var b = el("button", sinif, ust); b.type = "button"; simge(b, ik); b.setAttribute("aria-label", etiket); b.addEventListener("click", is); return b; }
  function kimlik(x) { return x.adres + "|" + x.metin; }
  function kapalilar() { try { return JSON.parse(localStorage.getItem(KAYIT)) || []; } catch (e) { return []; } }
  function kapat(liste) {
    try { localStorage.setItem(KAYIT, JSON.stringify(kapalilar().concat(liste.map(kimlik)).slice(-40))); } catch (e) {}
    kok.style.opacity = 0; setTimeout(temizle, 180);
  }
  function temizle() { tekrar.forEach(function (f) { f(); }); tekrar = []; if (kok && kok.parentNode) kok.parentNode.removeChild(kok); kok = null; }
  // seçili sınıf üst banttan okunur: LGS'de bant turuncudur, şerit ona göre renk değiştirir
  function sinifOku() {
    if (!kok) return; var b = d.querySelector(window.matchMedia(G).matches ? "#ust-bant" : "#umut-modul-nav"), n; if (!b) return; n = b.getAttribute("data-sinif") || "";
    if (kok.getAttribute("data-s") === n) return; var ilk = !kok.hasAttribute("data-s"); kok.setAttribute("data-s", n);
    if (!ilk && HAM.some(function (x) { return x.sinif; })) { clearTimeout(yenile); yenile = setTimeout(function () { if (kok) window.TaiDuyuru(HAM); }, 0); } // sınıf değişti: duyurular yeniden süzülür
  }
  // sayfanın sınıfı (üst banttan); bant yoksa kayıtlı seçim
  function secili() { var b = d.querySelector(window.matchMedia(G).matches ? "#ust-bant" : "#umut-modul-nav"); if (b && b.hasAttribute("data-sinif")) return b.getAttribute("data-sinif"); try { return String((JSON.parse(localStorage.getItem("taifaSinif")) || {}).a || ""); } catch (e) { return ""; } }
  function sinifIzle() {
    sinifOku(); var g = new MutationObserver(sinifOku), m = window.matchMedia(G);
    var bagla = function () { sinifOku(); [].forEach.call(d.querySelectorAll("#ust-bant,#umut-modul-nav"), function (b) { g.observe(b, { attributes: true, attributeFilter: ["data-sinif"] }); }); };
    bagla(); if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", bagla);
    window.addEventListener("resize", sinifOku); tekrar.push(function () { g.disconnect(); window.removeEventListener("resize", sinifOku); });
  }

  /* Tek tek gösterenler için ortak saat: her duyuru SURE kadar durur; fareyle üstüne gelince, parmak basılıyken,
     klavyeyle üzerindeyken, sekme arkadayken ve şerit ekrandan çıkınca bekler. Parmakla yana çekince öbürüne geçer. */
  function sahne(alan, liste, gecis, ayar) {
    var SURE = 5000, a = [], su = -1, gecen = 0, mesgul = false, uzerinde = false, basili = false, odak = false, gorunur = true, durdu = false, adim = 0, bekleyen = 0, x0 = null, y0 = 0, cekti = false;
    liste.forEach(function (x, i) {
      var e = el("a", "td-d", alan); e.href = x.adres; e.draggable = false; if (ayar.once) ayar.once(e, i);
      el("span", "td-b", e).textContent = x.metin.replace(/(\d\.) /g, "$1\u00a0"); a.push(e); // "2. ortak", "12. sınıf" satır sonunda bölünmez
    });
    var S = {
      git: function (i, yon) {
        i = (i + a.length) % a.length; if (mesgul) { bekleyen = yon || 1; return; } if (i === su || !kok) return; var es = a[su], ye = a[i]; su = i; gecen = 0; mesgul = true; adim++;
        ye.classList.add("var"); if (es && d.activeElement === es) ye.focus({ preventScroll: true }); (sakin ? sol : gecis)(es, ye, yon || 1, function () { if (es) es.classList.remove("var"); mesgul = false; if (bekleyen) { var b = bekleyen; bekleyen = 0; S.git(su + b, b); } }, adim);
      },
      ileri: function () { S.git(su + 1, 1); }, geri: function () { S.git(su - 1, -1); }
    };
    alan.addEventListener("pointerenter", function (o) { if (o.pointerType === "mouse") uzerinde = true; });
    alan.addEventListener("pointerleave", function (o) { if (o.pointerType === "mouse") uzerinde = false; });
    kok.addEventListener("pointerdown", function (o) { basili = true; cekti = false; x0 = o.clientX; y0 = o.clientY; });
    var birak = function (o) {
      if (x0 === null) return; var dx = o.clientX - x0, dy = o.clientY - y0; basili = false; x0 = null;
      if (o.type === "pointerup" && Math.abs(dx) > 32 && Math.abs(dx) > Math.abs(dy) * 1.5 && a.length > 1) { cekti = true; dx < 0 ? S.ileri() : S.geri(); }
    };
    window.addEventListener("pointerup", birak); window.addEventListener("pointercancel", birak);
    kok.addEventListener("click", function (o) { if (cekti) { o.preventDefault(); cekti = false; } }, true);
    kok.addEventListener("focusin", function (o) { try { odak = o.target.matches(":focus-visible"); } catch (e) { odak = true; } });
    kok.addEventListener("focusout", function () { odak = false; });
    kok.addEventListener("keydown", function (o) { if (o.key === "ArrowRight" || o.key === "ArrowLeft") { o.key === "ArrowRight" ? S.ileri() : S.geri(); } });
    if (window.IntersectionObserver) { var g = new IntersectionObserver(function (l) { gorunur = l[l.length - 1].isIntersecting; }); g.observe(kok); tekrar.push(function () { g.disconnect(); }); }
    var bas = setTimeout(function () { S.git(0, 1); }, 600); // giriş, sayfa yerine oturunca başlar
    var saat = setInterval(function () {
      if (su < 0 || mesgul || uzerinde || basili || odak || !gorunur || durdu || d.hidden || a.length < 2) return;
      if ((gecen += 100) >= SURE) { if (ayar.tur && adim > a.length * ayar.tur) durdu = true; else S.ileri(); }
    }, 100);
    tekrar.push(function () { clearTimeout(bas); clearInterval(saat); window.removeEventListener("pointerup", birak); window.removeEventListener("pointercancel", birak); });
    return S;
  }
  function sol(es, ye, yon, bitti) { if (es) es.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 250, fill: "both" }).onfinish = function () { this.cancel(); es.classList.remove("var"); }; var k = ye.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 350, delay: es ? 250 : 0, fill: "backwards" }); k.onfinish = bitti; }

  /* Tai sıradaki duyuruyu getirir. Yeni duyuru kendi zemin rengiyle sağdan gelir, önünde Tai vardır; eskisinin üstünü örter. */
  var OZEL = "#tai-duyuru{--z:#0B1F44;--y:#fff;transition:opacity .18s,color .12s}html[data-tema=koyu] #tai-duyuru{--z:#213C68}" +
    // sol uçtaki yay (12 px) yalnız geçişte görünür, duyuru yerine oturunca ekranın dışında kalır
    "#tai-duyuru .td-d{left:-24px;right:-140px;padding:0 188px 0 66px;border:0 solid;border-left-width:12px;border-radius:24px 0 0 24px;overflow:hidden}" +
    "#tai-duyuru .r0{background:#0B1F44;color:#fff;border-color:#FF7A00}#tai-duyuru .r1{background:#FF7A00;color:#0B1F44;border-color:#fff}" +
    "html[data-tema=koyu] #tai-duyuru .r0{background:#213C68}" +
    "#tai-duyuru .td-tai{position:absolute;left:18px;top:2px;width:40px;height:40px;border-radius:50%;background:#fff url(/gorsel/tai-tutamak.png) 50% 6%/38px auto no-repeat}" +
    "#tai-duyuru[data-s='8'] .td-tai{background:#FFE6D0 url(/gorsel/tai-lgs-75.webp) 48% 10%/66px auto no-repeat}" +
    "#tai-duyuru .td-ok{display:none}@media(max-width:349px){#tai-duyuru .td-d>.td-tai{display:none}#tai-duyuru .td-d{padding-left:26px}}" +
    "#tai-duyuru .td-d:focus-visible{outline:0}#tai-duyuru .td-d:focus-visible>span{text-decoration:underline;text-decoration-thickness:2.5px;text-underline-offset:3px}#tai-duyuru .td-d:focus-visible>.td-tai{outline:2.5px solid currentColor;outline-offset:-2px}" +
    "@media(min-width:700px){#tai-duyuru .td-d{padding:0 290px 0 80px}#tai-duyuru .td-tai{left:28px}#tai-duyuru .td-ok{display:grid}}" +
    "@media " + G + "{#tai-duyuru .td-tai{top:3px;width:42px;height:42px}#tai-duyuru .td-b{font-size:21px;line-height:26px;white-space:nowrap}#tai-duyuru .td-d:hover .td-b{text-decoration-thickness:2px;text-decoration:underline;text-underline-offset:4px}}";
  function kur(liste) {
    var alan = el("div", "td-alan", kok);
    alan.style.position = "static"; // renk, düğmelerin altından da geçer: şerit boydan boya boyanır
    // lacivert ve turuncu sırayla; LGS'de üst bant turuncu olduğundan şerit hep lacivert kalır, geçişi turuncu yay gösterir
    function boya(ye, adim) { var r = kok.getAttribute("data-s") === "8" || adim % 2 ? "r0" : "r1"; ye.classList.remove("r0", "r1"); ye.classList.add(r); return r; }
    var S = sahne(alan, liste, function (es, ye, yon, bitti, adim) {
      var r = boya(ye, adim); ye.style.zIndex = 2; if (es) es.style.zIndex = 1; var W = kok.clientWidth + 30, E = "cubic-bezier(.22,.8,.2,1)", n = W < 700 ? 760 : 1000, son;
      son = ye.animate([{ transform: "translateX(" + (yon * W) + "px)" }, { transform: "none" }], { duration: n, easing: E, fill: "backwards" });
      [].forEach.call(ye.querySelectorAll(".td-b"), function (c) { c.animate([{ transform: "translateX(" + yon * (W < 700 ? 40 : 110) + "px)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: n * .8, delay: 160, easing: E, fill: "backwards" }); });
      setTimeout(function () { if (kok) kok.style.color = r === "r1" ? "#0B1F44" : ""; }, n * (yon > 0 ? .13 : .4)); son.onfinish = function () { setTimeout(bitti, 150); };
    }, { tur: 2, once: function (e) { el("span", "td-tai", e); } });
    if (liste.length > 1) { dugme(kok, "td-ok", "geri", "Önceki duyuru", S.geri); dugme(kok, "td-ok", "ileri", "Sonraki duyuru", S.ileri); }
  }

  window.TaiDuyuru = function (liste) {
    var k = kapalilar(), n = secili(); HAM = liste || []; liste = HAM.filter(function (x) { return k.indexOf(kimlik(x)) < 0 && (!x.sinif || x.sinif.indexOf(n) >= 0); }); temizle(); if (!liste.length || !d.body) return;
    sakin = window.matchMedia("(prefers-reduced-motion:reduce)").matches || !d.body.animate;
    if (!d.getElementById("tai-duyuru-css")) { var s = el("style", "", d.head); s.id = "tai-duyuru-css"; s.textContent = ORTAK + OZEL; }
    kok = el("div"); kok.id = "tai-duyuru"; kok.setAttribute("role", "region"); kok.setAttribute("aria-label", "Duyurular");
    d.body.insertBefore(kok, d.body.firstChild); kok.setAttribute("data-s", n); sinifIzle(); kur(liste);
    // ana sayfa "#mufredat" ve "#sayac" adreslerini yalnız açılırken okur: aynı sayfadaysak yeniden açılır
    kok.addEventListener("click", function (o) {
      var a = o.target.closest && o.target.closest("a"); if (!a || o.defaultPrevented || o.button || o.ctrlKey || o.metaKey || o.shiftKey || !a.hash || a.pathname !== location.pathname || a.search !== location.search) return;
      o.preventDefault(); if (location.hash !== a.hash) location.hash = a.hash; try { history.scrollRestoration = "manual"; } catch (e) {} location.reload();
    });
    dugme(kok, "td-kapat", "kapat", "Duyuruları kapat", function () { kapat(liste); });
  };
})();
/* Duyurular: yeni bir şey yayınlanınca buraya, en başa eklenir (kısa tam cümle, telefonda en çok iki satır). sinif: yalnız o sınıflar seçiliyken; "" = sınıf seçilmemiş. */
(function () {
  if (/kutum|sinifim/.test(location.pathname)) return;
  var L = [
    { metin: "5, 6, 7, 9, 10 ve 11. sınıfların 2. ortak yazılı kitapçıkları hazır.", adres: "/oyss.html?yazili=2" },
    { metin: "MEB planına göre 8 ve 12. sınıfta işlenen konuları gör.", adres: "/#mufredat", sinif: ["", "8", "12"] },
    { metin: "5'ten 12'ye bütün sınıfların MEB yıllık planları burada.", adres: "/yillik-plan.html" },
    { metin: "8 ve 12. sınıfların MEBİ deneme tarihleri sınav sayacında.", adres: "/#sayac", sinif: ["", "8", "12"] }
  ];
  if (document.body) return window.TaiDuyuru(L);
  var g = new MutationObserver(function () { if (document.body) { g.disconnect(); window.TaiDuyuru(L); } }); // menu.js <head>'deyse gövde açılır açılmaz
  g.observe(document.documentElement, { childList: true });
})();
/* DUYURU-SON */
