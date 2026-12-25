(function(){
var ORIG=["Maha Merajai","Maha Perkasa","Maha Kuat","Maha Besar","Maha Agung","Maha Pengasih","Maha Penyayang","Maha Pengampun","Maha Penerima Tobat","Maha Penyantun","Maha Pemberi Rezeki","Maha Pemberi Karunia","Maha Pemurah","Maha Pembuka","Maha Melapangkan","Maha Mengetahui","Maha Mendengar","Maha Melihat","Maha Memelihara","Maha Mengawasi","Maha Pencipta","Maha Mengadakan","Maha Membentuk Rupa","Maha Menghidupkan","Maha Bercahaya","Maha Meliputi","Maha Pemelihara","Maha Bijaksana","Maha Hidup","Maha Kuasa"];
var ORIG2=["Maha Suci","Maha Pemberi Keselamatan","Maha Pemberi Keamanan","Maha Meninggikan","Maha Mengabulkan","Maha Luas","Maha Mengasihi","Maha Mulia","Maha Menyaksikan","Maha Benar","Maha Kokoh","Maha Melindungi","Maha Terpuji","Maha Menghitung","Maha Berdiri Sendiri","Maha Esa","Tempat Bergantung","Maha Dermawan","Maha Pemaaf","Maha Kaya","Maha Memberi Manfaat","Maha Pemberi Petunjuk","Maha Pencipta Tanpa Contoh","Maha Kekal","Maha Adil","Maha Lembut","Maha Menghargai","Maha Sabar","Maha Tinggi","Maha Mengetahui Rahasia"];ORIG=ORIG.concat(ORIG2);
var EMO=["👑🏰","🏯⚡","🌳🌬️","⛰️🧒","🌌🌙⭐","🌧️☀️🌳","🤱💗","📄🧽","🤲🚪","⏳🕊️","🍎🥕🐦","🎁🎀","🤲🍞","🚪✨","🌾🏡","📖💡","👂🔊","👁️🐜","🛡️🏠","🔭⭐","🌍🌊🌳","🌱🌳","🦋🌸🐟","🌧️🌱🐣","🏮☀️","🌍⭕","🎒🤲","☀️🌙","❤️♾️","🌊⛰️🌟"];
var EMO2=["✨🌙","🕊️🏠","🏠🔒","🪜⭐","🤲☁️","🌄🌾","💞🌼","💎🌟","☁️👀","✅🛤️","🌉🚂","☂️🧒","🌷😊","🌟🌧️","🏛️🌍","☝️🌙","🧒🔗","🎁🌳","🤝💛","💰🌧️","🍊☀️","🧭🕌","🌈🌺","🍂🌙","⚖️🍎","☁️🌸","⭐📒","🐌🌻","🏔️☁️","🗝️👁️"];EMO=EMO.concat(EMO2);
var ALL=[
["الْمَلِكُ","Al-Malik","Allah Maha Merajai","Gambar mahkota emas di atas singgasana besar, dikelilingi istana dan bendera."],["الْعَزِيزُ","Al-'Aziz","Allah Maha Perkasa","Gambar benteng yang tinggi dan kokoh, tidak roboh walau diterpa badai dan petir."],["الْقَوِيُّ","Al-Qawiyy","Allah Maha Kuat","Gambar pohon raksasa dengan akar besar yang tetap tegak saat angin kencang."],
["الْكَبِيرُ","Al-Kabir","Allah Maha Besar","Gambar anak kecil berdiri di bawah gunung dan langit yang sangat besar dan luas."],["الْعَظِيمُ","Al-'Azhim","Allah Maha Agung","Gambar langit penuh bintang, bulan, dan matahari yang indah dan megah."],["الرَّحْمَنُ","Ar-Rahman","Allah Maha Pengasih kepada semua makhluk","Gambar hujan dan matahari menyinari kebun, hewan, dan manusia, semuanya mendapat kasih sayang."],
["الرَّحِيمُ","Ar-Rahim","Allah Maha Penyayang","Gambar ibu memeluk anaknya dengan hati besar berwarna merah di atas mereka."],["الْغَفُورُ","Al-Ghafur","Allah Maha Mengampuni dosa","Gambar kertas penuh coretan lalu dihapus dengan penghapus hingga bersih kembali."],["التَّوَّابُ","At-Tawwab","Allah Maha Menerima tobat","Gambar anak bersujud dan berdoa, di depannya ada pintu besar yang terbuka lebar."],
["الْحَلِيمُ","Al-Halim","Allah Maha Penyantun dan tidak tergesa-gesa menghukum","Gambar jam pasir dengan pasir yang mengalir pelan, tanda Allah memberi waktu untuk memperbaiki diri."],["الرَّزَّاقُ","Ar-Razzaq","Allah Maha Pemberi Rezeki","Gambar meja penuh makanan, buah, dan sayur, serta burung yang pulang membawa makanan."],["الْوَهَّابُ","Al-Wahhab","Allah Maha Pemberi Hadiah dan Karunia","Gambar kotak hadiah besar berpita yang terbuka dan penuh kejutan."],
["الْكَرِيمُ","Al-Karim","Allah Maha Mulia dan Pemurah","Gambar dua tangan yang memberi roti dan buah kepada banyak orang."],["الْفَتَّاحُ","Al-Fattah","Allah Maha Pembuka Jalan Kebaikan","Gambar pintu besar terbuka dengan cahaya terang dan jalan lurus di baliknya."],["الْبَاسِطُ","Al-Basith","Allah Maha Melapangkan Rezeki","Gambar lumbung padi yang penuh dan rumah luas dengan halaman yang lapang."],
["الْعَلِيمُ","Al-'Alim","Allah Maha Mengetahui Segala Sesuatu","Gambar buku besar terbuka dengan lampu ide yang menyala di atasnya."],["السَّمِيعُ","As-Sami'","Allah Maha Mendengar Segala Suara","Gambar telinga besar dengan tanda suara datang dari segala arah, bahkan bisikan."],["الْبَصِيرُ","Al-Bashir","Allah Maha Melihat Segala Sesuatu","Gambar mata besar yang melihat semut kecil di malam yang gelap."],
["الْحَفِيظُ","Al-Hafizh","Allah Maha Menjaga Segala Sesuatu","Gambar perisai besar yang melindungi rumah dan bumi dari bahaya."],["الرَّقِيبُ","Ar-Raqib","Allah Maha Mengawasi Kita","Gambar menara pengawas dengan teropong, dan anak yang berbuat baik mendapat bintang."],["الْخَالِقُ","Al-Khaliq","Allah Maha Menciptakan Segala Sesuatu","Gambar bumi dengan gunung, laut, pohon, dan hewan-hewan ciptaan Allah."],
["الْبَارِئُ","Al-Bari'","Allah Maha Mengadakan Makhluk","Gambar biji kecil yang tumbuh menjadi tunas, lalu pohon besar yang berbuah."],["الْمُصَوِّرُ","Al-Mushawwir","Allah Maha Memberi Bentuk kepada Makhluk","Gambar aneka bentuk makhluk: kupu-kupu warna-warni, bunga, dan ikan yang indah."],["الْمُحْيِي","Al-Muhyi","Allah Maha Menghidupkan","Gambar tanah kering yang menjadi hijau setelah hujan, dan telur yang menetas jadi anak ayam."],
["النُّورُ","An-Nur","Allah Maha Pemberi Cahaya","Gambar lentera atau matahari yang menerangi malam yang gelap."],["الْمُحِيطُ","Al-Muhith","Allah Maha Meliputi Segala Sesuatu","Gambar bumi kecil di tengah lingkaran yang sangat besar yang mengelilinginya."],["الْوَكِيلُ","Al-Wakil","Allah Sebaik-baik Tempat Berserah Diri","Gambar anak membawa tas dan buku sambil menengadahkan tangan berdoa setelah berusaha."],
["الْحَكِيمُ","Al-Hakim","Allah Maha Bijaksana","Gambar matahari dan bulan bergantian rapi, siang dan malam yang teratur."],["الْحَيُّ","Al-Hayy","Allah Maha Hidup dan Tidak Pernah Mati","Gambar jantung yang berdetak, di sebelahnya tanda tak terhingga yang tak pernah berhenti."],["الْقَادِرُ","Al-Qadir","Allah Maha Kuasa atas Segala Sesuatu","Gambar laut, gunung, dan bintang-bintang dalam satu gambar besar, tanda Allah mampu menciptakan apa saja."],
["الْقُدُّوسُ","Al-Quddus","Allah Maha Suci dan bersih dari segala kekurangan","Gambar bulan dan bintang putih bersinar di langit yang jernih."],
["السَّلَامُ","As-Salam","Allah Maha Memberi Keselamatan dan Kedamaian","Gambar burung merpati putih terbang di atas rumah yang tenang."],
["الْمُؤْمِنُ","Al-Mu'min","Allah Maha Memberi Rasa Aman","Gambar rumah yang kokoh dengan pintu terkunci dan anak tidur nyenyak di dalamnya."],
["الرَّافِعُ","Ar-Rafi'","Allah Maha Meninggikan derajat orang yang beriman dan berilmu","Gambar tangga menuju bintang di langit."],
["الْمُجِيبُ","Al-Mujib","Allah Maha Mengabulkan doa","Gambar tangan menengadah berdoa dan awan yang menurunkan hujan sebagai jawabannya."],
["الْوَاسِعُ","Al-Wasi'","Allah Maha Luas ilmu dan karunia-Nya","Gambar padang rumput dan langit yang sangat luas sampai ke cakrawala."],
["الْوَدُودُ","Al-Wadud","Allah Maha Mengasihi hamba-Nya","Gambar hati besar dikelilingi bunga dan dua sahabat berpegangan tangan."],
["الْمَجِيدُ","Al-Majid","Allah Maha Mulia","Gambar permata besar yang berkilau di tempat yang tinggi."],
["الشَّهِيدُ","Asy-Syahid","Allah Maha Menyaksikan segala perbuatan kita","Gambar mata di balik awan yang menyaksikan anak menanam pohon di kebun."],
["الْحَقُّ","Al-Haqq","Allah Maha Benar dan janji-Nya pasti benar","Gambar tanda centang besar berwarna hijau di samping jalan yang lurus."],
["الْمَتِينُ","Al-Matin","Allah Maha Kokoh dan tidak ada yang bisa mengalahkan-Nya","Gambar jembatan besi yang kuat dilewati kereta api."],
["الْوَلِيُّ","Al-Wali","Allah Maha Melindungi orang-orang yang beriman","Gambar payung besar yang melindungi anak-anak dari hujan."],
["الْحَمِيدُ","Al-Hamid","Allah Maha Terpuji, kita ucapkan Alhamdulillah","Gambar anak tersenyum bersyukur di tengah taman bunga."],
["الْمُحْصِي","Al-Muhshi","Allah Maha Menghitung segala sesuatu","Gambar butiran pasir, bintang, dan tetes hujan yang sangat banyak."],
["الْقَيُّومُ","Al-Qayyum","Allah Maha Berdiri Sendiri dan mengurus semua makhluk","Gambar tiang besar yang menopang langit, dengan bumi dan bintang di sekelilingnya."],
["الْوَاحِدُ","Al-Wahid","Allah Maha Esa, hanya satu","Gambar satu jari telunjuk menunjuk ke atas dan satu bulan di langit."],
["الصَّمَدُ","Ash-Shamad","Allah tempat kita bergantung dan meminta","Gambar anak kecil berpegangan pada tali kuat yang tergantung dari langit."],
["الْبَرُّ","Al-Barr","Allah Maha Dermawan dan banyak berbuat baik","Gambar tangan membagikan makanan dan hadiah di bawah pohon rindang."],
["الْعَفُوُّ","Al-'Afuww","Allah Maha Pemaaf","Gambar dua teman bersalaman dan berpelukan setelah bertengkar."],
["الْغَنِيُّ","Al-Ghani","Allah Maha Kaya dan tidak butuh apa pun","Gambar peti harta yang penuh, dan hujan yang turun tanpa habis."],
["النَّافِعُ","An-Nafi'","Allah Maha Memberi Manfaat","Gambar pohon berbuah yang dipetik anak-anak dan matahari yang memberi cahaya."],
["الْهَادِي","Al-Hadi","Allah Maha Memberi Petunjuk jalan yang benar","Gambar kompas atau lampu jalan yang menunjukkan jalan lurus ke masjid."],
["الْبَدِيعُ","Al-Badi'","Allah Maha Menciptakan sesuatu yang baru dan indah tanpa contoh","Gambar sesuatu yang unik dan baru, misalnya pelangi atau bunga ajaib."],
["الْبَاقِي","Al-Baqi","Allah Maha Kekal dan tidak pernah hilang","Gambar bunga layu dan daun gugur, sementara bulan dan bintang tetap bersinar di atasnya."],
["الْعَدْلُ","Al-'Adl","Allah Maha Adil kepada semua makhluk","Gambar timbangan yang seimbang dengan dua sisi sama berat."],
["اللَّطِيفُ","Al-Lathif","Allah Maha Lembut dan penuh perhatian","Gambar awan halus dan angin sepoi-sepoi yang menggoyang bunga."],
["الشَّكُورُ","Asy-Syakur","Allah Maha Menghargai dan membalas kebaikan kecil","Gambar bintang besar untuk anak yang membantu temannya, ditempel di buku."],
["الصَّبُورُ","Ash-Shabur","Allah Maha Sabar","Gambar siput berjalan pelan di antara bunga matahari."],
["الْعَلِيُّ","Al-'Ali","Allah Maha Tinggi, tidak ada yang lebih tinggi dari-Nya","Gambar puncak gunung menembus awan, dan di atasnya langit yang lebih tinggi lagi."],
["الْخَبِيرُ","Al-Khabir","Allah Maha Mengetahui rahasia yang tersembunyi","Gambar kotak tertutup yang digembok, dan mata di atasnya yang tahu isinya."]
].map(function(a,i){return {id:i,ar:a[0],lat:a[1],mean:a[2],clue:a[3],orig:ORIG[i],emo:EMO[i]}});
var TAU=Math.PI*2;
var rem=ALL.slice(),hist=[],rot=0,spinning=false,soundOn=true,actx=null;
var $=function(i){return document.getElementById(i)};
var cv=$('wheel'),ctx=cv.getContext('2d');
function col(id){return 'hsl('+((id*47)%360)+',85%,74%)'}
function size(){var d=Math.min(window.devicePixelRatio||1,2),w=cv.clientWidth;cv.width=cv.height=Math.round(w*d);draw()}
function draw(){
  var S=cv.width,R=S/2-S*.025,n=rem.length,c=ctx;
  c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,S,S);c.translate(S/2,S/2);
  c.beginPath();c.arc(0,0,R+S*.02,0,TAU);c.fillStyle='#ffc93c';c.fill();
  c.lineWidth=S*.006;c.strokeStyle='#fff';c.stroke();
  if(!n){c.beginPath();c.arc(0,0,R,0,TAU);c.fillStyle='#fff7d6';c.fill();
    c.fillStyle='#5a3ea8';c.textAlign='center';c.textBaseline='middle';
    c.font='800 '+S*.07+'px "Baloo 2",sans-serif';c.fillText('🎉 SELESAI!',0,-S*.03);
    c.font='600 '+S*.04+'px "Baloo 2",sans-serif';c.fillText('Tekan RESET untuk main lagi',0,S*.05);return}
  var s=TAU/n;
  for(var i=0;i<n;i++){
    var a0=-Math.PI/2+rot+i*s;
    c.beginPath();c.moveTo(0,0);c.arc(0,0,R,a0,a0+s);c.closePath();
    c.fillStyle=col(rem[i].id);c.fill();c.lineWidth=S*.003;c.strokeStyle='#fff';c.stroke();
    c.save();c.rotate(a0+s/2);c.translate(R*.68,0);
    var fs=Math.min(R*.12,(TAU*R*.68/n)*.7);
    c.font='700 '+fs+'px Amiri,"Noto Naskh Arabic","Traditional Arabic",serif';
    var w=c.measureText(rem[i].ar).width,mx=R*.5;
    if(w>mx){fs*=mx/w;c.font='700 '+fs+'px Amiri,"Noto Naskh Arabic","Traditional Arabic",serif'}
    c.fillStyle='#1b2a49';c.textAlign='center';c.textBaseline='middle';
    c.direction='rtl';c.fillText(rem[i].ar,0,0);c.restore();
  }
}
/* Suara */
function ac(){if(!actx){try{actx=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}if(actx&&actx.state==='suspended')actx.resume();return actx}
function tone(f,t,d,type,v){var a=ac();if(!a||!soundOn)return;var o=a.createOscillator(),g=a.createGain();o.type=type||'sine';o.frequency.value=f;
  g.gain.setValueAtTime(v||.15,a.currentTime+t);g.gain.exponentialRampToValueAtTime(.001,a.currentTime+t+d);
  o.connect(g);g.connect(a.destination);o.start(a.currentTime+t);o.stop(a.currentTime+t+d+.02)}
function tick(){tone(900+Math.random()*150,0,.05,'triangle',.12)}
function win(){[523,659,784,1047,784,1047,1319].forEach(function(f,i){tone(f,i*.12,.25,'triangle',.2)})}
function click(){tone(440,0,.08,'square',.08)}
/* Efek */
var fx=$('fx'),fc=fx.getContext('2d'),ps=[],run=false;
function fsize(){fx.width=innerWidth;fx.height=innerHeight}
function burst(){
  var cols=['#ff6a1a','#4aa8ff','#34c58f','#ffc93c','#b388ff','#ef5b7b'];
  for(var i=0;i<150;i++)ps.push({x:Math.random()*fx.width,y:-20-Math.random()*fx.height*.5,vx:(Math.random()-.5)*3,vy:2+Math.random()*4,r:Math.random()*6,vr:(Math.random()-.5)*.3,s:6+Math.random()*8,c:cols[i%6],star:i%5===0});
  if(!run){run=true;requestAnimationFrame(loop)}
}
function loop(){
  fc.clearRect(0,0,fx.width,fx.height);
  ps=ps.filter(function(p){return p.y<fx.height+30});
  ps.forEach(function(p){p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;fc.save();fc.translate(p.x,p.y);fc.rotate(p.r);
    if(p.star){fc.font=(p.s*2)+'px serif';fc.textAlign='center';fc.fillText('⭐',0,0)}else{fc.fillStyle=p.c;fc.fillRect(-p.s/2,-p.s/4,p.s,p.s/2)}fc.restore()});
  if(ps.length)requestAnimationFrame(loop);else{run=false;fc.clearRect(0,0,fx.width,fx.height)}
}
/* UI */
function esc(s){return s.replace(/[&<>]/g,function(m){return {'&':'&amp;','<':'&lt;','>':'&gt;'}[m]})}
function ui(){
  $('tot').textContent=ALL.length;$('sel').textContent=hist.length;$('left').textContent=rem.length;
  $('spin').disabled=spinning||!rem.length;
  $('banner').style.display=rem.length?'none':'block';
  var h=$('hist');
  if(!hist.length){h.innerHTML='<div class="empty">Belum ada nama yang terpilih. Ayo putar rodanya! 🎡</div>';return}
  h.innerHTML=hist.slice().reverse().map(function(x,k){
    var no=hist.length-k;
    return '<div class="card" style="--h:hsl('+((x.id*47)%360)+',70%,55%)"><span class="no">'+no+'</span><span class="ck">✓</span><div class="a">'+x.ar+'</div><div class="l">'+esc(x.lat)+'</div><div class="m"><b>'+esc(x.orig)+'</b><br>'+esc(x.mean)+'</div></div>'}).join('');
}
function spin(){
  if(spinning||!rem.length)return;
  ac();click();spinning=true;ui();
  var n=rem.length,idx=pickIdx(),s=TAU/n,j=(Math.random()-.5)*.7;
  var want=((-(idx+.5+j)*s)%TAU+TAU)%TAU,cur=((rot%TAU)+TAU)%TAU;
  var d=((want-cur)%TAU+TAU)%TAU+TAU*(6+Math.floor(Math.random()*3));
  var start=rot,dur=5500,t0=null,last=-1;
  function step(t){
    if(t0===null)t0=t;
    var p=Math.min((t-t0)/dur,1),e=1-Math.pow(1-p,3.2);
    rot=start+d*e;
    var k=Math.floor((((-rot)%TAU+TAU)%TAU)/s);if(k!==last){if(last!==-1)tick();last=k}
    draw();
    if(p<1)requestAnimationFrame(step);else finish(idx)
  }
  requestAnimationFrame(step);
}
function finish(idx){
  var pick=rem.splice(idx,1)[0];hist.push(pick);
  rot=((rot%TAU)+TAU)%TAU;spinning=false;draw();ui();
  $('rAr').textContent=pick.ar;$('rLat').textContent=pick.lat;$('rOrig').textContent=pick.orig;$('rMean').textContent='Arti sederhana: '+pick.mean;$('rClue').textContent=pick.clue.replace(/^Gambar /,'Misalnya ');$('rIll').textContent=pick.emo;
  $('rDone').style.display=rem.length?'none':'block';
  $('resOv').classList.add('on');win();burst();
}
function closeRes(){$('resOv').classList.remove('on')}
$('spin').onclick=spin;
$('rGo').onclick=function(){click();closeRes()};
$('rClose').onclick=function(){click();closeRes()};
$('snd').onclick=function(){soundOn=!soundOn;this.textContent=soundOn?'🔊 Suara: Hidup':'🔇 Suara: Mati';if(soundOn){ac();click()}};
$('rst').onclick=function(){if(spinning)return;click();$('cfOv').classList.add('on')};
$('cfNo').onclick=function(){$('cfOv').classList.remove('on')};
$('cfYes').onclick=function(){rem=ALL.slice();hist=[];rot=0;$('cfOv').classList.remove('on');closeRes();draw();ui()};
var W={};
try{var sv=JSON.parse(localStorage.getItem('ah_w')||'{}');for(var k in sv)if(sv[k]>0)W[k]=+sv[k]}catch(e){}
function wt(id){return W[id]||1}
function sumW(ex){var t=0;rem.forEach(function(x){if(x.id!==ex)t+=wt(x.id)});return t}
function pickIdx(){var r=Math.random()*sumW(-1);for(var i=0;i<rem.length;i++){r-=wt(rem[i].id);if(r<0)return i}return rem.length-1}
function saveW(){try{localStorage.setItem('ah_w',JSON.stringify(W))}catch(e){}}
function renderSet(){
  var q=$('setQ').value.trim().toLowerCase(),t=sumW(-1),h='';
  ALL.forEach(function(x){
    if(q&&(x.lat+' '+x.orig+' '+x.mean).toLowerCase().indexOf(q)<0)return;
    var left=rem.some(function(r){return r.id===x.id});
    h+='<div class="srow'+(left?'':' gone')+'"><span class="sn">'+(x.id+1)+'</span><span class="sa">'+x.ar+'</span><span class="sl">'+esc(x.lat)+'</span>'+(left?'<input type="number" min="0.1" max="95" step="0.1" data-id="'+x.id+'" value="'+(wt(x.id)/t*100).toFixed(1)+'"><b>%</b>':'<em>✓ sudah keluar</em>')+'</div>';
  });
  $('setList').innerHTML=h||'<div class="empty">Nama tidak ditemukan.</div>';
}
$('setList').addEventListener('change',function(e){
  var el=e.target;if(el.tagName!=='INPUT')return;
  var id=+el.getAttribute('data-id'),v=parseFloat(el.value);
  if(isFinite(v)&&rem.length>1){v=Math.min(95,Math.max(.1,v));var o=sumW(id);if(o>0){W[id]=v/(100-v)*o;saveW()}}
  renderSet();
});
$('setQ').oninput=renderSet;
$('setBtn').onclick=function(){if(spinning)return;click();$('setQ').value='';renderSet();$('setOv').classList.add('on')};
$('setClose').onclick=function(){click();$('setOv').classList.remove('on')};
$('setEq').onclick=function(){click();W={};saveW();renderSet()};
addEventListener('resize',function(){size();fsize()});
fsize();size();ui();
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(draw);
})();
