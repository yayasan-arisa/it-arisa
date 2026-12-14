/* IT Arisa - tema libur akhir tahun & tahun baru (beranda)
   Aktif otomatis 14 Desember s.d. 2 Januari, lalu hilang sendiri.
   Kembang api tampil ±4 detik setiap beranda dibuka, lalu berhenti.
   Disesuaikan untuk sekolah Islam: tanpa simbol keagamaan (pohon natal, santa, lonceng, dsb.) —
   hanya langit malam, bintang, bulan sabit, kembang api, dan ajakan muhasabah.
   Tombol 🌙 di kepala beranda untuk menghidupkan / mematikan (tersimpan di HP ini). */
(function(){
  'use strict';
  var KEY = 'arisa.use.tema';
  var now = new Date(), m = now.getMonth(), d = now.getDate(), y = now.getFullYear();
  var aktif = (m === 11 && d >= 14) || (m === 0 && d <= 2);
  if (!aktif) return;
  var top = document.querySelector('.top'), bar = top && top.querySelector('.bar'), hello = top && top.querySelector('.hello');
  if (!top || !bar) return;
  var thBaru = m === 11 ? y + 1 : y;
  var fase = m === 0 ? 'baru' : d === 31 ? 'malam' : 'akhir';

  var css = '' +
    '.tema-btn{margin-left:auto;flex:none;width:40px;height:40px;border-radius:50%;border:1px solid rgba(255,255,255,.22);background:rgba(255,255,255,.12);color:#fff;font-size:19px;display:grid;place-items:center;cursor:pointer;backdrop-filter:blur(6px);transition:opacity .2s,transform .2s;padding:0}' +
    '.tema-btn:active{transform:scale(.92)}.tema-btn[aria-pressed="false"]{opacity:.55;filter:grayscale(.6)}' +
    '.tema-btn + .me{margin-left:8px}' +
    '@media (max-width:600px){.tema-btn{width:34px;height:34px;font-size:16px}}' +
    'body.tema .top{background:radial-gradient(120% 140% at 0% 0%,#24457A 0%,#142A4D 50%,#0B1830 100%)}' +
    'body.tema .top::before{background:radial-gradient(circle,rgba(246,185,43,.18),transparent 70%)}' +
    '.tema-cv{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:0}' +
    '.tema-bulan{position:absolute;top:calc(10px + env(safe-area-inset-top,0px));left:58%;width:34px;height:34px;border-radius:50%;box-shadow:9px -5px 0 0 #F8E6A6;transform:rotate(-20deg);filter:drop-shadow(0 0 10px rgba(248,230,166,.6));pointer-events:none;z-index:0}' +
    '.tema-msg{display:inline-flex;align-items:center;gap:6px;margin-top:8px;padding:5px 12px;border-radius:999px;background:rgba(246,185,43,.16);border:1px solid rgba(246,185,43,.4);color:#FCE3A0;font-weight:800;font-size:12.5px;line-height:1.3}' +
    '@media (max-width:600px){.tema-bulan{left:auto;right:42%;width:26px;height:26px;box-shadow:7px -4px 0 0 #F8E6A6}.tema-msg{font-size:11.5px}}' +
    '.tema-toast{position:fixed;left:50%;bottom:calc(20px + env(safe-area-inset-bottom));transform:translateX(-50%);background:#14243A;color:#fff;padding:10px 16px;border-radius:12px;z-index:2147483600;font:800 14px Nunito,system-ui;max-width:90vw;text-align:center}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var on = true; try { on = localStorage.getItem(KEY) !== 'off'; } catch (e) {}
  var btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'tema-btn'; btn.textContent = '🌙';
  btn.title = 'Tema akhir tahun'; btn.setAttribute('aria-label', 'Tema akhir tahun');
  bar.insertBefore(btn, document.getElementById('akunSlot'));

  var hariLagi = Math.ceil((new Date(thBaru, 0, 1) - new Date(y, m, d)) / 864e5);
  var PESAN = {
    akhir: '✨ Libur akhir tahun · ' + (hariLagi <= 7 ? 'Tahun Baru ' + thBaru + ' tinggal ' + hariLagi + ' hari' : 'Menuju Tahun Baru ' + thBaru),
    malam: '🎆 Yuk muhasabah akhir tahun ' + y + ' & berdoa',
    baru: '🎉 Selamat Tahun Baru ' + thBaru + ' · Semoga makin berkah, aamiin'
  };
  var el = {}, raf = 0, P = [], F = [], ctx = null, W = 0, H = 0, tFw = 0, fwSampai = 0, FW_LAMA = 4000;
  function kembangApi(){ fwSampai = performance.now() + FW_LAMA; tFw = 0; }
  var diam = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  function ukur(){ var r = top.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1);
    W = r.width; H = r.height; el.cv.width = W * dpr; el.cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
  function bintang(){ P = []; var n = Math.round(Math.min(70, W / 9));
    for (var i = 0; i < n; i++) P.push({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.4 + .4, v: Math.random() * .25 + .08, f: Math.random() * 6.28, jatuh: Math.random() < .45 }); }
  function ledak(){ var x = W * (.15 + Math.random() * .7), yy = H * (.15 + Math.random() * .35), w = ['#F6B92B', '#FFFFFF', '#7FD3FF', '#FF9E7A', '#B6F29B'][Math.floor(Math.random() * 5)];
    for (var i = 0; i < 48; i++) { var a = i / 48 * 6.283, s = 2 + Math.random() * 2.2; F.push({ x: x, y: yy, vx: Math.cos(a) * s, vy: Math.sin(a) * s, h: 1, w: w }); } }
  function gambar(t){
    ctx.clearRect(0, 0, W, H);
    for (var i = 0; i < P.length; i++) { var p = P[i];
      if (p.jatuh && !diam) { p.y += p.v; p.x += Math.sin((t / 1600) + p.f) * .15; if (p.y > H + 4) { p.y = -4; p.x = Math.random() * W; } }
      var a = .45 + .45 * Math.sin(t / 700 + p.f);
      ctx.globalAlpha = diam ? .7 : a; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill(); }
    if (!diam) {
      if (t < fwSampai && t - tFw > 380) { tFw = t; ledak(); }   // hanya beberapa detik setelah beranda dibuka
      for (var j = F.length - 1; j >= 0; j--) { var f = F[j]; f.x += f.vx; f.y += f.vy; f.vy += .025; f.vx *= .985; f.h -= .012;
        if (f.h <= 0) { F.splice(j, 1); continue; }
        ctx.globalAlpha = f.h; ctx.fillStyle = f.w; ctx.beginPath(); ctx.arc(f.x, f.y, 2.4, 0, 6.283); ctx.fill(); }
    }
    ctx.globalAlpha = 1;
    if (!diam) raf = requestAnimationFrame(gambar);
  }
  function mulai(){
    document.body.classList.add('tema');
    el.cv = document.createElement('canvas'); el.cv.className = 'tema-cv'; top.insertBefore(el.cv, top.firstChild);
    el.bl = document.createElement('div'); el.bl.className = 'tema-bulan'; top.insertBefore(el.bl, top.firstChild);
    if (hello) { el.msg = document.createElement('div'); el.msg.className = 'tema-msg'; el.msg.textContent = PESAN[fase]; var tx = hello.firstElementChild; (tx || hello).appendChild(el.msg); }
    ctx = el.cv.getContext('2d'); ukur(); bintang(); kembangApi(); raf = requestAnimationFrame(gambar);
  }
  function henti(){
    document.body.classList.remove('tema'); cancelAnimationFrame(raf);
    ['cv', 'bl', 'msg'].forEach(function(k){ if (el[k]) el[k].remove(); el[k] = null; }); F = [];
  }
  function atur(v){ on = v; btn.setAttribute('aria-pressed', String(v)); if (v) mulai(); else henti(); }
  function toast(t){ var x = document.createElement('div'); x.className = 'tema-toast'; x.textContent = t; document.body.appendChild(x); setTimeout(function(){ x.remove(); }, 2400); }
  btn.onclick = function(){ atur(!on); try { localStorage.setItem(KEY, on ? 'on' : 'off'); } catch (e) {} toast(on ? '🌙 Tema akhir tahun dinyalakan' : 'Tema akhir tahun dimatikan'); };
  addEventListener('resize', function(){ if (on && ctx) { ukur(); bintang(); } });
  document.addEventListener('visibilitychange', function(){ if (!on || diam) return; cancelAnimationFrame(raf); if (!document.hidden) { kembangApi(); raf = requestAnimationFrame(gambar); } });
  btn.setAttribute('aria-pressed', String(on)); if (on) mulai();
})();
