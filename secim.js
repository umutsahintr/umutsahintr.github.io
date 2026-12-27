/* Seçim penceresi (2026-12-27): sitedeki bütün açılır listeler bu pencereyi açar; değer yine <select>'tedir, seçince 'change' olayı gider.
   Sayfaya <script src="/secim.js"></script> yeter; pencereyi istemeyen listeye data-yalin yazılır. Bölüm Netleri kendi düğmeleriyle TaiSecim.bagla çağırır. */
(function(){
  if (window.TaiSecim || !window.HTMLDialogElement) return;
  var st = document.createElement('style'); st.textContent = `.sp-k{display:none!important}
.sp-b{display:flex;align-items:center;gap:10px;box-sizing:border-box;font-family:inherit;text-align:left;cursor:pointer;-webkit-tap-highlight-color:transparent}
.sp-b span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.sp-b svg{flex:none;width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
dialog.sp{--yt:Onest,system-ui,sans-serif;--bt:"Bricolage Grotesque",Onest,sans-serif;--zemin:#F1F4FA;--yuzey:#fff;--yuzey2:#EAEFF8;--yazi:#0B1F44;--yazi2:#43516B;--yazi3:#5C6B86;--cizgi:#D9E0EC;--cizgi2:#B9C4D8;--vurgu:#FF7A00;position:fixed;box-sizing:border-box;margin:0;padding:0;border:1px solid var(--cizgi2);background:var(--yuzey);color:var(--yazi);font-family:var(--yt);font-size:20px;line-height:1.25;overflow:hidden;max-width:none;max-height:none}
dialog.sp[open]{display:flex;flex-direction:column}dialog.sp *{box-sizing:border-box}dialog.sp [hidden]{display:none!important}
dialog.sp::backdrop{background:rgba(5,14,32,.55)}
.sp-u{flex:none;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 8px 6px 20px}
.sp-u h2{margin:0;font:700 26px/1.15 var(--bt);letter-spacing:-.02em;color:var(--yazi)}
.sp button{font-family:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}
.sp-u button{min-height:48px;padding:0 12px;border:0;border-radius:12px;background:none;color:var(--yazi2);font-size:18px;font-weight:600}
.sp-a{flex:none;position:relative;margin:6px 20px 12px}
.sp-a>svg{position:absolute;left:15px;top:15px;width:22px;height:22px;fill:none;stroke:var(--yazi3);stroke-width:2.2;stroke-linecap:round;pointer-events:none}
.sp-a input{display:block;width:100%;height:52px;margin:0;padding:0 52px 0 48px;border:1px solid var(--cizgi2);border-radius:14px;background:var(--zemin);color:var(--yazi);font:500 20px/1.2 var(--yt);-webkit-appearance:none;appearance:none}
.sp-a input::placeholder{color:var(--yazi3);opacity:1;font-weight:400}.sp-a input::-webkit-search-cancel-button{display:none}
.sp-a input:focus{outline:2px solid var(--vurgu);outline-offset:-1px;border-color:transparent}
.sp-a button{position:absolute;right:2px;top:2px;width:48px;height:48px;padding:14px;border:0;border-radius:12px;background:none;color:var(--yazi2)}
.sp-a button svg{display:block;width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round}
.sp-s{flex:none;display:flex;justify-content:space-between;gap:16px;padding:2px 20px 10px;border-bottom:1px solid var(--cizgi);color:var(--yazi2);font-size:17px}
.sp-l{flex:1 1 auto;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:4px 8px 12px;outline:0;scrollbar-width:thin;scrollbar-color:var(--cizgi2) transparent}
.sp-h{padding:18px 12px 4px;color:var(--yazi3);font:700 20px/1.2 var(--bt)}
.sp-o{display:flex;align-items:center;gap:16px;min-height:52px;padding:9px 12px;border-radius:12px;cursor:pointer;-webkit-tap-highlight-color:transparent}
.sp-o>span{flex:1;min-width:0;font-weight:500;text-wrap:pretty}.sp-o small{display:block;margin-top:2px;color:var(--yazi2);font-size:17px;font-weight:400}
.sp-o>b{flex:none;font-weight:700;font-variant-numeric:tabular-nums}
.sp-o>i{flex:none;width:60px;font-style:normal;font-weight:700;font-size:20px}
.sp-o svg{display:none;flex:none;width:22px;height:22px;fill:none;stroke:var(--vurgu);stroke-width:3.2;stroke-linecap:round;stroke-linejoin:round}
.sp-o.sp-et{background:var(--yuzey2)}
.sp-o[aria-selected=true]{background:#0B1F44;color:#fff}.sp-o[aria-selected=true] small{color:#C3CEE0}.sp-o[aria-selected=true] svg{display:block}
html[data-tema=koyu] .sp-o[aria-selected=true]{background:#F1F4FA;color:#0B1F44}html[data-tema=koyu] .sp-o[aria-selected=true] small{color:#43516B}html[data-tema=koyu] .sp-o[aria-selected=true] svg{stroke:#D65F00}
.sp-o[aria-selected=true].sp-et{outline:2px solid var(--vurgu);outline-offset:-2px}.sp-l:not(.kl) .sp-o.sp-et{outline:0}
.sp-tum{position:sticky;top:-4px;z-index:1;margin:-4px -8px 4px;padding:6px 8px;background:var(--yuzey);border-bottom:1px solid var(--cizgi)}
.sp-tum em{flex:none;color:#B04E00;font-style:normal;font-weight:700}html[data-tema=koyu] .sp-tum em{color:#FF9A3D}
.sp-y{padding:24px 12px}.sp-y p{margin:0 0 8px;font-size:20px;font-weight:700;overflow-wrap:anywhere}.sp-y p+p{margin-bottom:20px;font-size:18px;font-weight:400;color:var(--yazi2)}
.sp-y button{min-height:50px;padding:0 20px;border:1px solid var(--cizgi2);border-radius:25px;background:none;color:var(--yazi);font-size:18px;font-weight:600}
.sp-f{flex:none;display:flex;overflow-x:auto;overscroll-behavior:contain;padding:0 8px env(safe-area-inset-bottom,0px);border-top:1px solid var(--cizgi);scrollbar-width:none}.sp-f::-webkit-scrollbar{display:none}
.sp-f button{flex:none;border-radius:0!important;width:48px;height:56px;padding:0;border:0;border-bottom:4px solid transparent;border-top:4px solid transparent;background:none;color:var(--yazi2);font-size:21px;font-weight:500}
.sp-f button.sp-et{color:var(--yazi);font-weight:800;border-bottom-color:var(--vurgu)}
@media(max-width:767px){dialog.sp{left:0;right:0;width:100%;border-width:1px 0 0;border-radius:22px 22px 0 0}.sp-kisa .sp-l{padding-bottom:calc(16px + env(safe-area-inset-bottom,0px))}.sp-kisa .sp-o{min-height:58px}.sp-l:not(.kl) .sp-o.sp-et:not([aria-selected=true]){background:none}
@media(prefers-reduced-motion:no-preference){dialog.sp[open]{animation:spac .18s ease-out}}}
@keyframes spac{from{transform:translateY(40px);opacity:.4}}
@media(min-width:768px){dialog.sp{border-radius:18px}dialog.sp::backdrop{background:rgba(5,14,32,.28)}.sp-u,.sp-f{display:none}.sp-a{margin:0;padding:14px 14px 12px;border-bottom:1px solid var(--cizgi)}.sp-a:has(+.sp-s:not([hidden])){border:0;padding-bottom:8px}.sp-a>svg{left:29px;top:29px}.sp-a button{right:16px;top:16px}.sp-s{padding:0 20px 10px}.sp-kisa .sp-l{padding:8px}.sp-o{min-height:48px}.sp-h{padding-top:12px}.sp-o:hover:not([aria-selected=true]){background:var(--yuzey2)}}
html[data-tema=koyu] dialog.sp{--zemin:#07101F;--yuzey:#172A4F;--yuzey2:#21375F;--yazi:#fff;--yazi2:#C3CEE0;--yazi3:#A9B7CF;--cizgi:#33496F;--cizgi2:#4A628C}
dialog.sp.sp-dar{--yt:"Roboto Condensed","Arial Narrow",sans-serif}dialog.sp:not(.sp-dar){font-size:18px}.sp:not(.sp-dar) .sp-a input{font-size:18px}
.sp-ort{position:absolute!important;box-sizing:border-box;margin:0!important;padding:0!important;min-width:0!important;min-height:0!important;border:0!important;border-radius:12px!important;background:none!important;box-shadow:none!important;transform:none!important;opacity:1!important;cursor:pointer;-webkit-tap-highlight-color:transparent}.sp-ort:focus{outline:0}.sp-ort:focus-visible:not(.sp-fare){outline:3px solid #FF7A00!important;outline-offset:1px}.sp-ort:disabled{cursor:default}
select.sp-alt{pointer-events:none}`;
  document.head.appendChild(st);
  var KL = false; // son hareket klavyeyle miydi: odak çerçevesi yalnız klavyede görünür
  addEventListener('keydown', function(){ KL = true; }, true); addEventListener('pointerdown', function(){ KL = false; }, true);
  addEventListener('focusout', function(e){ if (e.target.classList) e.target.classList.remove('sp-fare'); }, true);
  var geriBek = false, ger = null, kapatF = null, acikF = null;
  addEventListener('popstate', function(e){
    if (geriBek) { e.stopImmediatePropagation(); geriBek = false; if (ger) ger(); return; }
    if (acikF && acikF()) { e.stopImmediatePropagation(); kapatF(true); }
  }, true);
  function kur(){
  var OK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>', TIK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l5 5L19.5 7"/></svg>', X = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>';
  var d = document.createElement('dialog'); d.className = 'sp'; d.setAttribute('aria-labelledby', 'sp-b');
  d.innerHTML = '<div class="sp-u"><h2 id="sp-b"></h2><button type="button" data-kapat>Kapat</button></div>'
    + '<div class="sp-a"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></svg><input type="search" id="sp-q" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="search" role="combobox" aria-expanded="true" aria-controls="sp-l" aria-autocomplete="list"><button type="button" data-sil aria-label="Yazdığını sil" hidden>' + X + '</button></div>'
    + '<div class="sp-s" hidden></div><div class="sp-l" id="sp-l" role="listbox" aria-labelledby="sp-b" tabindex="0"></div><div class="sp-f" role="group" aria-label="Harfe git"></div>';
  document.body.appendChild(d);
  var bas = d.querySelector('h2'), ara = d.querySelector('.sp-a'), q = ara.querySelector('input'), sil = ara.querySelector('button'), sut = d.querySelector('.sp-s'), l = d.querySelector('.sp-l'), hf = d.querySelector('.sp-f');
  var S = null, B = null, O = [], et = -1, vv = window.visualViewport;
  var tel = function(){ return innerWidth < 768; };

  function sade(s){ return s.toLocaleLowerCase('tr').replace(/ı/g,'i').replace(/ğ/g,'g').replace(/ü/g,'u').replace(/ş/g,'s').replace(/ö/g,'o').replace(/ç/g,'c').replace(/â/g,'a').replace(/î/g,'i').replace(/û/g,'u'); }
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  var AY = new WeakMap(), no = 0, V = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'value');
  function adBul(s){ // pencerenin başlığı: listenin sayfadaki adı
    var e = s.id && s.getRootNode().querySelector('label[for="' + s.id + '"]'), k = s.closest('label'), t = s.getAttribute('aria-label') || (e && e.textContent) || '';
    if (!t && k) { k = k.cloneNode(true); k.querySelectorAll('select,button,input').forEach(function(x){ x.remove(); }); t = k.textContent; }
    return t.replace(/\s+/g, ' ').trim() || 'Seç';
  }

  // Düğmeli bağlama (Bölüm Netleri): select gizlenir, yerine aynı değeri gösteren düğme gelir. A: {baslik, ara, gen, bos, kap, kay, dar, satir, sutun, yok, kisa}
  function bagla(s, A){
    var b = document.createElement('button'), et = document.querySelector('label[for="' + s.id + '"]'), ad = A.baslik.replace(' seç', '');
    AY.set(s, A); b.type = 'button'; b.className = 'sp-b'; b.id = s.id + '-ac'; b.setAttribute('aria-haspopup', 'dialog'); if (!A.bos) b.innerHTML = '<span></span>' + OK;
    var yazd = function(){ var o = s.selectedOptions[0], t = o ? o.textContent : ''; if (!A.bos) b.firstChild.textContent = t; b.setAttribute('aria-label', t ? ad + ': ' + t + ', değiştir' : A.baslik); };
    s.parentNode.insertBefore(b, s); s.classList.add('sp-k'); s.tabIndex = -1; if (et) et.htmlFor = b.id;
    Object.defineProperty(s, 'value', {configurable:true, get:function(){ return V.get.call(s); }, set:function(v){ V.set.call(s, v); yazd(); }});
    new MutationObserver(yazd).observe(s, {childList:true}); s.addEventListener('change', yazd); s.focus = function(o){ b.focus(o); };
    b.addEventListener('click', function(e){ e.preventDefault(); ac(s, b); }); yazd();
  }
  // Kendiliğinden bağlama (öbür sayfalar): liste sayfada olduğu gibi durur, üstüne saydam düğme oturur ve bu pencereyi açar
  function ort(s){
    if (AY.has(s) || s.classList.contains('sp-k') || s.multiple || s.size > 1 || s.hasAttribute('data-yalin') || !s.parentNode) return;
    var b = document.createElement('button'), p = s.parentNode, et = s.id && s.getRootNode().querySelector('label[for="' + s.id + '"]'), ad = adBul(s);
    AY.set(s, {baslik:ad, ara:'Ara'}); b.type = 'button'; b.className = 'sp-ort'; b.id = (s.id || 'sp' + (++no)) + '-ac'; b.setAttribute('aria-haspopup', 'dialog');
    if (getComputedStyle(p).position === 'static') p.style.position = 'relative';
    s.classList.add('sp-alt'); s.tabIndex = -1; s.setAttribute('aria-hidden', 'true'); s.insertAdjacentElement('afterend', b); if (et) et.htmlFor = b.id;
    var yerles = function(){ var c = b.style; c.display = s.offsetWidth ? 'block' : 'none'; c.left = s.offsetLeft + 'px'; c.top = s.offsetTop + 'px'; c.width = s.offsetWidth + 'px'; c.height = s.offsetHeight + 'px'; b.disabled = s.disabled; };
    var yazd = function(){ var o = s.selectedOptions[0]; b.setAttribute('aria-label', ad + ': ' + (o ? o.textContent : '')); };
    Object.defineProperty(s, 'value', {configurable:true, get:function(){ return V.get.call(s); }, set:function(v){ V.set.call(s, v); yazd(); }});
    s.focus = function(o){ b.focus(o); }; s.addEventListener('focus', function(){ b.focus(); }); s.addEventListener('change', yazd);
    new MutationObserver(function(){ yerles(); yazd(); }).observe(s, {childList:true, attributes:true, attributeFilter:['disabled', 'hidden', 'style']});
    if (window.ResizeObserver) { var r = new ResizeObserver(yerles); r.observe(s); r.observe(p); }
    b.addEventListener('pointerenter', yerles); b.addEventListener('click', function(e){ e.preventDefault(); ac(s, b); }); yerles(); yazd(); if (s.getRootNode().activeElement === s) b.focus({preventScroll:true});
  }

  function topla(){
    var A = AY.get(S), ust = -1; O = [];
    [].forEach.call(S.options, function(o){
      if (o.disabled) { ust = O.length; return; } // çizgi: üstündekiler (büyük üç il) harf başlığı almaz
      if (o.selected && (!o.value || o.value === '__') && /(seç|ekle)( —|…|\.\.\.)?$|^Taşı$|^Yükleniyor/i.test(o.textContent.trim())) return; // "İl seç…" bir seçenek değildir
      var g = o.parentNode.tagName === 'OPTGROUP' ? o.parentNode.label : '', x = {v:o.value, ad:o.textContent.trim(), not:'', sag:'', il:'', g:g}; if (A.satir) A.satir(x, o);
      x.s = ' ' + sade([x.ad, x.not, x.il].join(' ')).replace(/[^a-z0-9]+/g, ' '); O.push(x);
    });
    O.forEach(function(x, i){ x.ust = i < ust; });
  }
  function satir(x, i){ return '<div class="sp-o" role="option" id="sp-o' + i + '" data-i="' + i + '" aria-selected="' + (x.v === S.value) + '">' + (x.kis ? '<i>' + esc(x.kis) + '</i>' : '') + '<span>' + esc(x.ad) + (x.not ? '<small>' + esc(x.not) + '</small>' : '') + '</span>' + TIK + (x.sag ? '<b>' + x.sag + '</b>' : '') + (i === 0 && tum() && x.v !== S.value ? '<em>Temizle</em>' : '') + '</div>'; }
  function tum(){ return O.length > 8 && /^(Bütün|Tüm|Hepsi)/.test(O[0].ad); } // "Bütün iller" satırı hep üstte durur: liste kayınca da süzgeç buradan temizlenir
  function ustS(){ var e = l.querySelector('.sp-tum'); return e ? e.offsetHeight - 4 : 0; }
  function yok(t){
    var A = AY.get(S), s = A.yok && A.yok(t) || ['“' + t + '” bulunamadı.', 'Yazdığını kontrol et.'];
    return '<div class="sp-y" role="status"><p>' + esc(s[0]) + '</p><p>' + s[1] + '</p><button type="button" data-sil>Bütün listeyi göster</button></div>';
  }
  function diz(){
    var t = q.value.trim(), K = sade(t).split(/[^a-z0-9]+/).filter(Boolean).map(function(k){ return (AY.get(S).kisa || {})[k] || k; }), h = '', son = '', H = [], uzun = O.length > 40;
    if (t) {
      var R = []; O.forEach(function(x, i){ if (!x.v || !K.length || !i && tum()) return; var bir = 0; for (var j = 0; j < K.length; j++) { var y = x.s.indexOf(' ' + K[j]); if (y < 0) { if (x.s.indexOf(K[j]) < 0) return; bir = 2; } else if (y > 0 && bir < 1) bir = 1; } R.push([bir, i]); });
      R.sort(function(a, b){ return a[0] - b[0] || a[1] - b[1]; }); h = R.map(function(r){ return satir(O[r[1]], r[1]); }).join('') || yok(t);
    } else O.forEach(function(x, i){ if (!i && tum()) return; var c = x.ad.charAt(0).toLocaleUpperCase('tr'); if (x.g) { if (x.g !== son) { son = x.g; h += '<div class="sp-h" role="presentation">' + esc(x.g) + '</div>'; } } else if (uzun && x.v && !x.ust && c !== son) { son = c; H.push(c); h += '<div class="sp-h" role="presentation" data-h="' + c + '">' + c + '</div>'; } h += satir(x, i); });
    var son2 = !!t && !/sp-o/.test(h); l.innerHTML = (tum() ? '<div class="sp-tum" role="presentation">' + satir(O[0], 0) + '</div>' : '') + h; l.style.scrollPaddingTop = ustS() + 'px'; l.scrollTop = 0; sil.hidden = !q.value; sut.hidden = !AY.get(S).sutun || son2;
    hf.innerHTML = H.map(function(c){ return '<button type="button" data-g="' + c + '" tabindex="-1">' + c + '</button>'; }).join(''); hf.hidden = !H.length;
    var a = l.querySelector(t ? '.sp-l>.sp-o' : '[aria-selected=true]') || l.querySelector('.sp-o'); isaret(a); if (a && !t && !a.closest('.sp-tum')) orta(a); harf();
  }
  function orta(a){ l.scrollTop = a.offsetTop - l.offsetTop - (l.clientHeight - a.offsetHeight) / 2; }
  function isaret(a, kay){
    var e = l.querySelector('.sp-et'); if (e) e.classList.remove('sp-et'); if (a) { a.classList.add('sp-et'); q.setAttribute('aria-activedescendant', a.id); l.setAttribute('aria-activedescendant', a.id); if (kay) a.scrollIntoView({block:'nearest'}); } else { q.removeAttribute('aria-activedescendant'); l.removeAttribute('aria-activedescendant'); }
  }
  function harf(){ // listenin göründüğü harf alttaki sırada işaretlenir
    if (hf.hidden || !hf.offsetWidth) return; var ust = l.scrollTop + l.offsetTop + 70 + ustS(), c = '', H = l.querySelectorAll('.sp-h[data-h]'); for (var i = 0; i < H.length && (H[i].offsetTop <= ust || !i); i++) c = H[i].dataset.h;
    if (l.scrollTop + l.clientHeight >= l.scrollHeight - 2 && hf.dataset.son) c = hf.dataset.son;
    var e = hf.querySelector('.sp-et'), y = hf.querySelector('[data-g="' + c + '"]'); if (e === y || !y) return; if (e) e.classList.remove('sp-et'); y.classList.add('sp-et'); hf.scrollLeft = y.offsetLeft - hf.offsetLeft - (hf.clientWidth - 48) / 2;
  }
  function yer(){
    if (!d.open) return; var c = d.style, uz = O.length > 8;
    if (tel()) { // klavye açılınca pencere görünen alana sığar, liste kapanmaz
      var g = vv ? vv.height : innerHeight, alt = vv ? Math.max(0, innerHeight - vv.offsetTop - g) : 0, kl = innerHeight - g > 120;
      c.left = c.width = ''; c.top = 'auto'; c.bottom = alt + 'px'; c.height = uz ? g - (kl ? 8 : 56) + 'px' : 'auto'; c.maxHeight = g - 8 + 'px'; hf.style.display = kl ? 'none' : '';
    } else {
      var A = AY.get(S), r = (A.kap && B.closest(A.kap) || B).getBoundingClientRect(), w = A.gen || Math.max(300, Math.min(460, r.width)), asa = innerHeight - r.bottom - 24, en = Math.min(560, Math.max(asa, 356)), ara2 = A.kay || 8; if (uz && innerHeight - en - 12 < r.bottom + ara2) en = Math.min(560, Math.max(en, innerHeight - r.top - 6)); // yer dar: düğmenin tam üstüne oturur, yarım yazı kalmaz
      c.width = w + 'px'; c.left = Math.max(16, Math.min(r.left, document.documentElement.clientWidth - w - 16)) + 'px'; c.height = uz ? en + 'px' : 'auto'; c.maxHeight = innerHeight - 32 + 'px'; hf.style.display = '';
      c.bottom = 'auto'; c.top = Math.max(16, Math.min(r.bottom + ara2, innerHeight - (uz ? en : d.offsetHeight) - 12)) + 'px';
    }
  }
  function ac(s, b){
    if (d.open || !s.options.length) return; if (geriBek) return void setTimeout(function(){ ac(s, b); }, 40);
    S = s; B = b; topla(); if (!O.length) return; var A = AY.get(s); bas.textContent = A.baslik; ara.hidden = !A.ara || O.length <= 8; q.value = ''; q.placeholder = A.ara; q.setAttribute('aria-label', A.ara); d.classList.toggle('sp-dar', !!A.dar); sut.innerHTML = (A.sutun || []).map(function(x){ return '<span>' + x + '</span>'; }).join(''); d.classList.toggle('sp-kisa', O.length <= 8); l.classList.remove('kl');
    d.showModal(); yer(); if (tel()) document.documentElement.style.overflow = 'hidden'; diz(); yer();
    (ara.hidden || tel() || matchMedia('(pointer:coarse)').matches ? l : q).focus({preventScroll:true}); // telefonda klavye ancak aramaya dokununca açılır
    try { history.pushState({secim:1}, ''); } catch (e) {}
  }
  function kapat(gecmisten){
    if (!d.open) return; d.close(); document.documentElement.style.overflow = ''; if (B) { B.classList.toggle('sp-fare', !KL); B.focus({preventScroll:true}); }
    if (!gecmisten && history.state && history.state.secim) { geriBek = true; history.back(); setTimeout(function(){ if (!geriBek) return; geriBek = false; if (ger) ger(); }, 400); }
  }
  function sec(i){ var s = S, v = O[i].v; kapat(); if (s.value === v) return; s.value = v; ger = function(){ ger = null; s.dispatchEvent(new Event('change', {bubbles:true})); }; if (!geriBek) ger(); }
  kapatF = kapat; acikF = function(){ return d.open; };
  d.addEventListener('cancel', function(e){ e.preventDefault(); kapat(); }); d.addEventListener('close', function(){ document.documentElement.style.overflow = ''; });
  q.addEventListener('input', diz); l.addEventListener('scroll', harf, {passive:true});
  d.addEventListener('click', function(e){
    var t = e.target, o = t.closest('.sp-o'), g = t.closest('[data-g]'); if (o) return sec(+o.dataset.i);
    if (g) { var h = l.querySelector('[data-h="' + g.dataset.g + '"]'); l.scrollTop = h.offsetTop - l.offsetTop - ustS(); hf.dataset.son = g.dataset.g; harf(); return; }
    if (t.closest('[data-sil]')) { q.value = ''; diz(); if (!tel() || t.closest('.sp-a')) q.focus(); return; } if (t.closest('[data-kapat]')) return kapat();
    if (t === d) { var r = d.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) kapat(); }
  });
  l.addEventListener('pointerdown', function(){ hf.dataset.son = ''; l.classList.remove('kl'); }); l.addEventListener('wheel', function(){ hf.dataset.son = ''; }, {passive:true});
  ['wheel','touchmove'].forEach(function(o){ d.addEventListener(o, function(e){ if (e.target.closest('.sp-f') || e.target === q || e.target.closest('.sp-l') && l.scrollHeight > l.clientHeight) return; if (e.cancelable) e.preventDefault(); }, {passive:false}); }); // arkadaki sayfa kaymaz
  d.addEventListener('keydown', function(e){
    e.stopPropagation(); if (e.isComposing) return; if (e.key === 'Escape') { e.preventDefault(); return kapat(); } if (e.target.tagName === 'BUTTON') return;
    var L = [].slice.call(l.querySelectorAll('.sp-o')), n = L.indexOf(l.querySelector('.sp-et')), y = {ArrowDown:1, ArrowUp:-1, PageDown:6, PageUp:-6}[e.key];
    if (e.target !== q && (e.key === 'Home' || e.key === 'End')) y = e.key === 'Home' ? -L.length : L.length;
    if (y) { e.preventDefault(); l.classList.add('kl'); if (L.length) isaret(L[Math.max(0, Math.min(L.length - 1, n + y))], true); }
    else if (e.key === 'Enter') { e.preventDefault(); if (e.target === q && tel() && !l.classList.contains('kl')) return l.focus(); if (L[n]) sec(+L[n].dataset.i); }
    else if (e.target !== q && !ara.hidden && e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) q.focus();
  });
  addEventListener('resize', yer); if (vv) { vv.addEventListener('resize', yer); vv.addEventListener('scroll', yer); }
    window.TaiSecim.bagla = bagla;
    // sonradan çizilen listeler de bağlanır
    var tara = function(kok){ (kok && kok.querySelectorAll ? kok : document).querySelectorAll('select:not(.sp-k):not(.sp-alt)').forEach(ort); };
    window.TaiSecim.izle = function(kok){ // gölge kök: sayfanın dışında çizilen ekran
      var c = st.textContent.split('\n').filter(function(l){ return /^\.sp-ort|^select\.sp-alt/.test(l); }).join(''), koy = function(){ if (kok.querySelector('style[data-sp]')) return; var e = document.createElement('style'); e.dataset.sp = 1; e.textContent = c; kok.appendChild(e); };
      var bak = function(){ koy(); tara(kok); }; bak(); new MutationObserver(bak).observe(kok, {childList:true, subtree:true});
    };
    window.TaiSecim.tara = tara;
    if (!document.documentElement.hasAttribute('data-secim-elle')) { tara(); new MutationObserver(function(){ tara(); }).observe(document.body, {childList:true, subtree:true}); }
  }
  window.TaiSecim = {bagla:function(s, A){ kur1(); window.TaiSecim.bagla(s, A); }, izle:function(k){ kur1(); window.TaiSecim.izle(k); }};
  var k = false, kur1 = function(){ if (!k) { k = true; kur(); } };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', kur1); else kur1();
})();
