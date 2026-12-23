/* hesap.js — TaiFA üyelik kapısı (2026-12-08, 1. aşama "Öğrenci her cihazdan").
   Tasarım: belgeler/uyelik/UYELIK_PLANI.md · Firebase ayarları: belgeler/uyelik/FIREBASE.md
   Kurallar:
   - Sayfalar Firebase'i doğrudan çağırmaz; hepsi bu dosyayı (window.Hesap) kullanır.
   - Giriş yapmayanın tarayıcısından Google'a istek gitmez: Firebase yalnız "Giriş yap"a basınca,
     daha önce giriş yapılmış cihazda (taifaGiris=1) ya da e-posta giriş bağlantısıyla gelince yüklenir.
   - Onay verilmeden buluta hiçbir şey yazılmaz. Buluta yalnız IZINLI listedeki anahtarlar gider.
   - Karne PDF'i asla gitmez; yalnız cihazda okunmuş sonuç (karneGecmis) deneme deneme gider.
   - Çıkışta cihazdaki kayıtlar silinir (kullanıcı kararı 3).
   menu.js bu dosyayı her sayfaya ekler; koru.js bunu olduğu gibi kopyalar (OLDUGU_GIBI).
   Aşağıdaki ayar gizli değildir; koruma Firestore kurallarındadır (belgeler/uyelik/firestore.rules). */
(function () {
  "use strict";
  if (window.Hesap) return;

  var CDN = "https://www.gstatic.com/firebasejs/12.7.0/";
  var AYAR = {
    apiKey: "AIzaSyAenZJM8rFNQMXcSMoiRew6Va7b88BSr9U",
    authDomain: "taifa-238ff.firebaseapp.com",
    projectId: "taifa-238ff",
    storageBucket: "taifa-238ff.firebasestorage.app",
    messagingSenderId: "52633590916",
    appId: "1:52633590916:web:c208ddf6a5b0dcc280b6d1"
  };
  var ONAY_SURUM = 4;            // gizlilik / KVKK metni değişince artar; eski onaylılara yeniden sorulur
                                 // 2 (2026-12-08): KVKK aydınlatma "okudum, anladım" + açık rıza "kabul ediyorum" ikisi de zorunlu;
                                 // onay belgesi yalnız ikisi de verilince yazılır (Firestore kuralı değişmedi: surum, tarih, veli)
                                 // 4 (2026-12-23): giriş soruları (kimin için, çocuk adı ve sınıfı, öğretmen başvurusu) metne eklendi
  var DENEME = "karneGecmis";    // deneme deneme ayrı belgelere bölünür
  // Buluta gidebilen anahtarlar (firestore.rules'taki listeyle AYNI olmalı)
  var IZINLI = [
    "karnePlanSurec", "karneTamam",
    "karnePlanSaat", "karnePlanDers", "karnePlanEsik", "karnePlanGun", "karnePlanElle", "karnePlanEkTur",
    "karneAzSoru", "karneSecim2", "karneYksNet", "karneKodlar",
    "lgs-puan-2026", "lgs-puan-2026-il", "karneSira26", "karneTercih26",
    "bg_scores", "bg_detay",
    "taifaKim"                   // giriş soruları: öğrenci / veli / öğretmen, öğrencilerin adı ve sınıfı (kimsin.js)
  ];
  var EN_COK = 300000;           // bir değerin en çok uzunluğu (karakter); kurallardaki sınırın altında
  var ARALIK = 15000;            // giriş yapılmışken eşitleme aralığı (ms)

  // ---------- cihaz deposu (gizli sekmede hata verebilir) ----------
  function lsOku(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsYaz(k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } }
  function lsSil(k) { try { localStorage.removeItem(k); } catch (e) {} }
  function jsonOku(k, bos) { try { var v = JSON.parse(lsOku(k)); return v && typeof v === "object" ? v : bos; } catch (e) { return bos; } }

  // kısa özet (cyrb53): değişti mi diye bakmak ve deneme belge adı için
  function ozet(s) {
    var h1 = 0xdeadbeef, h2 = 0x41c6ce57;
    for (var i = 0, c; i < s.length; i++) { c = s.charCodeAt(i); h1 = Math.imul(h1 ^ c, 2654435761); h2 = Math.imul(h2 ^ c, 1597334677); }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    var n = 4294967296 * (2097151 & h2) + (h1 >>> 0);
    return ("00000000000000" + n.toString(16)).slice(-14);
  }
  function cihazKimligi() {
    var c = lsOku("taifaCihaz");
    if (!c) { c = Math.random().toString(36).slice(2, 10); lsYaz("taifaCihaz", c); }
    return c;
  }

  // ---------- durum ----------
  var A = null, U = null, F = null, auth = null, db = null;   // firebase-app / -auth / -firestore
  var kul = null, onayli = false, hazirlaniyor = false, sonEsitleme = 0, bultDeneme = 0;
  var dinleyiciler = [], zamanlayici = null, calisiyor = false, bekleyen = false;

  function haber(olay) {
    dugmeGuncelle();
    dinleyiciler.slice().forEach(function (f) { try { f(olay); } catch (e) { console.warn(e); } });
  }
  function durum() {
    return {
      giris: !!kul, onayli: onayli, hazirlaniyor: hazirlaniyor,
      ad: kul ? (kul.displayName || "") : "", eposta: kul ? (kul.email || "") : "",
      harf: kul ? ((kul.displayName || kul.email || "?").trim().charAt(0).toLocaleUpperCase("tr")) : "",
      sonEsitleme: sonEsitleme, denemeSayisi: bultDeneme
    };
  }

  // ---------- Firebase'i yükle (yalnız gerekince) ----------
  var yukleSoz = null;
  function yukle() {
    if (yukleSoz) return yukleSoz;
    hazirlaniyor = true; haber({ tur: "durum" });
    yukleSoz = Promise.all([import(CDN + "firebase-app.js"), import(CDN + "firebase-auth.js"), import(CDN + "firebase-firestore.js")])
      .then(function (m) {
        A = m[0]; U = m[1]; F = m[2];
        var app = A.initializeApp(AYAR);
        auth = U.getAuth(app); auth.languageCode = "tr";
        db = F.getFirestore(app);
        return new Promise(function (coz) {
          var ilk = true;
          U.onAuthStateChanged(auth, function (u) {
            var s = oturum(u);
            if (ilk) { ilk = false; s.then(coz, coz); }
          });
        });
      })
      .catch(function (e) { console.warn("Hesap: yüklenemedi", e); yukleSoz = null; hazirlaniyor = false; haber({ tur: "durum" }); throw e; });
    return yukleSoz;
  }

  // ---------- oturum ----------
  async function oturum(u) {
    kul = u || null; onayli = false;
    if (!u) {
      durdur(); lsSil("taifaGiris"); hazirlaniyor = false; kutuGoster(null); haber({ tur: "durum" });
      return;
    }
    lsYaz("taifaGiris", "1");
    hazirlaniyor = true; haber({ tur: "durum" });
    try {
      var ref = F.doc(db, "kullanicilar", u.uid);
      var s = await F.getDoc(ref);
      var v = s.exists() ? s.data() : null;
      if (!v || !v.onay || v.onay.surum < ONAY_SURUM) {
        // metinlerin kendi sayfasında onay kutusu açılmaz: kutu metni örter, aday okuyamadan onaylamak zorunda kalır
        if (/\/(kvkk|gizlilik)(\.html)?$/.test(location.pathname)) { hazirlaniyor = false; haber({ tur: "durum" }); return; }
        var onay = await onayEkrani();
        if (!onay) { hazirlaniyor = false; await U.signOut(auth); return; }   // hiçbir şey yazılmadı
        var simdi = Date.now();
        await F.setDoc(ref, { olusturma: (v && v.olusturma) || simdi, sonGiris: simdi, onay: { surum: ONAY_SURUM, tarih: simdi, veli: onay.veli } });
      } else {
        await F.setDoc(ref, { olusturma: v.olusturma || Date.now(), sonGiris: Date.now(), onay: v.onay });
      }
      onayli = true;
      await ilkEsitleme(u);
      baslat();
      kutuYenile();   // yalnız yönetici hesabında bir şey gösterir
      kimYukle().then(function (T) { return T.bak(); }).catch(function (e) { console.warn("Hesap: giriş soruları açılamadı", e); });
    } catch (e) {
      console.warn("Hesap: oturum açılamadı", e);
      bildir("Hesabına şu an ulaşılamadı. Kayıtların bu cihazda duruyor; sonra yeniden denenecek.");
    }
    hazirlaniyor = false; haber({ tur: "durum" });
  }

  // ---------- bulut ve cihaz verisi ----------
  async function bulutuOku(uid) {
    var b = { kayit: {}, deneme: {} };
    var k = await F.getDocs(F.collection(db, "kullanicilar", uid, "kayit"));
    k.forEach(function (d) { b.kayit[d.id] = d.data(); });
    var t = await F.getDocs(F.collection(db, "kullanicilar", uid, "deneme"));
    t.forEach(function (d) { b.deneme[d.id] = d.data(); });
    return b;
  }
  function yerelDenemeler() {
    var G = jsonOku(DENEME, {}), m = {};
    Object.keys(G).forEach(function (aday) {
      (Array.isArray(G[aday]) ? G[aday] : []).forEach(function (d) {
        if (!d || !d.id) return;
        m[ozet(aday + "\u0001" + d.id)] = { aday: aday, did: String(d.id), deger: JSON.stringify(d) };
      });
    });
    return m;
  }
  // denemeleri cihaza geri yaz: silinenleri çıkar, yenileri ekle, eklenen adayın listesini z'ye göre sırala
  function denemeleriUygula(silinecek, eklenecek) {
    if (!silinecek.length && !eklenecek.length) return;
    var G = jsonOku(DENEME, {}), sil = {}, dokunulan = {};
    silinecek.forEach(function (x) { sil[x] = 1; });
    Object.keys(G).forEach(function (aday) {
      if (!Array.isArray(G[aday])) return;
      G[aday] = G[aday].filter(function (d) { return !(d && d.id && sil[ozet(aday + "\u0001" + d.id)]); });
      if (!G[aday].length) delete G[aday];
    });
    eklenecek.forEach(function (x) {
      try { var d = JSON.parse(x.deger); (G[x.aday] = G[x.aday] || []).push(d); dokunulan[x.aday] = 1; } catch (e) {}
    });
    Object.keys(dokunulan).forEach(function (a) { G[a].sort(function (p, q) { return (p.z || 0) - (q.z || 0); }); });
    if (Object.keys(G).length) lsYaz(DENEME, JSON.stringify(G)); else lsSil(DENEME);
  }
  function iz() { var v = jsonOku("taifaIz", {}); v.kayit = v.kayit || {}; v.deneme = v.deneme || {}; return v; }
  function zaman() { return jsonOku("taifaZaman", {}); }

  // ---------- ilk eşitleme (girişte, her sayfa açılışında) ----------
  async function ilkEsitleme(u) {
    var bulut = await bulutuOku(u.uid);
    if (lsOku("taifaUid") !== u.uid) {
      if (lsOku("taifaUid")) ["taifaKim", "taifaKimUyg", "taifaKimSonra", "taifaSinifTaslak", "karneOgrenciler", "karneTakmaAd", "karneMezun", "taifaSinif"].forEach(lsSil);   // önceki hesabın öğrenci adları yeni hesaba geçmesin
      // bu cihaz bu hesapla ilk kez eşitleniyor: cihazdakileri habersiz yükleme
      // yalnız deneme karnesi varsa sorulur (ortak bilgisayarda başkasının karnesi hesaba geçmesin); ayar ve kodlar sorulmadan eklenir
      // (2026-12-08, kullanıcı: "plan/ayar kayıtları" sorusu kafa karıştırıyordu)
      var yd = yerelDenemeler(), adlar = [];
      Object.keys(yd).forEach(function (id) {
        if (bulut.deneme[id]) return;
        try { var d = JSON.parse(yd[id].deger); adlar.push(d.sinavAd || "adsız deneme"); } catch (e) { adlar.push("adsız deneme"); }
      });
      if (adlar.length) {
        var liste = adlar.slice(0, 4).join(", ") + (adlar.length > 4 ? " ve " + (adlar.length - 4) + " deneme daha" : "");
        var ekle = await sor("Bu karneler senin mi?",
          "Bu cihazda daha önce yüklenmiş " + adlar.length + " deneme karnesi var: " + liste + ". Hesabına ekleyelim mi?",
          "Evet, benim; hesabıma ekle", "Hayır, benim değil");
        if (!ekle) yereliTemizle();
      }
      lsYaz("taifaIz", "{}");
      lsYaz("taifaUid", u.uid);
    }
    await birlestir(u.uid, bulut);
  }

  // üç yönlü birleştirme: cihaz · bulut · son eşitlenen hâl (taifaIz)
  async function birlestir(uid, bulut) {
    var I = iz(), Z = zaman(), degisen = [], yazilar = [], cihaz = cihazKimligi();
    IZINLI.forEach(function (k) {
      var yv = lsOku(k), b = bulut.kayit[k], ih = I.kayit[k];
      var yh = yv == null ? null : ozet(yv), bh = b ? ozet(String(b.deger)) : null;
      if (yh === bh) { if (yh) I.kayit[k] = yh; else delete I.kayit[k]; return; }
      var bulutAl = function () { lsYaz(k, String(b.deger)); Z[k] = b.guncel || 0; I.kayit[k] = bh; degisen.push(k); };
      var cihazGonder = function () {
        if (yv.length > EN_COK) return;
        var g = Z[k] || Date.now(); Z[k] = g;
        yazilar.push([["kayit", k], { deger: yv, guncel: g, cihaz: cihaz }, function () { I.kayit[k] = yh; }]);
      };
      if (!b) {                                  // bulutta yok
        if (ih) { lsSil(k); delete I.kayit[k]; degisen.push(k); }   // başka cihazda silinmiş
        else cihazGonder();
      } else if (yv == null) {                   // cihazda yok
        if (ih) yazilar.push([["kayit", k], null, function () { delete I.kayit[k]; }]);   // bu cihazda silinmiş
        else bulutAl();
      } else if (ih === yh) bulutAl();           // cihaz değişmemiş, bulut yeni
      else if (ih === bh) cihazGonder();         // bulut değişmemiş, cihaz yeni
      else if ((Z[k] || 0) > (b.guncel || 0)) cihazGonder(); else bulutAl();   // ikisi de değişmiş: son değişen kazanır
    });

    var yd = yerelDenemeler(), sil = [], ekle = [];
    Object.keys(yd).forEach(function (id) {
      var x = yd[id], h = ozet(x.deger);
      if (bulut.deneme[id]) { I.deneme[id] = ozet(String(bulut.deneme[id].deger)); if (I.deneme[id] !== h) { sil.push(id); ekle.push(bulut.deneme[id]); I.deneme[id] = ozet(String(bulut.deneme[id].deger)); } return; }
      if (I.deneme[id]) { sil.push(id); delete I.deneme[id]; return; }        // başka cihazda silinmiş
      if (x.deger.length > EN_COK) return;
      yazilar.push([["deneme", id], { aday: x.aday, did: x.did, deger: x.deger, guncel: Date.now() }, function () { I.deneme[id] = h; }]);
    });
    Object.keys(bulut.deneme).forEach(function (id) {
      if (yd[id]) return;
      if (I.deneme[id]) yazilar.push([["deneme", id], null, function () { delete I.deneme[id]; }]);   // bu cihazda silinmiş
      else { ekle.push(bulut.deneme[id]); I.deneme[id] = ozet(String(bulut.deneme[id].deger)); }
    });
    if (sil.length || ekle.length) { denemeleriUygula(sil, ekle); degisen.push(DENEME); }

    await yazilariGonder(uid, yazilar);
    lsYaz("taifaIz", JSON.stringify(I)); lsYaz("taifaZaman", JSON.stringify(Z));
    bultDeneme = Object.keys(I.deneme).length; sonEsitleme = Date.now();
    if (degisen.length) haber({ tur: "veri", anahtarlar: degisen });
  }

  async function yazilariGonder(uid, yazilar) {
    for (var i = 0; i < yazilar.length; i += 400) {
      var parca = yazilar.slice(i, i + 400), batch = F.writeBatch(db);
      parca.forEach(function (y) {
        var ref = F.doc(db, "kullanicilar", uid, y[0][0], y[0][1]);
        if (y[1]) batch.set(ref, y[1]); else batch.delete(ref);
      });
      try { await batch.commit(); parca.forEach(function (y) { y[2](); }); }
      catch (e) { console.warn("Hesap: yazılamadı", e); }   // iz güncellenmez; bir sonraki eşitlemede yeniden denenir
    }
  }

  // ---------- sürekli eşitleme: cihazdaki değişikliği buluta it ----------
  async function esitle() {
    if (!kul || !onayli) return;
    if (calisiyor) { bekleyen = true; return; }
    calisiyor = true;
    try {
      var I = iz(), Z = zaman(), yazilar = [], cihaz = cihazKimligi(), simdi = Date.now();
      IZINLI.forEach(function (k) {
        var v = lsOku(k), h = v == null ? null : ozet(v);
        if (h === (I.kayit[k] || null)) return;
        if (v == null) { yazilar.push([["kayit", k], null, function () { delete I.kayit[k]; }]); return; }
        if (v.length > EN_COK) return;
        Z[k] = simdi;
        yazilar.push([["kayit", k], { deger: v, guncel: simdi, cihaz: cihaz }, function () { I.kayit[k] = h; }]);
      });
      var yd = yerelDenemeler();
      Object.keys(yd).forEach(function (id) {
        var x = yd[id], h = ozet(x.deger);
        if (I.deneme[id] === h || x.deger.length > EN_COK) return;
        yazilar.push([["deneme", id], { aday: x.aday, did: x.did, deger: x.deger, guncel: simdi }, function () { I.deneme[id] = h; }]);
      });
      Object.keys(I.deneme).forEach(function (id) {
        if (!yd[id]) yazilar.push([["deneme", id], null, function () { delete I.deneme[id]; }]);
      });
      if (yazilar.length) {
        await yazilariGonder(kul.uid, yazilar);
        lsYaz("taifaIz", JSON.stringify(I)); lsYaz("taifaZaman", JSON.stringify(Z));
        bultDeneme = Object.keys(I.deneme).length;
      }
      sonEsitleme = Date.now();
    } catch (e) { console.warn("Hesap: eşitlenemedi", e); }
    calisiyor = false;
    if (bekleyen) { bekleyen = false; esitle(); }
  }
  function gizlenince() { if (document.visibilityState === "hidden") esitle(); }
  function baslat() {
    durdur();
    zamanlayici = setInterval(esitle, ARALIK);
    document.addEventListener("visibilitychange", gizlenince);
  }
  function durdur() {
    if (zamanlayici) clearInterval(zamanlayici);
    zamanlayici = null;
    document.removeEventListener("visibilitychange", gizlenince);
  }
  var yakinda = null;
  function birazSonraEsitle() { if (!kul) return; clearTimeout(yakinda); yakinda = setTimeout(esitle, 1500); }

  // ---------- rehber öğretmen deposu (2026-12-15) ----------
  // Yetki yalnız Firestore'daki "ogretmenler/<uid>" kaydıyla verilir (konsoldan elle yazılır; siteden yazılamaz).
  // Öğretmenin sınıf verisi yalnız ogretmenler/<uid>/{veri,deneme,sinif} altında durur; başka hesap okuyamaz (firestore.rules).
  // Bu kayıtlar cihaza yazılmaz, eşitleme listesine (IZINLI) girmez.
  var OGR_KOL = ["veri", "deneme", "sinif"];
  async function girisHazir() {
    if (!U) { if (lsOku("taifaGiris") !== "1") return false; await yukle(); }
    return !!kul && onayli;
  }
  async function ogretmenMi() {
    try {
      if (!(await girisHazir())) return false;
      return (await F.getDoc(F.doc(db, "ogretmenler", kul.uid))).exists();
    } catch (e) { return false; }
  }
  function ogrKol(kol) {
    if (!kul || OGR_KOL.indexOf(kol) < 0) throw new Error("ogretmen-kol");
    return F.collection(db, "ogretmenler", kul.uid, kol);
  }
  var OGRETMEN = {
    mi: ogretmenMi,
    liste: async function (kol) { var r = []; (await F.getDocs(ogrKol(kol))).forEach(function (d) { r.push({ id: d.id, v: d.data() }); }); return r; },
    yaz: async function (kol, id, veri) { await F.setDoc(F.doc(ogrKol(kol), id), veri); },
    sil: async function (kol, id) { await F.deleteDoc(F.doc(ogrKol(kol), id)); },
    hepsiniSil: async function () {
      for (var i = 0; i < OGR_KOL.length; i++) {
        var s = await F.getDocs(ogrKol(OGR_KOL[i]));
        for (var j = 0; j < s.docs.length; j++) await F.deleteDoc(s.docs[j].ref);
      }
    }
  };

  // ---------- giriş soruları ve öğretmen başvurusu (2026-12-23) ----------
  // Ekranlar /kimsin.js'te; yalnız üyede yüklenir. Başvuru ogretmenbasvuru/<uid>: üye kendininkini yazar, okur, siler;
  // yalnız site sahibi listeler ve onaylar (onay = ogretmenler/<uid> belgesi). firestore.rules "sahip".
  function basvuruRef(uid) { return F.doc(db, "ogretmenbasvuru", uid); }
  var kimSoz = null;
  function kimYukle() {
    if (!kimSoz) kimSoz = new Promise(function (coz, ret) {
      var s = document.createElement("script"); s.src = "/kimsin.js"; s.onload = function () { window.TaiKim.kur({
        oku: lsOku, yaz: function (k, v) { var ok = lsYaz(k, v); birazSonraEsitle(); return ok; }, sil: function (k) { lsSil(k); birazSonraEsitle(); },
        esitle: esitle, ozet: ozet, ogretmenMi: ogretmenMi, ad: function () { return kul ? kul.displayName || "" : ""; },
        basvuruOku: async function () { var d = await F.getDoc(basvuruRef(kul.uid)); return d.exists() ? d.data() : null; },
        basvur: function (ad, kurum, n) { return Promise.race([F.setDoc(basvuruRef(kul.uid), { ad: ad, kurum: kurum, eposta: kul.email || "", sinif: n, zaman: Date.now(), durum: "bekliyor" }), new Promise(function (_, r) { setTimeout(function () { r(new Error("yavas")); }, 15000); })]); },
        basvuruSil: function () { return F.deleteDoc(basvuruRef(kul.uid)); }
      }); coz(window.TaiKim); };
      s.onerror = function () { kimSoz = null; ret(new Error("kimsin.js")); }; document.head.appendChild(s);
    });
    return kimSoz;
  }
  function kimAc(kim) { if (!kul || !onayli) return ac(); kimYukle().then(function (T) { kapat(true); if (kim === "ogretmen") T.ogretmen(); else T.ac(); }, function () { bildir("Açılamadı. İnternetini kontrol edip yeniden dene."); }); }
  async function basvuruListe() {
    var r = []; (await F.getDocs(F.collection(db, "ogretmenbasvuru"))).forEach(function (d) { r.push(Object.assign({ id: d.id }, d.data())); });
    return r.sort(function (a, b) { return b.zaman - a.zaman; });
  }

  // ---------- cihazdaki kayıtları sil (çıkışta) ----------
  function yereliTemizle() {
    IZINLI.concat([DENEME, "taifaIz", "taifaZaman", "taifaUid", "taifaKimUyg", "taifaKimSonra", "taifaSinifTaslak", "karneOgrenciler", "karneTakmaAd", "karneMezun", "taifaSinif"]).forEach(lsSil);
    // rehber öğretmen: öğrenci başına tutulan plan ve işaretler ("ogrt|…") ile sekmede açık öğrenci
    try { Object.keys(localStorage).forEach(function (k) { if (k.slice(0, 5) === "ogrt|") lsSil(k); }); } catch (e) {}
    try { sessionStorage.removeItem("taifaOgretmenAc"); sessionStorage.removeItem("taifaSinifDon"); } catch (e) {}
  }

  // ---------- giriş / çıkış ----------
  function uygulamaIci() {
    var ua = navigator.userAgent || "";
    return /FBAN|FBAV|FB_IAB|Instagram|WhatsApp|Line\/|MicroMessenger|Snapchat|TikTok|musical_ly|; wv\)/i.test(ua);
  }
  async function giris() {
    if (uygulamaIci()) { ac(); return; }
    // açılır pencere tıklamadan hemen sonra açılmalı: Firebase önceden yüklüyse beklemeden aç
    try {
      if (!U) await yukle();
      var p = new U.GoogleAuthProvider(); p.setCustomParameters({ prompt: "select_account", hl: "tr" });
      await U.signInWithPopup(auth, p);
      kapat();
    } catch (e) { girisHatasi(e); }
  }
  function adres() {
    var u = new URL(location.href);
    ["apiKey", "oobCode", "mode", "lang", "continueUrl", "tenantId"].forEach(function (p) { u.searchParams.delete(p); });
    return u.toString();
  }
  async function epostaGiris(eposta) {
    eposta = String(eposta || "").trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(eposta)) throw new Error("eposta");
    await yukle();
    await U.sendSignInLinkToEmail(auth, eposta, { url: adres(), handleCodeInApp: true });
    lsYaz("taifaEposta", eposta);
  }
  async function epostaBaglantisiylaGel() {
    await yukle();
    if (!U.isSignInWithEmailLink(auth, location.href)) return;
    var eposta = lsOku("taifaEposta");
    if (!eposta) eposta = await epostaSor();
    if (!eposta) { history.replaceState(null, "", adres()); return; }
    try {
      await U.signInWithEmailLink(auth, eposta, location.href);
      lsSil("taifaEposta");
    } catch (e) {
      bildir("Bu giriş bağlantısı geçersiz ya da süresi dolmuş. Yeni bağlantı iste.");
    }
    history.replaceState(null, "", adres());
  }
  async function cikis() {
    try { await Promise.race([esitle(), new Promise(function (r) { setTimeout(r, 4000); })]); } catch (e) {}
    durdur();
    try { if (auth) await U.signOut(auth); } catch (e) {}
    yereliTemizle(); lsSil("taifaGiris");
    try { sessionStorage.removeItem("taifaYon"); sessionStorage.removeItem("taifaKutuOz"); } catch (e) {}
    location.reload();
  }
  async function hesabiSil(cihazdakilerDe) {
    if (!kul) return;
    var u = kul, uid = u.uid;
    // silme yakın zamanda giriş ister; Google'da hemen yeniden doğrula (tıklamanın içinde)
    var son = Date.parse(u.metadata && u.metadata.lastSignInTime) || 0;
    if (Date.now() - son > 4 * 60 * 1000) {
      var google = (u.providerData || []).some(function (p) { return p.providerId === "google.com"; });
      if (!google) throw new Error("yeniden-giris");
      await U.reauthenticateWithPopup(u, new U.GoogleAuthProvider().setCustomParameters({ hl: "tr" }));
    }
    durdur();
    var b = await bulutuOku(uid), yazilar = [];
    Object.keys(b.kayit).forEach(function (k) { yazilar.push([["kayit", k], null, function () {}]); });
    Object.keys(b.deneme).forEach(function (k) { yazilar.push([["deneme", k], null, function () {}]); });
    await yazilariGonder(uid, yazilar);
    await geriSilBenim(uid);   // yazdığı geri bildirimler de silinir (2026-12-23)
    try { await F.deleteDoc(F.doc(db, "ogretmenbasvuru", uid)); } catch (e) { console.warn("Hesap: başvuru silinemedi", e); }
    try { if (await ogretmenMi()) await OGRETMEN.hepsiniSil(); } catch (e) { console.warn("Hesap: sınıf verisi silinemedi", e); }
    await F.deleteDoc(F.doc(db, "kullanicilar", uid));
    await U.deleteUser(u);
    lsSil("taifaIz"); lsSil("taifaZaman"); lsSil("taifaUid"); lsSil("taifaGiris");
    if (cihazdakilerDe) yereliTemizle();
    location.reload();
  }
  function girisHatasi(e) {
    var c = (e && e.code) || "";
    if (/popup-closed-by-user|cancelled-popup-request/.test(c)) return;
    if (/popup-blocked/.test(c)) return bildir("Tarayıcın giriş penceresini engelledi. Açılır pencereye izin verip yeniden dene.");
    if (/network-request-failed/.test(c)) return bildir("İnternet bağlantısı kurulamadı. Biraz sonra yeniden dene.");
    if (/unauthorized-domain|operation-not-allowed/.test(c)) return bildir("Giriş bu adreste henüz açık değil.");
    console.warn(e); bildir("Giriş yapılamadı. Biraz sonra yeniden dene.");
  }

  // ---------- görünüm ----------
  var CSS =
    "#th-perde{position:fixed;inset:0;z-index:10000;background:rgba(31,41,55,.55);display:flex;align-items:center;justify-content:center;padding:16px;font-family:'Plus Jakarta Sans',system-ui,-apple-system,'Segoe UI',Roboto,sans-serif}" +
    "#th-kutu{background:#fff;color:#1F2937;border-radius:18px;max-width:460px;width:100%;max-height:calc(100vh - 32px);overflow:auto;padding:24px 22px;box-shadow:0 18px 50px rgba(0,0,0,.25);font-size:17px;line-height:1.5}" +
    "#th-kutu h2{margin:0 0 10px;font-size:23px;line-height:1.25;font-weight:800;color:#0D47A1}" +
    "#th-kutu p{margin:0 0 12px}#th-kutu ul{margin:0 0 14px;padding-left:20px}#th-kutu li{margin:0 0 7px}" +
    "#th-kutu a{color:#0D47A1;font-weight:700}" +
    "#th-kutu .th-d{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;min-height:50px;margin:8px 0 0;padding:10px 16px;border-radius:12px;border:2px solid #FF7A00;background:#FF7A00;color:#fff;font:inherit;font-size:17px;font-weight:800;cursor:pointer;text-align:center}" +
    "#th-kutu .th-d:disabled{opacity:.45;cursor:not-allowed}" +
    "#th-kutu .th-d.ikinci{background:#fff;color:#0D47A1;border-color:#0D47A1}" +
    "#th-kutu .th-d.google{background:#fff;color:#1F2937;border-color:#D0D5DD}" +
    "#th-kutu .th-d.sil{background:#fff;color:#B42318;border-color:#B42318}" +
    "#th-kutu .th-d.sil.dolu{background:#B42318;color:#fff}" +
    "#th-kutu .th-ya{display:flex;align-items:center;gap:10px;margin:16px 0 6px;color:#667085;font-size:16px}#th-kutu .th-ya:before,#th-kutu .th-ya:after{content:'';flex:1;border-top:1px solid #E4E7EC}" +
    "#th-kutu input[type=email]{width:100%;box-sizing:border-box;min-height:50px;padding:10px 14px;border:2px solid #D0D5DD;border-radius:12px;font:inherit;font-size:17px}" +
    "#th-kutu input[type=email]:focus{outline:none;border-color:#0D47A1}" +
    "#th-kutu label.th-s{display:flex;gap:10px;align-items:flex-start;margin:0 0 10px;cursor:pointer}#th-kutu label.th-s input{width:22px;height:22px;flex:none;margin:2px 0 0;accent-color:#FF7A00}" +
    "#th-kutu .th-not{font-size:16px;color:#475467}" +
    "#th-kutu{color-scheme:light}#th-kutu b{color:inherit}" +
    "#th-kutu textarea{display:block;width:100%;box-sizing:border-box;min-height:150px;padding:12px 14px;border:2px solid #D0D5DD;border-radius:12px;background:#fff;color:#1F2937;font:inherit;font-size:17px;resize:vertical}#th-kutu textarea:focus{outline:none;border-color:#0D47A1}" +
    "#th-kutu .th-konu{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:0 0 12px}#th-kutu .th-konu button{min-height:48px;padding:8px 10px;border:2px solid #D0D5DD;border-radius:12px;background:#fff;color:#1F2937;font-family:inherit;font-size:17px;font-weight:600;line-height:1.25;cursor:pointer}" +
    "#th-kutu .th-konu button[aria-pressed=true]{border-color:#FF7A00;background:#FFF4E5}#th-kutu .th-konu button:focus-visible{outline:3px solid #0D47A1;outline-offset:2px}#th-kutu .th-soru{margin:0 0 8px;font-weight:600}" +
    "#th-kutu .th-baslik{margin:14px 0 6px;font-size:16px;font-weight:800;color:#0D47A1}" +
    "#th-kutu table.th-fark{width:100%;border-collapse:collapse;margin:0 0 16px;font-size:16px;line-height:1.35}" +
    "#th-kutu .th-fark th,#th-kutu .th-fark td{padding:8px 6px;border-bottom:1px solid #E4E7EC;vertical-align:middle}" +
    "#th-kutu .th-fark thead th{font-size:16px;font-weight:800;color:#0D47A1;text-align:center;width:72px;border-bottom:2px solid #D0D5DD}" +
    "#th-kutu .th-fark tbody th{text-align:left;font-weight:600}" +
    "#th-kutu .th-fark td{text-align:center;font-size:20px;font-weight:900}#th-kutu .th-fark td.var{color:#FF7A00}#th-kutu .th-fark td.yok{color:#98A2B3}" +
    "#th-kutu .th-uyari{background:#FFF4E5;border:2px solid #FFD8A8;border-radius:12px;padding:12px 14px;margin:0 0 12px}" +
    "#th-kutu .th-kapat{float:right;margin:-8px -6px 0 8px;background:none;border:none;font-size:28px;line-height:1;color:#667085;cursor:pointer;padding:4px 8px}" +
    "#th-bildirim{position:fixed;left:50%;bottom:20px;transform:translateX(-50%);z-index:10001;max-width:min(92vw,520px);background:#1F2937;color:#fff;border-radius:14px;padding:14px 18px;font:600 16px/1.45 'Plus Jakarta Sans',system-ui,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.3)}";
  function stil() {
    if (document.getElementById("th-stil")) return;
    var s = document.createElement("style"); s.id = "th-stil"; s.textContent = CSS;
    (document.head || document.documentElement).appendChild(s);
  }
  function el(etiket, ozellik, cocuklar) {
    var e = document.createElement(etiket);
    if (ozellik) Object.keys(ozellik).forEach(function (k) {
      if (k === "metin") e.textContent = ozellik[k];
      else if (k === "sinif") e.className = ozellik[k];
      else if (k.slice(0, 2) === "on") e.addEventListener(k.slice(2), ozellik[k]);
      else e.setAttribute(k, ozellik[k]);
    });
    (cocuklar || []).forEach(function (c) { if (c) e.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return e;
  }
  // 2026-12-08: giriş yapanla yapmayan arasındaki fark (kullanıcı isteği). gizlilik.html'deki tabloyla aynı tutulur.
  var FARK = [["Bütün araçları kullanırsın",1,1],["Karnen analiz edilir, haftalık planın kurulur",1,1],["Kayıtların bu cihazda durur",1,1],["Kayıtların hesabında da saklanır",0,1],["Başka telefon ve bilgisayarda da açılır",0,1],["Telefon değişince ya da tarayıcı temizlenince kaybolmaz",0,1]];
  function farkTablosu() {
    var isaret = function (v) { return el("td", { sinif: v ? "var" : "yok", "aria-label": v ? "var" : "yok" }, [v ? "✓" : "–"]); };
    return el("table", { sinif: "th-fark" }, [
      el("thead", null, [el("tr", null, [el("th", { scope: "col" }, [""]), el("th", { scope: "col" }, ["Üyeliksiz"]), el("th", { scope: "col" }, ["Üye"])])]),
      el("tbody", null, FARK.map(function (r) { return el("tr", null, [el("th", { scope: "row" }, [r[0]]), isaret(r[1]), isaret(r[2])]); }))
    ]);
  }
  var perde = null, kapaninca = null;
  function pencere(icerik, kapatilabilir, kapaninca_) {
    stil(); kapat(true);
    kapaninca = kapaninca_ || null;
    var kutu = el("div", { id: "th-kutu", role: "dialog", "aria-modal": "true" });
    if (kapatilabilir) kutu.appendChild(el("button", { sinif: "th-kapat", type: "button", "aria-label": "Kapat", onclick: function () { kapat(); } }, ["×"]));
    icerik.forEach(function (c) { kutu.appendChild(c); });
    perde = el("div", { id: "th-perde" }, [kutu]);
    if (kapatilabilir) perde.addEventListener("click", function (e) { if (e.target === perde) kapat(); });
    document.body.appendChild(perde);
    var ilk = kutu.querySelector("input,button:not(.th-kapat)"); if (ilk) try { ilk.focus({ preventScroll: true }); } catch (e) {}
    return kutu;
  }
  function kapat(sessiz) {
    if (perde) { perde.remove(); perde = null; }
    var f = kapaninca; kapaninca = null;
    if (f && !sessiz) f();
  }
  var bildirimZ = null;
  function bildir(metin) {
    stil();
    var b = document.getElementById("th-bildirim");
    if (!b) { b = el("div", { id: "th-bildirim", role: "status" }); document.body.appendChild(b); }
    b.textContent = metin; clearTimeout(bildirimZ);
    bildirimZ = setTimeout(function () { b.remove(); }, 7000);
  }
  function sor(baslik, metin, evet, hayir) {
    return new Promise(function (coz) {
      pencere([
        el("h2", { metin: baslik }), el("p", { metin: metin }),
        el("button", { sinif: "th-d", type: "button", onclick: function () { kapat(true); coz(true); } }, [evet]),
        el("button", { sinif: "th-d ikinci", type: "button", onclick: function () { kapat(true); coz(false); } }, [hayir])
      ], false);
    });
  }
  function epostaSor() {
    return new Promise(function (coz) {
      var girdi = el("input", { type: "email", autocomplete: "email", placeholder: "ornek@gmail.com", "aria-label": "E-posta adresin" });
      pencere([
        el("h2", { metin: "Girişi tamamla" }),
        el("p", { metin: "Bağlantıyı istediğin e-posta adresini yaz." }),
        girdi,
        el("button", { sinif: "th-d", type: "button", onclick: function () { var v = girdi.value.trim(); if (v) { kapat(true); coz(v); } } }, ["Giriş yap"])
      ], true, function () { coz(null); });
    });
  }

  // ilk girişte onay ekranı (karar 2: 18 yaş altı için veli onayı satırı; 2026-12-08 KVKK: aydınlatma + açık rıza ayrı ayrı)
  function onayEkrani() {
    return new Promise(function (coz) {
      var okudum = el("input", { type: "checkbox" });
      var kabul = el("input", { type: "radio", name: "th-riza" }), ret = el("input", { type: "radio", name: "th-riza" });
      var buyuk = el("input", { type: "radio", name: "th-yas" }), kucuk = el("input", { type: "radio", name: "th-yas" });
      var retNot = el("div", { sinif: "th-uyari", style: "display:none" }, [
        el("p", { metin: "Açık rıza vermezsen hesap açılmaz ve hiçbir şey kaydedilmez. Site girişsiz, bütün araçlarıyla bugünkü gibi çalışır." })
      ]);
      var devam = el("button", { sinif: "th-d", type: "button", disabled: "disabled", onclick: function () {
        if (ret.checked) { kapat(true); coz(null); return; }
        kapat(true); coz({ veli: kucuk.checked });
      } }, ["Onayla ve devam et"]);
      var bak = function () {
        retNot.style.display = ret.checked ? "" : "none";
        if (ret.checked) { devam.disabled = false; devam.textContent = "Girişsiz devam et"; devam.className = "th-d ikinci"; return; }
        devam.textContent = "Onayla ve devam et"; devam.className = "th-d";
        devam.disabled = !(okudum.checked && kabul.checked && (buyuk.checked || kucuk.checked));
      };
      [okudum, kabul, ret, buyuk, kucuk].forEach(function (x) { x.addEventListener("change", bak); });
      var bag = function (adres, yazi) { return el("a", { href: adres, target: "_blank", rel: "noopener" }, [yazi]); };
      pencere([
        el("h2", { metin: "Hesabına kaydetmeden önce" }),
        el("ul", null, [
          el("li", { metin: "Karne sonuçların (deneme adı, tarih, netler, konu sonuçları), öğrencinin adı ve sınıfı, haftalık planın ve ayarların hesabında saklanır. Başka cihazdan girince de karşına gelir." }),
          el("li", { metin: "Karne PDF'in hesaba yüklenmez; yine yalnız cihazında okunur." }),
          el("li", { metin: "Kayıtlarını yalnız sen görebilirsin. İstediğin an \"Hesabımı sil\" ile hepsi silinir." }),
          el("li", { metin: "Kayıtlar Avrupa'daki Google sunucularında durur." })
        ]),
        el("p", { sinif: "th-baslik", metin: "1. Aydınlatma" }),
        el("label", { sinif: "th-s" }, [okudum, el("span", null, [bag("/kvkk.html", "KVKK Aydınlatma Metni"), "'ni okudum, anladım."])]),
        el("p", { sinif: "th-baslik", metin: "2. Açık rıza" }),
        el("label", { sinif: "th-s" }, [kabul, el("span", null, [bag("/kvkk.html#acik-riza", "Açık Rıza Metni"), "'ni okudum, kabul ediyorum."])]),
        el("label", { sinif: "th-s" }, [ret, el("span", { metin: "Kabul etmiyorum." })]),
        retNot,
        el("p", { sinif: "th-baslik", metin: "3. Yaş" }),
        el("label", { sinif: "th-s" }, [buyuk, el("span", { metin: "18 yaşından büyüğüm." })]),
        el("label", { sinif: "th-s" }, [kucuk, el("span", { metin: "18 yaşından küçüğüm; velim de bu metinleri okudu ve onayladı." })]),
        devam,
        el("button", { sinif: "th-d ikinci", type: "button", onclick: function () { kapat(true); coz(null); } }, ["Vazgeç (hiçbir şey kaydedilmez)"])
      ], false);
    });
  }

  function saat(ms) { var d = new Date(ms); return ("0" + d.getHours()).slice(-2) + ":" + ("0" + d.getMinutes()).slice(-2); }

  function girisPenceresi() {
    var ici = uygulamaIci();
    var girdi = el("input", { type: "email", autocomplete: "email", placeholder: "ornek@gmail.com", "aria-label": "E-posta adresin" });
    var gonder = el("button", { sinif: "th-d ikinci", type: "button" }, ["E-postama giriş bağlantısı gönder"]);
    var sonuc = el("p", { sinif: "th-not", "aria-live": "polite" });
    gonder.addEventListener("click", function () {
      gonder.disabled = true; sonuc.textContent = "Gönderiliyor…";
      epostaGiris(girdi.value).then(function () {
        sonuc.textContent = "Bağlantıyı gönderdik: " + girdi.value.trim() + ". E-postandaki bağlantıya dokun. Gelmezse istenmeyen kutusuna bak.";
      }, function (e) {
        gonder.disabled = false;
        sonuc.textContent = e && e.message === "eposta" ? "E-posta adresini kontrol et." : "Gönderilemedi. Biraz sonra yeniden dene.";
      });
    });
    var parca = [
      el("h2", { metin: "Üye ol / Giriş yap" }),
      el("p", { metin: "Ayrı bir üyelik formu yok: ilk kez girdiğinde hesabın kendiliğinden açılır. Üye olursan karne sonuçların ve haftalık planın her cihazda seninle gelir. Üye olmadan da her şey çalışır." }),
      farkTablosu()
    ];
    if (ici) {
      var kopya = el("button", { sinif: "th-d ikinci", type: "button" }, ["Sayfa adresini kopyala"]);
      kopya.addEventListener("click", function () {
        try { navigator.clipboard.writeText(location.href).then(function () { kopya.textContent = "Kopyalandı ✓"; }); } catch (e) {}
      });
      parca.push(el("div", { sinif: "th-uyari" }, [
        el("p", { metin: "Bu sayfa bir uygulamanın (WhatsApp, Instagram…) içinde açıldı. Google burada girişe izin vermiyor." }),
        el("p", { metin: "Sağ üstteki ⋮ ya da ··· düğmesine dokun, \"Tarayıcıda aç\"ı seç. Sonra yeniden \"Üye ol / Giriş yap\"a bas." }),
        kopya
      ]));
      parca.push(el("p", { sinif: "th-not", metin: "Ya da e-postana giriş bağlantısı gönderelim:" }));
    } else {
      parca.push(el("button", { sinif: "th-d google", type: "button", onclick: giris }, [
        el("span", { "aria-hidden": "true", style: "font-weight:900;font-size:20px;color:#4285F4" }, ["G"]), "Google ile giriş yap"]));
      parca.push(el("div", { sinif: "th-ya", metin: "ya da" }));
    }
    parca.push(girdi, gonder, sonuc);
    parca.push(el("p", { sinif: "th-not" }, [el("a", { href: "/gizlilik.html" }, ["Gizlilik metni"])]));
    pencere(parca, true);
  }

  // ---------- site sahibinin gelen kutusu (2026-12-16) ----------
  // Yetki yalnız Firestore'daki "yoneticiler/<uid>" kaydıyla (konsoldan elle). Yönetici yalnız üye belgelerinin tarihlerini görür
  // (olusturma, sonGiris; e-posta ve ad Firestore'da yok), karnelerden yalnız geliş saati / kodlu mu / sonucu var mı.
  // Karne özeti karne kutusundan Firebase giriş belgesiyle istenir; sunucu belgeyi Google'a sorup yalnız sahibe cevap verir.
  // Hiçbir yönetici bilgisi cihaza yazılmaz; yalnız "en son ne zaman baktım" saati (taifaKutuBakis) ve oturumluk önbellek.
  var KUTU_URL = "https://script.google.com/macros/s/AKfycbys3J5xkG57h91Wt9832kmC1aCUJUEDbdSktzlnxFsz2m-hcmeab2aSUO1XclbdYsHmJg/exec";
  var yonSoz = null;
  function yoneticiMi() {
    if (!yonSoz) yonSoz = (async function () {
      try {
        if (!(await girisHazir())) return false;
        var o = null; try { o = sessionStorage.getItem("taifaYon"); } catch (e) {}
        if (o === kul.uid + ":0") return false;
        var v = (await F.getDoc(F.doc(db, "yoneticiler", kul.uid))).exists();
        try { sessionStorage.setItem("taifaYon", kul.uid + ":" + (v ? 1 : 0)); } catch (e) {}
        return v;
      } catch (e) { return false; }
    })();
    return yonSoz.then(function (v) { if (!v) yonSoz = null; return v; });
  }
  async function kutuOzet(taze) {
    if (!(await yoneticiMi())) throw new Error("yetki");
    var ok = "taifaKutuOz";
    if (!taze) { try { var o = JSON.parse(sessionStorage.getItem(ok) || "null"); if (o && o.u === kul.uid && Date.now() - o.z < 180000) return o; } catch (e) {} }
    var uyeler = [], karne = null, karneHata = "", sahip = false, geriZ = [], basZ = 0;
    try { basZ = (await basvuruListe()).filter(function (x) { return x.durum === "bekliyor"; }).length; } catch (e) {}   // yalnız site sahibi okuyabilir
    try { geriZ = (await geriListe()).map(function (x) { return x.zaman; }); } catch (e) {}   // rozet için yalnız zamanlar
    (await F.getDocs(F.collection(db, "kullanicilar"))).forEach(function (d) {
      if (d.id === kul.uid) return; var x = d.data() || {};
      uyeler.push({ o: +x.olusturma || 0, s: +x.sonGiris || 0 });
    });
    try {
      var t = await kul.getIdToken();
      var c = await (await fetch(KUTU_URL, { method: "POST", body: JSON.stringify({ islem: "ozet", t: t }) })).json();
      if (c && c.ok && Array.isArray(c.liste)) { karne = c.liste; sahip = c.sahip === true; } /* sahip: analizi başlatma düğmesi yalnız site sahibinde */ else karneHata = (c && c.hata) || "cevap yok";
    } catch (e) { karneHata = "ulaşılamadı"; }
    var r = { u: kul.uid, z: Date.now(), uyeler: uyeler, karne: karne, karneHata: karneHata, sahip: sahip, geriZ: geriZ, basZ: basZ };
    try { sessionStorage.setItem(ok, JSON.stringify(r)); } catch (e) {}
    return r;
  }
  function kutuBakis() { var v = +lsOku("taifaKutuBakis"); return v > 0 ? v : Date.now() - 86400000; } // ilk kez: son 24 saat
  // rozetteki sayı: son bakıştan beri gelen üye + gelen karne + gelen geri bildirim + (sonucu henüz gitmemiş kodlu karne)
  function kutuSay(r, b) {
    b = b || kutuBakis();
    var n = r.uyeler.filter(function (x) { return x.o > b; }).length;
    (r.karne || []).forEach(function (k) { if (k.t > b || (k.k && !k.s)) n++; });
    (r.geriZ || []).forEach(function (z) { if (z > b) n++; });
    return n + (r.basZ || 0);
  }
  // PC'de (≥1100 geniş) üst bantta "Gelen kutum N"; telefon ve tablette hesap düğmesinin köşesinde sayı (bağlantı Hesabım penceresinde)
  var KUTU_CSS = "#umut-modul-nav #umut-kutu{display:none!important}" +
    "#umut-kutu .u-sayi,#umut-hesap .u-kutu-sayi{display:inline-flex;align-items:center;justify-content:center;min-width:24px;height:24px;padding:0 7px;border-radius:999px;background:#FF7A00;color:#1A0E00;font:800 14px/1 'Onest',system-ui,sans-serif;box-sizing:border-box}" +
    "#umut-hesap{position:relative}#umut-hesap .u-kutu-sayi{position:absolute;top:-7px;right:-7px;min-width:22px;height:22px;padding:0 6px;border:2px solid var(--yuzey,#fff)}" +
    "@media(min-width:1100px){#umut-hesap .u-kutu-sayi{display:none}#ust-bant #umut-kutu{gap:7px}#umut-kutu .u-sayi.sifir{background:var(--yuzey2,#E9EEF6);color:var(--yazi2,#43516B)}}";
  function kutuGoster(n) {
    var b = document.getElementById("umut-hesap"); if (!b) return;
    if (!document.getElementById("kutu-stil")) { var s = document.createElement("style"); s.id = "kutu-stil"; s.textContent = KUTU_CSS; (document.head || document.documentElement).appendChild(s); }
    var a = document.getElementById("umut-kutu");
    if (n == null) { if (a) a.remove(); var z = b.querySelector(".u-kutu-sayi"); if (z) z.remove(); return; }
    if (!a) {
      a = el("a", { id: "umut-kutu", href: "/kutum.html" }, [el("span", { metin: "Gelen kutum" }), el("span", { sinif: "u-sayi" })]);
      if (/\/kutum\.html$/.test(location.pathname)) a.setAttribute("aria-current", "page");
      var t = document.getElementById("tai-tema"); b.parentNode.insertBefore(a, t && t.parentNode === b.parentNode ? t : b);
    }
    var sy = a.querySelector(".u-sayi"); sy.textContent = String(n); sy.classList.toggle("sifir", !n);
    a.setAttribute("aria-label", "Gelen kutum: " + (n ? n + " yeni" : "yeni yok"));
    var r = b.querySelector(".u-kutu-sayi");
    if (n) { if (!r) { r = el("span", { sinif: "u-kutu-sayi", "aria-hidden": "true" }); b.appendChild(r); } r.textContent = n > 99 ? "99+" : String(n); }
    else if (r) r.remove();
  }
  var kutuSon = null, kutuSaat = null;
  function kutuYenile(taze) {
    if (!kul) { kutuGoster(null); return Promise.resolve(null); }
    return yoneticiMi().then(function (v) {
      if (!v) { kutuGoster(null); return null; }
      // sayfa açık durdukça 5 dakikada bir yeniden bakar (sekme arkadayken bakmaz)
      if (!kutuSaat) kutuSaat = setInterval(function () { if (document.visibilityState === "visible") kutuYenile(true); }, 300000);
      return kutuOzet(taze).then(function (r) { kutuSon = r; kutuGoster(kutuSay(r)); return r; });
    }).catch(function () { return null; });
  }
  var KUTU = {
    mi: yoneticiMi,
    ozet: kutuOzet,
    yenile: kutuYenile,
    bakis: kutuBakis,
    say: kutuSay,
    goster: kutuGoster,
    geri: async function () { if (!(await yoneticiMi())) throw new Error("yetki"); return geriListe(); },
    // öğretmen başvuruları: site sahibi değilse null (kural okutmaz)
    basvurular: async function () { if (!(await yoneticiMi())) throw new Error("yetki"); try { return await basvuruListe(); } catch (e) { if (e && e.code === "permission-denied") return null; throw e; } },
    basvuruOnay: async function (id) { var b = F.writeBatch(db); b.set(F.doc(db, "ogretmenler", id), { onay: Date.now() }); b.delete(basvuruRef(id)); await b.commit(); },
    basvuruRed: async function (x) { await F.setDoc(basvuruRef(x.id), { ad: x.ad, kurum: x.kurum, eposta: x.eposta, sinif: x.sinif, zaman: x.zaman, durum: "red" }); },
    geriSil: async function (id) { await F.deleteDoc(F.doc(db, "geribildirim", id)); },
    // 2026-12-18: canlı ziyaret sayıları (firestore.rules "ziyaret": yalnız yönetici okur). cb(liste) her değişimde; geri dönen işlev dinlemeyi bitirir.
    ziyaret: async function (cb) {
      if (!(await yoneticiMi())) throw new Error("yetki");
      try { localStorage.setItem("taifaSahip", "1"); } catch (e) {}   // bu cihazdaki kendi gezintilerim sayılmasın (menu.js)
      // tümü okunur (toplam birikir); belge sayısı gün x sayfa x kaynak kadar, yılda en çok on binler. Çok büyürse eski günler özet belgeye toplanmalı.
      return F.onSnapshot(F.collection(db, "ziyaret"), function (s) {
        var L = []; s.forEach(function (d) { L.push(d.data()); });
        cb(L, s.docChanges().map(function (c) { return { tur: c.type, v: c.doc.data(), eski: c.oldIndex }; }));
      }, function () { cb(null, []); });
    },
    // gelen kutusu açılınca: bakış saati şimdi olur, rozet yalnız bekleyen karneyi sayar
    bakildi: function () { lsYaz("taifaKutuBakis", String(Date.now())); if (kutuSon) kutuGoster(kutuSay(kutuSon)); }
  };

  // ---------- geri bildirim (2026-12-23, kullanıcı: "üye olanlara bu hakkı verelim") ----------
  // Yalnız üye yazar (firestore.rules "geribildirim"): belge adı uid_gün_no, günde en çok 5. Yönetici okur ve siler (kutum.html); üye yalnız kendininkini siler (hesap silinince).
  // Gelen: metin, tür, sayfa adı, cihaz türü, hesap kimliği; e-posta yalnız üye işaretlerse. Açan düğme: data-geri-bildirim taşıyan her öğe.
  var GERI_GUN = 5, geriTaslak = { tur: "genel", metin: "" }, geriBekle = false;
  // tür: [düğme, yönlendiren soru, kutuya gelen cümle başı]; türler firestore.rules geriTur ve kutum.html TUR ile aynı ("genel" = konu seçmeden yazan)
  var GERI_KONU = {
    takildim: ["Takıldım", "Ne yapmak istiyordun? Neyi bulamadın ya da nereye basınca olmadı?", "Şunu yapmak istedim, yapamadım: "],
    anlamadim: ["Anlamadım", "Hangi yazıyı ya da sayıyı anlamadın?", "Şunu anlamadım: "],
    yanlis: ["Sonuç yanlış", "Ekranda ne yazıyordu? Doğrusu ne olmalıydı?", "Bence yanlış çıkan: "],
    oneri: ["Önerim var", "Ne olsaydı işin kolaylaşırdı? Ne olsa yine girerdin?", "Şu olsa iyi olur: "]
  };
  async function geriListe() {
    var r = []; (await F.getDocs(F.collection(db, "geribildirim"))).forEach(function (d) { r.push(Object.assign({ id: d.id }, d.data())); });
    return r.sort(function (a, b) { return b.zaman - a.zaman; });
  }
  async function geriSilBenim(uid) {
    var s = await F.getDocs(F.query(F.collection(db, "geribildirim"), F.where("uid", "==", uid)));
    for (var i = 0; i < s.docs.length; i++) await F.deleteDoc(s.docs[i].ref);
  }
  function geriSayfa() { return (location.pathname.replace(/\.html$/, "").replace(/^\/|\/$/g, "").replace(/\/index$/, "") || "index").toLowerCase().replace(/[^a-z0-9-]/g, "-").slice(0, 40); }
  function geriCihaz() { var g = Math.min(screen.width, screen.height); return !(window.matchMedia && matchMedia("(pointer:coarse)").matches) ? "bilgisayar" : g >= 700 ? "tablet" : "telefon"; }
  async function geriGonder(tur, metin, eposta) {
    if (!kul || !onayli) throw new Error("giris");
    var simdi = Date.now(), gun = Math.floor(simdi / 86400000), son = null;
    var veri = { uid: kul.uid, gun: gun, no: 1, tur: tur, metin: metin, sayfa: geriSayfa(), cihaz: geriCihaz(), eposta: eposta ? (kul.email || "") : "", zaman: simdi };
    for (var no = 1; no <= GERI_GUN; no++) {
      veri.no = no;
      try {
        await Promise.race([F.setDoc(F.doc(db, "geribildirim", kul.uid + "_" + gun + "_" + no), veri), new Promise(function (_, r) { setTimeout(function () { r(new Error("yavas")); }, 15000); })]);
        return;
      } catch (e) { son = e; if (!e || e.code !== "permission-denied") throw e; }   // o sıra dolu: sonrakini dene
    }
    var dolu = (await F.getDocs(F.query(F.collection(db, "geribildirim"), F.where("uid", "==", kul.uid)))).docs.filter(function (d) { return d.data().gun === gun; }).length;
    throw dolu >= GERI_GUN ? new Error("dolu") : son;
  }
  function geriBildirim() {
    if (!kul || !onayli) {
      if (hazirlaniyor) { geriBekle = true; bildir("Hesabın açılıyor, bir saniye…"); return; }
      pencere([el("h2", { metin: "Geri bildirim yaz" }),
        el("p", { metin: "Takıldığın yeri, anlamadığın bir şeyi ya da önerini bize yazabilirsin. Yazmak için üye olman yeterli; üyelik ücretsiz." }),
        el("button", { sinif: "th-d", type: "button", onclick: function () { geriBekle = true; ac(); } }, ["Üye ol / Giriş yap"]),
        el("p", { sinif: "th-not", style: "margin-top:14px" }, ["Üye olmadan e-postayla da yazabilirsin: ", el("a", { href: "mailto:taifamember@gmail.com" }, ["taifamember@gmail.com"])])], true);
      return;
    }
    geriBekle = false;
    // 2026-12-23 (kullanıcı: "zihin açıcı cümleler kuralım ki yazabilsin"; veli, iki öğrenci ve dil hakemi): konu düğmesi soruyu açar, cümlenin başını kutuya yazar
    var alan = el("textarea", { id: "th-geri", maxlength: "2000", "aria-describedby": "th-soru" }); alan.value = geriTaslak.metin;
    var soru = el("p", { id: "th-soru", sinif: "th-soru", "aria-live": "polite" }), dugmeler = {};
    var bas = function () { var k = GERI_KONU[geriTaslak.tur]; return k ? k[2] : ""; };
    var dolu = function () { var m = alan.value.trim(), b = bas().trim(); return (m.indexOf(b) === 0 ? m.slice(b.length) : m).trim().length >= 5; };
    var bak = function () { geriTaslak.metin = alan.value; gonder.disabled = !dolu(); };
    var konuYaz = function () {
      var k = GERI_KONU[geriTaslak.tur];
      soru.textContent = k ? k[1] : "Yukarıdan birini seç ya da doğrudan yaz. Bir cümle yeter.";
      Object.keys(dugmeler).forEach(function (t) { dugmeler[t].setAttribute("aria-pressed", String(t === geriTaslak.tur)); });
    };
    Object.keys(GERI_KONU).forEach(function (t) {
      dugmeler[t] = el("button", { type: "button", onclick: function () {
        var b = bas(), m = alan.value;
        if (!m.trim() || m.trim() === b.trim()) alan.value = GERI_KONU[t][2];                       // boşsa hazır baş
        else if (b && m.indexOf(b) === 0) alan.value = GERI_KONU[t][2] + m.slice(b.length);        // yazdığı kalır, yalnız baş değişir
        geriTaslak.tur = t; konuYaz(); bak(); alan.focus(); alan.setSelectionRange(alan.value.length, alan.value.length);
      } }, [GERI_KONU[t][0]]);
    });
    alan.addEventListener("input", bak);
    var posta = el("input", { type: "checkbox" }), sonuc = el("p", { sinif: "th-not", role: "status", style: "margin:10px 0 0" });
    var gonder = el("button", { sinif: "th-d", type: "button" }, ["Gönder"]);
    gonder.addEventListener("click", function () {
      gonder.disabled = alan.disabled = true; sonuc.textContent = "Gönderiliyor…";
      geriGonder(geriTaslak.tur, alan.value.trim(), posta.checked).then(function () {
        geriTaslak = { tur: "genel", metin: "" };
        pencere([el("h2", { metin: "Mesajın bize ulaştı" }), el("p", { metin: "Teşekkür ederiz." + (posta.checked ? " Cevap yazarsak e-postana gelecek." : "") }),
          el("button", { sinif: "th-d", type: "button", onclick: function () { kapat(); } }, ["Kapat"])], true);
      }, function (e) {
        gonder.disabled = alan.disabled = false;
        sonuc.textContent = e && e.message === "dolu" ? "Bugün " + GERI_GUN + " mesaj yazdın. Yazdığın burada duruyor; yarın gönderebilirsin." : "Gönderilemedi. Yazdığın burada duruyor; internetini kontrol edip yeniden dene.";
      });
    });
    konuYaz(); bak();
    pencere([el("h2", { metin: "Geri bildirim yaz" }),
      el("div", { sinif: "th-konu", role: "group", "aria-label": "Mesajının konusu" }, Object.keys(dugmeler).map(function (t) { return dugmeler[t]; })), soru, alan,
      kul.email ? el("label", { sinif: "th-s", style: "margin-top:12px" }, [posta, el("span", { metin: "Cevap istiyorum, e-posta adresim de gitsin." })]) : null,
      gonder, sonuc,
      el("p", { sinif: "th-not", style: "margin:12px 0 0", metin: "Hangi sayfada olduğun ve cihazının türü de gider. Karnen gitmez." })].filter(Boolean), true);
  }
  document.addEventListener("click", function (e) { var b = e.target.closest && e.target.closest("[data-geri-bildirim]"); if (b) { e.preventDefault(); geriBildirim(); } });
  dinleyiciler.push(function () { if (geriBekle && kul && onayli && !hazirlaniyor) geriBildirim(); });   // giriş yapınca kaldığı yerden

  function hesabimPenceresi() {
    var d = durum();
    var bilgi = d.hazirlaniyor ? "Kayıtların eşitleniyor…" :
      (d.denemeSayisi ? d.denemeSayisi + " deneme hesabında kayıtlı." : "Hesabında henüz deneme yok.") +
      (d.sonEsitleme ? " Son eşitleme: " + saat(d.sonEsitleme) + "." : "");
    var silAlani = el("div");
    var silBas = el("button", { sinif: "th-d sil", type: "button" }, ["Hesabımı sil"]);
    silBas.addEventListener("click", function () {
      var cihaz = el("input", { type: "checkbox" });
      var sonuc = el("p", { sinif: "th-not", "aria-live": "polite" });
      var evet = el("button", { sinif: "th-d sil dolu", type: "button" }, ["Evet, hesabımı kalıcı olarak sil"]);
      evet.addEventListener("click", function () {
        evet.disabled = true; sonuc.textContent = "Siliniyor…";
        hesabiSil(cihaz.checked).catch(function (e) {
          evet.disabled = false;
          sonuc.textContent = e && e.message === "yeniden-giris"
            ? "Güvenlik için önce çıkış yapıp yeniden gir, sonra hemen silebilirsin."
            : "Silinemedi. Biraz sonra yeniden dene.";
        });
      });
      silAlani.replaceChildren(
        el("div", { sinif: "th-uyari" }, [
          el("p", { metin: "Hesabın ve hesabındaki bütün kayıtlar kalıcı olarak silinir. Geri alınamaz." }),
          el("label", { sinif: "th-s" }, [cihaz, el("span", { metin: "Bu cihazdaki kayıtlar da silinsin." })]),
          evet, sonuc
        ]));
    });
    silAlani.appendChild(silBas);
    var sinifYeri = el("div");
    ogretmenMi().then(function (v) {
      if (v && sinifYeri.parentNode) sinifYeri.appendChild(el("a", { sinif: "th-d", href: "/sinifim.html", style: "text-decoration:none;color:#fff" }, ["Sınıf ekranım"]));
    });
    yoneticiMi().then(function (v) {
      if (!v || !sinifYeri.parentNode) return;
      var n = kutuSon ? kutuSay(kutuSon) : 0;
      sinifYeri.appendChild(el("a", { sinif: "th-d", href: "/kutum.html", style: "text-decoration:none;color:#fff" }, ["Gelen kutum" + (n ? " (" + n + " yeni)" : "")]));
    });
    pencere([
      el("h2", { metin: "Hesabım" }),
      el("p", null, [el("b", { metin: d.ad || d.eposta }), d.ad && d.eposta ? el("span", { sinif: "th-not", metin: " · " + d.eposta }) : null]),
      el("p", { metin: bilgi }),
      sinifYeri,
      onayli ? el("button", { sinif: "th-d ikinci", type: "button", onclick: kimAc }, ["Öğrenci ve sınıf bilgileri"]) : null,
      el("button", { sinif: "th-d ikinci", type: "button", onclick: geriBildirim }, ["Geri bildirim yaz"]),
      el("button", { sinif: "th-d ikinci", type: "button", onclick: function () { this.disabled = true; this.textContent = "Çıkış yapılıyor…"; cikis(); } }, ["Çıkış yap"]),
      el("p", { sinif: "th-not", metin: "Çıkınca bu cihazdaki kayıtların silinir; hesabında durur." }),
      silAlani,
      el("p", { sinif: "th-not", style: "margin-top:14px" }, [el("a", { href: "/gizlilik.html" }, ["Gizlilik metni"])])
    ].filter(Boolean), true);
  }

  function ac() {
    if (kul) hesabimPenceresi(); else girisPenceresi();
    // Google penceresi beklemeden açılabilsin diye Firebase'i arkada hazırla (yalnız kullanıcı istediğinde)
    if (!kul && !uygulamaIci()) yukle().catch(function () {});
  }

  // menüdeki düğme (menu.js #umut-hesap koyar)
  function dugmeGuncelle() {
    var b = document.getElementById("umut-hesap");
    if (!b) return;
    var d = durum();
    var yazi = b.querySelector(".u-yazi"), harf = b.querySelector(".u-harf"), simge = b.querySelector(".u-simge");
    if (d.giris) {
      if (!harf) { harf = el("span", { sinif: "u-harf", "aria-hidden": "true" }); b.insertBefore(harf, b.firstChild); }
      harf.textContent = d.harf || "?"; if (simge) simge.style.display = "none";
      if (yazi) yazi.textContent = "Hesabım";
      b.classList.add("girildi"); b.setAttribute("aria-label", "Hesabım"); b.title = "Hesabım";
    } else {
      if (harf) harf.remove(); if (simge) simge.style.display = "";
      if (yazi) yazi.textContent = hazirlaniyor ? "Bekle…" : "Üye ol / Giriş yap";
      b.classList.remove("girildi"); b.setAttribute("aria-label", "Üye ol / Giriş yap"); b.removeAttribute("title");
    }
  }

  /* 2026-12-18: ziyaret sayacı (menu.js her sayfaya hesap.js'i ekler). Kimliksiz: yalnız "gün + sayfa + nereden geldi (beş sınıf)" belgesi 1 artar
     (firestore.rules "ziyaret"). Ad, IP, çerez, cihaz bilgisi yok. Sayılmaz: yerel deneme, otomatik tarayıcı, "izleme" kapalıysa,
     site sahibinin kendi cihazı (taifaSahip), aynı oturumda aynı sayfanın ikinci açılışı. Okuyan yalnız site sahibi (kutum.html). */
  (function () {
    try {
      if (/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname) || navigator.webdriver || navigator.doNotTrack === "1") return;
      if (localStorage.getItem("taifaSahip") === "1") return;
      var yol = location.pathname.replace(/\/index\.html$/, "/").replace(/\.html$/, "").replace(/^\/|\/$/g, "");
      // 2026-12-22 (kullanıcı: "ne varsa sayacak"): liste yok, hesap.js'i yükleyen her sayfa sayılır (yeni sayfalar da). Biçim firestore.rules ziyaretSayfa ile aynı.
      if (yol !== "" && !/^[a-z0-9-]{1,40}$/.test(yol)) return;
      var sayfa = yol === "" ? "index" : yol;
      var anahtar = "taifaZ:" + sayfa;
      if (sessionStorage.getItem(anahtar)) return;
      sessionStorage.setItem(anahtar, "1");
      var kaynak = "dogrudan", ref = document.referrer;
      if (ref) {
        var h = ""; try { h = new URL(ref).hostname.toLowerCase(); } catch (e) {}
        kaynak = h === location.hostname ? "site" : /(^|\.)google\./.test(h) ? "google" : /(^|\.)instagram\.com$/.test(h) ? "instagram" : h ? "diger" : "dogrudan";
      }
      var gun = new Date().toLocaleDateString("sv-SE", { timeZone: "Europe/Istanbul" });
      var kok = "projects/" + AYAR.projectId + "/databases/(default)/documents";
      var s = function (v) { return { stringValue: v }; };
      fetch("https://firestore.googleapis.com/v1/" + kok + ":commit?key=" + AYAR.apiKey, {
        method: "POST", keepalive: true, headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ writes: [{ update: { name: kok + "/ziyaret/" + gun + "_" + sayfa + "_" + kaynak, fields: { gun: s(gun), sayfa: s(sayfa), kaynak: s(kaynak) } },
          updateMask: { fieldPaths: ["gun", "sayfa", "kaynak"] }, updateTransforms: [{ fieldPath: "n", increment: { integerValue: "1" } }] }] })
      }).catch(function () {});
    } catch (e) {}
  })();

  window.Hesap = {
    oku: function (k) { return lsOku(k); },
    yaz: function (k, v) { var ok = lsYaz(k, v); birazSonraEsitle(); return ok; },
    sil: function (k) { lsSil(k); birazSonraEsitle(); },
    durum: durum,
    ozet: ozet,
    ogretmen: OGRETMEN,
    kutu: KUTU,
    ac: ac,
    geriBildirim: geriBildirim,
    kim: kimAc,
    kimYukle: kimYukle,
    giris: giris,
    epostaGiris: epostaGiris,
    cikis: cikis,
    hesabiSil: hesabiSil,
    esitle: esitle,
    dinle: function (f) { dinleyiciler.push(f); return function () { dinleyiciler = dinleyiciler.filter(function (x) { return x !== f; }); }; }
  };

  // ---------- açılış ----------
  function basla() {
    dugmeGuncelle();
    var s = location.search;
    if (/[?&]oobCode=/.test(s) && /[?&]mode=signIn/.test(s)) epostaBaglantisiylaGel().catch(function (e) { console.warn(e); });
    else if (lsOku("taifaGiris") === "1") yukle().catch(function () {});
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", basla); else basla();
})();
