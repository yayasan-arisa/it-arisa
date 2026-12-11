/* IT Arisa - sistem akun (Firebase: login Google, absen terpusat, data online)
   Dimuat di <head> setiap halaman, SETELAH akun/config.js. */
(function(){
  'use strict';
  var me = document.currentScript;
  var AK = new URL('./', me.src).href;          // .../akun/
  var ROOT = new URL('../', AK).href;           // .../
  var PAGE = me.getAttribute('data-page') || '';
  var CFG = null, ADMIN = '';
  try { if (typeof firebaseConfig !== 'undefined' && firebaseConfig && firebaseConfig.apiKey) CFG = firebaseConfig; } catch (e) {}
  try { if (typeof ADMIN_EMAIL !== 'undefined' && /@/.test(ADMIN_EMAIL)) ADMIN = String(ADMIN_EMAIL).trim().toLowerCase(); } catch (e) {}

  var STAFF = { guru: 1, kepsek: 1, admin: 1 };
  var LS = window.localStorage;
  var _set = Storage.prototype.setItem, _rem = Storage.prototype.removeItem;
  function rawGet(k){ try { return LS.getItem(k); } catch (e) { return null; } }
  function rawSet(k, v){ try { _set.call(LS, k, v); } catch (e) {} }
  function rawRem(k){ try { _rem.call(LS, k); } catch (e) {} }
  function jget(k, d){ try { var v = rawGet(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function jset(k, v){ rawSet(k, JSON.stringify(v)); }

  function cache(){ return jget('arisa.akun', null); }
  function setCache(p){ if (p) jset('arisa.akun', p); else rawRem('arisa.akun'); }

  var A = window.ArisaAkun = {
    aktif: !!CFG, root: ROOT, akun: AK, admin: ADMIN, STAFF: STAFF,
    cache: cache, setCache: setCache, ready: null
  };
  if (!CFG) return;   // belum dikonfigurasi: aplikasi terbuka seperti biasa

  /* ---------- gerbang: hanya akun yang disetujui ---------- */
  function toLogin(){
    document.documentElement.style.visibility = 'hidden';
    location.replace(AK + 'index.html?next=' + encodeURIComponent(location.href));
  }
  if (PAGE !== 'akun') {
    var c0 = cache();
    if (!c0 || !STAFF[c0.role]) { toLogin(); return; }
  }

  /* ---------- catat perubahan localStorage (untuk sinkron) ---------- */
  function skip(k){
    return !k || /^(arisa\.(akun|sync|absen)|firebase|arisaInstallHide|__)/.test(k);
  }
  var META_K = 'arisa.sync.meta', meta = jget(META_K, {}), quiet = false, dirtyT = 0;
  function touch(k){
    if (quiet || skip(k)) return;
    meta[k] = Date.now(); jset(META_K, meta);
    clearTimeout(dirtyT); dirtyT = setTimeout(function(){ A.sync && A.sync(); }, 4000);
    if (k === 'ag.hist') setTimeout(function(){ A.absenScan && A.absenScan(); }, 800);
  }
  Storage.prototype.setItem = function(k, v){ _set.call(this, k, v); if (this === LS) touch(String(k)); };
  Storage.prototype.removeItem = function(k){ _rem.call(this, k); if (this === LS) touch(String(k)); };

  /* ---------- muat Firebase ---------- */
  function loadJs(src){ return new Promise(function(ok, no){
    var s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = function(){ no(new Error('gagal memuat ' + src)); };
    document.head.appendChild(s);
  }); }
  var fbP = null;
  A.firebase = function(){
    if (fbP) return fbP;
    fbP = loadJs(AK + 'lib/firebase-app-compat.js')
      .then(function(){ return loadJs(AK + 'lib/firebase-auth-compat.js'); })
      .then(function(){ return loadJs(AK + 'lib/firebase-firestore-compat.js'); })
      .then(function(){
        if (!firebase.apps.length) firebase.initializeApp(CFG);
        A.auth = firebase.auth(); A.db = firebase.firestore();
        return firebase;
      });
    fbP.catch(function(){ fbP = null; });
    return fbP;
  };
  A.user = function(){ return A.firebase().then(function(){ return new Promise(function(ok){
    var un = A.auth.onAuthStateChanged(function(u){ un(); ok(u); });
  }); }); };

  /* profil users/{uid}; dibuat (pending) kalau belum ada.
     Admin dikenali oleh aturan Firestore (email pemilik), jadi email admin tidak perlu ditulis di config.js:
     kita coba jadikan 'admin' dulu - kalau ditolak aturan, berarti guru biasa. */
  function cobaAdmin(fn, gagal){ return fn().catch(function(e){ if (/permission/i.test((e && (e.code || e.message)) || '')) return gagal(); throw e; }); }
  A.profil = function(u, unit){
    var ref = A.db.collection('users').doc(u.uid), email = (u.email || '').toLowerCase();
    var bisaAdmin = ADMIN ? email === ADMIN : true;
    return ref.get().then(function(s){
      if (s.exists) {
        var d = s.data();
        if (d.role === 'pending' && bisaAdmin && PAGE === 'akun')
          return cobaAdmin(function(){ return ref.update({ role: 'admin' }).then(function(){ d.role = 'admin'; return d; }); },
                           function(){ return d; });
        return d;
      }
      var d2 = { nama: u.displayName || email, email: email, role: 'pending',
                 unit: unit || '', dibuat: firebase.firestore.FieldValue.serverTimestamp() };
      function buat(){ return ref.set(d2).then(function(){ return d2; }); }
      if (!bisaAdmin) return buat();
      return cobaAdmin(function(){ d2.role = 'admin'; return buat(); }, function(){ d2.role = 'pending'; return buat(); });
    }).then(function(d){
      var p = { uid: u.uid, email: email, nama: d.nama || email, role: d.role, unit: d.unit || '', foto: u.photoURL || '', t: Date.now() };
      setCache(p); return p;
    });
  };

  /* ---------- sinkron data (localStorage <-> userdata/{uid}) ---------- */
  var MAXV = 90000;
  function enc(k){ return encodeURIComponent(k).replace(/[.~!*'()]/g, function(c){ return '%' + c.charCodeAt(0).toString(16).toUpperCase(); }).replace(/%/g, '~'); }
  function dec(k){ try { return decodeURIComponent(k.replace(/~/g, '%')); } catch (e) { return null; } }
  var syncing = null;
  A.sync = function(){
    var p = cache();
    if (!p || !STAFF[p.role] || !navigator.onLine) return Promise.resolve(false);
    if (syncing) return syncing;
    syncing = A.firebase().then(function(){
      if (!A.auth.currentUser || A.auth.currentUser.uid !== p.uid) return false;
      var ref = A.db.collection('userdata').doc(p.uid);
      return ref.get().then(function(s){
        var R = s.exists ? s.data() : {}, rd = R.d || {}, rt = R.t || {};
        meta = jget(META_K, {});
        var keys = {}, i, k;
        for (i = 0; i < LS.length; i++) { k = LS.key(i); if (!skip(k)) keys[k] = 1; }
        for (k in rt) { var dk = dec(k); if (dk && !skip(dk)) keys[dk] = 1; }
        var upD = {}, upT = {}, n = 0, changed = 0;
        quiet = true;
        try {
          for (k in keys) {
            var e = enc(k), lv = rawGet(k), lt = meta[k] || (lv != null ? 1 : 0), r = rt[e] || 0;
            if (r > lt) {                                  // versi online lebih baru
              if (rd[e] == null) rawRem(k); else rawSet(k, rd[e]);
              meta[k] = r; changed++;
            } else if (lt > r) {                           // versi HP lebih baru
              if (lv != null && lv.length > MAXV) continue;  // terlalu besar, tetap di HP saja
              upD[e] = lv; upT[e] = lt; n++;
            }
          }
        } finally { quiet = false; }
        jset(META_K, meta);
        if (changed) try { window.dispatchEvent(new Event('arisa-sync')); } catch (e2) {}
        if (!n) return true;
        return ref.set({ d: upD, t: upT, upd: firebase.firestore.FieldValue.serverTimestamp() }, { merge: true }).then(function(){ return true; });
      });
    }).then(function(r){ syncing = null; jset('arisa.sync.last', Date.now()); return r; },
            function(e){ syncing = null; console.warn('sinkron gagal', e); return false; });
    return syncing;
  };

  /* ---------- absen terpusat: kirim riwayat Absen Guru ke Firestore ---------- */
  var scanning = false;
  A.absenScan = function(){
    var p = cache();
    if (scanning || !p || !STAFF[p.role] || !navigator.onLine) return;
    var hist = jget('ag.hist', []), sent = jget('arisa.absenSent', []);
    var todo = hist.filter(function(h){ return h && h.id && sent.indexOf(h.id) < 0; });
    if (!todo.length) return;
    scanning = true;
    A.firebase().then(function(){
      if (!A.auth.currentUser || A.auth.currentUser.uid !== p.uid) return;
      var b = A.db.batch(), col = A.db.collection('absen');
      todo.slice(0, 200).forEach(function(h){
        var r = {}; for (var k in h) if (h[k] !== undefined) r[k] = h[k];
        r.uid = p.uid; r.email = p.email; r.akun = p.nama;
        r.bulan = String(h.tgl || '').slice(0, 7);
        r.dikirim = firebase.firestore.FieldValue.serverTimestamp();
        b.set(col.doc(p.uid + '_' + h.id), r);
      });
      return b.commit().then(function(){
        sent = sent.concat(todo.map(function(h){ return h.id; })).slice(-400);
        jset('arisa.absenSent', sent);
      });
    }).catch(function(e){ console.warn('absen online gagal', e); })
      .then(function(){ scanning = false; });
  };
  window.addEventListener('online', function(){ A.sync(); A.absenScan(); });
  document.addEventListener('visibilitychange', function(){ if (document.visibilityState === 'hidden') A.sync(); });

  if (PAGE === 'akun') return;

  /* ---------- cek ulang akun di latar belakang ---------- */
  function boot(){
    if (!navigator.onLine) return;
    A.user().then(function(u){
      if (!u) { setCache(null); toLogin(); return; }
      return A.profil(u).then(function(p){
        if (!STAFF[p.role]) { toLogin(); return; }
        A.sync(); A.absenScan();
      });
    }).catch(function(e){ console.warn('cek akun ditunda', e); });
  }
  window.addEventListener('load', function(){ setTimeout(boot, 600); });

  /* tombol akun kecil di beranda */
  var home = ROOT + 'index.html', here = location.href.split(/[?#]/)[0];
  if (here === home || here === ROOT) {
    document.addEventListener('DOMContentLoaded', function(){
      var p = cache(); if (!p) return;
      var a = document.createElement('a');
      a.href = AK + 'index.html'; a.id = 'arisaAkunBtn';
      a.style.cssText = 'position:absolute;right:12px;top:calc(12px + env(safe-area-inset-top));z-index:2147482000;display:flex;align-items:center;gap:7px;' +
        'background:rgba(255,255,255,.16);color:#fff;text-decoration:none;border-radius:999px;padding:5px 12px 5px 5px;font:700 13px Nunito,system-ui,sans-serif;border:1px solid rgba(255,255,255,.25)';
      var ini = (p.nama || '?').trim().charAt(0).toUpperCase();
      a.innerHTML = '<span style="width:26px;height:26px;border-radius:50%;background:#F6B92B;color:#1E3A5F;display:grid;place-items:center;font-weight:800">' + ini + '</span>';
      var t = document.createElement('span'); t.textContent = (p.nama || '').split(' ')[0] || 'Akun'; a.appendChild(t);
      document.body.appendChild(a);
    });
  }
})();
