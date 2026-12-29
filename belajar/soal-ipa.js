/* ===== IPA / IPAS IT Arisa: materi & bank soal TK, SD, SMP =====
   Baris soal: pertanyaan | jawaban | salah; salah; salah | penjelasan | * = Sedang/Sulit */
window.SOAL=H=>{
const {one,mix,h,mc,soal,pasang,kocok,campur,small,big,emo,fmt,T}=H;
const ul=(...a)=>`<ul>${a.map(x=>`<li>${x}</li>`).join('')}</ul>`,tb=(hd,...r)=>`<table>${hd?`<tr>${hd.split('|').map(x=>`<th>${x}</th>`).join('')}</tr>`:''}${r.map(x=>`<tr>${x.split('|').map(y=>`<td>${y}</td>`).join('')}</tr>`).join('')}</table>`,rumus=t=>`<div class="ayt" style="font-weight:800;font-size:18px">${t}</div>`;
const acak=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
// soal hitungan: nilai benar + pengecoh dari kesalahan yang umum
function hit(q,v,satuan,salah,exp,l){const f=x=>fmt(Math.round(x*100)/100)+(satuan?' '+satuan:''),a=f(v),P=[];for(const x of salah.concat([v*2,v/2,v*10,v+5,v+10,v+1]))if(x>0&&isFinite(x)&&f(x)!==a&&!P.includes(f(x))&&P.length<3)P.push(f(x));return mc(q,a,P,exp,l)}

/* ---------- TK & SD awal ---------- */
const HW=[['🐱','kucing','meong'],['🐶','anjing','guk guk'],['🐄','sapi','moo'],['🐔','ayam','kukuruyuk'],['🦆','bebek','kwek kwek'],['🐐','kambing','mbek'],['🐦','burung','cuit cuit'],['🐸','katak','kwok kwok'],['🐍','ular','desis'],['🦁','singa','auman']];
const kh=kocok(),suara=l=>{const x=kh('s',HW.slice(0,8));return mc(`${emo(x[0])}${small('Suara '+x[1]+' adalah…')}`,cap(x[2]),HW.slice(0,8).map(y=>cap(y[2])),`Suara ${x[1]}: “${x[2]}”.`,l,{say:'Bagaimana suara '+x[1]+'?'})};
function cap(s){return s[0].toUpperCase()+s.slice(1)}
const hewanTK=campur(suara,soal(`
Hewan yang bisa terbang adalah…|🐦 Burung|🐟 Ikan; 🐄 Sapi; 🐱 Kucing|Burung terbang dengan sayapnya.
Hewan yang hidup di air adalah…|🐟 Ikan|🐔 Ayam; 🐐 Kambing; 🐱 Kucing|Ikan bernapas dan berenang di dalam air.
Hewan yang berkaki dua adalah…|🐔 Ayam|🐄 Sapi; 🐱 Kucing; 🐐 Kambing|Ayam berkaki dua. Sapi, kucing, dan kambing berkaki empat.
Hewan yang tidak punya kaki adalah…|🐍 Ular|🐶 Anjing; 🐔 Ayam; 🐸 Katak|Ular bergerak dengan melata.
Hewan yang belalainya panjang adalah…|🐘 Gajah|🦁 Singa; 🐴 Kuda; 🐒 Monyet|Gajah mengambil makanan dengan belalainya.
Hewan yang lehernya sangat panjang adalah…|🦒 Jerapah|🐘 Gajah; 🐯 Harimau; 🐰 Kelinci|Jerapah makan daun di pohon yang tinggi.
Kelinci suka makan…|🥕 Wortel|🍖 Daging; 🐟 Ikan; 🍰 Kue|Kelinci pemakan tumbuhan.
Hewan yang menghasilkan susu adalah…|🐄 Sapi|🐔 Ayam; 🐟 Ikan; 🐍 Ular|Susu yang kita minum banyak berasal dari sapi.
Hewan yang menghasilkan telur untuk kita makan adalah…|🐔 Ayam|🐱 Kucing; 🐐 Kambing; 🐴 Kuda|Ayam bertelur.
Hewan yang menghasilkan madu adalah…|🐝 Lebah|🐜 Semut; 🦋 Kupu-kupu; 🐞 Kepik|Lebah mengumpulkan sari bunga menjadi madu.
Hewan yang bisa hidup di air dan di darat adalah…|🐸 Katak|🐟 Ikan; 🐦 Burung; 🐐 Kambing|Katak hidup di air dan di darat.
Kulit sapi ditutupi oleh…|Rambut|Bulu; Sisik; Cangkang|Burung dan ayam berbulu, ikan bersisik, sapi berambut.`));
const mHewanTK=`<p>Hewan bermacam-macam. Ada yang terbang 🐦, berenang 🐟, berjalan 🐄, melompat 🐸, dan melata 🐍.</p>${tb('Hewan|Suara',...HW.slice(0,8).map(x=>`${x[0]} ${x[1]}|${x[2]}`))}${ul('Penutup tubuh: burung <b>berbulu</b>, ikan <b>bersisik</b>, kucing dan sapi <b>berambut</b>.','Kita harus menyayangi hewan.')}`;
const indra=soal(`
Kita melihat dengan…|👁️ Mata|👂 Telinga; 👃 Hidung; 👅 Lidah|Mata adalah indra penglihatan.
Kita mendengar dengan…|👂 Telinga|👁️ Mata; 👃 Hidung; ✋ Tangan|Telinga adalah indra pendengaran.
Kita mencium bau dengan…|👃 Hidung|👂 Telinga; 👅 Lidah; 👁️ Mata|Hidung adalah indra pembau (penciuman).
Kita merasakan manis dan asin dengan…|👅 Lidah|👃 Hidung; 👂 Telinga; ✋ Tangan|Lidah adalah indra pengecap.
Kita merasakan halus dan kasar dengan…|✋ Kulit|👁️ Mata; 👅 Lidah; 👂 Telinga|Kulit adalah indra peraba.
Gula rasanya…|Manis|Asin; Pahit; Asam|Gula manis, garam asin, jeruk nipis asam.
Garam rasanya…|Asin|Manis; Asam; Pahit|Garam rasanya asin.
Jeruk nipis rasanya…|Asam|Asin; Pahit; Tawar|Jeruk nipis rasanya asam.
Es terasa…|Dingin|Panas; Kasar; Hangat|Kulit merasakan dingin saat memegang es.
Kita menyikat gigi supaya gigi…|Bersih dan sehat|Hitam; Goyang; Bolong|Sikat gigi setelah makan pagi dan sebelum tidur.
Sebelum makan kita harus mencuci…|Tangan|Baju; Sepatu; Tas|Tangan yang kotor membawa kuman.
Kita berjalan dengan…|🦵 Kaki|✋ Tangan; 👂 Telinga; 👃 Hidung|Kaki untuk berjalan, berlari, dan melompat.`);
const mIndra=`<p>Kita punya <b>lima indra</b>:</p>${tb('Indra|Untuk','👁️ Mata|melihat','👂 Telinga|mendengar','👃 Hidung|mencium bau','👅 Lidah|mengecap rasa','✋ Kulit|meraba')}<p>Jaga tubuh: mandi, sikat gigi, cuci tangan, makan bergizi, dan tidur cukup.</p>`;
const tumbuhTK=soal(`
Bagian tumbuhan yang ada di dalam tanah adalah…|Akar|Daun; Bunga; Buah|Akar menyerap air dari dalam tanah.
Warna daun kebanyakan…|🟢 Hijau|🔵 Biru; ⚫ Hitam; 🟣 Ungu|Daun hijau karena mengandung klorofil (zat hijau daun).
Supaya tanaman tumbuh, kita perlu…|💧 Menyiramnya|Mencabutnya; Membakarnya; Menginjaknya|Tanaman butuh air, cahaya matahari, dan udara.
Yang termasuk buah adalah…|🍌 Pisang|🥕 Wortel; 🥬 Sawi; 🥔 Kentang|Pisang buah yang manis.
Yang termasuk sayuran adalah…|🥬 Sawi|🍎 Apel; 🍇 Anggur; 🍉 Semangka|Sawi sayuran hijau.
Tanaman tumbuh dari…|🌱 Biji|🪨 Batu; 🧱 Bata; 🪵 Kayu kering|Biji ditanam, lalu tumbuh menjadi tanaman baru.
Bunga yang berwarna-warni sering didatangi…|🦋 Kupu-kupu|🐟 Ikan; 🐄 Sapi; 🐍 Ular|Kupu-kupu mengisap nektar bunga.
Bagian tumbuhan yang membuat makanan adalah…|Daun|Akar; Buah; Bunga|Daun membuat makanan dengan bantuan cahaya matahari.
Buah yang kulitnya berduri adalah…|Durian|Pisang; Apel; Jeruk|Durian banyak terdapat di Medan.
Bagian tumbuhan yang menopang daun dan bunga adalah…|Batang|Akar; Biji; Buah|Batang membuat tumbuhan berdiri tegak.`);
const mTumbuhTK=`<p>🌱 Bagian tumbuhan: <b>akar, batang, daun, bunga, buah, biji</b>.</p>${ul('Akar menyerap air.','Batang menopang tumbuhan.','Daun membuat makanan.','Bunga menjadi buah, dan buah menyimpan biji.')}<p>Tanaman butuh air 💧, cahaya matahari ☀️, dan udara.</p>`;
const siang=soal(`
Matahari terlihat pada waktu…|Siang hari|Malam hari; Tengah malam; Saat gelap|Siang terang karena ada cahaya matahari.
Bulan dan bintang mudah terlihat pada…|🌙 Malam hari|☀️ Siang hari; Pagi hari; Tengah hari|Malam gelap, jadi bintang tampak.
Saat hujan kita memakai…|☂️ Payung|🕶️ Kacamata hitam; 🧤 Sarung tangan; 🪭 Kipas|Payung atau jas hujan melindungi dari air.
Setelah hujan, di langit kadang muncul…|🌈 Pelangi|🔥 Api; ⭐ Bintang; 🪁 Layang-layang|Pelangi muncul saat ada cahaya matahari dan titik air.
Hujan turun dari…|☁️ Awan|🌙 Bulan; ⭐ Bintang; ☀️ Matahari|Awan mengandung titik-titik air.
Matahari terbit pada waktu…|Pagi|Malam; Sore; Tengah malam|Matahari terbit di pagi hari, terbenam di sore hari.
Matahari terbit dari sebelah…|Timur|Barat; Utara; Selatan|Terbit di timur, terbenam di barat.
Benda yang sangat panas dan menerangi bumi adalah…|☀️ Matahari|🌙 Bulan; ☁️ Awan; 🌈 Pelangi|Matahari memberi terang dan panas.
Kita tidur pada waktu…|Malam|Siang bolong; Pagi; Tengah hari|Tidur cukup membuat tubuh sehat.
Saat cuaca panas sebaiknya kita banyak minum…|💧 Air putih|🥤 Soda; ☕ Kopi; Air sungai|Air putih baik untuk tubuh.`);
const mSiang=`<p>☀️ <b>Siang</b> terang karena matahari. 🌙 <b>Malam</b> gelap, terlihat bulan dan bintang.</p>${ul('Matahari terbit di timur pada pagi hari dan terbenam di barat pada sore hari.','Cuaca bisa cerah, berawan, berangin, atau hujan.','Setelah hujan kadang muncul pelangi 🌈.')}`;
const bendaTK=soal(`
Yang tenggelam di dalam air adalah…|🪨 Batu|🍂 Daun; 🎈 Balon; Gabus|Batu lebih berat, jadi tenggelam.
Yang terapung di atas air adalah…|🍂 Daun kering|🪨 Batu; 🔑 Kunci; Paku|Daun kering ringan dan terapung.
Benda yang keras adalah…|🪨 Batu|🧸 Boneka; ☁️ Kapas; 🧽 Spons|Batu keras, kapas dan spons lembut.
Benda yang lembut adalah…|Kapas|🪨 Batu; 🧱 Bata; 🔨 Palu|Kapas terasa lembut.
Es batu yang dibiarkan di tempat panas akan…|Mencair|Mengeras; Terbakar; Membesar|Es berubah menjadi air. Namanya mencair.
Benda yang dapat ditarik magnet adalah…|Paku besi|Kertas; Daun; Penghapus|Magnet menarik benda dari besi.
Bola bentuknya…|Bulat|Kotak; Segitiga; Lonjong|Bola dapat menggelinding karena bulat.
Yang berbahaya untuk mainan anak adalah…|🔪 Pisau|🧸 Boneka; ⚽ Bola; 🧩 Puzzle|Benda tajam hanya boleh dipakai orang dewasa.
Air di dalam gelas bentuknya seperti…|Gelas|Bola; Kotak; Botol|Air mengikuti bentuk wadahnya.
Api rasanya…|Panas|Dingin; Manis; Lembut|Jangan bermain api, ya!`);
const mBendaTK=`${ul('Ada benda <b>keras</b> (batu) dan <b>lembut</b> (kapas).','Ada yang <b>tenggelam</b> (batu) dan <b>terapung</b> (daun kering).','Es yang kena panas akan <b>mencair</b>.','<b>Magnet</b> menarik benda dari besi.')}<p>Coba di rumah bersama orang tua: masukkan beberapa benda ke baskom air dan lihat mana yang tenggelam!</p>`;

/* ---------- SD (IPA & IPS) ---------- */
const sehat=soal(`
Makanan yang banyak mengandung vitamin adalah…|Buah dan sayur|Permen; Kerupuk; Minuman bersoda|Vitamin menjaga tubuh tetap sehat.
Nasi, roti, dan jagung banyak mengandung…|Karbohidrat|Vitamin C; Air; Kalsium|Karbohidrat adalah sumber tenaga.
Ikan, telur, dan tempe banyak mengandung…|Protein|Karbohidrat; Gula; Serat|Protein untuk pertumbuhan.
Mencuci tangan yang benar memakai…|Air mengalir dan sabun|Air saja; Tisu kering; Air bekas|Sabun membantu membersihkan kuman.
Sikat gigi sebaiknya dilakukan paling sedikit…|2 kali sehari|1 kali seminggu; 1 kali sebulan; 10 kali sehari|Setelah sarapan dan sebelum tidur.
Kegiatan yang membuat tubuh sehat adalah…|Berolahraga|Begadang; Merokok; Main gawai seharian|Olahraga teratur menguatkan jantung dan otot.
Air genangan dapat menjadi sarang…|Nyamuk|Kucing; Ayam; Burung|Nyamuk Aedes aegypti menyebarkan demam berdarah.
Sampah daun termasuk sampah…|Organik|Anorganik; Plastik; Kaca|Sampah organik mudah membusuk.
Botol plastik termasuk sampah…|Anorganik|Organik; Daun; Makanan|Plastik sulit membusuk, sebaiknya didaur ulang.
Ketika batuk sebaiknya kita…|Menutup mulut dengan siku atau tisu|Membuka mulut lebar; Batuk ke arah teman; Menahan napas lama|Supaya kuman tidak menyebar.
Benda yang dapat didaur ulang menjadi pupuk kompos adalah…|Daun kering|Kaleng; Kaca; Plastik|Kompos dibuat dari sampah organik.
Rumah yang sehat mempunyai…|Jendela untuk udara dan cahaya|Banyak genangan air; Banyak asap; Tumpukan sampah|Udara segar dan cahaya matahari baik untuk kesehatan.`);
const mSehat=ul('<b>Karbohidrat</b> (nasi, roti): sumber tenaga','<b>Protein</b> (ikan, telur, tempe): pertumbuhan','<b>Vitamin dan mineral</b> (buah, sayur): menjaga kesehatan','Cuci tangan dengan sabun dan air mengalir','Pisahkan sampah <b>organik</b> (daun, sisa makanan) dan <b>anorganik</b> (plastik, kaleng, kaca)','Olahraga dan tidur cukup');
const ciri=soal(`
Yang termasuk makhluk hidup adalah…|Pohon mangga|Batu; Meja; Mobil|Pohon tumbuh, bernapas, dan berkembang biak.
Yang termasuk benda tak hidup adalah…|Batu|Ayam; Rumput; Ikan|Batu tidak bernapas dan tidak tumbuh.
Anak ayam menjadi ayam dewasa menunjukkan ciri makhluk hidup, yaitu…|Tumbuh|Bernapas; Bergerak; Makan|Tumbuh berarti bertambah besar.
Ikan bernapas dengan…|Insang|Paru-paru; Trakea; Kulit|Insang mengambil oksigen dari air.
Kucing bernapas dengan…|Paru-paru|Insang; Trakea; Kulit|Kucing, sapi, dan manusia bernapas dengan paru-paru.
Belalang bernapas dengan…|Trakea|Insang; Paru-paru; Kulit|Serangga bernapas dengan trakea.|*
Cacing tanah bernapas melalui…|Kulit|Insang; Paru-paru; Trakea|Kulit cacing tanah lembap.|*
Putri malu yang menutup daunnya bila disentuh menunjukkan ciri…|Peka terhadap rangsang|Tumbuh; Bernapas; Makan|Makhluk hidup menanggapi rangsang (iritabilitas).
Hewan berkembang biak bertujuan untuk…|Melestarikan jenisnya|Mencari makan; Bernapas; Tidur|Agar jenisnya tidak punah.
Hewan yang berkembang biak dengan bertelur disebut…|Ovipar|Vivipar; Herbivor; Karnivor|Ovipar bertelur, vivipar beranak, ovovivipar bertelur dan beranak.
Hewan yang berkembang biak dengan beranak adalah…|Kambing|Ayam; Ikan mas; Katak|Kambing melahirkan dan menyusui anaknya.
Hewan pemakan tumbuhan disebut…|Herbivor|Karnivor; Omnivor; Insektivor|Contohnya sapi, kambing, dan kelinci.
Hewan pemakan daging disebut…|Karnivor|Herbivor; Omnivor; Frugivor|Contohnya harimau dan elang.
Ayam makan biji dan cacing, jadi ayam termasuk…|Omnivor|Herbivor; Karnivor; Vivipar|Omnivor memakan tumbuhan dan hewan.
Urutan metamorfosis kupu-kupu adalah…|Telur → ulat → kepompong → kupu-kupu|Telur → kepompong → ulat → kupu-kupu; Ulat → telur → kupu-kupu → kepompong; Telur → kupu-kupu → ulat → kepompong|Ini metamorfosis sempurna.
Hewan yang mengalami metamorfosis tidak sempurna adalah…|Belalang|Kupu-kupu; Nyamuk; Lalat|Belalang: telur → nimfa → dewasa.|*
Anak katak yang masih hidup di air disebut…|Berudu (kecebong)|Nimfa; Larva ulat; Pupa|Berudu bernapas dengan insang.`);
const mCiri=`<p><b>Ciri makhluk hidup:</b> bernapas, makan, bergerak, tumbuh, berkembang biak, peka terhadap rangsang, mengeluarkan zat sisa.</p>${tb('Alat napas|Contoh','Paru-paru|manusia, kucing, burung','Insang|ikan, berudu','Trakea|belalang, serangga','Kulit|cacing tanah')}${tb('Makanan|Contoh','Herbivor|sapi, kelinci','Karnivor|harimau, elang','Omnivor|ayam, beruang')}<p><b>Metamorfosis sempurna:</b> telur → larva (ulat) → pupa (kepompong) → dewasa. <b>Tidak sempurna:</b> telur → nimfa → dewasa (belalang, kecoak).</p>`;
const wujud=soal(`
Wujud benda ada tiga, yaitu…|Padat, cair, gas|Padat, keras, lembut; Cair, dingin, panas; Gas, asap, api|Contoh: batu, air, udara.
Bentuknya mengikuti wadah, tetapi volumenya tetap. Itu sifat benda…|Cair|Padat; Gas; Keras|Contohnya air dan minyak.
Bentuk dan volumenya tetap. Itu sifat benda…|Padat|Cair; Gas; Asap|Contohnya batu dan kayu.
Perubahan dari padat menjadi cair disebut…|Mencair|Membeku; Menguap; Mengembun|Contohnya es menjadi air.
Perubahan dari cair menjadi padat disebut…|Membeku|Mencair; Menguap; Menyublim|Contohnya air menjadi es.
Perubahan dari cair menjadi gas disebut…|Menguap|Membeku; Mengembun; Mencair|Contohnya air yang direbus terus-menerus.
Perubahan dari gas menjadi cair disebut…|Mengembun|Menguap; Menyublim; Mencair|Contohnya titik air di luar gelas berisi es.
Perubahan dari padat langsung menjadi gas disebut…|Menyublim|Mencair; Membeku; Mengembun|Contohnya kapur barus yang makin kecil.
Perubahan dari gas langsung menjadi padat disebut…|Mengkristal (deposisi)|Menyublim; Mengembun; Membeku|Contohnya pembentukan salju dari uap air.|*
Pakaian basah yang dijemur menjadi kering karena airnya…|Menguap|Membeku; Mengembun; Mencair|Panas matahari menguapkan air.
Lilin yang dipanaskan akan…|Mencair|Membeku; Mengembun; Menyublim|Setelah dingin, lilin membeku kembali.
Ban sepeda menggembung karena berisi…|Udara|Air; Pasir; Minyak|Gas menempati ruang.
Perubahan yang menghasilkan zat baru disebut perubahan…|Kimia|Fisika; Wujud; Bentuk|Contohnya kertas dibakar menjadi abu.|*
Kayu dibakar menjadi arang adalah contoh perubahan…|Kimia|Fisika; Wujud; Sementara|Arang tidak dapat kembali menjadi kayu.|*`);
const mWujud=`${tb('Wujud|Bentuk|Volume','Padat|tetap|tetap','Cair|mengikuti wadah|tetap','Gas|berubah|berubah (memenuhi ruang)')}${tb('Perubahan|Dari → menjadi|Contoh','Mencair|padat → cair|es menjadi air','Membeku|cair → padat|air menjadi es','Menguap|cair → gas|air direbus','Mengembun|gas → cair|embun pagi','Menyublim|padat → gas|kapur barus','Mengkristal|gas → padat|salju')}`;
const energi=soal(`
Sumber energi terbesar di bumi adalah…|Matahari|Baterai; Kayu; Lampu|Matahari memberi energi cahaya dan panas.
Setrika mengubah energi listrik menjadi energi…|Panas|Gerak; Bunyi; Cahaya|Panasnya merapikan pakaian.
Kipas angin mengubah energi listrik menjadi energi…|Gerak|Panas; Cahaya; Kimia|Baling-balingnya berputar.
Lampu mengubah energi listrik menjadi energi…|Cahaya|Gerak; Kimia; Bunyi|Lampu juga menghasilkan sedikit panas.
Radio mengubah energi listrik menjadi energi…|Bunyi|Gerak; Cahaya; Kimia|Radio menghasilkan suara.
Energi yang tersimpan dalam makanan dan baterai adalah energi…|Kimia|Gerak; Bunyi; Cahaya|Tubuh mengubahnya menjadi gerak dan panas.
Energi yang tidak akan habis disebut energi…|Terbarukan|Fosil; Tak terbarukan; Bekas|Contohnya matahari, angin, dan air.
Yang termasuk energi tidak terbarukan adalah…|Minyak bumi|Angin; Matahari; Air terjun|Minyak bumi, batu bara, dan gas alam bisa habis.
Pembangkit listrik yang memakai tenaga air disebut…|PLTA|PLTU; PLTB; PLTS|PLTA = Pembangkit Listrik Tenaga Air. Contohnya di Sigura-gura, Sumatra Utara.|*
Pembangkit listrik tenaga surya memakai energi dari…|Matahari|Angin; Air; Batu bara|Panel surya mengubah cahaya menjadi listrik.
Cara menghemat listrik adalah…|Mematikan lampu saat tidak dipakai|Menyalakan TV sepanjang hari; Membuka kulkas lama; Menyalakan lampu di siang hari|Hemat energi menjaga lingkungan.
Sendok logam di dalam air panas ikut menjadi panas. Ini contoh perpindahan panas secara…|Konduksi|Konveksi; Radiasi; Isolasi|Konduksi lewat zat perantara tanpa ikut berpindah.|*
Panas matahari sampai ke bumi secara…|Radiasi|Konduksi; Konveksi; Difusi|Radiasi tidak membutuhkan zat perantara.|*
Air yang mendidih bergerak naik turun. Ini perpindahan panas secara…|Konveksi|Konduksi; Radiasi; Isolasi|Konveksi disertai perpindahan zatnya.|*
Bahan yang sulit menghantarkan panas disebut…|Isolator|Konduktor; Magnet; Generator|Contohnya kayu dan plastik.`);
const mEnergi=`${tb('Alat|Perubahan energi','Setrika, kompor listrik|listrik → panas','Kipas angin|listrik → gerak','Lampu|listrik → cahaya','Radio|listrik → bunyi','Panel surya|cahaya → listrik')}<p><b>Terbarukan:</b> matahari, angin, air, panas bumi. <b>Tak terbarukan:</b> minyak bumi, batu bara, gas alam.</p>${ul('<b>Konduksi</b>: lewat zat padat (sendok di air panas)','<b>Konveksi</b>: zatnya ikut mengalir (air mendidih)','<b>Radiasi</b>: tanpa perantara (matahari, api unggun)')}`;
const gaya=soal(`
Tarikan atau dorongan disebut…|Gaya|Energi; Daya; Massa|Gaya dapat membuat benda bergerak, berhenti, atau berubah bentuk.
Buah kelapa jatuh ke bawah karena gaya…|Gravitasi|Gesek; Magnet; Pegas|Gravitasi menarik benda ke pusat bumi.
Gaya yang ditimbulkan karet ketapel adalah gaya…|Pegas|Magnet; Gravitasi; Listrik|Gaya pegas muncul dari benda elastis.
Rem sepeda bekerja karena gaya…|Gesek|Magnet; Pegas; Gravitasi|Gaya gesek memperlambat gerak.
Gaya tarik magnet terhadap paku disebut gaya…|Magnet|Gesek; Otot; Gravitasi|Magnet menarik besi, baja, nikel, dan kobalt.
Mendorong meja memakai gaya…|Otot|Magnet; Pegas; Listrik|Gaya otot berasal dari tenaga manusia atau hewan.
Kutub magnet yang senama jika didekatkan akan…|Tolak-menolak|Tarik-menarik; Diam; Menempel|Senama tolak-menolak, tidak senama tarik-menarik.
Bagian magnet yang gaya tariknya paling kuat adalah…|Kedua kutubnya|Tengahnya; Warnanya; Bagian atasnya|Kutub utara dan selatan paling kuat.
Alat yang memanfaatkan magnet untuk menunjukkan arah adalah…|Kompas|Termometer; Neraca; Jam|Jarum kompas menunjuk arah utara–selatan.
Permukaan yang gaya geseknya paling kecil adalah…|Lantai licin|Jalan berbatu; Karpet; Rumput|Permukaan licin memperkecil gaya gesek.
Alas sepatu dibuat bergerigi supaya…|Gaya geseknya besar dan tidak licin|Terlihat mahal; Lebih ringan; Mudah meluncur|Gaya gesek membuat kita tidak terpeleset.
Plastisin yang ditekan akan…|Berubah bentuk|Menghilang; Menjadi gas; Menjadi magnet|Gaya dapat mengubah bentuk benda.`);
const mGaya=`<p><b>Gaya</b> adalah tarikan atau dorongan. Gaya dapat mengubah gerak, arah, dan bentuk benda.</p>${tb('Gaya|Contoh','Otot|mendorong meja','Gesek|rem sepeda','Gravitasi|buah jatuh','Magnet|kompas','Pegas|ketapel, trampolin','Listrik statis|penggaris menarik sobekan kertas')}<p>Kutub magnet <b>senama tolak-menolak</b>, <b>tidak senama tarik-menarik</b>.</p>`;
const tumbuh=soal(`
Proses tumbuhan membuat makanan sendiri disebut…|Fotosintesis|Respirasi; Penyerbukan; Metamorfosis|Fotosintesis terjadi pada bagian yang berklorofil, terutama daun.
Bahan yang dibutuhkan untuk fotosintesis adalah…|Air dan karbon dioksida|Oksigen dan gula; Tanah dan pupuk; Oksigen dan air|Dengan bantuan cahaya matahari dan klorofil.
Hasil fotosintesis adalah…|Gula (glukosa) dan oksigen|Karbon dioksida dan air; Pupuk dan air; Nitrogen|Oksigen kita hirup untuk bernapas.
Zat hijau daun disebut…|Klorofil|Hemoglobin; Glukosa; Karoten|Klorofil menangkap energi cahaya.
Tempat keluar masuknya udara pada daun disebut…|Stomata (mulut daun)|Akar; Kambium; Lentisel|Stomata banyak terdapat di permukaan bawah daun.|*
Fungsi akar adalah…|Menyerap air dan mineral|Membuat makanan; Tempat penyerbukan; Menyimpan biji|Akar juga memperkukuh tumbuhan.
Bagian bunga yang merupakan alat kelamin jantan adalah…|Benang sari|Putik; Mahkota; Kelopak|Putik adalah alat kelamin betina.
Jatuhnya serbuk sari ke kepala putik disebut…|Penyerbukan|Pembuahan; Fotosintesis; Pencangkokan|Penyerbukan dibantu angin, air, serangga, atau manusia.
Bagian bunga yang menarik perhatian serangga adalah…|Mahkota|Akar; Kelopak; Tangkai|Mahkota berwarna-warni.
Tumbuhan yang berkembang biak dengan umbi lapis adalah…|Bawang merah|Kentang; Singkong; Pisang|Kentang memakai umbi batang.|*
Pisang berkembang biak dengan…|Tunas|Umbi lapis; Spora; Geragih|Tunas tumbuh di dekat induknya.|*
Tanaman yang biasa dicangkok adalah…|Mangga|Padi; Jagung; Bayam|Mencangkok adalah perkembangbiakan buatan.
Jamur dan paku berkembang biak dengan…|Spora|Biji; Umbi; Tunas daun|Spora sangat kecil dan mudah diterbangkan angin.|*
Kaktus berdaun duri untuk…|Mengurangi penguapan|Menarik serangga; Menyimpan makanan; Membuat biji|Penyesuaian diri di daerah kering.
Teratai berdaun lebar dan tipis untuk…|Memudahkan penguapan dan terapung|Menyimpan air; Melindungi diri; Menangkap serangga|Penyesuaian diri di air.|*`);
const mTumbuh=`${tb('Bagian|Fungsi','Akar|menyerap air dan mineral','Batang|menopang dan mengangkut','Daun|fotosintesis','Bunga|perkembangbiakan','Buah dan biji|melindungi calon tumbuhan')}${rumus('air + karbon dioksida → glukosa + oksigen')}<p>(dengan bantuan cahaya matahari dan klorofil)</p>${ul('<b>Generatif:</b> lewat biji, didahului penyerbukan','<b>Vegetatif alami:</b> tunas (pisang), umbi lapis (bawang), umbi batang (kentang), spora (paku)','<b>Vegetatif buatan:</b> cangkok, setek, okulasi')}`;
const eko=soal(`
Peristiwa makan dan dimakan dengan urutan tertentu disebut…|Rantai makanan|Jaring laba-laba; Simbiosis; Metamorfosis|Dimulai dari produsen.
Dalam rantai makanan, tumbuhan berperan sebagai…|Produsen|Konsumen I; Konsumen II; Pengurai|Tumbuhan membuat makanan sendiri.
Padi → tikus → ular → elang. Konsumen tingkat I adalah…|Tikus|Padi; Ular; Elang|Konsumen I memakan produsen.
Padi → tikus → ular → elang. Jika ular habis diburu, jumlah tikus akan…|Bertambah|Berkurang; Habis; Tetap|Tidak ada lagi pemangsa tikus.
Jamur dan bakteri berperan sebagai…|Pengurai|Produsen; Konsumen I; Konsumen puncak|Pengurai mengembalikan zat hara ke tanah.
Hubungan kerbau dan burung jalak adalah simbiosis…|Mutualisme|Parasitisme; Komensalisme; Netralisme|Keduanya sama-sama untung.
Hubungan tali putri dan tumbuhan inangnya adalah simbiosis…|Parasitisme|Mutualisme; Komensalisme; Netralisme|Tali putri untung, inangnya rugi.
Hubungan anggrek dan pohon mangga adalah simbiosis…|Komensalisme|Mutualisme; Parasitisme; Kompetisi|Anggrek untung, pohon mangga tidak dirugikan.|*
Tempat hidup makhluk hidup disebut…|Habitat|Populasi; Komunitas; Bioma|Habitat ikan adalah air.
Sekumpulan makhluk hidup sejenis di suatu tempat disebut…|Populasi|Individu; Komunitas; Ekosistem|Contohnya sekumpulan bebek di kolam.|*
Hubungan timbal balik makhluk hidup dengan lingkungannya membentuk…|Ekosistem|Populasi; Individu; Rantai|Ekosistem terdiri atas komponen biotik dan abiotik.|*
Yang termasuk komponen abiotik adalah…|Air dan tanah|Rumput dan pohon; Ikan dan katak; Jamur dan bakteri|Abiotik = tak hidup.
Bunglon mengubah warna kulitnya. Ini disebut…|Mimikri|Autotomi; Hibernasi; Ekolokasi|Supaya tidak terlihat musuh.
Cecak memutuskan ekornya untuk melindungi diri. Ini disebut…|Autotomi|Mimikri; Kamuflase; Hibernasi|Ekornya dapat tumbuh kembali.
Penebangan hutan secara liar dapat menyebabkan…|Banjir dan tanah longsor|Gempa bumi; Gunung meletus; Pelangi|Akar pohon menahan tanah dan menyerap air.
Hewan langka yang dilindungi di Sumatra Utara adalah…|Orang utan Tapanuli|Kambing; Ayam; Kucing kampung|Orang utan Tapanuli hidup di hutan Batang Toru.`);
const mEko=`<p><b>Rantai makanan:</b> padi → tikus → ular → elang. Padi <b>produsen</b>, tikus <b>konsumen I</b>, ular <b>konsumen II</b>, elang <b>konsumen III</b>, jamur dan bakteri <b>pengurai</b>.</p>${tb('Simbiosis|Artinya|Contoh','Mutualisme|sama-sama untung|kerbau & burung jalak','Komensalisme|satu untung, satu netral|anggrek & pohon','Parasitisme|satu untung, satu rugi|tali putri & inang')}<p>Individu → populasi → komunitas → ekosistem.</p><p><b>Adaptasi:</b> mimikri (bunglon), autotomi (cecak), bentuk paruh dan kaki burung.</p>`;
const cahaya=soal(`
Cahaya merambat…|Lurus|Melingkar; Zig-zag; Melompat|Buktinya cahaya senter tampak lurus.
Kita dapat melihat bayangan di cermin karena cahaya…|Dapat dipantulkan|Dapat dibiaskan; Menembus benda; Dapat diuraikan|Pemantulan cahaya terjadi pada cermin.
Pensil di dalam gelas berisi air tampak patah karena cahaya…|Dibiaskan|Dipantulkan; Diserap; Diuraikan|Pembiasan terjadi saat cahaya melewati dua zat berbeda.
Pelangi terjadi karena cahaya…|Diuraikan (dispersi)|Diserap; Dipantulkan saja; Merambat lurus|Cahaya putih diuraikan menjadi merah sampai ungu.
Benda yang dapat ditembus cahaya disebut benda…|Bening|Gelap; Padat; Keras|Contohnya kaca bening.
Bunyi dihasilkan oleh benda yang…|Bergetar|Diam; Dingin; Berat|Gitar berbunyi karena senarnya bergetar.
Bunyi TIDAK dapat merambat melalui…|Ruang hampa|Udara; Air; Kayu|Bunyi memerlukan zat perantara.
Bunyi merambat paling cepat melalui zat…|Padat|Cair; Gas; Hampa|Partikel zat padat paling rapat.|*
Bunyi pantul yang terdengar setelah bunyi asli selesai disebut…|Gema|Gaung; Nada; Desah|Contohnya berteriak di lembah.|*
Kaca spion mobil memakai cermin…|Cembung|Cekung; Datar; Ganda|Cermin cembung memperluas penglihatan.|*
Bagian mata yang mengatur banyaknya cahaya masuk adalah…|Pupil|Kornea; Retina; Lensa|Pupil mengecil bila cahaya terang.|*
Selaput tipis di telinga yang bergetar saat ada bunyi adalah…|Gendang telinga|Daun telinga; Rumah siput; Lubang telinga|Getarannya diteruskan ke telinga bagian dalam.`);
const mCahaya=ul('<b>Sifat cahaya:</b> merambat lurus, menembus benda bening, dapat dipantulkan, dibiaskan, dan diuraikan (pelangi).','<b>Cermin:</b> datar (cermin rias), cekung (senter), cembung (spion).','<b>Bunyi</b> berasal dari benda yang bergetar, merambat lewat zat padat, cair, dan gas, tetapi tidak lewat ruang hampa.','<b>Gema:</b> bunyi pantul terdengar setelah bunyi asli. <b>Gaung:</b> bunyi pantul bercampur dengan bunyi asli.');
const listrikSD=soal(`
Benda yang dapat menghantarkan listrik disebut…|Konduktor|Isolator; Magnet; Saklar|Contohnya tembaga dan besi.
Benda yang tidak menghantarkan listrik disebut…|Isolator|Konduktor; Baterai; Generator|Contohnya plastik, karet, dan kayu kering.
Bagian luar kabel dibuat dari plastik karena plastik…|Tidak menghantarkan listrik|Menghantarkan listrik; Mudah berkarat; Berat|Plastik melindungi kita dari sengatan listrik.
Alat untuk menyambung dan memutus aliran listrik adalah…|Saklar|Baterai; Lampu; Kabel|Saklar menyalakan dan mematikan lampu.
Rangkaian listrik yang disusun berurutan tanpa cabang disebut rangkaian…|Seri|Paralel; Campuran; Terbuka|Bila satu lampu putus, semua lampu padam.
Rangkaian listrik yang bercabang disebut rangkaian…|Paralel|Seri; Lurus; Tunggal|Lampu di rumah disusun paralel.
Jika satu lampu pada rangkaian paralel mati, lampu lain…|Tetap menyala|Ikut mati; Meledak; Berkedip selamanya|Setiap cabang mempunyai jalur sendiri.|*
Sumber listrik kecil untuk senter dan jam dinding adalah…|Baterai|Generator; Turbin; Panel surya|Baterai mengubah energi kimia menjadi listrik.
Memegang saklar dengan tangan basah sebaiknya dihindari karena…|Dapat tersengat listrik|Saklar cepat kotor; Lampu lebih terang; Boros air|Air yang tidak murni menghantarkan listrik.
Cara membuat magnet dengan melilitkan kawat berarus listrik disebut…|Elektromagnetik|Gosokan; Induksi; Pemanasan|Cara lain: digosok dan induksi.|*`);
const mListrikSD=`${ul('<b>Konduktor</b>: menghantarkan listrik (tembaga, besi, aluminium)','<b>Isolator</b>: tidak menghantarkan (plastik, karet, kayu kering)','<b>Rangkaian seri</b>: satu jalur, satu putus semua padam','<b>Rangkaian paralel</b>: bercabang, satu putus yang lain tetap menyala')}<p>⚠️ Jangan memegang saklar atau colokan dengan tangan basah.</p>`;
const tubuhSD=soal(`
Alat pernapasan utama manusia adalah…|Paru-paru|Jantung; Hati; Lambung|Di paru-paru terjadi pertukaran oksigen dan karbon dioksida.
Organ yang memompa darah ke seluruh tubuh adalah…|Jantung|Paru-paru; Ginjal; Lambung|Jantung manusia mempunyai empat ruang.
Pencernaan makanan dimulai dari…|Mulut|Lambung; Usus halus; Kerongkongan|Mulut → kerongkongan → lambung → usus halus → usus besar → anus.
Sari makanan diserap di…|Usus halus|Usus besar; Lambung; Mulut|Usus halus mempunyai banyak vili.
Penyerapan air pada sisa makanan terjadi di…|Usus besar|Usus halus; Lambung; Kerongkongan|Sisa makanan menjadi padat.|*
Gigi yang berfungsi memotong makanan adalah gigi…|Seri|Taring; Geraham; Susu|Taring merobek, geraham mengunyah.
Rangka berfungsi untuk…|Menegakkan tubuh dan melindungi organ|Mencerna makanan; Memompa darah; Menyaring darah|Tengkorak melindungi otak, tulang rusuk melindungi paru-paru dan jantung.
Tulang yang melindungi otak adalah…|Tengkorak|Tulang rusuk; Tulang belakang; Tulang paha|Tengkorak seperti helm alami.
Organ yang menyaring darah dan menghasilkan urine adalah…|Ginjal|Hati; Paru-paru; Limpa|Banyak minum air putih menjaga ginjal.
Sel darah yang mengangkut oksigen adalah…|Sel darah merah|Sel darah putih; Keping darah; Plasma|Sel darah merah mengandung hemoglobin.|*
Sel darah yang melawan kuman adalah…|Sel darah putih|Sel darah merah; Keping darah; Plasma|Keping darah membantu pembekuan darah.|*
Penyakit kekurangan sel darah merah disebut…|Anemia|Asma; Diare; Maag|Cegah dengan makanan mengandung zat besi.|*
Perubahan tubuh dari anak-anak menuju dewasa disebut masa…|Pubertas|Balita; Lansia; Janin|Tandanya antara lain suara berubah dan tinggi badan bertambah cepat.
Sendi pada lutut dan siku termasuk sendi…|Engsel|Peluru; Putar; Pelana|Sendi engsel bergerak satu arah seperti pintu.|*`);
const mTubuh=`${tb('Sistem|Organ','Pernapasan|hidung → tenggorokan → batang tenggorokan → bronkus → paru-paru','Pencernaan|mulut → kerongkongan → lambung → usus halus → usus besar → anus','Peredaran darah|jantung, pembuluh darah, darah','Gerak|rangka, sendi, otot','Pengeluaran|ginjal, kulit, paru-paru, hati')}${ul('Sel darah merah mengangkut oksigen, sel darah putih melawan kuman, keping darah membekukan darah.','Gigi seri memotong, taring merobek, geraham mengunyah.')}`;
const bumi=soal(`
Lapisan udara yang menyelimuti bumi disebut…|Atmosfer|Litosfer; Hidrosfer; Biosfer|Atmosfer melindungi bumi dan berisi udara.
Perputaran bumi pada porosnya disebut…|Rotasi|Revolusi; Gravitasi; Orbit|Rotasi bumi berlangsung sekitar 24 jam.
Akibat rotasi bumi adalah…|Terjadinya siang dan malam|Pergantian tahun; Gerhana bulan; Gempa bumi|Bagian yang menghadap matahari mengalami siang.
Bumi mengelilingi matahari disebut…|Revolusi|Rotasi; Evolusi; Gravitasi|Satu kali revolusi sekitar 365¼ hari.
Planet yang paling dekat dengan matahari adalah…|Merkurius|Venus; Bumi; Mars|Urutannya: Merkurius, Venus, Bumi, Mars, Jupiter, Saturnus, Uranus, Neptunus.
Planet terbesar di tata surya adalah…|Jupiter|Saturnus; Bumi; Neptunus|Jupiter planet gas raksasa.
Planet yang terkenal dengan cincinnya adalah…|Saturnus|Mars; Venus; Merkurius|Cincinnya terdiri atas es dan batuan.
Planet yang dijuluki planet merah adalah…|Mars|Venus; Jupiter; Uranus|Tanahnya mengandung besi oksida (karat).
Pusat tata surya adalah…|Matahari|Bumi; Bulan; Jupiter|Semua planet mengelilingi matahari.
Satelit alami bumi adalah…|Bulan|Mars; Matahari; Komet|Bulan mengelilingi bumi sekitar 27⅓ hari.
Gerhana matahari terjadi ketika…|Bulan berada di antara matahari dan bumi|Bumi berada di antara matahari dan bulan; Matahari padam; Awan menutupi matahari|Bayangan bulan jatuh ke bumi.|*
Gerhana bulan terjadi ketika…|Bumi berada di antara matahari dan bulan|Bulan berada di antara matahari dan bumi; Bulan hilang; Matahari terbenam|Bayangan bumi menutupi bulan.|*
Urutan daur air yang benar adalah…|Penguapan → pengembunan → hujan|Hujan → pengembunan → penguapan; Pengembunan → hujan → pembekuan; Penguapan → hujan → pengembunan|Evaporasi, kondensasi, presipitasi.
Alat pencatat getaran gempa bumi adalah…|Seismograf|Barometer; Termometer; Higrometer|Hasil catatannya disebut seismogram.|*
Gunung berapi yang ada di Sumatra Utara adalah…|Gunung Sinabung|Gunung Merapi; Gunung Semeru; Gunung Rinjani|Gunung Sinabung berada di Kabupaten Karo.`);
const mBumi=`<p><b>Urutan planet:</b> Merkurius, Venus, Bumi, Mars, Jupiter, Saturnus, Uranus, Neptunus.</p>${ul('<b>Rotasi</b> bumi (24 jam): siang dan malam, perbedaan waktu','<b>Revolusi</b> bumi (365¼ hari): pergantian tahun dan musim','<b>Gerhana matahari:</b> matahari – bulan – bumi','<b>Gerhana bulan:</b> matahari – bumi – bulan','<b>Daur air:</b> penguapan → pengembunan → hujan → mengalir ke laut')}`;
const PR=[['Sumatra Utara','Medan'],['Aceh','Banda Aceh'],['Sumatra Barat','Padang'],['Riau','Pekanbaru'],['Jawa Barat','Bandung'],['Jawa Tengah','Semarang'],['Jawa Timur','Surabaya'],['Bali','Denpasar'],['Sulawesi Selatan','Makassar'],['Kalimantan Timur','Samarinda'],['Lampung','Bandar Lampung'],['Maluku','Ambon'],['Papua','Jayapura'],['Sumatra Selatan','Palembang'],['Kalimantan Barat','Pontianak'],['Sulawesi Utara','Manado']];
const AD=[['Rumah Bolon','Sumatra Utara'],['Rumah Gadang','Sumatra Barat'],['Rumah Joglo','Jawa Tengah'],['Rumah Honai','Papua'],['Rumah Krong Bade','Aceh'],['Rumah Tongkonan','Sulawesi Selatan']],TR=[['Tari Tor-tor','Sumatra Utara'],['Tari Saman','Aceh'],['Tari Piring','Sumatra Barat'],['Tari Kecak','Bali'],['Tari Jaipong','Jawa Barat'],['Reog Ponorogo','Jawa Timur']];
const budaya=campur(pasang(PR,a=>`Ibu kota Provinsi ${a} adalah…`,b=>`${b} adalah ibu kota Provinsi…`,p=>`Ibu kota ${p[0]} adalah <b>${p[1]}</b>.`),pasang(AD,a=>`${a} adalah rumah adat dari…`,b=>`Rumah adat dari ${b} adalah…`,p=>`${p[0]} berasal dari ${p[1]}.`),pasang(TR,a=>`${a} berasal dari…`,b=>`Tarian atau kesenian dari ${b} adalah…`,p=>`${p[0]} berasal dari ${p[1]}.`),soal(`
Semboyan bangsa Indonesia adalah…|Bhinneka Tunggal Ika|Tut Wuri Handayani; Merdeka atau Mati; Satu Nusa Satu Bangsa|Artinya berbeda-beda tetapi tetap satu.
Istana Maimun terletak di kota…|Medan|Padang; Palembang; Banda Aceh|Istana Maimun peninggalan Kesultanan Deli.
Kain khas suku Batak disebut…|Ulos|Songket; Batik; Tapis|Ulos sering dipakai dalam upacara adat.
Suku asli yang mendiami pesisir timur Sumatra Utara adalah suku…|Melayu|Dayak; Asmat; Bugis|Suku lain di Sumatra Utara: Batak, Karo, Mandailing, Nias.|*`));
const mBudaya=`<p><b>Bhinneka Tunggal Ika</b>: berbeda-beda tetapi tetap satu.</p>${tb('Provinsi|Ibu kota',...PR.map(p=>p.join('|')))}${tb('Rumah adat|Asal',...AD.map(p=>p.join('|')))}${tb('Tarian|Asal',...TR.map(p=>p.join('|')))}`;
const ekon=soal(`
Kebutuhan yang harus dipenuhi supaya bisa hidup disebut kebutuhan…|Primer|Sekunder; Tersier; Mewah|Contohnya makanan, pakaian, dan rumah.
Mobil mewah dan perhiasan termasuk kebutuhan…|Tersier|Primer; Sekunder; Pokok|Kebutuhan tersier dipenuhi setelah primer dan sekunder.
Kegiatan membuat barang disebut…|Produksi|Konsumsi; Distribusi; Promosi|Pelakunya disebut produsen.
Kegiatan menyalurkan barang ke pembeli disebut…|Distribusi|Produksi; Konsumsi; Investasi|Pelakunya disebut distributor.
Kegiatan memakai atau menghabiskan barang disebut…|Konsumsi|Produksi; Distribusi; Ekspor|Pelakunya disebut konsumen.
Tempat bertemunya penjual dan pembeli adalah…|Pasar|Sekolah; Masjid; Rumah sakit|Pasar bisa tradisional, modern, atau daring.
Tukar-menukar barang dengan barang disebut…|Barter|Kredit; Lelang; Ekspor|Barter dilakukan sebelum ada uang.
Bank yang mengeluarkan uang rupiah adalah…|Bank Indonesia|Bank Dunia; Bank swasta; Koperasi|Bank Indonesia adalah bank sentral.
Mata pencaharian penduduk di daerah pantai umumnya…|Nelayan|Petani teh; Penambang; Peternak sapi|Laut menyediakan ikan.
Mata pencaharian penduduk di daerah pegunungan umumnya…|Petani sayur dan teh|Nelayan; Pembuat garam; Penyelam|Udara sejuk cocok untuk sayur dan teh, seperti di Berastagi.
Menjual barang ke luar negeri disebut…|Ekspor|Impor; Barter; Distribusi lokal|Impor adalah membeli barang dari luar negeri.|*
Menyisihkan uang untuk keperluan nanti disebut…|Menabung|Berutang; Belanja; Barter|Hemat pangkal kaya.
Badan usaha berasas kekeluargaan yang dimiliki anggotanya adalah…|Koperasi|Bank; Toko; Pabrik|Bapak Koperasi Indonesia adalah Mohammad Hatta.|*`);
const mEkon=`${ul('<b>Primer</b>: makanan, pakaian, rumah','<b>Sekunder</b>: meja, televisi, sepeda','<b>Tersier</b>: barang mewah')}${tb('Kegiatan|Artinya','Produksi|membuat barang','Distribusi|menyalurkan barang','Konsumsi|memakai barang')}<p>Uang dipakai sebagai alat tukar. Dulu orang memakai <b>barter</b>. <b>Ekspor</b> menjual ke luar negeri, <b>impor</b> membeli dari luar negeri.</p>`;
const sejarah=soal(`
Kerajaan Hindu tertua di Indonesia adalah…|Kutai|Majapahit; Sriwijaya; Singasari|Kutai berada di Kalimantan Timur, rajanya Mulawarman.
Kerajaan maritim Buddha yang berpusat di Palembang adalah…|Sriwijaya|Kutai; Majapahit; Demak|Sriwijaya menguasai perdagangan di Selat Malaka.
Patih Majapahit yang mengucapkan Sumpah Palapa adalah…|Gajah Mada|Hayam Wuruk; Raden Wijaya; Ken Arok|Ia bertekad menyatukan Nusantara.
Raja Majapahit pada masa puncak kejayaan adalah…|Hayam Wuruk|Raden Wijaya; Gajah Mada; Mulawarman|Ditemani Patih Gajah Mada.
Candi Borobudur adalah peninggalan agama…|Buddha|Hindu; Islam; Kristen|Dibangun pada masa Dinasti Syailendra. Prambanan adalah candi Hindu.
Proklamasi kemerdekaan Indonesia dibacakan pada…|17 Agustus 1945|1 Juni 1945; 28 Oktober 1928; 10 November 1945|Dibacakan Ir. Soekarno di Jakarta.
Teks proklamasi diketik oleh…|Sayuti Melik|Ir. Soekarno; Ahmad Soebardjo; Fatmawati|Naskahnya ditulis tangan oleh Soekarno.|*
Bendera Pusaka Merah Putih dijahit oleh…|Fatmawati|R.A. Kartini; Cut Nyak Dien; Dewi Sartika|Fatmawati adalah istri Ir. Soekarno.
Sumpah Pemuda diikrarkan pada…|28 Oktober 1928|20 Mei 1908; 17 Agustus 1945; 1 Juni 1945|Satu nusa, satu bangsa, satu bahasa.
Hari Kebangkitan Nasional memperingati berdirinya…|Budi Utomo|Sarekat Islam; Indische Partij; PNI|Budi Utomo berdiri 20 Mei 1908.
Pahlawan dari tanah Batak yang melawan Belanda adalah…|Sisingamangaraja XII|Pangeran Diponegoro; Sultan Hasanuddin; Pattimura|Beliau gugur pada tahun 1907.
Pahlawan perempuan dari Aceh adalah…|Cut Nyak Dien|R.A. Kartini; Dewi Sartika; Martha Christina Tiahahu|Beliau istri Teuku Umar.
Dasar negara Indonesia adalah…|Pancasila|Bhinneka Tunggal Ika; Proklamasi; Garuda|Hari Lahir Pancasila diperingati tiap 1 Juni.
Hari Pahlawan 10 November memperingati pertempuran di kota…|Surabaya|Medan; Bandung; Semarang|Tokohnya Bung Tomo.|*`);
const mSejarah=ul('<b>Kutai</b>: kerajaan Hindu tertua (Mulawarman)','<b>Sriwijaya</b>: kerajaan maritim di Palembang','<b>Majapahit</b>: Hayam Wuruk dan Gajah Mada (Sumpah Palapa)','<b>20 Mei 1908</b>: Budi Utomo','<b>28 Oktober 1928</b>: Sumpah Pemuda','<b>17 Agustus 1945</b>: Proklamasi Kemerdekaan','<b>10 November 1945</b>: Pertempuran Surabaya','Pahlawan Sumatra: Sisingamangaraja XII, Cut Nyak Dien, Teuku Umar, Tuanku Imam Bonjol');
const dunia=soal(`
Benua terluas di dunia adalah…|Asia|Afrika; Eropa; Australia|Indonesia berada di Benua Asia.
Benua terkecil di dunia adalah…|Australia|Eropa; Antartika; Afrika|Australia disebut juga benua kanguru.
Samudra terluas di dunia adalah…|Samudra Pasifik|Samudra Atlantik; Samudra Hindia; Samudra Arktik|Pasifik berada di sebelah timur laut Indonesia.
Indonesia terletak di antara dua benua, yaitu…|Asia dan Australia|Asia dan Eropa; Afrika dan Australia; Amerika dan Asia|Dan dua samudra: Hindia dan Pasifik.
ASEAN adalah organisasi negara-negara di…|Asia Tenggara|Asia Timur; Eropa; Afrika|ASEAN berdiri 8 Agustus 1967 di Bangkok.
Ibu kota negara Malaysia adalah…|Kuala Lumpur|Bangkok; Manila; Hanoi|Bangkok ibu kota Thailand, Manila Filipina, Hanoi Vietnam.
Negara ASEAN yang tidak pernah dijajah bangsa Eropa adalah…|Thailand|Malaysia; Filipina; Vietnam|Thailand dikenal sebagai Negeri Gajah Putih.
Garis khayal yang membelah bumi menjadi utara dan selatan adalah garis…|Khatulistiwa|Bujur; Pantai; Tepi|Kota Pontianak dilalui khatulistiwa.
Indonesia beriklim…|Tropis|Subtropis; Sedang; Kutub|Karena dilalui garis khatulistiwa. Musimnya hujan dan kemarau.
Pembagian waktu di Kota Medan adalah…|WIB|WITA; WIT; GMT|WIB meliputi Sumatra, Jawa, Kalimantan Barat dan Tengah.
Danau terbesar di Indonesia adalah…|Danau Toba|Danau Singkarak; Danau Poso; Danau Sentani|Danau Toba berada di Sumatra Utara.
Negara yang berbatasan darat dengan Indonesia di Pulau Kalimantan adalah…|Malaysia|Papua Nugini; Timor Leste; Singapura|Papua Nugini di Pulau Papua, Timor Leste di Pulau Timor.|*
Perkembangan teknologi yang membuat dunia seolah tanpa batas disebut…|Globalisasi|Transmigrasi; Urbanisasi; Reboisasi|Ambil dampak baiknya, saring dampak buruknya.|*
Perpindahan penduduk dari desa ke kota disebut…|Urbanisasi|Transmigrasi; Emigrasi; Imigrasi|Transmigrasi adalah perpindahan dari pulau padat ke pulau jarang penduduk.|*`);
const mDunia=ul('<b>Letak Indonesia:</b> di antara Benua Asia dan Australia, serta Samudra Hindia dan Pasifik','<b>Iklim tropis:</b> musim hujan dan kemarau','<b>Waktu:</b> WIB, WITA, WIT','<b>Benua:</b> Asia, Afrika, Amerika, Eropa, Australia, Antartika','<b>ASEAN</b> berdiri 8 Agustus 1967 di Bangkok oleh Indonesia, Malaysia, Singapura, Thailand, dan Filipina','<b>Perbatasan darat:</b> Malaysia, Papua Nugini, Timor Leste');

/* ---------- SMP ---------- */
const SI=[['Panjang','meter (m)'],['Massa','kilogram (kg)'],['Waktu','sekon (s)'],['Suhu','kelvin (K)'],['Kuat arus listrik','ampere (A)'],['Jumlah zat','mol'],['Intensitas cahaya','kandela (cd)']];
const ukur=campur(pasang(SI,a=>`Satuan SI untuk ${a.toLowerCase()} adalah…`,b=>`${cap(b)} adalah satuan SI untuk…`,p=>`${p[0]}: ${p[1]}.`),soal(`
Alat untuk mengukur massa adalah…|Neraca|Termometer; Mistar; Stopwatch|Massa diukur dengan neraca.
Ketelitian mikrometer sekrup adalah…|0,01 mm|0,1 mm; 1 mm; 0,1 cm|Jangka sorong 0,1 mm, mistar 1 mm.
Alat paling tepat untuk mengukur diameter dalam cincin adalah…|Jangka sorong|Mistar; Meteran; Neraca|Jangka sorong dapat mengukur diameter dalam dan kedalaman.
Yang termasuk besaran turunan adalah…|Kecepatan|Panjang; Massa; Waktu|Kecepatan diturunkan dari panjang dan waktu.
Dugaan sementara dalam percobaan disebut…|Hipotesis|Kesimpulan; Data; Variabel|Hipotesis diuji dengan percobaan.
Variabel yang sengaja diubah dalam percobaan disebut variabel…|Bebas|Terikat; Kontrol; Tetap|Variabel terikat adalah hasil yang diamati, variabel kontrol dijaga tetap.|*
Simbol api pada botol bahan kimia berarti…|Mudah terbakar|Beracun; Korosif; Radioaktif|Jauhkan dari api.`),
 l=>{const v=acak(2,9),t=one([[1000,'km','m'],[100,'m','cm'],[1000,'kg','g'],[60,'menit','sekon'],[3600,'jam','sekon']]);return hit(`${v} ${t[1]} = … ${t[2]}`,v*t[0],t[2],[v*t[0]/10,v*t[0]*10,v*(t[0]===1000?100:1000)],`1 ${t[1]} = ${fmt(t[0])} ${t[2]}, jadi ${v} × ${fmt(t[0])} = ${fmt(v*t[0])} ${t[2]}.`,l)});
const mUkur=`${tb('Besaran pokok|Satuan SI',...SI.map(x=>x.join('|')))}${tb('Alat|Ketelitian','Mistar|1 mm','Jangka sorong|0,1 mm','Mikrometer sekrup|0,01 mm')}<p><b>Metode ilmiah:</b> mengamati → merumuskan masalah → hipotesis → percobaan → analisis data → kesimpulan.</p>`;
const klas=soal(`
Hewan yang mempunyai tulang belakang disebut…|Vertebrata|Avertebrata; Arthropoda; Moluska|Vertebrata: ikan, amfibi, reptil, burung, mamalia.
Paus termasuk kelompok…|Mamalia|Ikan; Amfibi; Reptil|Paus menyusui dan bernapas dengan paru-paru.
Buaya termasuk kelompok…|Reptil|Amfibi; Mamalia; Ikan|Reptil berkulit sisik keras dan bertelur di darat.
Katak termasuk kelompok…|Amfibi|Reptil; Ikan; Mamalia|Amfibi hidup di dua alam.
Laba-laba termasuk kelompok…|Araknida|Insekta; Krustasea; Miriapoda|Araknida berkaki delapan, insekta berkaki enam.|*
Udang dan kepiting termasuk…|Krustasea|Insekta; Araknida; Moluska|Krustasea adalah arthropoda bercangkang keras.|*
Penulisan nama ilmiah padi yang benar adalah…|Oryza sativa|oryza sativa; Oryza Sativa; ORYZA SATIVA|Kata pertama (genus) berhuruf kapital, kata kedua (spesies) huruf kecil, dicetak miring.
Urutan takson dari yang paling besar adalah…|Kingdom, filum, kelas, ordo, famili, genus, spesies|Spesies, genus, famili, ordo, kelas, filum, kingdom; Kingdom, kelas, filum, ordo, genus, famili, spesies; Kingdom, ordo, kelas, filum, famili, spesies, genus|Makin ke bawah, makin banyak persamaannya.|*
Tokoh yang dikenal sebagai bapak taksonomi adalah…|Carolus Linnaeus|Charles Darwin; Gregor Mendel; Isaac Newton|Ia menciptakan sistem tata nama ganda (binomial).
Tumbuhan berbiji yang bijinya tertutup daging buah disebut…|Angiospermae|Gymnospermae; Pteridophyta; Bryophyta|Contohnya mangga. Gymnospermae contohnya pinus.|*
Ciri tumbuhan monokotil adalah…|Berakar serabut dan bertulang daun sejajar|Berakar tunggang dan berkambium; Berkeping dua; Bertulang daun menyirip|Contohnya padi dan jagung.
Tumbuhan yang termasuk dikotil adalah…|Mangga|Jagung; Padi; Kelapa|Dikotil berakar tunggang dan berkeping dua.
Makhluk hidup yang termasuk Kingdom Monera adalah…|Bakteri|Jamur; Lumut; Amoeba|Monera tidak mempunyai membran inti sel (prokariotik).|*
Jamur tidak dapat berfotosintesis karena tidak mempunyai…|Klorofil|Spora; Dinding sel; Inti sel|Jamur menyerap makanan dari lingkungannya.`);
const mKlas=`<p><b>Takson:</b> kingdom → filum/divisi → kelas → ordo → famili → genus → spesies.</p><p><b>Lima kingdom:</b> Monera, Protista, Fungi, Plantae, Animalia.</p>${tb('Vertebrata|Ciri','Ikan|insang, sirip, sisik','Amfibi|kulit lembap, dua alam','Reptil|sisik keras, bertelur','Burung (aves)|berbulu, berparuh','Mamalia|menyusui, berambut')}${tb('Monokotil|Dikotil','akar serabut|akar tunggang','tulang daun sejajar/melengkung|menyirip/menjari','satu keping biji|dua keping biji','tidak berkambium|berkambium')}`;
const zat=soal(`
Zat tunggal yang tidak dapat diuraikan lagi secara kimia biasa disebut…|Unsur|Senyawa; Campuran; Larutan|Contohnya emas, besi, dan oksigen.
Gabungan dua unsur atau lebih melalui reaksi kimia disebut…|Senyawa|Unsur; Campuran; Atom|Contohnya air (H₂O).
Air garam termasuk…|Campuran homogen|Campuran heterogen; Unsur; Senyawa|Garam larut merata dalam air.
Air kopi yang masih ada ampasnya termasuk…|Campuran heterogen|Campuran homogen; Unsur; Senyawa|Bagian-bagiannya masih dapat dibedakan.
Rumus kimia air adalah…|H₂O|CO₂; O₂; NaCl|Terdiri atas dua atom hidrogen dan satu atom oksigen.
Rumus kimia garam dapur adalah…|NaCl|H₂O; HCl; CO₂|Natrium klorida.
Lambang unsur emas adalah…|Au|Ag; Fe; Em|Au dari kata Latin aurum. Ag = perak, Fe = besi.
Lambang unsur besi adalah…|Fe|Be; Au; Cu|Fe dari kata Latin ferrum. Cu = tembaga.|*
Memisahkan pasir dari air dapat dilakukan dengan…|Penyaringan (filtrasi)|Distilasi; Kromatografi; Sublimasi|Ukuran partikel pasir lebih besar.
Memisahkan air murni dari air laut dilakukan dengan…|Penyulingan (distilasi)|Penyaringan; Sublimasi; Pengayakan|Berdasarkan perbedaan titik didih.
Garam diperoleh dari air laut dengan cara…|Kristalisasi|Filtrasi; Kromatografi; Sentrifugasi|Air menguap dan garam mengkristal.|*
Memisahkan warna-warna dalam tinta dilakukan dengan…|Kromatografi|Distilasi; Filtrasi; Kristalisasi|Berdasarkan perbedaan kecepatan merambat.|*
Asam mengubah lakmus biru menjadi…|Merah|Biru; Kuning; Hijau|Basa mengubah lakmus merah menjadi biru.
Larutan dengan pH 3 bersifat…|Asam|Basa; Netral; Garam|pH kurang dari 7 asam, 7 netral, lebih dari 7 basa.
Sabun bersifat…|Basa|Asam; Netral; Logam|Basa terasa licin dan pH-nya lebih dari 7.
Yang termasuk perubahan kimia adalah…|Besi berkarat|Es mencair; Gula larut; Kaca pecah|Terbentuk zat baru, yaitu karat.
Yang termasuk perubahan fisika adalah…|Lilin meleleh|Kertas terbakar; Makanan basi; Besi berkarat|Tidak terbentuk zat baru.
Partikel terkecil suatu unsur disebut…|Atom|Molekul; Ion; Sel|Gabungan atom disebut molekul.|*`);
const mZat=`${ul('<b>Unsur</b>: zat tunggal (emas, oksigen)','<b>Senyawa</b>: gabungan unsur lewat reaksi kimia (H₂O, NaCl, CO₂)','<b>Campuran</b>: homogen (larutan gula) dan heterogen (air berpasir)')}${tb('Pemisahan|Berdasarkan','Filtrasi|ukuran partikel','Distilasi|titik didih','Kristalisasi|penguapan pelarut','Kromatografi|kecepatan merambat','Sublimasi|zat yang dapat menyublim')}${ul('<b>Asam</b>: pH &lt; 7, lakmus biru → merah','<b>Netral</b>: pH = 7','<b>Basa</b>: pH &gt; 7, lakmus merah → biru')}<p><b>Perubahan fisika</b> tidak menghasilkan zat baru, <b>perubahan kimia</b> menghasilkan zat baru.</p>`;
const suhuH=l=>{const c=5*acak(1,20),j=acak(0,2);if(j===0){return hit(`Suhu ${c} °C sama dengan…`,c*9/5+32,'°F',[c*9/5,c+32,c*5/9+32],`F = 9/5 × C + 32 = 9/5 × ${c} + 32 = ${fmt(c*9/5+32)} °F.`,l)}
  if(j===1)return hit(`Suhu ${c} °C sama dengan…`,c*4/5,'°R',[c*5/4,c*9/5,c+4],`R = 4/5 × C = 4/5 × ${c} = ${fmt(c*4/5)} °R.`,l);
  return hit(`Suhu ${c} °C sama dengan…`,c+273,'K',[c+32,c+100,c+237],`K = C + 273 = ${c} + 273 = ${c+273} K.`,l)};
const kalorH=l=>{const m=acak(1,5),d=10*acak(1,6);return hit(`${small('Kalor jenis air 4.200 J/kg°C')}Kalor untuk memanaskan ${m} kg air sehingga suhunya naik ${d} °C adalah…`,m*4.2*d,'kJ',[m*d,4.2*d+m,m*4.2+d],`Q = m × c × ΔT = ${m} × 4.200 × ${d} = ${fmt(m*4200*d)} J = ${fmt(m*4.2*d)} kJ.`,l)};
const suhu=campur(suhuH,l=>l===0?suhuH(l):kalorH(l),soal(`
Alat pengukur suhu adalah…|Termometer|Barometer; Neraca; Higrometer|Barometer untuk tekanan udara.
Titik beku air pada skala Celsius adalah…|0 °C|32 °C; 100 °C; 273 °C|Titik didihnya 100 °C (pada tekanan 1 atm).
Zat yang dipanaskan pada umumnya akan…|Memuai|Menyusut; Menghilang; Membeku|Karena itu sambungan rel kereta diberi celah.
Perpindahan kalor tanpa zat perantara disebut…|Radiasi|Konduksi; Konveksi; Difusi|Contohnya panas matahari.
Perpindahan kalor pada air yang mendidih disebut…|Konveksi|Konduksi; Radiasi; Induksi|Zatnya ikut mengalir.
Rumus kalor untuk menaikkan suhu adalah…|Q = m × c × ΔT|Q = m × L; Q = m × g × h; Q = V × I × t|Q = m × L dipakai saat zat berubah wujud.|*
Saat es melebur, suhunya…|Tetap|Naik; Turun; Naik turun|Kalor dipakai untuk mengubah wujud (kalor laten).|*`));
const mSuhu=`${rumus('F = 9/5 C + 32')}${rumus('R = 4/5 C &nbsp;·&nbsp; K = C + 273')}${rumus('Q = m × c × ΔT')}<p>Q = kalor (J), m = massa (kg), c = kalor jenis (J/kg°C), ΔT = perubahan suhu. Saat berubah wujud, suhu tetap dan Q = m × L.</p>${ul('Konduksi: lewat zat padat','Konveksi: zat ikut mengalir','Radiasi: tanpa perantara')}`;
const gerakH=l=>{const v=one([5,10,15,20,25]),t=acak(2,12),j=l===0?acak(0,1):acak(0,3);
  if(j===0)return hit(`Mobil mainan menempuh ${v*t} m dalam ${t} sekon. Kecepatannya…`,v,'m/s',[v*t,v+t,t],`v = s : t = ${v*t} : ${t} = ${v} m/s.`,l);
  if(j===1)return hit(`Sepeda bergerak ${v} m/s selama ${t} sekon. Jarak yang ditempuh…`,v*t,'m',[v+t,v*t+v,v*t*2],`s = v × t = ${v} × ${t} = ${v*t} m.`,l);
  const m=acak(2,12),a=acak(2,8);if(j===2)return hit(`Benda bermassa ${m} kg bergerak dengan percepatan ${a} m/s². Gayanya…`,m*a,'N',[m+a,m*a*2,m/a],`F = m × a = ${m} × ${a} = ${m*a} N (Hukum II Newton).`,l);
  return hit(`${small('g = 10 m/s²')}Berat benda bermassa ${m} kg adalah…`,m*10,'N',[m,m+10,m*100],`w = m × g = ${m} × 10 = ${m*10} N.`,l)};
const gerak=campur(gerakH,soal(`
“Benda diam akan tetap diam jika resultan gayanya nol.” Ini bunyi Hukum Newton ke-…|I|II; III; IV|Disebut juga hukum kelembaman (inersia).
Hukum aksi-reaksi adalah Hukum Newton ke-…|III|I; II; IV|Contohnya roket dan orang berenang.
Tubuh terdorong ke depan saat bus mengerem. Ini contoh Hukum Newton ke-…|I|II; III; IV|Tubuh cenderung mempertahankan geraknya.
Gerak dengan kecepatan tetap pada lintasan lurus disebut…|GLB|GLBB; Gerak melingkar; Gerak parabola|GLB = gerak lurus beraturan.
Dua gaya searah 5 N dan 7 N menghasilkan resultan…|12 N|2 N; 35 N; 7 N|Gaya searah dijumlahkan.
Dua gaya berlawanan arah 10 N dan 6 N menghasilkan resultan…|4 N|16 N; 60 N; 6 N|Gaya berlawanan arah dikurangkan.
Satuan gaya adalah…|Newton|Joule; Watt; Pascal|Joule satuan energi, watt satuan daya, pascal satuan tekanan.
Besaran yang mempunyai nilai dan arah disebut besaran…|Vektor|Skalar; Pokok; Tetap|Contohnya gaya dan kecepatan.|*`));
const mGerak=`${rumus('v = s : t &nbsp;·&nbsp; F = m × a &nbsp;·&nbsp; w = m × g')}${ul('<b>Hukum I Newton</b>: benda mempertahankan keadaannya bila resultan gaya nol','<b>Hukum II Newton</b>: F = m × a','<b>Hukum III Newton</b>: aksi = −reaksi','<b>GLB</b>: kecepatan tetap. <b>GLBB</b>: percepatan tetap','Gaya searah dijumlahkan, berlawanan arah dikurangkan')}`;
const lingk=soal(`
Hubungan antara makhluk hidup dan lingkungannya dipelajari dalam…|Ekologi|Anatomi; Taksonomi; Genetika|Ekologi mempelajari interaksi dalam ekosistem.
Urutan satuan ekosistem dari yang terkecil adalah…|Individu, populasi, komunitas, ekosistem|Populasi, individu, ekosistem, komunitas; Komunitas, populasi, individu, ekosistem; Ekosistem, komunitas, populasi, individu|Lalu bioma dan biosfer.
Gas yang paling banyak menyebabkan efek rumah kaca akibat kegiatan manusia adalah…|Karbon dioksida|Oksigen; Nitrogen; Helium|Berasal dari pembakaran bahan bakar fosil.
Naiknya suhu rata-rata bumi disebut…|Pemanasan global|Hujan asam; Eutrofikasi; Gerhana|Akibatnya es kutub mencair dan permukaan laut naik.
Ledakan pertumbuhan eceng gondok karena limbah pupuk disebut…|Eutrofikasi|Erosi; Reboisasi; Abrasi|Menyebabkan kadar oksigen air menurun.|*
Pelestarian makhluk hidup di habitat aslinya disebut pelestarian…|In situ|Ex situ; Buatan; Global|Contohnya taman nasional.|*
Kebun binatang adalah contoh pelestarian…|Ex situ|In situ; Alami; Hutan lindung|Di luar habitat aslinya.|*
Garis yang memisahkan fauna Asia (Asiatis) dan peralihan di Indonesia adalah garis…|Wallace|Weber; Khatulistiwa; Bujur|Garis Weber memisahkan fauna peralihan dan Australis.|*
Contoh fauna bagian barat Indonesia adalah…|Harimau Sumatra|Cenderawasih; Kanguru pohon; Komodo|Bagian barat (Asiatis): gajah, harimau, orang utan.
Prinsip 3R adalah…|Reduce, reuse, recycle|Read, run, rest; Repair, resell, return; Reduce, remove, return|Mengurangi, memakai ulang, mendaur ulang.
Gas yang merusak lapisan ozon adalah…|CFC|Oksigen; Nitrogen; Uap air|CFC dulu banyak dipakai pada kulkas dan AC lama.|*
Perpindahan energi dalam rantai makanan selalu dimulai dari…|Matahari ke produsen|Konsumen ke produsen; Pengurai ke matahari; Karnivor ke herbivor|Tumbuhan mengubah energi cahaya menjadi energi kimia.
Menanam kembali hutan yang gundul disebut…|Reboisasi|Erosi; Urbanisasi; Irigasi|Mencegah banjir dan longsor.`);
const mLingk=`${ul('Individu → populasi → komunitas → ekosistem → bioma → biosfer','<b>Fauna Indonesia:</b> Asiatis (gajah, harimau), peralihan (komodo, anoa), Australis (cenderawasih)','<b>Pelestarian:</b> in situ (taman nasional) dan ex situ (kebun binatang)','<b>Pemanasan global:</b> gas rumah kaca seperti CO₂ dan metana menahan panas','<b>Upaya:</b> 3R, hemat energi, menanam pohon, memakai angkutan umum')}`;
const sel=soal(`
Unit terkecil penyusun makhluk hidup adalah…|Sel|Jaringan; Organ; Atom|Sel → jaringan → organ → sistem organ → organisme.
Bagian sel yang mengatur seluruh kegiatan sel adalah…|Inti sel (nukleus)|Mitokondria; Vakuola; Ribosom|Inti sel berisi materi genetik.
Organel tempat respirasi sel yang menghasilkan energi adalah…|Mitokondria|Kloroplas; Ribosom; Lisosom|Mitokondria sering disebut pembangkit energi sel.
Organel yang hanya ada pada sel tumbuhan adalah…|Kloroplas|Mitokondria; Ribosom; Inti sel|Sel tumbuhan juga mempunyai dinding sel.
Yang TIDAK dimiliki sel hewan adalah…|Dinding sel|Membran sel; Sitoplasma; Inti sel|Dinding sel membuat sel tumbuhan kaku.
Tempat pembuatan protein di dalam sel adalah…|Ribosom|Vakuola; Kloroplas; Lisosom|Ribosom dapat menempel pada retikulum endoplasma.|*
Kumpulan sel yang bentuk dan fungsinya sama disebut…|Jaringan|Organ; Sistem organ; Organisme|Contohnya jaringan otot.
Kumpulan jaringan yang bekerja sama disebut…|Organ|Sel; Sistem organ; Molekul|Contohnya jantung dan daun.
Alat untuk mengamati sel adalah…|Mikroskop|Teleskop; Periskop; Stetoskop|Lensa okuler dekat mata, lensa objektif dekat benda.
Jaringan yang mengangkut air dari akar ke daun adalah…|Xilem|Floem; Epidermis; Kambium|Floem mengangkut hasil fotosintesis.|*
Orang yang pertama kali menamai sel (cella) adalah…|Robert Hooke|Louis Pasteur; Gregor Mendel; Charles Darwin|Ia mengamati sayatan gabus.|*
Perbesaran lensa okuler 10× dan objektif 40× menghasilkan perbesaran…|400×|50×; 40×; 4.000×|10 × 40 = 400 kali.|*`);
const mSel=`<p>Sel → jaringan → organ → sistem organ → organisme.</p>${tb('Organel|Fungsi','Inti sel|mengatur kegiatan sel','Mitokondria|menghasilkan energi','Ribosom|membuat protein','Vakuola|menyimpan cadangan makanan dan sisa','Kloroplas*|fotosintesis','Dinding sel*|melindungi dan memberi bentuk')}<p>* hanya pada sel tumbuhan (dan alga). Perbesaran mikroskop = okuler × objektif.</p>`;
const tubuhSMP=soal(`
Enzim di mulut yang mengubah karbohidrat menjadi gula adalah…|Ptialin (amilase)|Pepsin; Lipase; Renin|Karena itu nasi yang dikunyah lama terasa manis.
Enzim di lambung yang memecah protein adalah…|Pepsin|Ptialin; Lipase; Maltase|Lambung juga menghasilkan asam klorida (HCl).
Cairan empedu dihasilkan oleh…|Hati|Pankreas; Lambung; Ginjal|Empedu membantu mencerna lemak.|*
Penyerapan sari makanan terjadi di usus halus bagian…|Usus penyerapan (ileum)|Usus dua belas jari; Usus kosong; Usus buntu|Dindingnya mempunyai vili.
Gerak meremas makanan di kerongkongan disebut gerak…|Peristaltik|Refleks; Nasti; Tropisme|Gerak ini mendorong makanan ke lambung.
Pertukaran oksigen dan karbon dioksida terjadi di…|Alveolus|Bronkus; Trakea; Laring|Alveolus berupa gelembung kecil di paru-paru.
Ruang jantung yang memompa darah ke seluruh tubuh adalah…|Bilik kiri|Bilik kanan; Serambi kiri; Serambi kanan|Dindingnya paling tebal.
Pembuluh yang membawa darah keluar dari jantung adalah…|Arteri (nadi)|Vena; Kapiler; Limfa|Vena membawa darah kembali ke jantung.
Peredaran darah kecil adalah peredaran dari jantung ke…|Paru-paru lalu kembali ke jantung|Seluruh tubuh; Otak saja; Kaki dan tangan|Bilik kanan → paru-paru → serambi kiri.|*
Bagian darah yang berperan dalam pembekuan adalah…|Trombosit|Eritrosit; Leukosit; Plasma|Eritrosit mengangkut oksigen, leukosit melawan kuman.
Penyaringan darah di ginjal terjadi di…|Glomerulus|Ureter; Kandung kemih; Uretra|Tahapnya: filtrasi, reabsorpsi, augmentasi.|*
Golongan darah yang disebut donor universal adalah…|O|A; B; AB|AB disebut resipien universal.|*
Penyakit akibat kekurangan vitamin C adalah…|Sariawan (skorbut)|Rabun senja; Beri-beri; Rakitis|Kurang vitamin A: rabun senja, B1: beri-beri, D: rakitis.
Gangguan pernapasan akibat penyempitan saluran napas adalah…|Asma|Anemia; Maag; Hepatitis|Dapat dipicu alergi, debu, atau udara dingin.
Zat pada rokok yang menyebabkan kecanduan adalah…|Nikotin|Tar; Karbon monoksida; Oksigen|Tar dapat memicu kanker paru-paru.|*`);
const mTubuhSMP=`${tb('Organ|Enzim / fungsi','Mulut|ptialin: karbohidrat → maltosa','Lambung|pepsin: protein; HCl: membunuh kuman','Pankreas|amilase, tripsin, lipase','Hati|menghasilkan empedu','Usus halus|menyerap sari makanan')}${ul('<b>Pernapasan:</b> hidung → faring → laring → trakea → bronkus → bronkiolus → alveolus','<b>Peredaran besar:</b> bilik kiri → seluruh tubuh → serambi kanan','<b>Peredaran kecil:</b> bilik kanan → paru-paru → serambi kiri','<b>Ginjal:</b> filtrasi → reabsorpsi → augmentasi')}`;
const usahaH=l=>{const F=10*acak(2,12),s=acak(2,10),j=acak(0,l===0?0:3);
  if(j===0)return hit(`Balok didorong dengan gaya ${F} N sejauh ${s} m. Usahanya…`,F*s,'J',[F+s,F/s,F*s*2],`W = F × s = ${F} × ${s} = ${fmt(F*s)} J.`,l);
  if(j===1){const t=one([2,4,5,10]),P=10*acak(2,20);return hit(`Usaha ${fmt(P*t)} J dilakukan dalam ${t} sekon. Dayanya…`,P,'W',[P*t,P*t*t,P+t],`P = W : t = ${fmt(P*t)} : ${t} = ${P} W.`,l)}
  if(j===2){const m=acak(1,8),t=acak(2,10);return hit(`${small('g = 10 m/s²')}Benda ${m} kg berada pada ketinggian ${t} m. Energi potensialnya…`,m*10*t,'J',[m*t,m+10+t,m*10],`Ep = m × g × h = ${m} × 10 × ${t} = ${fmt(m*10*t)} J.`,l)}
  const m=2*acak(1,6),v=acak(2,8);return hit(`Benda ${m} kg bergerak dengan kecepatan ${v} m/s. Energi kinetiknya…`,m*v*v/2,'J',[m*v,m*v*v,m*v/2],`Ek = ½ × m × v² = ½ × ${m} × ${v*v} = ${fmt(m*v*v/2)} J.`,l)};
const usaha=campur(usahaH,soal(`
Gunting dan jungkat-jungkit termasuk pengungkit jenis…|Pertama|Kedua; Ketiga; Keempat|Titik tumpu berada di antara beban dan kuasa.
Gerobak dorong satu roda termasuk pengungkit jenis…|Kedua|Pertama; Ketiga; Keempat|Beban berada di antara titik tumpu dan kuasa.
Pinset dan sapu termasuk pengungkit jenis…|Ketiga|Pertama; Kedua; Keempat|Kuasa berada di antara titik tumpu dan beban.|*
Jalan di pegunungan dibuat berkelok-kelok menerapkan prinsip…|Bidang miring|Katrol; Pengungkit; Roda berporos|Bidang miring memperkecil gaya.
Alat untuk menimba air sumur adalah…|Katrol|Bidang miring; Tuas; Sekrup|Katrol tetap mengubah arah gaya.
Keuntungan mekanis katrol tetap adalah…|1|2; 3; 0|Katrol bergerak keuntungannya 2.|*
Energi yang dimiliki benda karena geraknya adalah energi…|Kinetik|Potensial; Kimia; Nuklir|Ek = ½ m v².
Energi yang dimiliki benda karena ketinggiannya adalah energi…|Potensial|Kinetik; Bunyi; Listrik|Ep = m g h.
“Energi tidak dapat diciptakan dan tidak dapat dimusnahkan.” Ini bunyi hukum…|Kekekalan energi|Newton I; Ohm; Archimedes|Energi hanya berubah bentuk.
Satuan daya adalah…|Watt|Joule; Newton; Pascal|1 watt = 1 joule per sekon.`));
const mUsaha=`${rumus('W = F × s &nbsp;·&nbsp; P = W : t')}${rumus('Ep = m × g × h &nbsp;·&nbsp; Ek = ½ × m × v²')}${tb('Pengungkit|Di tengah|Contoh','Jenis 1|titik tumpu|gunting, tang','Jenis 2|beban|gerobak dorong, pembuka botol','Jenis 3|kuasa|pinset, sapu')}<p>Pesawat sederhana: pengungkit, katrol, bidang miring, roda berporos.</p>`;
const gelH=l=>{const f=one([2,4,5,10,20,50]),j=acak(0,l===0?1:3),n=acak(3,9);
  if(j===0)return hit(`Bandul bergetar ${f*n} kali dalam ${n} sekon. Frekuensinya…`,f,'Hz',[f*n,1/f,f*n*n],`f = n : t = ${f*n} : ${n} = ${f} Hz.`,l);
  if(j===1)return hit(`Getaran dengan frekuensi ${f} Hz mempunyai periode…`,1/f,'sekon',[f,10/f,f/2],`T = 1 : f = 1 : ${f} = ${fmt(1/f)} sekon.`,l);
  if(j===2){const g=acak(2,9);return hit(`Gelombang berfrekuensi ${f} Hz dan panjang gelombang ${g} m. Cepat rambatnya…`,f*g,'m/s',[f+g,f/g,f*g*2],`v = λ × f = ${g} × ${f} = ${f*g} m/s.`,l)}
  const t=2*acak(1,5);return hit(`${small('Cepat rambat bunyi di air 1.500 m/s')}Bunyi sonar kembali setelah ${t} sekon. Kedalaman laut…`,1500*t/2,'m',[1500*t,1500*t*2,1500+t],`s = v × t : 2 = 1.500 × ${t} : 2 = ${fmt(750*t)} m.`,l)};
const gel=campur(gelH,soal(`
Gelombang yang arah getarnya tegak lurus arah rambatnya disebut gelombang…|Transversal|Longitudinal; Bunyi; Diam|Contohnya gelombang tali dan cahaya.
Bunyi termasuk gelombang…|Longitudinal|Transversal; Elektromagnetik; Cahaya|Berupa rapatan dan renggangan.
Telinga manusia normal dapat mendengar bunyi berfrekuensi…|20–20.000 Hz|0–20 Hz; 20.000–40.000 Hz; 1–10 Hz|Disebut audiosonik.
Bunyi berfrekuensi di atas 20.000 Hz disebut…|Ultrasonik|Infrasonik; Audiosonik; Supersonik|Didengar oleh kelelawar dan lumba-lumba.
Tinggi rendahnya bunyi ditentukan oleh…|Frekuensi|Amplitudo; Warna; Jarak|Kuat lemahnya ditentukan amplitudo.|*
Bayangan pada cermin datar bersifat…|Maya, tegak, sama besar|Nyata, terbalik, diperbesar; Maya, terbalik, diperkecil; Nyata, tegak, sama besar|Jarak bayangan sama dengan jarak benda.
Penderita rabun jauh (miopi) dibantu dengan lensa…|Cekung|Cembung; Datar; Silinder saja|Rabun dekat (hipermetropi) dibantu lensa cembung.
Bagian mata tempat terbentuknya bayangan adalah…|Retina|Kornea; Pupil; Iris|Bayangan di retina nyata, terbalik, diperkecil.
Alat optik untuk mengamati benda langit adalah…|Teleskop|Mikroskop; Periskop; Lup|Mikroskop untuk benda sangat kecil.
Lup memakai lensa…|Cembung|Cekung; Datar; Cekung ganda|Lup memperbesar bayangan benda kecil.|*`));
const mGel=`${rumus('f = n : t &nbsp;·&nbsp; T = 1 : f &nbsp;·&nbsp; v = λ × f')}${rumus('Kedalaman (gema): s = v × t : 2')}${ul('<b>Transversal</b>: arah getar tegak lurus arah rambat (tali, cahaya)','<b>Longitudinal</b>: arah getar sejajar arah rambat (bunyi)','Infrasonik &lt; 20 Hz, audiosonik 20–20.000 Hz, ultrasonik &gt; 20.000 Hz','Rabun jauh → lensa cekung, rabun dekat → lensa cembung')}`;
const tekH=l=>{const j=acak(0,l===0?0:2);if(j===0){const A=one([2,4,5,10]),p=10*acak(2,20);return hit(`Gaya ${fmt(p*A)} N bekerja pada luas ${A} m². Tekanannya…`,p,'Pa',[p*A,p*A*A,p+A],`P = F : A = ${fmt(p*A)} : ${A} = ${p} Pa.`,l)}
  if(j===1){const t=acak(2,12);return hit(`${small('Massa jenis air 1.000 kg/m³, g = 10 m/s²')}Tekanan air pada kedalaman ${t} m adalah…`,10000*t,'Pa',[1000*t,100*t,100000*t],`P = ρ × g × h = 1.000 × 10 × ${t} = ${fmt(10000*t)} Pa.`,l)}
  const V=one([2,4,5,10,20]),r=acak(2,12);return hit(`Benda bermassa ${r*V} g mempunyai volume ${V} cm³. Massa jenisnya…`,r,'g/cm³',[r*V*V,r*V+V,r*V],`ρ = m : V = ${r*V} : ${V} = ${r} g/cm³.`,l)};
const tekan=campur(tekH,soal(`
Pisau yang tajam lebih mudah memotong karena…|Luas permukaannya kecil sehingga tekanannya besar|Massanya besar; Gayanya kecil; Luas permukaannya besar|P = F : A. Makin kecil A, makin besar P.
Kapal laut dapat terapung karena hukum…|Archimedes|Pascal; Newton; Ohm|Gaya ke atas sama dengan berat zat cair yang dipindahkan.
Dongkrak hidrolik bekerja berdasarkan hukum…|Pascal|Archimedes; Boyle; Ohm|Tekanan zat cair di ruang tertutup diteruskan ke segala arah sama besar.
Benda tenggelam jika massa jenisnya…|Lebih besar dari zat cair|Lebih kecil dari zat cair; Sama dengan nol; Sama dengan zat cair|Terapung bila lebih kecil, melayang bila sama.
Makin tinggi suatu tempat, tekanan udaranya makin…|Kecil|Besar; Tetap; Panas|Karena itu telinga terasa berdenging di pegunungan.
Alat pengukur tekanan udara adalah…|Barometer|Termometer; Neraca; Amperemeter|Tekanan darah diukur dengan tensimeter.
Naiknya air melalui pembuluh kecil disebut…|Kapilaritas|Osmosis; Difusi; Gravitasi|Contohnya minyak naik pada sumbu kompor.|*`));
const mTekan=`${rumus('P = F : A &nbsp;·&nbsp; P = ρ × g × h &nbsp;·&nbsp; ρ = m : V')}${ul('<b>Pascal</b>: dongkrak hidrolik, rem mobil','<b>Archimedes</b>: kapal, kapal selam, balon udara','Terapung: massa jenis benda &lt; cairan. Melayang: sama. Tenggelam: lebih besar','Makin dalam, tekanan air makin besar. Makin tinggi, tekanan udara makin kecil')}`;
const lisH=l=>{const R=acak(2,12),I=acak(2,6),j=acak(0,l===0?1:4);
  if(j===0)return hit(`Hambatan ${R} Ω dialiri arus ${I} A. Tegangannya…`,R*I,'V',[R+I,R/I,R*I*2],`V = I × R = ${I} × ${R} = ${R*I} V.`,l);
  if(j===1)return hit(`Tegangan ${R*I} V dipasang pada hambatan ${R} Ω. Kuat arusnya…`,I,'A',[R*I*R,R*I+R,R*I-R],`I = V : R = ${R*I} : ${R} = ${I} A.`,l);
  if(j===2)return hit(`Hambatan ${R} Ω dan ${I} Ω disusun seri. Hambatan penggantinya…`,R+I,'Ω',[R*I,R*I/(R+I),Math.abs(R-I)],`Seri: ${R} + ${I} = ${R+I} Ω.`,l);
  if(j===3){const [a,b,c]=one([[3,6,2],[4,12,3],[6,12,4],[10,10,5],[20,20,10],[8,8,4],[6,6,3]]);return hit(`Hambatan ${a} Ω dan ${b} Ω disusun paralel. Hambatan penggantinya…`,c,'Ω',[a+b,a*b,b-a],`Paralel: (${a} × ${b}) : (${a} + ${b}) = ${c} Ω.`,l)}
  const P=100*acak(1,8),t=5*acak(1,6);return hit(`Alat ${P} W dinyalakan ${t} jam. Energi listriknya…`,P*t/1000,'kWh',[P*t/100,P*t,P/t],`W = P × t = ${P} × ${t} = ${fmt(P*t)} Wh = ${fmt(P*t/1000)} kWh.`,l)};
const listrik=campur(lisH,soal(`
Dua benda bermuatan sejenis jika didekatkan akan…|Tolak-menolak|Tarik-menarik; Diam; Menyatu|Muatan berlainan jenis tarik-menarik.
Alat pengukur kuat arus listrik adalah…|Amperemeter|Voltmeter; Ohmmeter; Barometer|Amperemeter dipasang seri, voltmeter paralel.
Komponen pengaman yang putus bila arus berlebih adalah…|Sekering|Saklar; Baterai; Resistor|Sekering mencegah kebakaran akibat korsleting.
Kaca yang digosok kain sutra bermuatan…|Positif|Negatif; Netral; Ganda|Elektron berpindah dari kaca ke sutra.|*
Plastik yang digosok kain wol bermuatan…|Negatif|Positif; Netral; Ganda|Elektron berpindah dari wol ke plastik.|*
Alat yang mengubah energi gerak menjadi listrik adalah…|Generator|Motor listrik; Transformator; Baterai|Motor listrik kebalikannya.
Alat untuk menaikkan atau menurunkan tegangan AC adalah…|Transformator|Generator; Resistor; Adaptor baterai|Trafo step-up menaikkan, step-down menurunkan.|*
Kutub utara magnet didekatkan dengan kutub selatan magnet lain akan…|Tarik-menarik|Tolak-menolak; Diam; Rusak|Kutub tidak senama tarik-menarik.
Magnet kehilangan sifatnya jika…|Dipanaskan atau dipukul-pukul|Disimpan rapi; Dicat; Didinginkan|Susunan magnet elementernya menjadi acak.
Gejala timbulnya arus akibat perubahan medan magnet disebut…|Induksi elektromagnetik|Konduksi; Radiasi; Elektrolisis|Ditemukan oleh Michael Faraday.|*`));
const mListrik=`${rumus('V = I × R')}${rumus('Energi: W = P × t &nbsp;·&nbsp; Daya: P = V × I')}${ul('<b>Seri:</b> R = R₁ + R₂','<b>Paralel:</b> 1/R = 1/R₁ + 1/R₂','Muatan sejenis tolak-menolak, berlainan tarik-menarik','<b>Generator:</b> gerak → listrik. <b>Motor listrik:</b> listrik → gerak','<b>Transformator</b>: mengubah tegangan listrik bolak-balik')}`;
const waris=soal(`
Ilmu yang mempelajari pewarisan sifat disebut…|Genetika|Ekologi; Taksonomi; Anatomi|Pewarisan sifat disebut juga hereditas.
Bapak genetika adalah…|Gregor Mendel|Charles Darwin; Robert Hooke; Louis Pasteur|Mendel meneliti kacang ercis.
Sifat yang tampak dari luar disebut…|Fenotipe|Genotipe; Gamet; Alel|Genotipe adalah susunan gennya.
Susunan gen seperti Bb disebut…|Genotipe|Fenotipe; Gamet; Kromosom|BB dan bb homozigot, Bb heterozigot.
Sifat yang mengalahkan sifat lain disebut…|Dominan|Resesif; Intermediet; Homozigot|Ditulis dengan huruf kapital.
Persilangan BB × bb menghasilkan keturunan pertama (F1)…|100% Bb|50% BB, 50% bb; 100% BB; 100% bb|Semua mendapat B dari satu induk dan b dari induk lain.
Persilangan Bb × Bb (B dominan penuh) menghasilkan perbandingan fenotipe…|3 : 1|1 : 2 : 1; 1 : 1; 9 : 3 : 3 : 1|Genotipenya 1 BB : 2 Bb : 1 bb.|*
Persilangan Bb × bb menghasilkan perbandingan fenotipe…|1 : 1|3 : 1; 1 : 2 : 1; 100% dominan|50% Bb dan 50% bb.|*
Materi pembawa sifat keturunan terdapat di dalam…|Inti sel|Membran sel; Vakuola; Dinding sel|Berupa DNA dalam kromosom.
Banyaknya kromosom sel tubuh manusia adalah…|46|23; 44; 48|Terdiri atas 23 pasang.|*
Bagian saraf yang membawa rangsang dari indra ke otak adalah saraf…|Sensorik|Motorik; Penghubung; Tak sadar|Saraf motorik membawa perintah ke otot.
Bagian otak yang mengatur keseimbangan adalah…|Otak kecil|Otak besar; Sumsum tulang belakang; Batang otak|Otak besar untuk berpikir dan mengingat.
Gerak yang cepat tanpa dipikirkan dulu disebut gerak…|Refleks|Sadar; Peristaltik; Tropisme|Contohnya menarik tangan saat menyentuh benda panas.
Hormon yang mengatur kadar gula darah adalah…|Insulin|Adrenalin; Tiroksin; Estrogen|Insulin dihasilkan pankreas. Kekurangan insulin dapat menyebabkan diabetes.|*`);
const mWaris=`${ul('<b>Genotipe</b>: susunan gen (BB, Bb, bb). <b>Fenotipe</b>: sifat yang tampak','<b>Dominan</b> ditulis huruf kapital, <b>resesif</b> huruf kecil','BB × bb → 100% Bb','Bb × Bb → 1 BB : 2 Bb : 1 bb (fenotipe 3 : 1)','Bb × bb → 1 : 1')}<p><b>Saraf:</b> rangsang → reseptor → saraf sensorik → otak → saraf motorik → otot. Gerak refleks melewati sumsum tulang belakang tanpa menunggu olahan otak.</p>`;
const biotek=soal(`
Pemanfaatan makhluk hidup untuk menghasilkan produk yang berguna disebut…|Bioteknologi|Ekologi; Fotosintesis; Taksonomi|Ada yang konvensional dan modern.
Mikroorganisme pada pembuatan tempe adalah…|Rhizopus sp.|Acetobacter xylinum; Lactobacillus bulgaricus; Saccharomyces cerevisiae|Rhizopus adalah jamur tempe.
Mikroorganisme pada pembuatan roti dan tapai adalah…|Saccharomyces cerevisiae|Rhizopus sp.; Penicillium sp.; Acetobacter xylinum|Disebut juga khamir atau ragi.
Yoghurt dibuat dengan bantuan…|Lactobacillus bulgaricus|Rhizopus sp.; Aspergillus sp.; Penicillium sp.|Bakteri asam laktat membuat susu menjadi asam.
Nata de coco dibuat dengan bantuan…|Acetobacter xylinum|Lactobacillus casei; Rhizopus sp.; Escherichia coli|Bahan bakunya air kelapa.|*
Antibiotik penisilin berasal dari…|Jamur Penicillium|Bakteri tempe; Virus; Ganggang|Ditemukan oleh Alexander Fleming.|*
Contoh bioteknologi modern adalah…|Tanaman transgenik|Tempe; Kecap; Tapai|Bioteknologi modern memakai rekayasa genetika.
Proses pengubahan bahan oleh mikroorganisme pada tempe dan tapai disebut…|Fermentasi|Fotosintesis; Oksidasi; Sterilisasi|Fermentasi biasanya tanpa oksigen atau dengan sedikit oksigen.
Domba hasil kloning pertama dari sel dewasa bernama…|Dolly|Molly; Polly; Holly|Dolly lahir tahun 1996 di Skotlandia.|*
Bahan tambahan makanan yang membuat makanan tahan lama disebut…|Pengawet|Pewarna; Pemanis; Penyedap|Contoh alami: garam dan gula.
Yang berbahaya dan dilarang untuk makanan adalah…|Formalin dan boraks|Garam; Kunyit; Gula|Formalin dan boraks dapat merusak organ tubuh.
Pewarna alami warna kuning adalah…|Kunyit|Daun pandan; Bunga rosela; Arang|Daun pandan memberi warna hijau.
Zat adiktif yang terdapat dalam kopi adalah…|Kafein|Nikotin; Morfin; Alkohol|Kafein membuat orang terjaga.|*`);
const mBiotek=`${tb('Produk|Mikroorganisme','Tempe|Rhizopus sp.','Roti, tapai|Saccharomyces cerevisiae','Yoghurt|Lactobacillus bulgaricus','Nata de coco|Acetobacter xylinum','Kecap|Aspergillus sp.','Penisilin|Penicillium')}${ul('<b>Konvensional:</b> fermentasi','<b>Modern:</b> rekayasa genetika, kloning, kultur jaringan','<b>Dilarang untuk makanan:</b> formalin, boraks, rodamin B','Jauhi narkoba, rokok, dan minuman keras')}`;
const bumiSMP=soal(`
Lapisan bumi yang paling luar adalah…|Kerak bumi|Mantel; Inti luar; Inti dalam|Kerak → mantel → inti luar → inti dalam.
Lapisan bumi yang paling panas adalah…|Inti dalam|Kerak; Mantel; Litosfer|Inti dalam berupa logam padat, terutama besi dan nikel.
Lapisan atmosfer tempat terjadinya cuaca adalah…|Troposfer|Stratosfer; Mesosfer; Termosfer|Troposfer lapisan paling bawah.
Lapisan ozon terdapat di…|Stratosfer|Troposfer; Mesosfer; Eksosfer|Ozon menyerap sinar ultraviolet.
Meteor terbakar di lapisan…|Mesosfer|Troposfer; Stratosfer; Eksosfer|Karena itu tampak bintang jatuh.|*
Gempa akibat pergeseran lempeng bumi disebut gempa…|Tektonik|Vulkanik; Runtuhan; Buatan|Gempa vulkanik disebabkan aktivitas gunung api.
Titik pusat gempa di permukaan bumi disebut…|Episentrum|Hiposentrum; Seismograf; Magnitudo|Hiposentrum berada di dalam bumi.|*
Gelombang laut besar akibat gempa di dasar laut disebut…|Tsunami|Pasang; Abrasi; Arus|Jauhi pantai dan naik ke tempat tinggi.
Indonesia sering mengalami gempa karena…|Terletak di pertemuan lempeng|Banyak hutan; Beriklim tropis; Banyak sungai|Lempeng Eurasia, Indo-Australia, dan Pasifik.
Jalur pegunungan api yang mengelilingi Samudra Pasifik disebut…|Cincin Api (Ring of Fire)|Sabuk asteroid; Garis Wallace; Sabuk hijau|Indonesia termasuk di dalamnya.
Batuan yang terbentuk dari magma yang membeku disebut batuan…|Beku|Sedimen; Metamorf; Kapur|Contohnya basal dan granit.
Batuan hasil endapan disebut batuan…|Sedimen|Beku; Metamorf; Magma|Contohnya batu pasir dan batu gamping.
Marmer termasuk batuan…|Metamorf|Beku; Sedimen; Lava|Berasal dari batu gamping yang terkena panas dan tekanan.|*
Pasang surut air laut terutama disebabkan oleh gravitasi…|Bulan|Mars; Jupiter; Bintang|Matahari juga ikut berpengaruh.
Tindakan yang benar saat gempa di dalam kelas adalah…|Berlindung di bawah meja|Berlari sambil berdesakan; Naik lift; Berdiri dekat jendela|Lindungi kepala, lalu keluar dengan tertib setelah guncangan berhenti.`);
const mBumiSMP=`${ul('<b>Lapisan bumi:</b> kerak, mantel, inti luar (cair), inti dalam (padat)','<b>Atmosfer:</b> troposfer (cuaca), stratosfer (ozon), mesosfer (meteor terbakar), termosfer, eksosfer','<b>Batuan:</b> beku (granit), sedimen (batu pasir), metamorf (marmer)','<b>Gempa:</b> tektonik, vulkanik, runtuhan')}<p>⚠️ <b>Saat gempa:</b> lindungi kepala, berlindung di bawah meja, jauhi kaca, lalu keluar dengan tertib. Di pantai, segera ke tempat tinggi.</p>`;

const t={hw:T('Mengenal hewan',hewanTK,mHewanTK),ind:T('Tubuhku dan panca indra',indra,mIndra),tt:T('Mengenal tumbuhan',tumbuhTK,mTumbuhTK),si:T('Siang, malam, dan cuaca',siang,mSiang),bd:T('Mengenal benda',bendaTK,mBendaTK),sh:T('Hidup sehat dan bersih',sehat,mSehat),ci:T('Makhluk hidup dan ciri-cirinya',ciri,mCiri),wu:T('Wujud benda dan perubahannya',wujud,mWujud),en:T('Energi',energi,mEnergi),ga:T('Gaya dan magnet',gaya,mGaya),tu:T('Tumbuhan dan fotosintesis',tumbuh,mTumbuh),ek:T('Ekosistem dan rantai makanan',eko,mEko),ca:T('Cahaya dan bunyi',cahaya,mCahaya),ls:T('Listrik sederhana',listrikSD,mListrikSD),tb:T('Tubuh manusia',tubuhSD,mTubuh),bu:T('Bumi dan tata surya',bumi,mBumi),
 by:T('Provinsi dan budaya Indonesia',budaya,mBudaya),ec:T('Kebutuhan dan kegiatan ekonomi',ekon,mEkon),sj:T('Sejarah dan pahlawan',sejarah,mSejarah),du:T('Indonesia dan dunia',dunia,mDunia),
 li:T('Ekologi dan lingkungan',lingk,mLingk),bs:T('Struktur bumi dan bencana',bumiSMP,mBumiSMP)};
return {id:'ipa',nama:'IPA / IPAS',logo:'IPA',sub:{tk:'Hewan, tumbuhan, tubuh, dan alam',sd:'Alam dan sosial untuk kelas 1–6',smp:'Fisika, biologi, kimia, dan bumi'},G:{
 A:[t.hw,t.ind,t.tt,t.si],B:[t.hw,t.ind,t.tt,t.si,t.bd],
 1:[t.ind,t.hw,t.tt,t.si,t.bd],2:[t.sh,t.hw,t.tt,t.bd,t.si],
 3:[t.ci,t.wu,t.en,t.sh,t.ec],4:[t.tu,t.ga,t.wu,t.en,t.by,t.ec],5:[t.ek,t.ca,t.tb,t.ls,t.sj,t.by],6:[t.bu,t.tb,t.ls,t.ek,t.sj,t.du],
 7:[T('Pengukuran dan metode ilmiah',ukur,mUkur),T('Klasifikasi makhluk hidup',klas,mKlas),T('Zat dan perubahannya',zat,mZat),T('Suhu dan kalor',suhu,mSuhu),T('Gerak dan gaya',gerak,mGerak),t.li],
 8:[T('Sel dan jaringan',sel,mSel),T('Sistem organ manusia',tubuhSMP,mTubuhSMP),T('Usaha, energi, pesawat sederhana',usaha,mUsaha),T('Getaran, gelombang, dan optik',gel,mGel),T('Zat, asam, dan basa',zat,mZat),t.bs],
 9:[T('Tekanan',tekan,mTekan),T('Listrik dan kemagnetan',listrik,mListrik),T('Pewarisan sifat dan sistem saraf',waris,mWaris),T('Bioteknologi dan zat aditif',biotek,mBiotek),t.li,t.bs]}};
};
