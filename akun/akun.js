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

  var STAFF = { guru: 1, kepsek: 1, admin: 1 };            // guru & pimpinan: semua modul
  var ADMIN_ROLE = { admin: 1, kepsek: 1 };                 // kepala sekolah punya hak admin
  var BOLEH = { guru: 1, kepsek: 1, admin: 1, murid: 1 };   // boleh masuk aplikasi (murid: hanya Belajar)
  var UNIT = ['Guru TK', 'Guru SD', 'Guru SMP', 'Kepala Sekolah TK', 'Kepala Sekolah SD', 'Kepala Sekolah SMP', 'Staf Tata Usaha', 'Pembina Pramuka', 'Staf Pramuka', 'Operator Sekolah', 'Yayasan',
              'Murid TK', 'Murid SD', 'Murid SMP'];
  function murid(unit){ return /^Murid /.test(unit || ''); }

  /* ---------- kelas murid: naik otomatis tiap tahun ajaran baru (mulai Juli) ----------
     tingkat: -1 = TK A, 0 = TK B, 1-6 = SD, 7-9 = SMP, >9 = lulus.
     Disimpan: kelas (tingkat saat daftar), rombel (huruf, mis. "A"), ta (tahun ajaran saat daftar). */
  function taKini(d){ d = d || new Date(); return d.getMonth() >= 6 ? d.getFullYear() : d.getFullYear() - 1; }
  function namaKelas(t, rb){ rb = String(rb || '').toUpperCase();
    return t <= -1 ? 'TK A' + (rb ? ' ' + rb : '') : t === 0 ? 'TK B' + (rb ? ' ' + rb : '') : t <= 9 ? t + rb : 'Lulus'; }
  function unitKelas(t){ return t <= 0 ? 'Murid TK' : t <= 6 ? 'Murid SD' : 'Murid SMP'; }
  function kelasKini(d){
    if (!d || d.kelas === undefined || d.kelas === null || d.kelas === '' || isNaN(+d.kelas)) return null;
    var t = Math.max(-1, +d.kelas + Math.max(0, taKini() - (+d.ta || taKini())));
    return { t: t, label: namaKelas(t, d.rombel), unit: unitKelas(t), lulus: t > 9 };
  }
  /* perkiraan tingkat dari tanggal lahir (umur pada 1 Juli tahun ajaran ini): 4 th = TK A, 5 = TK B, 6 = kelas 1 ... */
  function umur(lahir, pada){ var b = new Date(lahir + 'T00:00:00'), d = pada || new Date(); if (isNaN(b)) return null;
    var u = d.getFullYear() - b.getFullYear(); if (d.getMonth() < b.getMonth() || (d.getMonth() === b.getMonth() && d.getDate() < b.getDate())) u--; return u; }
  function kiraTingkat(lahir){ var u = umur(lahir, new Date(taKini(), 6, 1)); return u === null ? null : Math.max(-1, Math.min(10, u - 5)); }
  function jenjang(unit){ var m = /\b(TK|SD|SMP)\b/.exec(unit || ''); return m ? m[1] : ''; }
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
    aktif: !!CFG, root: ROOT, akun: AK, admin: ADMIN, STAFF: STAFF, BOLEH: BOLEH, ADMIN_ROLE: ADMIN_ROLE, unitMurid: murid,
    taKini: taKini, namaKelas: namaKelas, unitKelas: unitKelas, kelasKini: kelasKini, umur: umur, kiraTingkat: kiraTingkat,
    cache: cache, setCache: setCache, ready: null, UNIT: UNIT, jenjang: jenjang
  };
  if (!CFG) return;   // belum dikonfigurasi: aplikasi terbuka seperti biasa

  /* ---------- gerbang: hanya akun yang disetujui ---------- */
  function toLogin(kunci){
    document.documentElement.style.visibility = 'hidden';
    location.replace(AK + 'index.html?' + (kunci ? 'kunci=1&' : '') + 'next=' + encodeURIComponent(location.href));
  }
  /* kunci otomatis: kalau aplikasi tidak dipakai lebih dari 30 menit, kembali ke layar masuk
     (cukup tekan "Lanjutkan", tidak perlu memilih akun Google lagi) */
  var KUNCI_MENIT = 30, AKTIF_K = 'arisa.akun.aktif';
  function aktifT(){ return +(rawGet(AKTIF_K) || 0); }
  A.segar = function(){ rawSet(AKTIF_K, String(Date.now())); };
  function lewat(){ var t = aktifT(); return t && Date.now() - t > KUNCI_MENIT * 60000; }
  if (PAGE !== 'akun') {
    var c0 = cache();
    if (!c0 || !BOLEH[c0.role]) { toLogin(); return; }
    // akun murid hanya boleh membuka beranda, Belajar, Pramuka, Galeri & Dokumentasi (melihat saja) (melihat saja)
    if (c0.role === 'murid') {
      var rel0 = location.href.split(/[?#]/)[0].slice(ROOT.length);
      if (rel0 && rel0 !== 'index.html' && !/^(belajar|pramuka|galeri|dokumentasi)\/|^aktif\/murid\.html$/.test(rel0)) {
        document.documentElement.style.visibility = 'hidden'; location.replace(ROOT + 'index.html'); return;
      }
    }
    if (!aktifT()) A.segar();
    if (lewat()) { toLogin(true); return; }
    A.segar();
    var segarT = 0;
    ['pointerdown', 'keydown', 'touchstart', 'wheel'].forEach(function(ev){
      addEventListener(ev, function(){ var n = Date.now(); if (n - segarT > 20000) { segarT = n; A.segar(); } }, { passive: true, capture: true });
    });
    document.addEventListener('visibilitychange', function(){
      if (document.visibilityState === 'visible' && lewat()) toLogin(true);
    });
    setInterval(function(){ if (document.visibilityState === 'visible' && lewat()) toLogin(true); }, 60000);
  }

  /* ---------- catat perubahan localStorage (untuk sinkron) ---------- */
  function skip(k){
    return !k || /^(arisa\.(akun|sync|absen|verif|use|banner|galeri|lagu)|firebase|arisaInstallHide|__)/.test(k);
  }
  var laguT = 0;
  // Bel Sekolah: hanya admin yang boleh menambah / menghapus lagu
  if (PAGE !== 'akun' && /\/bel\//.test(location.pathname)) { var cb = cache(); if (!cb || !ADMIN_ROLE[cb.role]) document.documentElement.classList.add('bukan-admin'); }
  var META_K = 'arisa.sync.meta', meta = jget(META_K, {}), quiet = false, dirtyT = 0;
  function touch(k){
    if (quiet || skip(k)) return;
    meta[k] = Date.now(); jset(META_K, meta);
    // hemat kuota: unggah paling sering tiap 2 menit (murid tiap 10 menit); sisanya saat aplikasi ditutup/ditinggal
    var c = cache(), gap = (c && c.role === 'murid' ? 10 : 2) * 60000, last = +(rawGet('arisa.sync.last') || 0);
    clearTimeout(dirtyT); dirtyT = setTimeout(function(){ A.sync && A.sync(); }, Math.max(4000, last + gap - Date.now()));
    if (k === 'ag.hist') setTimeout(function(){ A.absenScan && A.absenScan(); }, 800);
    if (k === 'bel.data') { clearTimeout(laguT); laguT = setTimeout(function(){ A.laguSync && A.laguSync(); }, 2500); }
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
  /* daftar = {nama, unit} hanya saat pendaftaran pertama; tanpa itu, akun yang belum terdaftar menghasilkan null */
  A.profil = function(u, daftar){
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
      if (!daftar) return null;
      var dasar = murid(daftar.unit) ? 'murid' : 'pending';   // murid langsung aktif (hanya Belajar); guru menunggu persetujuan
      var d2 = { nama: String(daftar.nama || '').trim().slice(0, 60) || u.displayName || email, email: email, role: dasar,
                 unit: daftar.unit || '', dibuat: firebase.firestore.FieldValue.serverTimestamp() };
      if (dasar === 'murid') { d2.lahir = String(daftar.lahir || ''); d2.kelas = +daftar.kelas; d2.rombel = String(daftar.rombel || '').toUpperCase().slice(0, 3); d2.ta = taKini(); }
      function buat(){ return ref.set(d2).then(function(){ return d2; }); }
      if (!bisaAdmin) return buat();
      return cobaAdmin(function(){ d2.role = 'admin'; return buat(); }, function(){ d2.role = dasar; return buat(); });
    }).then(function(d){
      if (!d) return null;
      var p = { uid: u.uid, email: email, nama: d.nama || email, role: d.role, unit: d.unit || '', foto: d.foto || u.photoURL || '', fotoSendiri: !!d.foto, t: Date.now() };
      var k = d.role === 'murid' ? kelasKini(d) : null;
      if (k) { p.unit = k.unit; p.kelas = k.label; p.tingkat = k.t; p.lahir = d.lahir || ''; }
      setCache(p); return p;
    });
  };

  /* ---------- sinkron data (localStorage <-> userdata/{uid}) ---------- */
  var MAXV = 90000;
  function enc(k){ return encodeURIComponent(k).replace(/[.~!*'()]/g, function(c){ return '%' + c.charCodeAt(0).toString(16).toUpperCase(); }).replace(/%/g, '~'); }
  function dec(k){ try { return decodeURIComponent(k.replace(/~/g, '%')); } catch (e) { return null; } }
  var syncing = null;
  var PULL_GAP = 10 * 60000;   // unduh data online paling sering tiap 10 menit
  A.sync = function(force){
    var p = cache();
    if (!p || !BOLEH[p.role] || !navigator.onLine) return Promise.resolve(false);
    if (syncing) return syncing;
    var now = Date.now(), last = +(rawGet('arisa.sync.last') || 0), pull = +(rawGet('arisa.sync.pull') || 0);
    syncing = A.firebase().then(function(){
      if (!A.auth.currentUser || A.auth.currentUser.uid !== p.uid) return false;
      var ref = A.db.collection('userdata').doc(p.uid);
      if (!force && last && now - pull < PULL_GAP) {
        // baru saja diunduh: cukup unggah yang berubah sejak sinkron terakhir (tanpa membaca server)
        meta = jget(META_K, {});
        var uD = {}, uT = {}, m = 0, k2;
        for (k2 in meta) if (!skip(k2) && meta[k2] > last) {
          var v2 = rawGet(k2); if (v2 != null && v2.length > MAXV) continue;
          uD[enc(k2)] = v2; uT[enc(k2)] = meta[k2]; m++;
        }
        if (!m) return true;
        return ref.set({ d: uD, t: uT, upd: firebase.firestore.FieldValue.serverTimestamp() }, { merge: true }).then(function(){ return true; });
      }
      rawSet('arisa.sync.pull', String(now));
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
    }).then(function(r){ syncing = null; if (r) jset('arisa.sync.last', now); return r; },
            function(e){ syncing = null; console.warn('sinkron gagal', e); return false; });
    return syncing;
  };

  /* ---------- absen terpusat: kirim riwayat Absen Guru ke Firestore ---------- */
  var scanning = false;
  A.absenScan = function(){
    var p = cache();
    A.verifScan();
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

  /* ---------- kode keaslian pesan izin: verif/{kode} bisa dicek siapa saja lewat akun/cek.html ---------- */
  var KODE_CH = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  A.kodeBaru = function(){
    var a = new Uint8Array(8), k = ''; (window.crypto || window.msCrypto).getRandomValues(a);
    for (var i = 0; i < 8; i++) k += KODE_CH[a[i] % KODE_CH.length];
    return k;
  };
  A.kodeTampil = function(k){ return 'ARS-' + k.slice(0, 4) + '-' + k.slice(4); };
  A.linkCek = function(k){ return AK + 'cek.html?k=' + k; };
  var verifing = false;
  A.verifScan = function(){
    var p = cache();
    if (verifing || !p || !STAFF[p.role] || !navigator.onLine) return;
    var hist = jget('ag.hist', []), sent = jget('arisa.verifSent', []);
    var todo = hist.filter(function(h){ return h && h.kode && h.teks && sent.indexOf(h.kode) < 0; });
    if (!todo.length) return;
    verifing = true;
    A.firebase().then(function(){
      if (!A.auth.currentUser || A.auth.currentUser.uid !== p.uid) return;
      var b = A.db.batch(), col = A.db.collection('verif');
      todo.slice(0, 100).forEach(function(h){
        b.set(col.doc(h.kode), { kode: h.kode, uid: p.uid, email: p.email, akun: p.nama, unit: p.unit || '',
          nama: h.nama || '', jenjang: h.jenjang || '', tgl: h.tgl || '', hari: +h.hari || 1, alasan: h.alasan || '',
          teks: String(h.teks).slice(0, 4000), waktu: h.waktu || Date.now(), dibuat: firebase.firestore.FieldValue.serverTimestamp() });
      });
      return b.commit().then(function(){
        sent = sent.concat(todo.slice(0, 100).map(function(h){ return h.kode; })).slice(-400);
        jset('arisa.verifSent', sent);
      });
    }).catch(function(e){ console.warn('kode keaslian tertunda', e); })
      .then(function(){ verifing = false; });
  };

  /* ---------- catatan pemakaian modul (untuk laporan yayasan) ---------- */
  var HARI = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
  var USE_Q = 'arisa.use.queue', USE_C = 'arisa.use.cur';
  function pad(n){ return (n < 10 ? '0' : '') + n; }
  function tglLokal(t){ var d = new Date(t); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function perangkat(){ var u = navigator.userAgent;
    return /iPhone|iPad|iPod/.test(u) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1) ? 'iPhone/iPad'
      : /Android/.test(u) ? 'Android' : /Windows/.test(u) ? 'Windows' : /Mac/.test(u) ? 'Mac' : /Linux|CrOS/.test(u) ? 'Linux/Chromebook' : 'Lainnya'; }
  function antre(rec){ if (!rec || rec.detik < 10) return; var q = jget(USE_Q, {}); q[rec.id] = rec; jset(USE_Q, q); }
  var flushing = false;
  A.usageFlush = function(){
    var p = cache(), q = jget(USE_Q, {}), ids = Object.keys(q);
    if (flushing || !ids.length || !p || !BOLEH[p.role] || !navigator.onLine) return Promise.resolve();
    flushing = true;
    return A.firebase().then(function(){
      if (!A.auth.currentUser || A.auth.currentUser.uid !== p.uid) return;
      var b = A.db.batch(), b2 = null, fotoBaruM = '', col = A.db.collection('pemakaian'), done = ids.slice(0, 400);
      if (p.role === 'murid') {   // murid banyak: digabung jadi 1 catatan per hari per modul (hemat ruang & kuota)
        var g = {};
        done.forEach(function(id){ var r = q[id], key = r.tgl + '_' + r.modul.replace(/\W/g, '');
          var o = g[key] || (g[key] = { r: r, detik: 0, sesi: 0, mulai: r.mulai, selesai: r.selesai, bagian: [] });
          o.detik += r.detik; o.sesi++; o.mulai = Math.min(o.mulai, r.mulai); o.selesai = Math.max(o.selesai, r.selesai);
          (r.bagian || []).forEach(function(x){ if (o.bagian.indexOf(x) < 0) o.bagian.push(x); }); });
        var FV = firebase.firestore.FieldValue, hariK = jget('arisa.use.hari', {});
        Object.keys(g).forEach(function(key){ var o = g[key], r = o.r, first = hariK[key] || o.mulai;
          hariK[key] = Math.min(first, o.mulai);
          var d = { uid: p.uid, email: p.email, nama: p.nama, unit: p.unit || '', kelas: p.kelas || '',
            modul: r.modul, mulai: hariK[key], selesai: o.selesai, detik: FV.increment(o.detik), sesi: FV.increment(o.sesi),
            tgl: r.tgl, hari: r.hari, bulan: r.tgl.slice(0, 7), perangkat: r.perangkat, gabung: true };
          if (o.bagian.length) d.bagian = FV.arrayUnion.apply(FV, o.bagian);
          b.set(col.doc(p.uid + '_' + key), d, { merge: true });
        });
        // ringkasan bulanan per murid (untuk "Murid paling aktif"): 1 dokumen per murid per bulan
        var kls = p.kelas ? ((+p.tingkat > 0 ? 'Kelas ' : '') + p.kelas) : '', stm = {}; b2 = A.db.batch();
        done.forEach(function(id){ var r = q[id], bl = r.tgl.slice(0, 7), o = stm[bl] || (stm[bl] = { total: 0, m: {} });
          o.total += r.detik; o.m[r.modul] = (o.m[r.modul] || 0) + r.detik; });
        var fotoM = rawGet('arisa.use.foto') || '';
        Object.keys(stm).forEach(function(bl){ var o = stm[bl], m = {};
          Object.keys(o.m).forEach(function(k){ m[k] = FV.increment(o.m[k]); });
          var d = { uid: p.uid, nama: p.nama, unit: p.unit || '', kelas: kls, bulan: bl, total: FV.increment(o.total), m: m, upd: Date.now() };
          var fk = bl + '|' + (p.foto || '');
          if (fk !== fotoM) { d.foto = (p.foto || '').length < 60000 ? (p.foto || '') : ''; fotoBaruM = fk; }
          b2.set(A.db.collection('statmurid').doc(p.uid + '_' + bl), d, { merge: true });
        });
        var bt = tglLokal(Date.now() - 3 * 86400000);   // ingatan jam mulai harian cukup 3 hari
        Object.keys(hariK).forEach(function(k){ if (k.slice(0, 10) < bt) delete hariK[k]; });
        jset('arisa.use.hari', hariK);
      } else {
      // ringkasan bulanan per guru (untuk "Guru paling aktif" di beranda): 1 dokumen per guru per bulan
      var FV2 = firebase.firestore.FieldValue, st = {}; b2 = /^(Guru (TK|SD|SMP)|Staf Tata Usaha|Pembina Pramuka|Staf Pramuka)$/.test(p.unit || '') ? A.db.batch() : null;
      done.forEach(function(id){ var r = q[id], bl = r.tgl.slice(0, 7), o = st[bl] || (st[bl] = { total: 0, m: {} });
        o.total += r.detik; o.m[r.modul] = (o.m[r.modul] || 0) + r.detik; });
      var fotoK = rawGet('arisa.use.foto') || '', fotoBaru = '';   // foto ikut dikirim hanya saat berubah / bulan baru
      if (b2) Object.keys(st).forEach(function(bl){ var o = st[bl], m = {};
        Object.keys(o.m).forEach(function(k){ m[k] = FV2.increment(o.m[k]); });
        var d = { uid: p.uid, nama: p.nama, unit: p.unit || '', bulan: bl, total: FV2.increment(o.total), m: m, upd: Date.now() };
        var fk = bl + '|' + (p.foto || '');
        if (fk !== fotoK) { d.foto = (p.foto || '').length < 60000 ? (p.foto || '') : ''; fotoBaru = fk; }
        b2.set(A.db.collection('statistik').doc(p.uid + '_' + bl), d, { merge: true });
      });
      done.forEach(function(id){
        var r = q[id];
        b.set(col.doc(p.uid + '_' + id), { uid: p.uid, email: p.email, nama: p.nama, unit: p.unit || '', kelas: p.kelas || '',
          modul: r.modul, bagian: r.bagian || [], mulai: r.mulai, selesai: r.selesai, detik: r.detik,
          tgl: r.tgl, hari: r.hari, bulan: r.tgl.slice(0, 7), perangkat: r.perangkat });
      });
      }
      return b.commit().then(function(){
        var q2 = jget(USE_Q, {});
        done.forEach(function(id){ if (q2[id] && q2[id].detik === q[id].detik) delete q2[id]; });
        jset(USE_Q, q2);
        // statistik terpisah: kalau gagal (mis. aturan lama), catatan pemakaian tetap tersimpan
        if (b2) return b2.commit().then(function(){ if (fotoBaru || fotoBaruM) rawSet('arisa.use.foto', fotoBaru || fotoBaruM); }, function(e){ console.warn('statistik', e); });
      });
    }).catch(function(e){ console.warn('catatan pemakaian tertunda', e); })
      .then(function(){ flushing = false; });
  };
  window.addEventListener('online', function(){ A.sync(); A.absenScan(); A.usageFlush(); });
  document.addEventListener('visibilitychange', function(){
    if (document.visibilityState === 'hidden') { A.sync(); A.usageFlush(); } else A.absenScan();
  });

  /* "Guru paling aktif" bulan ini (beranda): dibaca dari statistik/{uid_bulan}, disimpan di HP 30 menit (hemat kuota) */
  var GURU_UNIT = /^(Guru (TK|SD|SMP)|Staf Tata Usaha|Pembina Pramuka|Staf Pramuka)$/;   // ikut peringkat Guru Aktif
  var DOK_POIN = 600;   // 1 posting dokumentasi = setara 10 menit memakai aplikasi
  function skor(d){ return (d.total || 0) + (d.dok || 0) * DOK_POIN; }
  A.DOK_POIN = DOK_POIN;
  /* catat posting dokumentasi (+1 / -1 saat dihapus) ke statistik bulan ini (ikut peringkat Guru Aktif) */
  A.catatDok = function(delta, ms){
    var p = cache(); if (!p || !STAFF[p.role] || !GURU_UNIT.test(p.unit || '')) return Promise.resolve();
    var bl = tglLokal(ms || Date.now()).slice(0, 7), FV = firebase.firestore.FieldValue;
    return A.db.collection('statistik').doc(p.uid + '_' + bl).set({ uid: p.uid, nama: p.nama, unit: p.unit || '', bulan: bl, dok: FV.increment(delta || 1), upd: Date.now() }, { merge: true })
      .then(function(){ rawRem('arisa.use.top3'); }, function(e){ console.warn('statistik dokumentasi', e); });
  };
  A.teraktif = function(paksa, bulan){
    var p = cache(); if (!p || !STAFF[p.role]) return Promise.resolve(null);
    var kini = tglLokal(Date.now()).slice(0, 7), bl = bulan || kini, c = bl === kini ? jget('arisa.use.top3', null) : null;
    if (!paksa && c && c.bulan === bl && Date.now() - c.t < 30 * 60000) return Promise.resolve(c);
    if (!navigator.onLine) return Promise.resolve(c);
    return A.firebase().then(function(){ return A.user(); }).then(function(u){
      if (!u) return c;
      return A.db.collection('statistik').where('bulan', '==', bl).get().then(function(snap){
        // guru & staf tata usaha; operator, kepala sekolah & yayasan tidak ikut peringkat
        var L = snap.docs.map(function(x){ return x.data(); }).filter(function(d){ return skor(d) >= 60 && GURU_UNIT.test(d.unit || ''); })
          .sort(function(a, b){ return skor(b) - skor(a); }).map(function(d){
            var m = d.m || {}, k = Object.keys(m).filter(function(x){ return m[x] > 0; }).sort(function(a, b){ return m[b] - m[a]; });
            return { uid: d.uid, nama: d.nama || '', unit: d.unit || '', foto: d.foto || '', total: d.total || 0, dok: d.dok || 0, skor: skor(d), mod: k.map(function(x){ return [x, m[x]]; }) };
          });
        var r = { bulan: bl, t: Date.now(), list: L };
        // yang disimpan di HP cukup juara 1 (lengkap dengan foto) + 10 besar tanpa foto
        if (bl === kini) jset('arisa.use.top3', { bulan: bl, t: r.t, n: L.length, list: L.slice(0, 10).map(function(g, i){ return i ? { uid: g.uid, nama: g.nama, unit: g.unit, foto: /^https?:/.test(g.foto) ? g.foto : '', total: g.total, dok: g.dok, skor: g.skor, mod: g.mod.slice(0, 3) } : g; }) });
        return r;
      });
    }).catch(function(e){ console.warn('teraktif', e); return c; });
  };

  /* "Murid paling aktif" bulan ini: dibaca dari statmurid/{uid_bulan}, disimpan di HP 30 menit */
  A.muridAktif = function(paksa, bulan){
    var p = cache(); if (!p || !BOLEH[p.role]) return Promise.resolve(null);
    var kini = tglLokal(Date.now()).slice(0, 7), bl = bulan || kini, c = bl === kini ? jget('arisa.use.mtop', null) : null;
    if (!paksa && c && c.bulan === bl && Date.now() - c.t < 30 * 60000) return Promise.resolve(c);
    if (!navigator.onLine) return Promise.resolve(c);
    return A.firebase().then(function(){ return A.user(); }).then(function(u){
      if (!u) return c;
      return A.db.collection('statmurid').where('bulan', '==', bl).get().then(function(snap){
        var L = snap.docs.map(function(x){ return x.data(); }).filter(function(d){ return (d.total || 0) >= 60 && /^Murid /.test(d.unit || ''); })
          .sort(function(a, b){ return b.total - a.total; }).map(function(d){
            var m = d.m || {}, k = Object.keys(m).filter(function(x){ return m[x] > 0; }).sort(function(a, b){ return m[b] - m[a]; });
            return { uid: d.uid, nama: d.nama || '', unit: d.unit || '', kelas: d.kelas || '', foto: d.foto || '', total: d.total, mod: k.map(function(x){ return [x, m[x]]; }) };
          });
        var r = { bulan: bl, t: Date.now(), list: L };
        if (bl === kini) jset('arisa.use.mtop', { bulan: bl, t: r.t, n: L.length, list: L.slice(0, 10).map(function(g, i){ return i ? { uid: g.uid, nama: g.nama, unit: g.unit, kelas: g.kelas, foto: /^https?:/.test(g.foto) ? g.foto : '', total: g.total, mod: g.mod.slice(0, 3) } : g; }) });
        return r;
      });
    }).catch(function(e){ console.warn('murid aktif', e); return c; });
  };

  if (PAGE === 'akun') return;


  /* lacak modul yang sedang dibuka: hanya waktu layar aktif & ada sentuhan dalam 5 menit terakhir */
  (function(){
    var rel = location.href.split(/[?#]/)[0].slice(ROOT.length), seg = rel.split('/')[0];
    var NAMA = { aktif: 'Guru Aktif', belajar: 'Belajar', bel: 'Bel Sekolah', absen: 'Absen Guru', timestamp: 'Timestamp', scanner: 'Scanner', dokumen: 'Dokumen', galeri: 'Galeri', pramuka: 'Pramuka', dokumentasi: 'Dokumentasi' };
    var modul = NAMA[seg]; if (!modul) return;
    var bagian = rel.indexOf('/') > 0 ? rel.slice(seg.length + 1).replace(/\.html$/, '').replace(/^index$/, '') : '';
    if (bagian === 'latih') { var qs = /[?&]m=(pai|ing|ipa)&j=(tk|sd|smp)\b/.exec(location.search); bagian = qs ? qs[1] + '-' + qs[2] : ''; }
    var IDLE = 5 * 60000, GAP = 3 * 60000, cur = null, tick = 0, lastAct = Date.now(), lastTick = 0;
    function simpan(){ if (cur) jset(USE_C, cur); }
    function tutup(c){ if (!c) return; antre({ id: c.id, modul: c.modul, bagian: c.bagian, mulai: c.mulai, selesai: c.last,
      detik: Math.round(c.ms / 1000), tgl: tglLokal(c.mulai), hari: HARI[new Date(c.mulai).getDay()], perangkat: perangkat() }); }
    function hitung(){
      var now = Date.now();
      if (cur && lastTick) { var dt = now - lastTick; if (dt > 0 && dt < 60000 && now - lastAct < IDLE) cur.ms += dt; cur.last = now; }
      lastTick = now; simpan();
    }
    function mulai(){
      var now = Date.now(), c = jget(USE_C, null);
      if (c && c.modul === modul && now - c.last < GAP && tglLokal(c.mulai) === tglLokal(now)) cur = c;   // lanjutkan sesi
      else { if (c) tutup(c); cur = { id: String(now), modul: modul, bagian: [], mulai: now, last: now, ms: 0 }; }
      if (bagian && cur.bagian.indexOf(bagian) < 0) cur.bagian.push(bagian);
      lastAct = now; lastTick = now; simpan();
      clearInterval(tick); tick = setInterval(hitung, 15000);
    }
    function jeda(){ if (!cur) return; hitung(); clearInterval(tick); lastTick = 0; tutup(cur); }
    ['pointerdown', 'keydown', 'wheel', 'touchstart'].forEach(function(ev){ addEventListener(ev, function(){ lastAct = Date.now(); }, { passive: true, capture: true }); });
    document.addEventListener('visibilitychange', function(){ document.visibilityState === 'hidden' ? jeda() : mulai(); }, true);
    addEventListener('pagehide', jeda, true);
    if (document.visibilityState !== 'hidden') mulai();
  })();

  /* ---------- simpan permanen: minta browser tidak menghapus data aplikasi saat ruang HP menipis ---------- */
  try { if (navigator.storage && navigator.storage.persist) navigator.storage.persisted().then(function(ok){ if (!ok) navigator.storage.persist(); }); } catch (e) {}

  /* ---------- lagu tambahan Bel Sekolah: disimpan di Google Drive (lewat skrip Galeri) ----------
     File lagu ada di IndexedDB 'bel-arisa' tiap perangkat. Hanya admin yang menambah lagu. */
  var MAKS_LAGU = 10 * 1024 * 1024;
  function belDB(){ return new Promise(function(ok, no){
    var r = indexedDB.open('bel-arisa', 1);
    r.onupgradeneeded = function(){ r.result.createObjectStore('snd'); };
    r.onsuccess = function(){ ok(r.result); }; r.onerror = function(){ no(r.error); };
  }); }
  function idb(db, mode, fn){ return new Promise(function(ok, no){
    var t = db.transaction('snd', mode), q = fn(t.objectStore('snd'));
    t.oncomplete = function(){ ok(q && q.result); }; t.onerror = function(){ no(t.error); };
  }); }
  function b64(blob){ return new Promise(function(ok){ var f = new FileReader(); f.onload = function(){ ok(String(f.result).split(',')[1] || ''); }; f.readAsDataURL(blob); }); }
  function dariB64(s, mime){ var bin = atob(s), n = bin.length, u = new Uint8Array(n); for (var i = 0; i < n; i++) u[i] = bin.charCodeAt(i); return new Blob([u], { type: mime || 'audio/mpeg' }); }
  function kabar(t){ try { var d = document.createElement('div'); d.textContent = t;
    d.style.cssText = 'position:fixed;left:50%;bottom:calc(76px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:2147483000;background:#14243A;color:#fff;padding:9px 15px;border-radius:12px;font:700 13px Nunito,system-ui,sans-serif;max-width:90vw;text-align:center;box-shadow:0 8px 20px rgba(0,0,0,.25)';
    document.body.appendChild(d); setTimeout(function(){ d.remove(); }, 3500); } catch (e) {} }
  A.galeriUrl = function(){
    var c = jget('arisa.galeri.url', null);
    if (c && Date.now() - c.t < 6 * 3600000) return Promise.resolve(c.url);
    return A.db.collection('pengaturan').doc('galeri').get().then(function(s){
      var u = s.exists && s.data().url || ''; jset('arisa.galeri.url', { url: u, t: Date.now() }); return u; });
  };
  A.gs = function(url, data){
    return A.auth.currentUser.getIdToken().then(function(tok){ data.token = tok;
      return fetch(url, { method: 'POST', body: JSON.stringify(data), redirect: 'follow' }); })
      .then(function(r){ return r.json(); }).then(function(j){ if (!j.ok) throw new Error(j.error || 'gagal'); return j; });
  };
  /* Daftar lagu bersama ada di pengaturan/lagu {daftar:[{id,name,dur,drive}]} - hanya admin yang mengubah.
     Setiap perangkat guru/staf menyamakan daftar lagu Bel-nya dengan daftar ini dan mengunduh file yang belum ada. */
  var laguJalan = false;
  A.laguSync = function(){
    var p = cache();
    if (laguJalan || !p || !STAFF[p.role] || !navigator.onLine || !window.indexedDB) return Promise.resolve();
    laguJalan = true;
    var admin = !!ADMIN_ROLE[p.role], url = '', db, ref, daftar = [], ubahDaftar = false, naik = 0, turun = 0;
    function ambil(id){ return idb(db, 'readonly', function(st){ return st.get(id); }); }
    return A.firebase().then(function(){
      if (!A.auth.currentUser) throw new Error('belum masuk');
      ref = A.db.collection('pengaturan').doc('lagu');
      return Promise.all([A.galeriUrl().catch(function(){ return ''; }), ref.get()]);
    }).then(function(r){
      url = r[0]; daftar = (r[1].exists && r[1].data().daftar) || [];
      return belDB();
    }).then(function(d){
      db = d;
      var D = jget('bel.data', {}); D.custom = D.custom || [];
      var lokal = {}, bersama = {}, langkah = Promise.resolve();
      D.custom.forEach(function(c){ lokal[c.id] = c; });
      daftar.forEach(function(x){ bersama[x.id] = x; });
      if (admin && url) {
        // lagu yang dihapus admin di Bel
        var hapus = jget('bel.laguHapus', []);
        hapus.forEach(function(id){ var x = bersama[id]; if (!x) return;
          daftar = daftar.filter(function(y){ return y.id !== id; }); delete bersama[id]; ubahDaftar = true;
          langkah = langkah.then(function(){ return A.gs(url, { aksi: 'lagu_hapus', id: x.drive }).catch(function(){}); }); });
        if (hapus.length) localStorage.removeItem('bel.laguHapus');
        // lagu baru / ganti nama dari admin
        D.custom.forEach(function(c){
          if (bersama[c.id]) { if (bersama[c.id].name !== c.name) { bersama[c.id].name = c.name; ubahDaftar = true; } return; }
          if (hapus.indexOf(c.id) >= 0) return;
          langkah = langkah.then(function(){ return ambil(c.id).then(function(blob){
            if (!blob || blob.size > MAKS_LAGU) return;
            return b64(blob).then(function(data){ return A.gs(url, { aksi: 'lagu_unggah', sid: c.id, nama: c.name || 'lagu', mime: blob.type || 'audio/mpeg', data: data }); })
              .then(function(j){ var x = { id: c.id, name: c.name || 'Lagu', dur: c.dur || 0, drive: j.id }; daftar.push(x); bersama[c.id] = x; ubahDaftar = true; naik++; });
          }).catch(function(e){ console.warn('unggah lagu', c.name, e); }); });
        });
      }
      return langkah.then(function(){
        // samakan daftar lagu Bel di perangkat ini dengan daftar bersama
        var ganti = false;
        daftar.forEach(function(x){
          var c = lokal[x.id];
          if (!c) { D.custom.push({ id: x.id, name: x.name, dur: x.dur || 0, path: '' }); ganti = true; }
          else if (!admin && c.name !== x.name) { c.name = x.name; ganti = true; }
        });
        if (!admin) {
          var sisa = D.custom.filter(function(c){ return bersama[c.id]; });
          if (sisa.length !== D.custom.length) { D.custom = sisa; ganti = true; }
        }
        if (ganti) { localStorage.setItem('bel.data', JSON.stringify(D)); try { window.dispatchEvent(new Event('arisa-bel')); } catch (e) {} }
        if (ubahDaftar) return ref.set({ daftar: daftar, upd: Date.now() });
      }).then(function(){
        // unduh file lagu yang belum ada di perangkat ini
        var unduh = Promise.resolve();
        if (url) daftar.forEach(function(x){ unduh = unduh.then(function(){ return ambil(x.id).then(function(blob){
          if (blob) return;
          return A.gs(url, { aksi: 'lagu_ambil', id: x.drive }).then(function(j){
            return idb(db, 'readwrite', function(st){ return st.put(dariB64(j.data, j.mime), x.id); }).then(function(){ turun++; }); });
        }).catch(function(e){ console.warn('unduh lagu', x.name, e); }); }); });
        return unduh;
      });
    }).then(function(){
      if (turun) { kabar(turun + ' lagu diunduh dari Google Drive ✓'); try { window.dispatchEvent(new Event('arisa-bel')); } catch (e) {} }
      else if (naik) kabar(naik + ' lagu disimpan ke Google Drive & dibagikan ke semua guru ✓');
    }).catch(function(e){ console.warn('lagu bel ditunda', e); })
      .then(function(){ laguJalan = false; if (db) db.close(); });
  };

  /* ---------- cek ulang akun di latar belakang ---------- */
  function boot(){
    if (!navigator.onLine) return;
    A.user().then(function(u){
      if (!u) { setCache(null); toLogin(); return; }
      var c = cache();
      var cek = c && c.uid === u.uid && Date.now() - (c.t || 0) < 10 * 60000 ? Promise.resolve(c) : A.profil(u);
      return cek.then(function(p){
        if (!p || !BOLEH[p.role]) { toLogin(); return; }
        var s0 = A.sync(); A.absenScan(); A.usageFlush();
        if (/\/bel\//.test(location.pathname)) Promise.resolve(s0).then(function(){ A.laguSync(); });
      });
    }).catch(function(e){ console.warn('cek akun ditunda', e); });
  }
  window.addEventListener('load', function(){ setTimeout(boot, 600); });

  /* menu Belajar untuk murid: jenjang sesuai kelasnya ditaruh paling atas & ditandai */
  if (/\/belajar\/(index\.html)?$/.test(location.pathname)) {
    document.addEventListener('DOMContentLoaded', function(){
      var p = cache(), lv = document.getElementById('levels');
      if (!p || p.role !== 'murid' || !lv || p.tingkat === undefined) return;
      var j = p.tingkat <= 0 ? 'tk' : p.tingkat <= 6 ? 'sd' : 'smp', busy = false;
      var st = document.createElement('style');
      st.textContent = '.card.kelasku{outline:3px solid #F6B92B;outline-offset:2px;position:relative}' +
        '.card.kelasku::after{content:attr(data-kelasku);position:absolute;top:8px;right:8px;background:#F6B92B;color:#1E2A3A;font:800 12px Nunito,system-ui,sans-serif;padding:3px 10px;border-radius:999px}';
      document.head.appendChild(st);
      function tandai(){ if (busy) return; busy = true;
        var c = lv.querySelector('.card[data-j="' + j + '"]');
        if (c) { c.classList.add('kelasku'); c.setAttribute('data-kelasku', 'Kelasmu · ' + (p.kelas || '')); if (lv.firstElementChild !== c) lv.insertBefore(c, lv.firstElementChild); }
        busy = false; }
      tandai(); new MutationObserver(tandai).observe(lv, { childList: true });
    });
  }

  /* tombol akun kecil di beranda */
  var home = ROOT + 'index.html', here = location.href.split(/[?#]/)[0];
  if (here === home || here === ROOT) {
    document.addEventListener('DOMContentLoaded', function(){
      var p = cache(); if (!p) return;
      var slot = document.getElementById('akunSlot');
      if (slot) {   // beranda baru punya tempat sendiri
        var i = document.createElement('i'), ini = (p.nama || '?').trim().charAt(0).toUpperCase();
        if (p.foto) { var im = new Image(); im.alt = ''; im.referrerPolicy = 'no-referrer'; im.style.cssText = 'width:100%;height:100%;object-fit:cover;border-radius:50%';
          im.onerror = function(){ i.textContent = ini; }; im.src = p.foto; i.appendChild(im); i.style.overflow = 'hidden'; } else i.textContent = ini;
        var sp = document.createElement('span'); sp.textContent = (p.nama || '').split(' ')[0] || 'Akun';
        slot.appendChild(i); slot.appendChild(sp); slot.hidden = false; return;
      }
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
