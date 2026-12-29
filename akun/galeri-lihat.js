/* IT Arisa - tampilan foto galeri (dipakai galeri/index.html dan akun/album.html)
   Foto disimpan di Google Drive; ditampilkan lewat alamat gambar Drive. */
(function(){
  'use strict';
  var css = '' +
  '.gl-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(var(--gl-min,112px),1fr));gap:6px}' +
  '.gl-it{position:relative;aspect-ratio:1/1;border-radius:10px;overflow:hidden;background:rgba(127,140,160,.18);cursor:zoom-in;border:0;padding:0}' +
  '.gl-it img{width:100%;height:100%;object-fit:cover;display:block;opacity:0;transition:opacity .3s}' +
  '.gl-it img.ok{opacity:1}' +
  '.gl-it:focus-visible{outline:3px solid #F6B92B;outline-offset:2px}' +
  '.gl-box{position:fixed;inset:0;z-index:2147483000;background:#070D18;display:flex;flex-direction:column;color:#fff;font:700 14px Nunito,system-ui,sans-serif;touch-action:none}' +
  '.gl-top{display:flex;align-items:center;gap:8px;padding:calc(10px + env(safe-area-inset-top)) 12px 10px}' +
  '.gl-top .gl-n{flex:1;opacity:.85;white-space:nowrap;text-align:center}' +
  '.gl-b{border:0;background:rgba(255,255,255,.12);color:#fff;border-radius:999px;height:40px;min-width:40px;padding:0 14px;display:inline-flex;align-items:center;justify-content:center;gap:6px;font:800 13px Nunito,system-ui;cursor:pointer;text-decoration:none}' +
  '.gl-b:hover{background:rgba(255,255,255,.22)}' +
  '.gl-st{flex:1;position:relative;overflow:hidden}' +
  '.gl-st img{position:absolute;inset:0;margin:auto;max-width:100%;max-height:100%;object-fit:contain;transition:transform .25s;user-select:none;-webkit-user-drag:none}' +
  '.gl-ar{position:absolute;top:50%;transform:translateY(-50%);width:46px;height:46px;border-radius:50%;border:0;background:rgba(255,255,255,.16);color:#fff;cursor:pointer;display:grid;place-items:center;z-index:2}' +
  '.gl-ar.l{left:10px}.gl-ar.r{right:10px}' +
  '.gl-cap{padding:10px 16px calc(14px + env(safe-area-inset-bottom));font-size:13px;text-align:center;min-height:1em}' +
  '.gl-tx{opacity:.75}.gl-ext{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}.gl-ext:not(:empty){margin-top:10px}' +
  '.gl-spin{position:absolute;inset:0;margin:auto;width:36px;height:36px;border:4px solid rgba(255,255,255,.2);border-top-color:#fff;border-radius:50%;animation:glr 1s linear infinite}' +
  '@keyframes glr{to{transform:rotate(1turn)}}' +
  '@media (hover:none){.gl-ar{display:none}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function src(id, w){ return 'https://drive.google.com/thumbnail?id=' + encodeURIComponent(id) + '&sz=w' + (w || 400); }
  function cadangan(id, w){ return 'https://lh3.googleusercontent.com/d/' + encodeURIComponent(id) + '=w' + (w || 400); }
  function unduh(id){ return 'https://drive.google.com/uc?export=download&id=' + encodeURIComponent(id); }
  /* foto posting murid yang belum dipindahkan ke Drive: id "kiriman:<uid>_<0..2>:<0..3>" (isi di Firestore) */
  var FS = /^kiriman:([^:\/]+_[0-2]):([0-3])$/, simpan = {};
  function sementara(id){
    var m = FS.exec(id), A = window.ArisaAkun;
    return simpan[id] || (simpan[id] = A.db.collection('kiriman').doc(m[1]).collection('foto').doc(m[2]).get().then(function(s){
      if (!s.exists) throw new Error('foto sudah dipindahkan'); return 'data:image/jpeg;base64,' + s.data().data; }).catch(function(e){ delete simpan[id]; throw e; }));
  }
  function img(id, w, cls){
    var i = new Image(); i.alt = ''; i.loading = 'lazy'; i.decoding = 'async'; i.referrerPolicy = 'no-referrer';
    if (cls) i.className = cls;
    i.onload = function(){ i.classList.add('ok'); };
    i.onerror = function(){ if (!i.dataset.c) { i.dataset.c = 1; i.src = cadangan(id, w); } };
    if (FS.test(id)) { i.onerror = null; i.loading = 'eager'; sementara(id).then(function(d){ i.src = d; }, function(e){ console.warn('foto kiriman', e); }); return i; }
    i.src = src(id, w); return i;
  }
  var SVG = {
    x: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    l: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
    r: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>',
    d: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11m-5-5l5 5 5-5M5 20h14"/></svg>'
  };

  /* grid foto: fotos = [{id,...}], opt.buka(i) */
  function grid(host, fotos, opt){
    opt = opt || {};
    host.innerHTML = ''; host.classList.add('gl-grid');
    fotos.forEach(function(f, i){
      var b = document.createElement('button'); b.type = 'button'; b.className = 'gl-it'; b.setAttribute('aria-label', 'Foto ' + (i + 1));
      b.appendChild(img(f.id, 400));
      b.onclick = function(){ (opt.buka || function(k){ lihat(fotos, k, opt); })(i); };
      host.appendChild(b);
    });
  }

  /* layar penuh: geser kiri/kanan, panah, tombol unduh; opt.aksi(foto, i, tutup) -> [elemen tombol tambahan] */
  function lihat(fotos, i, opt){
    opt = opt || {};
    var box = document.createElement('div'); box.className = 'gl-box'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Foto');
    box.innerHTML = '<div class="gl-top"><button class="gl-b" data-k="x" aria-label="Tutup">' + SVG.x + '</button><span class="gl-n"></span>' +
      '<a class="gl-b" data-k="d" target="_blank" rel="noopener">' + SVG.d + 'Unduh</a></div>' +
      '<div class="gl-st"><div class="gl-spin"></div><button class="gl-ar l" aria-label="Sebelumnya">' + SVG.l + '</button><button class="gl-ar r" aria-label="Berikutnya">' + SVG.r + '</button></div>' +
      '<div class="gl-cap"><div class="gl-tx"></div><div class="gl-ext"></div></div>';
    document.body.appendChild(box);
    var stg = box.querySelector('.gl-st'), cur = null, sx = 0, dx = 0, down = false;
    var ov = document.documentElement.style.overflow; document.documentElement.style.overflow = 'hidden';
    function tutup(){ document.removeEventListener('keydown', key); window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up); document.documentElement.style.overflow = ov; box.remove(); if (opt.tutup) opt.tutup(); }
    function tampil(k){
      if (!fotos.length) { tutup(); return; }
      i = (k + fotos.length) % fotos.length; var f = fotos[i];
      if (cur) cur.remove();
      cur = img(f.id, 1600); cur.loading = 'eager'; cur.draggable = false; stg.insertBefore(cur, stg.firstChild.nextSibling);
      box.querySelector('.gl-n').textContent = (i + 1) + ' / ' + fotos.length;
      var dl = box.querySelector('[data-k="d"]'); dl.href = unduh(f.id); dl.style.visibility = FS.test(f.id) ? 'hidden' : '';
      box.querySelector('.gl-tx').textContent = f.nm ? 'Diunggah oleh ' + f.nm : '';
      var ext = box.querySelector('.gl-ext'); ext.innerHTML = '';
      if (opt.aksi) (opt.aksi(f, i, { tutup: tutup, segarkan: function(){ tampil(i); } }) || []).forEach(function(e){ ext.appendChild(e); });
      box.querySelectorAll('.gl-ar').forEach(function(a){ a.hidden = fotos.length < 2; });
    }
    function key(e){ if (e.key === 'Escape') tutup(); else if (e.key === 'ArrowLeft') tampil(i - 1); else if (e.key === 'ArrowRight') tampil(i + 1); }
    document.addEventListener('keydown', key);
    box.querySelector('[data-k="x"]').onclick = tutup;
    box.querySelector('.gl-ar.l').onclick = function(){ tampil(i - 1); };
    box.querySelector('.gl-ar.r').onclick = function(){ tampil(i + 1); };
    stg.addEventListener('pointerdown', function(e){ if (e.target.closest('.gl-ar')) return; down = true; sx = e.clientX; dx = 0; });
    function mv(e){ if (!down || !cur) return; dx = e.clientX - sx; cur.style.transition = 'none'; cur.style.transform = 'translateX(' + dx + 'px)'; }
    function up(){ if (!down) return; down = false; if (cur) { cur.style.transition = ''; cur.style.transform = ''; }
      if (Math.abs(dx) > 60 && fotos.length > 1) tampil(dx < 0 ? i + 1 : i - 1); }
    window.addEventListener('pointermove', mv); window.addEventListener('pointerup', up);
    tampil(i);
    return { tutup: tutup, tampil: tampil };
  }

  /* tombol suka (❤️): data disimpan di dokumen album/postingan sebagai suka: { uid: nama } */
  var cssSuka = '.sk{display:inline-flex;align-items:center;gap:2px;border-radius:999px;background:rgba(127,140,160,.12);font:800 13px Nunito,system-ui;color:inherit;overflow:hidden}' +
    '.sk button{border:0;background:none;color:inherit;font:inherit;cursor:pointer;padding:6px 6px 6px 11px;display:inline-flex;align-items:center;gap:5px}' +
    '.sk button.n{padding:6px 11px 6px 4px;opacity:.8}.sk button.n:hover{text-decoration:underline}' +
    '.sk.on{background:rgba(225,48,72,.12);color:#D62A47}.sk i{font-style:normal;font-size:16px;transition:transform .2s}.sk.pop i{transform:scale(1.35)}' +
    '.sk-who{position:fixed;inset:0;z-index:2147483300;background:rgba(6,12,22,.5);display:flex;align-items:flex-end;justify-content:center}' +
    '.sk-who div{background:#fff;color:#14243A;width:100%;max-width:420px;max-height:70vh;overflow:auto;border-radius:20px 20px 0 0;padding:16px 18px calc(16px + env(safe-area-inset-bottom));font:700 14px Nunito,system-ui}' +
    '.sk-who b{display:block;font:800 18px "Baloo 2",system-ui;margin-bottom:8px}.sk-who p{margin:0;padding:7px 0;border-bottom:1px solid #EEE}' +
    '@media (prefers-color-scheme: dark){.sk-who div{background:#16233A;color:#E9EFF6}.sk-who p{border-color:rgba(255,255,255,.1)}}';
  var st2 = document.createElement('style'); st2.textContent = cssSuka; document.head.appendChild(st2);
  function suka(A, koleksi, obj, ubah){
    var P = A.cache && A.cache(), uid = P && P.uid, el = document.createElement('span'); el.className = 'sk';
    el.innerHTML = '<button type="button" class="h"><i></i><span>Suka</span></button><button type="button" class="n"></button>';
    var bh = el.querySelector('.h'), bn = el.querySelector('.n'), sibuk = false;
    function n(){ return Object.keys(obj.suka || {}).length; }
    function tampil(){ var on = !!(uid && obj.suka && obj.suka[uid]), k = n();
      el.classList.toggle('on', on); bh.querySelector('i').textContent = on ? '❤️' : '🤍'; bh.setAttribute('aria-pressed', String(on));
      bh.setAttribute('aria-label', on ? 'Batal suka' : 'Suka'); bn.textContent = k ? String(k) : ''; bn.hidden = !k; bn.setAttribute('aria-label', k + ' orang menyukai'); if (ubah) ubah(); }
    bh.onclick = function(e){ e.stopPropagation(); if (!uid || sibuk) return;
      var FV = firebase.firestore.FieldValue, on = !!(obj.suka && obj.suka[uid]), nama = String(P.nama || 'Pengguna').slice(0, 60), d = {};
      obj.suka = Object.assign({}, obj.suka); if (on) delete obj.suka[uid]; else obj.suka[uid] = nama;
      d['suka.' + uid] = on ? FV.delete() : nama; sibuk = true; tampil();
      if (!on) { el.classList.add('pop'); setTimeout(function(){ el.classList.remove('pop'); }, 220); }
      A.db.collection(koleksi).doc(obj.id).update(d).catch(function(err){ console.warn('suka', err);
        obj.suka = Object.assign({}, obj.suka); if (on) obj.suka[uid] = nama; else delete obj.suka[uid]; tampil();
        alert(/permission/i.test(err && (err.code || err.message)) ? 'Belum bisa menyukai — minta admin memperbarui Rules Firestore.' : 'Gagal, periksa internet.'); })
        .then(function(){ sibuk = false; }); };
    bn.onclick = function(e){ e.stopPropagation(); var s = obj.suka || {}, L = Object.keys(s).map(function(k){ return s[k]; }).sort();
      var w = document.createElement('div'); w.className = 'sk-who';
      w.innerHTML = '<div><b>❤️ Disukai ' + L.length + ' orang</b>' + L.map(function(x){ return '<p>' + String(x).replace(/[&<>"]/g, function(c){ return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }) + '</p>'; }).join('') + '</div>';
      w.onclick = function(ev){ if (ev.target === w) w.remove(); }; document.body.appendChild(w); };
    tampil(); return el;
  }
  /* komentar: sub-koleksi {koleksi}/{id}/komentar, jumlah di field nKomen */
  var cssKom = '.km{display:inline-flex;align-items:center;gap:5px;border:0;border-radius:999px;background:rgba(127,140,160,.12);font:800 13px Nunito,system-ui;color:inherit;padding:6px 12px;cursor:pointer}' +
    '.km-sh{position:fixed;inset:0;z-index:2147483300;background:rgba(6,12,22,.5);display:flex;align-items:flex-end;justify-content:center}' +
    '.km-bx{background:#fff;color:#14243A;width:100%;max-width:520px;height:min(78vh,640px);border-radius:20px 20px 0 0;display:flex;flex-direction:column;font:700 14px Nunito,system-ui}' +
    '@media (min-width:600px){.km-sh{align-items:center}.km-bx{border-radius:20px}}' +
    '.km-hd{display:flex;align-items:center;padding:14px 16px 10px;border-bottom:1px solid #EEE}.km-hd b{flex:1;font:800 18px "Baloo 2",system-ui}' +
    '.km-hd button{border:0;background:#F1F3F6;border-radius:50%;width:34px;height:34px;font-size:16px;cursor:pointer;color:inherit}' +
    '.km-ls{flex:1;overflow:auto;padding:8px 16px}' +
    '.km-it{display:flex;gap:10px;padding:9px 0}.km-av{flex:none;width:34px;height:34px;border-radius:50%;background:#F6B92B;color:#1E2A3A;display:grid;place-items:center;font:800 15px "Baloo 2",system-ui;overflow:hidden}.km-av img{width:100%;height:100%;object-fit:cover}' +
    '.km-tx{flex:1;min-width:0;background:#F3F5F8;border-radius:4px 14px 14px 14px;padding:7px 11px}.km-tx b{font-size:13px}.km-tx small{color:#7A8799;font-size:11.5px;margin-left:6px}.km-tx p{margin:2px 0 0;white-space:pre-wrap;word-wrap:break-word}' +
    '.km-tx .del{border:0;background:none;color:#C0392B;font:800 11.5px Nunito;cursor:pointer;padding:0;margin-left:6px}' +
    '.km-kosong{text-align:center;color:#7A8799;padding:30px 10px}' +
    '.km-in{display:flex;gap:8px;padding:10px 12px calc(10px + env(safe-area-inset-bottom));border-top:1px solid #EEE}' +
    '.km-in textarea{flex:1;resize:none;height:44px;max-height:110px;border:2px solid #E3E7EC;border-radius:14px;padding:10px 12px;font:700 14px Nunito,system-ui;background:inherit;color:inherit}' +
    '.km-in button{flex:none;border:0;border-radius:14px;background:#0E7C86;color:#fff;font:800 14px Nunito;padding:0 16px;cursor:pointer}.km-in button:disabled{opacity:.5}' +
    '@media (prefers-color-scheme: dark){.km-bx{background:#16233A;color:#E9EFF6}.km-hd,.km-in{border-color:rgba(255,255,255,.1)}.km-hd button{background:rgba(255,255,255,.1)}.km-tx{background:rgba(255,255,255,.07)}.km-in textarea{border-color:rgba(255,255,255,.15)}}';
  var st3 = document.createElement('style'); st3.textContent = cssKom; document.head.appendChild(st3);
  function escK(x){ return String(x == null ? '' : x).replace(/[&<>"]/g, function(c){ return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function kapan(t){ var d = (Date.now() - t) / 1000; if (d < 60) return 'baru saja'; if (d < 3600) return Math.floor(d / 60) + ' mnt'; if (d < 86400) return Math.floor(d / 3600) + ' jam';
    if (d < 7 * 86400) return Math.floor(d / 86400) + ' hari'; var x = new Date(t); return x.getDate() + '/' + (x.getMonth() + 1) + '/' + x.getFullYear(); }
  function komentar(A, koleksi, obj, ubah){
    var P = A.cache && A.cache(), admin = !!(P && A.ADMIN_ROLE && A.ADMIN_ROLE[P.role]);
    var b = document.createElement('button'); b.type = 'button'; b.className = 'km';
    function tampil(){ var k = obj.nKomen || 0; b.innerHTML = '💬 ' + (k && !ubah ? k : 'Komentar'); b.setAttribute('aria-label', k + ' komentar'); if (ubah) ubah(); }
    b.onclick = function(e){ e.stopPropagation(); buka(); };
    function buka(){
      var ref = A.db.collection(koleksi).doc(obj.id), kol = ref.collection('komentar'), FV = firebase.firestore.FieldValue, L = [];
      var sh = document.createElement('div'); sh.className = 'km-sh';
      sh.innerHTML = '<div class="km-bx" role="dialog" aria-label="Komentar"><div class="km-hd"><b>💬 Komentar</b><button type="button" aria-label="Tutup">✕</button></div>' +
        '<div class="km-ls"><div class="km-kosong">Memuat…</div></div>' +
        (P ? '<div class="km-in"><textarea maxlength="500" placeholder="Tulis komentar…" aria-label="Tulis komentar"></textarea><button type="button">Kirim</button></div>' : '') + '</div>';
      document.body.appendChild(sh);
      var ls = sh.querySelector('.km-ls'), ta = sh.querySelector('textarea'), kirim = sh.querySelector('.km-in button');
      var tutup = function(){ sh.remove(); tampil(); };
      sh.querySelector('.km-hd button').onclick = tutup; sh.onclick = function(ev){ if (ev.target === sh) tutup(); };
      function daftar(){
        if (!L.length) { ls.innerHTML = '<div class="km-kosong">Belum ada komentar. Jadilah yang pertama!</div>'; return; }
        ls.innerHTML = L.map(function(c, i){ var ini = escK((c.nama || '?').trim().charAt(0).toUpperCase());
          return '<div class="km-it"><span class="km-av">' + (c.foto ? '<img src="' + escK(c.foto) + '" alt="" referrerpolicy="no-referrer">' : ini) + '</span><div class="km-tx"><b>' + escK(c.nama) + '</b><small>' + kapan(c.t || 0) + '</small>' +
            ((P && (c.uid === P.uid || admin)) ? '<button class="del" data-i="' + i + '">Hapus</button>' : '') + '<p>' + escK(c.teks) + '</p></div></div>'; }).join('');
        ls.scrollTop = ls.scrollHeight;
      }
      ls.onclick = function(ev){ var x = ev.target.closest('.del'); if (!x) return; var c = L[+x.dataset.i]; if (!c || !confirm('Hapus komentar ini?')) return;
        kol.doc(c.id).delete().then(function(){ L = L.filter(function(y){ return y !== c; }); obj.nKomen = L.length; daftar();
          return ref.update({ nKomen: FV.increment(-1) }); }).catch(function(err){ console.warn(err); alert('Gagal menghapus komentar.'); }); };
      kol.orderBy('t').limit(200).get().then(function(snap){ L = snap.docs.map(function(x){ var o = x.data(); o.id = x.id; return o; }); L.sort(function(a, c){ return (a.t || 0) - (c.t || 0); });
        if ((obj.nKomen || 0) !== L.length) obj.nKomen = L.length; daftar(); })
        .catch(function(err){ console.warn(err); ls.innerHTML = '<div class="km-kosong">' + (/permission/i.test(err && (err.code || err.message)) ? 'Komentar belum aktif — minta admin memperbarui Rules Firestore.' : 'Gagal memuat komentar.') + '</div>'; });
      if (kirim) kirim.onclick = function(){
        var t = ta.value.trim(); if (!t) return; kirim.disabled = true;
        var foto = (P.foto || ''), c = { uid: P.uid, nama: String(P.nama || 'Pengguna').slice(0, 60), teks: t.slice(0, 500), t: Date.now() };
        if (foto && foto.length < 60000) c.foto = foto;
        var d = kol.doc();
        d.set(c).then(function(){ c.id = d.id; L.push(c); obj.nKomen = L.length; ta.value = ''; daftar(); return ref.update({ nKomen: FV.increment(1) }); })
          .catch(function(err){ console.warn(err); alert(/permission/i.test(err && (err.code || err.message)) ? 'Komentar belum aktif — minta admin memperbarui Rules Firestore.' : 'Gagal mengirim, periksa internet.'); })
          .then(function(){ kirim.disabled = false; });
      };
      if (ta) ta.onkeydown = function(ev){ if (ev.key === 'Enter' && !ev.shiftKey && !('ontouchstart' in window)) { ev.preventDefault(); kirim.click(); } };
    }
    tampil(); return b;
  }
  window.ArisaGaleri = { grid: grid, lihat: lihat, src: src, unduh: unduh, img: img, suka: suka, komentar: komentar };
})();
