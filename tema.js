/* IT Arisa - tema salju libur akhir tahun & tahun baru (beranda, halaman masuk & profil)
   Aktif otomatis 14 Desember s.d. 2 Januari, lalu hilang sendiri.
   Kembang api tampil ±4 detik setiap beranda dibuka, lalu berhenti.
   Disesuaikan untuk sekolah Islam: tanpa simbol keagamaan (pohon natal, santa, lonceng, dsb.) —
   hanya langit malam, salju, bulan sabit, kembang api, dan ajakan muhasabah.
   Tombol 🌙 di kepala beranda untuk menghidupkan / mematikan (tersimpan di HP ini). */
(function(){
  'use strict';
  var KEY = 'arisa.use.tema';
  var now = new Date(), m = now.getMonth(), d = now.getDate(), y = now.getFullYear();
  var aktif = (m === 11 && d >= 14) || (m === 0 && d <= 2);
  if (!aktif) return;
  var top = document.querySelector('.top'), bar = top && top.querySelector('.bar'), hello = top && top.querySelector('.hello');
  var akun = !top && document.querySelector('.lay');   // halaman masuk / profil (akun/index.html)
  if (!(top && bar) && !akun) return;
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
    '.tema-salju{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:40}' +
    '.tema-timbun{position:absolute;left:0;right:0;bottom:-1px;height:26px;z-index:0;pointer-events:none;background:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 400 26%27 preserveAspectRatio=%27none%27%3E%3Cpath d=%27M0 14 Q25 2 50 12 T100 10 T150 13 T200 8 T250 12 T300 9 T350 13 T400 10 V26 H0Z%27 fill=%27%23F4F8FD%27/%3E%3C/svg%3E") bottom/100% 100% no-repeat}' +
    'body.tema .pin::before{content:"";position:absolute;left:0;right:0;top:0;height:13px;z-index:2;pointer-events:none;background:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 200 13%27 preserveAspectRatio=%27none%27%3E%3Cpath d=%27M0 0 H200 V5 Q190 12 178 7 T150 8 T120 6 T95 10 T70 6 T45 9 T22 6 T0 9Z%27 fill=%27%23DCEBFA%27/%3E%3C/svg%3E") top/100% 100% no-repeat;filter:drop-shadow(0 2px 2px rgba(80,120,170,.25))}' +
    '@media (prefers-color-scheme: dark){body.tema .pin::before{filter:drop-shadow(0 2px 2px rgba(0,0,0,.4))}}' +
    '.tema-salju.belakang{z-index:0}' +
    '.tema-bulan.tetap{position:fixed;left:auto;right:18%;top:calc(18px + env(safe-area-inset-top,0px));width:40px;height:40px;box-shadow:11px -6px 0 0 #F8E6A6}' +
    '.tema-timbun.tetap{position:fixed;height:46px;bottom:0;z-index:0;opacity:.95}' +
    '.tema-btn.tetap{position:fixed;right:max(14px,env(safe-area-inset-right));top:calc(12px + env(safe-area-inset-top,0px));z-index:45;margin:0}' +
    'body.tema .card{position:relative}' +
    'body.tema .card::before{content:"";position:absolute;left:16px;right:16px;top:-10px;height:18px;z-index:2;pointer-events:none;background:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 200 18%27 preserveAspectRatio=%27none%27%3E%3Cpath d=%27M0 18 Q4 9 14 10 Q22 2 36 7 Q48 0 62 6 Q76 1 90 7 Q104 2 118 6 Q132 0 146 7 Q160 2 172 8 Q190 5 196 12 Q200 15 200 18Z%27 fill=%27%23F4F8FD%27/%3E%3C/svg%3E") bottom/100% 100% no-repeat;filter:drop-shadow(0 -1px 2px rgba(0,0,0,.15))}' +
    'body.tema .head img{filter:drop-shadow(0 10px 22px rgba(0,0,0,.35)) drop-shadow(0 0 14px rgba(220,235,250,.35))}' +
    '.tema-logo{position:relative;display:inline-block;line-height:0;flex:none}' +
    '.tema-logo i{position:absolute;left:2%;width:96%;top:-12%;height:40%;background:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 100 40%27%3E%3Cdefs%3E%3ClinearGradient id=%27g%27 x1=%270%27 y1=%270%27 x2=%270%27 y2=%271%27%3E%3Cstop offset=%270%27 stop-color=%27%23fff%27/%3E%3Cstop offset=%271%27 stop-color=%27%23D8E8F8%27/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath d=%27M5 27 Q2 15 15 12 Q22 2 38 6 Q50 -1 62 5 Q79 1 86 12 Q99 15 95 27 Q92 34 86 29 Q83 38 77 30 Q70 35 64 29 Q57 40 50 30 Q43 35 37 29 Q31 38 25 30 Q18 35 13 29 Q8 33 5 27Z%27 fill=%27url(%23g)%27/%3E%3Ccircle cx=%2730%27 cy=%2713%27 r=%273%27 fill=%27%23fff%27 opacity=%27.9%27/%3E%3C/svg%3E") center/100% 100% no-repeat;filter:drop-shadow(0 2px 2px rgba(40,70,110,.35));pointer-events:none}' +
    '.tema-toast{position:fixed;left:50%;bottom:calc(20px + env(safe-area-inset-bottom));transform:translateX(-50%);background:#14243A;color:#fff;padding:10px 16px;border-radius:12px;z-index:2147483600;font:800 14px Nunito,system-ui;max-width:90vw;text-align:center}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var on = true; try { on = localStorage.getItem(KEY) !== 'off'; } catch (e) {}
  var btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'tema-btn'; btn.textContent = '❄️';
  btn.title = 'Tema salju akhir tahun'; btn.setAttribute('aria-label', 'Tema salju akhir tahun');
  if (top) bar.insertBefore(btn, document.getElementById('akunSlot'));
  else { btn.classList.add('tetap'); document.body.appendChild(btn); }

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
    for (var i = 0; i < n; i++) P.push({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.6 + .5, v: Math.random() * .35 + .15, f: Math.random() * 6.28, jatuh: Math.random() < .8 }); }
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
  /* salju turun di seluruh beranda (lapisan tipis di atas halaman, tidak menghalangi sentuhan) */
  var S = [], sctx = null, SW = 0, SH = 0, sraf = 0;
  function sUkur(){ var dpr = Math.min(2, window.devicePixelRatio || 1); SW = innerWidth; SH = innerHeight; el.sj.width = SW * dpr; el.sj.height = SH * dpr; sctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    S = []; var n = Math.round(Math.min(90, SW / 6));
    for (var i = 0; i < n; i++) S.push(keping(Math.random() * SH)); }
  function keping(yy){ var besar = Math.random() < .14; return { x: Math.random() * SW, y: yy == null ? -10 : yy, r: besar ? 7 + Math.random() * 5 : 1.2 + Math.random() * 2.4, v: besar ? .5 + Math.random() * .4 : .4 + Math.random() * .9, f: Math.random() * 6.28, a: .55 + Math.random() * .4, k: besar, rot: Math.random() * 6.28 }; }
  function bintangSalju(c, r){ c.beginPath(); for (var i = 0; i < 6; i++) { var a = i * Math.PI / 3; c.moveTo(0, 0); c.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      var bx = Math.cos(a) * r * .55, by = Math.sin(a) * r * .55; c.moveTo(bx, by); c.lineTo(bx + Math.cos(a + .7) * r * .3, by + Math.sin(a + .7) * r * .3); c.moveTo(bx, by); c.lineTo(bx + Math.cos(a - .7) * r * .3, by + Math.sin(a - .7) * r * .3); } c.stroke(); }
  function salju(t){
    sctx.clearRect(0, 0, SW, SH);
    for (var i = 0; i < S.length; i++) { var s = S[i];
      s.y += s.v; s.x += Math.sin(t / 1800 + s.f) * .35; s.rot += .004;
      if (s.y > SH + 12) { S[i] = keping(); continue; }
      sctx.globalAlpha = s.a;
      if (s.k) { sctx.save(); sctx.translate(s.x, s.y); sctx.rotate(s.rot); sctx.strokeStyle = '#fff'; sctx.lineWidth = 1.3; sctx.lineCap = 'round';
        sctx.shadowColor = 'rgba(90,130,180,.55)'; sctx.shadowBlur = 3; bintangSalju(sctx, s.r); sctx.restore(); }
      else { sctx.fillStyle = '#fff'; sctx.shadowColor = 'rgba(90,130,180,.5)'; sctx.shadowBlur = 2; sctx.beginPath(); sctx.arc(s.x, s.y, s.r, 0, 6.283); sctx.fill(); sctx.shadowBlur = 0; }
    }
    sctx.globalAlpha = 1; sraf = requestAnimationFrame(salju);
  }
  /* logo IT Arisa tertutup salju */
  function logoSalju(pasang){
    var im = top ? bar.querySelector('img') : document.querySelector('.head img');
    if (!im) return;
    var w = im.parentNode.classList && im.parentNode.classList.contains('tema-logo') ? im.parentNode : null;
    if (pasang && !w) { w = document.createElement('span'); w.className = 'tema-logo'; im.parentNode.insertBefore(w, im); w.appendChild(im); w.appendChild(document.createElement('i')); }
    if (!pasang && w) { w.parentNode.insertBefore(im, w); w.remove(); }
  }
  function mulai(){
    document.body.classList.add('tema'); logoSalju(true);
    if (!top) {   // halaman masuk / profil: salju di belakang kartu, bulan sabit & timbunan salju
      el.bl = document.createElement('div'); el.bl.className = 'tema-bulan tetap'; document.body.appendChild(el.bl);
      el.tb = document.createElement('div'); el.tb.className = 'tema-timbun tetap'; document.body.appendChild(el.tb);
      if (!diam) { el.sj = document.createElement('canvas'); el.sj.className = 'tema-salju belakang'; el.sj.setAttribute('aria-hidden', 'true'); document.body.appendChild(el.sj);
        sctx = el.sj.getContext('2d'); sUkur(); sraf = requestAnimationFrame(salju); }
      return;
    }
    el.cv = document.createElement('canvas'); el.cv.className = 'tema-cv'; top.insertBefore(el.cv, top.firstChild);
    el.bl = document.createElement('div'); el.bl.className = 'tema-bulan'; top.insertBefore(el.bl, top.firstChild);
    if (hello) { el.msg = document.createElement('div'); el.msg.className = 'tema-msg'; el.msg.textContent = PESAN[fase]; var tx = hello.firstElementChild; (tx || hello).appendChild(el.msg); }
    el.tb = document.createElement('div'); el.tb.className = 'tema-timbun'; top.appendChild(el.tb);
    ctx = el.cv.getContext('2d'); ukur(); bintang(); kembangApi(); raf = requestAnimationFrame(gambar);
    if (!diam) { el.sj = document.createElement('canvas'); el.sj.className = 'tema-salju'; el.sj.setAttribute('aria-hidden', 'true'); document.body.appendChild(el.sj);
      sctx = el.sj.getContext('2d'); sUkur(); sraf = requestAnimationFrame(salju); }
  }
  function henti(){
    document.body.classList.remove('tema'); logoSalju(false); cancelAnimationFrame(raf); ctx = null; cancelAnimationFrame(sraf);
    ['cv', 'bl', 'msg', 'tb', 'sj'].forEach(function(k){ if (el[k]) el[k].remove(); el[k] = null; }); F = [];
  }
  function atur(v){ on = v; btn.setAttribute('aria-pressed', String(v)); if (v) mulai(); else henti(); }
  function toast(t){ var x = document.createElement('div'); x.className = 'tema-toast'; x.textContent = t; document.body.appendChild(x); setTimeout(function(){ x.remove(); }, 2400); }
  btn.onclick = function(){ atur(!on); try { localStorage.setItem(KEY, on ? 'on' : 'off'); } catch (e) {} toast(on ? '❄️ Tema salju dinyalakan' : 'Tema salju dimatikan'); };
  addEventListener('resize', function(){ if (!on) return; if (ctx) { ukur(); bintang(); } if (el.sj) sUkur(); });
  document.addEventListener('visibilitychange', function(){ if (!on || diam) return; cancelAnimationFrame(raf); cancelAnimationFrame(sraf); if (!document.hidden) { if (ctx) { kembangApi(); raf = requestAnimationFrame(gambar); } if (el.sj) sraf = requestAnimationFrame(salju); } });
  btn.setAttribute('aria-pressed', String(on)); if (on) mulai();
})();
