/* Materi Keterampilan Pramuka: sandi, semaphore, tanda jejak, tali-menali, pionering.
   Gambar sandi, semaphore, dan tanda jejak dibuat dari kode (SVG) supaya tajam dan bisa dipakai tanpa internet. */
(function(){
'use strict';
var AZ='ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function svg(w,h,isi,lb){return '<svg viewBox="0 0 '+w+' '+h+'" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"'+(lb?' role="img" aria-label="'+esc(lb)+'"':' aria-hidden="true"')+'>'+isi+'</svg>'}
function sub(j,isi,buka){return '<details class="sb"'+(buka?' open':'')+'><summary>'+j+'</summary><div>'+isi+'</div></details>'}

/* ======================= SANDI ======================= */
var MORSE={A:'.-',B:'-...',C:'-.-.',D:'-..',E:'.',F:'..-.',G:'--.',H:'....',I:'..',J:'.---',K:'-.-',L:'.-..',M:'--',N:'-.',O:'---',P:'.--.',Q:'--.-',R:'.-.',S:'...',T:'-',U:'..-',V:'...-',W:'.--',X:'-..-',Y:'-.--',Z:'--..',
  1:'.----',2:'..---',3:'...--',4:'....-',5:'.....',6:'-....',7:'--...',8:'---..',9:'----.',0:'-----','.':'.-.-.-',',':'--..--','?':'..--..'};
var BALIKMORSE={};Object.keys(MORSE).forEach(function(k){BALIKMORSE[MORSE[k]]=k});
function cantik(m){return m.replace(/\./g,'•').replace(/-/g,'–')}
function huruf(t){return t.toUpperCase().replace(/[^A-Z]/g,'')}
function kata(t){return t.toUpperCase().trim().split(/\s+/).filter(Boolean)}
function peta(f){return function(t){return t.toUpperCase().replace(/[A-Z]/g,f)}}
function geser(n){return peta(function(c){return AZ[(AZ.indexOf(c)+n+260)%26]})}
var MERAH='MERAH',PUTIH='PUTIH',KOTAK5=AZ.filter(function(c){return c!=='J'});

/* sandi kotak: sisi [atas,kanan,bawah,kiri] untuk papan 3x3, lalu 4 bagian silang */
function sel(i){var b=Math.floor(i/3),k=i%3,d='';if(b>0)d+='M6 6H34';if(k<2)d+='M34 6V34';if(b<2)d+='M6 34H34';if(k>0)d+='M6 6V34';return d}
var SILANG=['M6 8L20 32L34 8','M8 6L32 20L8 34','M32 6L8 20L32 34','M6 32L20 8L34 32'];
var TITIKX=[[20,14],[14,20],[26,20],[20,27]];
function titik(L){return L.map(function(p){return '<circle cx="'+p[0]+'" cy="'+p[1]+'" r="2.6" fill="currentColor" stroke="none"/>'}).join('')}
function kotak(jenis,c){
  var i=AZ.indexOf(c),d,t=[];
  if(jenis===1){                       // 2 huruf per ruang: AB CD ... QR lalu ST UV WX YZ
    var r=Math.floor(i/2);d=r<9?sel(r):SILANG[r-9];if(i%2)t=[r<9?[20,20]:TITIKX[r-9]];
  }else if(jenis===2){                 // 3 huruf per ruang: letak titik = urutan huruf
    var s=Math.floor(i/3);d=sel(s);t=[[12+(i%3)*8,20]];
  }else{                               // A-I, J-R (titik), S-V, W-Z (titik)
    if(i<18){d=sel(i%9);if(i>=9)t=[[20,20]]}else{d=SILANG[(i-18)%4];if(i>=22)t=[TITIKX[(i-18)%4]]}
  }
  return svg(40,40,'<path d="'+d+'"/>'+titik(t),c);
}
function rumput(c){                    // garis = rumput tinggi, titik = rumput pendek
  var m=MORSE[c]||'',x=5,d='M2 34H4';
  m.split('').forEach(function(s){var h=s==='-'?6:22;d+='M'+x+' 34L'+(x+5)+' '+h+'L'+(x+10)+' 34';x+=10});
  return svg(x+7,40,'<path d="'+d+'M'+x+' 34H'+(x+5)+'"/>',c);
}
function gambarKata(f){return function(t){return kata(t).map(function(k){return '<span class="kt">'+k.split('').filter(function(c){return MORSE[c]&&/[A-Z]/.test(c)}).map(function(c){return '<span class="gs">'+f(c)+'</span>'}).join('')+'</span>'}).join('')}}
function papan(grid){return '<table class="pap">'+grid.map(function(r){return '<tr>'+r.map(function(c){return '<td>'+(c||'·')+'</td>'}).join('')+'</tr>'}).join('')+'</table>'}
function ukuran(n,b){return Math.max(1,Math.ceil(n/b))}
function ular(t){var h=huruf(t).split(''),b=4,k=ukuran(h.length,b),g=[],i,r;for(i=0;i<b;i++)g.push(new Array(k).fill('X'));
  h.forEach(function(c,n){var kol=Math.floor(n/b);r=n%b;g[kol%2?b-1-r:r][kol]=c});return papan(g)}
function siput(t){var h=huruf(t).split(''),n=Math.max(1,Math.ceil(Math.sqrt(h.length))),g=[],i;for(i=0;i<n;i++)g.push(new Array(n).fill(''));
  var x=0,y=0,a=0,D=[[0,1],[1,0],[0,-1],[-1,0]];for(i=0;i<n*n;i++){g[y][x]=h[i]||'X';var ny=y+D[a][0],nx=x+D[a][1];if(ny<0||nx<0||ny>=n||nx>=n||g[ny][nx]){a=(a+1)%4;ny=y+D[a][0];nx=x+D[a][1]}y=ny;x=nx}return papan(g)}
function kolom(t){var h=huruf(t).split(''),b=4,k=ukuran(h.length,b),o=[],r,c;for(r=0;r<b;r++){var s='';for(c=0;c<k;c++)s+=h[c*b+r]||'X';o.push(s)}return o.join(' ')}

/* id, nama, kunci/penjelasan, buat(teks), baca(teks) atau null, gambar? */
var SANDI=[
 {id:'morse',n:'Morse',k:'Titik (•) dan garis (–). Antarhuruf diberi jarak, antarkata diberi garis miring (/).',
  buat:function(t){return kata(t).map(function(w){return w.split('').map(function(c){return MORSE[c]?cantik(MORSE[c]):''}).filter(Boolean).join('  ')}).join('  /  ')},
  baca:function(t){return t.replace(/[•·∙]/g,'.').replace(/[–—−_]/g,'-').trim().split(/\s*\/\s*/).map(function(w){return w.trim().split(/\s+/).map(function(m){return m?BALIKMORSE[m]||'?':''}).join('')}).join(' ')}},
 {id:'rumput',n:'Rumput',k:'Morse yang disamarkan jadi gambar rumput: <b>rumput pendek = titik</b>, <b>rumput tinggi = garis</b>. Garis datar memisahkan huruf.',buat:gambarKata(rumput),g:1},
 {id:'k1',n:'Kotak I',k:'Satu ruang berisi 2 huruf. Huruf pertama digambar bentuk ruangnya saja, huruf kedua ditambah titik.',buat:gambarKata(function(c){return kotak(1,c)}),g:1},
 {id:'k2',n:'Kotak II',k:'Satu ruang berisi 3 huruf. Letak titik (kiri, tengah, kanan) menunjukkan huruf pertama, kedua, atau ketiga.',buat:gambarKata(function(c){return kotak(2,c)}),g:1},
 {id:'k3',n:'Kotak III',k:'Satu ruang berisi 1 huruf. A–I tanpa titik, J–R memakai titik, S–V bentuk silang, W–Z silang bertitik.',buat:gambarKata(function(c){return kotak(3,c)}),g:1},
 {id:'angka',n:'Angka',k:'A = 1, B = 2, C = 3, … Z = 26. Antarhuruf diberi tanda hubung.',
  buat:function(t){return kata(t).map(function(w){return huruf(w).split('').map(function(c){return AZ.indexOf(c)+1}).join('-')}).join('  /  ')},
  baca:function(t){return t.split('/').map(function(w){return (w.match(/\d+/g)||[]).map(function(n){return AZ[n-1]||'?'}).join('')}).join(' ')}},
 {id:'an',n:'A–N',k:'A ditukar N, B ditukar O, C ditukar P, … M ditukar Z. Cara membuat dan membacanya sama.',buat:geser(13),baca:geser(13)},
 {id:'az',n:'A–Z',k:'Abjad dibalik: A ditukar Z, B ditukar Y, C ditukar X, … M ditukar N. Cara membuat dan membacanya sama.',buat:peta(function(c){return AZ[25-AZ.indexOf(c)]}),baca:peta(function(c){return AZ[25-AZ.indexOf(c)]})},
 {id:'geser',n:'Geser',k:'Setiap huruf digeser maju sesuai kunci. Kunci 1 berarti A jadi B, B jadi C, … Z jadi A. Disebut juga sandi Caesar.',kunci:1},
 {id:'mp',n:'Merah Putih',k:'Papan 5 × 5. Tulis huruf <b>baris (MERAH)</b> dulu, lalu huruf <b>kolom (PUTIH)</b>. I dan J memakai kotak yang sama.',
  buat:function(t){return kata(t).map(function(w){return huruf(w).split('').map(function(c){var i=KOTAK5.indexOf(c==='J'?'I':c);return MERAH[Math.floor(i/5)]+PUTIH[i%5]}).join(' ')}).join('  /  ')},
  baca:function(t){return t.toUpperCase().split('/').map(function(w){return (w.replace(/[^A-Z]/g,'').match(/../g)||[]).map(function(p){var b=MERAH.indexOf(p[0]),k=PUTIH.indexOf(p[1]);return b<0||k<0?'?':KOTAK5[b*5+k]}).join('')}).join(' ')}},
 {id:'balik',n:'Balik',k:'Setiap kata ditulis dari belakang ke depan.',buat:balik,baca:balik},
 {id:'sisip',n:'Sisipan',k:'Setelah setiap huruf diselipkan satu huruf pengecoh. Cara membacanya: ambil huruf ke-1, 3, 5, dan seterusnya.',
  buat:function(t){return kata(t).map(function(w){return huruf(w).split('').map(function(c,i){return c+AZ[(AZ.indexOf(c)*7+i*5+3)%26]}).join('')}).join(' ')},
  baca:function(t){return kata(t).map(function(w){return w.split('').filter(function(_,i){return i%2===0}).join('')}).join(' ')}},
 {id:'kolom',n:'Kolom',k:'Tulis pesan <b>menurun</b> sebanyak 4 baris per kolom, lalu salin <b>mendatar</b> per baris. Ruang kosong diisi X.',buat:kolom,
  baca:function(t){var r=kata(t),o='',i,j;if(!r.length)return '';for(i=0;i<r[0].length;i++)for(j=0;j<r.length;j++)o+=r[j][i]||'';return o.replace(/X+$/,'')}},
 {id:'ular',n:'Ular',k:'Tulis pesan <b>turun</b> 4 huruf, lalu <b>naik</b> 4 huruf di kolom berikutnya, dan seterusnya seperti ular berjalan. Mulai dari kiri atas. Ruang kosong diisi X.',buat:ular,g:1},
 {id:'siput',n:'Siput',k:'Tulis pesan <b>berputar masuk</b> seperti rumah siput: mulai kiri atas, ke kanan, turun, ke kiri, naik, terus sampai ke tengah. Ruang kosong diisi X.',buat:siput,g:1}
];
function balik(t){return t.toUpperCase().split(/(\s+)/).map(function(w){return w.split('').reverse().join('')}).join('')}
function sandi(id){return SANDI.filter(function(s){return s.id===id})[0]}
function daftarG(f){return '<div class="kc">'+AZ.map(function(c){return '<span><b>'+c+'</b>'+f(c)+'</span>'}).join('')+'</div>'}
function pasangan(f){return '<table class="ps"><tr><th>Asli</th>'+AZ.slice(0,13).map(function(c){return '<td>'+c+'</td>'}).join('')+'</tr><tr><th>Sandi</th>'+AZ.slice(0,13).map(function(c){return '<td>'+f(c)+'</td>'}).join('')+'</tr></table><table class="ps"><tr><th>Asli</th>'+AZ.slice(13).map(function(c){return '<td>'+c+'</td>'}).join('')+'</tr><tr><th>Sandi</th>'+AZ.slice(13).map(function(c){return '<td>'+f(c)+'</td>'}).join('')+'</tr></table>'}
function contoh(id,t){var s=sandi(id),h=s.buat(t);return '<p class="co"><b>Contoh '+t+':</b> '+(s.g?'</p><div class="vis">'+h+'</div>':esc(h)+'</p>')}
var angkaM='<div class="mo">'+'1234567890'.split('').map(function(c){return '<span><b>'+c+'</b>'+cantik(MORSE[c])+'</span>'}).join('')+['.',',','?'].map(function(c){return '<span><b>'+c+'</b>'+cantik(MORSE[c])+'</span>'}).join('')+'</div>';
var tabMP='<table class="pap"><tr><td></td>'+PUTIH.split('').map(function(c){return '<th>'+c+'</th>'}).join('')+'</tr>'+MERAH.split('').map(function(m,b){return '<tr><th>'+m+'</th>'+KOTAK5.slice(b*5,b*5+5).map(function(c){return '<td>'+(c==='I'?'I/J':c)+'</td>'}).join('')+'</tr>'}).join('')+'</table>';
function bagian(id,tabel,t){var s=sandi(id);return sub('Sandi '+s.n,'<p>'+s.k+'</p>'+(tabel||'')+contoh(id,t||'PRAMUKA'))}
var ISI_SANDI='<p>Sandi adalah tulisan rahasia. Agar terbaca, pengirim dan penerima harus memakai <b>kunci</b> yang sama.</p>'+
 '<div class="alat noprint" id="alatSandi"></div>'+
 sub('Sandi Morse','<p>'+sandi('morse').k+' Bisa dikirim dengan peluit, senter, atau bendera.</p><div class="mo">'+AZ.map(function(c){return '<span><b>'+c+'</b>'+cantik(MORSE[c])+'</span>'}).join('')+'</div><h4>Angka dan tanda baca</h4>'+angkaM+
   '<h4>Cara cepat menghafal</h4><table><tr><th>Kelompok</th><th>Huruf</th></tr><tr><td>Semua titik</td><td>E • &nbsp; I •• &nbsp; S ••• &nbsp; H ••••</td></tr><tr><td>Semua garis</td><td>T – &nbsp; M –– &nbsp; O –––</td></tr><tr><td>Berlawanan</td><td>A •– / N –• &nbsp; U ••– / D –•• &nbsp; V •••– / B –•••<br>W •–– / G ––• &nbsp; F ••–• / L •–•• &nbsp; Y –•–– / Q ––•–</td></tr><tr><td>Seperti cermin sendiri</td><td>K –•– &nbsp; R •–• &nbsp; P •––• &nbsp; X –••–</td></tr></table>'+contoh('morse','PRAMUKA'))+
 bagian('rumput',daftarG(rumput),'SIAGA')+
 bagian('k1',daftarG(function(c){return kotak(1,c)}))+bagian('k2',daftarG(function(c){return kotak(2,c)}))+bagian('k3',daftarG(function(c){return kotak(3,c)}))+
 bagian('angka','<div class="mo">'+AZ.map(function(c,i){return '<span><b>'+c+'</b>'+(i+1)+'</span>'}).join('')+'</div>')+
 bagian('an',pasangan(geser(13)))+bagian('az',pasangan(sandi('az').buat))+
 sub('Sandi Geser','<p>'+sandi('geser').k+'</p>'+pasangan(geser(1))+'<p class="co"><b>Contoh PRAMUKA (kunci 1):</b> '+geser(1)('PRAMUKA')+'</p>')+
 bagian('mp',tabMP)+bagian('balik','','PRAMUKA SIAGA')+bagian('sisip')+bagian('kolom','','PRAMUKA INDONESIA')+bagian('ular','','PRAMUKA INDONESIA')+bagian('siput','','PRAMUKA INDONESIA')+
 sub('Tinta rahasia','<p>Tulis pesan dengan air jeruk nipis memakai lidi atau kapas, lalu biarkan kering sampai tidak terlihat. Pesan muncul berwarna cokelat saat kertas dihangatkan, misalnya <b>disetrika oleh kakak pembina</b>.</p><div class="tip">⚠️ Jangan memanaskan kertas di atas api atau lilin. Kertas mudah terbakar.</div>')+
 '<div class="tip">💡 Susunan sandi kotak dan sandi buatan bisa berbeda di tiap gugus depan. Sepakati dulu kuncinya sebelum lomba.</div>';

/* ======================= SEMAPHORE ======================= */
/* arah tangan dilihat dari depan: 0 bawah, 1 kiri bawah, 2 kiri, 3 kiri atas, 4 atas, 5 kanan atas, 6 kanan, 7 kanan bawah */
var SEM={A:[1,0],B:[2,0],C:[3,0],D:[4,0],E:[0,5],F:[0,6],G:[0,7],H:[1,2],I:[1,3],K:[1,4],L:[1,5],M:[1,6],N:[1,7],O:[2,3],P:[2,4],Q:[2,5],R:[2,6],S:[2,7],T:[3,4],U:[3,5],Y:[3,6],J:[4,6],V:[4,7],W:[5,6],X:[5,7],Z:[6,7]};
var SEMX={SIAP:[0,0],ANGKA:[4,5],BATAL:[3,7]};
function orang(p,lb){
  var o='<circle cx="50" cy="35" r="7" fill="currentColor" stroke="none"/><path d="M50 43V68M50 68L43 90M50 68L57 90" stroke-width="5"/>';
  var kembar=p[0]===0&&p[1]===0;
  p.forEach(function(a,i){
    var sud=a*45+(kembar?(i?-14:14):0),r=sud*Math.PI/180,dx=-Math.sin(r),dy=Math.cos(r),bx=50+(kembar?(i?3:-3):0),by=48;
    var x1=bx+dx*22,y1=by+dy*22,x2=bx+dx*42,y2=by+dy*42;
    // bendera di sisi luar tongkat, dibagi diagonal merah-kuning
    var sisi=dx>0.01?-1:dx<-0.01?1:(i?-1:1);if(kembar)sisi=i?-1:1;
    var nx=-dy*sisi,ny=dx*sisi;if(ny>0.01&&a!==0){nx=-nx;ny=-ny}
    var q=16,P1=[x1+dx*4,y1+dy*4],P2=[x2,y2],P3=[x2+nx*q,y2+ny*q],P4=[P1[0]+nx*q,P1[1]+ny*q],f=function(v){return v[0].toFixed(1)+' '+v[1].toFixed(1)};
    o+='<path d="M'+bx+' '+by+'L'+x2.toFixed(1)+' '+y2.toFixed(1)+'" stroke-width="3"/><path d="M'+f(P1)+'L'+f(P2)+'L'+f(P3)+'Z" fill="#D62A2A" stroke="none"/><path d="M'+f(P1)+'L'+f(P3)+'L'+f(P4)+'Z" fill="#F6C21B" stroke="none"/><path d="M'+f(P1)+'L'+f(P2)+'L'+f(P3)+'L'+f(P4)+'Z" stroke-width="1"/>';
  });
  return svg(100,95,o,lb);
}
function semHuruf(c){return orang(SEM[c],'Semaphore huruf '+c)}
var ISI_SEM='<p>Semaphore adalah isyarat dengan <b>dua bendera</b> berwarna merah dan kuning. Bendera berukuran sekitar 45 × 45 cm, dan tiap huruf punya posisi tangan sendiri.</p>'+
 '<div class="tip">👀 Semua gambar menunjukkan pengirim yang <b>berhadapan denganmu</b>. Kalau kamu yang mengirim, kiri dan kanannya terbalik seperti bercermin.</div>'+
 '<div class="alat noprint" id="alatSem"></div>'+
 sub('Huruf A sampai Z','<div class="sm">'+AZ.map(function(c){return '<span>'+semHuruf(c)+'<b>'+c+'</b></span>'}).join('')+'</div>',1)+
 sub('Isyarat khusus dan angka','<div class="sm"><span>'+orang(SEMX.SIAP,'Siap atau spasi')+'<b>Siap / spasi</b></span><span>'+orang(SEMX.ANGKA,'Tanda angka')+'<b>Mulai angka</b></span><span>'+orang(SEMX.BATAL,'Batal')+'<b>Salah / batal</b></span></div><p>Untuk mengirim angka, beri isyarat <b>mulai angka</b> dulu, lalu pakai posisi huruf: A = 1, B = 2, C = 3, D = 4, E = 5, F = 6, G = 7, H = 8, I = 9, K = 0. Untuk kembali ke huruf, beri isyarat <b>J</b>.</p>')+
 sub('Cara cepat menghafal','<ol><li><b>A–G</b>: satu tangan tetap di bawah, tangan lain berputar naik satu langkah tiap huruf.</li><li><b>H–N</b> (tanpa J): satu tangan tetap di posisi A, tangan lain berputar.</li><li><b>O–S</b>: satu tangan tetap di posisi B.</li><li><b>T, U, Y</b>: satu tangan tetap di posisi C.</li><li><b>J, V</b>: satu tangan tetap di posisi D (lurus ke atas).</li><li><b>W, X</b>: satu tangan tetap di posisi E.</li><li><b>Z</b>: gabungan posisi F dan G.</li></ol><p>Hafalkan satu kelompok sampai lancar sebelum pindah ke kelompok berikutnya.</p>')+
 sub('Sikap mengirim yang benar','<ul><li>Berdiri tegak menghadap penerima, kaki sedikit terbuka.</li><li>Tangan dan tongkat bendera lurus, seperti satu garis.</li><li>Berhenti sebentar di tiap huruf, jangan dikibas-kibaskan.</li><li>Pada akhir kata, kembali ke posisi siap.</li><li>Huruf kembar dipisahkan dengan menurunkan bendera sebentar.</li><li>Pilih tempat terang dengan latar polos.</li></ul>');

/* ======================= TANDA JEJAK ======================= */
var PN='M20 60V18M8 30L20 16L32 30';
function j(g,n,a){return '<div class="tj">'+svg(80,80,g,n)+'<span><b>'+n+'</b><small>'+a+'</small></span></div>'}
var batuB='<ellipse cx="40" cy="54" rx="20" ry="13"/>',batuK='<ellipse cx="40" cy="35" rx="9" ry="6.5"/>';
function rumputJ(x){return '<path d="M'+x+' 66V30M'+(x-7)+' 66L'+(x-2)+' 32M'+(x+7)+' 66L'+(x+2)+' 32M'+(x-6)+' 48H'+(x+6)+'"/>'}
var ISI_JEJAK='<p>Tanda jejak dibuat dari goresan tanah, batu, ranting, atau rumput untuk memberi petunjuk kepada regu di belakang. Tanda dipasang di <b>sisi kanan jalan</b>, mudah terlihat, dan dalam jarak yang wajar.</p>'+
 sub('Tanda goresan','<div class="tjs">'+
  j('<path d="M40 68V14M24 32L40 14L56 32"/>','Ikuti jalan ini','Jalan terus ke arah panah')+
  j('<path d="M22 68V34H58M46 22L60 34L46 46"/>','Belok kanan','Ikuti arah kepala panah')+
  j('<path d="M58 68V34H22M34 22L20 34L34 46"/>','Belok kiri','Ikuti arah kepala panah')+
  j('<path d="M18 18L62 62M62 18L18 62"/>','Jangan lewat sini','Jalan ini salah atau tertutup')+
  j('<path d="M40 70V44L18 18M40 44L62 18M18 32V18H32M48 18H62V32"/>','Berpencar','Regu dibagi ke dua arah')+
  j('<path d="M14 40H66M28 26L14 40L28 54M52 26L66 40L52 54"/>','Berkumpul atau dua arah','Kedua arah boleh dilewati')+
  j('<path d="M40 70V12M26 26L40 12L54 26M26 42L40 28L54 42"/>','Jalan cepat','Percepat langkah ke arah panah')+
  j('<path d="M40 70V14M24 30L40 14L56 30M24 52H56"/>','Ada rintangan','Lewati rintangan di depan')+
  j('<rect x="12" y="26" width="34" height="30"/><path d="M46 41H70M62 33L70 41L62 49"/><path d="M26 34L30 32V50" stroke-width="2.5"/>','Pesan tersembunyi','Cari sejauh angka itu (langkah) ke arah panah')+
  j('<path d="M12 30Q21 20 30 30T48 30T66 30M12 46Q21 36 30 46T48 46T66 46"/>','Ada air','Air boleh dipakai')+
  j('<path d="M12 30Q21 20 30 30T48 30T66 30M12 46Q21 36 30 46T48 46T66 46M18 14L62 62M62 14L18 62"/>','Air tidak layak','Jangan diminum')+
  j('<path d="M40 14V48"/><circle cx="40" cy="62" r="2.5" fill="currentColor"/>','Hati-hati','Ada bahaya di depan')+
  j('<path d="M12 64L40 18L68 64ZM40 18V64"/>','Tempat berkemah','Perkemahan ada di sekitar sini')+
  j('<circle cx="40" cy="40" r="25"/><circle cx="40" cy="40" r="3.5" fill="currentColor"/>','Sudah pulang','Perjalanan selesai')+
 '</div>',1)+
 sub('Tanda dari batu','<div class="tjs">'+
  j(batuB+batuK,'Ikuti jalan ini','Batu kecil di atas batu besar')+
  j(batuB+'<g transform="translate(0 0)">'+batuK+'</g><ellipse cx="70" cy="60" rx="8" ry="6"/>','Belok kanan','Batu kecil tambahan di kanan')+
  j(batuB+batuK+'<ellipse cx="10" cy="60" rx="8" ry="6"/>','Belok kiri','Batu kecil tambahan di kiri')+
  j('<ellipse cx="40" cy="60" rx="20" ry="11"/><ellipse cx="40" cy="41" rx="14" ry="8"/><ellipse cx="40" cy="26" rx="8" ry="6"/>','Hati-hati','Tiga batu ditumpuk')+
 '</div>')+
 sub('Tanda dari rumput','<div class="tjs">'+
  j(rumputJ(40),'Ikuti jalan ini','Seikat rumput tegak')+
  j('<path d="M34 66V40Q34 26 60 28M40 66V44Q40 34 58 34M28 66V40M26 50H44"/>','Belok kanan','Ujung ikatan condong ke kanan')+
  j('<path d="M46 66V40Q46 26 20 28M40 66V44Q40 34 22 34M52 66V40M36 50H54"/>','Belok kiri','Ujung ikatan condong ke kiri')+
  j(rumputJ(16)+rumputJ(40)+rumputJ(64),'Hati-hati','Tiga ikat rumput berjajar')+
 '</div>')+
 sub('Membaca jejak asli','<table><tr><th>Yang terlihat</th><th>Kemungkinan artinya</th></tr><tr><td>Jejak tumit dalam, jarak langkah biasa</td><td>Orang berjalan</td></tr><tr><td>Ujung kaki dalam, jarak langkah lebar</td><td>Orang berlari</td></tr><tr><td>Jejak dalam, langkah pendek</td><td>Membawa beban berat</td></tr><tr><td>Tepi jejak tajam dan lembap</td><td>Masih baru</td></tr><tr><td>Tepi runtuh atau tertutup daun</td><td>Sudah lama</td></tr><tr><td>4 bantalan jari tanpa bekas cakar</td><td>Kucing (cakarnya disembunyikan)</td></tr><tr><td>4 bantalan jari dengan bekas cakar</td><td>Anjing</td></tr><tr><td>Tiga jari ke depan, satu ke belakang</td><td>Ayam atau burung</td></tr><tr><td>Dua kuku terbelah</td><td>Kambing atau sapi</td></tr></table>')+
 sub('Aturan memasang tanda','<ul><li>Pasang tanda di setiap persimpangan.</li><li>Jangan mencabut tanaman hidup atau mencoret pohon dan bangunan.</li><li>Regu terakhir menghapus semua tanda.</li><li>Kalau tidak menemukan tanda, kembali ke tanda terakhir dan cari lagi bersama-sama.</li><li>Jangan berjalan sendirian. Tetap bersama regu.</li></ul>')+
 '<div class="tip">💡 Sebagian tanda bisa berbeda di tiap daerah. Pembina sebaiknya menjelaskan tanda yang dipakai sebelum penjelajahan.</div>';

window.PramukaTeknik={MORSE:MORSE,SANDI:SANDI,sandi:sandi,geser:geser,SEM:SEM,orang:orang,semHuruf:semHuruf,SEMX:SEMX,AZ:AZ,sub:sub,esc:esc,
  bab:[
   {i:'🔐',t:'Semua sandi',s:'16 sandi + alat pembuat sandi',b:ISI_SANDI},
   {i:'🚩',t:'Semaphore',s:'Isyarat dua bendera, lengkap A–Z',b:ISI_SEM},
   {i:'👣',t:'Tanda jejak',s:'Goresan, batu, rumput, dan jejak asli',b:ISI_JEJAK}
  ]};
})();
