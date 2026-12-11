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
  function img(id, w, cls){
    var i = new Image(); i.alt = ''; i.loading = 'lazy'; i.decoding = 'async'; i.referrerPolicy = 'no-referrer';
    if (cls) i.className = cls;
    i.onload = function(){ i.classList.add('ok'); };
    i.onerror = function(){ if (!i.dataset.c) { i.dataset.c = 1; i.src = cadangan(id, w); } };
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
      box.querySelector('[data-k="d"]').href = unduh(f.id);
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

  window.ArisaGaleri = { grid: grid, lihat: lihat, src: src, unduh: unduh, img: img };
})();
