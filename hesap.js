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
        if (!v) SAY.olay("uye-ol");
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
      if (lsOku("taifaUid")) ["taifaKim", "taifaKimUyg", "taifaKimSonra", "taifaSinifTaslak", "karneOgrenciler", "karneTakmaAd", "karneMezun", "karnePano", "karneIslenen", "karneIslDeneme", "taifaSinifIslenen", "taifaSinif", "taifaBolumNet", "taifaKule", "taifaKuleLgs", "taifaLiseListe", "taifaOgretmenKart", "taifaYer", "taifaYerSor"].forEach(lsSil);   // önceki hesabın öğrenci adları yeni hesaba geçmesin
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
    IZINLI.concat([DENEME, "taifaIz", "taifaZaman", "taifaUid", "taifaKimUyg", "taifaKimSonra", "taifaSinifTaslak", "karneOgrenciler", "karneTakmaAd", "karneMezun", "karnePano", "karneIslenen", "karneIslDeneme", "taifaSinifIslenen", "taifaSinif", "taifaBolumNet", "taifaKule", "taifaKuleLgs", "taifaLiseListe", "taifaOgretmenKart", "taifaYer", "taifaYerSor"]).forEach(lsSil);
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
  // 2026-12-24: bütün pencereler giriş sorularıyla (kimsin.js) aynı görünümde: aynı yazı, renk ve düzen; koyu mod; telefonda tam ekran (kısa olanlar ortada)
  var YZ = "'Onest',system-ui,-apple-system,'Segoe UI',sans-serif";
  var CSS =
    "#th-perde{--kz:#F2F5FA;--ky:#fff;--ki:#0B1F44;--ki2:#43516B;--kc:#CBD5E4;--kv:#FFF0E2;--kk:#B42318;position:fixed;inset:0;z-index:10000;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(11,31,68,.6);font:500 17px/1.45 " + YZ + "}" +
    "html[data-tema=koyu] #th-perde{--kz:#0F2140;--ky:#172C50;--ki:#F1F4FA;--ki2:#B9C4D8;--kc:#3A5486;--kv:#28487C;--kk:#FFB4AB}" +
    "#th-perde *{box-sizing:border-box}#th-perde [hidden]{display:none!important}" +
    "#th-kutu{display:flex;flex-direction:column;width:100%;max-width:480px;max-height:100%;overflow:auto;overscroll-behavior:contain;padding:0 22px 22px;background:var(--kz);color:var(--ki);border:1px solid var(--kc);border-radius:24px;text-align:left;outline:none;color-scheme:light}html[data-tema=koyu] #th-kutu{color-scheme:dark}#th-kutu>*{flex:none}" +
    "#th-kutu .th-ust{position:sticky;top:0;z-index:1;display:flex;align-items:center;justify-content:space-between;gap:12px;margin:0 -22px 4px;padding:16px 22px 8px;background:var(--kz)}#th-kutu .th-ust:not(:has(h2)){justify-content:flex-end;margin-bottom:0;padding-bottom:4px}" +
    "#th-kutu .th-kapat{flex:none;display:grid;place-items:center;width:44px;height:44px;padding:0;border:1px solid var(--kc);border-radius:12px;background:var(--ky);color:var(--ki);font:500 24px/1 " + YZ + ";cursor:pointer}" +
    "#th-kutu h2{margin:0;font:700 27px/1.18 'Bricolage Grotesque','Onest',system-ui,sans-serif;letter-spacing:-.02em;color:var(--ki);text-wrap:balance;overflow-wrap:anywhere}#th-kutu .th-tai{display:flex;align-items:center;gap:16px;margin:0 0 12px}#th-kutu .th-tai img{flex:none;width:80px;height:auto}" +
    "#th-kutu p{margin:0 0 14px;color:var(--ki2)}#th-kutu b{color:var(--ki)}#th-kutu ul{margin:0 0 14px;padding-left:20px;color:var(--ki)}#th-kutu li{margin:0 0 7px}" +
    "#th-kutu a{color:var(--ki);font-weight:600;text-underline-offset:4px}#th-kutu .th-bag{display:inline-flex;align-items:center;min-height:44px;padding:0;border:0;background:none;color:var(--ki);font:600 16px/1.3 " + YZ + ";text-decoration:underline;text-underline-offset:4px;cursor:pointer}#th-kutu .th-bag.sil{align-self:center;color:var(--kk)}" +
    "#th-kutu .th-kart{margin:0 0 14px;padding:14px 16px;border:1px solid var(--kc);border-radius:16px;background:var(--ky)}#th-kutu .th-kart>:last-child{margin-bottom:0}" +
    "#th-kutu .th-l{margin:0 0 14px;padding:0 16px;border:1px solid var(--kc);border-radius:16px;background:var(--ky);overflow:hidden}#th-kutu .th-r{display:flex;align-items:center;justify-content:space-between;gap:12px;width:calc(100% + 32px);min-height:60px;margin:0 -16px;padding:9px 20px 9px 16px;border:0;border-radius:0;border-top:1px solid var(--kc);background:none;color:var(--ki2);font:500 16px/1.35 " + YZ + ";text-align:left;text-decoration:none;cursor:pointer}#th-kutu .th-r:first-child{border-top:0}#th-kutu .th-r b{display:block;font-size:17px;font-weight:600}#th-kutu .th-r span{min-width:0;overflow-wrap:anywhere}" +
    "#th-kutu .th-r::after{content:'';flex:none;width:9px;height:9px;border:solid var(--ki2);border-width:2.4px 2.4px 0 0;transform:rotate(45deg)}#th-kutu .th-r:hover b{text-decoration:underline;text-underline-offset:4px}" +
    "#th-kutu .th-d{display:flex;align-items:center;justify-content:center;width:100%;min-height:52px;margin:0 0 10px;padding:10px 16px;border:1px solid #FF7A00;border-radius:14px;background:#FF7A00;color:#0B1F44;font:700 17px/1.3 " + YZ + ";text-align:center;text-decoration:none;cursor:pointer}" +
    "#th-kutu .th-d:disabled{opacity:.5;cursor:default}#th-kutu .th-d.ikinci{background:none;border-color:var(--kc);color:var(--ki)}#th-kutu .th-kart .th-d.ikinci{background:var(--kz)}#th-kutu .th-d.sil{background:#B42318;border-color:#B42318;color:#fff}" +
    "#th-kutu .th-et{display:block;margin:0 0 6px;font-weight:600;color:var(--ki)}" +
    "#th-kutu input[type=email],#th-kutu textarea{display:block;width:100%;min-height:50px;margin:0 0 10px;padding:10px 14px;border:1px solid var(--kc);border-radius:12px;background:var(--ky);color:var(--ki);font:500 17px/1.4 " + YZ + "}#th-kutu .th-kart input[type=email]{background:var(--kz)}#th-kutu textarea{min-height:150px;resize:vertical}#th-kutu ::placeholder{color:var(--ki2);opacity:1}" +
    "#th-kutu label.th-s{display:flex;gap:10px;align-items:flex-start;margin:0 0 10px;color:var(--ki);cursor:pointer}#th-kutu label.th-s input{width:22px;height:22px;flex:none;margin:1px 0 0;accent-color:#FF7A00}" +
    "#th-kutu .th-not{font-size:16px}#th-kutu .th-not:empty{display:none}#th-kutu .th-alt{margin-top:auto;padding-top:6px}#th-kutu .th-alt>:last-child{margin-bottom:0}" +
    "#th-kutu .th-konu{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:0 0 12px}#th-kutu .th-konu button{min-height:48px;padding:8px 10px;border:1px solid var(--kc);border-radius:12px;background:var(--ky);color:var(--ki);font:600 17px/1.25 " + YZ + ";cursor:pointer}#th-kutu .th-konu button[aria-pressed=true]{border-color:#FF7A00;box-shadow:inset 0 0 0 1px #FF7A00;background:var(--kv)}#th-kutu .th-soru{margin:0 0 8px;font-weight:600;color:var(--ki)}" +
    "#th-kutu .th-baslik{margin:0 0 8px;font-weight:700;color:var(--ki)}#th-kutu .th-uyari{margin:0 0 14px;padding:14px 16px;border:1px solid #FF7A00;border-radius:16px;background:var(--kv)}#th-kutu .th-uyari p{color:var(--ki)}#th-kutu .th-uyari>:last-child{margin-bottom:0}" +
    "#th-kutu button:focus-visible,#th-kutu a:focus-visible,#th-kutu input:focus-visible,#th-kutu textarea:focus-visible{outline:3px solid #FF7A00;outline-offset:2px}#th-kutu .th-r:focus-visible{outline-offset:-3px}" +
    "@media(max-width:560px){#th-perde:not(.kisa){padding:0;align-items:stretch}#th-perde:not(.kisa) #th-kutu{max-width:none;border:0;border-radius:0}#th-kutu{padding:0 18px 18px}#th-kutu .th-ust{margin:0 -18px 4px;padding:12px 18px 8px}}" +
    "#th-bildirim{position:fixed;left:50%;bottom:20px;transform:translateX(-50%);z-index:10001;width:max-content;max-width:min(92vw,520px);padding:14px 18px;border:1px solid #3A5486;border-radius:14px;background:#0B1F44;color:#fff;font:600 16px/1.45 " + YZ + "}";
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
  var perde = null, kapaninca = null, onceki = null, kapanir = false;
  // sec.alt: pencerenin dibinde duranlar; sec.kisa: telefonda tam ekran olmaz; sec.odak: ilk odaklanan kutu
  function pencere(icerik, kapatilabilir, kapaninca_, sec) {
    stil(); var o = onceki || document.activeElement; kapat(true); onceki = o; sec = sec || {};
    kapaninca = kapaninca_ || null; kapanir = !!kapatilabilir;
    var ilk = icerik[0], bas = ilk && ilk.tagName === "H2" ? ilk : null, kutu = el("div", { id: "th-kutu", role: "dialog", "aria-modal": "true", tabindex: "-1" });
    kutu.appendChild(el("div", { sinif: "th-ust" }, [bas, kapanir ? el("button", { sinif: "th-kapat", type: "button", "aria-label": "Kapat", onclick: function () { kapat(); } }, ["×"]) : null]));
    icerik.forEach(function (c) { if (c && c !== bas) kutu.appendChild(c); });
    if (sec.alt) kutu.appendChild(el("div", { sinif: "th-alt" }, sec.alt));
    var h = kutu.querySelector("h2"); if (h) { h.id = "th-bas"; kutu.setAttribute("aria-labelledby", "th-bas"); }
    perde = el("div", { id: "th-perde", sinif: sec.kisa ? "kisa" : "" }, [kutu]);
    if (kapanir) perde.addEventListener("click", function (e) { if (e.target === perde) kapat(); });
    document.body.appendChild(perde); document.documentElement.style.overflow = "hidden"; document.addEventListener("keydown", tus);
    try { (sec.odak || kutu).focus({ preventScroll: true }); } catch (e) {}
    return kutu;
  }
  function kapat(sessiz) {
    if (perde) {
      perde.remove(); perde = null; document.documentElement.style.overflow = ""; document.removeEventListener("keydown", tus);
      var o = onceki; onceki = null; if (o && o.focus && o.isConnected) try { o.focus({ preventScroll: true }); } catch (e) {}
    }
    var f = kapaninca; kapaninca = null;
    if (f && !sessiz) f();
  }
  function tus(e) {
    if (!perde) return;
    if (e.key === "Escape" && kapanir) { e.preventDefault(); kapat(); return; }
    if (e.key !== "Tab") return;
    var l = [].filter.call(perde.querySelectorAll("button,a[href],input,textarea"), function (x) { return !x.disabled && x.getClientRects().length; }); if (!l.length) return;
    var i = l.indexOf(document.activeElement);
    if (e.shiftKey && i <= 0) { e.preventDefault(); l[l.length - 1].focus(); } else if (!e.shiftKey && i === l.length - 1) { e.preventDefault(); l[0].focus(); }
  }
  function taili(yazi) { return el("div", { sinif: "th-tai" }, [el("img", { src: "/gorsel/tai-merhaba.png", alt: "", width: "80", height: "79" }), el("h2", { metin: yazi })]); }
  // listedeki satır: başlık, altında kısa bilgi; ne = adres ya da işlev
  function satir(baslik, alt, ne) {
    var o = { sinif: "th-r" }; if (typeof ne === "string") o.href = ne; else { o.type = "button"; o.onclick = ne; }
    return el(typeof ne === "string" ? "a" : "button", o, [el("span", null, [el("b", { metin: baslik }), alt || null])]);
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
      ], false, null, { kisa: true });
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
      ], true, function () { coz(null); }, { kisa: true, odak: girdi });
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
        el("div", { sinif: "th-kart" }, [
        el("p", { sinif: "th-baslik", metin: "1. Aydınlatma" }),
        el("label", { sinif: "th-s" }, [okudum, el("span", null, [bag("/kvkk.html", "KVKK Aydınlatma Metni"), "'ni okudum, anladım."])])
        ]),
        el("div", { sinif: "th-kart" }, [
        el("p", { sinif: "th-baslik", metin: "2. Açık rıza" }),
        el("label", { sinif: "th-s" }, [kabul, el("span", null, [bag("/kvkk.html#acik-riza", "Açık Rıza Metni"), "'ni okudum, kabul ediyorum."])]),
        el("label", { sinif: "th-s" }, [ret, el("span", { metin: "Kabul etmiyorum." })]),
        retNot
        ]),
        el("div", { sinif: "th-kart" }, [
        el("p", { sinif: "th-baslik", metin: "3. Yaş" }),
        el("label", { sinif: "th-s" }, [buyuk, el("span", { metin: "18 yaşından büyüğüm." })]),
        el("label", { sinif: "th-s" }, [kucuk, el("span", { metin: "18 yaşından küçüğüm; velim de bu metinleri okudu ve onayladı." })])
        ]),
        devam,
        el("button", { sinif: "th-d ikinci", type: "button", onclick: function () { kapat(true); coz(null); } }, ["Vazgeç (hiçbir şey kaydedilmez)"])
      ], false);
    });
  }

  function saat(ms) { var d = new Date(ms); return ("0" + d.getHours()).slice(-2) + ":" + ("0" + d.getMinutes()).slice(-2); }

  function girisPenceresi() {
    var ici = uygulamaIci();
    var girdi = el("input", { id: "th-eposta", type: "email", autocomplete: "email", placeholder: "E-posta adresin" });
    var gonder = el("button", { sinif: "th-d" + (ici ? "" : " ikinci"), type: "button" }, ["Bana giriş bağlantısı gönder"]);
    var sonuc = el("p", { sinif: "th-not", "aria-live": "polite", metin: "E-postana gelen bağlantıya dokununca girmiş olursun." });
    gonder.addEventListener("click", function () {
      gonder.disabled = true; sonuc.textContent = "Gönderiliyor…";
      epostaGiris(girdi.value).then(function () {
        sonuc.textContent = "Bağlantıyı gönderdik: " + girdi.value.trim() + ". E-postandaki bağlantıya dokun. Gelmezse istenmeyen kutusuna bak.";
      }, function (e) {
        gonder.disabled = false;
        sonuc.textContent = e && e.message === "eposta" ? "E-posta adresini kontrol et." : "Gönderilemedi. Biraz sonra yeniden dene.";
      });
    });
    girdi.addEventListener("keydown", function (e) { if (e.key === "Enter" && !gonder.disabled) { e.preventDefault(); gonder.click(); } });
    var parca = [taili("Üye ol / Giriş yap"), el("p", { metin: "Üye olursan karne sonuçların ve planın hesabında saklanır. Telefonun değişse de kaybolmaz." })];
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
    } else {
      parca.push(el("button", { sinif: "th-d", type: "button", onclick: giris }, ["Google ile devam et"]));
      parca.push(el("p", { sinif: "th-not", metin: "İlk girişinde hesabın kendiliğinden açılır." }));
    }
    parca.push(el("div", { sinif: "th-kart" }, [el("label", { sinif: "th-et", "for": "th-eposta" }, [ici ? "Ya da " : "Google kullanmak istemiyorsan ", el("span", { style: "white-space:nowrap", metin: "e-postanı" }), " yaz"]), girdi, gonder, sonuc]));
    pencere(parca, true, null, { alt: [el("p", { sinif: "th-not", style: "margin:0", metin: "Üye olmadan da bütün araçları kullanabilirsin." }), el("a", { sinif: "th-bag", href: "/gizlilik.html" }, ["Gizlilik metni"])] });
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
    // karne kutusu ilk seferde cevap vermezse iki kez daha sorulur (telefonda bağlantı o an kopuk olabiliyor; kullanıcı, 2026-12-27)
    for (var dn = 0; dn < 3 && !karne; dn++) {
      if (dn) await new Promise(function (y) { setTimeout(y, dn * 1500); });
      try {
        var ks = new AbortController(), sa = setTimeout(function () { ks.abort(); }, 15000), c;
        try { c = await (await fetch(KUTU_URL, { method: "POST", body: JSON.stringify({ islem: "ozet", t: await kul.getIdToken() }), signal: ks.signal })).json(); } finally { clearTimeout(sa); }
        if (c && c.ok && Array.isArray(c.liste)) { karne = c.liste; sahip = c.sahip === true; karneHata = ""; } /* sahip: analizi başlatma düğmesi yalnız site sahibinde */ else karneHata = (c && c.hata) || "cevap yok";
      } catch (e) { karneHata = "bağlantı yok"; }
    }
    var r = { u: kul.uid, z: Date.now(), uyeler: uyeler, karne: karne, karneHata: karneHata, sahip: sahip, geriZ: geriZ, basZ: basZ };
    if (karne) try { sessionStorage.setItem(ok, JSON.stringify(r)); } catch (e) {}   // yarım cevap saklanmaz
    return r;
  }
  function kutuBakis() { var v = +lsOku("taifaKutuBakis"); return v > 0 ? v : Date.now() - 86400000; } // ilk kez: son 24 saat
  // rozetteki sayı: son bakıştan beri gelen üye + gelen karne + gelen geri bildirim + (sonucu henüz gitmemiş kodlu karne)
  // ne geldiği: [[sayı, ad], …], yalnız sıfır olmayanlar; senden iş bekleyen önce. Toplamı = rozetteki sayı (kullanıcı, 2026-12-29: "ne olduğunu anlamıyorum")
  function kutuDokum(r, b) {
    b = b || kutuBakis();
    var bek = 0, kar = 0;
    (r.karne || []).forEach(function (k) { if (!k.s && (k.k || k.t > b)) bek++; else if (k.t > b) kar++; });
    return [[r.basZ || 0, "öğretmen başvurdu"], [bek, "karne bekliyor"], [(r.geriZ || []).filter(function (z) { return z > b; }).length, "geri bildirim geldi"],
      [kar, "karne işlendi"], [r.uyeler.filter(function (x) { return x.o > b; }).length, "kişi üye oldu"]].filter(function (x) { return x[0] > 0; });
  }
  function kutuTop(d) { return (d || []).reduce(function (t, x) { return t + x[0]; }, 0); }
  function kutuSoz(d) { return (d || []).map(function (x) { return x[0] + " " + x[1]; }).join(", "); }
  function kutuSay(r, b) { return kutuTop(kutuDokum(r, b)); }
  // Ne geldiği ekranda yazar (kullanıcı, 2026-12-29: "evet yazsın orada. ne olduğunu anlamıyorum çünkü"; çizim belgeler/arayuz_onerisi/kutu_ne_geldi_2026-12-29/)
  // PC (≥1100): tek tür gelince düğme iki satır olur ("Gelen kutum" / "1 yeni üye"); birkaç tür birden gelince düğmede toplam, bandın altındaki satırda (#umut-kutu-ser) hepsi.
  // Telefon ve tablet: bandın altında dokunulan satır (aynı #umut-kutu). Yeni yoksa PC'de "Gelen kutum 0", telefonda satır yok.
  var KUTU_CSS = "#umut-kutu,#umut-kutu-ser{--kn:#FFEBD6;--kh:#FFDFBD;--ks:#FFCF9C;--ky:#0B1F44}html[data-tema=koyu] #umut-kutu,html[data-tema=koyu] #umut-kutu-ser{--kn:#213A66;--kh:#2F4E82;--ks:#FFB366;--ky:#F1F4FA}html[data-tema=koyu] #ust-bant:not(.ub-ana) #umut-kutu-ser{--kn:#0B1730;--kh:#182B4D}html[data-tema=koyu] #umut-kutu.tek .u-ne{color:#FFC48A}" +
    "#umut-kutu .u-bir,#umut-kutu-ser .u-bir{display:inline-flex;align-items:center;gap:6px;white-space:nowrap}#umut-kutu .u-bir b,#umut-kutu-ser .u-bir b{font-weight:500}" +
    "#umut-kutu-ser .u-bir b,#umut-modul-nav #umut-kutu .u-bir b{display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;min-width:24px;height:24px;padding:0 7px;border-radius:12px;background:var(--ks);color:#0B1F44;line-height:1}" +
    // telefon ve tablet
    "@media not all and (min-width:1100px){#umut-modul-nav:has(#umut-kutu.var:not([aria-current])){flex-wrap:wrap;row-gap:0;height:auto;padding-top:8px;padding-bottom:10px}#umut-modul-nav #umut-kutu:not(.var),#umut-modul-nav #umut-kutu[aria-current],#umut-kutu .u-sayi,#umut-kutu-ser{display:none}" +
    "#umut-modul-nav #umut-kutu.var:not([aria-current]){order:9;flex:0 0 100%;display:flex;align-items:center;gap:12px;box-sizing:border-box;min-height:48px;margin-top:8px;padding:12px 14px;border-radius:14px;background:var(--kn);color:var(--ky);font:400 18px/24px 'Source Sans 3','TaiFA Yedek','Segoe UI',sans-serif;letter-spacing:0;text-decoration:none}#umut-modul-nav #umut-kutu.var:active{background:var(--kh)}" +
    "#umut-kutu .u-ad{flex:none;align-self:flex-start}#umut-kutu .u-ne{flex:1;display:flex;flex-wrap:wrap;gap:8px 16px;font-weight:500}#umut-kutu.tek .u-ad{align-self:center}#umut-modul-nav #umut-kutu:not(.tek) .u-bir b{min-width:33px}#umut-kutu.var::after{content:'';flex:none;width:8px;height:8px;margin-right:3px;border:solid;border-width:2px 2px 0 0;transform:rotate(45deg)}}" +
    "@media(max-width:374px){#umut-modul-nav #umut-kutu.var:not([aria-current]){gap:10px;padding:12px;font-size:17px}}@media(max-width:359px){#umut-modul-nav #umut-kutu.var:not([aria-current]){gap:8px;font-size:16px}}" +
    // PC
    "@media(min-width:1100px){#umut-kutu .u-ne,#umut-kutu-ser{display:none}#ust-bant #umut-kutu{gap:7px}#umut-kutu .u-sayi{display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;min-width:24px;padding:0 7px;border-radius:12px}" +
    "#ust-bant .ub-sag>#umut-kutu.var{padding:0 10px}#ust-bant .ub-sag>#umut-kutu.var:not([aria-current]){background:var(--kn);color:var(--ky)}#ust-bant .ub-sag>#umut-kutu.var:not([aria-current]):hover{background:var(--kh)}" +
    "#ust-bant .ub-sag>#umut-kutu.tek{flex-direction:column;align-items:flex-start;justify-content:center;gap:0;min-width:134px;height:48px;padding:0 12px;font-size:16px;line-height:20px}#ust-bant #umut-kutu.tek .u-sayi{display:none}#umut-kutu.tek .u-ne{display:block;font-size:17px;line-height:21px;font-weight:500}#umut-kutu.tek .u-bir{gap:5px}" +
    "#ust-bant.kutu-cok .ub-alt+#umut-kutu-ser{display:block;max-width:1360px;margin:0 auto;padding:0 24px 8px;color:var(--ky);font-size:17px;line-height:24px;text-align:right;text-decoration:none;white-space:nowrap}#ust-bant.kutu-cok:not(.ub-ana){background:linear-gradient(var(--ub-y) 60px,var(--ub-z) 60px)}" +
    "#umut-kutu-ser .u-ic{display:inline-flex;align-items:center;gap:20px;height:40px;padding:0 16px;border-radius:14px;background:var(--kn);vertical-align:top}#umut-kutu-ser:hover .u-ic{background:var(--kh)}}" +
    "@media(min-width:1100px) and (max-width:1179px){#ust-bant .ub-sag>#umut-kutu.tek{padding:0 7px}#umut-kutu.tek .u-ne{font-size:16px}}@media(min-width:1100px) and (max-width:1279px){#ust-bant .ub-sag>#umut-kutu.tek{min-width:125px}#ust-bant.kutu-cok .ub-alt+#umut-kutu-ser{padding:0 14px 8px}}" + // en uzun tür ("12 öğretmen başvurdu") de sığsın
    // geniş ekranda site sahibinin düğmesiyle üst sıra 1360'a sığmıyordu (65 px taşma): 1366'daki ölçüler burada da geçerli
    "@media(min-width:1440px){#ust-bant:has(#umut-kutu) .ub-ust{gap:12px}#ust-bant:has(#umut-kutu) .ub-sag{gap:2px}#ust-bant:has(#umut-kutu) .ub-sag>a{padding:0 6px;font-size:17px}#ust-bant:has(#umut-kutu) .ub-d{min-width:40px;padding-left:11px;padding-right:11px}#ust-bant:has(#umut-kutu) .ub-sinif{gap:5px}}";
  function kutuGoster(d) {   // d: kutuDokum çıktısı; null = yönetici değil, düğme kalkar
    var n = d == null ? null : kutuTop(d || []), soz = kutuSoz(d || []);
    var b = document.getElementById("umut-hesap"); if (!b) return;
    if (!document.getElementById("kutu-stil")) { var s = document.createElement("style"); s.id = "kutu-stil"; s.textContent = KUTU_CSS; (document.head || document.documentElement).appendChild(s); }
    var a = document.getElementById("umut-kutu"), ub = document.getElementById("ust-bant"), sr = document.getElementById("umut-kutu-ser");
    if (n == null) { if (a) a.remove(); if (sr) sr.remove(); if (ub) ub.classList.remove("kutu-cok"); kutuBoy(); return; }
    if (!a) {
      a = el("a", { id: "umut-kutu", href: "/kutum.html" }, [el("span", { sinif: "u-ad", metin: "Gelen kutum" }), el("span", { sinif: "u-sayi" }), el("span", { sinif: "u-ne" })]);
      if (/\/kutum\.html$/.test(location.pathname)) a.setAttribute("aria-current", "page");
      var t = document.getElementById("tai-tema"); b.parentNode.insertBefore(a, t && t.parentNode === b.parentNode ? t : b);
    }
    if (!sr && ub) { sr = el("a", { id: "umut-kutu-ser", href: "/kutum.html" }); ub.appendChild(sr); }
    var parca = function () { return (d || []).map(function (x) { return el("span", { sinif: "u-bir" }, [el("b", { metin: String(x[0]) }), el("span", { metin: x[1] })]); }); };
    var sy = a.querySelector(".u-sayi"); sy.textContent = String(n); sy.classList.toggle("sifir", !n);
    a.classList.toggle("var", n > 0); a.classList.toggle("tek", (d || []).length === 1);
    a.querySelector(".u-ne").replaceChildren.apply(a.querySelector(".u-ne"), parca());
    a.setAttribute("aria-label", "Gelen kutum: " + (soz || "yeni yok"));
    if (sr) { sr.replaceChildren(el("span", { sinif: "u-ic" }, [el("span", { metin: "Gelen kutunda" })].concat(parca()))); ub.classList.toggle("kutu-cok", (d || []).length > 1 && !a.hasAttribute("aria-current")); }
    kutuBoy();
  }
  // bandın boyu değişince sayfa da o kadar aşağıdan başlar (menu.js olc ile aynı değişken)
  function kutuBoy() {
    var v = document.getElementById(window.matchMedia("(min-width:1100px)").matches ? "ust-bant" : "umut-modul-nav");
    if (v && v.offsetHeight) document.documentElement.style.setProperty("--umut-nav-h", v.offsetHeight + "px");
  }
  var kutuSon = null, kutuSaat = null;
  function kutuYenile(taze) {
    if (!kul) { kutuGoster(null); return Promise.resolve(null); }
    return yoneticiMi().then(function (v) {
      if (!v) { kutuGoster(null); return null; }
      // sayfa açık durdukça 5 dakikada bir yeniden bakar (sekme arkadayken bakmaz)
      if (!kutuSaat) kutuSaat = setInterval(function () { if (document.visibilityState === "visible") kutuYenile(true); }, 300000);
      return kutuOzet(taze).then(function (r) { kutuSon = r; kutuGoster(kutuDokum(r)); return r; });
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
    // 2026-12-27: araç kullanımı ve yakınlık sayıları (firestore.rules "olay", "yer": yalnız yönetici okur); ziyaret gibi canlı, hata olursa cb(null)
    olay: function (cb) { return kutuDinle("olay", cb); },
    yer: function (cb) { return kutuDinle("yer", cb); },
    // gelen kutusu açılınca: bakış saati şimdi olur, rozet yalnız bekleyen karneyi sayar
    bakildi: function () { lsYaz("taifaKutuBakis", String(Date.now())); if (kutuSon) kutuGoster(kutuDokum(kutuSon)); }
  };

  async function kutuDinle(ad, cb) {
    if (!(await yoneticiMi())) throw new Error("yetki");
    return F.onSnapshot(F.collection(db, ad), function (s) { var L = []; s.forEach(function (d) { L.push(d.data()); }); cb(L); }, function () { cb(null); });
  }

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
        el("p", { sinif: "th-not", style: "margin-top:14px" }, ["Üye olmadan e-postayla da yazabilirsin: ", el("a", { href: "mailto:taifamember@gmail.com" }, ["taifamember@gmail.com"])])], true, null, { kisa: true });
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
          el("button", { sinif: "th-d", type: "button", onclick: function () { kapat(); } }, ["Kapat"])], true, null, { kisa: true });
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

  // "Ece, LGS" · "Ece (LGS), Can (YKS)"
  function kimYazisi() {
    var K = jsonOku("taifaKim", null); if (!K) return "Adını ve sınıfını yaz";
    var O = (K.o || []).filter(function (o) { return o && o.ad; }), sn = function (s) { return s === "8" ? "LGS" : s === "12" ? "YKS" : s === "m" ? "Mezun" : s ? s + ". sınıf" : ""; };
    if (!O.length) return K.r === "ogretmen" ? "Öğretmen" : "Adını ve sınıfını yaz";
    if (O.length > 3) return O.length + " öğrenci";
    return O.length === 1 ? O[0].ad + (sn(O[0].s) ? ", " + sn(O[0].s) : "") : O.map(function (o) { return o.ad + (sn(o.s) ? " (" + sn(o.s) + ")" : ""); }).join(", ");
  }
  function hesabimPenceresi() {
    var d = durum();
    var bilgi = d.hazirlaniyor ? "Kayıtların eşitleniyor…" : d.denemeSayisi ? d.denemeSayisi + " deneme" + (d.sonEsitleme ? ", son kayıt " + saat(d.sonEsitleme).replace(":", ".") : "") : "Hesabında henüz deneme yok";
    var silAlani = el("div", { style: "display:flex;flex-direction:column" });
    var silBas = el("button", { sinif: "th-bag sil", type: "button" }, ["Hesabımı sil"]);
    silBas.addEventListener("click", function () {
      var cihaz = el("input", { type: "checkbox" });
      var sonuc = el("p", { sinif: "th-not", "aria-live": "polite" });
      var evet = el("button", { sinif: "th-d sil", type: "button" }, ["Evet, hesabımı kalıcı olarak sil"]);
      evet.addEventListener("click", function () {
        evet.disabled = true; sonuc.textContent = "Siliniyor…";
        hesabiSil(cihaz.checked).catch(function (e) {
          evet.disabled = false;
          sonuc.textContent = e && e.message === "yeniden-giris"
            ? "Güvenlik için önce çıkış yapıp yeniden gir, sonra hemen silebilirsin."
            : "Silinemedi. Biraz sonra yeniden dene.";
        });
      });
      var u = el("div", { sinif: "th-uyari", tabindex: "-1", style: "margin:0;outline:none" }, [
          el("p", { metin: "Hesabın ve hesabındaki bütün kayıtlar kalıcı olarak silinir. Geri alınamaz." }),
          el("label", { sinif: "th-s" }, [cihaz, el("span", { metin: "Bu cihazdaki kayıtlar da silinsin." })]),
          evet, el("button", { sinif: "th-d ikinci", type: "button", onclick: function () { silAlani.replaceChildren(silBas); silBas.focus(); } }, ["Vazgeç"]), sonuc
        ]);
      silAlani.replaceChildren(u); u.focus({ preventScroll: true }); u.scrollIntoView({ block: "end" });
    });
    silAlani.appendChild(silBas);
    var kayitli = satir("Kayıtlı analizlerin", bilgi, "/karnemi-analiz-et.html");
    kayitli.addEventListener("click", function () { try { sessionStorage.removeItem("karneAcikAnaliz"); } catch (e) {} });   // açık analiz yerine liste gelsin
    var liste = el("div", { sinif: "th-l" }, [kayitli,
      onayli ? satir("Öğrenci ve sınıf bilgileri", kimYazisi(), kimAc) : null,
      satir("Geri bildirim yaz", "Neyi daha iyi yapalım?", geriBildirim),
      satir("Gizlilik metni", "", "/gizlilik.html")
    ]);
    ogretmenMi().then(function (v) { if (v && liste.isConnected) liste.insertBefore(satir("Sınıf ekranım", "Öğrencilerin ve denemeleri", "/sinifim.html"), liste.firstChild); });
    yoneticiMi().then(function (v) {
      if (!v || !liste.isConnected) return;
      liste.insertBefore(satir("Gelen kutum", kutuSon ? kutuSoz(kutuDokum(kutuSon)) : "", "/kutum.html"), liste.firstChild);
    });
    var ad = String(d.ad || "").trim().split(/\s+/)[0];
    pencere([
      el("h2", { metin: ad ? "Merhaba " + ad : "Hesabım" }),
      d.eposta ? el("p", { style: "overflow-wrap:anywhere", metin: d.eposta }) : null,
      liste,
      el("button", { sinif: "th-d ikinci", type: "button", onclick: function () { this.disabled = true; this.textContent = "Çıkış yapılıyor…"; cikis(); } }, ["Çıkış yap"]),
      el("p", { sinif: "th-not", metin: "Çıkınca kayıtların bu cihazdan silinir ama hesabında kalır." })
    ], true, null, { alt: [silAlani] });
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

  /* 2026-12-18: ziyaret sayacı (menu.js her sayfaya hesap.js'i ekler). Kimliksiz: yalnız "gün + sayfa + nereden geldi" belgesinin sayıları 1 artar (firestore.rules "ziyaret").
     2026-12-27 (kullanıcı): aynı yazmada 3 saatlik dilim + seçili sınıf, cihaz türü, ilk kez / geri gelen, üye mi; ayrıca "olay" (iş) ve "yer" (il, ilçe) sayıları.
     Ad, IP, çerez, kesin saat yok. Sayılmaz: yerel deneme, otomatik tarayıcı, "izleme" kapalıysa, site sahibinin kendi cihazı (taifaSahip), aynı oturumda aynı sayfanın ikinci açılışı. Okuyan yalnız site sahibi (kutum.html). */
  var SAY = (function () {
    var bos = { olay: function () {} };
    try {
      if (/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname) || navigator.webdriver || navigator.doNotTrack === "1") return bos;
      if (localStorage.getItem("taifaSahip") === "1") return bos;
      var gunu = function () { return new Date().toLocaleDateString("sv-SE", { timeZone: "Europe/Istanbul" }); };
      var kok = "projects/" + AYAR.projectId + "/databases/(default)/documents";
      // alan: yazılan sözler; sayi: 1 artan sayılar
      var artir = function (yol, alan, sayi) {
        if (localStorage.getItem("taifaSahip") === "1") return;
        var f = {}; Object.keys(alan).forEach(function (a) { f[a] = { stringValue: alan[a] }; });
        fetch("https://firestore.googleapis.com/v1/" + kok + ":commit?key=" + AYAR.apiKey, {
          method: "POST", keepalive: true, headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ writes: [{ update: { name: kok + "/" + yol, fields: f }, updateMask: { fieldPaths: Object.keys(alan) },
            updateTransforms: sayi.map(function (a) { return { fieldPath: a, increment: { integerValue: "1" } }; }) }] })
        }).catch(function () {});
      };
      var js = function (a) { try { return JSON.parse(localStorage.getItem(a)) || {}; } catch (e) { return {}; } };
      var olay = function (ad) {
        try { if (sessionStorage.getItem("taifaO:" + ad)) return; sessionStorage.setItem("taifaO:" + ad, "1"); var g = gunu(); artir("olay/" + g + "_" + ad, { gun: g, ad: ad }, ["n"]); } catch (e) {}
      };
      // yer: cihaz başına günde bir; üyenin yazdığı, LGS sayfasında seçilenden önce gelir
      var yer = function (kim, il, ilce) {
        var g = gunu(); if (!il || localStorage.getItem("taifaYerGun") === g) return; localStorage.setItem("taifaYerGun", g);
        ilce = ilce || "-"; artir("yer/" + g + "_" + kim + "_" + il + "_" + ilce, { gun: g, kim: kim, il: il, ilce: ilce }, ["n"]);
      };

      var yol = location.pathname.replace(/\/index\.html$/, "/").replace(/\.html$/, "").replace(/^\/|\/$/g, ""); if (document.documentElement.hasAttribute("data-404")) yol = "404";
      // 2026-12-22 (kullanıcı: "ne varsa sayacak"): liste yok, hesap.js'i yükleyen her sayfa sayılır (yeni sayfalar da). Biçim firestore.rules ziyaretSayfa ile aynı.
      if (yol === "" || /^[a-z0-9-]{1,40}$/.test(yol)) (function () {
        var sayfa = yol === "" ? "index" : yol, anahtar = "taifaZ:" + sayfa;
        if (sessionStorage.getItem(anahtar)) return;
        sessionStorage.setItem(anahtar, "1");
        var kaynak = "dogrudan", ref = document.referrer;
        if (ref) {
          var h = ""; try { h = new URL(ref).hostname.toLowerCase(); } catch (e) {}
          kaynak = h === location.hostname ? "site" : /(^|\.)google\./.test(h) ? "google" : /(^|\.)instagram\.com$/.test(h) ? "instagram" : /whatsapp/.test(h) ? "whatsapp" : h ? "diger" : "dogrudan";
        }
        if (kaynak !== "site" && /[?&]k=wp(&|$)/.test(location.search)) kaynak = "whatsapp";   // paylaşılan bağlantının işareti
        var gun = gunu(), once = localStorage.getItem("taifaGelis"), geri = !!once;
        // sayım yeni açıldığında siteyi önceden kullanan cihaz "ilk kez" sayılmasın
        if (!once) for (var i = 0; i < localStorage.length; i++) if (/^(karne|taifa(Sinif|Kim|Uid|Kutu))/.test(localStorage.key(i))) geri = true;
        localStorage.setItem("taifaGelis", gun);
        var sinif = String(js("taifaSinif").a || ""), dar = Math.min(screen.width, screen.height), dokun = !!(window.matchMedia && matchMedia("(pointer:coarse)").matches);
        var z = ["s" + Math.floor((Date.now() / 3600000 + 3) % 24 / 3) + "g" + (/^([5-9]|1[0-2])$/.test(sinif) ? sinif : "0"),
          "c" + (!dokun ? "p" : dar < 600 ? "t" : "b"), "k" + (once === gun ? 0 : geri ? 2 : 1), "u" + (localStorage.getItem("taifaUid") ? 1 : 0)];
        artir("ziyaret/" + gun + "_" + sayfa + "_" + kaynak, { gun: gun, sayfa: sayfa, kaynak: kaynak, z: z.join(".") }, ["n"].concat(z));
        var ot = js("taifaYer"); if (ot.il && localStorage.getItem("taifaUid")) yer("uye", ot.il);   // üyenin isterse seçtiği il; ilçe sayılmaz (kimsin.js); yalnız cihazda durur, hesaba gitmez
      })();

      // Kullanım: sayfaların kendi koduna dokunmadan, düğmesinden anlaşılır. Oturumda iş başına bir kez.
      var TIK = [["#ust-bant .sb-sn", "ara-sinif"], ["[data-ck=pdf],[data-ck=xls],[data-ck=wa],[data-pp]", "plan-cikti"], ["#dvb", "devlet-dip"], ["html.oyun #getir,html.oyun #bilmem", "lise-oyunu"], ["html.oyun [data-kip=o]", "lise-obp"], ["html.oyun #ilP .ig [data-c]", "lise-ilce"], ["html.oyun #pdfK", "lise-pdf"], ["html.oyun #waK", "lise-whatsapp"], ["#dene .msr [data-ad],#dene .msr [data-zy],#dene [data-ez],#dene [data-nd]", "net-dene"], [".sek [data-sek='1']", "sira-tablo"], ["#h-yap,.islem #yaz", "tercih-liste"]];
      document.addEventListener("click", function (e) { var t = e.target; if (!t || !t.closest) return; TIK.forEach(function (x) { if (t.closest(x[0])) olay(x[1]); }); }, true);
      var secili = null;
      document.addEventListener("change", function (e) {
        var t = e.target, id = t && t.id; if (!t) return;
        if (id === "dosya" && t.files && t.files.length) olay("karne-sec");
        else if (yol === "yks-netleri" && (id === "kb" || id === "ku") && t.value) olay("bolum-sec");
        else if (/^(lgs|yks)-puan$/.test(yol) && t.tagName === "INPUT" && t.value !== "") olay("puan-hesap");
        if (/^[ls]-il(ce)?$/.test(id || "") && /^lgs-/.test(yol)) {
          var o = id.charAt(0), al = function (x) { var s = document.getElementById(o + x); return s && s.value !== "" ? s.options[s.selectedIndex].text.trim() : ""; };
          var il = al("-il"), ilce = id.slice(-2) === "ce" ? al("-ilce") : "";
          if (!secili || secili[0] !== il || !secili[1]) secili = il ? [il, ilce] : null;   // ilin ilk seçilen ilçesi
        }
      }, true);
      document.addEventListener("visibilitychange", function () { if (document.visibilityState === "hidden" && secili) { try { yer("lgs", secili[0], secili[1]); } catch (e) {} secili = null; } });
      return { olay: olay };
    } catch (e) { return bos; }
  })();

  window.Hesap = {
    oku: function (k) { return lsOku(k); },
    yaz: function (k, v) { var ok = lsYaz(k, v); birazSonraEsitle(); return ok; },
    sil: function (k) { lsSil(k); birazSonraEsitle(); },
    durum: durum,
    olay: SAY.olay,   // sayfanın kendi sayımı (karne: sonuc-ac, sonuc-gec, sonuc-yok)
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
