/* TaiFA giriş soruları (2026-12-23, kullanıcı tasarımı): "Siteyi kimin için kullanacaksın?" Öğrenci / veli / öğretmen.
   Yalnız üyede, hesap.js gerekince yükler. Sonuç "taifaKim" anahtarında durur ve hesapla eşitlenir:
   { v:1, r:"ogrenci"|"veli"|"ogretmen", o:[{ad, soyad, s:"5".."12"|"m"}], z }   (m = mezun)
   Cihazda bundan üretilenler: karneOgrenciler (karne sayfası), taifaSinif (üst bant), karneMezun.
   Eski üye: öğrenciler kayıtlı denemelerin adlarından hazır gelir; hiçbir deneme silinmez. İki türlü yazılmış ad sorularak birleştirilir (adTasi).
   İl ve ilçe (2026-12-27, isteğe bağlı): "taifaYer" {il, ilce, z}; "Geç" denince "taifaYerSor". İkisi de yalnız cihazda durur, taifaKim'e yazılmaz. Liste /ilce26.js.
   Öğretmen: başvuru ogretmenbasvuru/<uid>, onayı site sahibi verir (kutum.html); sınıf taslağı onaya kadar yalnız cihazda (taifaSinifTaslak). */
(function () {
  "use strict";
  if (window.TaiKim) return;
  var D = null;   // hesap.js'in verdiği işlevler
  var SINIF = ["5", "6", "7", "8", "9", "10", "11", "12"];

  // ---------- küçük araçlar ----------
  function js(k, bos) { try { var v = JSON.parse(D.oku(k)); return v && typeof v === "object" ? v : bos; } catch (e) { return bos; } }
  function yaz(k, v) { return D.yaz(k, JSON.stringify(v)); }
  function NA(s) { return String(s || "").toLocaleUpperCase("tr-TR").replace(/[^A-ZÇĞİÖŞÜ]/g, ""); }   // uygulama.js NA ile aynı
  function parca(s) { return String(s || "").toLocaleUpperCase("tr-TR").replace(/[^A-ZÇĞİÖŞÜ]+/g, " ").split(" ").filter(Boolean); }
  function duzAd(s) { return String(s || "").trim().split(/\s+/).filter(Boolean).map(function (w) { return w.charAt(0).toLocaleUpperCase("tr-TR") + w.slice(1).toLocaleLowerCase("tr-TR"); }).join(" "); }
  function tamAd(o) { return ((o.ad || "") + " " + (o.soyad || "")).trim(); }
  function adBol(s) { var t = duzAd(s).split(" ").filter(Boolean); return t.length > 1 ? { ad: t.slice(0, -1).join(" "), soyad: t[t.length - 1] } : { ad: t[0] || "", soyad: "" }; }
  function sinifAdi(s) { return s === "8" ? "LGS" : s === "12" ? "YKS" : s === "m" ? "Mezun · YKS" : s ? s + ". sınıf" : "Sınıf seçilmedi"; }
  function adres(s) { return "/karnemi-analiz-et.html" + (s === "8" ? "?sinav=lgs" : s === "12" || s === "m" ? "?sinav=yks" : s ? "?sinif=" + s : ""); }
  function nin(ad) { // Ece'nin, Can'ın, Duru'nun
    var u = String(ad).toLocaleLowerCase("tr-TR").match(/[aeıioöuü]/g), s = u ? u[u.length - 1] : "i", k = { a: "ı", "ı": "ı", e: "i", i: "i", o: "u", u: "u", "ö": "ü", "ü": "ü" }[s];
    return ad + "'" + (/[aeıioöuü]$/i.test(ad.toLocaleLowerCase("tr-TR")) ? "n" : "") + k + "n";
  }
  function lev(a, b) { var d = [], i, j; for (j = 0; j <= b.length; j++) d[j] = j; for (i = 1; i <= a.length; i++) { var p = d[0]; d[0] = i; for (j = 1; j <= b.length; j++) { var t = d[j]; d[j] = Math.min(d[j] + 1, d[j - 1] + 1, p + (a[i - 1] === b[j - 1] ? 0 : 1)); p = t; } } return d[b.length]; }
  function benzer(a, b) {
    if (a === b) return true;
    var n = Math.min(a.length, b.length), m = Math.max(a.length, b.length);
    if (n >= 3 && (a.indexOf(b) === 0 || b.indexOf(a) === 0)) return true;      // "YILM" = "YILMAZ"
    return n >= 4 && lev(a, b) <= (m >= 8 ? 2 : 1);
  }
  // iki ad aynı öğrencinin olabilir mi? (kısa olanın her sözcüğü öbüründe karşılık bulur) — yalnız sormak için, kendiliğinden birleştirilmez
  function ayniMi(x, y) {
    var a = parca(x), b = parca(y); if (a.length > b.length) { var t = a; a = b; b = t; }
    var bos = b.slice(); return a.length > 0 && a.every(function (p) { var i = bos.findIndex(function (q) { return benzer(p, q); }); if (i < 0) return false; bos.splice(i, 1); return true; });
  }

  // ---------- kayıtlı denemeler ----------
  // ad başına: deneme sayısı, türler, tahmini sınıf. Adı okunamamış denemeler "adsiz" sayısında söylenir.
  function kayitlar() {
    var G = js("karneGecmis", {}), M = {}, adsiz = 0;
    Object.keys(G).forEach(function (key) {
      var l = Array.isArray(G[key]) ? G[key] : [], p = key.split("|"), tur = p[0], n = p.slice(1).join("|"); if (!l.length) return;
      if (!n) { adsiz += l.length; return; }
      var x = M[n] || (M[n] = { na: n, ad: "", n: 0, tur: {}, s: "", z: 0 });
      x.n += l.length; x.tur[tur] = (x.tur[tur] || 0) + l.length;
      l.forEach(function (e) {
        if (e.ad && (e.z || 0) >= x.z) x.ad = e.ad;
        var sn = tur === "LGS" ? "8" : /^(TYT|AYT|YDT)$/.test(tur) ? (/mezun/i.test(e.sinif || "") ? "m" : "12") : (String(e.sinif || "").match(/(^|\D)(1[01]|[5-79])(\D|$)/) || [])[2] || "";
        if (sn && (e.z || 0) >= x.z) x.s = sn;
        x.z = Math.max(x.z, e.z || 0);
      });
    });
    var mz = js("karneMezun", {});
    return { l: Object.keys(M).map(function (k) { var x = M[k]; x.ad = duzAd(x.ad || k); if (x.s === "12" && mz[k] === true) x.s = "m"; return x; }).sort(function (a, b) { return b.z - a.z; }), adsiz: adsiz };
  }
  function denemeYaz(x) {
    var t = Object.keys(x.tur); if (t.length < 2) return "";
    return t.map(function (k) { return x.tur[k] + " " + k; }).join(", ");
  }
  var cikan = [];   // "listeden çıkar" denen adlar: denemeleri kayıtlı kalır, yalnız burada yeniden önerilmez
  // ekranda gösterilecek öğrenciler: hesaptaki bilgi + bu cihazdaki öğrenciler + denemelerdeki adlar (ada göre tek)
  function ogrenciler() {
    var K = js("taifaKim", null), L = [], var_ = {}; ((K && K.c) || []).forEach(function (n) { if (cikan.indexOf(n) < 0) cikan.push(n); });
    var ekle = function (o) { var n = NA(tamAd(o)); if (!n || (cikan.indexOf(n) >= 0 && !((K && K.o) || []).some(function (y) { return NA(tamAd(y)) === n; }))) return; if (var_[n]) { if (!var_[n].s) var_[n].s = o.s || ""; return; } var_[n] = { ad: o.ad || "", soyad: o.soyad || "", s: o.s || "", e: tamAd(o) }; L.push(var_[n]); };
    ((K && K.o) || []).forEach(ekle);
    var k = kayitlar().l;
    k.forEach(function (x) { var o = adBol(x.ad); o.s = x.s; ekle(o); });
    var c = js("karneOgrenciler", []); if (Array.isArray(c)) c.forEach(ekle);
    return L;
  }

  // ---------- adı değişen / birleşen öğrencinin bütün kayıtlarını taşı ----------
  // Anahtarında ad geçen her kayıt ("TYT|ECEYILMAZ", "LGS|8|ECEYILMAZ", "ECEYILMAZ"). Hedefte kayıt varsa iki taraf birleşir, hiçbiri silinmez.
  function birlesim(yeni, eski) {
    if (Array.isArray(yeni) && Array.isArray(eski)) { var var_ = {}; return eski.concat(yeni).filter(function (x) { var k = x && x.id ? "i" + x.id : JSON.stringify(x); if (var_[k]) return false; var_[k] = 1; return true; }).sort(function (a, b) { return ((a && a.z) || 0) - ((b && b.z) || 0); }); }
    if (yeni && eski && typeof yeni === "object" && typeof eski === "object" && !Array.isArray(yeni) && !Array.isArray(eski)) { var r = {}; Object.keys(eski).forEach(function (k) { r[k] = eski[k]; }); Object.keys(yeni).forEach(function (k) { r[k] = k in r ? birlesim(yeni[k], r[k]) : yeni[k]; }); return r; }
    return yeni;
  }
  function adTasi(eskiAd, yeniAd) {
    var a = NA(eskiAd), b = NA(yeniAd); if (!a || !b || a === b) return false;
    ["karneGecmis", "karneTamam", "karneIslenmedi", "karneIslTaslak", "karneKonuTahmin", "karnePlanGecmis", "karneAlan", "karneMezun"].forEach(function (k) {
      var X = js(k, null), d = false; if (!X || Array.isArray(X)) return;
      Object.keys(X).forEach(function (key) {
        var p = key.split("|"); if (p.indexOf(a) < 0) return;
        var h = p.map(function (y) { return y === a ? b : y; }).join("|"), v = X[key];
        if (k === "karneGecmis" && Array.isArray(v)) v = v.map(function (e) { var c = {}; Object.keys(e).forEach(function (q) { c[q] = e[q]; }); c.ad = yeniAd; return c; });
        X[h] = h in X ? birlesim(X[h], v) : v; delete X[key]; d = true;
      });
      if (d) yaz(k, X);
    });
    var S = js("karnePlanSurec", null); if (S && NA(S.ad) === a) { S.ad = b; yaz("karnePlanSurec", S); }
    var E = js("karnePlanElle", null); if (E && typeof E.a === "string" && E.a.split("|").indexOf(a) >= 0) { E.a = E.a.split("|").map(function (y) { return y === a ? b : y; }).join("|"); yaz("karnePlanElle", E); }
    var T = js("karneTakmaAd", {}); Object.keys(T).forEach(function (q) { if (NA(T[q]) === a) T[q] = yeniAd; }); T[a] = yeniAd; yaz("karneTakmaAd", T);   // sonraki karne eski yazımla gelirse sorulmasın
    try { var c = sessionStorage.getItem("karneAcikAnaliz"); if (c && c.split("|").indexOf(a) >= 0) sessionStorage.setItem("karneAcikAnaliz", c.split("|").map(function (y) { return y === a ? b : y; }).join("|")); } catch (e) {}
    return true;
  }

  // ---------- hesaptaki bilgiyi bu cihaza uygula ----------
  function uygula(K, tam) {
    if (!K) return;
    var O = (K.o || []).filter(function (o) { return NA(tamAd(o)); });
    if (O.length && K.r !== "ogretmen") {
      var c = js("karneOgrenciler", []); if (!Array.isArray(c)) c = [];
      var l = O.map(function (o) { return { ad: o.ad, soyad: o.soyad || "" }; }), v = {}; l.forEach(function (o) { v[NA(tamAd(o))] = 1; });
      if (!tam) c.forEach(function (o) { var n = NA(tamAd(o)); if (n && !v[n]) { v[n] = 1; l.push(o); } });
      yaz("karneOgrenciler", l);
      var M = js("karneMezun", {}); O.forEach(function (o) { if (o.s === "m") M[NA(tamAd(o))] = true; else if (o.s === "12") M[NA(tamAd(o))] = false; }); yaz("karneMezun", M);
    }
    var sn = []; O.map(function (o) { return o.s; }).concat(K.r === "ogretmen" ? K.d || [] : []).forEach(function (s) { s = s === "m" ? "12" : s; if (SINIF.indexOf(s) >= 0 && sn.indexOf(s) < 0) sn.push(s); });
    var S = js("taifaSinif", null);
    if (sn.length && (tam || !S || !S.l || !S.l.length)) { sn = sn.slice(0, 4); yaz("taifaSinif", { l: SINIF.filter(function (n) { return sn.indexOf(n) >= 0; }), a: S && sn.indexOf(S.a) >= 0 ? S.a : tam ? sn[0] : "" }); }
    D.yaz("taifaKimUyg", String(K.z || 1));
    try { window.dispatchEvent(new Event("taifa-kim")); } catch (e) {}
  }
  function kaydet(r, O, d) {
    var K = { v: 1, r: r, o: O.map(function (o) { return { ad: o.ad, soyad: o.soyad || "", s: o.s || "" }; }), z: Date.now() }; if (d) K.d = d;
    var c = cikan.filter(function (n) { return !K.o.some(function (o) { return NA(tamAd(o)) === n; }); }); if (c.length) K.c = c;
    yaz("taifaKim", K); uygula(K, true); D.esitle();
  }

  // ---------- görünüm ----------
  var CSS = "#kim{--kz:#F2F5FA;--ky:#fff;--ki:#0B1F44;--ki2:#43516B;--kc:#CBD5E4;--kr:#E7ECF6;--kv:#FFF0E2;--kt:#1B7F4D;position:fixed;inset:0;z-index:10000;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(11,31,68,.6);font:500 17px/1.45 'Onest',system-ui,-apple-system,'Segoe UI',sans-serif}" +
    "html[data-tema=koyu] #kim{--kz:#0F2140;--ky:#172C50;--ki:#F1F4FA;--ki2:#B9C4D8;--kc:#3A5486;--kr:#28487C;--kv:#28487C;--kt:#6FDBA3;color-scheme:dark}" +
    "#kim *{box-sizing:border-box}#kim [hidden]{display:none!important}" +
    "#kim .kk{display:flex;flex-direction:column;width:100%;max-width:480px;max-height:100%;background:var(--kz);color:var(--ki);border:1px solid var(--kc);border-radius:24px;overflow:hidden;text-align:left}" +
    "#kim .ko{flex:1 1 auto;overflow:auto;padding:14px 22px 20px}#kim .ka{flex:none;padding:14px 22px 20px;border-top:1px solid var(--kc)}#kim .ka:empty{display:none}" +
    "#kim .ku{display:flex;justify-content:space-between;min-height:44px;margin:0 -8px 6px}#kim button{font-family:inherit;cursor:pointer}" +
    "#kim .kl{min-height:44px;padding:0 8px;border:0;background:none;color:var(--ki2);font-size:16px;font-weight:600;text-decoration:underline;text-underline-offset:4px}#kim .kl:hover{color:var(--ki)}" +
    "#kim .kb{display:flex;align-items:center;gap:16px;margin:0 0 12px}#kim .kb img{flex:none;width:80px;height:auto}" +
    "#kim h2{margin:0 0 8px;font:700 27px/1.18 'Bricolage Grotesque','Onest',system-ui,sans-serif;letter-spacing:-.02em;color:var(--ki);text-wrap:balance}#kim .kb h2{margin:0}#kim p{margin:0 0 14px;color:var(--ki2)}" +
    "#kim .kr{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;margin:0 0 12px;padding:16px 18px;border:1px solid var(--kc);border-radius:16px;background:var(--ky);color:var(--ki);text-align:left;font-size:17px}#kim .kr b{display:block;color:var(--ki);font:700 21px/1.2 'Bricolage Grotesque','Onest',system-ui,sans-serif}#kim .kr span{color:var(--ki2)}#kim button.kr:hover{border-color:#FF7A00}" +
    "#kim .kart{margin:0 0 12px;padding:14px 16px;border:1px solid var(--kc);border-radius:16px;background:var(--ky)}#kim .kart .ks{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}#kim .kart .ks b{font-size:18px;overflow-wrap:anywhere}#kim .kart .ks>span:last-child{display:flex;align-items:center;gap:4px}" +
    "#kim .rz{padding:4px 12px;border-radius:99px;background:var(--kr);color:var(--ki);font-weight:600;font-size:16px;white-space:nowrap}#kim .dn{display:block;margin-top:4px;color:var(--ki2)}#kim .dn b{color:var(--kt)}" +
    "#kim .iki{display:grid;grid-template-columns:1fr 1fr;align-items:end;gap:10px;margin:0 0 14px}#kim label,#kim .et{display:block;font-weight:600;color:var(--ki)}#kim label small,#kim .et small{font-size:16px;font-weight:500;color:var(--ki2)}" +
    "#kim input[type=text],#kim select,#kim textarea{display:block;width:100%;min-height:48px;margin-top:6px;padding:10px 12px;border:1px solid var(--kc);border-radius:12px;background:var(--ky);color:var(--ki);font:500 17px/1.4 'Onest',system-ui,sans-serif}#kim .kart input[type=text],#kim .kart select,#kim .kart textarea{background:var(--kz)}#kim textarea{min-height:110px;resize:vertical}" +
    "#kim .sn{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:6px 0 4px}#kim .sn button,#kim .uc button{min-height:46px;padding:4px 0;white-space:nowrap;letter-spacing:-.02em;border:1px solid var(--kc);border-radius:12px;background:var(--ky);color:var(--ki);font-size:16px;font-weight:600}#kim .sn .gn{grid-column:1/-1}#kim .uc{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:6px 0 14px}" +
    "#kim .sn button[aria-pressed=true],#kim .uc button[aria-pressed=true]{background:#FF7A00;border-color:#FF7A00;color:#0B1F44;font-weight:700}" +
    "#kim .kd{display:flex;align-items:center;justify-content:center;width:100%;min-height:52px;margin:8px 0 0;padding:10px 16px;border:1px solid #FF7A00;border-radius:14px;background:#FF7A00;color:#0B1F44;font-size:17px;font-weight:700;text-align:center;text-decoration:none}#kim .kd:first-child{margin-top:0}#kim .kd.ik{background:none;border-color:var(--kc);color:var(--ki)}#kim .kd:disabled{opacity:.5;cursor:default}" +
    "#kim .ek{width:100%;min-height:48px;border:1px dashed #FF7A00;border-radius:14px;background:none;color:var(--ki);font-size:17px;font-weight:600}" +
    "#kim .sy{display:flex;align-items:center;gap:18px;margin:0 0 14px}#kim .sy button{width:48px;height:48px;border:1px solid var(--kc);border-radius:12px;background:var(--ky);color:var(--ki);font-size:22px;font-weight:700}#kim .sy button:disabled{opacity:.4}#kim .sy b{min-width:28px;text-align:center;font-size:26px}" +
    "#kim .nt{padding:12px 14px;border-radius:14px;background:var(--kv);color:var(--ki)}#kim .ht{margin:0 0 10px;color:#B42318;font-weight:600}html[data-tema=koyu] #kim .ht{color:#FFB4AB}#kim .ht:empty{display:none}" +
    "#kim button:focus-visible,#kim a:focus-visible,#kim input:focus-visible,#kim select:focus-visible,#kim textarea:focus-visible{outline:3px solid #FF7A00;outline-offset:2px}" +
    "#kim .kk{outline:0}#kim .sp-fare:focus-visible{outline:0}#kim .ku:empty{display:none}#kim .ku:empty~.kb{margin-top:8px}#kim .yb{margin:0 0 8px;font:700 21px/1.2 'Bricolage Grotesque','Onest',system-ui,sans-serif;color:var(--ki)}#kim .ya{margin:0 0 14px}#kim .yi{display:grid;grid-template-columns:repeat(auto-fit,minmax(0,1fr));gap:10px}#kim .yi .kd{margin:0}#kim .kart .ks>.yd{min-width:0;flex:1 1 180px}#kim .yd b,#kim .yd span{display:block;overflow-wrap:anywhere}#kim .yd span{color:var(--ki2)}" +
    "#kim .sp-b{width:100%;min-height:52px;margin-top:6px;padding:10px 14px;border:1px solid var(--kc);border-radius:12px;background:var(--ky);color:var(--ki);font-size:18px;font-weight:600}#kim .kart .sp-b{background:var(--kz)}#kim .sp-b:hover{border-color:#FF7A00}" +
    "@media(max-width:560px){#kim{padding:0;align-items:stretch}#kim .kk{max-width:none;border:0;border-radius:0}#kim .ko{padding:10px 18px 18px}#kim .ka{padding:12px 18px 18px}#kim .kk.kisa{align-self:center;width:auto;flex:1;margin:0 12px;max-height:calc(100% - 24px);border:1px solid var(--kc);border-radius:24px}}";

  function el(t, o, c) {
    var e = document.createElement(t); if (t === "button") e.type = "button";
    Object.keys(o || {}).forEach(function (k) { if (k === "metin") e.textContent = o[k]; else if (k === "sinif") e.className = o[k]; else if (k.slice(0, 2) === "on") e.addEventListener(k.slice(2), o[k]); else e.setAttribute(k, o[k]); });
    (c || []).forEach(function (x) { if (x != null) e.appendChild(typeof x === "string" ? document.createTextNode(x) : x); });
    return e;
  }
  var perde = null, once = null, kacis = null, degisti = false;
  function ekran(ust, orta, alt, kac) {
    if (!perde) {
      if (!document.getElementById("kim-stil")) { var s = el("style", { id: "kim-stil" }); s.textContent = CSS; document.head.appendChild(s); }
      once = document.activeElement; perde = el("div", { id: "kim" }); document.body.appendChild(perde); document.documentElement.style.overflow = "hidden"; document.addEventListener("keydown", tus);
    }
    kacis = kac || null; yerKart = null;
    var kutu = el("div", { sinif: "kk", role: "dialog", "aria-modal": "true", tabindex: "-1" }, [el("div", { sinif: "ko" }, [el("div", { sinif: "ku" }, ust)].concat(orta)), el("div", { sinif: "ka" }, alt || [])]);
    var h = kutu.querySelector("h2"); if (h) { h.id = "kim-bas"; kutu.setAttribute("aria-labelledby", "kim-bas"); }
    perde.replaceChildren(kutu); try { kutu.focus({ preventScroll: true }); } catch (e) {}
    return kutu;
  }
  function kapat() {
    if (!perde) return; yerBirak(); perde.remove(); perde = null; document.documentElement.style.overflow = ""; document.removeEventListener("keydown", tus);
    if (once && once.focus) try { once.focus({ preventScroll: true }); } catch (e) {}
    if (degisti && /^\/karnemi-analiz-et(\.html)?$/.test(location.pathname)) location.reload();   // karne sayfası öğrencileri açılışta okur
    degisti = false;
  }
  function tus(e) {
    if (!perde) return;
    if (e.key === "Escape" && kacis) { e.preventDefault(); kacis(); return; }
    if (e.key !== "Tab") return;
    var l = [].filter.call(perde.querySelectorAll("button,a[href],input,select,textarea"), function (x) { return !x.disabled && x.getClientRects().length; }); if (!l.length) return;
    var i = l.indexOf(document.activeElement);
    if (e.shiftKey && i <= 0) { e.preventDefault(); l[l.length - 1].focus(); } else if (!e.shiftKey && i === l.length - 1) { e.preventDefault(); l[0].focus(); }
  }
  var bos = function () { return el("span"); };
  var geri = function (f) { return el("button", { sinif: "kl", onclick: f }, ["‹ Geri"]); };
  var sonra = function () { return el("button", { sinif: "kl", onclick: ertele }, ["Şimdi değil"]); };
  function ertele() { D.yaz("taifaKimSonra", String(Date.now())); kapat(); }
  function baslik(resim, yazi) { return el("div", { sinif: "kb" }, [el("img", { src: "/gorsel/" + resim, alt: "", width: "80", height: "79" }), el("h2", { metin: yazi })]); }
  function dugme(yazi, f, ik) { return el("button", { sinif: "kd" + (ik ? " ik" : ""), onclick: f }, [yazi]); }
  function rozet(s) { return el("span", { sinif: "rz", metin: sinifAdi(s) }); }

  // ---------- il ve ilçe (isteğe bağlı) ----------
  function yerOku() { try { var y = JSON.parse(localStorage.getItem("taifaYer")); return y && y.il ? y : null; } catch (e) { return null; } }
  function yerYaz(il, ilce) { try { localStorage.setItem("taifaYer", JSON.stringify({ il: il, ilce: ilce || "", z: Date.now() })); localStorage.removeItem("taifaYerSor"); } catch (e) {} }
  function yerGec() { try { localStorage.setItem("taifaYerSor", String(Date.now())); } catch (e) {} }
  function yerSorulacak() { try { return !localStorage.getItem("taifaYer") && !localStorage.getItem("taifaYerSor"); } catch (e) { return false; } }
  function yerAdi(y) { return y.il + (y.ilce ? ", " + y.ilce : ""); }
  function betik(src) { return new Promise(function (coz, ret) { var s = el("script", { src: src }); s.onload = coz; s.onerror = function () { s.remove(); ret(new Error(src)); }; document.head.appendChild(s); }); }
  var yerSoz = null, yerKart = null;
  function yerYukle() {
    if (!yerSoz) yerSoz = (window.ILCE26 ? Promise.resolve() : betik("/ilce26.js")).then(function () {
      if (!window.ILCE26) throw new Error("ilce26");
      if (window.TaiSecim || document.querySelector('script[src*="secim.js"]')) return;
      document.documentElement.setAttribute("data-secim-elle", "");   // seçim penceresi olmayan sayfada sayfanın kendi listelerine dokunmasın
      return betik("/secim.js").catch(function () {});                // gelmezse tarayıcının kendi listesi açılır
    }).catch(function (e) { yerSoz = null; throw e; });
    return yerSoz;
  }
  // iki alan: önce il, seçilince o ilin ilçeleri. degisince(seçim) her seçimde çağrılır; bagla() ekrana konduktan sonra.
  function yerAlan(Y, degisince) {
    var I = window.ILCE26, bas = ["İstanbul", "Ankara", "İzmir"].filter(function (x) { return I[x]; });
    var op = function (v, t) { return el("option", { value: v }, [t || v]); };
    var il = el("select", { id: "kim-il" }), ilce = el("select", { id: "kim-ilce" }), cizgi = op("", "──────"); cizgi.disabled = true;
    if (!Y.il) il.appendChild(op("", "İl seç"));
    bas.map(function (x) { return op(x); }).concat(cizgi, Object.keys(I).filter(function (x) { return bas.indexOf(x) < 0; }).map(function (x) { return op(x); })).forEach(function (o) { il.appendChild(o); });
    var ikinci = el("div", { sinif: "ya" }, [el("label", { "for": "kim-ilce" }, ["İlçe ", el("small", { metin: "(istersen)" })]), ilce]);
    var bosAd = function () { ilce.options[0].textContent = Y.ilce ? "İlçeyi boş bırak" : "İlçe seç"; };
    var doldur = function () { ikinci.hidden = !Y.il; ilce.replaceChildren.apply(ilce, [op("", "İlçe seç")].concat(Y.il ? (I[Y.il] || "").split("|").filter(Boolean).map(function (x) { return op(x); }) : [])); ilce.value = Y.ilce; if (!ilce.value) { Y.ilce = ""; ilce.value = ""; } bosAd(); };
    il.value = Y.il; doldur();
    il.addEventListener("change", function () { if (!il.value) return; Y.il = il.value; Y.ilce = ""; if (!il.options[0].value) il.options[0].remove(); doldur(); degisince(Y); ikinci.scrollIntoView({ block: "nearest" }); });
    ilce.addEventListener("change", function () { Y.ilce = ilce.value; bosAd(); degisince(Y); });
    return { dugum: [el("div", { sinif: "ya" }, [el("label", { "for": "kim-il", metin: "İl" }), il]), ikinci], bagla: function () {
      if (!window.TaiSecim) return; window.TaiSecim.bagla(il, { baslik: "İl seç", ara: "İl ara" }); window.TaiSecim.bagla(ilce, { baslik: "İlçe seç", ara: "İlçe ara" });
    } };
  }
  var YER_BAS = "Hangi ilde yaşıyorsun?";
  function yerSoz1() { return el("p", null, [el("b", { style: "color:var(--ki)", metin: "Zorunlu değil." }), " Seçimin hesabına yazılmaz. Yalnız hangi il ve ilçeden kaç üyenin girdiğini sayarız."]); }
  function yerKaydetD(Y, f, ik) { var b = dugme("Kaydet", function () { yerYaz(Y.il, Y.ilce); f(); }, ik); b.disabled = !Y.il; return b; }
  // eski üye: bir kez, tek pencere
  function yerSor() {
    var Y = { il: "", ilce: "" }, k = yerKaydetD(Y, kapat), gec = function () { yerGec(); kapat(); }, a = yerAlan(Y, function () { k.disabled = false; });
    ekran([], [baslik("tai-merhaba.png", YER_BAS), yerSoz1()].concat(a.dugum), [el("div", { sinif: "yi" }, [dugme("Geç", gec, true), k])], gec).classList.add("kisa"); a.bagla();
  }
  // Hesabım'dan: gör, değiştir, kaldır
  function yerDuzenle(don) {
    var var_ = yerOku(), Y = { il: var_ ? var_.il : "", ilce: var_ ? var_.ilce || "" : "" };
    yerYukle().then(function () { if (!perde) return;
      if (Y.il && !window.ILCE26[Y.il]) Y.il = Y.ilce = "";
      var k = yerKaydetD(Y, don), a = yerAlan(Y, function () { k.disabled = false; });
      ekran([geri(don), bos()], [el("h2", { metin: YER_BAS }), yerSoz1()].concat(a.dugum), [el("div", { sinif: "yi" }, [var_ ? dugme("Kaldır", function () { try { localStorage.removeItem("taifaYer"); } catch (e) {} yerGec(); don(); }, true) : null, k])], don); a.bagla();
    }, function () { if (perde) ekran([geri(don), bos()], [el("h2", { metin: "İl listesi açılamadı" }), el("p", { metin: "İnternetini kontrol edip yeniden dene." })], [dugme("Yeniden dene", function () { yerDuzenle(don); })], don); });
  }
  function yerSatir(don) {
    var y = yerOku();
    return el("div", { sinif: "kart" }, [el("div", { sinif: "ks" }, [el("span", { sinif: "yd" }, [el("b", { metin: "İl ve ilçe" }), el("span", { metin: y ? yerAdi(y) : "Seçilmedi" })]), el("span", null, [el("button", { sinif: "kl", "aria-label": "İl ve ilçe: " + (y ? "değiştir" : "seç"), onclick: function () { yerDuzenle(don); } }, [y ? "Değiştir" : "Seç"])])])]);
  }
  // yeni üye: bitiş ekranının içinde kart; ayrı ekran yok. Liste gelmezse kart hiç çıkmaz.
  function yerKutu() {
    var yer = el("div", { sinif: "kart", hidden: "" }); if (!yerSorulacak()) return yer;
    yerYukle().then(function () { if (!yer.isConnected) return;
      var Y = { il: "", ilce: "" }, D1 = { Y: Y, gordu: false }, bitti = function () { yerKart = null; };
      var k = yerKaydetD(Y, function () { bitti(); var p = el("p", { role: "status", tabindex: "-1", style: "margin:0;outline:0" }, [el("b", { style: "color:var(--ki)", metin: yerAdi(Y) }), " kaydedildi."]); yer.replaceChildren(p); p.focus({ preventScroll: true }); }, true);
      var a = yerAlan(Y, function () { k.disabled = false; });
      [el("h3", { sinif: "yb", metin: YER_BAS }), yerSoz1()].concat(a.dugum, el("div", { sinif: "yi" }, [dugme("Geç", function () { bitti(); yerGec(); yer.remove(); var b = perde && perde.querySelector(".kd"); if (b) b.focus({ preventScroll: true }); }, true), k])).forEach(function (x) { yer.appendChild(x); });
      yer.hidden = false; a.bagla(); yerKart = D1;
      if (window.IntersectionObserver) new IntersectionObserver(function (l) { if (l.some(function (x) { return x.isIntersecting; })) D1.gordu = true; }, { threshold: .5 }).observe(yer);
    }, function () {});
    return yer;
  }
  function yerBirak() { if (yerKart && yerKart.gordu && !yerKart.Y.il) yerGec(); yerKart = null; }   // kartı görüp dokunmadan geçti: "Geç" sayılır, yeniden sorulmaz

  // ---------- 1. kimin için ----------
  function kimIcin(hesaptan) {
    var sec = function (b, a, f) { return el("button", { sinif: "kr", onclick: f }, [el("span", null, [el("b", { metin: b }), el("span", { metin: a })]), el("span", { "aria-hidden": "true" }, ["›"])]); };
    ekran([bos(), hesaptan ? el("button", { sinif: "kl", onclick: kapat }, ["Kapat"]) : sonra()], [
      baslik("tai-merhaba.png", "Siteyi kimin için kullanacaksın?"), el("p", { metin: "Sana yalnız işine yarayan araçları göstereyim." }),
      sec("Kendim için", "Öğrenciyim", function () { ogrForm("ogrenci", ogrenciler(), function () { kimIcin(hesaptan); }); }),
      sec("Çocuğum için", "Veliyim", function () { ogrForm("veli", ogrenciler(), function () { kimIcin(hesaptan); }); }),
      sec("Öğrencilerim için", "Öğretmenim", function () { ogretmenBak(function () { kimIcin(hesaptan); }); })
    ], [], hesaptan ? kapat : ertele);
  }

  // ---------- 2-3. öğrenci / veli ----------
  function sinifSec(o, veli, bitti) {
    var k = el("div", { sinif: "sn", role: "group", "aria-label": veli ? "Sınıfı" : "Sınıfın" }), B = SINIF.concat("m").map(function (s) {
      var b = el("button", { sinif: s === "m" ? "gn" : "", "aria-pressed": o.s === s ? "true" : "false" }, [s === "8" ? "8 · LGS" : s === "12" ? "12 · YKS" : s === "m" ? (veli ? "Mezun · YKS" : "Mezunum · YKS") : s]);
      b.addEventListener("click", function () { o.s = s; B.forEach(function (x) { x[1].setAttribute("aria-pressed", x[0] === s ? "true" : "false"); }); if (bitti) bitti(); }); k.appendChild(b); return [s, b]; });
    return k;
  }
  function adKutu(o, k, etiket, kucuk) {
    var i = el("input", { type: "text", maxlength: "40", autocomplete: "off" }); i.value = o[k] || ""; i.addEventListener("input", function () { o[k] = i.value; });
    return el("label", null, [etiket, kucuk ? el("small", { metin: " " + kucuk }) : null, i]);
  }
  function ogrForm(r, L, don, hesaptan) {
    if (!hesaptan && yerSorulacak()) yerYukle().catch(function () {});   // bitiş ekranında beklenmesin
    var veli = r === "veli"; if (!L.length) L.push({ ad: "", soyad: "", s: "", e: "" });
    var coklu = veli || L.length > 1, acik = L.findIndex(function (o) { return !o.ad || !o.s; }); if (acik < 0) acik = coklu ? -1 : 0;
    var hata = el("p", { sinif: "ht", role: "alert" }), uyari = "";
    var alan = function (o) { return [el("div", { sinif: "iki" }, [adKutu(o, "ad", veli || coklu ? "Adı" : "Adın"), adKutu(o, "soyad", veli || coklu ? "Soyadı" : "Soyadın", "(istersen)")]), el("span", { sinif: "et", metin: veli || coklu ? "Sınıfı" : "Sınıfın" }), sinifSec(o, veli || coklu)]; };
    var ciz = function (odak) {
      var orta = [el("h2", { metin: veli ? "Çocuklarını ekle" : coklu ? "Öğrencileri kontrol et" : "Adın ne, kaçıncı sınıftasın?" }), el("p", { metin: veli ? "Her çocuğun karneleri ayrı durur." : coklu ? "Karnelerde birden çok ad var. Her adın karneleri ayrı durur." : "Karnelerini adınla tanıyıp bir arada tutacağım." })];
      if (!coklu) orta = orta.concat(alan(L[0]));
      else {
        L.forEach(function (o, i) {
          if (i === acik) { orta.push(el("div", { sinif: "kart" }, alan(o).concat(L.length > 1 ? [el("button", { sinif: "kl", onclick: function () { if (o.e) cikan.push(NA(o.e)); L.splice(i, 1); acik = -1; ciz(); } }, ["Bu öğrenciyi listeden çıkar"])] : []))); return; }
          orta.push(el("div", { sinif: "kart" }, [el("div", { sinif: "ks" }, [el("b", { metin: duzAd(tamAd(o)) || "Adı yok" }), el("span", null, [rozet(o.s), el("button", { sinif: "kl", "aria-label": (tamAd(o) || "Öğrenci") + ": değiştir", onclick: function () { acik = i; ciz(true); } }, ["Değiştir"])])])]));
        });
        orta.push(el("button", { sinif: "ek", onclick: function () { L.push({ ad: "", soyad: "", s: "", e: "" }); acik = L.length - 1; ciz(true); } }, [veli ? "+ Başka çocuk ekle" : "+ Başka öğrenci ekle"]));
      }
      if (hesaptan) orta.push(el("div", { style: "margin-top:16px" }, [yerSatir(function () { ciz(); })]));
      var k = ekran([geri(don), bos()], orta, [hata, dugme("Kaydet", bitir)], don);
      if (odak) { var g = k.querySelector("input"); if (g) { g.focus(); g.scrollIntoView({ block: "nearest" }); } }
    };
    var bitir = function () {
      var l = L.filter(function (o) { return (o.ad || "").trim() || (o.soyad || "").trim() || o.s; }), i;
      var der = function (o, y) { acik = L.indexOf(o); ciz(); hata.textContent = y; };
      if (!l.length) return der(L[0], veli ? "Çocuğunun adını yaz." : "Adını yaz.");
      for (i = 0; i < l.length; i++) {
        l[i].ad = duzAd(l[i].ad); l[i].soyad = duzAd(l[i].soyad);
        if (!NA(l[i].ad)) return der(l[i], veli ? "Çocuğunun adını yaz." : "Adını yaz.");
        if (!l[i].s) return der(l[i], tamAd(l[i]) + " için sınıf seç.");
      }
      // aynı ad iki satırda: veli yazımı düzeltmiş olabilir. Bir kez söylenir, yeniden basınca karneler tek adda birleşir.
      var ilk = {}, cift = l.filter(function (o) { var n = NA(tamAd(o)); if (ilk[n]) return true; ilk[n] = 1; return false; }), im = cift.map(tamAd).join("|");
      if (cift.length && uyari !== im) { uyari = im; hata.textContent = tamAd(cift[0]) + " iki kez yazılı. Aynı öğrenciyse yeniden Kaydet'e bas, karneleri birleşsin. Değilse adını düzelt."; return; }
      l.forEach(function (o) { if (o.e) adTasi(o.e, tamAd(o)); });
      l = l.filter(function (o) { return cift.indexOf(o) < 0; });
      degisti = true; kaydet(r, l); bitince(r, l, hesaptan);
    };
    ciz(!L[0].ad);
  }

  // ---------- 6. eski üye: kayıtları hazır ----------
  function eskiUye(K) {
    var L = ogrenciler(), by = {}, r = ""; K.l.forEach(function (x) { by[x.na] = x; });
    var devam = dugme("Doğru, devam et", function () {
      if (r === "ogretmen") return ogretmenBak(function () { eskiUye(kayitlar()); });
      if (L.some(function (o) { return !o.s; })) return ogrForm(r, L, function () { eskiUye(kayitlar()); });
      degisti = true; kaydet(r, L); bitince(r, L);
    }); devam.disabled = true;
    var uc = el("div", { sinif: "uc", role: "group", "aria-label": "Siteyi kim kullanıyor?" }), B = [["ogrenci", "Öğrenci"], ["veli", "Veli"], ["ogretmen", "Öğretmen"]].map(function (x) {
      var b = el("button", { "aria-pressed": "false" }, [x[1]]); b.addEventListener("click", function () { r = x[0]; devam.disabled = false; B.forEach(function (y) { y.setAttribute("aria-pressed", y === b ? "true" : "false"); }); }); uc.appendChild(b); return b; });
    ekran([bos(), sonra()], [baslik("tai-analiz.png", "Kayıtların burada, bir bak"),
      el("p", { metin: "Daha önce yüklediğin karnelerden " + (K.l.length === 1 ? "bir öğrenci" : K.l.length + " öğrenci") + " buldum." })]
      .concat(L.map(function (o) { var x = by[NA(tamAd(o))], dt = x && denemeYaz(x);
        return el("div", { sinif: "kart" }, [el("div", { sinif: "ks" }, [el("b", { metin: tamAd(o) }), el("span", null, [rozet(o.s)])]), x ? el("span", { sinif: "dn" }, [el("b", { metin: x.n + " deneme" }), dt ? " · " + dt : ""]) : null]); }))
      .concat([K.adsiz ? el("p", { metin: "Adı okunamayan " + K.adsiz + " deneme de kayıtlı; olduğu gibi duruyor." }) : null, el("p", { style: "margin:0", metin: "Denemelerin ve planların olduğu gibi kalır." })]),
      [el("span", { sinif: "et", metin: "Siteyi kim kullanıyor?" }), uc, devam, dugme("Düzeltmem gereken var", function () { ogrForm(r === "ogrenci" ? "ogrenci" : "veli", L, function () { eskiUye(kayitlar()); }); }, true)], ertele);
  }
  // ---------- 7. aynı ad iki türlü yazılmış mı ----------
  var ayri = {};
  function ciftBul(l) { for (var i = 0; i < l.length; i++) for (var j = i + 1; j < l.length; j++) if (!ayri[l[i].na + "|" + l[j].na] && ayniMi(l[i].ad, l[j].ad)) return [l[i], l[j]]; return null; }
  function eskiBasla() {
    var K = kayitlar(), c = ciftBul(K.l); if (!c) return eskiUye(K);
    c.sort(function (a, b) { return b.n - a.n || b.ad.length - a.ad.length; });
    var kart = function (x) { return el("div", { sinif: "kart" }, [el("div", { sinif: "ks" }, [el("b", { metin: x.ad }), el("span", null, [rozet(x.s)])]), el("span", { sinif: "dn", metin: x.n + " deneme" })]); };
    ekran([bos(), sonra()], [el("h2", { metin: "Bu karneler aynı öğrencinin mi?" }), el("p", { metin: "Karnelerde ad iki türlü yazılmış." }), kart(c[0]), kart(c[1]),
      el("p", { metin: "Birleştirirsen bütün denemeler " + c[0].ad + " adında toplanır. Adı sonra düzeltebilirsin." })],
      [dugme("Aynı öğrenci, birleştir", function () { adTasi(c[1].ad, c[0].ad); listedenCikar(c[1].ad); degisti = true; D.esitle(); eskiBasla(); }), dugme("Farklı öğrenciler", function () { ayri[c[0].na + "|" + c[1].na] = ayri[c[1].na + "|" + c[0].na] = 1; eskiBasla(); }, true)], ertele);
  }
  function listedenCikar(ad) { var l = js("karneOgrenciler", null); if (Array.isArray(l)) yaz("karneOgrenciler", l.filter(function (o) { return NA(tamAd(o)) !== NA(ad); })); }

  // ---------- 8. bitince ----------
  function bitince(r, L, hesaptan) {
    var by = {}, G = js("karneGecmis", {}); kayitlar().l.forEach(function (x) { by[x.na] = x; });
    var ac = function (o) { yerBirak(); // en son deneme eklenen kaydı aç
      var n = NA(tamAd(o)), key = "", z = -1; Object.keys(G).forEach(function (k) { if (k.split("|").slice(1).join("|") !== n || !Array.isArray(G[k])) return; G[k].forEach(function (e) { if (e.s && e.s.length && (e.z || 0) > z) { z = e.z || 0; key = k; } }); });
      try { if (key) sessionStorage.setItem("karneAcikAnaliz", key); else sessionStorage.removeItem("karneAcikAnaliz"); } catch (e) {}
      degisti = false; if (location.pathname + location.search === adres(o.s)) location.reload(); else location.href = adres(o.s); };
    var tek = L.length === 1, ben = tek && r === "ogrenci";
    ekran([bos(), el("button", { sinif: "kl", onclick: kapat }, ["Kapat"])], [baslik("tai-basarabilirsin.png", ben ? "Hazırız, " + L[0].ad.split(" ")[0] : tek ? "Hazırız" : "Hazırız. Kiminle başlayalım?")]
      .concat(L.map(function (o) { var v = by[NA(tamAd(o))], ad = o.ad.split(" ")[0];
        return el("div", { sinif: "kart" }, [el("div", { sinif: "ks" }, [el("b", { metin: tamAd(o) }), el("span", null, [rozet(o.s)])]),
          el("div", { style: "margin-top:12px" }, [dugme(ben ? (v ? "Analizimi aç" : "İlk karnemi yükle") : v ? nin(ad) + " analizini aç" : nin(ad) + " ilk karnesini yükle", function () { ac(o); })])]); }))
      .concat([hesaptan ? null : yerKutu(), el("p", { style: "margin:4px 0 0", metin: "Bu bilgileri Hesabım'dan istediğin zaman değiştirebilirsin." })]), [], kapat);
  }

  // ---------- 4-5. öğretmen ----------
  function ogretmenBak(don, hesaptan) {
    ekran([geri(don), bos()], [el("h2", { metin: "Bakılıyor…" })], [], don);
    Promise.all([D.ogretmenMi(), D.basvuruOku().catch(function () { return null; })]).then(function (a) { if (!perde) return;
      if (a[0]) return onayli(); if (a[1]) return a[1].durum === "red" ? red() : bekliyor(); ogretmenForm(don, hesaptan); });
  }
  function onayli() {
    if (!js("taifaKim", null)) kaydet("ogretmen", ogrenciler());
    ekran([bos(), el("button", { sinif: "kl", onclick: kapat }, ["Kapat"])], [baslik("tai-basarabilirsin.png", "Öğretmen hesabın açık"), el("p", { metin: "Sınıflarını ve öğrencilerini sınıf ekranından yönetirsin." }), yerSatir(onayli)], [el("a", { sinif: "kd", href: "/sinifim.html" }, ["Sınıf ekranımı aç"])], kapat);
  }
  function taslak() { var t = js("taifaSinifTaslak", null); return t && Array.isArray(t.l) ? t.l : []; }
  function bekliyor(yeni) {
    ekran([bos(), el("button", { sinif: "kl", onclick: kapat }, ["Kapat"])], [baslik("tai-yanindayim.png", yeni ? "Başvurunu aldık" : "Başvurun inceleniyor"), el("p", { metin: "Öğrenci bilgilerini korumak için öğretmen hesaplarını tek tek onaylıyoruz." })]
      .concat(taslak().map(function (s) { return el("div", { sinif: "kart" }, [el("div", { sinif: "ks" }, [el("b", { metin: s.ad }), el("span", null, [el("span", { sinif: "rz", metin: s.ogr.length ? s.ogr.length + " öğrenci" : "Öğrenci yok" })])])]); }))
      .concat([el("p", { sinif: "nt", metin: "Onaylanınca Hesabım'da \"Sınıf ekranım\" açılır. " + (taslak().length ? "O zamana kadar öğrenci listen yalnız bu cihazda durur; çıkış yaparsan silinir. İlk açılışı bu cihazdan yap." : "") }), yeni ? yerKutu() : yerSatir(function () { bekliyor(); })]),
      [dugme("Siteyi gez", kapat), dugme("Başvurumu geri çek", function () { var b = this; b.disabled = true; D.basvuruSil().then(function () { D.sil("taifaSinifTaslak"); var K = js("taifaKim", null); if (K && K.r === "ogretmen") D.sil("taifaKim"); kimIcin(true); }, function () { b.disabled = false; b.textContent = "Olmadı, yeniden dene"; }); }, true)], kapat);
  }
  function red() {
    ekran([bos(), el("button", { sinif: "kl", onclick: kapat }, ["Kapat"])], [baslik("tai-yanindayim.png", "Başvurun onaylanmadı"), el("p", null, ["Bir yanlışlık olduğunu düşünüyorsan ", el("a", { href: "mailto:taifamember@gmail.com", style: "color:inherit" }, ["taifamember@gmail.com"]), " adresine yaz. Bilgilerini düzeltip yeniden de başvurabilirsin."])],
      [dugme("Yeniden başvur", function () { var b = this; b.disabled = true; D.basvuruSil().then(function () { ogretmenForm(function () { kimIcin(true); }); }, function () { b.disabled = false; b.textContent = "Olmadı, yeniden dene"; }); }), dugme("Siteyi öğrenci ya da veli olarak kullan", function () { kimIcin(true); }, true)], kapat);
  }
  function ogretmenForm(don, hesaptan) {
    var B = { ad: D.ad() || "", kurum: "" }, L = taslak().map(function (s) { return { ad: s.ad, d: s.d, m: s.ogr.join("\n") }; }); if (!L.length) L = [{ ad: "", d: "8", m: "" }];
    var acik = 0, hata = el("p", { sinif: "ht", role: "alert" }), adlar = function (m) { var v = {}; return m.split(/[\n;]+/).map(function (x) { return duzAd(x.replace(/^\s*\d+[\s.)-]*/, "").replace(/\t+/g, " ")).slice(0, 80); }).filter(function (x) { var n = NA(x); if (!n || v[n]) return false; v[n] = 1; return true; }); };
    var ciz = function () {
      var sayi = el("b", { metin: String(L.length), "aria-live": "polite" }), eksi = el("button", { "aria-label": "Bir sınıf azalt", onclick: function () { var s = L[L.length - 1]; if (s.ad || s.m) { acik = L.length - 1; ciz(); hata.textContent = "Son sınıfta yazdıkların var. Silmek için önce adını ve öğrencilerini temizle."; return; } L.pop(); acik = Math.min(acik, L.length - 1); hata.textContent = ""; ciz(); } }, ["−"]), arti = el("button", { "aria-label": "Bir sınıf ekle", onclick: function () { L.push({ ad: "", d: L[L.length - 1].d, m: "" }); acik = L.length - 1; hata.textContent = ""; ciz(); } }, ["+"]);
      eksi.disabled = L.length < 2; arti.disabled = L.length >= 12;
      ekran([geri(don), bos()], [el("h2", { metin: "Öğretmen hesabı" }), el("div", { sinif: "iki" }, [adKutu(B, "ad", "Adın soyadın"), adKutu(B, "kurum", "Okulun ya da kursun")]), el("span", { sinif: "et", metin: "Kaç sınıfın var?" }), el("div", { sinif: "sy", style: "margin-top:8px" }, [eksi, sayi, arti])]
        .concat(L.map(function (s, i) {
          if (i !== acik) return el("div", { sinif: "kart" }, [el("div", { sinif: "ks" }, [el("b", { metin: s.ad || (i + 1) + ". sınıfın" }), el("span", null, [rozet(s.d), el("span", { sinif: "rz", metin: adlar(s.m).length + " öğrenci" }), el("button", { sinif: "kl", "aria-label": (s.ad || (i + 1) + ". sınıf") + ": değiştir", onclick: function () { acik = i; ciz(); } }, ["Değiştir"])])])]);
          var d = el("select", null, SINIF.map(function (n) { return el("option", { value: n }, [sinifAdi(n)]); })); d.value = s.d; d.addEventListener("change", function () { s.d = d.value; });
          var m = el("textarea", { placeholder: "Her öğrenciyi ayrı satıra yaz ya da listeni buraya yapıştır." }), n = el("small", { metin: "" }); m.value = s.m; var say = function () { s.m = m.value; var k = adlar(s.m).length; n.textContent = k ? " " + k + " öğrenci" : " (sonra da ekleyebilirsin)"; }; m.addEventListener("input", say); say();
          var a = adKutu(s, "ad", "Sınıfın adı"); a.querySelector("input").placeholder = "8-A";
          return el("div", { sinif: "kart" }, [el("div", { sinif: "iki" }, [a, el("label", null, ["Düzeyi", d])]), el("label", null, ["Öğrenciler", n, m])]);
        })).concat(hesaptan ? [yerSatir(function () { ciz(); })] : []), [hata, dugme("Başvur", function () { gonder(this); })], don);
    };
    var gonder = function (b) {
      var der = function (y, i) { if (i != null) acik = i; ciz(); hata.textContent = y; };
      B.ad = duzAd(B.ad); B.kurum = B.kurum.trim();
      if (NA(B.ad).length < 3) return der("Adını ve soyadını yaz."); if (B.kurum.length < 2) return der("Okulunun ya da kursunun adını yaz.");
      for (var i = 0; i < L.length; i++) { L[i].ad = L[i].ad.trim(); if (!L[i].ad) return der((i + 1) + ". sınıfın adını yaz.", i); }
      if (new Set(L.map(function (s) { return s.ad.toLocaleUpperCase("tr-TR").replace(/[^A-ZÇĞİÖŞÜ0-9]/g, ""); })).size < L.length) return der("İki sınıfın adı aynı.");
      b.disabled = true; b.textContent = "Gönderiliyor…"; hata.textContent = "";
      var l = L.map(function (s) { return { ad: s.ad, d: s.d, ogr: adlar(s.m) }; });
      yaz("taifaSinifTaslak", { l: l });   // gönderilemezse de yazdıkları kaybolmasın
      D.basvur(B.ad.slice(0, 80), B.kurum.slice(0, 80), l.length).then(function () { degisti = true; var K = js("taifaKim", null);
          if (!(K && K.r !== "ogretmen" && K.o && K.o.length)) kaydet("ogretmen", ogrenciler(), l.map(function (s) { return s.d; }));   // veli olarak kayıtlı öğretmenin çocukları olduğu gibi kalır
          bekliyor(true); },
        function () { b.disabled = false; b.textContent = "Başvur"; hata.textContent = "Başvurun gönderilemedi. Biraz sonra yeniden dene."; });
    };
    ciz();
  }
  // onaylanmış öğretmen sınıf ekranını ilk açtığında taslaktaki sınıflar kurulur (sinifim.html çağırır). Var olan öğrenci ve sınıfla birleşir, hiçbiri silinmez.
  async function taslakKur(H) {
    var T = taslak(); if (!T.length) return 0;
    var sade = function (s) { return String(s || "").toLocaleUpperCase("tr-TR").replace(/[^A-ZÇĞİÖŞÜ0-9]/g, ""); }, simdi = Date.now(), ogr = [], v = {};
    (await H.liste("veri")).forEach(function (d) { if (d.id === "ogrenciler") ogr = JSON.parse(d.v.deger); });
    var sinif = (await H.liste("sinif")).map(function (d) { return { id: d.id, ad: d.v.ad, uyeler: JSON.parse(d.v.uyeler) }; });
    ogr.forEach(function (o) { v[NA(o.ad)] = o.ad; });
    var kur = T.map(function (s) {
      var u = s.ogr.map(function (a) { var n = NA(a); if (!v[n]) { v[n] = a; ogr.push({ ad: a, no: "", sinif: s.ad }); } return v[n]; }), e = sinif.filter(function (x) { return sade(x.ad) === sade(s.ad); })[0];
      if (e) { u.forEach(function (a) { if (e.uyeler.indexOf(a) < 0) e.uyeler.push(a); }); return e; }
      return { id: D.ozet("sinif" + s.ad + simdi + Math.random()), ad: s.ad.slice(0, 60), uyeler: u };
    });
    await H.yaz("veri", "ogrenciler", { deger: JSON.stringify(ogr), guncel: simdi });
    for (var i = 0; i < kur.length; i++) await H.yaz("sinif", kur[i].id, { ad: kur[i].ad, uyeler: JSON.stringify(kur[i].uyeler.sort(function (a, b) { return a.localeCompare(b, "tr"); })), guncel: simdi });
    D.sil("taifaSinifTaslak"); return kur.length;
  }

  // ---------- hesap.js'in çağırdıkları ----------
  function acikAnaliz() { try { return /^\/karnemi-analiz-et/.test(location.pathname) && !!sessionStorage.getItem("karneAcikAnaliz"); } catch (e) { return false; } }
  function sorulurMu() {
    if (js("taifaKim", null)) return false;
    var t = +D.oku("taifaKimSonra") || 0; if (Date.now() - t < 7 * 86400000) return false;   // "Şimdi değil" → bir hafta sorma
    return sayfaUygun();
  }
  function sayfaUygun() {
    return !/^\/(kvkk|gizlilik|kutum|sinifim)(\.html)?$/.test(location.pathname) && !acikAnaliz() && !/^#s=/.test(location.hash) && !/[?&](kod|ogretmen)=/.test(location.search);
  }
  // bilgisi olan üyeye il ve ilçe bir kez sorulur; başka bir pencere açıksa ya da liste gelmezse o açılışta geçilir, kayıt yazılmaz
  async function yerBak() {
    if (!yerSorulacak() || !sayfaUygun()) return;
    try { await yerYukle(); } catch (e) { return; }
    if (!yerSorulacak() || !sayfaUygun() || perde || document.getElementById("th-perde") || document.querySelector("dialog[open]")) return;
    yerSor();
  }
  window.TaiKim = {
    kur: function (d) { D = d; },
    // girişten sonra: bilgi varsa bu cihaza uygula, yoksa sor
    bak: async function () {
      var K = js("taifaKim", null); if (K) { if (D.oku("taifaKimUyg") !== String(K.z || 1)) uygula(K, false); return yerBak(); }
      if (!sorulurMu()) return; if (await D.ogretmenMi()) return yerBak();
      if (document.getElementById("th-perde") || perde) return;
      if (kayitlar().l.length) eskiBasla(); else kimIcin(false);
    },
    ac: function () { var K = js("taifaKim", null); if (K && K.r === "ogretmen") return ogretmenBak(function () { kimIcin(true); }, true); if (K && K.o && K.o.length) return ogrForm(K.r, ogrenciler(), function () { kimIcin(true); }, true); if (kayitlar().l.length) return eskiBasla(); kimIcin(true); },
    ogretmen: function () { ogretmenBak(kapat); },   // sınıf ekranındaki "Öğretmen başvurusu"
    taslakKur: taslakKur, _adTasi: adTasi, _ayniMi: ayniMi, _nin: nin
  };
})();
