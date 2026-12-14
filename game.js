// Eco Genius: logika permainan, game log, dan halaman guru.
const IMG='';
const $=s=>document.querySelector(s);
const app=$('#app');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

// ---------- state ----------
const S={i:0,ans:{},code:'',name:'',chr:'rudi',home:'',t0:0,start:0,snd:true,cur:''};
const score=()=>QK.filter(k=>S.ans[k]&&S.ans[k].ok).length;
const DUTA=8;
const CH={rudi:{n:'Rudi',g:'Laki-laki'},rani:{n:'Rani',g:'Perempuan'}};

// ---------- suara ----------
// Semua suara dibuat langsung oleh game (WebAudio), tanpa file audio, jadi tetap jalan saat offline.
let AC=null,OUT=null,SIL=null;
const IOS=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
// Suara hening sangat pendek: di iPhone, memutarnya membuat suara game tetap keluar walau tombol senyap aktif
const SILENT=(()=>{const n=800,b=new ArrayBuffer(44+n*2),v=new DataView(b),w=(o,t)=>{for(let i=0;i<t.length;i++)v.setUint8(o+i,t.charCodeAt(i))};
 w(0,'RIFF');v.setUint32(4,36+n*2,true);w(8,'WAVE');w(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,8000,true);v.setUint32(28,16000,true);v.setUint16(32,2,true);v.setUint16(34,16,true);w(36,'data');v.setUint32(40,n*2,true);
 let t='';const u=new Uint8Array(b);for(let i=0;i<u.length;i++)t+=String.fromCharCode(u[i]);return 'data:audio/wav;base64,'+btoa(t)})();
function initAudio(){
 if(AC)return true;
 try{AC=new (window.AudioContext||window.webkitAudioContext)();OUT=AC.createGain();OUT.gain.value=1;
  try{const k=AC.createDynamicsCompressor();k.threshold.value=-16;k.ratio.value=5;OUT.connect(k);k.connect(AC.destination)}catch(e){OUT.connect(AC.destination)}
  return true}catch(e){AC=null;return false}
}
function unlockAudio(){
 if(!S.snd)return;
 try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}
 if(!initAudio())return;
 if(AC.state!=='running'&&!document.hidden)AC.resume().catch(()=>{});
 if(IOS&&!SIL){try{const a=new Audio(SILENT);a.loop=true;a.setAttribute('playsinline','');a.volume=.01;a.play().then(()=>{SIL=a}).catch(()=>{})}catch(e){}}
 if(!AC._ok){try{const b=AC.createBuffer(1,1,22050),s=AC.createBufferSource();s.buffer=b;s.connect(AC.destination);s.start(0);AC._ok=true}catch(e){}}
 if(!MUS)music(true); // musik latar mulai di sentuhan pertama
}
['touchstart','touchend','pointerdown','click','keydown'].forEach(ev=>document.addEventListener(ev,unlockAudio,{passive:true,capture:true}));
function tone(fs,len=.11,vol=.16){if(!S.snd)return;try{unlockAudio();if(!AC)return;fs.forEach((f,i)=>{const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime+i*len;o.type='square';o.frequency.value=f;g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+len);o.connect(g).connect(OUT);o.start(t);o.stop(t+len+.01)})}catch(e){}}
const click=()=>tone([880],.05,.07);
// ---------- musik latar (chiptune buatan sendiri, tanpa file audio) ----------
const MEL=[72,0,76,79,77,76,74,0, 72,74,76,72,74,0,67,0, 72,0,76,79,81,79,77,76, 74,76,74,71,72,0,0,0,
 69,0,72,76,74,72,71,0, 69,71,72,69,71,0,64,0, 65,0,69,72,74,72,71,69, 67,71,74,71,72,0,0,0];
const BASS=[48,55,48,55, 53,60,55,62, 48,55,53,60, 55,62,48,55, 45,52,45,52, 52,59,52,59, 53,60,53,60, 55,62,48,48];
let MUS=null;
const hz=m=>440*Math.pow(2,(m-69)/12);
function note(m,t,len,type,vol){const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.value=hz(m);
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.01);g.gain.exponentialRampToValueAtTime(.0008,t+len);o.connect(g).connect(OUT);o.start(t);o.stop(t+len+.02)}
function music(on){
 if(!on||!S.snd){if(MUS){clearInterval(MUS.id);MUS=null}return}
 if(MUS||!initAudio())return;
 const step=.22;MUS={i:0,t:AC.currentTime+.1};
 MUS.id=setInterval(()=>{if(!MUS||AC.state!=='running')return;
  if(MUS.t<AC.currentTime)MUS.t=AC.currentTime+.05; // lanjut rapi setelah HP dikunci/ganti aplikasi
  while(MUS.t<AC.currentTime+.3){const i=MUS.i%MEL.length;
   if(MEL[i])note(MEL[i],MUS.t,step*.9,'square',.07);
   if(i%2===0)note(BASS[(i/2)%BASS.length],MUS.t,step*1.8,'triangle',.16);
   MUS.t+=step;MUS.i++}},60);
 if(AC.state!=='running')AC.resume().catch(()=>{});
}

// ---------- render ----------
function drawPx(){for(const c of app.querySelectorAll('canvas.px')){c.width=22;c.height=22;const x=c.getContext('2d');x.textAlign='center';x.textBaseline='middle';x.font='17px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';x.fillText(c.dataset.e,11,12)}}
// ---------- timer ----------
const T=Object.assign({MATERI:15,SOAL:10,UMPAN_BALIK:6,BACA:5},(window.ECO_CONFIG||{}).WAKTU||{});
let TM=null;
function stopTimer(){if(TM){clearInterval(TM);TM=null}}
function timer(sec,label,onEnd){
 stopTimer();const all=app.querySelectorAll('.timer'),box=all[all.length-1];if(!box)return;
 const end=Date.now()+sec*1000;
 const tick=()=>{const left=Math.max(0,end-Date.now());const s=Math.ceil(left/1000);
  box.querySelector('i').style.width=(left/(sec*1000)*100)+'%';box.querySelector('span').textContent=`${label} ${s} detik`;
  box.classList.toggle('low',s<=3);
  if(left<=0){stopTimer();onEnd()}};
 tick();TM=setInterval(tick,100);
}
const timerHTML='<div class="timer" role="timer" aria-live="off"><span></span><b><i></i></b></div>';
const cardSec=()=>T.MATERI;
function readyBtn(sel,msg){const b=app.querySelector(sel);if(b){b.disabled=false;b.focus({preventScroll:true})}
 const all=app.querySelectorAll('.timer'),t=all[all.length-1];if(t){t.classList.remove('low');t.classList.add('done');t.querySelector('span').textContent=msg}}
// tombol yang baru bisa diklik setelah beberapa detik (supaya teks dibaca dulu)
let LK=null;
function lockBtn(sel,sec){
 if(LK){clearInterval(LK);LK=null}
 const b=app.querySelector(sel);if(!b||sec<=0)return;
 const txt=b.textContent,end=Date.now()+sec*1000;b.disabled=true;
 const tick=()=>{const s=Math.ceil((end-Date.now())/1000);
  if(!b.isConnected){clearInterval(LK);LK=null;return}
  if(s<=0){clearInterval(LK);LK=null;b.disabled=false;b.textContent=txt;b.focus({preventScroll:true});return}
  b.textContent=`${txt} (${s})`};
 tick();LK=setInterval(tick,250);
}
function show(html,cls=''){stopTimer();if(LK){clearInterval(LK);LK=null}app.innerHTML=`<div class="panel ${cls}">${html}</div>`;drawPx();app.scrollTop=0;const f=app.querySelector('[autofocus],.btn');if(f)f.focus({preventScroll:true})}
const mmss=ms=>{const s=Math.max(0,Math.floor(ms/1000));return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')};
function clockTick(){const c=$('#clk');if(!c)return;c.textContent='⏱ '+(S.start?mmss((S.end||Date.now())-S.start):'00:00')}
setInterval(clockTick,500);
function hud(on){$('#hud').hidden=!on;document.body.classList.toggle('in',on);if(!on)return;clockTick();
 $('#hb').style.width=(Object.keys(S.ans).length/TOTALQ*100)+'%';$('#hs').textContent=`Skor ${score()}/${TOTALQ}`;$('#ht').textContent=S.cur}
function on(sel,fn){const el=app.querySelector(sel);if(el)el.addEventListener('click',()=>{click();fn()})}
const go=()=>{S.i++;render()};

// Tanda di layar judul: apakah semua file game sudah tersimpan di HP (siap dimainkan tanpa internet)
async function offlineStatus(){const e=$('#offst');if(!e)return;
 if(!('serviceWorker' in navigator)||!window.caches||!location.protocol.startsWith('http')){e.textContent='';return}
 try{await Promise.race([navigator.serviceWorker.ready,new Promise(r=>setTimeout(r,8000))]);
  const need=['index.html','style.css','config.js','data.js','game.js','rudi.png','rani.png'];
  const ok=(await Promise.all(need.map(f=>caches.match(f,{ignoreSearch:true})))).every(Boolean);
  if(!$('#offst'))return;
  e.className='offst '+(ok?'ok':'wait');
  e.textContent=ok?'✓ Siap dimainkan tanpa internet':'Menyiapkan mode offline… biarkan internet menyala sebentar.';
  if(!ok)setTimeout(offlineStatus,3000);
 }catch(x){}}
try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
function title(){hud(false);
 show(`<p class="logo">Eco Genius</p><p class="slogan">Uji Pengetahuanmu Untuk Menjadi Eco Genius!</p>
 <form id="fm"><label class="f" for="code">Kode peserta (dari gurumu)</label><input id="code" autocomplete="off" maxlength="20" value="${esc(S.code)}" placeholder="contoh: A12" required autofocus>
 <div class="err" id="er" aria-live="polite"></div>
 <div class="row-end"><button class="btn" type="submit" id="masuk"${S.code?'':' disabled'}>Masuk</button></div></form>
 <p class="center" style="margin:16px 0 0"><button class="lnk" id="guru">Halaman guru: lihat game log</button></p><p class="offst" id="offst"></p>`);offlineStatus();
 $('#code').addEventListener('input',()=>{$('#masuk').disabled=!$('#code').value.trim();$('#er').textContent=''});
 $('#fm').addEventListener('submit',e=>{e.preventDefault();const c=$('#code').value.trim();
  if(!c){$('#er').textContent='Isi kode peserta dari gurumu dulu, ya.';$('#code').focus();return}
  click();S.code=c;music(true);intro(0)});
 on('#guru',teacherGate);
}
function intro(n){hud(false);const last=n===INTRO.length-1;
 show(`<div class="who">Eco Genius</div><p class="big-t">${INTRO[n]}</p><div class="dots">${INTRO.map((_,i)=>`<i class="${i<=n?'on':''}"></i>`).join('')}</div>
 <div class="row-end">${n?'<button class="btn w" id="bk">Kembali</button>':''}<button class="btn ${last?'y':''}" id="nx">${last?'Isi Data Diri':'Lanjut'}</button></div>`);
 on('#nx',()=>last?form():intro(n+1));on('#bk',()=>intro(n-1));lockBtn('#nx',T.BACA);
}
function form(){hud(false);
 show(`<h2>Kenalan dulu, yuk!</h2>
 <label class="f" for="nm">Siapa nama panggilan karaktermu?</label><input id="nm" maxlength="16" autocomplete="off" placeholder="Nama panggilan" value="${esc(S.name)}" autofocus>
 <label class="f" id="chl">Pilih karakter yang ingin kamu pakai. Rudi atau Rani?</label>
 <div class="chars" role="group" aria-labelledby="chl">${Object.keys(CH).map(k=>`<button type="button" class="chr" data-c="${k}" aria-pressed="${S.chr===k}"><img src="${IMG}${k}.png" alt="">${CH[k].n}</button>`).join('')}</div>
 <label class="f" for="hm">Tulis tempat tinggal fiktif karaktermu.</label><input id="hm" maxlength="24" autocomplete="off" placeholder="Contoh: Kampung Hijau" value="${esc(S.home)}">
 <p class="note">Jangan tulis alamat asli atau nama lengkap.</p><div class="err" id="er" aria-live="polite"></div>
 <div class="row-end"><button class="btn w" id="bk">Kembali</button><button class="btn" id="nx">Buat Kartu Pelajar</button></div>`);
 app.querySelectorAll('.chr').forEach(b=>b.addEventListener('click',()=>{click();S.chr=b.dataset.c;app.querySelectorAll('.chr').forEach(x=>x.setAttribute('aria-pressed',x===b))}));
 on('#bk',()=>intro(INTRO.length-1));
 on('#nx',()=>{S.name=$('#nm').value.trim();S.home=$('#hm').value.trim();
  if(!S.name){$('#er').textContent='Isi nama panggilan dulu, ya.';$('#nm').focus();return}
  if(!S.home){$('#er').textContent='Isi tempat tinggal fiktif dulu, ya.';$('#hm').focus();return}
  idcard()});
}
const cardHTML=(status)=>`<div class="card"><div class="hd">Kartu Pelajar · SDN Gunung 01 Pagi</div><div class="bd"><div class="ph"><img src="${IMG}${S.chr}.png" alt="${CH[S.chr].n}"></div>
 <dl><dt>Nama</dt><dd>${esc(S.name)}</dd><dt>Jenis kelamin</dt><dd>${CH[S.chr].g}</dd><dt>Kelas</dt><dd>VI</dd><dt>Asal</dt><dd>${esc(S.home)}</dd><dt>Sekolah</dt><dd>SDN Gunung 01 Pagi</dd><dt>Status</dt><dd>${status}</dd>${S.code?`<dt>Kode</dt><dd>${esc(S.code)}</dd>`:''}</dl></div></div>`;
function idcard(){hud(false);
 show(`${cardHTML('Calon Duta Lingkungan')}<p class="big-t" style="margin-top:16px">Selamat datang, <b>${esc(S.name)}</b>! Kartu pelajarmu sudah siap. Sekarang saatnya menguji pengetahuanmu tentang sampah.</p>
 <div class="row-end"><button class="btn w" id="bk">Ubah Data</button><button class="btn y" id="nx">Yuk Jadi Duta Lingkungan Sekolah!</button></div>`);
 on('#bk',form);on('#nx',()=>{S.i=0;S.ans={};S.start=Date.now();S.end=0;render()});
}

function render(){
 const st=FLOW[S.i];if(!st)return title();
 const [type,arg]=st;
 if(type==='mis'){const m=MISI[arg];S.cur=`Misi ${m.n}: ${m.t}`;hud(true);
  show(`<div class="center"><span class="tag">Misi ${m.n} dari 3</span><h2>${m.t}</h2>
  <p>${['Kenali sampah organik dan anorganik.','Pisahkan sampah sesuai jenisnya.','Kenali reduce, reuse, dan recycle.'][arg]}</p>
  <div class="row-c"><button class="btn" id="nx">Mulai Misi ${m.n}</button></div></div>`);on('#nx',go);lockBtn('#nx',3);return}
 if(type==='card'){const c=CARDS[arg];hud(true);
  show(`<span class="tag">Kartu materi</span>${timerHTML}<h2>${c.t}</h2><div class="ill">${c.ill()}</div>${c.p.map(x=>`<p>${x}</p>`).join('')}<div class="row-end"><button class="btn" id="nx" disabled>Lanjut ke Soal</button></div>`,'wide');
  timer(cardSec(),'Baca dulu materinya:',()=>readyBtn('#nx','Waktu baca selesai. Klik Lanjut ke Soal.'));on('#nx',go);return}
 if(type==='trans'){hud(true);
  show(`<div class="center"><span class="tag">Hebat!</span><h2>${arg}</h2><div class="row-c"><button class="btn" id="nx">Lanjut</button></div></div>`);on('#nx',go);lockBtn('#nx',3);return}
 if(type==='q')return question(arg);
 if(type==='sum'){hud(true);
  show(`<span class="tag">Penutup</span><h2>Yuk, ingat kembali!</h2><p>Kamu sudah mengenal jenis sampah, cara memilahnya, dan cara mengurangi, menggunakan kembali, serta mendaur ulang sampah.</p>
  <ul class="list"><li>Sampah organik dan anorganik berbeda sifatnya.</li><li>Pemilahan memudahkan pengolahan.</li><li><b>Reduce</b> mengurangi sampah sejak awal; <b>reuse</b> menggunakan kembali barang layak; <b>recycle</b> mengolah bahan bekas agar dapat dimanfaatkan kembali.</li></ul>
  <div class="row-end"><button class="btn y" id="nx">Lihat Hasil</button></div>`);on('#nx',go);lockBtn('#nx',T.BACA);return}
 if(type==='res')return result();
}

function question(id){
 const q=Q[id],n=QK.indexOf(id)+1;hud(true);S.t0=Date.now();
 show(`<span class="tag">Misi ${q.m}</span><span class="tag o">Soal ${n} dari ${TOTALQ}</span>${timerHTML}
 <p class="q" id="qt">${q.t}</p>
 <div class="opts" role="group" aria-labelledby="qt">${q.o.map((o,i)=>`<button class="opt" data-i="${i}"><b>${'AB'[i]}</b><span>${o}</span></button>`).join('')}</div>
 <div id="fbw" aria-live="polite"></div>`);
 const done=v=>{
  stopTimer();const qt=app.querySelector('.timer');if(qt)qt.remove();const habis=v===null,ok=!habis&&v===q.k;
  if(!S.ans[id])S.ans[id]={v,ok,habis,ms:habis?T.SOAL*1000:Date.now()-S.t0};
  app.querySelectorAll('.opt').forEach(x=>{x.disabled=true;if(+x.dataset.i===q.k)x.classList.add('key');if(+x.dataset.i===v){x.classList.add('pick');if(!ok)x.classList.add('wrong')}});
  tone(ok?[523,659,784]:[330,262]);hud(true);
  $('#fbw').innerHTML=`<div class="fb ${ok?'':'no'}"><b class="h">${ok?'Jawabanmu tepat!':habis?'Waktu habis!':'Belum tepat.'}</b>${ok?'':`Jawaban yang tepat: <b>${q.o[q.k]}</b><br>`}${q.f}</div>${timerHTML}<div class="row-end"><button class="btn" id="nx" disabled>${FLOW[S.i+1]&&FLOW[S.i+1][0]==='q'?'Soal Berikutnya':'Lanjut'}</button></div>`;
  $('#fbw').scrollIntoView({behavior:'smooth',block:'nearest'});
  const nextQ=FLOW[S.i+1]&&FLOW[S.i+1][0]==='q';
  on('#nx',go);timer(T.UMPAN_BALIK,'Baca penjelasannya:',()=>readyBtn('#nx','Silakan lanjut.'));
 };
 app.querySelectorAll('.opt').forEach(b=>b.addEventListener('click',()=>done(+b.dataset.i)));
 timer(T.SOAL,'Sisa waktu',()=>done(null));
}

// ---------- game log ----------
const CFG=Object.assign({FIREBASE_URL:'',TEACHER_PIN:''},window.ECO_CONFIG||{});
const LS='ecogenius_logs_v1';
const lsGet=()=>{try{return JSON.parse(localStorage.getItem(LS)||'[]')}catch(e){return[]}};
const lsDel=ids=>{try{const s=new Set(ids);localStorage.setItem(LS,JSON.stringify(lsGet().filter(x=>!s.has(x.id))))}catch(e){}};
const lsPut=l=>{try{const a=lsGet().filter(x=>x.id!==l.id);a.push(l);localStorage.setItem(LS,JSON.stringify(a.slice(-500)))}catch(e){}};
const fmt=t=>new Date(t).toLocaleString('id-ID',{day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'});
const dur=s=>`${Math.floor(s/60)} mnt ${s%60} dtk`;
function makeLog(){
 const now=S.end||Date.now(),d=new Date(now),pad=x=>String(x).padStart(2,'0');
 const rnd=Math.random().toString(36).slice(2,6).toUpperCase();
 const sc=score();
 return {id:`EG-${String(d.getFullYear()).slice(2)}${pad(d.getMonth()+1)}${pad(d.getDate())}-${pad(d.getHours())}${pad(d.getMinutes())}-${rnd}`,
  game:'Eco Genius',kode:S.code||'',nama:S.name,karakter:CH[S.chr].n,asal:S.home,mulai:S.start,selesai:now,durasi:Math.floor((now-S.start)/1000),
  skor:sc,maks:TOTALQ,badge:sc>=DUTA?'Duta Lingkungan':'Sahabat Lingkungan',
  misi:MISI.map((m,i)=>{const ks=QK.filter(k=>Q[k].m===i+1);return{misi:m.n,nama:m.t,benar:ks.filter(k=>S.ans[k]&&S.ans[k].ok).length,jumlah:ks.length}}),
  jawaban:QK.map((k,i)=>{const q=Q[k],a=S.ans[k]||{};return{no:i+1,id:k,misi:q.m,bloom:q.b,sct:q.s,soal:q.t,dipilih:a.habis?'Waktu habis (tidak menjawab)':a.v===undefined?'':'AB'[a.v]+'. '+q.o[a.v],kunci:'AB'[q.k]+'. '+q.o[q.k],tepat:!!a.ok,detik:a.ms?Math.round(a.ms/100)/10:null}}),
  terkirim:false};
}
// Simpan ke perangkat (localStorage), lalu unggah ke database online (Firebase) jika FIREBASE_URL diisi di config.js.
// Log baru dianggap terkirim kalau database membalas "berhasil". Kalau gagal/offline, dicoba lagi otomatis.
const DB=String(CFG.FIREBASE_URL||'').replace(/\/+$/,'');
const dbUrl=id=>DB+(id?'/'+encodeURIComponent(id):'')+'.json';
async function sendLog(l){
 if(!DB||!navigator.onLine)return false;
 try{const o=Object.assign({},l,{uid:l.id});delete o.terkirim;delete o.src;
  const r=await fetch(dbUrl(l.id),{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify(o),cache:'no-store'});
  if(!r.ok)return false;
  const x=lsGet().find(y=>y.id===l.id)||l;x.terkirim=true;lsPut(x);l.terkirim=true;return true}catch(e){return false}
}
async function saveLog(l){lsPut(l);return sendLog(l)}
// Kirim otomatis game log yang tertunda: saat game dibuka, saat HP online lagi, dan setiap 30 detik
let syncing=null;
function syncPending(){
 if(syncing)return syncing;
 if(!DB||!navigator.onLine)return Promise.resolve(0);
 syncing=(async()=>{let n=0;try{for(const l of lsGet().filter(x=>!x.terkirim))if(await sendLog(l))n++}finally{syncing=null}return n})();
 return syncing;
}
window.addEventListener('online',()=>syncPending());setTimeout(syncPending,2000);setInterval(syncPending,30000);
function download(name,text,type){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+text],{type}));a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)}
const cell=v=>{v=v==null?'':String(v);return /[",\n]/.test(v)?`"${v.replace(/"/g,'""')}"`:v};
function csv(logs){
 const rows=[['id_log','kode_peserta','nama_panggilan','karakter','mulai','selesai','durasi_detik','skor','maks','badge','no','id_butir','misi','bloom','sct','soal','jawaban_pertama','kunci','tepat','waktu_jawab_detik']];
 for(const l of logs)for(const j of l.jawaban)rows.push([l.id,l.kode,l.nama,l.karakter,fmt(l.mulai),fmt(l.selesai),l.durasi,l.skor,l.maks,l.badge,j.no,j.id,j.misi,j.bloom,j.sct,j.soal,j.dipilih,j.kunci,j.tepat?1:0,j.detik]);
 return rows.map(r=>r.map(cell).join(',')).join('\n');
}
function logText(l){
 return [`GAME LOG ECO GENIUS`,`ID Log: ${l.id}`,`Nama: ${l.nama} | Kode: ${l.kode||'-'} | Karakter: ${l.karakter} | Asal: ${l.asal}`,`Mulai: ${fmt(l.mulai)} | Selesai: ${fmt(l.selesai)} | Durasi: ${dur(l.durasi)}`,`Skor: ${l.skor}/${l.maks} | Badge: ${l.badge}`,
  ...l.misi.map(m=>`Misi ${m.misi} ${m.nama}: ${m.benar}/${m.jumlah}`),'',...l.jawaban.map(j=>`${j.no}. [${j.id}] ${j.tepat?'TEPAT':'BELUM TEPAT'} | dipilih: ${j.dipilih||'-'} | kunci: ${j.kunci} | ${j.detik??'-'} dtk`)].join('\n');
}
function logHTML(l){
 return `<div class="log"><div class="log-hd">Game Log · ${esc(l.id)}</div>
 <dl class="kv"><dt>Nama</dt><dd>${esc(l.nama)}</dd><dt>Kode</dt><dd>${esc(l.kode||'-')}</dd><dt>Karakter</dt><dd>${esc(l.karakter)}</dd><dt>Asal</dt><dd>${esc(l.asal)}</dd>
 <dt>Mulai</dt><dd>${fmt(l.mulai)}</dd><dt>Selesai</dt><dd>${fmt(l.selesai)}</dd><dt>Durasi</dt><dd>${dur(l.durasi)}</dd><dt>Skor</dt><dd>${l.skor}/${l.maks} · ${esc(l.badge)}</dd></dl>
 <div class="scroll"><table class="stack"><thead><tr><th>No</th><th>Soal</th><th>Jawabanmu</th><th>Hasil</th><th>Waktu</th></tr></thead><tbody>
 ${l.jawaban.map(j=>`<tr><td>${j.no}</td><td>${esc(j.soal)}</td><td>${esc(j.dipilih||'-')}</td><td class="${j.tepat?'ok':'no'}">${j.tepat?'Tepat':'Belum tepat'}${j.tepat?'':`<br><small>Kunci: ${esc(j.kunci)}</small>`}</td><td>${j.detik??'-'} dtk</td></tr>`).join('')}
 </tbody></table></div></div>`;
}

async function result(){
 S.end=Date.now();const l=makeLog(),duta=l.skor>=DUTA;S.cur='Hasil Kuis';hud(true);
 tone(duta?[523,659,784,1047]:[392,523,659],.14);
 show(`<div class="center"><span class="tag">Hasil Kuis</span>
 <div class="badge ${duta?'':'s'}">${duta?'Duta<br>Lingkungan':'Sahabat<br>Lingkungan'}</div>
 <h2>${duta?'Selamat, '+esc(S.name)+'!':'Terima kasih, '+esc(S.name)+'!'}</h2>
 <p>${duta?'Selamat! Kamu telah menyelesaikan kuis dengan baik dan memperoleh penghargaan <b>Duta Lingkungan</b>!':'Kamu telah menyelesaikan seluruh kuis! Teruslah belajar untuk meningkatkan pengetahuanmu. Kamu memperoleh penghargaan <b>Sahabat Lingkungan</b>!'}</p>
 <div class="stats"><div><b>${l.skor}/${TOTALQ}</b>jawaban tepat</div><div><b>${mmss(l.durasi*1000)}</b>durasi bermain</div>${l.misi.map(m=>`<div>Misi ${m.misi} · ${m.nama}<br><b style="font-size:24px">${m.benar}/${m.jumlah}</b></div>`).join('')}</div></div>
 ${cardHTML(l.badge)}
 <h2 style="margin-top:22px">Game log</h2><div id="sv" class="save wait" aria-live="polite">Menyimpan game log…</div>
 <div id="lockbox" class="lock"><b class="h">🔒 Game log terkunci</b><p>Game log hanya bisa dibuka oleh guru. Minta gurumu memasukkan kode.</p>
 <form id="uf"><label class="f" for="ukode">Kode guru</label><input id="ukode" type="password" inputmode="numeric" autocomplete="off"><div class="err" id="uer" aria-live="polite"></div>
 <div class="row-end"><button class="btn" type="submit">Buka Game Log</button></div></form></div>
 <div id="logw" hidden>${logHTML(l)}<div class="row-c"><button class="btn" id="cp">Salin Game Log</button><button class="btn w" id="kunci">Kunci Lagi</button></div></div>
 <div class="row-c"><button class="btn w" id="again">Main Lagi</button></div>
 <p class="note center">Badge Duta Lingkungan diberikan untuk ${DUTA}–${TOTALQ} jawaban tepat.</p>`,'wide');
 on('#again',()=>{S.i=0;S.ans={};title()});
 on('#cp',()=>navigator.clipboard.writeText(logText(l)).then(()=>toast('Game log disalin.'),()=>toast('Gagal menyalin.')));
 $('#uf').addEventListener('submit',e=>{e.preventDefault();if($('#ukode').value.trim()===String(CFG.TEACHER_PIN)){click();$('#lockbox').hidden=true;$('#logw').hidden=false}else{$('#uer').textContent='Kode salah.';$('#ukode').value=''}});
 on('#kunci',()=>{$('#logw').hidden=true;$('#lockbox').hidden=false;$('#ukode').value=''});
 const ok=await saveLog(l);const sv=$('#sv');if(!sv)return;
 sv.className='save '+(ok?'ok':'no');
 sv.textContent=ok?`Game log sudah dikirim ke gurumu. ID Log: ${l.id}`:DB?`Game log tersimpan di perangkat ini dan akan terkirim otomatis ke gurumu begitu HP tersambung internet. ID Log: ${l.id}`:`Game log tersimpan di perangkat ini. ID Log: ${l.id}`;
}

// ---------- halaman guru ----------
function teacherGate(){
 if(!CFG.TEACHER_PIN)return teacher('');
 hud(false);
 show(`<h2>Halaman guru</h2><form id="pf"><label class="f" for="pin">Masukkan PIN guru</label><input id="pin" type="password" inputmode="numeric" autocomplete="off" autofocus>
 <div class="err" id="er" aria-live="polite"></div><div class="row-end"><button type="button" class="btn w" id="bk">Kembali</button><button class="btn" type="submit">Masuk</button></div></form>`);
 on('#bk',title);
 $('#pf').addEventListener('submit',e=>{e.preventDefault();const p=$('#pin').value.trim();if(p===String(CFG.TEACHER_PIN))teacher(p);else $('#er').textContent='PIN salah.'});
}
async function teacher(pin){
 hud(false);
 show(`<h2>Game log siswa</h2><p class="note" id="st">Memuat data…</p>
 <div class="row-end" style="justify-content:flex-start;margin:0 0 12px"><button class="btn" id="dl">Unduh CSV</button><button class="btn w" id="csv">Salin CSV</button><button class="btn w" id="sync" hidden>Kirim Log Tertunda</button><button class="btn w" id="hapus">Hapus Semua Log</button><button class="btn w" id="bk">Kembali</button></div>
 <input id="cari" placeholder="Cari nama, kode, atau ID log" aria-label="Cari log">
 <div class="scroll" style="margin-top:12px"><table class="stack" id="tb"><thead><tr><th>Selesai</th><th>Nama</th><th>Kode</th><th>Skor</th><th>Badge</th><th>Durasi</th><th>Sumber</th><th></th></tr></thead><tbody></tbody></table></div>
 <div id="konf" aria-live="polite"></div><div id="det"></div>`,'wide');
 on('#bk',title);
 let logs=[],msg='';
 let online=false;
 if(!DB)msg='Database online belum diatur, jadi yang tampil hanya log di perangkat ini.';
 else if(!navigator.onLine)msg='Sedang offline, jadi yang tampil hanya log di perangkat ini.';
 else{
  await syncPending();
  try{const r=await fetch(dbUrl(),{cache:'no-store'});if(!r.ok)throw 0;const j=await r.json()||{};
   logs=Object.values(j).filter(x=>x&&x.id&&Array.isArray(x.jawaban)).map(x=>Object.assign({},x,{src:'Online'}));online=true;msg=`${logs.length} log dari database online.`}
  catch(e){msg='Gagal membaca database online (cek internet). Yang tampil hanya log di perangkat ini.'}
 }
 const ids=new Set(logs.map(x=>x.id));
 // Log yang sudah terunggah tidak ditampilkan dobel; yang terhapus guru di database tidak muncul lagi
 const local=lsGet().filter(x=>!ids.has(x.id)&&(!online||!x.terkirim));
 logs=logs.concat(local.map(x=>Object.assign({},x,{src:x.terkirim?'Perangkat ini':'Perangkat ini (belum terunggah)'})));
 logs.sort((a,b)=>b.selesai-a.selesai);
 const pending=lsGet().filter(x=>!x.terkirim);
 $('#st').textContent=`${logs.length} game log. ${msg}${DB&&pending.length?` Ada ${pending.length} log di perangkat ini yang belum terunggah.`:''}`;
 if(DB&&pending.length)$('#sync').hidden=false;
 const draw=()=>{const f=($('#cari').value||'').toLowerCase();
  const rows=logs.filter(l=>!f||[l.nama,l.kode,l.id].join(' ').toLowerCase().includes(f));
  $('#tb tbody').innerHTML=rows.map(l=>`<tr><td>${fmt(l.selesai)}</td><td>${esc(l.nama)}</td><td>${esc(l.kode||'-')}</td><td>${l.skor}/${l.maks}</td><td>${esc(l.badge)}</td><td>${dur(l.durasi)}</td><td>${l.src}</td><td><button class="lnk" data-id="${esc(l.id)}">Lihat log</button><button class="lnk del" data-del="${esc(l.id)}">Hapus</button></td></tr>`).join('')||'<tr><td colspan="8">Belum ada game log.</td></tr>';
  app.querySelectorAll('[data-del]').forEach(x=>x.addEventListener('click',()=>{const l=logs.find(y=>y.id===x.dataset.del);if(l)ask([l.id],`Log milik <b>${esc(l.nama)}</b> (${esc(l.id)}) akan dihapus${DB?' dari database online dan perangkat ini':' dari perangkat ini'}.`)}));
  app.querySelectorAll('.lnk[data-id]').forEach(b=>b.addEventListener('click',()=>{const l=logs.find(x=>x.id===b.dataset.id);$('#det').innerHTML=logHTML(l)+`<div class="row-end"><button class="btn w" id="cp1">Salin Log Ini</button></div>`;$('#cp1').addEventListener('click',()=>navigator.clipboard.writeText(logText(l)).then(()=>toast('Log disalin.')));$('#det').scrollIntoView({behavior:'smooth'})}));
 };
 $('#cari').addEventListener('input',draw);draw();
 on('#dl',()=>download(`eco-genius-gamelog-${new Date().toISOString().slice(0,10)}.csv`,csv(logs),'text/csv;charset=utf-8'));
 on('#csv',()=>navigator.clipboard.writeText(csv(logs)).then(()=>toast(`${logs.length} log disalin (CSV).`),()=>toast('Gagal menyalin.')));
 const ask=(ids,teks)=>{
  $('#konf').innerHTML=`<div class="fb no"><b class="h">Hapus game log?</b>${teks} Log yang sudah dihapus tidak bisa dikembalikan. Unduh CSV dulu kalau masih perlu datanya.<div class="row-end"><button class="btn w" id="kb">Batal</button><button class="btn" id="ky" style="background:var(--r)">Ya, Hapus</button></div></div>`;
  $('#konf').scrollIntoView({behavior:'smooth',block:'center'});
  on('#kb',()=>{$('#konf').innerHTML=''});
  on('#ky',async()=>{$('#ky').disabled=true;let gagal=0;
   if(DB&&navigator.onLine){for(const id of ids){try{const r=await fetch(dbUrl(id),{method:'DELETE'});if(!r.ok)gagal++}catch(e){gagal++}}}
   else if(DB&&logs.some(l=>ids.includes(l.id)&&l.src==='Online'))gagal=ids.length;
   lsDel(ids);toast(gagal?`${gagal} log gagal dihapus dari database online (cek internet).`:`${ids.length} log dihapus.`);teacher(pin)});
 };
 on('#hapus',()=>{const ids=logs.map(l=>l.id);
  if(!ids.length){toast('Belum ada game log.');return}
  ask(ids,`Semua <b>${ids.length} game log</b> yang tampil${DB?' (di database online dan perangkat ini)':''} akan dihapus.`)});
 on('#sync',async()=>{const n=await syncPending();toast(n?`${n} log terkirim.`:'Belum bisa mengirim (cek internet).');teacher(pin)});
}
function toast(t){const e=$('#toast');e.textContent=t;e.style.display='block';clearTimeout(e._t);e._t=setTimeout(()=>e.style.display='none',2600)}

{const sb=$('#snd');document.body.appendChild(sb);sb.classList.add('float');sb.textContent='♪ Musik: On';
 sb.addEventListener('click',()=>{S.snd=!S.snd;sb.textContent=S.snd?'♪ Musik: On':'♪ Musik: Off';music(S.snd)});
 const c=document.createElement('span');c.id='clk';c.className='sc clk';c.textContent='⏱ 00:00';$('#hs').before(c);}
document.addEventListener('visibilitychange',()=>{if(!AC)return;if(document.hidden){AC.suspend().catch(()=>{});if(SIL)SIL.pause()}else if(S.snd){AC.resume().catch(()=>{});if(SIL)SIL.play().catch(()=>{})}});
if(location.hash==='#guru')teacherGate();else title();
