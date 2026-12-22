/* Materi Keterampilan Pramuka (lanjutan): tali-menali & ikatan, pionering.
   Gambar simpul: Encyclopaedia Britannica (1911) dan Scouting for Girls (1920), domain publik, dari Wikimedia Commons. */
(function(){
'use strict';
var T=window.PramukaTeknik,sub=T.sub,esc=T.esc;
function svg(w,h,isi,lb){return '<svg viewBox="0 0 '+w+' '+h+'" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="'+esc(lb)+'">'+isi+'</svg>'}
function ol(a){return '<ol>'+a.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ol>'}
function simpul(n,g,guna,cara){return '<div class="sp"><h4>'+n+'</h4>'+(g?'<div class="fg">'+g.map(function(f){return f.charAt(0)==='<'?f:'<img src="../img/simpul/'+f+'" alt="Gambar '+esc(n)+'" loading="lazy">'}).join('')+'</div>':'')+'<p><b>Kegunaan:</b> '+guna+'</p>'+ol(cara)+'</div>'}

/* ---------- tali-menali ---------- */
/* simpul delapan: empat silangan, bergantian di atas dan di bawah */
var DELAPAN=(function(){var S=['M100 234C100 212 100 196 95 168','M95 169C90 138 112 122 128 102','M127 103C152 74 150 38 118 24','M119 24C84 10 38 40 63 92','M62 91C72 112 104 118 118 138','M117 137C142 168 128 194 98 192C78 190 66 178 55 162','M56 163C22 118 26 72 62 62C74 58 84 57 96 56','M95 56C124 53 150 52 188 50'];
 function g(i){return '<path d="'+S[i]+'" stroke="#5a4320" stroke-width="13"/><path d="'+S[i]+'" stroke="#f0dfb4" stroke-width="8.5"/>'}
 return '<svg viewBox="0 0 200 240" fill="none" role="img" aria-label="Gambar Simpul delapan">'+[1,3,5,7,0,2,4,6].map(g).join('')+'</svg>'})();
var ISI_TALI='<p>Empat istilah yang perlu dibedakan:</p><table><tr><th>Istilah</th><th>Arti</th></tr><tr><td><b>Tali</b></td><td>Bendanya</td></tr><tr><td><b>Simpul</b></td><td>Hubungan tali dengan tali</td></tr><tr><td><b>Ikatan</b></td><td>Hubungan tali dengan kayu, tongkat, atau tiang</td></tr><tr><td><b>Jerat</b></td><td>Lilitan tali pada benda yang bisa dikencangkan atau dilepas</td></tr></table>'+
 '<div class="tip">💡 Setiap simpul yang baik itu <b>mudah dibuat, kuat menahan beban, dan mudah dilepas</b>. Berlatihlah dengan tali sepanjang 2 meter setebal kelingking.</div>'+
 sub('Menyambung tali',
  simpul('Simpul mati',['mati.jpg'],'Menyambung dua tali yang sama besar dan tidak licin, atau mengikat perban.',['Pegang satu ujung tali di tiap tangan.','Silangkan ujung <b>kanan di atas kiri</b>, lalu lilitkan sekali.','Silangkan ujung <b>kiri di atas kanan</b>, lalu lilitkan sekali.','Tarik kedua sisi. Kedua ujung pendek harus berada di sisi yang sama.'])+
  simpul('Simpul anyam',['anyam.jpg'],'Menyambung dua tali yang tidak sama besar dan kering.',['Lipat ujung tali besar menjadi lengkungan.','Masukkan ujung tali kecil dari bawah lengkungan.','Lingkarkan tali kecil di belakang lengkungan.','Selipkan ujungnya di bawah tali kecil itu sendiri, lalu kencangkan.'])+
  simpul('Simpul anyam berganda',null,'Menyambung dua tali yang tidak sama besar dan basah atau licin.',['Buat seperti simpul anyam.','Lingkarkan tali kecil <b>sekali lagi</b> di belakang lengkungan.','Selipkan lagi di bawah tali kecil, lalu kencangkan.'])+
  simpul('Simpul kembar (nelayan)',['kembar.png'],'Menyambung dua tali yang sama besar dan licin atau basah.',['Letakkan kedua tali sejajar dengan ujung berlawanan arah.','Ikatkan ujung tali pertama melingkari tali kedua dengan simpul tunggal.','Ikatkan ujung tali kedua melingkari tali pertama dengan cara yang sama.','Tarik kedua tali utama sampai kedua simpul bertemu.']),1)+
 sub('Mengikat pada tongkat, tiang, atau benda',
  simpul('Simpul pangkal',['pangkal1.jpg','pangkal2.jpg'],'Mengikat tali pada tiang atau tongkat. Dipakai untuk memulai dan mengakhiri ikatan.',['Lilitkan tali ke tongkat sekali.','Lilitkan sekali lagi dengan menyilang di atas lilitan pertama.','Selipkan ujung tali di bawah silangan itu.','Tarik kedua ujung sampai lilitan rapat.'])+
  simpul('Simpul jangkar',['jangkar.jpg'],'Mengikat jangkar, ember, atau tali pada gelang besi.',['Lilitkan tali dua kali pada gelang.','Masukkan ujungnya ke dalam kedua lilitan, lalu tarik.','Tambahkan satu lilitan pengunci pada tali utama.'])+
  simpul('Dua lilitan setengah',['setengah.jpg'],'Mengikat tali tenda atau jemuran ke tiang dengan cepat.',['Lingkarkan tali ke tiang.','Lilitkan ujungnya ke tali utama dan keluarkan lewat lubang.','Ulangi sekali lagi ke arah yang sama, lalu kencangkan.'])+
  simpul('Simpul tambat (penyeret kayu)',['tambat.jpg'],'Menyeret balok kayu dan memulai ikatan silang.',['Lingkarkan tali ke balok.','Lewatkan ujungnya mengelilingi tali utama.','Lilitkan ujung itu 3–4 kali pada lingkarannya sendiri.','Tarik tali utama. Makin ditarik makin kuat.']))+
 sub('Menolong dan keselamatan',
  simpul('Simpul tiang',['tiang1.jpg','tiang2.jpg'],'Membuat lingkaran yang <b>tidak menjerat</b>, misalnya untuk menambatkan hewan.',['Buat lingkaran kecil pada tali.','Masukkan ujung tali dari bawah ke dalam lingkaran kecil.','Putar ujung itu di belakang tali utama.','Masukkan kembali ke lingkaran kecil dari atas, lalu kencangkan.'])+
  simpul('Simpul tiang berganda',['tiangganda.jpg'],'Membuat dua lingkaran yang tidak menjerat dari tali yang dilipat dua. Kegunaannya mirip simpul kursi, yaitu tempat duduk darurat.',['Lipat tali menjadi dua, lalu mulai seperti simpul tiang.','Masukkan ujung lipatan ke lingkaran kecil.','Buka ujung lipatan itu dan lewatkan ke belakang seluruh lingkaran besar.','Tarik ke atas sampai mengunci tali utama.'])+
  simpul('Simpul kursi',null,'Mengangkat atau menurunkan orang dengan dua lingkaran yang bisa diatur besarnya.',['Buat dua lingkaran berdampingan seperti memulai simpul pangkal.','Tarik sisi dalam tiap lingkaran menembus lingkaran yang lain.','Atur besar kedua lingkaran: satu untuk punggung, satu untuk paha.','Kunci tiap sisi dengan lilitan setengah.'])+
  '<div class="tip">⚠️ Jangan mencoba mengangkat orang dengan simpul ini tanpa pembina yang terlatih dan tali yang layak.</div>')+
 sub('Memendekkan dan merapikan tali',
  simpul('Simpul erat (memendekkan tali)',['pendek.jpg'],'Memendekkan tali tanpa memotong, atau melindungi bagian tali yang lemah.',['Lipat tali membentuk huruf S atau Z yang panjang.','Buat lingkaran kecil di tali sebelah kiri, masukkan ujung lipatan kiri.','Lakukan hal yang sama di sebelah kanan.','Tarik kedua sisi. Simpul ini lepas kalau tali kendur.'])+
  simpul('Simpul delapan',[DELAPAN],'Membuat ujung tali besar supaya tidak lolos dari lubang.',['Buat lingkaran pada tali.','Lewatkan ujungnya di belakang tali utama.','Masukkan ujungnya ke lingkaran dari depan sampai membentuk angka 8.'])+
  simpul('Simpul ujung tali',null,'Menjaga ujung tali agar tidak terurai.',['Letakkan benang membentuk lengkungan di ujung tali.','Lilitkan benang rapat-rapat menutupi lengkungan itu, kira-kira setebal tali.','Masukkan ujung benang ke lengkungan.','Tarik ujung benang yang lain sampai lengkungan masuk ke bawah lilitan, lalu potong sisanya.'])+
  simpul('Simpul hidup',null,'Mengikat sesuatu yang harus mudah dilepas, misalnya tali sepatu atau bungkusan.',['Buat simpul tunggal.','Bentuk satu lengkungan, lalu lilitkan ujung lain dan masukkan sebagai lengkungan.','Untuk melepas, tarik ujung pendeknya.']))+
 sub('Merawat tali','<ul><li>Gulung tali setelah dipakai, jangan disimpan dalam keadaan tersimpul.</li><li>Jemur tali yang basah di tempat teduh dan berangin.</li><li>Periksa bagian yang aus sebelum dipakai.</li><li>Jangan menginjak atau menyeret tali di pasir.</li></ul>')+
 '<p class="kr">Gambar simpul: Encyclopædia Britannica (1911) dan <i>Scouting for Girls</i> (1920), domain publik, dari Wikimedia Commons. Gambar simpul delapan dibuat sendiri.</p>';

/* ---------- pionering ---------- */
var K='#A8763E',KG='#6B4722';
function t(x1,y1,x2,y2,w){w=w||9;return '<path d="M'+x1+' '+y1+'L'+x2+' '+y2+'" stroke="'+KG+'" stroke-width="'+w+'"/><path d="M'+x1+' '+y1+'L'+x2+' '+y2+'" stroke="'+K+'" stroke-width="'+(w-3)+'"/>'}
function ik(x,y){return '<path d="M'+(x-6)+' '+(y-3)+'L'+(x+6)+' '+(y+3)+'M'+(x-6)+' '+(y+3)+'L'+(x+6)+' '+(y-3)+'M'+(x-6)+' '+y+'H'+(x+6)+'" stroke="#F1E3C4" stroke-width="2.2"/><path d="M'+(x-7)+' '+(y-6)+'H'+(x+7)+'V'+(y+6)+'H'+(x-7)+'Z" stroke="#8C7A55" stroke-width="1"/>'}
function tali(d,w){return '<path d="'+d+'" stroke="#8C7A55" stroke-width="'+((w||3.4)+1.6)+'"/><path d="'+d+'" stroke="#F1E3C4" stroke-width="'+(w||3.4)+'"/>'}
var gPalang=svg(120,120,t(60,8,60,112,20)+t(8,60,112,60,20)+[0,6,12].map(function(i){return tali('M'+(46-i*.7)+' '+(46-i*.1)+'V74')+tali('M'+(74+i*.7)+' 46V74')}).join('')+tali('M49 44H71M49 38H71M49 76H71M49 82H71'),'Ikatan palang');
var gSilang=svg(120,120,t(16,16,104,104,18)+t(104,16,16,104,18)+[-7,0,7].map(function(i){return tali('M38 '+(60+i)+'H82')}).join('')+[-7,0,7].map(function(i){return tali('M'+(60+i)+' 40V80')}).join(''),'Ikatan silang');
var gJajar=svg(120,120,t(14,52,84,52,17)+t(36,69,108,69,17)+[42,48,54,60,66,72,78].map(function(x){return tali('M'+x+' 42V79')}).join(''),'Ikatan sejajar');
var gKaki=svg(120,120,t(60,16,16,112,11)+t(60,16,104,112,11)+t(60,12,60,112,11)+tali('M48 28H72M47 34H73M46 40H74'),'Ikatan kaki tiga');
var orn='<path d="M4 116H156" stroke="currentColor" stroke-opacity=".35" stroke-width="2"/>';
var gTiang=svg(160,120,orn+t(80,116,80,14)+t(80,50,40,116,7)+t(80,50,120,116,7)+ik(80,50)+'<path d="M80 16h34v11H80z" fill="#D62A2A" stroke="none"/><path d="M80 27h34v11H80z" fill="#fff" stroke="#999" stroke-width="1"/>','Tiang bendera');
var gGapura=svg(160,120,orn+t(28,116,28,30)+t(132,116,132,30)+t(14,40,146,40)+t(18,62,142,62)+t(28,62,58,40,6)+t(132,62,102,40,6)+t(28,34,80,8,7)+t(132,34,80,8,7)+[[28,40],[132,40],[28,62],[132,62],[80,10]].map(function(p){return ik(p[0],p[1])}).join(''),'Gapura');
var gTandu=svg(160,120,t(6,42,154,42)+t(6,84,154,84)+t(28,30,28,96,8)+t(132,30,132,96,8)+[[28,42],[132,42],[28,84],[132,84]].map(function(p){return ik(p[0],p[1])}).join('')+tali('M40 42L52 84L64 42L76 84L88 42L100 84L112 42L122 84',2.6),'Tandu');
var gMenara=svg(160,120,orn+t(44,116,70,12)+t(116,116,90,12)+t(48,98,112,98,7)+t(56,66,104,66,7)+t(62,36,98,36,7)+t(50,96,103,67,5)+t(110,96,57,67,5)+[[48,98],[112,98],[56,66],[104,66],[63,36],[97,36]].map(function(p){return ik(p[0],p[1])}).join(''),'Menara');
var gRak=svg(160,120,orn+t(28,116,28,30)+t(132,116,132,30)+t(16,54,144,54,8)+t(16,64,144,64,8)+t(16,90,144,90,8)+t(16,100,144,100,8)+[[28,54],[132,54],[28,64],[132,64],[28,90],[132,90],[28,100],[132,100]].map(function(p){return ik(p[0],p[1])}).join(''),'Rak sepatu');
var gKaki2=svg(160,120,orn+t(80,14,34,116)+t(80,14,126,116)+t(80,14,84,110)+tali('M70 28H90M69 33H91')+tali('M80 32V70',2.4)+'<path d="M66 72h28l-4 18H70z" fill="#4A5568" stroke="currentColor" stroke-width="2"/><path d="M66 72Q80 58 94 72" stroke-width="2"/>','Kaki tiga gantungan panci');
function ikatan(n,g,guna,cara){return '<div class="sp"><h4>'+n+'</h4><div class="fg">'+g+'</div><p><b>Kegunaan:</b> '+guna+'</p>'+ol(cara)+'</div>'}
function bangun(n,g,bahan,cara){return '<div class="sp"><h4>'+n+'</h4><div class="fg lb">'+g+'</div><p><b>Bahan:</b> '+bahan+'</p>'+ol(cara)+'</div>'}
var ISI_PION='<p><b>Pionering</b> adalah keterampilan membuat bangunan sementara dari tongkat dan tali. Kuncinya ada pada ikatan yang kencang dan bangunan yang diberi penguat berbentuk <b>segitiga</b>.</p>'+
 sub('Empat ikatan utama',
  ikatan('Ikatan palang',gPalang,'Menyatukan dua tongkat yang bersilang tegak lurus.',['Mulai dengan <b>simpul pangkal</b> pada tongkat tegak, tepat di bawah tongkat mendatar.','Lilitkan tali ke depan tongkat mendatar, ke belakang tongkat tegak, lalu ke depan lagi. Ulangi 3–4 putaran dengan rapat.','Kencangkan dengan 2–3 lilitan di <b>antara</b> kedua tongkat.','Akhiri dengan simpul pangkal.'])+
  ikatan('Ikatan silang',gSilang,'Menyatukan dua tongkat yang bersilang miring, misalnya sebagai penguat.',['Mulai dengan <b>simpul tambat</b> yang memeluk kedua tongkat.','Lilitkan 3–4 kali searah satu sudut silangan.','Lilitkan 3–4 kali searah sudut yang lain.','Kencangkan dengan 2–3 lilitan di antara tongkat, lalu akhiri dengan simpul pangkal.'])+
  ikatan('Ikatan sejajar (canggah)',gJajar,'Menyambung dua tongkat supaya lebih panjang.',['Tumpuk ujung kedua tongkat kira-kira seperempat panjangnya.','Mulai dengan simpul pangkal pada salah satu tongkat.','Lilitkan 7–10 kali memeluk kedua tongkat dengan rapat.','Akhiri dengan simpul pangkal. Buat dua ikatan supaya tidak goyang.'])+
  ikatan('Ikatan kaki tiga',gKaki,'Menyatukan tiga tongkat menjadi penyangga.',['Jajarkan tiga tongkat di tanah.','Mulai dengan simpul pangkal pada tongkat pinggir.','Anyam tali melewati atas dan bawah tongkat secara bergantian, 5–6 putaran. Jangan terlalu kencang.','Lilitkan di sela-sela tongkat, akhiri dengan simpul pangkal.','Berdirikan, lalu buka ketiga kakinya.']),1)+
 sub('Bangunan yang bisa dibuat',
  bangun('Tiang bendera',gTiang,'3–5 tongkat pramuka, tali, bendera.',['Sambung dua tongkat dengan ikatan sejajar kalau perlu lebih tinggi.','Ikat dua tongkat penyangga pada tiang.','Berdirikan bersama-sama, lalu buka kaki penyangganya.','Tambahkan tali penarik ke tiga arah.'])+
  bangun('Gapura',gGapura,'8–10 tongkat, sekitar 10 utas tali, hiasan regu.',['Rakit bagian depan di tanah: dua tiang dan dua palang mendatar dengan ikatan palang.','Tambahkan penguat miring di sudut.','Pasang atap segitiga.','Berdirikan bersama-sama, tanam kaki tiang atau pasang tali penarik.'])+
  bangun('Tandu',gTandu,'2 tongkat panjang, 2 tongkat pendek, 1 tali panjang sekitar 10 meter.',['Letakkan dua tongkat panjang sejajar selebar bahu.','Ikat dua tongkat pendek di dekat ujung dengan ikatan palang.','Lilitkan tali bolak-balik di antara tongkat panjang sampai rapat.','<b>Uji dulu</b> dengan orang yang sehat, dekat dengan tanah, sebelum dipakai.'])+
  bangun('Rak sepatu',gRak,'4 tongkat tegak, 8 tongkat mendatar, 16 utas tali.',['Buat dua rangka samping.','Hubungkan dengan pasangan tongkat mendatar sebagai lantai rak.','Ratakan tinggi tiap tingkat, lalu kencangkan semua ikatan palang.'])+
  bangun('Kaki tiga gantungan panci',gKaki2,'3 tongkat, 1 tali pengikat, 1 kawat atau rantai.',['Buat ikatan kaki tiga, lalu berdirikan.','Gantung panci memakai <b>kawat atau rantai</b>. Tali bisa terbakar.','Pastikan ketiga kaki menancap dan tidak goyang.'])+
  bangun('Menara pandang mini',gMenara,'Sekitar 12 tongkat dan 25 utas tali.',['Rakit dua sisi berbentuk trapesium di tanah.','Pasang penguat silang pada tiap sisi.','Berdirikan kedua sisi dan hubungkan dengan tongkat mendatar.','Pasang penguat silang juga di sisi yang baru.']))+
 sub('Aturan keselamatan','<ul><li>Selalu didampingi pembina.</li><li>Periksa tongkat: tidak retak, lapuk, atau tajam.</li><li>Rakit di tanah, lalu dirikan bersama-sama dengan satu orang yang memberi aba-aba.</li><li>Jangan menaiki bangunan buatan peserta.</li><li>Bongkar dari atas ke bawah, lalu rapikan tali dan tongkat.</li></ul>')+
 sub('Pembagian tugas satu regu','<table><tr><th>Peran</th><th>Tugas</th></tr><tr><td>Pemimpin regu</td><td>Membaca gambar dan memberi aba-aba</td></tr><tr><td>2–3 pengikat</td><td>Membuat semua ikatan</td></tr><tr><td>2 pemegang</td><td>Menahan dan meluruskan tongkat</td></tr><tr><td>1 pemeriksa</td><td>Menggoyang tiap ikatan untuk memastikan kencang</td></tr></table>');

T.bab.push({i:'🪢',t:'Tali-menali',s:'14 simpul, kegunaan, dan cara membuatnya',b:ISI_TALI},{i:'🏗️',t:'Pionering',s:'4 ikatan dan 6 bangunan',b:ISI_PION});

/* ======================= ALAT INTERAKTIF ======================= */
T.pasang=function(akar){
  var a=akar.querySelector('#alatSandi'),s=akar.querySelector('#alatSem');
  if(a&&!a.firstChild){
    a.innerHTML='<h4>🔧 Alat sandi</h4><label>Pilih sandi<select data-a="j">'+T.SANDI.map(function(x){return '<option value="'+x.id+'">'+x.n+'</option>'}).join('')+'</select></label>'+
      '<label data-a="kw" hidden>Kunci (geser berapa huruf)<select data-a="k">'+Array.apply(null,Array(25)).map(function(_,i){return '<option>'+(i+1)+'</option>'}).join('')+'</select></label>'+
      '<div class="pil"><button type="button" data-m="b" class="on">Buat sandi</button><button type="button" data-m="c">Baca sandi</button></div>'+
      '<textarea data-a="t" maxlength="200" aria-label="Tulisan" spellcheck="false">PRAMUKA ARISA</textarea><p class="kk"></p><div class="has" aria-live="polite"></div><button type="button" class="btn g" data-a="s">Salin hasil</button>';
    var q=function(x){return a.querySelector('[data-a='+x+']')},mode='b';
    var hit=function(){
      var x=T.sandi(q('j').value),g=x.id==='geser',n=+q('k').value,bisa=g||!!x.baca,B=a.querySelector('[data-m=c]');
      if(!bisa&&mode==='c')mode='b';B.disabled=!bisa;B.title=bisa?'':'Sandi gambar hanya bisa dibuat';
      [].forEach.call(a.querySelectorAll('[data-m]'),function(b){b.classList.toggle('on',b.dataset.m===mode)});
      q('kw').hidden=!g;a.querySelector('.kk').innerHTML=x.k;
      var f=g?T.geser(mode==='b'?n:-n):mode==='b'?x.buat:x.baca,r=q('t').value.trim()?f(q('t').value):'',h=a.querySelector('.has');
      if(x.g)h.innerHTML='<div class="vis">'+r+'</div>';else if(x.id==='morse'&&mode==='b')h.innerHTML=r.split(/  /).filter(function(y){return y.trim()}).map(function(y){return '<span class="hr">'+esc(y.trim())+'</span>'}).join('  ');else h.textContent=r;q('s').hidden=!!x.g||!r};
    a.addEventListener('input',hit);a.addEventListener('click',function(e){var m=e.target.dataset.m;
      if(m&&m!==mode){var lama=a.querySelector('.has').textContent,x=T.sandi(q('j').value);mode=m;if(!x.g&&lama)q('t').value=lama;hit()}
      if(e.target.dataset.a==='s'&&navigator.clipboard)navigator.clipboard.writeText(a.querySelector('.has').textContent).then(function(){e.target.textContent='Tersalin ✓';setTimeout(function(){e.target.textContent='Salin hasil'},1500)},function(){})});
    hit();
  }
  if(s&&!s.firstChild){
    s.innerHTML='<h4>🔧 Tulis dengan semaphore</h4><input maxlength="30" value="PRAMUKA" aria-label="Kata" spellcheck="false"><div class="sm"></div><h4>🎯 Tebak huruf</h4><div class="tb"><span></span><div class="pl"></div></div><p class="kk"></p>';
    var inp=s.querySelector('input'),sm=s.querySelector('.sm'),tb=s.querySelector('.tb span'),pl=s.querySelector('.pl'),kk=s.querySelector('.kk'),jw='',bn=0,tot=0;
    var tulis=function(){sm.innerHTML=inp.value.toUpperCase().split('').map(function(c){return T.SEM[c]?'<span>'+T.semHuruf(c)+'<b>'+c+'</b></span>':c===' '?'<span>'+T.orang(T.SEMX.SIAP,'spasi')+'<b>spasi</b></span>':''}).join('')};
    var soal=function(){var p=T.AZ.slice().sort(function(){return Math.random()-.5}).slice(0,4);jw=p[Math.floor(Math.random()*4)];tb.innerHTML=T.orang(T.SEM[jw],'Huruf apa ini?');pl.innerHTML=p.map(function(c){return '<button type="button">'+c+'</button>'}).join('')};
    inp.oninput=tulis;pl.onclick=function(e){var b=e.target.closest('button');if(!b||pl.dataset.k)return;var ok=b.textContent===jw;tot++;if(ok)bn++;pl.dataset.k=1;
      [].forEach.call(pl.children,function(x){if(x.textContent===jw)x.className='y';else if(x===b)x.className='n'});kk.textContent=(ok?'Benar!':'Belum tepat, jawabannya '+jw+'.')+' Skor '+bn+' dari '+tot;
      setTimeout(function(){delete pl.dataset.k;soal()},ok?800:1700)};
    tulis();soal();
  }
};
})();
