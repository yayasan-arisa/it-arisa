/* Kartu postingan Dokumentasi: dipakai di beranda (index.html) dan dokumentasi/index.html */
(function(){
  var G=window.ArisaGaleri,BL=['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
  var CSS=['.feed{display:flex;flex-direction:column;gap:14px;margin-top:14px}',
    '.post{background:var(--card);border-radius:18px;box-shadow:var(--sh);overflow:hidden}',
    '.ph{display:flex;align-items:center;gap:10px;padding:12px 14px 8px}',
    ".av{flex:none;width:42px;height:42px;border-radius:50%;background:var(--gold);color:#1E2A3A;display:grid;place-items:center;font:800 18px 'Baloo 2',system-ui;overflow:hidden}",
    '.av img{width:100%;height:100%;object-fit:cover}',
    '.who{flex:1;min-width:0;line-height:1.25}',
    '.who b{display:block;font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.who small{color:var(--mut);font-size:12px}',
    '.more{flex:none;border:0;background:none;color:var(--mut);width:36px;height:36px;border-radius:50%;font-size:20px;cursor:pointer}',
    '.more:hover{background:var(--soft)}',
    '.pt{padding:0 14px 10px}',
    ".pt h3{font:800 18px/1.2 'Baloo 2',system-ui;margin:0}",
    '.pt .meta{color:var(--mut);font-size:12.5px;margin-top:3px}',
    '.pt p{margin:6px 0 0;white-space:pre-wrap;font-size:14.5px}',
    '.pt p.cut{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:3;overflow:hidden}',
    '.pt .lagi{border:0;background:none;color:var(--teal);font:800 13px Nunito;padding:2px 0;cursor:pointer}',
    '.tag{display:inline-block;border-radius:999px;padding:1px 8px;font-size:11px;font-weight:800;margin-right:4px;background:rgba(14,124,134,.12);color:var(--teal)}',
    '@media (prefers-color-scheme: dark){.tag{background:rgba(255,255,255,.1);color:#9EE3E9}}',
    '.cl{display:grid;gap:3px;grid-template-columns:1fr 1fr}',
    '.cl button{position:relative;border:0;padding:0;background:rgba(127,140,160,.18);aspect-ratio:1;overflow:hidden;cursor:zoom-in}',
    '.cl button img{width:100%;height:100%;object-fit:cover;display:block}',
    '.cl.n1{grid-template-columns:1fr}.cl.n1 button{aspect-ratio:4/3}',
    '.cl.n3 button:first-child{grid-column:1/3;aspect-ratio:16/9}',
    ".cl button em{position:absolute;inset:0;background:rgba(6,12,22,.55);color:#fff;display:grid;place-items:center;font:800 26px 'Baloo 2',system-ui;font-style:normal}",
    '.pf{padding:9px 14px;color:var(--mut);font-size:13px;display:flex;gap:12px;align-items:center;min-height:38px}',
    '.pf button{border:0;background:none;color:inherit;font:inherit;padding:4px 0;cursor:pointer}.pf button:hover{text-decoration:underline}.pf .sp{flex:1}',
    '.ak{display:grid;grid-template-columns:1fr 1fr;border-top:1px solid var(--line);margin:0 10px;padding:4px 0}',
    '.ak .sk,.ak .km{display:flex;align-items:center;justify-content:center;gap:7px;width:100%;min-height:42px;padding:0;border-radius:10px;background:none;color:var(--mut);font-size:14px}',
    '.ak .sk:hover,.ak .km:hover{background:var(--soft)}.ak .sk.on{color:#D62A47}.ak .sk .h{flex:1;height:42px;justify-content:center;gap:7px;padding:0}.ak .sk .n{display:none}',
    '.komp{background:var(--card);border-radius:18px;box-shadow:var(--sh);padding:12px 12px 4px}',
    '.komp .a{display:flex;gap:10px;align-items:center;padding-bottom:10px}',
    '.komp .tulis{flex:1;min-width:0;text-align:left;border:0;border-radius:999px;background:var(--soft);color:var(--mut);font:700 15px Nunito,system-ui;padding:12px 16px;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.komp .b2{display:flex;border-top:1px solid var(--line)}',
    '.komp .b2 button,.komp .b2 a{flex:1;border:0;background:none;color:var(--mut);font:800 14px Nunito,system-ui;min-height:44px;cursor:pointer;border-radius:10px}.komp .b2 button:hover,.komp .b2 a:hover{background:var(--soft)}',
    '.mrd{display:inline-block;background:rgba(46,158,91,.15);color:#1F8A4C;border-radius:999px;padding:0 8px;font-size:11px;font-weight:800;margin-left:6px;vertical-align:1px}',
    '@media (prefers-color-scheme: dark){.mrd{color:#7ED7A0}}',
    '.komp .b2 a{display:flex;align-items:center;justify-content:center;text-decoration:none}.komp a.tulis{display:block;text-decoration:none}'].join('\n');
  var st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
  function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function tgl(s){var p=String(s||'').split('-');return p.length===3?(+p[2])+' '+BL[+p[1]-1]+' '+p[0]:''}
  function lalu(t){var d=(Date.now()-t)/1000;if(d<60)return 'baru saja';if(d<3600)return Math.floor(d/60)+' menit lalu';if(d<86400)return Math.floor(d/3600)+' jam lalu';if(d<7*86400)return Math.floor(d/86400)+' hari lalu';var x=new Date(t);return x.getDate()+' '+BL[x.getMonth()].slice(0,3)+' '+x.getFullYear()}
  function avatar(nama,foto){var i=esc((nama||'?').trim().charAt(0).toUpperCase());return '<span class="av">'+(foto?'<img src="'+esc(foto)+'" alt="" referrerpolicy="no-referrer" onerror="this.replaceWith(document.createTextNode(\''+i+'\'))">':i)+'</span>'}
  function kartu(A,p,menu){
    var el=document.createElement('article');el.className='post';el.dataset.id=p.id;
    var F=p.foto,ket=p.ket||'';
    el.innerHTML='<div class="ph">'+avatar(p.olehNama,p.olehFoto)+'<div class="who"><b>'+esc(p.olehNama||'Guru')+(p.olehPeran==='murid'?'<span class="mrd">Murid</span>':'')+'</b><small>'+esc(p.olehUnit||'')+(p.olehUnit?' · ':'')+lalu(p.dibuatMs||0)+'</small></div>'+(menu?'<button class="more" aria-label="Pilihan">⋯</button>':'')+'</div>'+
      '<div class="pt"><h3>'+esc(p.judul)+'</h3><div class="meta"><span class="tag">'+esc(p.unit||'Yayasan')+'</span>'+esc(tgl(p.tgl))+'</div>'+(ket?'<p class="'+(ket.length>180?'cut':'')+'">'+esc(ket)+'</p>'+(ket.length>180?'<button class="lagi">Selengkapnya</button>':''):'')+'</div>'+
      '<div class="cl n'+Math.min(F.length,4)+'"></div>'+
      '<div class="pf"><button type="button" class="js"></button><span class="sp"></span><button type="button" class="jk"></button><span>'+(p.n>0?F.length+' foto':'<span class="up">sedang diunggah…</span>')+'</span></div>'+(p.n>0?'<div class="ak"></div>':'');
    var cl=el.querySelector('.cl'),tampak=F.length===3?3:Math.min(F.length,4);
    F.slice(0,tampak).forEach(function(f,i){var b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Foto '+(i+1));
      b.appendChild(G.img(f.id,F.length===1||(F.length===3&&!i)?900:500));
      if(i===3&&F.length>4){var m=document.createElement('em');m.textContent='+'+(F.length-4);b.appendChild(m)}
      b.onclick=function(){G.lihat(F,i,{})};cl.appendChild(b)});
    if(!F.length)cl.remove();
    var js=el.querySelector('.js'),jk=el.querySelector('.jk');
    function hitung(){var s=Object.keys(p.suka||{}).length,k=p.nKomen||0;js.textContent=s?'❤️ '+s:'';js.hidden=!s;js.setAttribute('aria-label',s+' orang menyukai');jk.textContent=k?k+' komentar':'';jk.hidden=!k}
    hitung();
    if(p.n>0){var ak=el.querySelector('.ak'),sk=G.suka(A,'dokumentasi',p,hitung),km=G.komentar(A,'dokumentasi',p,hitung);ak.appendChild(sk);ak.appendChild(km);
      js.onclick=function(){sk.querySelector('.n').click()};jk.onclick=function(){km.click()}}
    var lg=el.querySelector('.lagi');if(lg)lg.onclick=function(){el.querySelector('.pt p').classList.remove('cut');lg.remove()};
    var mo=el.querySelector('.more');if(mo)mo.onclick=function(e){e.stopPropagation();menu(mo,p)};
    return el;
  }
  /* Posting murid langsung tayang dengan foto di Firestore (kiriman/{uid_0..2}, status "tayang").
     Setiap kali guru membuka aplikasi, fotonya dipindahkan ke Google Drive lalu kiriman sementaranya dihapus. */
  function hapusKiriman(A,b,id){var r=A.db.collection('kiriman').doc(id);for(var i=0;i<4;i++)b.delete(r.collection('foto').doc(String(i)));b.delete(r)}
  function pindah(A,url,selesai){
    var P=A.cache(),db=A.db;if(!url||!P||!A.STAFF[P.role])return Promise.resolve();
    return db.collection('kiriman').where('status','==','tayang').get().then(function(s){
      return s.docs.reduce(function(pr,x){return pr.then(function(){
        var k=x.data(),rk=db.collection('kiriman').doc(x.id),rp=db.collection('dokumentasi').doc(k.post),H=[];
        return rp.get().then(function(d){
          if(!d.exists||d.data().kir!==x.id){var b=db.batch();hapusKiriman(A,b,x.id);return b.commit()}
          return rk.collection('foto').get().then(function(fs){
            return fs.docs.reduce(function(q,f){return q.then(function(){var o=f.data();return A.gs(url,{aksi:'unggah',album:'dok_'+k.post,judul:'Dokumentasi - '+k.judul,nama:'murid-'+(+f.id+1)+'.jpg',mime:'image/jpeg',data:o.data}).then(function(j){H.push({id:j.id,w:o.w,h:o.h,t:Date.now()})})})},Promise.resolve())
          }).then(function(){if(!H.length)throw new Error('foto kosong');
            // transaksi: jangan sampai dua guru memindahkan kiriman yang sama
            return db.runTransaction(function(t){return t.get(rp).then(function(a){return t.get(rk).then(function(c){
              if(!a.exists||a.data().kir!==x.id||!c.exists||c.data().post!==k.post)throw new Error('sudah dipindahkan');
              t.update(rp,{foto:H,n:H.length,kir:'',upd:Date.now()});hapusKiriman(A,t,x.id)})})});
          }).then(function(){if(selesai)selesai(k.post,H)})
        }).catch(function(e){console.warn('pindah foto murid',e);H.forEach(function(h){A.gs(url,{aksi:'hapus',id:h.id}).catch(function(){})})})})},Promise.resolve());
    }).catch(function(e){console.warn('kiriman tayang',e)});
  }
  window.ArisaKartu={pindah:pindah,hapusKiriman:hapusKiriman,kartu:kartu,avatar:avatar,esc:esc,tgl:tgl,lalu:lalu};
})();
