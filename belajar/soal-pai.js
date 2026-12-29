/* ===== Pelajaran Islam IT Arisa: materi & bank soal TK, SD, SMP =====
   Teks Al-Qur'an diambil dari quran.js (bukan diketik). Baris soal: pertanyaan | jawaban | salah; salah; salah | penjelasan | * = Sedang/Sulit */
window.SOAL=H=>{
const {one,mix,mc,soal,kocok,campur,small,big,ar,arOpt,emo,T}=H,Q=window.QURAN,QD=window.QURAN_DOA;
const ayt=(a,lat,arti)=>`<div class="ayt">${ar(a)}${lat?`<i>${lat}</i>`:''}<small>${arti}</small></div>`;

/* ---------- huruf hijaiyah ---------- */
// [huruf, nama, bunyi fathah, banyak titik]
const HJ=[['ا','Alif','a',0],['ب','Ba','ba',1],['ت','Ta','ta',2],['ث','Tsa','tsa',3],['ج','Jim','ja',1],['ح','Ha','ha',0],['خ','Kha','kha',1],['د','Dal','da',0],['ذ','Dzal','dza',1],['ر','Ra','ra',0],['ز','Zai','za',1],['س','Sin','sa',0],['ش','Syin','sya',3],['ص','Shad','sha',0],['ض','Dhad','dha',1],['ط','Tha','tha',0],['ظ','Zha','zha',1],['ع','Ain',"'a",0],['غ','Ghain','gha',1],['ف','Fa','fa',1],['ق','Qaf','qa',2],['ك','Kaf','ka',0],['ل','Lam','la',0],['م','Mim','ma',0],['ن','Nun','na',1],['و','Wau','wa',0],['ه','Ha besar','ha',0],['ي','Ya','ya',2]];
const HQ=HJ.filter(x=>x[0]!=='ه'), kH=kocok();
const hj=x=>`<span class="ar hj" dir="rtl" lang="ar">${x}</span>`;
const hNama=l=>{const x=kH('n',HQ);return mc(`${small('Huruf hijaiyah ini namanya…')}${hj(x[0])}`,x[1],HQ.map(y=>y[1]),`Huruf ${ar(x[0])} namanya <b>${x[1]}</b>.`,l,{say:'Huruf hijaiyah ini namanya apa?'})};
const hCari=l=>{const x=kH('c',HQ);return mc(`${small('Mana huruf…')}${big(x[1])}`,arOpt(x[0]),HQ.map(y=>arOpt(y[0])),`${x[1]} ditulis ${ar(x[0])}.`,l,{say:'Mana huruf '+x[1]+'?',sayAns:'Lihat huruf yang berwarna hijau'})};
const hUrut=l=>{const i=Math.floor(Math.random()*27),x=HJ[i],y=HJ[i+1];return mc(`${small('Huruf setelah ini adalah…')}${hj(x[0])}`,arOpt(y[0]),HJ.filter(z=>z!==x).map(z=>arOpt(z[0])),`Urutannya: ${ar(x[0])} (${x[1]}) lalu ${ar(y[0])} (${y[1]}).`,l,{say:'Huruf apa setelah huruf '+x[1]+'?',sayAns:y[1]})};
const hTitik=l=>{const x=kH('t',HQ);return mc(`${small('Berapa banyak titik pada huruf ini?')}${hj(x[0])}`,x[3]?x[3]+' titik':'Tidak ada titik',['Tidak ada titik','1 titik','2 titik','3 titik'],`Huruf ${x[1]} ${x[3]?'mempunyai '+x[3]+' titik':'tidak mempunyai titik'}.`,l,{say:'Berapa banyak titik pada huruf ini?'})};
const HRK=[['\u064E','a','fathah'],['\u0650','i','kasrah'],['\u064F','u','damah']];
const hHarakat=l=>{const P=HJ.filter(x=>!['ا','ه','ع'].includes(x[0])),x=kH('h',P),k=one(HRK),b=x[2].slice(0,-1);
  if(l===2&&Math.random()<.4)return mc(`${small('Tanda baca (harakat) pada huruf ini adalah…')}${hj(x[0]+k[0])}`,k[2][0].toUpperCase()+k[2].slice(1),['Fathah','Kasrah','Damah','Sukun','Tasydid'],`Fathah berbunyi "a", kasrah "i", damah "u".`,l);
  return mc(`${small('Dibaca apa?')}${hj(x[0]+k[0])}`,b+k[1],[b+'a',b+'i',b+'u',...mix(P).slice(0,4).map(y=>y[2].slice(0,-1)+k[1])],`${x[1]} berharakat ${k[2]} dibaca <b>"${b+k[1]}"</b>.`,l)};
const mHJ=`<p>Huruf hijaiyah adalah huruf Al-Qur’an. Dibaca dari <b>kanan ke kiri</b>.</p><div class="hjg">${HJ.map(x=>`<span>${ar(x[0])}${x[1]}</span>`).join('')}</div><p>Ada dua huruf “Ha”: ${ar('ح')} (Ha kecil, dari tengah tenggorokan) dan ${ar('ه')} (Ha besar, dari pangkal tenggorokan).</p>`;
const mHRK=`<p>Harakat adalah tanda bunyi huruf.</p><table><tr><th>Tanda</th><th>Contoh</th><th>Dibaca</th></tr><tr><td>Fathah (garis di atas)</td><td>${ar('بَ')}</td><td>ba</td></tr><tr><td>Kasrah (garis di bawah)</td><td>${ar('بِ')}</td><td>bi</td></tr><tr><td>Damah (seperti wau kecil)</td><td>${ar('بُ')}</td><td>bu</td></tr><tr><td>Sukun (huruf mati)</td><td>${ar('أَبْ')}</td><td>ab</td></tr><tr><td>Tasydid (huruf ganda)</td><td>${ar('رَبَّ')}</td><td>rabba</td></tr></table>`;

/* ---------- surat pendek ---------- */
const nm=i=>Q[i].n;
function surat(ids){const K=kocok(),semua=Object.keys(Q).map(Number),lain=i=>mix(ids.concat(semua)).filter(x=>x!==i).map(nm);
  const hit={};semua.forEach(i=>Q[i].a.forEach(a=>hit[a[0]]=(hit[a[0]]||0)+1));
  const A=ids.flatMap(i=>Q[i].a.map((a,n)=>({i,n,a}))).filter(x=>hit[x.a[0]]===1&&!(x.i===1&&(x.n===0||x.n===2)));
  const dariSurat=l=>{const x=K('d',A.filter(x=>x.a[0].length<90));return mc(`${small('Ayat ini terdapat dalam surat…')}${ar(x.a[0])}`,nm(x.i),lain(x.i),`Ini ayat ke-${x.n+1} surat ${nm(x.i)}, artinya: “${x.a[1].replace(/"/g,'')}”.`,l,{say:'Ayat ini terdapat dalam surat apa?'})};
  const arti=l=>{const x=K('r',A.filter(x=>x.a[0].length<70&&x.a[1].length<75));return mc(`${small('Arti ayat ini adalah…')}${ar(x.a[0])}`,x.a[1].replace(/"/g,''),A.filter(y=>y.a[1].length<75&&y.i!==x.i).map(y=>y.a[1].replace(/"/g,'')),`Ini ayat ke-${x.n+1} surat ${nm(x.i)}.`,l)};
  const lanjut=l=>{const C=A.filter(x=>Q[x.i].a[x.n+1]&&x.a[0].length<70&&Q[x.i].a[x.n+1][0].length<48),x=K('l',C),y=Q[x.i].a[x.n+1][0];
    return mc(`${small('Lanjutan ayat ini adalah…')}${ar(x.a[0])}`,arOpt(y),A.filter(z=>z.a[0].length<48&&z.i!==x.i).map(z=>arOpt(z.a[0])),`Surat ${nm(x.i)} ayat ${x.n+1} dilanjutkan ayat ${x.n+2}.`,l)};
  const banyak=l=>{const i=K('b',ids),n=Q[i].a.length;return mc(`Surat ${nm(i)} terdiri atas berapa ayat?`,n+' ayat',[n-1,n+1,n+2,n+3,n-2].filter(x=>x>2).map(x=>x+' ayat'),`Surat ${nm(i)} mempunyai ${n} ayat.`,l)};
  const nama=l=>{const i=K('a',ids.filter(x=>x!==112));return mc(`Nama surat ${nm(i)} artinya…`,Q[i].r,semua.filter(x=>x!==i).map(x=>Q[x].r),`${nm(i)} artinya ${Q[i].r.toLowerCase()}.`,l)};
  return l=>one(l===0?[dariSurat,banyak,nama]:l===1?[dariSurat,arti,banyak,nama,lanjut]:[dariSurat,arti,lanjut,lanjut])(l)}
const mSurat=(ids,buka)=>`<p>${buka||'Bacalah pelan-pelan, lalu hafalkan. Mintalah guru atau orang tua menyimak bacaanmu.'}</p>`+ids.map(i=>`<details class="mtr"><summary>${nm(i)}</summary><div><p>Artinya: ${Q[i].r} · ${Q[i].a.length} ayat · ${Q[i].k}</p>${i===1?'':`<div class="ayt">${ar(Q[1].a[0][0])}</div>`}${Q[i].a.map((a,n)=>`<div class="ayt">${ar(a[0])}<small>${n+1}. ${a[1]}</small></div>`).join('')}</div></details>`).join('');

/* ---------- doa harian ---------- */
// [kapan, arab, latin, arti]
const DOA=[
 ['sebelum makan','اَللّٰهُمَّ بَارِكْ لَنَا فِيْمَا رَزَقْتَنَا وَقِنَا عَذَابَ النَّارِ','Allahumma bārik lanā fīmā razaqtanā wa qinā ‘adzāban-nār','Ya Allah, berkahilah rezeki yang Engkau berikan kepada kami dan lindungilah kami dari siksa neraka.'],
 ['sesudah makan','اَلْحَمْدُ لِلّٰهِ الَّذِيْ أَطْعَمَنَا وَسَقَانَا وَجَعَلَنَا مُسْلِمِيْنَ','Alhamdu lillāhil-ladzī ath‘amanā wa saqānā wa ja‘alanā muslimīn','Segala puji bagi Allah yang memberi kami makan dan minum serta menjadikan kami orang Islam.'],
 ['sebelum tidur','بِاسْمِكَ اللّٰهُمَّ أَحْيَا وَأَمُوْتُ','Bismikallāhumma ahyā wa amūt','Dengan nama-Mu ya Allah, aku hidup dan aku mati.'],
 ['bangun tidur','اَلْحَمْدُ لِلّٰهِ الَّذِيْ أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُوْرُ','Alhamdu lillāhil-ladzī ahyānā ba‘da mā amātanā wa ilaihin-nusyūr','Segala puji bagi Allah yang menghidupkan kami setelah mematikan (menidurkan) kami, dan kepada-Nya kami dibangkitkan.'],
 ['masuk kamar mandi','اَللّٰهُمَّ إِنِّيْ أَعُوْذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ','Allahumma innī a‘ūdzu bika minal-khubutsi wal-khabā’its','Ya Allah, aku berlindung kepada-Mu dari setan laki-laki dan setan perempuan.'],
 ['keluar kamar mandi','غُفْرَانَكَ','Ghufrānak','Aku memohon ampunan-Mu.'],
 ['untuk kedua orang tua',QD.ortu,'Rabbirhamhumā kamā rabbayānī shaghīrā','Ya Tuhanku, sayangilah keduanya sebagaimana mereka mendidikku pada waktu kecil. (QS Al-Isra’: 24)'],
 ['mohon ditambah ilmu',QD.ilmu,'Rabbi zidnī ‘ilmā','Ya Tuhanku, tambahkanlah ilmu kepadaku. (QS Taha: 114)'],
 ['masuk masjid','اَللّٰهُمَّ افْتَحْ لِيْ أَبْوَابَ رَحْمَتِكَ','Allahummaftah lī abwāba rahmatik','Ya Allah, bukakanlah untukku pintu-pintu rahmat-Mu.'],
 ['keluar masjid','اَللّٰهُمَّ إِنِّيْ أَسْأَلُكَ مِنْ فَضْلِكَ','Allahumma innī as’aluka min fadhlik','Ya Allah, aku memohon karunia-Mu.'],
 ['keluar rumah','بِسْمِ اللّٰهِ تَوَكَّلْتُ عَلَى اللّٰهِ لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللّٰهِ','Bismillāhi tawakkaltu ‘alallāh, lā haula wa lā quwwata illā billāh','Dengan nama Allah, aku bertawakal kepada Allah. Tiada daya dan kekuatan kecuali dengan pertolongan Allah.'],
 ['naik kendaraan',QD.kendaraan,'Subhānal-ladzī sakhkhara lanā hādzā wa mā kunnā lahū muqrinīn, wa innā ilā rabbinā lamunqalibūn','Mahasuci Allah yang menundukkan semua ini bagi kami, padahal kami sebelumnya tidak mampu menguasainya, dan sesungguhnya kami akan kembali kepada Tuhan kami. (QS Az-Zukhruf: 13–14)'],
 ['kebaikan dunia dan akhirat',QD.dunia,'Rabbanā ātinā fid-dunyā hasanah wa fil-ākhirati hasanah wa qinā ‘adzāban-nār','Ya Tuhan kami, berilah kami kebaikan di dunia dan kebaikan di akhirat, dan lindungilah kami dari azab neraka. (QS Al-Baqarah: 201)']];
const EM={'sebelum makan':'🍽️','sesudah makan':'😋','sebelum tidur':'🛏️','bangun tidur':'🌅','masuk kamar mandi':'🚿','masuk masjid':'🕌','naik kendaraan':'🚗','untuk kedua orang tua':'👨‍👩‍👧'};
function doa(n){const D=DOA.slice(0,n),K=kocok(),lp=x=>x[2].split(' ').slice(0,4).join(' ')+(x[2].split(' ').length>4?'…':'');
  const a=l=>{const x=K('a',D);return mc(`${small('Ini doa apa?')}${ar(x[1])}<span class="small"><i>${x[2]}</i></span>`,'Doa '+x[0],D.map(y=>'Doa '+y[0]),`Artinya: “${x[3]}”`,l,{say:'Ini doa apa? '+x[2]})};
  const b=l=>{const x=K('b',D);return mc(`${EM[x[0]]?emo(EM[x[0]]):''}${small('Bacaan doa '+x[0]+' adalah…')}`,lp(x),D.map(lp),`Lengkapnya: <i>${x[2]}</i>. Artinya: “${x[3]}”`,l,{say:'Bacaan doa '+x[0]+' adalah?'})};
  return l=>one([a,b])(l)}
const mDoa=n=>`<p>Awali kegiatan dengan doa supaya diberkahi Allah.</p>`+DOA.slice(0,n).map(x=>`<p><b>Doa ${x[0]}</b></p>${ayt(x[1],x[2],x[3])}`).join('');

/* ---------- pasangan yang ditanya bolak-balik ---------- */
const AH=[['Ar-Rahman','Maha Pengasih'],['Ar-Rahim','Maha Penyayang'],['Al-Malik','Maha Merajai'],['Al-Quddus','Mahasuci'],['As-Salam','Maha Memberi Kesejahteraan'],['Al-Mu’min','Maha Memberi Keamanan'],['Al-Khaliq','Maha Pencipta'],['Ar-Razzaq','Maha Pemberi Rezeki'],['Al-Alim','Maha Mengetahui'],['As-Sami','Maha Mendengar'],['Al-Bashir','Maha Melihat'],['Al-Ghaffar','Maha Pengampun'],['Al-Karim','Mahamulia'],['Al-Adl','Mahaadil'],['Al-Hayy','Mahahidup'],['Al-Wahid','Maha Esa'],['Al-Khabir','Mahateliti'],['Al-Jami','Maha Mengumpulkan']];
const asma=n=>H.pasang(AH.slice(0,n),a=>`${small('Asmaulhusna')}${big(a)}${small('artinya…')}`,b=>`${small('Asmaulhusna yang artinya')}${big(b)}${small('adalah…')}`,p=>`<b>${p[0]}</b> artinya ${p[1]}.`);
const mAsma=n=>`<p>Asmaulhusna adalah nama-nama Allah yang baik. Jumlahnya 99. Kita berdoa dengan menyebutnya dan meneladaninya dalam sikap sehari-hari.</p><table>${AH.slice(0,n).map(p=>`<tr><td><b>${p[0]}</b></td><td>${p[1]}</td></tr>`).join('')}</table>`;
const ML=[['Jibril','menyampaikan wahyu'],['Mikail','membagikan rezeki dan menurunkan hujan'],['Israfil','meniup sangkakala'],['Izrail','mencabut nyawa'],['Munkar dan Nakir','menanyai manusia di alam kubur'],['Raqib','mencatat amal baik'],['Atid','mencatat amal buruk'],['Malik','menjaga neraka'],['Ridwan','menjaga surga']];
const malaikat=campur(H.pasang(ML,a=>`Tugas Malaikat ${a} adalah…`,b=>`Malaikat yang bertugas ${b} adalah…`,p=>`Malaikat ${p[0]} bertugas ${p[1]}.`),soal(`
Malaikat diciptakan Allah dari…|Cahaya|Api; Tanah; Air|Malaikat diciptakan dari cahaya (nur). Jin dari api, dan Nabi Adam dari tanah.
Sifat malaikat yang benar adalah…|Selalu taat kepada Allah|Kadang membangkang; Suka makan dan minum; Mempunyai nafsu|Malaikat selalu taat, tidak makan, tidak minum, dan tidak mempunyai nafsu.
Beriman kepada malaikat adalah rukun iman ke-…|2|1; 3; 4|Urutannya: Allah, malaikat, kitab, rasul, hari akhir, qada dan qadar.
Banyaknya malaikat yang wajib kita ketahui ada…|10|5; 25; 99|Jumlah malaikat sangat banyak, yang wajib diketahui ada 10.
Sikap orang yang yakin ada malaikat pencatat amal adalah…|Berhati-hati dalam berkata dan berbuat|Berbuat baik hanya bila dilihat orang; Takut belajar; Malas beribadah|Raqib dan Atid mencatat amal kita, jadi kita menjaga ucapan dan perbuatan.`));
const mMalaikat=`<p>Malaikat diciptakan dari cahaya dan selalu taat kepada Allah. Kita wajib mengetahui 10 malaikat:</p><table><tr><th>Malaikat</th><th>Tugas</th></tr>${ML.map(p=>`<tr><td><b>${p[0]}</b></td><td>${p[1]}</td></tr>`).join('')}</table>`;
const KT=[['Taurat','Nabi Musa'],['Zabur','Nabi Daud'],['Injil','Nabi Isa'],['Al-Qur’an','Nabi Muhammad saw.']];
const kitab=campur(H.pasang(KT,a=>`Kitab ${a} diturunkan Allah kepada…`,b=>`Kitab yang diturunkan kepada ${b} adalah…`,p=>`Kitab ${p[0]} diturunkan kepada ${p[1]}.`),soal(`
Kitab suci umat Islam adalah…|Al-Qur’an|Taurat; Zabur; Injil|Al-Qur’an diturunkan kepada Nabi Muhammad saw. sebagai pedoman hidup.
Beriman kepada kitab Allah adalah rukun iman ke-…|3|2; 4; 5|Rukun iman ketiga adalah iman kepada kitab-kitab Allah.
Al-Qur’an terdiri atas…|30 juz dan 114 surat|20 juz dan 100 surat; 30 juz dan 99 surat; 40 juz dan 114 surat|Al-Qur’an terdiri atas 30 juz dan 114 surat.
Surat pertama dalam susunan Al-Qur’an adalah…|Al-Fatihah|Al-Baqarah; An-Nas; Al-Ikhlas|Al-Fatihah artinya pembukaan. Surat terakhir adalah An-Nas.
Surat terpanjang dalam Al-Qur’an adalah…|Al-Baqarah|Al-Fatihah; Yasin; Ali Imran|Al-Baqarah terdiri atas 286 ayat.|*
Peringatan turunnya Al-Qur’an disebut…|Nuzululqur’an|Isra Mikraj; Maulid Nabi; Idulfitri|Nuzululqur’an biasa diperingati pada 17 Ramadan.
Wahyu pertama yang diterima Nabi Muhammad saw. adalah…|Al-Alaq ayat 1–5|Al-Fatihah ayat 1–7; An-Nas ayat 1–6; Al-Baqarah ayat 1–5|Wahyu pertama turun di Gua Hira, yaitu surat Al-Alaq ayat 1–5.
Al-Qur’an diturunkan secara berangsur-angsur selama kira-kira…|23 tahun|1 tahun; 10 tahun; 40 tahun|Sekitar 13 tahun di Makkah dan 10 tahun di Madinah.|*
Lembaran wahyu yang diterima sebagian rasul disebut…|Suhuf|Hadis; Tafsir; Tajwid|Suhuf berbentuk lembaran, tidak dibukukan seperti kitab.|*`));
const mKitab=`<p>Allah menurunkan kitab sebagai petunjuk bagi manusia. Ada empat kitab yang wajib diketahui:</p><table>${KT.map(p=>`<tr><td><b>${p[0]}</b></td><td>${p[1]}</td></tr>`).join('')}</table><p>Al-Qur’an adalah kitab terakhir. Isinya 30 juz dan 114 surat, turun berangsur-angsur selama kira-kira 23 tahun, dan dijaga keasliannya oleh Allah.</p>`;

/* ---------- rukun iman & Islam ---------- */
const RI=['Iman kepada Allah','Iman kepada malaikat','Iman kepada kitab-kitab Allah','Iman kepada rasul-rasul Allah','Iman kepada hari akhir','Iman kepada qada dan qadar'],RS=['Mengucapkan dua kalimat syahadat','Mendirikan salat','Menunaikan zakat','Berpuasa di bulan Ramadan','Menunaikan haji bagi yang mampu'];
const urut=(L,nama)=>l=>{const i=Math.floor(Math.random()*L.length);return Math.random()<.5?mc(`Rukun ${nama} yang ke-${i+1} adalah…`,L[i],L,`Rukun ${nama} ke-${i+1}: ${L[i]}.`,l):mc(`“${L[i]}” adalah rukun ${nama} yang ke-…`,String(i+1),L.map((_,k)=>String(k+1)),`Rukun ${nama} ke-${i+1}: ${L[i]}.`,l)};
const rukun=campur(urut(RI,'iman'),urut(RS,'Islam'),soal(`
Rukun Islam ada…|5|4; 6; 7|Rukun Islam: syahadat, salat, zakat, puasa, haji.
Rukun iman ada…|6|5; 4; 7|Rukun iman: Allah, malaikat, kitab, rasul, hari akhir, qada dan qadar.
Tuhan orang Islam adalah…|Allah Swt.|Malaikat; Nabi; Matahari|Tidak ada tuhan selain Allah.
Nabi terakhir adalah…|Nabi Muhammad saw.|Nabi Adam; Nabi Musa; Nabi Isa|Nabi Muhammad saw. adalah nabi dan rasul terakhir.
Kalimat syahadat diucapkan orang yang…|Masuk Islam|Akan tidur; Akan makan; Naik haji saja|Syahadat adalah rukun Islam pertama.`));
const mRukun=`<p><b>Rukun iman</b> (yang diyakini di hati):</p><ol>${RI.map(x=>`<li>${x}</li>`).join('')}</ol><p><b>Rukun Islam</b> (yang dikerjakan):</p><ol>${RS.map(x=>`<li>${x}</li>`).join('')}</ol><p><b>Dua kalimat syahadat</b></p>${ayt('أَشْهَدُ أَنْ لَا إِلٰهَ إِلَّا اللّٰهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا رَسُوْلُ اللّٰهِ','Asyhadu allā ilāha illallāh, wa asyhadu anna Muhammadar rasūlullāh','Aku bersaksi bahwa tidak ada tuhan selain Allah, dan aku bersaksi bahwa Nabi Muhammad adalah utusan Allah.')}`;

/* ---------- adab, ciptaan Allah, kalimat baik ---------- */
const adab=soal(`
Sebelum makan kita membaca…|Basmalah dan doa|Hamdalah; Istigfar; Salam|Awali dengan “Bismillah”, akhiri dengan “Alhamdulillah”.
Makan dan minum sebaiknya memakai tangan…|Kanan|Kiri; Kanan dan kiri; Terserah|Rasulullah mengajarkan makan dan minum dengan tangan kanan.
Saat bertemu teman muslim kita mengucapkan…|Assalamualaikum|Alhamdulillah; Astagfirullah; Innalillahi|“Assalamualaikum” artinya semoga keselamatan tercurah kepadamu.
Jawaban salam adalah…|Waalaikumussalam|Alhamdulillah; Amin; Bismillah|Menjawab salam hukumnya wajib.
Setelah bersin kita mengucapkan…|Alhamdulillah|Bismillah; Astagfirullah; Subhanallah|Yang mendengar menjawab “Yarhamukallah”.
Saat menguap sebaiknya kita…|Menutup mulut|Berteriak; Tertawa; Membuka mulut lebar|Menutup mulut saat menguap adalah adab yang baik.
Kepada ayah dan ibu kita harus…|Hormat dan patuh|Membantah; Berteriak; Berbohong|Berbakti kepada orang tua diperintahkan Allah.
Jika berbuat salah kepada teman, kita…|Meminta maaf|Diam saja; Menyalahkan teman; Pergi|Meminta maaf dan memaafkan adalah akhlak mulia.
Bila menemukan uang milik orang lain, sebaiknya…|Dikembalikan|Disimpan sendiri; Dibelikan jajan; Dibuang|Mengembalikan barang orang lain adalah sikap jujur dan amanah.
Kata yang baik ketika meminta bantuan adalah…|Tolong|Cepat; Awas; Hei|Biasakan berkata tolong, maaf, dan terima kasih.
Membuang sampah sebaiknya di…|Tempat sampah|Sungai; Jalan; Kelas|Islam mencintai kebersihan.
Saat makan sebaiknya posisi kita…|Duduk|Berdiri; Berlari; Berbaring|Makan dan minum sambil duduk adalah adab yang baik.`);
const mAdab=`<ul><li>Mengucapkan <b>salam</b> ketika bertemu, dan menjawabnya.</li><li>Makan dan minum sambil duduk, dengan tangan kanan, diawali <b>basmalah</b>.</li><li>Hormat dan patuh kepada ayah, ibu, dan guru.</li><li>Berkata <b>tolong, maaf, dan terima kasih</b>.</li><li>Jujur: mengembalikan barang yang bukan milik kita.</li><li>Menjaga kebersihan badan, kelas, dan rumah.</li></ul>`;
const kalimat=H.pasang([['Bismillah','memulai pekerjaan baik'],['Alhamdulillah','mendapat nikmat'],['Astagfirullah','menyadari berbuat salah'],['Innalillahi wa inna ilaihi rajiun','mendengar musibah'],['Insyaallah','berjanji melakukan sesuatu'],['Masyaallah','melihat sesuatu yang indah atau menakjubkan']],a=>`Kalimat “${a}” diucapkan ketika…`,b=>`Ketika ${b}, kita mengucapkan…`,p=>`“${p[0]}” diucapkan ketika ${p[1]}.`);
const mKal=`<table><tr><th>Kalimat</th><th>Diucapkan ketika</th></tr><tr><td>Bismillah</td><td>memulai pekerjaan baik</td></tr><tr><td>Alhamdulillah</td><td>mendapat nikmat</td></tr><tr><td>Astagfirullah</td><td>menyadari berbuat salah</td></tr><tr><td>Subhanallah</td><td>memuji kesucian Allah</td></tr><tr><td>Masyaallah</td><td>melihat sesuatu yang indah</td></tr><tr><td>Insyaallah</td><td>berjanji</td></tr><tr><td>Innalillahi wa inna ilaihi rajiun</td><td>mendengar musibah</td></tr></table>`;
const cipta=soal(`
Matahari, bulan, dan bintang diciptakan oleh…|Allah|Manusia; Malaikat; Hewan|Allah menciptakan seluruh alam.
Yang termasuk ciptaan Allah adalah…|🌳 Pohon|🚗 Mobil; 🪑 Kursi; 📚 Buku|Pohon ciptaan Allah. Mobil, kursi, dan buku dibuat manusia.
Yang dibuat oleh manusia adalah…|🏠 Rumah|🌊 Laut; ⛰️ Gunung; 🌙 Bulan|Rumah dibuat manusia dari bahan yang Allah ciptakan.
Kita punya dua mata untuk…|Melihat|Mendengar; Mencium; Berjalan|Kita bersyukur Allah memberi mata untuk melihat.
Kita punya dua telinga untuk…|Mendengar|Melihat; Makan; Memegang|Telinga dipakai mendengar hal yang baik.
Cara bersyukur kepada Allah adalah…|Mengucap Alhamdulillah|Marah-marah; Mengeluh; Merusak mainan|Bersyukur dengan ucapan dan perbuatan baik.
Kepada kucing dan hewan lain kita harus…|Menyayangi|Memukul; Mengganggu; Menendang|Hewan juga makhluk Allah.
Tempat ibadah umat Islam adalah…|🕌 Masjid|🏥 Rumah sakit; 🏪 Toko; 🏦 Bank|Di masjid kita salat dan mengaji.
Kitab suci umat Islam adalah…|Al-Qur’an|Buku cerita; Majalah; Kamus|Al-Qur’an adalah firman Allah.
Nabi kita adalah…|Nabi Muhammad saw.|Malaikat Jibril; Pak Guru; Ayah|Nabi Muhammad saw. teladan kita.
Hari raya umat Islam setelah puasa Ramadan adalah…|Idulfitri|Iduladha; Maulid Nabi; Hari Guru|Idulfitri jatuh pada 1 Syawal.
Bulan puasa disebut bulan…|Ramadan|Januari; Syawal; Muharam|Umat Islam berpuasa pada bulan Ramadan.`);
const mCipta=`<p>Allah menciptakan langit, bumi, matahari, hewan, tumbuhan, dan kita semua. 🌞🌙🌳🐱</p><ul><li>Kita <b>bersyukur</b> dengan mengucap Alhamdulillah.</li><li>Kita menyayangi hewan dan merawat tanaman.</li><li>Tuhan kita Allah, nabi kita Muhammad saw., kitab kita Al-Qur’an.</li><li>Kita beribadah di masjid.</li></ul>`;

/* ---------- wudu & salat ---------- */
const wudu=soal(`
Sebelum salat kita harus…|Berwudu|Makan; Tidur; Berlari|Wudu adalah syarat sah salat.
Wudu dilakukan dengan…|Air suci|Air teh; Pasir pantai; Sabun saja|Wudu memakai air yang suci dan menyucikan.
Setelah membasuh wajah, kita membasuh…|Kedua tangan sampai siku|Kedua kaki; Telinga; Rambut|Urutan rukunnya: niat, wajah, tangan sampai siku, sebagian kepala, kaki sampai mata kaki, tertib.
Anggota wudu yang terakhir dibasuh adalah…|Kedua kaki sampai mata kaki|Wajah; Kepala; Kedua tangan|Kaki dibasuh sampai mata kaki.
Kepala saat berwudu cukup…|Diusap|Dibasuh sampai basah kuyup; Diberi sabun; Dilewati|Kepala diusap, sedangkan wajah, tangan, dan kaki dibasuh.
Pengganti wudu ketika tidak ada air adalah…|Tayamum|Mandi; Istinja; Sujud|Tayamum memakai debu yang suci.
Tayamum menggunakan…|Debu yang suci|Air hujan; Daun; Abu rokok|Debu suci diusapkan ke wajah dan kedua tangan.
Yang membatalkan wudu adalah…|Buang angin|Berbicara; Minum; Tersenyum|Segala yang keluar dari qubul dan dubur membatalkan wudu.
Anggota tubuh yang diusap saat tayamum adalah…|Wajah dan kedua tangan|Wajah dan kaki; Kepala dan kaki; Hanya tangan|Tayamum hanya mengusap wajah dan kedua tangan.|*
Membasuh anggota wudu masing-masing tiga kali hukumnya…|Sunah|Wajib; Haram; Makruh|Yang wajib satu kali, tiga kali itu sunah.|*
Mengerjakan wudu secara berurutan disebut…|Tertib|Niat; Khusyuk; Tawaf|Tertib artinya berurutan.|*`);
const mWudu=`<p>Wudu adalah bersuci sebelum salat. <b>Rukun wudu</b> (mazhab Syafi’i):</p><ol><li>Niat</li><li>Membasuh wajah</li><li>Membasuh kedua tangan sampai siku</li><li>Mengusap sebagian kepala</li><li>Membasuh kedua kaki sampai mata kaki</li><li>Tertib (berurutan)</li></ol><p><b>Niat wudu</b></p>${ayt('نَوَيْتُ الْوُضُوْءَ لِرَفْعِ الْحَدَثِ الْأَصْغَرِ فَرْضًا لِلّٰهِ تَعَالٰى','Nawaitul wudhū’a liraf‘il hadatsil ashghari fardhal lillāhi ta‘ālā','Aku berniat wudu untuk menghilangkan hadas kecil, fardu karena Allah Ta’ala.')}<p>Sunahnya: membaca basmalah, mencuci telapak tangan, berkumur, membersihkan hidung, mengusap telinga, dan mengulang tiga kali. Bila tidak ada air, diganti <b>tayamum</b> dengan debu suci pada wajah dan kedua tangan.</p>`;
const SL=[['Subuh','2'],['Zuhur','4'],['Asar','4'],['Magrib','3'],['Isya','4']];
const rakaat=l=>{const s=one(SL);return Math.random()<.65?mc(`Salat ${s[0]} dikerjakan berapa rakaat?`,s[1]+' rakaat',['2 rakaat','3 rakaat','4 rakaat','5 rakaat'],`Subuh 2, Zuhur 4, Asar 4, Magrib 3, Isya 4. Seluruhnya 17 rakaat.`,l):(i=>mc(`Salat wajib setelah ${SL[i][0]} adalah…`,SL[(i+1)%5][0],SL.filter((_,k)=>k!==i).map(x=>x[0]),'Urutannya: Subuh, Zuhur, Asar, Magrib, Isya.',l))(Math.floor(Math.random()*5))};
const salat=campur(rakaat,soal(`
Salat wajib dalam sehari semalam ada…|5 waktu|3 waktu; 4 waktu; 7 waktu|Subuh, Zuhur, Asar, Magrib, dan Isya.
Jumlah rakaat salat wajib sehari semalam adalah…|17 rakaat|15 rakaat; 20 rakaat; 11 rakaat|2 + 4 + 4 + 3 + 4 = 17 rakaat.
Salat dimulai dengan…|Takbiratulihram|Salam; Rukuk; Sujud|Salat dimulai dengan takbir dan diakhiri dengan salam.
Salat diakhiri dengan…|Salam|Takbir; Rukuk; Iktidal|Menoleh ke kanan lalu ke kiri sambil mengucap salam.
Gerakan membungkuk dengan tangan memegang lutut disebut…|Rukuk|Sujud; Iktidal; Tahiyat|Saat rukuk punggung lurus dan tangan memegang lutut.
Bangun berdiri tegak setelah rukuk disebut…|Iktidal|Sujud; Qiyam; Tahiyat|Iktidal artinya berdiri tegak kembali setelah rukuk.
Kiblat umat Islam adalah…|Kakbah di Makkah|Masjid Nabawi; Masjidilaqsa; Gua Hira|Kita salat menghadap Kakbah.
Surat yang wajib dibaca pada setiap rakaat adalah…|Al-Fatihah|Al-Ikhlas; An-Nas; Al-Asr|Al-Fatihah adalah rukun salat.
Panggilan untuk salat disebut…|Azan|Takbir; Zikir; Khotbah|Orang yang mengumandangkan azan disebut muazin.
Orang yang memimpin salat berjemaah disebut…|Imam|Makmum; Muazin; Khatib|Yang mengikuti imam disebut makmum.
Anggota badan yang menempel saat sujud ada…|7|5; 6; 8|Dahi (dengan hidung), dua telapak tangan, dua lutut, dan ujung dua kaki.|*
Salat berjemaah lebih utama daripada salat sendirian dengan selisih…|27 derajat|7 derajat; 10 derajat; 100 derajat|Berdasarkan hadis riwayat Bukhari dan Muslim.|*
Yang membatalkan salat adalah…|Berbicara dengan sengaja|Membaca doa; Memejamkan mata sebentar; Batuk|Berbicara dengan sengaja di luar bacaan salat membatalkan salat.|*`));
const mSalat=`<table><tr><th>Salat</th><th>Rakaat</th></tr>${SL.map(x=>`<tr><td>${x[0]}</td><td>${x[1]}</td></tr>`).join('')}</table><p><b>Urutan gerakan:</b> niat dan takbiratulihram → bersedekap membaca Al-Fatihah → rukuk → iktidal → sujud → duduk di antara dua sujud → sujud kedua → … → tahiyat akhir → salam.</p><p><b>Bacaan rukuk</b></p>${ayt('سُبْحَانَ رَبِّيَ الْعَظِيْمِ وَبِحَمْدِهِ','Subhāna rabbiyal ‘azhīmi wa bihamdih (3×)','Mahasuci Tuhanku Yang Mahaagung dan dengan memuji-Nya.')}<p><b>Bacaan sujud</b></p>${ayt('سُبْحَانَ رَبِّيَ الْأَعْلَى وَبِحَمْدِهِ','Subhāna rabbiyal a‘lā wa bihamdih (3×)','Mahasuci Tuhanku Yang Mahatinggi dan dengan memuji-Nya.')}`;

/* ---------- nabi & rasul ---------- */
const nabi=soal(`
Nabi yang pertama adalah…|Nabi Adam a.s.|Nabi Nuh a.s.; Nabi Ibrahim a.s.; Nabi Muhammad saw.|Nabi Adam a.s. adalah manusia pertama.
Nabi yang terakhir adalah…|Nabi Muhammad saw.|Nabi Isa a.s.; Nabi Musa a.s.; Nabi Adam a.s.|Nabi Muhammad saw. adalah penutup para nabi.
Nabi yang membuat bahtera (kapal) besar adalah…|Nabi Nuh a.s.|Nabi Yunus a.s.; Nabi Musa a.s.; Nabi Daud a.s.|Nabi Nuh a.s. membuat bahtera atas perintah Allah sebelum banjir besar.
Nabi yang tidak terbakar api adalah…|Nabi Ibrahim a.s.|Nabi Musa a.s.; Nabi Isa a.s.; Nabi Yusuf a.s.|Allah menjadikan api dingin dan menyelamatkan Nabi Ibrahim a.s.
Nabi yang tongkatnya dapat membelah laut adalah…|Nabi Musa a.s.|Nabi Sulaiman a.s.; Nabi Nuh a.s.; Nabi Saleh a.s.|Dengan izin Allah, Nabi Musa a.s. membelah laut untuk menyelamatkan kaumnya dari Firaun.
Nabi yang ditelan ikan besar adalah…|Nabi Yunus a.s.|Nabi Nuh a.s.; Nabi Lut a.s.; Nabi Hud a.s.|Nabi Yunus a.s. berdoa di dalam perut ikan dan diselamatkan Allah.
Nabi yang mengerti bahasa hewan adalah…|Nabi Sulaiman a.s.|Nabi Daud a.s.; Nabi Ayub a.s.; Nabi Yahya a.s.|Nabi Sulaiman a.s. juga seorang raja yang adil.
Nabi yang sangat sabar saat sakit adalah…|Nabi Ayub a.s.|Nabi Yusuf a.s.; Nabi Idris a.s.; Nabi Zakaria a.s.|Kesabaran Nabi Ayub a.s. menjadi teladan.
Nabi yang membangun Kakbah bersama putranya, Nabi Ismail, adalah…|Nabi Ibrahim a.s.|Nabi Adam a.s.; Nabi Musa a.s.; Nabi Daud a.s.|Nabi Ibrahim a.s. dan Nabi Ismail a.s. meninggikan fondasi Kakbah.
Nabi yang dapat melunakkan besi adalah…|Nabi Daud a.s.|Nabi Sulaiman a.s.; Nabi Isa a.s.; Nabi Yunus a.s.|Nabi Daud a.s. juga menerima kitab Zabur.|*
Banyaknya nabi dan rasul yang wajib diketahui ada…|25|10; 99; 5|Dimulai dari Nabi Adam a.s. sampai Nabi Muhammad saw.
Rasul yang mempunyai ketabahan luar biasa bergelar…|Ululazmi|Khulafaurasyidin; Sahabat; Wali|Ululazmi: Nuh, Ibrahim, Musa, Isa, dan Muhammad.|*
Yang BUKAN rasul Ululazmi adalah…|Nabi Yusuf a.s.|Nabi Nuh a.s.; Nabi Ibrahim a.s.; Nabi Musa a.s.|Ululazmi ada lima: Nuh, Ibrahim, Musa, Isa, dan Muhammad.|*
Sifat wajib rasul yang artinya jujur adalah…|Sidik|Amanah; Tablig; Fatanah|Sidik = jujur, amanah = dapat dipercaya, tablig = menyampaikan, fatanah = cerdas.
Sifat wajib rasul yang artinya dapat dipercaya adalah…|Amanah|Sidik; Tablig; Fatanah|Amanah artinya dapat dipercaya.
Sifat tablig artinya…|Menyampaikan wahyu|Cerdas; Jujur; Sabar|Rasul menyampaikan semua wahyu Allah.|*
Sifat fatanah artinya…|Cerdas|Jujur; Sabar; Dermawan|Lawan sifat fatanah adalah baladah (bodoh).|*`);
const mNabi=`<p>Nabi dan rasul diutus Allah untuk membimbing manusia. Yang wajib diketahui ada <b>25</b>, dari Nabi Adam a.s. sampai Nabi Muhammad saw.</p><table><tr><th>Nabi</th><th>Kisah / mukjizat</th></tr><tr><td>Nuh a.s.</td><td>membuat bahtera saat banjir besar</td></tr><tr><td>Ibrahim a.s.</td><td>tidak terbakar api, membangun Kakbah</td></tr><tr><td>Musa a.s.</td><td>tongkatnya membelah laut</td></tr><tr><td>Yunus a.s.</td><td>diselamatkan dari perut ikan</td></tr><tr><td>Sulaiman a.s.</td><td>mengerti bahasa hewan</td></tr><tr><td>Isa a.s.</td><td>menyembuhkan orang sakit dengan izin Allah</td></tr><tr><td>Muhammad saw.</td><td>menerima Al-Qur’an</td></tr></table><p><b>Sifat wajib rasul:</b> sidik (jujur), amanah (dapat dipercaya), tablig (menyampaikan), fatanah (cerdas).</p><p><b>Ululazmi:</b> Nuh, Ibrahim, Musa, Isa, Muhammad.</p>`;
const rasul=soal(`
Nabi Muhammad saw. lahir di kota…|Makkah|Madinah; Yerusalem; Taif|Beliau lahir di Makkah pada Tahun Gajah (sekitar 571 M).
Tahun kelahiran Nabi Muhammad saw. disebut…|Tahun Gajah|Tahun Hijriah; Tahun Duka; Tahun Kuda|Pada tahun itu pasukan bergajah Abrahah menyerang Makkah.
Ayah Nabi Muhammad saw. bernama…|Abdullah|Abu Talib; Abdul Muttalib; Hamzah|Ayah beliau Abdullah dan ibunya Aminah.
Ibu Nabi Muhammad saw. bernama…|Aminah|Khadijah; Halimah; Fatimah|Halimah adalah ibu susuan beliau.
Istri pertama Nabi Muhammad saw. adalah…|Khadijah|Aminah; Aisyah; Fatimah|Khadijah r.a. adalah orang pertama yang beriman kepada beliau.
Nabi Muhammad saw. menerima wahyu pertama di…|Gua Hira|Gua Sur; Masjidilharam; Bukit Safa|Wahyu disampaikan Malaikat Jibril ketika beliau berusia 40 tahun.
Karena kejujurannya, Nabi Muhammad saw. digelari…|Al-Amin|As-Siddiq; Al-Faruq; Saifullah|Al-Amin artinya yang dapat dipercaya.
Perpindahan Nabi Muhammad saw. dari Makkah ke Madinah disebut…|Hijrah|Isra; Mikraj; Haji|Hijrah terjadi tahun 622 M dan menjadi awal kalender Hijriah.
Pada peristiwa Isra Mikraj, Nabi menerima perintah…|Salat lima waktu|Puasa; Zakat; Haji|Isra: Masjidilharam ke Masjidilaqsa. Mikraj: naik ke Sidratulmuntaha.
Paman yang mengasuh Nabi setelah kakeknya wafat adalah…|Abu Talib|Abu Jahal; Abu Lahab; Hamzah|Abu Talib mengasuh dan melindungi beliau.|*
Masjid pertama yang dibangun Nabi saat hijrah adalah…|Masjid Quba|Masjid Nabawi; Masjidilharam; Masjidilaqsa|Masjid Quba dibangun sebelum beliau tiba di pusat kota Madinah.|*
Penduduk Madinah yang menolong kaum pendatang disebut…|Kaum Ansar|Kaum Muhajirin; Kaum Quraisy; Kaum Tsamud|Muhajirin adalah orang yang berhijrah, Ansar adalah penolong.|*
Peristiwa kembalinya kaum muslim ke Makkah dengan damai disebut…|Fathu Makkah|Perang Badar; Perang Uhud; Baiat Aqabah|Fathu Makkah terjadi pada tahun 8 Hijriah.|*
Perang pertama yang besar dalam sejarah Islam adalah…|Perang Badar|Perang Uhud; Perang Khandak; Perang Tabuk|Perang Badar terjadi pada 17 Ramadan tahun 2 Hijriah.|*`);
const mRasul=`<ul><li>Lahir di Makkah pada <b>Tahun Gajah</b> (sekitar 571 M). Ayahnya Abdullah, ibunya Aminah.</li><li>Diasuh kakeknya, Abdul Muttalib, lalu pamannya, Abu Talib.</li><li>Digelari <b>Al-Amin</b> karena jujur.</li><li>Usia 40 tahun menerima wahyu pertama di <b>Gua Hira</b> (Al-Alaq 1–5).</li><li><b>Isra Mikraj</b>: menerima perintah salat lima waktu.</li><li><b>Hijrah</b> ke Madinah tahun 622 M, awal kalender Hijriah.</li><li><b>Fathu Makkah</b> tahun 8 Hijriah.</li></ul>`;
const khulafa=soal(`
Khalifah pertama setelah Nabi Muhammad saw. wafat adalah…|Abu Bakar as-Siddiq|Umar bin Khattab; Usman bin Affan; Ali bin Abi Talib|Urutannya: Abu Bakar, Umar, Usman, Ali.
Khalifah kedua adalah…|Umar bin Khattab|Abu Bakar as-Siddiq; Usman bin Affan; Ali bin Abi Talib|Umar r.a. bergelar Al-Faruq.
Khalifah ketiga adalah…|Usman bin Affan|Umar bin Khattab; Abu Bakar as-Siddiq; Ali bin Abi Talib|Usman r.a. bergelar Zun-Nurain.
Khalifah keempat adalah…|Ali bin Abi Talib|Usman bin Affan; Umar bin Khattab; Abu Bakar as-Siddiq|Ali r.a. adalah sepupu sekaligus menantu Nabi.
Gelar Umar bin Khattab adalah…|Al-Faruq|As-Siddiq; Zun-Nurain; Al-Amin|Al-Faruq artinya pembeda antara yang benar dan yang salah.
Gelar Abu Bakar adalah…|As-Siddiq|Al-Faruq; Zun-Nurain; Saifullah|As-Siddiq artinya yang membenarkan.
Sahabat yang menemani Nabi di Gua Sur saat hijrah adalah…|Abu Bakar|Umar; Usman; Bilal|Abu Bakar r.a. menemani Nabi berhijrah.
Penyeragaman (pembukuan) mushaf Al-Qur’an dilakukan pada masa…|Usman bin Affan|Umar bin Khattab; Ali bin Abi Talib; Umar bin Abdul Aziz|Mushafnya dikenal sebagai Mushaf Usmani.|*
Penetapan kalender Hijriah dilakukan pada masa…|Umar bin Khattab|Abu Bakar as-Siddiq; Usman bin Affan; Ali bin Abi Talib|Umar r.a. menetapkan tahun hijrah sebagai tahun pertama.|*
Khulafaurasyidin artinya…|Para khalifah yang mendapat petunjuk|Para nabi yang sabar; Para malaikat; Para panglima perang|Mereka empat khalifah pertama setelah Rasulullah.
Sahabat yang menjadi muazin Rasulullah adalah…|Bilal bin Rabah|Khalid bin Walid; Salman al-Farisi; Zaid bin Sabit|Suara azan Bilal r.a. sangat merdu.
Sahabat yang mengusulkan penggalian parit pada Perang Khandak adalah…|Salman al-Farisi|Bilal bin Rabah; Hamzah; Ali bin Abi Talib|Khandak artinya parit.|*`);
const mKhulafa=`<p>Khulafaurasyidin adalah empat khalifah pertama setelah Rasulullah wafat.</p><table><tr><th>Khalifah</th><th>Gelar / jasa</th></tr><tr><td>1. Abu Bakar</td><td>As-Siddiq. Mengumpulkan tulisan Al-Qur’an</td></tr><tr><td>2. Umar bin Khattab</td><td>Al-Faruq. Menetapkan kalender Hijriah</td></tr><tr><td>3. Usman bin Affan</td><td>Zun-Nurain. Menyeragamkan mushaf Al-Qur’an</td></tr><tr><td>4. Ali bin Abi Talib</td><td>Sepupu dan menantu Nabi, terkenal berilmu dan berani</td></tr></table>`;

/* ---------- puasa, zakat, haji ---------- */
const puasa=soal(`
Puasa wajib dikerjakan pada bulan…|Ramadan|Syawal; Muharam; Zulhijah|Puasa Ramadan adalah rukun Islam ke-4.
Makan sebelum berpuasa pada waktu dini hari disebut…|Sahur|Berbuka; Imsak; Takjil|Sahur hukumnya sunah dan mengandung berkah.
Waktu berbuka puasa adalah saat…|Magrib|Asar; Isya; Zuhur|Berbuka disegerakan ketika matahari terbenam.
Salat sunah malam khusus pada bulan Ramadan adalah…|Tarawih|Duha; Istisqa; Gerhana|Tarawih dikerjakan setelah Isya.
Malam yang lebih baik daripada seribu bulan adalah…|Lailatulqadar|Malam Jumat; Malam Idulfitri; Malam Isra Mikraj|Dijelaskan dalam surat Al-Qadr.
Yang membatalkan puasa adalah…|Makan dan minum dengan sengaja|Makan karena lupa; Mandi; Tidur siang|Orang yang makan karena lupa tetap melanjutkan puasanya.
Puasa sunah yang dikerjakan setiap minggu adalah puasa…|Senin dan Kamis|Selasa dan Rabu; Jumat dan Sabtu; Minggu|Rasulullah biasa berpuasa Senin dan Kamis.
Puasa pada 9 Zulhijah disebut puasa…|Arafah|Asyura; Syawal; Daud|Puasa Arafah disunahkan bagi yang tidak berhaji.|*
Puasa pada 10 Muharam disebut puasa…|Asyura|Arafah; Tarwiyah; Daud|Puasa Asyura tanggal 10 Muharam.|*
Hari yang diharamkan berpuasa adalah…|Idulfitri|Hari Senin; Hari Kamis; 10 Muharam|Haram berpuasa pada Idulfitri, Iduladha, dan hari tasyrik.|*
Mengganti puasa yang ditinggalkan disebut…|Qada|Fidyah; Kafarat; Imsak|Orang sakit atau musafir mengqada puasa di hari lain.|*
Puasa sehari dan berbuka sehari disebut puasa…|Daud|Arafah; Syawal; Nazar|Puasa Daud adalah puasa sunah yang paling disukai Allah.|*`);
const mPuasa=`<p>Puasa adalah menahan diri dari makan, minum, dan hal yang membatalkan, dari terbit fajar sampai terbenam matahari, disertai niat.</p><ul><li><b>Rukun:</b> niat dan menahan diri dari yang membatalkan.</li><li><b>Sunah:</b> sahur, menyegerakan berbuka, tarawih, tadarus, sedekah.</li><li><b>Puasa sunah:</b> Senin–Kamis, enam hari Syawal, Arafah (9 Zulhijah), Asyura (10 Muharam), Daud.</li><li><b>Haram berpuasa:</b> Idulfitri, Iduladha, dan hari tasyrik (11–13 Zulhijah).</li></ul>`;
const zakat=soal(`
Zakat yang dikeluarkan menjelang Idulfitri adalah…|Zakat fitrah|Zakat mal; Infak; Wakaf|Zakat fitrah wajib bagi setiap muslim yang mampu.
Zakat fitrah biasanya berupa…|Makanan pokok|Pakaian; Emas; Buku|Di Indonesia biasanya beras.
Banyaknya zakat fitrah tiap orang kira-kira…|2,5 kg beras|1 kg beras; 5 kg beras; 10 kg beras|Setara satu sha’, kira-kira 2,5 kg atau 3,5 liter beras.
Zakat harta disebut juga…|Zakat mal|Zakat fitrah; Sedekah; Hibah|Mal artinya harta.
Besar zakat emas dan tabungan adalah…|2,5%|5%; 10%; 20%|Setelah mencapai nisab dan haul, dikeluarkan 2,5%.|*
Batas minimal harta yang wajib dizakati disebut…|Nisab|Haul; Mustahik; Muzaki|Haul adalah masa kepemilikan satu tahun.|*
Orang yang berhak menerima zakat disebut…|Mustahik|Muzaki; Amil; Munfik|Mustahik ada delapan golongan (asnaf).
Orang yang wajib membayar zakat disebut…|Muzaki|Mustahik; Fakir; Mualaf|Muzaki adalah pembayar zakat.
Petugas yang mengelola zakat disebut…|Amil|Mualaf; Garim; Sabil|Amil mengumpulkan dan membagikan zakat.
Orang yang baru masuk Islam disebut…|Mualaf|Amil; Garim; Musafir|Mualaf termasuk penerima zakat.|*
Golongan penerima zakat ada…|8|4; 5; 10|Fakir, miskin, amil, mualaf, riqab, garim, fisabilillah, dan ibnusabil.|*
Memberi senyum kepada saudara termasuk…|Sedekah|Zakat; Wakaf; Riba|Rasulullah bersabda bahwa senyum kepada saudaramu adalah sedekah.
Memberikan tanah untuk masjid agar terus dimanfaatkan disebut…|Wakaf|Zakat; Hibah; Pinjaman|Pahala wakaf terus mengalir selama dimanfaatkan.|*`);
const mZakat=`<ul><li><b>Zakat fitrah:</b> sekitar 2,5 kg makanan pokok per orang, dibayar pada bulan Ramadan sampai sebelum salat Idulfitri.</li><li><b>Zakat mal (harta):</b> misalnya emas dan tabungan 2,5% bila sudah mencapai nisab dan haul (satu tahun).</li><li><b>Muzaki</b> = pembayar zakat, <b>mustahik</b> = penerima, <b>amil</b> = pengelola.</li><li><b>8 golongan penerima:</b> fakir, miskin, amil, mualaf, riqab, garim, fisabilillah, ibnusabil.</li><li>Infak, sedekah, dan wakaf hukumnya sunah.</li></ul>`;
const haji=soal(`
Ibadah haji dilaksanakan di…|Makkah|Madinah; Yerusalem; Taif|Haji dilaksanakan di Makkah dan sekitarnya (Arafah, Muzdalifah, Mina).
Haji wajib dikerjakan bagi yang mampu sebanyak…|Sekali seumur hidup|Setiap tahun; Dua kali; Lima tahun sekali|Selebihnya sunah.
Mengelilingi Kakbah tujuh kali disebut…|Tawaf|Sai; Wukuf; Tahalul|Tawaf dimulai dari arah Hajar Aswad.
Berjalan antara bukit Safa dan Marwah disebut…|Sai|Tawaf; Wukuf; Ihram|Sai mengenang perjuangan Siti Hajar mencari air.
Berdiam di Padang Arafah pada 9 Zulhijah disebut…|Wukuf|Tawaf; Sai; Mabit|Wukuf adalah puncak ibadah haji.
Memotong rambut setelah haji atau umrah disebut…|Tahalul|Ihram; Miqat; Tawaf|Tahalul menandai selesainya larangan ihram.
Batas waktu dan tempat memulai ihram disebut…|Miqat|Mabit; Tahalul; Wukuf|Miqat ada dua: zamani (waktu) dan makani (tempat).|*
Haji dilaksanakan pada bulan…|Zulhijah|Ramadan; Syawal; Muharam|Puncaknya 9 Zulhijah di Arafah.
Yang membedakan haji dari umrah adalah…|Wukuf di Arafah|Tawaf; Sai; Ihram|Umrah tidak ada wukuf dan boleh dikerjakan kapan saja.|*
Penyembelihan hewan pada Iduladha disebut…|Kurban|Akikah; Dam; Zakat|Waktunya 10–13 Zulhijah.
Penyembelihan kambing karena kelahiran anak disebut…|Akikah|Kurban; Wakaf; Dam|Sunah dilaksanakan pada hari ketujuh.|*
Seekor sapi dapat dikurbankan untuk…|7 orang|1 orang; 5 orang; 10 orang|Seekor kambing untuk satu orang, sapi untuk tujuh orang.|*
Kurban meneladani ketaatan Nabi Ibrahim dan putranya, yaitu…|Nabi Ismail|Nabi Yusuf; Nabi Yakub; Nabi Lut|Allah mengganti Nabi Ismail dengan hewan sembelihan.`);
const mHaji=`<p>Haji wajib sekali seumur hidup bagi yang mampu, pada bulan Zulhijah.</p><p><b>Rukun haji:</b></p><ol><li>Ihram (niat)</li><li>Wukuf di Arafah</li><li>Tawaf ifadah</li><li>Sai</li><li>Tahalul</li><li>Tertib</li></ol><p><b>Umrah</b> sama, tetapi tanpa wukuf dan boleh kapan saja.</p><p><b>Kurban:</b> 10–13 Zulhijah, kambing untuk 1 orang, sapi untuk 7 orang. <b>Akikah:</b> syukuran kelahiran anak.</p>`;

/* ---------- akidah lanjut, akhlak, halal haram ---------- */
const akhir=soal(`
Hari akhir disebut juga hari…|Kiamat|Raya; Jumat; Libur|Beriman kepada hari akhir adalah rukun iman ke-5.
Hancurnya seluruh alam semesta disebut kiamat…|Kubra|Sugra; Kecil; Sementara|Kiamat kubra = kiamat besar, kiamat sugra = kiamat kecil seperti kematian.
Contoh kiamat sugra adalah…|Kematian seseorang|Hancurnya bumi; Terbelahnya langit; Terbit matahari dari barat|Bencana dan kematian termasuk kiamat sugra.
Hari dibangkitkannya manusia dari kubur disebut…|Yaumulba’as|Yaumulhisab; Yaumulmizan; Yaumuljaza|Ba’as artinya kebangkitan.|*
Hari perhitungan amal disebut…|Yaumulhisab|Yaumulba’as; Yaumulmahsyar; Yaumulqiyamah|Hisab artinya perhitungan.|*
Hari penimbangan amal disebut…|Yaumulmizan|Yaumulhisab; Yaumulba’as; Yaumulmahsyar|Mizan artinya timbangan.|*
Yang mengetahui kapan kiamat terjadi hanyalah…|Allah Swt.|Malaikat; Nabi; Jin|Tidak ada makhluk yang mengetahuinya.
Ketetapan Allah sejak zaman azali disebut…|Qada|Qadar; Ikhtiar; Tawakal|Qadar adalah perwujudan dari ketetapan itu.|*
Beriman kepada qada dan qadar adalah rukun iman ke-…|6|3; 4; 5|Rukun iman terakhir.
Takdir yang dapat diubah dengan usaha dan doa disebut takdir…|Muallaq|Mubram; Azali; Kubra|Contohnya kepandaian, karena bisa diusahakan dengan belajar.|*
Contoh takdir mubram adalah…|Waktu kematian|Nilai ulangan; Kesehatan; Kepandaian|Takdir mubram tidak dapat diubah manusia.|*
Setelah berusaha sungguh-sungguh dan berdoa, kita…|Bertawakal kepada Allah|Berputus asa; Menyalahkan orang; Bermalas-malasan|Ikhtiar, doa, lalu tawakal.
Balasan bagi orang yang beriman dan beramal saleh adalah…|Surga|Neraka; Harta; Pangkat|Allah menjanjikan surga bagi orang yang beriman dan beramal saleh.`);
const mAkhir=`<p><b>Hari akhir.</b> Kiamat sugra (kecil) misalnya kematian dan bencana. Kiamat kubra (besar) adalah hancurnya seluruh alam.</p><ul><li>Yaumulba’as: hari kebangkitan</li><li>Yaumulmahsyar: hari berkumpul</li><li>Yaumulhisab: hari perhitungan</li><li>Yaumulmizan: hari penimbangan</li><li>Yaumuljaza: hari pembalasan</li></ul><p><b>Qada</b> adalah ketetapan Allah sejak zaman azali, <b>qadar</b> adalah perwujudannya. Takdir <b>mubram</b> tidak dapat diubah (kematian), takdir <b>muallaq</b> dapat diusahakan (kepandaian). Kita wajib ikhtiar, berdoa, lalu bertawakal.</p>`;
const akhlak=soal(`
Berkata sesuai kenyataan disebut…|Jujur|Dusta; Riya; Hasad|Jujur membuat kita dipercaya.
Tidak suka melihat orang lain mendapat nikmat disebut…|Hasad (iri dengki)|Tawaduk; Qanaah; Syukur|Hasad merusak hati dan persaudaraan.
Rendah hati disebut juga…|Tawaduk|Takabur; Riya; Bakhil|Lawan tawaduk adalah takabur (sombong).
Merasa cukup dengan pemberian Allah disebut…|Qanaah|Tamak; Hasad; Boros|Qanaah membuat hati tenang.
Berbuat baik supaya dipuji orang disebut…|Riya|Ikhlas; Sabar; Amanah|Ibadah harus ikhlas karena Allah.
Menceritakan keburukan orang lain disebut…|Gibah|Tabayun; Ukhuwah; Nasihat|Al-Hujurat ayat 12 melarang gibah.
Memeriksa kebenaran berita sebelum menyebarkannya disebut…|Tabayun|Gibah; Fitnah; Namimah|Penting di media sosial. Lihat Al-Hujurat ayat 6.|*
Menyebarkan perkataan untuk mengadu domba disebut…|Namimah|Tabayun; Tasamuh; Tawaduk|Namimah termasuk dosa besar.|*
Saling menghormati antarpemeluk agama disebut…|Tasamuh (toleransi)|Takabur; Ujub; Israf|Toleransi berarti menghormati tanpa mencampuradukkan ibadah.
Berlebih-lebihan dalam membelanjakan harta disebut…|Israf|Qanaah; Infak; Zuhud|Allah tidak menyukai orang yang berlebih-lebihan.|*
Yang termasuk tanda orang munafik adalah…|Bila berjanji, ia mengingkari|Bila berjanji, ia menepati; Bila dipercaya, ia amanah; Bila berbicara, ia jujur|Tanda munafik ada tiga: berdusta, ingkar janji, dan khianat (HR Bukhari dan Muslim).
Orang yang kuat menurut Rasulullah adalah orang yang…|Dapat menahan amarah|Menang bergulat; Paling besar badannya; Paling kaya|HR Bukhari dan Muslim.|*
Jika tidak bisa berkata baik, sebaiknya kita…|Diam|Berteriak; Mengejek; Mengeluh|“Hendaklah ia berkata baik atau diam.” (HR Bukhari dan Muslim)
Sebaik-baik manusia dalam mempelajari Al-Qur’an adalah yang…|Mempelajari dan mengajarkannya|Menyimpannya di lemari; Menghiasnya; Menjualnya|HR Bukhari.`);
const mAkhlak=`<table><tr><th>Akhlak terpuji</th><th>Lawannya</th></tr><tr><td>Jujur</td><td>Dusta</td></tr><tr><td>Tawaduk (rendah hati)</td><td>Takabur (sombong)</td></tr><tr><td>Ikhlas</td><td>Riya (ingin dipuji)</td></tr><tr><td>Qanaah (merasa cukup)</td><td>Tamak (rakus)</td></tr><tr><td>Tabayun (memeriksa berita)</td><td>Fitnah, gibah, namimah</td></tr><tr><td>Hemat</td><td>Israf (berlebihan)</td></tr></table><p><b>Hadis:</b> “Barang siapa beriman kepada Allah dan hari akhir, hendaklah ia berkata baik atau diam.” (HR Bukhari dan Muslim)</p><p>“Tidak beriman salah seorang di antara kalian hingga ia mencintai saudaranya seperti mencintai dirinya sendiri.” (HR Bukhari dan Muslim)</p>`;
const halal=soal(`
Makanan yang boleh dimakan menurut Islam disebut…|Halal|Haram; Syubhat; Najis|Allah memerintahkan makan yang halal dan baik (tayib).
Yang haram dimakan adalah…|Daging babi|Daging ayam; Ikan laut; Telur|Haram: bangkai, darah, daging babi, dan yang disembelih tidak atas nama Allah.
Bangkai yang halal dimakan adalah…|Ikan|Ayam; Kambing; Sapi|Bangkai ikan dan belalang halal.|*
Minuman yang memabukkan hukumnya…|Haram|Halal; Makruh; Sunah|Khamar haram, sedikit maupun banyak.
Sesuatu yang belum jelas halal dan haramnya disebut…|Syubhat|Mubah; Najis; Tayib|Sebaiknya syubhat ditinggalkan.|*
Tayib artinya…|Baik dan menyehatkan|Mahal; Manis; Banyak|Makanan sebaiknya halal dan tayib.
Tambahan yang diminta pada pinjaman uang disebut…|Riba|Laba; Zakat; Hibah|Allah menghalalkan jual beli dan mengharamkan riba (Al-Baqarah: 275).|*
Jual beli dalam Islam harus didasari…|Kerelaan kedua pihak|Paksaan; Tipuan; Riba|Penjual dan pembeli harus sama-sama rela.
Mengurangi timbangan saat berjualan hukumnya…|Haram|Mubah; Sunah; Makruh|Itu termasuk menipu.
Barang yang dijual cacat, penjual sebaiknya…|Memberi tahu pembeli|Diam saja; Menyembunyikannya; Menaikkan harga|Penjual muslim harus jujur.
Menyembelih hewan harus menyebut nama…|Allah|Nabi; Malaikat; Pemilik hewan|Membaca basmalah saat menyembelih.
Najis yang berasal dari anjing dan babi disebut najis…|Mugalazah|Mukhafafah; Mutawasitah; Hukmiyah|Dibasuh tujuh kali, salah satunya dengan tanah.|*`);
const mHalal=`<p>Allah memerintahkan kita makan yang <b>halal dan tayib</b> (baik).</p><ul><li><b>Haram:</b> bangkai (kecuali ikan dan belalang), darah, daging babi, hewan yang disembelih bukan atas nama Allah, dan khamar.</li><li><b>Syubhat:</b> belum jelas halal haramnya, sebaiknya dihindari.</li><li><b>Jual beli:</b> harus jujur dan saling rela. <b>Riba</b> diharamkan.</li></ul>`;

/* ---------- khusus SMP ---------- */
const TJ=[['Izhar halqi','ءهعحغخ','dibaca jelas'],['Idgam bigunah','ينمو','dileburkan dengan mendengung'],['Idgam bilagunah','لر','dileburkan tanpa mendengung'],['Iqlab','ب','diubah menjadi bunyi mim'],['Ikhfa hakiki','تثجدذزسشصضطظفقك','dibaca samar dan mendengung']];
const tajNun=l=>{const t=one(TJ),x=one([...t[1]]);if(Math.random()<.3){const lain=TJ.filter(y=>y!==t).flatMap(y=>[...y[1]]);return mc(`Yang termasuk huruf ${t[0].toLowerCase()} adalah…`,arOpt(x),lain.map(arOpt),`Huruf ${t[0].toLowerCase()}: ${ar([...t[1]].join(' '))}`,l)}
  return mc(`${small('Nun sukun atau tanwin bertemu huruf')}${hj(x)}${small('hukum bacaannya…')}`,t[0],TJ.map(y=>y[0]),`${t[0]} (${t[2]}). Hurufnya: ${ar([...t[1]].join(' '))}`,l)};
const tajMim=l=>{const M=[['Ikhfa syafawi','ب'],['Idgam mimi','م'],['Izhar syafawi','تثجدكلنيسر']],t=one(M),x=one([...t[1]]);return mc(`${small('Mim sukun bertemu huruf')}${hj(x)}${small('hukum bacaannya…')}`,t[0],['Ikhfa syafawi','Idgam mimi','Izhar syafawi','Iqlab'],'Mim sukun bertemu ba = ikhfa syafawi, bertemu mim = idgam mimi, bertemu huruf lain = izhar syafawi.',l)};
const tajAl=l=>{const K='ابغحجكوخفعقيمه',S='تثدذرزسشصضطظلن',k=Math.random()<.5,x=one([...(k?K:S)]);return mc(`${small('Alif lam ('+ar('ال')+') bertemu huruf')}${hj(x)}${small('termasuk…')}`,k?'Alif lam qamariyah':'Alif lam syamsiyah',['Alif lam qamariyah','Alif lam syamsiyah','Idgam mimi','Iqlab'],k?'Qamariyah: “al” dibaca jelas, misalnya Al-Qamar.':'Syamsiyah: “al” lebur ke huruf berikutnya, misalnya Asy-Syams.',l)};
const tajMad=soal(`
Panjang bacaan mad tabii adalah…|2 harakat|4 harakat; 5 harakat; 6 harakat|Mad tabii (mad asli) dibaca 2 harakat atau 1 alif.
Huruf mad ada tiga, yaitu…|Alif, wau, ya|Ba, ta, tsa; Lam, mim, nun; Qaf, kaf, lam|Alif setelah fathah, wau sukun setelah damah, ya sukun setelah kasrah.
Mad tabii bertemu hamzah dalam satu kata disebut mad…|Wajib muttasil|Jaiz munfasil; Arid lissukun; Lin|Contohnya “jā’a”, dibaca 4–5 harakat.|*
Mad tabii bertemu hamzah di lain kata disebut mad…|Jaiz munfasil|Wajib muttasil; Badal; Lazim|Contohnya “innā a‘thainā”.|*
Mad tabii bertemu huruf yang dimatikan karena waqaf disebut mad…|Arid lissukun|Lin; Iwad; Badal|Boleh dibaca 2, 4, atau 6 harakat.|*
Huruf qalqalah adalah…|Ba, jim, dal, tha, qaf|Alif, wau, ya; Lam, ra, nun; Fa, kaf, mim|Disingkat “baju di thaqa” (ba, jim, dal, tha, qaf).
Qalqalah di akhir kata karena waqaf disebut qalqalah…|Kubra|Sugra; Wusta; Asli|Kubra memantul lebih kuat, misalnya akhir ayat “ahad”.|*
Ilmu tentang cara membaca Al-Qur’an dengan benar disebut ilmu…|Tajwid|Tafsir; Fikih; Hadis|Membaca Al-Qur’an dengan tajwid hukumnya wajib.
Mempelajari ilmu tajwid hukumnya…|Fardu kifayah|Fardu ain; Mubah; Makruh|Mempelajari teorinya fardu kifayah, mengamalkannya fardu ain.|*`);
const mTaj1=`<p><b>Hukum nun sukun dan tanwin</b></p><table><tr><th>Hukum</th><th>Huruf</th></tr>${TJ.map(t=>`<tr><td><b>${t[0]}</b><br>${t[2]}</td><td>${ar([...t[1]].join(' '))}</td></tr>`).join('')}</table><p><b>Alif lam qamariyah</b> dibaca jelas (Al-Qamar), <b>alif lam syamsiyah</b> dilebur (Asy-Syams).</p>`;
const mTaj2=`<p><b>Mim sukun:</b> bertemu ${ar('ب')} ikhfa syafawi, bertemu ${ar('م')} idgam mimi, bertemu huruf lain izhar syafawi.</p><p><b>Qalqalah</b> (memantul): ${ar('ب ج د ط ق')}. Sugra di tengah kata, kubra di akhir karena waqaf.</p><p><b>Mad:</b></p><ul><li>Mad tabii: 2 harakat</li><li>Mad wajib muttasil: bertemu hamzah dalam satu kata</li><li>Mad jaiz munfasil: bertemu hamzah di lain kata</li><li>Mad arid lissukun: karena waqaf, 2/4/6 harakat</li></ul>`;
const sumber=soal(`
Sumber hukum Islam yang pertama adalah…|Al-Qur’an|Hadis; Ijtihad; Ijmak|Al-Qur’an, lalu hadis, kemudian ijtihad.
Sumber hukum Islam yang kedua adalah…|Hadis|Al-Qur’an; Ijtihad; Kias|Hadis menjelaskan isi Al-Qur’an.
Usaha sungguh-sungguh para ulama menetapkan hukum disebut…|Ijtihad|Tawakal; Tabayun; Tilawah|Orang yang berijtihad disebut mujtahid.
Kesepakatan para ulama mujtahid disebut…|Ijmak|Kias; Hadis; Fatwa|Ijmak termasuk hasil ijtihad.|*
Menyamakan hukum suatu perkara baru dengan yang sudah ada disebut…|Kias (qiyas)|Ijmak; Hadis; Uruf|Karena ada persamaan sebab (ilat).|*
Orang yang meriwayatkan hadis disebut…|Rawi|Sanad; Matan; Mujtahid|Sanad = rangkaian perawi, matan = isi hadis.|*
Isi atau teks hadis disebut…|Matan|Sanad; Rawi; Takhrij|Matan adalah isi hadis.|*
Hadis yang paling kuat dan dapat dijadikan dalil disebut hadis…|Sahih|Daif; Maudu; Matruk|Maudu adalah hadis palsu.
Hadis berupa persetujuan (diamnya) Nabi disebut hadis…|Taqririyah|Qauliyah; Fi’liyah; Qudsiyah|Qauliyah = ucapan, fi’liyah = perbuatan, taqririyah = ketetapan.|*
Perbuatan yang jika dikerjakan berpahala dan jika ditinggalkan tidak berdosa disebut…|Sunah|Wajib; Haram; Mubah|Hukum taklifi: wajib, sunah, haram, makruh, mubah.
Perbuatan yang jika ditinggalkan berpahala dan jika dikerjakan berdosa disebut…|Haram|Makruh; Mubah; Sunah|Haram adalah larangan yang tegas.
Perbuatan yang boleh dikerjakan dan boleh ditinggalkan disebut…|Mubah|Wajib; Haram; Makruh|Mubah artinya boleh.`);
const mSumber=`<ol><li><b>Al-Qur’an</b>: firman Allah.</li><li><b>Hadis</b>: ucapan, perbuatan, dan ketetapan Nabi. Bagiannya: sanad, matan, rawi.</li><li><b>Ijtihad</b>: usaha ulama menetapkan hukum, misalnya ijmak dan kias.</li></ol><p><b>Hukum taklifi:</b> wajib, sunah, mubah, makruh, haram.</p>`;
const ruksah=soal(`
Keringanan dalam menjalankan ibadah disebut…|Rukhsah|Qada; Kafarat; Fidyah|Misalnya musafir boleh menjamak dan mengqasar salat.
Mengumpulkan dua salat dalam satu waktu disebut…|Jamak|Qasar; Qada; Sunah|Contoh: Zuhur dengan Asar.
Meringkas salat empat rakaat menjadi dua rakaat disebut…|Qasar|Jamak; Qada; Iktidal|Yang boleh diqasar: Zuhur, Asar, Isya.
Salat yang TIDAK boleh dijamak adalah…|Subuh|Zuhur; Magrib; Isya|Pasangan jamak: Zuhur–Asar dan Magrib–Isya.
Salat yang tidak dapat diqasar adalah…|Magrib|Zuhur; Asar; Isya|Hanya salat empat rakaat yang bisa diqasar.
Mengerjakan Zuhur dan Asar pada waktu Zuhur disebut jamak…|Takdim|Takhir; Qasar; Muttasil|Takdim di waktu pertama, takhir di waktu kedua.|*
Mengerjakan Magrib dan Isya pada waktu Isya disebut jamak…|Takhir|Takdim; Qasar; Munfasil|Takhir artinya diakhirkan.|*
Sujud karena lupa dalam salat disebut sujud…|Sahwi|Syukur; Tilawah; Tahiyat|Dilakukan dua kali sebelum atau sesudah salam.
Sujud ketika mendapat nikmat besar disebut sujud…|Syukur|Sahwi; Tilawah; Rukun|Dilakukan sekali di luar salat.
Sujud ketika membaca atau mendengar ayat sajdah disebut sujud…|Tilawah|Sahwi; Syukur; Akhir|Tilawah artinya bacaan.
Salat Jumat bagi laki-laki muslim yang mukim hukumnya…|Fardu ain|Fardu kifayah; Sunah; Mubah|Salat Jumat 2 rakaat, didahului dua khotbah.
Menyalatkan jenazah hukumnya…|Fardu kifayah|Fardu ain; Sunah; Makruh|Bila sudah ada yang melakukan, gugur kewajiban yang lain.|*
Salat jenazah dikerjakan dengan…|4 takbir tanpa rukuk dan sujud|2 rakaat; 3 takbir; 4 rakaat|Dilakukan sambil berdiri.|*`);
const mRuksah=`<p><b>Rukhsah</b> adalah keringanan. Musafir boleh:</p><ul><li><b>Jamak</b>: Zuhur–Asar atau Magrib–Isya. Takdim di waktu pertama, takhir di waktu kedua.</li><li><b>Qasar</b>: 4 rakaat menjadi 2 (Zuhur, Asar, Isya).</li></ul><p><b>Sujud di luar rukun:</b> sahwi (lupa), syukur (mendapat nikmat), tilawah (ayat sajdah).</p><p><b>Salat Jumat</b> fardu ain bagi laki-laki, <b>salat jenazah</b> fardu kifayah dengan empat takbir.</p>`;
const dinasti=soal(`
Pendiri Dinasti Umayah adalah…|Muawiyah bin Abi Sufyan|Harun ar-Rasyid; Abdurrahman ad-Dakhil; Al-Mansur|Bani Umayah berdiri tahun 661 M.
Pusat pemerintahan Bani Umayah berada di…|Damaskus|Bagdad; Kairo; Makkah|Damaskus sekarang ibu kota Suriah.
Khalifah Bani Umayah yang terkenal adil dan sederhana adalah…|Umar bin Abdul Aziz|Yazid bin Muawiyah; Al-Walid; Marwan|Pada masanya hadis mulai dibukukan secara resmi.
Pusat pemerintahan Bani Abbasiyah berada di…|Bagdad|Damaskus; Kordoba; Madinah|Bagdad dibangun oleh Khalifah Al-Mansur.
Masa keemasan Abbasiyah terjadi pada masa…|Harun ar-Rasyid dan Al-Ma’mun|Muawiyah dan Yazid; Abu Bakar dan Umar; Saladin|Ilmu pengetahuan berkembang pesat.
Perpustakaan dan pusat penerjemahan di Bagdad bernama…|Baitulhikmah|Masjid Kordoba; Al-Azhar; Istana Alhambra|Baitulhikmah berkembang pesat pada masa Al-Ma’mun.
Ilmuwan muslim yang dikenal sebagai perintis aljabar adalah…|Al-Khawarizmi|Ibnu Sina; Ibnu Battutah; Al-Gazali|Kata “algoritma” berasal dari namanya.
Ilmuwan muslim penulis Al-Qanun fi at-Tibb adalah…|Ibnu Sina|Al-Khawarizmi; Ibnu Rusyd; Jabir bin Hayyan|Ibnu Sina (Avicenna) ahli kedokteran.
Ilmuwan muslim yang berjasa dalam ilmu optik adalah…|Ibnu al-Haitsam|Ibnu Khaldun; Al-Farabi; Imam Syafi’i|Bukunya Kitab al-Manazir.|*
Tokoh yang dikenal sebagai bapak kimia Islam adalah…|Jabir bin Hayyan|Al-Kindi; Al-Battani; Ibnu Khaldun|Di Barat dikenal sebagai Geber.|*
Pendiri Bani Umayah di Andalusia adalah…|Abdurrahman ad-Dakhil|Tariq bin Ziyad; Muawiyah; Harun ar-Rasyid|Pusatnya di Kordoba, Spanyol.|*
Panglima yang memimpin pasukan muslim masuk ke Andalusia tahun 711 M adalah…|Tariq bin Ziyad|Khalid bin Walid; Saladin; Amr bin As|Namanya diabadikan menjadi Gibraltar (Jabal Tariq).|*`);
const mDinasti=`<table><tr><th>Umayah (661–750 M)</th><th>Abbasiyah (750–1258 M)</th></tr><tr><td>Pendiri: Muawiyah bin Abi Sufyan</td><td>Pendiri: Abu al-Abbas as-Saffah</td></tr><tr><td>Pusat: Damaskus</td><td>Pusat: Bagdad</td></tr><tr><td>Umar bin Abdul Aziz: pembukuan hadis</td><td>Harun ar-Rasyid & Al-Ma’mun: masa keemasan, Baitulhikmah</td></tr></table><p><b>Ilmuwan muslim:</b> Al-Khawarizmi (aljabar), Ibnu Sina (kedokteran), Ibnu al-Haitsam (optik), Jabir bin Hayyan (kimia).</p>`;
const nusantara=soal(`
Kerajaan Islam yang biasa disebut sebagai yang pertama di Nusantara adalah…|Samudra Pasai|Demak; Mataram; Banten|Samudra Pasai berada di Aceh, rajanya Sultan Malik as-Saleh.
Kerajaan Islam pertama di Pulau Jawa adalah…|Demak|Samudra Pasai; Gowa; Ternate|Raja pertamanya Raden Patah.
Pendakwah Islam di Pulau Jawa yang berjumlah sembilan disebut…|Wali Songo|Khulafaurasyidin; Ululazmi; Kaum Ansar|Songo artinya sembilan.
Wali yang berdakwah dengan wayang kulit adalah…|Sunan Kalijaga|Sunan Ampel; Sunan Kudus; Sunan Gresik|Beliau memanfaatkan seni dan budaya.
Nama lain Sunan Gresik adalah…|Maulana Malik Ibrahim|Raden Paku; Ja’far Sadiq; Raden Said|Beliau termasuk wali yang paling awal berdakwah.|*
Nama lain Sunan Giri adalah…|Raden Paku|Raden Said; Raden Patah; Raden Rahmat|Beliau mendirikan pesantren di Giri, Gresik.|*
Wali yang berdakwah di Jawa Barat (Cirebon) adalah…|Sunan Gunung Jati|Sunan Muria; Sunan Bonang; Sunan Drajat|Nama lainnya Syarif Hidayatullah.
Salah satu cara penyebaran Islam di Indonesia adalah melalui…|Perdagangan|Peperangan; Paksaan; Penjajahan|Juga lewat pernikahan, pendidikan, dan kesenian.
Pendiri Muhammadiyah adalah…|K.H. Ahmad Dahlan|K.H. Hasyim Asy’ari; Buya Hamka; H.O.S. Tjokroaminoto|Muhammadiyah berdiri 18 November 1912 di Yogyakarta.
Pendiri Nahdlatul Ulama adalah…|K.H. Hasyim Asy’ari|K.H. Ahmad Dahlan; Ki Hajar Dewantara; Buya Hamka|NU berdiri 31 Januari 1926 di Surabaya.
Kesultanan Aceh mencapai puncak kejayaan pada masa…|Sultan Iskandar Muda|Sultan Hasanuddin; Sultan Agung; Raden Patah|Memerintah tahun 1607–1636.|*
Kesultanan Islam yang berpusat di Medan adalah…|Kesultanan Deli|Kesultanan Gowa; Kesultanan Ternate; Kesultanan Banten|Peninggalannya Istana Maimun dan Masjid Raya Al-Mashun.`);
const mNus=`<ul><li>Islam masuk ke Nusantara lewat <b>perdagangan, pernikahan, pendidikan, dan kesenian</b>.</li><li><b>Kerajaan:</b> Samudra Pasai, Aceh, Demak, Banten, Mataram, Gowa, Ternate, Tidore, dan Kesultanan Deli di Medan.</li><li><b>Wali Songo:</b> Gresik, Ampel, Bonang, Drajat, Kudus, Giri, Kalijaga, Muria, Gunung Jati.</li><li><b>Organisasi:</b> Muhammadiyah (K.H. Ahmad Dahlan, 1912), NU (K.H. Hasyim Asy’ari, 1926).</li></ul>`;

const tHj=T('Huruf hijaiyah',l=>one(l===0?[hNama,hCari]:[hNama,hCari,hUrut,hTitik])(l),mHJ), tDoa=n=>T('Doa harian',doa(n),mDoa(n)), tS=(ids,t)=>T('Surat pendek',surat(ids),mSurat(ids,t)), tR=T('Rukun iman dan rukun Islam',rukun,mRukun),
 tA=T('Adab dan sopan santun',adab,mAdab),tK=T('Kalimat baik (tayibah)',kalimat,mKal),tW=T('Wudu dan tayamum',wudu,mWudu),tSl=T('Salat',salat,mSalat),tN=T('Kisah nabi dan rasul',nabi,mNabi),tAs=n=>T('Asmaulhusna',asma(n),mAsma(n)),
 tPu=T('Puasa',puasa,mPuasa),tZ=T('Zakat dan sedekah',zakat,mZakat),tHa=T('Haji, umrah, dan kurban',haji,mHaji),tRs=T('Sejarah Nabi Muhammad saw.',rasul,mRasul),tAk=T('Akhlak terpuji dan tercela',akhlak,mAkhlak),tHl=T('Halal, haram, dan jual beli',halal,mHalal),
 tKi=T('Kitab-kitab Allah',kitab,mKitab),tAh=T('Hari akhir, qada dan qadar',akhir,mAkhir),tMa=T('Malaikat Allah',malaikat,mMalaikat),tTj1=T('Tajwid: nun sukun dan alif lam',l=>one([tajNun,tajNun,tajAl])(l),mTaj1),tTj2=T('Tajwid: mim sukun, qalqalah, mad',l=>one([tajMim,tajMad,tajMad])(l),mTaj2);
return {id:'pai',nama:'Pelajaran Islam',logo:'☪',sub:{tk:'Hijaiyah, doa, adab',sd:'Al-Qur’an, akidah, ibadah, akhlak, kisah',smp:'Al-Qur’an, akidah, fikih, akhlak, sejarah'},G:{
 A:[tHj,tDoa(6),T('Ciptaan Allah',cipta,mCipta),tA], B:[tHj,tDoa(8),T('Ciptaan Allah',cipta,mCipta),tA,tK,tS([1,112,113,114],'Dengarkan guru membaca, lalu tirukan.')],
 1:[tHj,T('Harakat',hHarakat,mHRK),tS([1,112,103]),tR,tDoa(8),tA], 2:[T('Harakat',hHarakat,mHRK),tS([1,112,113,114,108]),tAs(8),tW,tDoa(11),tK],
 3:[tS([1,108,110,111,112,113,114]),tSl,tN,tAs(12),tDoa(13),tA], 4:[tS([95,103,105,106,107,109,110]),tMa,tN,tSl,tAs(18),tAk],
 5:[tS([96,97,99,101,102,104,107]),tKi,tPu,tZ,T('Khulafaurasyidin dan sahabat',khulafa,mKhulafa),tRs], 6:[tS([93,94,96,98,99,100]),tAh,tHl,tHa,tRs,tAk],
 7:[tTj1,T('Sumber dan hukum Islam',sumber,mSumber),T('Rukhsah, sujud, salat Jumat',ruksah,mRuksah),tAs(18),tAk,T('Bani Umayah dan Abbasiyah',dinasti,mDinasti)],
 8:[tTj2,tKi,tPu,tHl,T('Bani Umayah dan Abbasiyah',dinasti,mDinasti),tAk], 9:[T('Tajwid lengkap',l=>one([tajNun,tajMim,tajAl,tajMad])(l),mTaj1+mTaj2),tAh,tZ,tHa,T('Islam di Nusantara',nusantara,mNus),T('Sumber dan hukum Islam',sumber,mSumber)]}};
};
