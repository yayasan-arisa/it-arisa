/* ===== Bahasa Inggris IT Arisa: materi & bank soal TK, SD, SMP =====
   Baris soal: pertanyaan | jawaban | salah; salah; salah | penjelasan | * = Sedang/Sulit. "___" = bagian yang diisi. */
window.SOAL=H=>{
const {one,mix,h,mc,bank,kocok,campur,small,big,emo,clockSvg,T}=H;
const inst=t=>small(t), cap=s=>s[0].toUpperCase()+s.slice(1);

/* ---------- kosakata: [inggris, indonesia, emoji] ---------- */
const V={
 warna:[['red','merah','#E0483E'],['blue','biru','#2E7DD7'],['yellow','kuning','#F6C52B'],['green','hijau','#2E9E5B'],['black','hitam','#222222'],['white','putih','#FFFFFF'],['orange','jingga (oranye)','#F58220'],['purple','ungu','#8E44AD'],['pink','merah muda','#F48FB1'],['brown','cokelat','#7A5230'],['grey','abu-abu','#9E9E9E']],
 hewan:[['cat','kucing','🐱'],['dog','anjing','🐶'],['fish','ikan','🐟'],['bird','burung','🐦'],['cow','sapi','🐄'],['chicken','ayam','🐔'],['duck','bebek','🦆'],['rabbit','kelinci','🐰'],['horse','kuda','🐴'],['goat','kambing','🐐'],['elephant','gajah','🐘'],['lion','singa','🦁'],['monkey','monyet','🐒'],['snake','ular','🐍'],['tiger','harimau','🐯'],['butterfly','kupu-kupu','🦋'],['frog','katak','🐸'],['ant','semut','🐜']],
 buah:[['apple','apel','🍎'],['banana','pisang','🍌'],['orange','jeruk','🍊'],['grapes','anggur','🍇'],['mango','mangga','🥭'],['pineapple','nanas','🍍'],['watermelon','semangka','🍉'],['strawberry','stroberi','🍓'],['coconut','kelapa','🥥'],['avocado','alpukat','🥑']],
 keluarga:[['father','ayah','👨'],['mother','ibu','👩'],['brother','saudara laki-laki','👦'],['sister','saudara perempuan','👧'],['grandfather','kakek','👴'],['grandmother','nenek','👵'],['baby','bayi','👶'],['uncle','paman',''],['aunt','bibi',''],['cousin','sepupu','']],
 tubuh:[['eye','mata','👁️'],['ear','telinga','👂'],['nose','hidung','👃'],['mouth','mulut','👄'],['hand','tangan','✋'],['foot','kaki (telapak)','🦶'],['leg','kaki (tungkai)','🦵'],['tongue','lidah','👅'],['tooth','gigi','🦷'],['hair','rambut',''],['head','kepala',''],['finger','jari','👆']],
 sekolah:[['book','buku','📕'],['pencil','pensil','✏️'],['pen','pulpen','🖊️'],['ruler','penggaris','📏'],['bag','tas','🎒'],['chair','kursi','🪑'],['scissors','gunting','✂️'],['teacher','guru','👩‍🏫'],['school','sekolah','🏫'],['desk','meja belajar',''],['eraser','penghapus',''],['blackboard','papan tulis','']],
 makanan:[['rice','nasi','🍚'],['bread','roti','🍞'],['egg','telur','🥚'],['milk','susu','🥛'],['water','air putih','💧'],['tea','teh','🍵'],['cake','kue','🍰'],['noodles','mi','🍜'],['honey','madu','🍯'],['cheese','keju','🧀'],['ice cream','es krim','🍦'],['vegetables','sayuran','🥦'],['sugar','gula',''],['salt','garam','']],
 hari:[['Monday','Senin'],['Tuesday','Selasa'],['Wednesday','Rabu'],['Thursday','Kamis'],['Friday','Jumat'],['Saturday','Sabtu'],['Sunday','Minggu']],
 bulan:[['January','Januari'],['February','Februari'],['March','Maret'],['April','April'],['May','Mei'],['June','Juni'],['July','Juli'],['August','Agustus'],['September','September'],['October','Oktober'],['November','November'],['December','Desember']],
 pakaian:[['shirt','kemeja','👔'],['T-shirt','kaus','👕'],['trousers','celana panjang','👖'],['dress','gaun','👗'],['shoes','sepatu','👟'],['hat','topi','👒'],['socks','kaus kaki','🧦'],['jacket','jaket','🧥'],['gloves','sarung tangan','🧤'],['glasses','kacamata','👓'],['headscarf','jilbab','🧕'],['skirt','rok','']],
 rumah:[['bedroom','kamar tidur','🛏️'],['bathroom','kamar mandi','🛁'],['kitchen','dapur','🍳'],['living room','ruang tamu / keluarga','🛋️'],['dining room','ruang makan','🍽️'],['garden','taman / kebun','🌷'],['door','pintu','🚪'],['window','jendela','🪟'],['garage','garasi',''],['roof','atap','']],
 kerja:[['doctor','dokter','👨‍⚕️'],['teacher','guru','👩‍🏫'],['farmer','petani','👨‍🌾'],['police officer','polisi','👮'],['firefighter','pemadam kebakaran','🧑‍🚒'],['pilot','pilot','👨‍✈️'],['chef','juru masak','👨‍🍳'],['nurse','perawat',''],['fisherman','nelayan','🎣'],['driver','sopir',''],['tailor','penjahit','🧵'],['carpenter','tukang kayu','🪚']],
 kegiatan:[['eat','makan','🍽️'],['drink','minum','🥤'],['sleep','tidur','😴'],['read','membaca','📖'],['write','menulis','✍️'],['run','berlari','🏃'],['swim','berenang','🏊'],['cook','memasak','👩‍🍳'],['sing','menyanyi','🎤'],['draw','menggambar','🖍️'],['study','belajar',''],['pray','salat / berdoa','🤲'],['ride a bicycle','naik sepeda','🚴'],['play football','bermain sepak bola','⚽'],['wash','mencuci','🧼']],
 tempat:[['hospital','rumah sakit','🏥'],['mosque','masjid','🕌'],['bank','bank','🏦'],['market','pasar',''],['post office','kantor pos','🏤'],['library','perpustakaan','📚'],['police station','kantor polisi','🚓'],['airport','bandara','✈️'],['train station','stasiun kereta','🚉'],['restaurant','restoran','🍴'],['zoo','kebun binatang','🦒'],['beach','pantai','🏖️'],['bookstore','toko buku',''],['pharmacy','apotek','💊']],
 cuaca:[['sunny','cerah','☀️'],['rainy','hujan','🌧️'],['cloudy','berawan','☁️'],['windy','berangin','🌬️'],['snowy','bersalju','❄️'],['stormy','badai','⛈️'],['foggy','berkabut','🌫️'],['hot','panas','🥵'],['cold','dingin','🥶']],
 sakit:[['headache','sakit kepala','🤕'],['fever','demam','🤒'],['toothache','sakit gigi',''],['stomachache','sakit perut',''],['cough','batuk',''],['flu','flu','🤧'],['sore throat','sakit tenggorokan',''],['medicine','obat','💊'],['healthy','sehat','💪'],['tired','lelah','😩']]};
V.angka=['one','two','three','four','five','six','seven','eight','nine','ten'].map((x,i)=>[x,['satu','dua','tiga','empat','lima','enam','tujuh','delapan','sembilan','sepuluh'][i]]);
const SAT=['','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'],PUL=['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
const kata=n=>n===100?'one hundred':n<20?SAT[n]:PUL[Math.floor(n/10)]+(n%10?'-'+SAT[n%10]:'');
const gbr=(k,x)=>k==='warna'?`<div class="warna" style="background:${x[2]}"></div>`:x[2]?emo(x[2]):'';
// kosakata: gambar -> Inggris, Indonesia -> Inggris, Inggris -> Indonesia, ejaan
function kosa(k,n){const L=V[k].slice(0,n||99),K=kocok(),ex=x=>`<b>${x[0]}</b> = ${x[1]}`;
  const g=l=>{const x=K('g',L.filter(x=>x[2]));return mc(`${inst(k==='warna'?'Warna apa ini dalam bahasa Inggris?':'Apa bahasa Inggrisnya?')}${gbr(k,x)}`,x[0],L.map(y=>y[0]),ex(x),l,{sayAns:x[0]})};
  const a=l=>{const x=K('a',L);return mc(`${inst('Bahasa Inggrisnya…')}${big(h(x[1]))}`,x[0],L.map(y=>y[0]),ex(x),l,{sayAns:x[0]})};
  const b=l=>{const x=K('b',L);return mc(`${inst('Artinya adalah…')}${big(h(x[0]))}`,x[1],L.map(y=>y[1]),ex(x),l,{say:x[0],lang:'en',sayAns:x[0]})};
  const e=l=>{const x=K('e',L.filter(x=>/^[a-z]{4,}$/i.test(x[0]))),w=x[0],S=new Set();for(let t=0;t<40&&S.size<5;t++){const i=1+Math.floor(Math.random()*(w.length-2)),c=[...w];if(t%3===0)[c[i],c[i+1]]=[c[i+1],c[i]];else if(t%3===1)c[i]=one([..."aeiou"]);else c.splice(i,0,c[i]);const z=c.join('');if(z!==w)S.add(z)}
    return mc(`${inst('Ejaan yang benar untuk')}${big(h(x[1]))}`,w,[...S],`Ejaannya <b>${w.toUpperCase().split('').join('-')}</b>.`,l,{sayAns:w})};
  const ada=L.some(x=>x[2]);
  return l=>(l===0?one(ada?[g,g,b]:[a,b]):l===1?one(ada?[g,a,b]:[a,b]):one([a,b,e,e]))(l)}
const kartu=(k,n)=>`<p>Ketuk kata untuk mendengar pengucapannya 🔊</p><div class="kk">${V[k].slice(0,n||99).map(x=>`<button type="button" data-say="${h(x[0])}">${k==='warna'?`<span style="display:inline-block;width:16px;height:16px;border-radius:4px;border:1.5px solid #888;background:${x[2]};vertical-align:-3px"></span>`:x[2]||''} ${h(x[0])}<small>${h(x[1])}</small></button>`).join('')}</div>`;
const KS=(t,k,n)=>T(t,kosa(k,n),kartu(k,n));
const say=t=>`<button type="button" class="mbtn" style="padding:2px 10px;font-size:13px;margin:2px 0" data-say="${h(t)}">🔊</button>`;
const kal=L=>`<table>${L.map(([a,b])=>`<tr><td>${say(a)} <b>${h(a)}</b></td><td>${b}</td></tr>`).join('')}</table>`;
// bank kalimat: jawaban dibacakan utuh dalam bahasa Inggris
function soal(t){const B=bank(t),K=kocok(),m=B.filter(x=>!x[4]),s=B.filter(x=>x[4]);
  return l=>{const [q,a,d,e]=l===0?K('m',m.length>3?m:B):l===2&&s.length&&Math.random()<.6?K('s',s):K('a',B);
    const id=/^\[(.+?)\]\s*/.exec(q),t=id?q.slice(id[0].length):q,utuh=/___/.test(t)?t.replace(/___/,a.replace(/^[–—-]$/,'')).replace(/^A: /,'').replace(/ B: /,' '):null;
    return mc((id?inst(h(id[1])):'')+h(t).replace(/ B: /,'<br>B: '),a,d,e+(utuh&&!/\(|→/.test(t)?`<br><i>${h(utuh)}</i>`:''),l,{sayAns:utuh&&!/\(|→/.test(t)?utuh:undefined})}}
// bacaan: [teks, bank]
const baca=R=>{const L=R.map(([t,b])=>[t,soal(b)]);return l=>{const [t,f]=one(L),q=f(l);q.q=`<span class="baca">${t}</span>${q.q}`;return q}};

/* ---------- angka & jam ---------- */
const angka=(a,b)=>l=>{const n=a+Math.floor(Math.random()*(b-a+1)),P=[];for(let i=0;i<9;i++)P.push(a+Math.floor(Math.random()*(b-a+1)));[n+10,n-10,n+1,n-1].forEach(x=>x>=a&&x<=b&&P.push(x));
  return Math.random()<.5?mc(`${inst('Angka ini dalam bahasa Inggris…')}${big(n)}`,kata(n),P.map(kata),`${n} = <b>${kata(n)}</b>`,l,{sayAns:kata(n)}):mc(`${inst('Angka berapa ini?')}${big(kata(n))}`,String(n),P.map(String),`<b>${kata(n)}</b> = ${n}`,l,{say:kata(n),lang:'en',sayAns:kata(n)})};
const hitung=l=>{const n=1+Math.floor(Math.random()*10),x=one(V.hewan.concat(V.buah));return mc(`${inst('How many? Ada berapa?')}<div class="emo" style="justify-content:center">${`<span>${x[2]}</span>`.repeat(n)}</div>`,kata(n),V.angka.map(y=>y[0]),`Ada ${n}, bahasa Inggrisnya <b>${kata(n)}</b>.`,l,{say:'How many?',lang:'en',sayAns:kata(n)})};
const jamT=(j,m)=>{const n=j%12+1;return m===0?kata(j)+" o’clock":m===30?'half past '+kata(j):m===15?'a quarter past '+kata(j):m===45?'a quarter to '+kata(n):m<30?kata(m)+' past '+kata(j):kata(60-m)+' to '+kata(n)};
const jam=l=>{const M=l===0?[0,30]:l===1?[0,15,30,45]:[5,10,15,20,25,30,35,40,45,50,55],j=1+Math.floor(Math.random()*12),m=one(M),x=jamT(j,m),n=j%12+1,p=(j+10)%12+1;
  return mc(`${inst('What time is it?')}${clockSvg(j,m)}`,x,[jamT(n,m),jamT(p,m),jamT(j,one(M)),jamT(j,m===0?30:60-m),jamT(m>30?p:n,0)],`Pukul ${j}.${String(m).padStart(2,'0')} = <b>It’s ${x}</b>.`,l,{say:'What time is it?',lang:'en',sayAns:"It's "+x})};
const mAngka=`${kartu('angka')}<p>11 eleven, 12 twelve, 13 thirteen, 14 fourteen, 15 fifteen, 16 sixteen, 17 seventeen, 18 eighteen, 19 nineteen, 20 twenty.</p><p>Puluhan: 30 thirty, 40 <b>forty</b>, 50 fifty, 60 sixty, 70 seventy, 80 eighty, 90 ninety, 100 one hundred. Contoh: 25 = twenty-five.</p>`;
const mJam=`<p>Tanya: <b>What time is it?</b> Jawab: <b>It’s …</b></p>${kal([["It's seven o'clock.",'7.00'],["It's a quarter past seven.",'7.15 (lewat seperempat)'],["It's half past seven.",'7.30 (setengah delapan!)'],["It's a quarter to eight.",'7.45 (kurang seperempat)'],["It's ten past seven.",'7.10'],["It's ten to eight.",'7.50']])}<p>Hati-hati: <b>half past seven</b> = 7.30, bukan setengah tujuh.</p>`;

/* ---------- percakapan ---------- */
const sapa=soal(`
[Diucapkan pada pagi hari] ___|Good morning|Good night; Good evening; Goodbye|Good morning = selamat pagi.
[Diucapkan sebelum tidur] ___|Good night|Good morning; Good afternoon; Hello|Good night = selamat malam (sebelum tidur atau berpisah).
[Diucapkan pada siang hari] ___|Good afternoon|Good morning; Good night; See you|Good afternoon = selamat siang.
[Diucapkan saat bertemu pada malam hari] ___|Good evening|Good night; Good morning; Goodbye|Good evening dipakai saat bertemu, good night saat berpisah atau akan tidur.
A: How are you? B: ___|I’m fine, thank you|I’m seven years old; My name is Ali; Goodbye|How are you? = apa kabar?
A: Thank you! B: ___|You’re welcome|I’m sorry; Good morning; Yes, please|You’re welcome = sama-sama.
A: What is your name? B: ___|My name is Siti|I’m fine; I’m from Medan; I am eight|What is your name? = siapa namamu?
A: How old are you? B: ___|I am seven years old|I am fine; I am Budi; I am a student|How old are you? = berapa umurmu?
A: Where are you from? B: ___|I’m from Medan|I’m fine; I’m ten; I’m sleepy|Where are you from? = kamu berasal dari mana?
[Diucapkan ketika berbuat salah] ___|I’m sorry|Thank you; Hello; Good night|I’m sorry = maafkan saya.
[Diucapkan ketika menerima hadiah] ___|Thank you|Sorry; Goodbye; Excuse me|Thank you = terima kasih.
[Diucapkan ketika akan berpisah] ___|Goodbye|Hello; Good morning; Hi|Goodbye = selamat tinggal.
A: Nice to meet you. B: ___|Nice to meet you, too|I’m sorry; No, thanks; Good night|Dipakai saat baru berkenalan.
[Meminta izin lewat atau menyela dengan sopan] ___|Excuse me|Thank you; You’re welcome; Good night|Excuse me = permisi.`);
const mSapa=kal([['Good morning','selamat pagi'],['Good afternoon','selamat siang'],['Good evening','selamat malam (bertemu)'],['Good night','selamat tidur / berpisah malam'],['How are you?','apa kabar?'],["I'm fine, thank you.",'aku baik, terima kasih'],['What is your name?','siapa namamu?'],['My name is Ali.','namaku Ali'],['Thank you','terima kasih'],["You're welcome",'sama-sama'],["I'm sorry",'maaf'],['Excuse me','permisi'],['Goodbye','sampai jumpa']]);
const kelas=soal(`
[“Berdiri!” dalam bahasa Inggris] ___|Stand up|Sit down; Open the door; Be quiet|Stand up = berdiri.
[“Duduk!” dalam bahasa Inggris] ___|Sit down|Stand up; Come in; Listen|Sit down = duduk.
[Guru berkata “Open your book.” Artinya…] Open your book|Buka bukumu|Tutup bukumu; Ambil bukumu; Bawa bukumu|Open = buka, close = tutup.
[Guru berkata “Close the door.” Artinya…] Close the door|Tutup pintunya|Buka pintunya; Ketuk pintunya; Kunci jendelanya|Close = tutup.
[Guru berkata “Listen to me.” Artinya…] Listen to me|Dengarkan saya|Lihat saya; Ikuti saya; Tanyakan saya|Listen = dengarkan.
[Guru berkata “Be quiet, please.” Artinya…] Be quiet, please|Tolong tenang|Tolong berdiri; Tolong cepat; Tolong bicara|Quiet = tenang.
[Guru berkata “Raise your hand.” Artinya…] Raise your hand|Angkat tanganmu|Cuci tanganmu; Turunkan tanganmu; Lihat tanganmu|Raise = angkat.
[Guru berkata “Come here.” Artinya…] Come here|Kemari|Pergi; Duduk; Berhenti|Come here = kemarilah.
[Meminta izin ke toilet] ___|May I go to the toilet?|What is your name?; How are you?; Where are you from?|May I …? dipakai untuk meminta izin.
[Meminjam pensil dengan sopan] ___|May I borrow your pencil?|Give me money!; I have a pencil; This is a pencil|Borrow = meminjam.
[Meminta guru mengulang] ___|Can you repeat that, please?|Good night, Teacher; I am a teacher; Sit down, please|Repeat = mengulang.
[“Jangan berlari!” dalam bahasa Inggris] ___|Don’t run!|Run fast!; Let’s run!; I can run|Don’t + kata kerja = jangan …`);
const mKelas=kal([['Stand up, please.','Tolong berdiri.'],['Sit down, please.','Silakan duduk.'],['Open your book.','Buka bukumu.'],['Close the door.','Tutup pintunya.'],['Listen to me.','Dengarkan saya.'],['Raise your hand.','Angkat tanganmu.'],['May I go to the toilet?','Bolehkah saya ke toilet?'],['May I borrow your pencil?','Bolehkah saya pinjam pensilmu?'],["Don't run!",'Jangan berlari!']]);

/* ---------- tata bahasa ---------- */
const AN=['apple','egg','umbrella','orange','elephant','ant','ice cream','eraser','onion','owl'],AA=['book','cat','pencil','banana','car','dog','table','house','teacher','fish','bag','chair'];
const JM=[['cat','cats'],['book','books'],['box','boxes'],['bus','buses'],['baby','babies'],['child','children'],['man','men'],['woman','women'],['foot','feet'],['tooth','teeth'],['mouse','mice'],['knife','knives'],['leaf','leaves'],['sheep','sheep'],['glass','glasses'],['city','cities'],['dish','dishes'],['toy','toys']];
const SALAHJ={child:['childs','childrens','childes'],man:['mans','mens','manes'],woman:['womans','womens','womanes'],foot:['foots','feets','footes'],tooth:['tooths','teeths','toothes'],mouse:['mouses','mices','mousees'],sheep:['sheeps','sheepes','sheepies']};
const benda=l=>{const r=Math.random();if(l===0||r<.35){const v=Math.random()<.5,x=one(v?AN:AA);return mc(`${inst('Lengkapi: a / an')}This is ___ ${x}.`,v?'an':'a',['a','an','are','some'],`${v?'“An” dipakai sebelum bunyi vokal (a, i, u, e, o)':'“A” dipakai sebelum bunyi konsonan'}: ${v?'an':'a'} ${x}.`,l,{sayAns:`This is ${v?'an':'a'} ${x}`})}
  const x=one(l===1?JM.slice(0,14):JM),w=x[0],S=SALAHJ[w]||[w+'s',w+'es',w.slice(0,-1)+'ies',w.replace(/fe?$/,'ves'),w+'ies'];return mc(`${inst('Bentuk jamak (lebih dari satu) dari')}${big(w)}`,x[1],S,`one ${w}, two <b>${x[1]}</b>`,l,{sayAns:'one '+w+', two '+x[1]})};
const mBenda=`<p><b>a / an</b> artinya “sebuah / seekor / seorang”.</p><ul><li><b>a</b> + bunyi konsonan: a book, a cat</li><li><b>an</b> + bunyi vokal: an apple, an egg</li></ul><p><b>Jamak (plural)</b></p><table><tr><th>Aturan</th><th>Contoh</th></tr><tr><td>umumnya + s</td><td>book → books</td></tr><tr><td>akhiran s, x, ch, sh + es</td><td>box → boxes</td></tr><tr><td>konsonan + y → ies</td><td>baby → babies</td></tr><tr><td>f / fe → ves</td><td>knife → knives</td></tr><tr><td>tidak beraturan</td><td>child → children, man → men, foot → feet, sheep → sheep</td></tr></table>`;
const tobe=soal(`
I ___ a student.|am|is; are; be|I + am.
She ___ my sister.|is|am; are; be|He / she / it + is.
They ___ my friends.|are|is; am; be|You / we / they + are.
We ___ in the classroom.|are|is; am; be|We + are.
My cat ___ cute.|is|are; am; be|My cat = it, jadi is.
The books ___ on the table.|are|is; am; be|Books (jamak) + are.
Ali and Budi ___ in the library.|are|is; am; be|Dua orang = they, jadi are.
___ you hungry?|Are|Is; Am; Do|Pertanyaan: Are you …?
[Ibu saya] ___ mother is a teacher.|My|I; Me; Mine|My = milik saya, dipakai sebelum benda.
[Buku milik Ani (perempuan)] This is Ani. That is ___ book.|her|his; she; he|Her = miliknya (perempuan), his = miliknya (laki-laki).
[Tas milik Doni (laki-laki)] This is Doni. That is ___ bag.|his|her; he; she|His = miliknya (laki-laki).
[Mengganti “Mr. Ahmad”] Mr. Ahmad is a doctor. ___ works in a hospital.|He|She; They; It|He untuk laki-laki, she untuk perempuan.
[Ganti “the students”] The students are happy. ___ win the game.|They|It; He; She|They untuk orang banyak.
Look at the dog! ___ tail is short.|Its|It’s; He; They|Its = miliknya (hewan/benda). It’s = it is.|*
This book is mine. That book is ___.|yours|your; you; you’re|Yours = milikmu (tanpa benda di belakangnya).|*
Give the ball to ___.|me|I; my; mine|Objek: me, you, him, her, it, us, them.|*
We love our teacher. We respect ___.|her|she; hers; he|Objek untuk perempuan: her.|*`);
const mTobe=`<table><tr><th>Subjek</th><th>To be</th><th>Milik</th><th>Objek</th></tr><tr><td>I</td><td>am</td><td>my</td><td>me</td></tr><tr><td>You</td><td>are</td><td>your</td><td>you</td></tr><tr><td>He</td><td>is</td><td>his</td><td>him</td></tr><tr><td>She</td><td>is</td><td>her</td><td>her</td></tr><tr><td>It</td><td>is</td><td>its</td><td>it</td></tr><tr><td>We</td><td>are</td><td>our</td><td>us</td></tr><tr><td>They</td><td>are</td><td>their</td><td>them</td></tr></table>${kal([['I am a student.','Saya seorang murid.'],['She is my sister.','Dia saudara perempuanku.'],['They are happy.','Mereka bahagia.']])}`;
const prep=soal(`
[🐱 di atas 📦] The cat is ___ the box.|on|in; under; behind|On = di atas (menempel).
[🐱 di dalam 📦] The cat is ___ the box.|in|on; under; behind|In = di dalam.
[🐱 di bawah 🪑] The cat is ___ the chair.|under|on; in; above|Under = di bawah.
[🐱 di belakang 🚪] The cat is ___ the door.|behind|in front of; on; in|Behind = di belakang.
[🐱 di samping 🐶] The cat is ___ the dog.|beside|under; in; on|Beside = next to = di samping.
[🌳 di depan 🏠] The tree is ___ the house.|in front of|behind; in; under|In front of = di depan.
[🏦 di antara 🏥 dan 🕌] The bank is ___ the hospital and the mosque.|between|under; on; in|Between … and … = di antara.
I go to school ___ Monday.|on|in; at; under|On + hari.
I wake up ___ five o’clock.|at|on; in; to|At + jam.
My birthday is ___ August.|in|on; at; to|In + bulan atau tahun.
We pray ___ the mosque.|in|on; under; between|In the mosque = di dalam masjid.
The lamp is ___ the table. It hangs from the ceiling.|above|under; in; behind|Above = di atas, tidak menempel.|*
We have lunch ___ noon.|at|on; in; under|At noon = pada tengah hari.|*
Indonesia became independent ___ 17 August 1945.|on|in; at; by|On + tanggal lengkap.|*`);
const mPrep=`<table><tr><th>Tempat</th><th>Arti</th></tr><tr><td>in</td><td>di dalam</td></tr><tr><td>on</td><td>di atas (menempel)</td></tr><tr><td>under</td><td>di bawah</td></tr><tr><td>behind</td><td>di belakang</td></tr><tr><td>in front of</td><td>di depan</td></tr><tr><td>beside / next to</td><td>di samping</td></tr><tr><td>between</td><td>di antara</td></tr></table><p><b>Waktu:</b> <b>at</b> + jam (at 7), <b>on</b> + hari/tanggal (on Monday), <b>in</b> + bulan/tahun (in August).</p>`;
const present=soal(`
She ___ to school every day.|goes|go; going; gone|He/she/it: kata kerja + s/es. Go menjadi goes.
I ___ breakfast every morning.|have|has; having; haves|I/you/we/they + have. He/she/it + has.
My father ___ in an office.|works|work; working; are working|My father = he, jadi works.
They ___ football on Sunday.|play|plays; playing; is play|They + kata kerja dasar.
He ___ his teeth twice a day.|brushes|brush; brushs; brushing|Akhiran sh + es: brushes.
Budi ___ TV every evening.|watches|watch; watchs; watching|Akhiran ch + es: watches.
The baby ___ a lot.|cries|cry; crys; crying|Konsonan + y menjadi ies: cries.
I ___ like snakes.|don’t|doesn’t; am not; isn’t|I/you/we/they + don’t.
She ___ drink coffee.|doesn’t|don’t; isn’t; aren’t|He/she/it + doesn’t + kata kerja dasar.
___ you like mangoes?|Do|Does; Are; Is|Do you …? / Does he …?
___ your brother play chess?|Does|Do; Is; Are|Your brother = he, jadi Does.
The sun ___ in the east.|rises|rise; rising; are rising|Fakta umum memakai simple present.
He doesn’t ___ fish.|eat|eats; eating; ate|Setelah doesn’t, kata kerja kembali ke bentuk dasar.|*
We ___ late for school. (never)|are never|never are; never be; is never|Never diletakkan setelah to be.|*
How often ___ she go to the library?|does|do; is; has|Subjek she + does.|*`);
const mPresent=`<p>Dipakai untuk <b>kebiasaan</b> dan <b>fakta</b>. Kata kunci: every day, always, usually, often, sometimes, never.</p><table><tr><th></th><th>I / you / we / they</th><th>he / she / it</th></tr><tr><td>(+)</td><td>I play</td><td>She play<b>s</b></td></tr><tr><td>(−)</td><td>I don’t play</td><td>She doesn’t play</td></tr><tr><td>(?)</td><td>Do you play?</td><td>Does she play?</td></tr></table><p>Akhiran s, sh, ch, x, o ditambah <b>es</b>: go → goes, watch → watches. Konsonan + y → <b>ies</b>: study → studies.</p>`;
const cont=soal(`
Look! The baby ___.|is sleeping|sleeps; are sleeping; sleep|Look! menandakan sedang terjadi: is/am/are + kata kerja-ing.
I ___ a book now.|am reading|reads; is reading; reading|I + am + reading.
They ___ football now.|are playing|is playing; plays; am playing|They + are + playing.
My mother ___ in the kitchen now.|is cooking|cook; are cooking; cooks|My mother = she + is cooking.
We ___ English at the moment.|are studying|is studying; studies; am studying|At the moment = saat ini.
Listen! Someone ___.|is singing|sings; are singing; sing|Someone + is.
[Bentuk -ing dari “run”] run → ___|running|runing; runs; runned|Konsonan akhir digandakan: running.
[Bentuk -ing dari “write”] write → ___|writing|writeing; writting; writes|Huruf e dihilangkan: writing.
[Bentuk -ing dari “swim”] swim → ___|swimming|swiming; swims; swimmed|Konsonan akhir digandakan: swimming.
What ___ you doing?|are|is; do; am|What are you doing? = kamu sedang apa?
She is not ___ TV now.|watching|watch; watches; watched|is not + kata kerja-ing.|*
[Mana yang benar?] ___|He is washing the car now|He washing the car now; He is wash the car now; He are washing the car now|Pola: subjek + is/am/are + kata kerja-ing.|*`);
const mCont=`<p>Dipakai untuk kegiatan yang <b>sedang berlangsung</b>. Kata kunci: now, right now, at the moment, Look!, Listen!</p><p>Pola: <b>am / is / are + kata kerja-ing</b></p>${kal([['I am reading a book.','Saya sedang membaca buku.'],['She is cooking now.','Dia sedang memasak sekarang.'],['They are playing football.','Mereka sedang bermain bola.']])}<p>Perhatikan ejaan: write → writing, run → running, swim → swimming.</p>`;
const PST=[['go','went','pergi'],['eat','ate','makan'],['drink','drank','minum'],['see','saw','melihat'],['buy','bought','membeli'],['write','wrote','menulis'],['take','took','mengambil'],['come','came','datang'],['give','gave','memberi'],['make','made','membuat'],['sleep','slept','tidur'],['swim','swam','berenang'],['run','ran','berlari'],['speak','spoke','berbicara'],['teach','taught','mengajar'],['bring','brought','membawa'],['play','played','bermain'],['study','studied','belajar'],['visit','visited','mengunjungi'],['stop','stopped','berhenti'],['cook','cooked','memasak'],['find','found','menemukan'],['think','thought','berpikir'],['wear','wore','memakai']];
const beraturan=w=>[w+'ed',w.replace(/e$/,'')+'ed',w+'s',w.replace(/e$/,'')+'ing',w+'en'];
const v2=(()=>{const K=kocok();return l=>{const x=K('p',PST);return mc(`${inst('Bentuk lampau (past / V2) dari')}${big(x[0])}`,x[1],beraturan(x[0]).concat(one(PST)[1]),`${x[0]} → <b>${x[1]}</b> (${x[2]})`,l,{sayAns:x[0]+', '+x[1]})}})();
const past=campur(v2,soal(`
I ___ to Lake Toba last week.|went|go; goes; going|Last week = lampau, go menjadi went.
We ___ a movie last night.|watched|watch; watches; watching|Kata kerja beraturan + ed.
She ___ at home yesterday.|was|is; were; are|I/he/she/it + was. You/we/they + were.
They ___ very happy yesterday.|were|was; are; is|They + were.
I ___ go to school yesterday because I was sick.|didn’t|don’t; doesn’t; wasn’t|Kalimat negatif lampau: didn’t + kata kerja dasar.
___ you sleep well last night?|Did|Do; Does; Were|Pertanyaan lampau: Did you …?
My father ___ a new bag for me yesterday.|bought|buys; buyed; buying|Buy menjadi bought.
He didn’t ___ breakfast this morning.|eat|ate; eats; eating|Setelah didn’t memakai kata kerja dasar.|*
Soekarno ___ the first president of Indonesia.|was|is; were; be|Peristiwa lampau, subjek tunggal: was.
What did you ___ last holiday?|do|did; does; doing|Setelah did memakai kata kerja dasar.|*
I ___ my friend two days ago.|met|meet; meets; meeting|Ago menandakan lampau. Meet menjadi met.
While I was sleeping, the phone ___.|rang|rings; ring; is ringing|Kejadian yang menyela memakai simple past.|*
She ___ dinner when I arrived.|was cooking|is cooking; cooks; were cooking|Past continuous: was/were + kata kerja-ing.|*`));
const mPast=`<p>Dipakai untuk kejadian yang <b>sudah lewat</b>. Kata kunci: yesterday, last week, two days ago.</p><table><tr><td>(+)</td><td>I <b>went</b> to school.</td></tr><tr><td>(−)</td><td>I <b>didn’t go</b> to school.</td></tr><tr><td>(?)</td><td><b>Did</b> you <b>go</b> to school?</td></tr><tr><td>to be</td><td>I/he/she/it <b>was</b>, you/we/they <b>were</b></td></tr></table><table><tr><th>V1</th><th>V2</th><th>Arti</th></tr>${PST.map(x=>`<tr><td>${x[0]}</td><td><b>${x[1]}</b></td><td>${x[2]}</td></tr>`).join('')}</table>`;
const CMP=[['tall','taller','tallest','tinggi'],['small','smaller','smallest','kecil'],['fast','faster','fastest','cepat'],['big','bigger','biggest','besar'],['hot','hotter','hottest','panas'],['happy','happier','happiest','bahagia'],['easy','easier','easiest','mudah'],['heavy','heavier','heaviest','berat'],['beautiful','more beautiful','most beautiful','indah'],['expensive','more expensive','most expensive','mahal'],['difficult','more difficult','most difficult','sulit'],['good','better','best','baik'],['bad','worse','worst','buruk'],['cheap','cheaper','cheapest','murah'],['interesting','more interesting','most interesting','menarik']];
const banding=campur(l=>{const x=one(CMP),s=Math.random()<.5,w=x[0],b=s?x[2]:x[1];const P=[x[1],x[2],'more '+w,'most '+w,w+(s?'est':'er'),w].filter(y=>y!==b&&!(w==='good'&&/^(goodder)$/.test(y)));
  return mc(`${inst(s?'Bentuk “paling” (superlative) dari':'Bentuk “lebih” (comparative) dari')}${big(w)}`,(s?'the ':'')+b,P.map(y=>(s?'the ':'')+y),`${w} (${x[3]}) → ${x[1]} → the ${x[2]}`,l,{sayAns:`${w}, ${x[1]}, the ${x[2]}`})},soal(`
An elephant is ___ than a cat.|bigger|big; biggest; the biggest|Membandingkan dua hal: comparative + than.
Mount Everest is the ___ mountain in the world.|highest|higher; high; more high|Paling di antara semua: the + superlative.
A car is ___ than a bicycle.|faster|fast; fastest; the fastest|Fast menjadi faster.
This book is ___ than that one.|more interesting|interestinger; most interesting; interesting|Kata sifat panjang memakai more.
My handwriting is as ___ as yours.|good|better; best; well|As … as memakai bentuk dasar.|*
Gold is ___ than silver.|more expensive|expensiver; most expensive; expensive|Expensive memakai more.
Ani is the ___ student in our class. She is 165 cm.|tallest|taller; tall; most tall|Paling tinggi di kelas.
Health is ___ important than wealth.|more|most; much; many|More important than = lebih penting daripada.|*`));
const mBanding=`<p><b>Sama:</b> as tall as. <b>Lebih:</b> taller than. <b>Paling:</b> the tallest.</p><table><tr><th>Dasar</th><th>Lebih</th><th>Paling</th></tr>${CMP.map(x=>`<tr><td>${x[0]} (${x[3]})</td><td>${x[1]}</td><td>the ${x[2]}</td></tr>`).join('')}</table>`;
const LW=[['big','small'],['tall','short'],['hot','cold'],['old','young'],['fast','slow'],['happy','sad'],['clean','dirty'],['heavy','light'],['rich','poor'],['easy','difficult'],['early','late'],['strong','weak'],['open','closed'],['empty','full'],['cheap','expensive'],['brave','afraid'],['dry','wet'],['beautiful','ugly']];
const lawan=l=>{const p=one(LW),r=Math.random()<.5,x=p[r?1:0],y=p[r?0:1];return mc(`${inst('Lawan kata (opposite) dari')}${big(x)}`,y,LW.flat().filter(z=>z!==x),`${x} ↔ <b>${y}</b>`,l,{say:x,lang:'en',sayAns:x+', '+y})};
const mLawan=`<table>${LW.map(p=>`<tr><td>${p[0]}</td><td>↔</td><td>${p[1]}</td></tr>`).join('')}</table>`;
const tanya=soal(`
___ is your name?|What|Who; Where; When|What = apa. What is your name? = siapa namamu?
___ do you live? I live in Medan.|Where|When; Who; Why|Where = di mana.
___ is that man? He is my uncle.|Who|What; Where; When|Who = siapa.
___ is your birthday? It is in May.|When|Where; Who; Which|When = kapan.
___ are you crying? Because I lost my book.|Why|Where; When; Who|Why = mengapa, dijawab dengan because.
___ do you go to school? By bicycle.|How|What; Who; Why|How = bagaimana / dengan apa.
How ___ books do you have? I have three books.|many|much; old; long|How many untuk benda yang bisa dihitung.
How ___ is this bag? It is fifty thousand rupiah.|much|many; old; far|How much untuk harga atau benda yang tidak bisa dihitung.
How ___ are you? I am ten.|old|many; much; tall|How old = berapa umur.
___ bag is this? It is Siti’s.|Whose|Who; What; Where|Whose = milik siapa.|*
How ___ do you brush your teeth? Twice a day.|often|many; far; much|How often = seberapa sering.|*
___ one do you like, tea or milk?|Which|Who; Where; Why|Which = yang mana.|*`);
const mTanya=kal([['What is this?','Apa ini?'],['Who is she?','Siapa dia?'],['Where do you live?','Di mana kamu tinggal?'],['When is your birthday?','Kapan ulang tahunmu?'],['Why are you sad?','Mengapa kamu sedih?'],['How do you go to school?','Dengan apa kamu ke sekolah?'],['How many books?','Berapa banyak buku?'],['How much is it?','Berapa harganya?']]);
const modal=soal(`
Fish ___ swim.|can|can’t; must; may not|Can = dapat, bisa.
A baby ___ drive a car.|can’t|can; must; should|Can’t = tidak bisa.
You ___ wear a helmet when you ride a motorcycle.|must|can’t; may not; mustn’t|Must = harus.
You ___ cheat in the exam.|mustn’t|must; should; can|Mustn’t = dilarang.
You look sick. You ___ see a doctor.|should|shouldn’t; can’t; mustn’t|Should = sebaiknya (saran).
You ___ eat too much candy. It is bad for your teeth.|shouldn’t|should; must; have to|Shouldn’t = sebaiknya jangan.
___ I borrow your pen?|May|Must; Should; Am|May I …? = meminta izin dengan sopan.
She can ___ English well.|speak|speaks; speaking; spoke|Setelah can memakai kata kerja dasar.
We ___ study hard to pass the exam.|have to|has to; having to; had|We + have to. He/she + has to.|*
He ___ to finish his homework tonight.|has|have; having; must|He + has to.|*
[Arti tanda “No Parking”] You ___ park here.|mustn’t|must; should; can|No Parking = dilarang parkir.
When I was five, I ___ ride a bicycle.|could|can; may; must|Could = bentuk lampau dari can.|*`);
const mModal=`<table><tr><th>Kata</th><th>Arti</th><th>Contoh</th></tr><tr><td>can / can’t</td><td>bisa / tidak bisa</td><td>I can swim.</td></tr><tr><td>must / mustn’t</td><td>harus / dilarang</td><td>You must wear a helmet.</td></tr><tr><td>should / shouldn’t</td><td>sebaiknya / sebaiknya jangan</td><td>You should see a doctor.</td></tr><tr><td>may</td><td>boleh</td><td>May I come in?</td></tr><tr><td>have to / has to</td><td>harus</td><td>He has to study.</td></tr></table><p>Setelah modal selalu <b>kata kerja dasar</b> (tanpa s, -ing, atau to).</p>`;
const future=soal(`
I ___ visit my grandmother tomorrow.|will|was; did; am|Will + kata kerja dasar untuk masa depan.
She is ___ to buy a new book.|going|go; goes; went|Be going to = akan (rencana).
They ___ going to have a picnic next Sunday.|are|is; will; am|They + are going to.
It ___ rain tomorrow.|will|did; was; has|Tomorrow menandakan masa depan.
We will ___ a test next week.|have|has; had; having|Setelah will memakai kata kerja dasar.
[Bentuk singkat dari “will not”] ___|won’t|willn’t; don’t; wouldn’t|Will not = won’t.
What ___ you do tomorrow?|will|did; were; have|Pertanyaan: What will you do?
Look at the dark clouds! It ___ rain.|is going to|was going to; went to; has|Ada tanda yang jelas: be going to.|*
If it rains, we ___ at home.|will stay|stayed; stays; staying|Conditional tipe 1: If + present, … will + V1.|*
If you ___ hard, you will pass the exam.|study|studied; will study; studying|Setelah if memakai simple present.|*
If she doesn’t hurry, she ___ late.|will be|was; is being; were|Conditional tipe 1.|*`);
const mFuture=`<p>Untuk kejadian yang <b>akan datang</b>: tomorrow, next week, next year.</p><ul><li><b>will + V1</b>: I will help you.</li><li><b>am/is/are going to + V1</b>: We are going to visit Berastagi. (rencana)</li><li>Negatif: will not = <b>won’t</b></li><li><b>Conditional:</b> If it rains, we will stay at home.</li></ul>`;
const perfect=soal(`
I ___ finished my homework.|have|has; am; did|I/you/we/they + have + V3.
She has ___ to Jakarta twice.|been|be; was; being|Be menjadi been (V3).
They have ___ here since 2020.|lived|live; living; lives|Have/has + V3.
He ___ just left.|has|have; is; was|He + has.
Have you ever ___ rendang?|eaten|eat; ate; eating|Eat–ate–eaten.
I have known him ___ ten years.|for|since; ago; from|For + lama waktu, since + titik awal.
We have studied here ___ 2022.|since|for; ago; in|Since + awal waktu.
She has not ___ the letter yet.|written|wrote; write; writing|Write–wrote–written.|*
I have ___ my key. I can’t find it.|lost|lose; losing; loses|Lose–lost–lost.
[V3 dari “go”] go → ___|gone|went; goed; going|Go–went–gone.
[V3 dari “see”] see → ___|seen|saw; sawn; seeing|See–saw–seen.
[V3 dari “take”] take → ___|taken|took; taked; taking|Take–took–taken.|*`);
const mPerfect=`<p>Pola: <b>have / has + V3</b>. Dipakai untuk kejadian yang sudah selesai dan hasilnya masih terasa, atau pengalaman.</p><p>Kata kunci: just, already, yet, ever, never, since, for.</p><table><tr><th>V1</th><th>V2</th><th>V3</th></tr><tr><td>go</td><td>went</td><td>gone</td></tr><tr><td>eat</td><td>ate</td><td>eaten</td></tr><tr><td>see</td><td>saw</td><td>seen</td></tr><tr><td>write</td><td>wrote</td><td>written</td></tr><tr><td>take</td><td>took</td><td>taken</td></tr><tr><td>be</td><td>was/were</td><td>been</td></tr></table>`;
const passive=soal(`
The letter ___ by Ani yesterday.|was written|wrote; is writing; written|Pasif lampau: was/were + V3.
Rice ___ in many countries in Asia.|is grown|grows; grew; is growing|Pasif sekarang: is/am/are + V3.
Borobudur Temple ___ in the ninth century.|was built|built; builds; is building|Build–built–built.
English ___ all over the world.|is spoken|speaks; spoke; is speaking|Speak–spoke–spoken.
The cakes ___ by my mother every week.|are made|is made; make; made|Cakes jamak: are made.
[Ubah ke pasif: “Budi kicks the ball.”] The ball ___ by Budi.|is kicked|kicks; was kicked; is kicking|Kicks (sekarang) menjadi is kicked.
[Ubah ke pasif: “She cleaned the room.”] The room ___ by her.|was cleaned|is cleaned; cleaned; were cleaned|Cleaned (lampau) menjadi was cleaned.|*
The windows ___ yesterday.|were broken|was broken; broke; are broken|Windows jamak, lampau: were broken.|*
This book was written ___ a famous author.|by|with; from; of|By = oleh.
The tree must ___ down.|be cut|cut; is cut; been cut|Modal + be + V3.|*
The thief ___ by the police last night.|was caught|caught; is caught; catches|Catch–caught–caught.`);
const mPassive=`<p>Kalimat pasif dipakai bila yang penting adalah <b>benda yang dikenai</b>. Pola: <b>to be + V3</b> (+ by …).</p><table><tr><th>Aktif</th><th>Pasif</th></tr><tr><td>She makes a cake.</td><td>A cake <b>is made</b> by her.</td></tr><tr><td>She made a cake.</td><td>A cake <b>was made</b> by her.</td></tr><tr><td>She will make a cake.</td><td>A cake <b>will be made</b> by her.</td></tr></table>`;
const sambung=soal(`
I was tired, ___ I went to bed early.|so|but; because; or|So = jadi, karena itu.
She didn’t go to school ___ she was sick.|because|so; but; or|Because = karena.
He is rich, ___ he is not happy.|but|so; because; or|But = tetapi.
Do you want tea ___ milk?|or|but; so; because|Or = atau.
I like apples ___ oranges.|and|but; so; because|And = dan.
___ it was raining, we played outside.|Although|Because; So; But|Although = meskipun.|*
Wash your hands ___ you eat.|before|but; so; or|Before = sebelum.
Brush your teeth ___ eating.|after|before you; so; but|After = setelah.
We stayed at home ___ the heavy rain.|because of|because; although; so|Because of + kata benda.|*
___ I was walking home, I saw an accident.|While|So; But; Or|While = ketika sedang.|*
He studies hard ___ he can pass the exam.|so that|but; or; because of|So that = supaya.|*
The girl ___ is wearing a blue hijab is my sister.|who|which; where; when|Who untuk orang, which untuk benda.|*
The book ___ I bought yesterday is interesting.|which|who; where; whom|Which untuk benda.|*`);
const mSambung=`<table><tr><td>and</td><td>dan</td></tr><tr><td>but</td><td>tetapi</td></tr><tr><td>or</td><td>atau</td></tr><tr><td>so</td><td>jadi</td></tr><tr><td>because</td><td>karena (+ kalimat)</td></tr><tr><td>because of</td><td>karena (+ kata benda)</td></tr><tr><td>although</td><td>meskipun</td></tr><tr><td>before / after</td><td>sebelum / sesudah</td></tr><tr><td>who / which</td><td>yang (orang / benda)</td></tr></table>`;
const ungkap=soal(`
A: Would you like some tea? B: ___|Yes, please|You’re welcome; I’m sorry to hear that; Good luck|Menerima tawaran: Yes, please. Menolak: No, thank you.
A: Would you come to my party? B: ___|I’d love to|Never mind; Congratulations; Good night|Menerima undangan: I’d love to.
A: I won the English contest! B: ___|Congratulations!|I’m sorry; Get well soon; Excuse me|Memberi selamat: Congratulations!
A: I have a test tomorrow. B: ___|Good luck!|Congratulations!; You’re welcome; Get well soon|Good luck = semoga berhasil.
A: I’m sick today. B: ___|Get well soon|Good job!; Congratulations!; You’re welcome|Get well soon = semoga cepat sembuh.
A: My cat died yesterday. B: ___|I’m sorry to hear that|That’s great!; Well done!; Good luck|Ungkapan simpati.
A: I’m sorry I’m late. B: ___|That’s all right|Congratulations; Yes, please; Here you are|Menjawab permintaan maaf: That’s all right / Never mind.
A: Do you agree with me? B: ___|Yes, I think so|Yes, I am fine; Here you are; See you|I think so = saya rasa begitu.
A: Can you help me, please? B: ___|Sure, what can I do?|No, I’m not hungry; I’m fine; Goodbye|Sure = tentu.
A: You did a great job! B: ___|Thank you|I’m sorry; Never; No, please|Menjawab pujian: Thank you.
A: Let’s go to the library. B: ___|That’s a good idea|Get well soon; I’m twelve; You’re welcome|Let’s … = ayo … (mengajak).
A: How do I get to the post office? B: ___|Go straight, then turn left|It is five o’clock; I am fine; It is a letter|Turn left = belok kiri, turn right = belok kanan, go straight = lurus.`);
const mUngkap=kal([["I'd love to.",'Dengan senang hati (menerima undangan)'],["I'm sorry, I can't.",'Maaf, saya tidak bisa (menolak)'],['Congratulations!','Selamat!'],['Good luck!','Semoga berhasil!'],['Get well soon.','Semoga cepat sembuh.'],["I'm sorry to hear that.",'Saya turut sedih.'],["That's a good idea.",'Ide bagus.'],['Go straight, then turn left.','Lurus, lalu belok kiri.']]);

/* ---------- bacaan ---------- */
const BC1=[['My name is Rina. I am ten years old. I live in Medan with my parents and my little brother. His name is Dafa. I have a white cat. Its name is Snowy. Every afternoon, I play with Snowy in the garden.',`
How old is Rina?|Ten|Seven; Eight; Twelve|“I am ten years old.”
Who is Dafa?|Rina’s brother|Rina’s cat; Rina’s father; Rina’s teacher|“My little brother. His name is Dafa.”
What color is Snowy?|White|Black; Brown; Grey|“I have a white cat.”
Where does Rina play with Snowy?|In the garden|In the kitchen; At school; In the bedroom|“… in the garden.”
When does Rina play with Snowy?|Every afternoon|Every morning; Every night; On Sunday only|“Every afternoon …”`],
 ['Mr. Hasan is a farmer. He gets up at half past four and prays. Then he goes to the rice field by bicycle. He works there until noon. In the afternoon, he feeds his two cows and ten chickens. He goes to bed at nine o’clock.',`
What is Mr. Hasan’s job?|A farmer|A driver; A teacher; A fisherman|“Mr. Hasan is a farmer.”
What time does he get up?|At 4.30|At 4.00; At 5.30; At 9.00|Half past four = 4.30.
How does he go to the rice field?|By bicycle|On foot; By car; By motorcycle|“… by bicycle.”
How many cows does he have?|Two|Ten; Twelve; One|“… his two cows and ten chickens.”
When does he feed his animals?|In the afternoon|In the morning; At night; At noon|“In the afternoon, he feeds …”`],
 ['Last Sunday, my family went to the beach. We left home at six in the morning. My father drove the car. At the beach, my sister and I made a big sandcastle. My mother brought fried rice for lunch. We were tired but very happy.',`
Where did the family go?|To the beach|To the zoo; To the mountain; To the market|“… went to the beach.”
Who drove the car?|Father|Mother; Sister; Uncle|“My father drove the car.”
What did they make?|A sandcastle|A cake; A kite; A boat|“… made a big sandcastle.”
What did they have for lunch?|Fried rice|Noodles; Bread; Soup|“My mother brought fried rice for lunch.”
How did they feel?|Tired but happy|Sad and angry; Bored; Afraid|“We were tired but very happy.”`]];
const BC2=[['Lake Toba is the largest lake in Indonesia. It is in North Sumatra. The lake was formed by a huge volcanic eruption about 74,000 years ago. In the middle of the lake there is an island called Samosir. Many tourists visit Lake Toba to enjoy its beautiful scenery and to learn about Batak culture.',`
[The text is about…] What is the text about?|Lake Toba|Batak food; A volcano in Java; Tourists|Seluruh teks menggambarkan Danau Toba.
How was the lake formed?|By a volcanic eruption|By a flood; By people; By an earthquake|“… formed by a huge volcanic eruption.”
What is Samosir?|An island|A lake; A volcano; A city in Java|“… an island called Samosir.”
[Jenis teks ini adalah…] The text is a ___ text.|descriptive|narrative; procedure; recount|Teks deskriptif menggambarkan suatu tempat, orang, atau benda.
[Sinonim kata “huge”] The word “huge” means ___.|very big|very small; very old; very hot|Huge = sangat besar.|*`],
 ['Once upon a time, a mouse deer wanted to cross a river, but there were many crocodiles in it. He had an idea. “The king wants to know how many crocodiles there are,” he said. “Please make a line.” The crocodiles believed him. He jumped on their backs and counted, “One, two, three…” until he reached the other side. Then he laughed, and the crocodiles were very angry.',`
Why did the mouse deer want to make a line of crocodiles?|To cross the river|To feed them; To play with them; To meet the king|Ia ingin menyeberang sungai.
[Jenis teks ini adalah…] The text is a ___ text.|narrative|procedure; report; descriptive|Teks naratif menceritakan kisah rekaan: orientation, complication, resolution.
How did the crocodiles feel at the end?|Angry|Happy; Hungry; Proud|“… the crocodiles were very angry.”
What did the mouse deer tell the crocodiles?|The king wanted to know their number|The river was dry; The king was sick; There was a lot of food|“The king wants to know how many crocodiles there are.”
[Sifat kancil dalam cerita] The mouse deer was ___.|clever but dishonest|honest and kind; lazy and slow; strong and brave|Kancil cerdik, tetapi ia menipu buaya.|*`],
 ['How to Make Iced Lemon Tea. You need: a tea bag, hot water, sugar, a slice of lemon, and ice cubes. First, put the tea bag into a glass of hot water. Next, add two spoons of sugar and stir it well. Then, squeeze the lemon into the tea. Finally, add some ice cubes. Your iced lemon tea is ready.',`
[Jenis teks ini adalah…] The text is a ___ text.|procedure|narrative; recount; report|Teks prosedur berisi cara membuat sesuatu.
What is the first step?|Put the tea bag into hot water|Add sugar; Squeeze the lemon; Add ice cubes|“First, put the tea bag …”
How much sugar do we need?|Two spoons|One spoon; Three spoons; Two glasses|“… two spoons of sugar.”
What do we do after adding sugar?|Stir it well|Drink it; Boil it; Throw it away|“… and stir it well.”
[Fungsi teks] The purpose of the text is to ___.|tell how to make something|tell a funny story; describe a place; report the news|Teks prosedur memberi petunjuk langkah demi langkah.|*`],
 ['NOTICE. The school library will be closed from Monday to Wednesday because we are repainting the walls. Please return your books before Friday. Students can use the reading corner next to the teachers’ room. Thank you.',`
Why will the library be closed?|The walls are being repainted|It is a holiday; The books are lost; There is a test|“… because we are repainting the walls.”
How many days will the library be closed?|Three days|Two days; Five days; One week|Senin, Selasa, Rabu = tiga hari.
Where can students read during that time?|In the reading corner|In the teachers’ room; In the canteen; In the mosque|“… the reading corner next to the teachers’ room.”
Who is the notice for?|Students|Doctors; Parents only; Painters|Pemberitahuan ini untuk para murid.
[Lawan kata “closed”] The opposite of “closed” is ___.|open|full; clean; empty|Closed ↔ open.`]];
const mBaca=R=>`<p>Tips: baca pertanyaannya dulu, lalu cari jawabannya di dalam teks.</p>`+R.map(([t],i)=>`<p><b>Text ${i+1}</b> ${say(t)}</p><div class="ayt">${t}</div>`).join('');
const jenisTeks=`<p><b>Jenis teks:</b> descriptive (menggambarkan), recount (pengalaman), narrative (cerita), procedure (cara membuat), report (laporan umum).</p>`;

const tSp=T('Greetings (sapaan)',sapa,mSapa),tKl=T('Classroom English',kelas,mKelas),tTb=T('To be dan kata ganti',tobe,mTobe),tPr=T('Prepositions (kata depan)',prep,mPrep),tPs=T('Simple present',present,mPresent),tCo=T('Present continuous',cont,mCont),
 tPa=T('Simple past',past,mPast),tBd=T('Comparison (perbandingan)',banding,mBanding),tLw=T('Opposites (lawan kata)',lawan,mLawan),tTy=T('Question words (kata tanya)',tanya,mTanya),tMo=T('Modals: can, must, should',modal,mModal),tJam=T('Telling time (jam)',jam,mJam),tBn=T('A / an dan jamak',benda,mBenda),
 tHari=T('Days and months (hari dan bulan)',campur(kosa('hari'),kosa('bulan'),l=>{const L=one([V.hari,V.bulan]),i=Math.floor(Math.random()*(L.length-1));return mc(`${inst(L===V.hari?'Hari setelah…':'Bulan setelah…')}${big(L[i][0])}`,L[i+1][0],L.filter((_,k)=>k!==i).map(x=>x[0]),`${L[i][0]} → <b>${L[i+1][0]}</b>`,l,{say:L[i][0],lang:'en',sayAns:L[i+1][0]})}),kartu('hari')+kartu('bulan'));
return {id:'ing',nama:'Bahasa Inggris',logo:'ABC',sub:{tk:'Kosakata bergambar dan suara',sd:'Kosakata, percakapan, grammar dasar',smp:'Grammar, percakapan, membaca'},G:{
 A:[KS('Colors (warna)','warna',6),KS('Animals (hewan)','hewan',10),T('Numbers 1–10',campur(hitung,angka(1,10)),kartu('angka')),KS('Fruits (buah)','buah',6)],
 B:[KS('Colors (warna)','warna'),KS('Animals (hewan)','hewan'),T('Numbers 1–10',campur(hitung,angka(1,10)),kartu('angka')),KS('Fruits (buah)','buah'),KS('My body (tubuhku)','tubuh',9),KS('My family (keluargaku)','keluarga',7)],
 1:[KS('Colors (warna)','warna'),T('Numbers 1–20',campur(hitung,angka(1,20)),mAngka),KS('Animals (hewan)','hewan'),KS('My family (keluargaku)','keluarga'),KS('My body (tubuhku)','tubuh'),tSp],
 2:[tSp,KS('School things (benda di sekolah)','sekolah'),KS('Food and drink','makanan'),KS('Fruits (buah)','buah'),T('Numbers 1–50',angka(1,50),mAngka),tKl],
 3:[tHari,KS('Clothes (pakaian)','pakaian'),KS('My house (rumahku)','rumah'),KS('Jobs (pekerjaan)','kerja'),tBn,tKl],
 4:[tJam,tTb,KS('Activities (kegiatan)','kegiatan'),KS('Places (tempat umum)','tempat'),tPr,T('Numbers 1–100',angka(1,100),mAngka)],
 5:[tPs,tCo,KS('Weather (cuaca)','cuaca'),tLw,tTy,T('Reading (membaca)',baca(BC1.slice(0,2)),mBaca(BC1.slice(0,2)))],
 6:[tPa,tBd,KS('Health (kesehatan)','sakit'),tMo,tTy,T('Reading (membaca)',baca(BC1),mBaca(BC1))],
 7:[tTb,tPs,tCo,tBn,tPr,T('Reading (membaca)',baca(BC1.concat(BC2.slice(0,1))),mBaca(BC1.concat(BC2.slice(0,1)))+jenisTeks)],
 8:[tPa,tBd,tMo,T('Expressions (ungkapan)',ungkap,mUngkap),T('Future (akan datang)',future,mFuture),T('Reading (membaca)',baca(BC2),jenisTeks+mBaca(BC2))],
 9:[T('Present perfect',perfect,mPerfect),T('Passive voice (kalimat pasif)',passive,mPassive),T('Connectors (kata hubung)',sambung,mSambung),T('Future dan conditional',future,mFuture),tPa,T('Reading (membaca)',baca(BC2),jenisTeks+mBaca(BC2))]}};
};
