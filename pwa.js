/* IT Arisa - tambahan khusus web-app (iPhone/iPad/browser) */
(function(){
  var me=document.currentScript, base=new URL('./', me.src).href;
  var home=base+'index.html', isHome=location.href.split(/[?#]/)[0]===home || location.href.split(/[?#]/)[0]===base;
  var ios=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  var standalone=navigator.standalone===true||matchMedia('(display-mode: standalone)').matches;
  if('serviceWorker' in navigator && (location.protocol==='https:'||location.hostname==='localhost')){
    navigator.serviceWorker.register(base+'sw.js',{scope:base}).catch(function(){});
  }
  function css(t){var s=document.createElement('style');s.textContent=t;document.head.appendChild(s)}
  function ready(fn){document.readyState==='loading'?document.addEventListener('DOMContentLoaded',fn):fn()}
  ready(function(){
    /* tiap modul sudah punya tombol menu (⌂ / ←) sendiri, jadi tidak perlu tombol kembali tambahan */
    if(isHome && ios && !standalone){
      /* petunjuk pasang di layar utama iPhone */
      try{if(localStorage.getItem('arisaInstallHide'))return}catch(e){}
      css('#arisaInstall{position:fixed;left:12px;right:12px;bottom:calc(14px + env(safe-area-inset-bottom));z-index:2147483000;background:#1E3A5F;color:#fff;'+
          'border-radius:16px;padding:14px 44px 14px 16px;font:500 15px/1.4 -apple-system,system-ui,sans-serif;box-shadow:0 8px 28px rgba(0,0,0,.3)}'+
          '#arisaInstall b{color:#F6B92B}#arisaInstall button{position:absolute;right:8px;top:8px;width:30px;height:30px;border:0;border-radius:50%;background:rgba(255,255,255,.15);color:#fff;font-size:16px}');
      var d=document.createElement('div');d.id='arisaInstall';
      d.innerHTML='Pasang IT Arisa di iPhone: tekan tombol <b>Bagikan</b> '+
        '<svg width="16" height="18" viewBox="0 0 16 20" style="vertical-align:-3px" fill="none" stroke="#F6B92B" stroke-width="2"><path d="M8 13V2M4 5.5L8 1.5l4 4M3 9H1.5v9.5h13V9H13"/></svg>'+
        ' di bawah, lalu pilih <b>Tambah ke Layar Utama</b>.<button aria-label="Tutup">✕</button>';
      d.querySelector('button').onclick=function(){d.remove();try{localStorage.setItem('arisaInstallHide','1')}catch(e){}};
      document.body.appendChild(d);
    }
  });
})();
