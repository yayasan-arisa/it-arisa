/* IT Arisa - slider gambar/pengumuman (dipakai di beranda & halaman masuk)
   Gambar diatur admin (Firestore: slide/* + pengaturan/banner), disimpan di HP (Cache Storage) dan
   hanya diunduh ulang bila admin mengubahnya. Foto tidak pernah terpotong: tampil utuh, sisi kosong
   diisi latar buram dari foto yang sama. Ukuran ideal: 1600 x 900 piksel (16:9). */
(function(){
  'use strict';
  var me = document.currentScript, ROOT = new URL('../', me.src).href;
  var APPS = { belajar: 'Belajar', bel: 'Bel Sekolah', absen: 'Absen Guru', timestamp: 'Timestamp', scanner: 'Scanner', dokumen: 'Dokumen' };
  var DEF = [
    { def: 1, judul: 'Selamat datang di IT Arisa', ket: 'Aplikasi sekolah TK, SD & SMP IT Arisa — semua kebutuhan guru dalam satu tempat.', art: 'img/logo.png', logo: 1, g: 'linear-gradient(135deg,#1E3A5F,#2E5E94 60%,#3B7BC0)' },
    { def: 1, judul: 'Absen guru tercatat otomatis', ket: 'Kirim izin lewat WhatsApp, rekap bulanan langsung siap untuk kepala sekolah.', art: 'img/absen.jpg', link: 'absen', g: 'linear-gradient(135deg,#0F6B3A,#1F8A4C 55%,#3DB36D)' },
    { def: 1, judul: 'Foto & video bercap waktu', ket: 'Timestamp menambahkan tanggal, jam, lokasi, dan peta ke setiap dokumentasi kegiatan.', art: 'img/timestamp.jpg', link: 'timestamp', g: 'linear-gradient(135deg,#B8610A,#E58A12 55%,#F6B92B)' },
    { def: 1, judul: 'Belajar sambil bermain', ket: 'Matematika, B. Indonesia, Pelajaran Islam, B. Inggris, dan IPA untuk TK, SD, SMP.', art: 'img/belajar.jpg', link: 'belajar', g: 'linear-gradient(135deg,#5B2A86,#7B3FB5 55%,#2E7DD7)' }];
  var AR = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>';
  var CSS = '' +
    '.bz{position:relative;border-radius:22px;overflow:hidden;box-shadow:0 18px 40px rgba(10,22,40,.28);aspect-ratio:16/9;width:100%;background:#16304F;touch-action:pan-y;user-select:none;-webkit-user-select:none;max-height:var(--bz-max,none)}' +
    '@media (max-width:600px){.bz{border-radius:18px}}' +
    '.bz-track{display:flex;height:100%;transition:transform .5s cubic-bezier(.2,.8,.2,1);will-change:transform}.bz-track.drag{transition:none}' +
    '.bz-sl{flex:0 0 100%;height:100%;position:relative;overflow:hidden;color:#fff;cursor:pointer}' +
    '.bz-bg{position:absolute;inset:-30px;width:calc(100% + 60px);height:calc(100% + 60px);object-fit:cover;filter:blur(22px) brightness(.7) saturate(1.2);pointer-events:none}' +
    '.bz-ph{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;pointer-events:none}' +
    '.bz-sh{position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,0) 45%,rgba(8,16,28,.8) 100%);pointer-events:none}' +
    '.bz-tx{position:absolute;left:0;right:0;bottom:0;padding:22px 26px 36px;font-family:Nunito,system-ui,sans-serif}' +
    '.bz-tx b{display:block;font:800 clamp(19px,4vw,32px)/1.12 "Baloo 2",system-ui;text-shadow:0 2px 12px rgba(0,0,0,.35)}' +
    '.bz-tx span{display:block;margin-top:6px;font-weight:700;font-size:clamp(13px,2vw,16px);opacity:.92;max-width:640px}' +
    '.bz-tx>b,.bz-tx>span:not(.bz-go){display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}' +
    '.bz-tx a.bz-go,.bz-tx span.bz-go{display:inline-flex;align-items:center;gap:6px;margin-top:12px;background:#F6B92B;color:#1E2A3A;border-radius:999px;padding:7px 14px;font-weight:800;font-size:13px;width:auto;opacity:1;text-decoration:none}' +
    '.bz-by{position:absolute;left:12px;top:12px;z-index:3;display:inline-flex;align-items:center;gap:6px;max-width:calc(100% - 24px);padding:3px 11px 3px 3px;border-radius:999px;background:rgba(6,12,22,.6);color:#fff;font:800 12px/1 Nunito,system-ui;pointer-events:none;box-shadow:0 2px 8px rgba(0,0,0,.25)}' +
    '.bz-by i{flex:none;width:22px;height:22px;border-radius:50%;background:#F6B92B;color:#1E2A3A;display:grid;place-items:center;font:800 11px "Baloo 2",system-ui;font-style:normal;overflow:hidden}' +
    '.bz-by i img{width:100%;height:100%;object-fit:cover}' +
    '.bz-by em{font-style:normal;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '@media (max-width:600px){.bz-by{left:8px;top:8px;font-size:11px}.bz-by i{width:18px;height:18px;font-size:10px}}' +
    '.bz-sl.def{background:var(--g)}' +
    '.bz-sl.def .bz-art{position:absolute;right:6%;top:50%;transform:translateY(-58%) rotate(-6deg);width:min(32%,220px);aspect-ratio:1;border-radius:28%;box-shadow:0 20px 40px rgba(0,0,0,.3);border:4px solid rgba(255,255,255,.85)}' +
    '.bz-sl.def .bz-art.logo{border:0;box-shadow:none;border-radius:0;transform:translateY(-58%);filter:drop-shadow(0 12px 24px rgba(0,0,0,.35));object-fit:contain}' +
    '.bz-sl.def .bz-tx{right:40%;top:0;display:flex;flex-direction:column;justify-content:center}' +
    '.bz-sl.def .bz-sh{background:radial-gradient(120% 120% at 100% 0%,rgba(255,255,255,.14),transparent 60%)}' +
    '.bz-bub{position:absolute;border-radius:50%;background:rgba(255,255,255,.08)}' +
    '.bz-nav{position:absolute;top:50%;transform:translateY(-50%);width:42px;height:42px;border:0;border-radius:50%;background:rgba(255,255,255,.9);color:#1E3A5F;display:grid;place-items:center;box-shadow:0 4px 14px rgba(0,0,0,.25);z-index:4;touch-action:manipulation;cursor:pointer;padding:0}' +
    '.bz-nav.p{left:12px}.bz-nav.n{right:12px}.bz-nav svg{width:20px;height:20px}' +
    '@media (max-width:600px){.bz-nav{width:32px;height:32px;top:auto;bottom:7px;transform:none}.bz-nav.p{left:10px}.bz-nav.n{right:10px}.bz-nav svg{width:16px;height:16px}.bz-dots{bottom:18px!important}.bz-tx{padding:16px 18px 48px}}' +
    '.bz-dots{position:absolute;left:56px;right:56px;bottom:12px;display:flex;justify-content:center;gap:6px;z-index:2;pointer-events:none}' +
    '.bz-dots button{pointer-events:auto;width:8px;height:8px;border:0;padding:0;border-radius:99px;background:rgba(255,255,255,.5);transition:width .3s,background .3s;cursor:pointer}' +
    '.bz-dots button.on{width:24px;background:#F6B92B}' +
    '.bz.one .bz-nav,.bz.one .bz-dots{display:none}' +
    '.bz-zoom{position:absolute;right:12px;top:12px;z-index:3;background:rgba(0,0,0,.45);color:#fff;border-radius:999px;padding:5px 10px;font:800 11px Nunito,system-ui;pointer-events:none;display:flex;gap:5px;align-items:center}' +
    '.bz-lb{position:fixed;inset:0;z-index:2147483600;background:rgba(6,12,22,.94);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:calc(56px + env(safe-area-inset-top)) 12px calc(20px + env(safe-area-inset-bottom));color:#fff;font-family:Nunito,system-ui,sans-serif}' +
    '.bz-lb img{max-width:100%;max-height:calc(100% - 90px);object-fit:contain;border-radius:10px;box-shadow:0 10px 40px rgba(0,0,0,.5)}' +
    '.bz-lb b{font:800 20px "Baloo 2",system-ui;margin-top:14px;text-align:center}.bz-lb p{margin:4px 0 0;opacity:.85;text-align:center;max-width:640px;font-weight:700}' +
    '.bz-lb .x{position:absolute;right:14px;top:calc(12px + env(safe-area-inset-top));width:42px;height:42px;border:0;border-radius:50%;background:rgba(255,255,255,.15);color:#fff;font-size:22px;cursor:pointer}' +
    '@media (prefers-reduced-motion:reduce){.bz-track{transition:none}}';

  function esc(s){ return String(s == null ? '' : s).replace(/[&<>"]/g, function(c){ return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var CK = 'arisa-banner', CU = 'banner.json';
  function fromCache(){ try { return caches.open(CK).then(function(c){ return c.match(CU); }).then(function(r){ return r ? r.json() : null; }).catch(function(){ return null; }); } catch (e) { return Promise.resolve(null); } }
  function toCache(d){ try { return caches.open(CK).then(function(c){ return c.put(CU, new Response(JSON.stringify(d), { headers: { 'Content-Type': 'application/json' } })); }).catch(function(){}); } catch (e) { return Promise.resolve(); } }

  /* ambil dari Firebase hanya bila versi berubah (gambar dari admin boleh dilihat publik) */
  var fresh = null, CEK_GAP = 15 * 60000;
  function refresh(){
    if (fresh) return fresh;
    var A = window.ArisaAkun;
    if (!A || !A.aktif || !navigator.onLine) return Promise.resolve(null);
    fresh = fromCache().then(function(cur){
      // hemat kuota: cek perubahan paling sering tiap 15 menit per HP
      var paksa = false; try { paksa = !!localStorage.getItem('arisa.banner.baru'); localStorage.removeItem('arisa.banner.baru'); } catch (e) {}
      var pc = A.cache && A.cache(), uid = (pc && pc.uid) || '';
      if (!paksa && cur && cur.cek && (cur.uid || '') === uid && Date.now() - cur.cek < CEK_GAP) return null;   // ganti akun -> cek ulang
      return A.firebase().then(function(){ return A.db.collection('pengaturan').doc('banner').get(); }).then(function(meta){
        var m = meta.exists ? meta.data() : { ver: 0, urutan: [] };
        var hari = m.galeri == null ? 30 : +m.galeri || 0;
        return slideAdmin(A, m, cur).then(function(d){
          return fotoGaleri(A, hari).then(function(gal){ d.gal = gal; }, function(e){ d.gal = (cur && cur.gal) || []; console.warn('banner galeri', e); })
            .then(function(){ return fotoDok(A, hari); }).then(function(dok){ d.dok = dok; }, function(e){ d.dok = (cur && cur.uid === uid && cur.dok) || []; console.warn('banner dokumentasi', e); })
            .then(function(){ d.cek = Date.now(); d.hari = hari; d.uid = uid; return toCache(d).then(function(){ return d; }); });
        });
      });
    }).catch(function(e){ console.warn('banner', e); return null; });
    return fresh;
  }

  /* foto baru di Galeri ikut tampil di banner selama `hari` hari sejak diunggah.
     Akun yang masuk: semua album. Belum masuk (halaman login, dilihat siapa saja): hanya album yang
     dicentang "orang tua bisa melihat" (publik), dan bila diketuk membuka halaman album publik. */
  function fotoGaleri(A, hari){
    var p = A.cache && A.cache();
    if (!hari) return Promise.resolve([]);
    var masuk = !!(p && A.BOLEH && A.BOLEH[p.role]);
    var batas = Date.now() - hari * 864e5;
    var q = masuk ? A.db.collection('galeri').where('upd', '>=', batas) : A.db.collection('galeri').where('publik', '==', true);
    return q.get().then(function(snap){
      var L = [];
      snap.docs.forEach(function(x){
        var a = x.data(); if (!masuk && !((a.upd || 0) >= batas)) return;
        var baru = (a.foto || []).filter(function(f){ return f && f.id && (f.t || 0) >= batas; });
        if (!baru.length) return;
        baru.sort(function(f, g){ return (g.t || 0) - (f.t || 0); });
        // foto pilihan untuk banner (dipilih di Galeri) > sampul > foto terbaru
        var pilih = (a.foto || []).filter(function(f){ return f && a.banner && f.id === a.banner; })[0] || baru.filter(function(f){ return f.id === a.sampul; })[0] || baru[0];
        L.push({ id: 'g_' + x.id, album: x.id, pub: !masuk, foto: pilih.id, oleh: pilih.nm || a.olehNama || '', judul: a.judul || 'Album baru', ket: a.ket || '', n: baru.length, tgl: a.tgl || '', t: baru[0].t, sampai: baru[0].t + hari * 864e5 });
      });
      L.sort(function(a, b){ return b.t - a.t; });
      return L.slice(0, 6);
    });
  }

  /* postingan Dokumentasi terbaru (akun yang masuk: guru, staf & murid; tidak untuk orang luar) — lengkap dengan nama & foto pemosting */
  function fotoDok(A, hari){
    var p = A.cache && A.cache();
    if (!hari || !p || !A.BOLEH || !A.BOLEH[p.role]) return Promise.resolve([]);
    var batas = Date.now() - hari * 864e5;
    return A.db.collection('dokumentasi').where('dibuatMs', '>=', batas).get().then(function(snap){
      var L = [];
      snap.docs.forEach(function(x){
        var a = x.data(), f = (a.foto || [])[0]; if (!f || !f.id || /^kiriman:/.test(f.id)) return;   // foto murid ikut banner setelah pindah ke Drive
        var foto = a.olehFoto || '';
        L.push({ id: 'd_' + x.id, post: x.id, foto: f.id, judul: a.judul || 'Dokumentasi', ket: a.ket || '', tgl: a.tgl || '', n: (a.foto || []).length,
          oleh: a.olehNama || '', olehFoto: foto.length < 60000 ? foto : '', t: a.dibuatMs || 0, sampai: (a.dibuatMs || 0) + hari * 864e5 });
      });
      L.sort(function(a, b){ return b.t - a.t; });
      return L.slice(0, 6);
    });
  }

  function slideAdmin(A, m, cur){
        if (cur && cur.ver === (m.ver || 0) && cur.bawaan === (m.bawaan !== false)) return Promise.resolve(cur);
        var ur = m.urutan || [];
        if (m.teks) {
          // gambar tidak pernah berubah setelah diunggah: hanya unduh gambar yang belum ada di HP
          var punya = {}; ((cur && cur.slides) || []).forEach(function(x){ if (x.id && x.img) punya[x.id] = x.img; });
          var ids = ur.filter(function(id){ return m.teks[id]; });
          return Promise.all(ids.map(function(id){
            return punya[id] ? punya[id] : A.db.collection('slide').doc(id).get().then(function(x){ return x.exists ? x.data().img : null; });
          })).then(function(imgs){
            var d = { ver: m.ver || 0, bawaan: m.bawaan !== false, slides: [] };
            ids.forEach(function(id, i){ if (imgs[i]) { var t = m.teks[id]; d.slides.push({ id: id, img: imgs[i], judul: t.judul || '', ket: t.ket || '', link: t.link || '' }); } });
            return d;
          });
        }
        return A.db.collection('slide').get().then(function(snap){   // format lama
          var all = {}; snap.docs.forEach(function(x){ all[x.id] = x.data(); });
          var ord = ur.filter(function(id){ return all[id]; }).concat(Object.keys(all).filter(function(id){ return ur.indexOf(id) < 0; }));
          return { ver: m.ver || 0, bawaan: m.bawaan !== false, slides: ord.map(function(id){ var x = all[id]; return { id: id, img: x.img, judul: x.judul || '', ket: x.ket || '', link: x.link || '' }; }) };
        });
  }
  var BLN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  function slideGaleri(g){
    var t = /^(\d{4})-(\d\d)-(\d\d)/.exec(g.tgl || '');
    return { id: g.id, gal: 1, img: 'https://drive.google.com/thumbnail?id=' + encodeURIComponent(g.foto) + '&sz=w1600',
      alt: 'https://lh3.googleusercontent.com/d/' + encodeURIComponent(g.foto) + '=w1600',
      judul: g.judul, ket: g.ket || (t ? (+t[3]) + ' ' + BLN[+t[2] - 1] + ' ' + t[1] : ''),
      href: (g.pub ? 'akun/album.html?a=' : 'galeri/index.html?a=') + encodeURIComponent(g.album), oleh: g.oleh || '', t: g.t || 0 };
  }
  function slideDok(g){
    var s = slideGaleri(g); s.href = 'dokumentasi/index.html'; s.olehFoto = g.olehFoto || ''; s.oleh = g.oleh || 'Guru'; return s;
  }
  function by(s){
    if (!s.oleh) return '';
    var ini = esc(s.oleh.trim().charAt(0).toUpperCase());
    return '<span class="bz-by"><i>' + (s.olehFoto ? '<img src="' + esc(s.olehFoto) + '" alt="" referrerpolicy="no-referrer">' : ini) + '</i><em>' + esc(s.oleh) + '</em></span>';
  }

  function mount(host, opt){
    opt = opt || {};
    if (!document.getElementById('bzCss')) { var st = document.createElement('style'); st.id = 'bzCss'; st.textContent = CSS; document.head.appendChild(st); }
    var DEFS = DEF.map(function(s){ var o = {}; for (var k in s) o[k] = s[k]; o.art = ROOT + s.art; return o; });
    host.classList.add('bz'); host.setAttribute('aria-roledescription', 'carousel');
    host.innerHTML = '<div class="bz-track"></div>' +
      '<button class="bz-nav p" aria-label="Sebelumnya"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></button>' +
      '<button class="bz-nav n" aria-label="Berikutnya"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg></button>' +
      '<div class="bz-dots"></div>';
    var track = host.querySelector('.bz-track'), dots = host.querySelector('.bz-dots');
    var SL = DEFS, idx = 0, timer = 0, sig = '', drag = null, moved = false;

    function render(){
      host.classList.toggle('one', SL.length < 2);
      track.innerHTML = SL.map(function(s, i){
        var go = s.href ? '' : (s.link && opt.link) ? '<span class="bz-go">Buka ' + esc(APPS[s.link] || 'aplikasi') + ' ' + AR + '</span>' : '';
        var lab = ' role="group" aria-label="' + (i + 1) + ' dari ' + SL.length + '"';
        if (s.def) return '<div class="bz-sl def" style="--g:' + s.g + '" data-i="' + i + '"' + lab + '><span class="bz-bub" style="width:180px;height:180px;left:-50px;bottom:-70px"></span><span class="bz-bub" style="width:90px;height:90px;left:42%;top:-30px"></span><div class="bz-sh"></div>' +
          '<img class="bz-art' + (s.logo ? ' logo' : '') + '" src="' + s.art + '" alt="" draggable="false"><div class="bz-tx"><b>' + esc(s.judul) + '</b><span>' + esc(s.ket) + '</span>' + go + '</div></div>';
        var tx = (s.judul || s.ket || go) ? '<div class="bz-sh"></div><div class="bz-tx">' + (s.judul ? '<b>' + esc(s.judul) + '</b>' : '') + (s.ket ? '<span>' + esc(s.ket) + '</span>' : '') + go + '</div>' : '';
        var oe = s.alt ? ' onerror="if(!this.dataset.c){this.dataset.c=1;this.src=\'' + s.alt + '\'}"' : '';
        return '<div class="bz-sl" data-i="' + i + '"' + lab + '><img class="bz-bg" src="' + s.img + '"' + oe + ' alt="" draggable="false"><img class="bz-ph" src="' + s.img + '"' + oe + ' alt="' + esc(s.judul) + '" draggable="false">' + by(s) + tx + '</div>';
      }).join('');
      dots.innerHTML = SL.map(function(s, i){ return '<button aria-label="Slide ' + (i + 1) + '" data-i="' + i + '"></button>'; }).join('');
      if (idx >= SL.length) idx = 0;
      show(idx, true); play();
    }
    function show(i, instant){
      idx = (i + SL.length) % SL.length;
      if (instant) track.classList.add('drag');
      track.style.transform = 'translateX(' + (-idx * 100) + '%)';
      if (instant) { void track.offsetWidth; track.classList.remove('drag'); }
      [].forEach.call(dots.children, function(d, k){ d.classList.toggle('on', k === idx); });
    }
    function play(){ clearInterval(timer); if (SL.length > 1) timer = setInterval(function(){ if (!document.hidden && !drag && !document.querySelector('.bz-lb')) show(idx + 1); }, 6000); }
    host.querySelector('.bz-nav.p').onclick = function(e){ e.stopPropagation(); show(idx - 1); play(); };
    host.querySelector('.bz-nav.n').onclick = function(e){ e.stopPropagation(); show(idx + 1); play(); };
    dots.onclick = function(e){ var b = e.target.closest('button'); if (b) { e.stopPropagation(); show(+b.dataset.i); play(); } };
    host.addEventListener('dragstart', function(e){ e.preventDefault(); });
    host.addEventListener('pointerdown', function(e){
      if (e.target.closest('.bz-nav,.bz-dots') || SL.length < 2) return;
      drag = { x: e.clientX, y: e.clientY, w: host.clientWidth, dx: 0, lock: 0 }; moved = false;
    });
    host.addEventListener('pointermove', function(e){
      if (!drag) return; var dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (!drag.lock) { if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return; drag.lock = Math.abs(dx) > Math.abs(dy) ? 1 : 2; if (drag.lock === 1) track.classList.add('drag'); }
      if (drag.lock !== 1) return; moved = true; drag.dx = dx;
      track.style.transform = 'translateX(calc(' + (-idx * 100) + '% + ' + dx + 'px))';
    });
    function end(){ if (!drag) return; var d = drag; drag = null; track.classList.remove('drag');
      if (d.lock === 1 && Math.abs(d.dx) > d.w * .18) show(idx + (d.dx < 0 ? 1 : -1)); else show(idx); play(); }
    addEventListener('pointerup', end); addEventListener('pointercancel', end); host.addEventListener('pointerleave', function(){ if (drag && !drag.lock) drag = null; });
    host.addEventListener('click', function(e){
      if (moved) { moved = false; return; }
      if (e.target.closest('.bz-nav,.bz-dots')) return;
      var s = SL[idx]; if (!s) return;
      if (s.href) { location.href = ROOT + s.href; return; }
      if (s.link && opt.link) { location.href = ROOT + s.link + '/index.html'; return; }
      if (s.img) lightbox(s);
    });
    document.addEventListener('visibilitychange', play);

    function lightbox(s){
      var lb = document.createElement('div'); lb.className = 'bz-lb';
      lb.innerHTML = '<button class="x" aria-label="Tutup">✕</button><img src="' + s.img + '" alt="">' + (s.judul ? '<b>' + esc(s.judul) + '</b>' : '') + (s.ket ? '<p>' + esc(s.ket) + '</p>' : '');
      lb.onclick = function(e){ if (e.target.tagName !== 'IMG') lb.remove(); };
      document.body.appendChild(lb);
    }
    function apply(d){
      if (!d || !Array.isArray(d.slides)) return;
      var now = Date.now(), gal = (d.gal || []).filter(function(g){ return g.sampai > now; }).map(slideGaleri);   // lewat masa tampil -> hilang
      // dokumentasi hanya untuk akun yang sedang masuk (bukan orang luar, bukan akun lain di HP yang sama)
      var A = window.ArisaAkun, pc = A && A.cache && A.cache();
      if (!(pc && A.BOLEH && A.BOLEH[pc.role])) gal = gal.filter(function(g){ return /album\.html/.test(g.href); });   // belum masuk: hanya album publik
      var bolehDok = !!(pc && A.BOLEH && A.BOLEH[pc.role] && (d.uid || '') === pc.uid);
      var dok = bolehDok ? (d.dok || []).filter(function(g){ return g.sampai > now; }).map(slideDok) : [];
      gal = dok.concat(gal).sort(function(a, b){ return (b.t || 0) - (a.t || 0); });
      var s = d.ver + '|' + d.slides.length + '|' + d.bawaan + '|' + gal.map(function(g){ return g.id + g.img; }).join(','); if (s === sig) return; sig = s;
      var mine = d.slides.concat(gal);
      SL = mine.length ? mine.concat(d.bawaan === false ? [] : DEFS) : DEFS;
      // foto saja tanpa tautan juga bisa diperbesar
      render();
    }
    render();
    fromCache().then(function(d){ if (d) apply(d); });
    var go = function(){ setTimeout(function(){ refresh().then(function(d){ if (d) apply(d); }); }, opt.delay || 700); };
    if (document.readyState === 'complete') go(); else addEventListener('load', go);
    return { show: show };
  }
  window.ArisaBanner = { mount: mount, refresh: refresh };
})();
