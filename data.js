// Eco Genius: isi materi, soal, dan alur permainan.
// Ubah file ini untuk mengganti soal atau materi.

// ---------- ilustrasi materi ----------
const it=(e,l,c='')=>`<div class="it ${c}"><canvas class="px" data-e="${e}"></canvas>${l?`<span>${l}</span>`:''}</div>`;
const ar=(t='→')=>`<span class="arr">${t}</span>`;
const grp=(lab,items,c='')=>`<div class="grp"><span class="lbl ${c}">${lab}</span><div class="r">${items}</div></div>`;
const bin=(lab,col,items)=>`<div class="bin" style="--bc:${col}"><div class="lid"></div><div class="body"><span class="bl">${lab}</span><div class="r">${items}</div></div></div>`;
const cap=t=>`<div class="cap">${t}</div>`;

const CARDS={
m1a:{t:'Kenali sampah di sekitarmu',
 p:['Setiap hari kita menghasilkan sampah. Sampah memiliki jenis dan sifat yang berbeda.','Kulit buah, sisa sayuran, dan daun berasal dari makhluk hidup dan umumnya mudah terurai. Kita menyebutnya <b>sampah organik</b>.','Botol plastik, kaca, dan kaleng termasuk <b>sampah anorganik</b> yang umumnya lebih sulit terurai.'],
 ill:()=>grp('Organik',it('🍌','Kulit buah')+it('🥬','Sisa sayuran')+it('🍂','Daun'))+grp('Anorganik',it('🧴','Botol plastik')+it('🫙','Kaca')+it('🥫','Kaleng'),'y')+cap('Contoh: botol plastik dan kaleng dikumpulkan dalam kelompok anorganik. Daun diberi label Organik.')},
m1b:{t:'Mengapa sampah bisa berbeda?',
 p:['Perhatikan kulit buah dan botol plastik pada hari pertama dan beberapa minggu kemudian. Kulit buah mulai membusuk, tetapi botolnya masih utuh.','Meskipun berada di tempat yang sama, sifat bahannya berbeda. Bahan organik seperti kulit buah umumnya lebih mudah terurai dengan bantuan pengurai, sedangkan plastik membutuhkan waktu jauh lebih lama. Lama penguraian bergantung pada kondisi lingkungan.','Kalau terus dibuang sembarangan, plastik bisa menumpuk.'],
 ill:()=>grp('Hari pertama',it('🍌','Kulit buah')+it('🧴','Botol plastik'))+ar()+grp('Beberapa minggu kemudian',it('🍌','Mulai terurai','rot')+it('🧴','Masih utuh'),'y')},
m2a:{t:'Sampah mana, tempat yang mana?',
 p:['Apakah semua sampah boleh dibuang ke satu tempat? Coba perhatikan tulisan pada wadahnya!','Memisahkan sampah berdasarkan jenisnya disebut <b>pemilahan</b>.','Wadah <b>Organik</b> untuk sisa makanan dan daun. Wadah <b>Plastik</b> untuk botol dan bungkus plastik. Wadah <b>Kertas</b> untuk kertas bekas bersih. Bacalah label wadahnya; warna hanya pelengkap.'],
 ill:()=>bin('Organik','#3f9a4a',it('🍚','Sisa makanan','sm')+it('🍂','Daun','sm'))+bin('Plastik','#f2c233',it('🧴','Botol','sm')+it('🛍️','Bungkus','sm'))+bin('Kertas','#3b7fc4',it('📄','Kertas bersih','sm'))+cap('Contoh: sisa makanan dipisahkan dari bungkus plastiknya, lalu dimasukkan ke wadah yang sesuai.')},
m2b:{t:'Mengapa sampah perlu dipilah?',
 p:['Bandingkan dua wadah ini. Kertas yang bercampur sisa makanan bisa menjadi basah dan kotor. Jika dipisahkan, kertas lebih mudah dimanfaatkan.','Pemilahan memudahkan pengolahan berikutnya.','Ingat, memilah bukan berarti mendaur ulang. <b>Daur ulang</b> mengolah bahan bekas agar dapat digunakan lagi.'],
 ill:()=>bin('Campur','#9a8f7a',it('📄','Kertas','sm')+it('🍌','Sisa makanan','sm'))+bin('Kertas','#3b7fc4',it('📄','Kertas bersih','sm'))+ar()+grp('Daur ulang',it('📃','Lembaran baru'),'b')},
m3a:{t:'Yuk, kenali 3R!',
 p:['Ada tiga cara mengurangi masalah sampah.','<b>Reduce</b> (mengurangi): mengurangi penggunaan barang yang tidak diperlukan.','<b>Reuse</b> (menggunakan kembali): memakai kembali barang yang masih layak tanpa mengolah bahan dasarnya.','<b>Recycle</b> (mendaur ulang): mengolah sampah agar dapat dimanfaatkan lagi. Daun kering dan sisa sayur dapat diolah menjadi <b>kompos</b>.'],
 ill:()=>grp('Reduce',it('🛍️','Menolak kantong plastik','no'))+grp('Reuse',it('📦','Kardus bekas')+ar()+it('📚','Tempat buku'),'y')+grp('Recycle',it('📃','Kertas daur ulang')+it('🍂','Daun')+ar()+it('🟫','Kompos'),'b')},
m3b:{t:'Kurangi sampah sejak awal',
 p:['Kalau kita tidak mengambil kantong plastik, apakah itu membantu lingkungan? Bisa!','<b>Reduce</b> mengurangi penggunaan barang sebelum menjadi sampah, jadi sampah berkurang sebelum terbentuk.','Berbeda dengan <b>reuse</b>, yaitu memanfaatkan barang yang sudah ada.'],
 ill:()=>grp('Reduce',it('🛍️','Tidak mengambil kemasan tambahan','no')+it('📄','Kertas secukupnya'))+grp('Reuse',it('📦','Memakai barang yang sudah ada'),'y')},
m3c:{t:'Barang lama, manfaat baru',
 p:['Kardus ini masih bagus. Haruskah dibuang? Jangan buru-buru!','Kardus bisa langsung digunakan sebagai tempat buku. Halaman buku yang masih kosong juga bisa dipakai untuk mencatat.','Itulah <b>reuse</b>: memakai barang yang masih layak tanpa mengolah bahan dasarnya.'],
 ill:()=>grp('Reuse',it('📦','Kardus')+ar()+it('📚','Tempat buku'),'y')+grp('Reuse',it('📓','Halaman kosong')+ar()+it('✏️','Untuk mencatat'),'y')},
m3d:{t:'Reuse atau recycle?',
 p:['Kertas yang sudah penuh tulisan masih bisa berguna. Kertas bekas tertentu dapat diolah menjadi bubur kertas, lalu dibentuk dan dikeringkan menjadi lembaran baru.','Proses mengolah bahan itulah <b>recycle</b> (daur ulang). Daur ulang mengolah bahan bekas agar bisa digunakan lagi.','Berbeda dengan memakai wadah bekas secara langsung, misalnya botol bekas dipakai sebagai pot. Itu <b>reuse</b>.'],
 ill:()=>it('📄','Kertas bekas')+ar()+it('🥣','Bubur kertas')+ar()+it('☀️','Dibentuk & dikeringkan')+ar()+it('📃','Lembaran baru')+cap('Proses daur ulang kertas')+grp('Reuse',it('🧴','Botol bekas')+ar()+it('🪴','Pot'),'y')+grp('Recycle',it('🧴','Plastik bekas')+ar()+it('♻️','Diolah')+ar()+it('🧊','Bahan plastik baru'),'b')},
m3e:{t:'Sampah bermanfaat bagi lingkungan',
 p:['Daun kering ternyata masih bisa berguna!','Dengan pengomposan yang tepat, daun dan sisa sayur dapat menjadi <b>kompos</b>. Kompos merupakan hasil pengolahan bahan organik yang dapat dimanfaatkan untuk tanaman.','Daur ulang kertas juga membantu mengurangi jumlah sampah yang perlu dibuang.'],
 ill:()=>it('🍂','Daun')+it('🥬','Sisa sayur')+ar()+it('🪣','Pengomposan')+ar()+it('🟫','Kompos')+ar()+it('🌱','Tanaman')+cap('Dari bahan organik menjadi kompos untuk tanaman')+it('📄','Kertas terpilah')+ar()+it('🏭','Fasilitas pengolahan')}
};

// ---------- soal: 2 pilihan, isi dan kunci mengikuti naskah ----------
// 10 soal, satu per tantangan naskah. k: indeks jawaban benar (0 = A, 1 = B); m: misi
const Q={
'1A':{m:1,b:'C1',s:'P',t:'Sampah yang berasal dari makhluk hidup dan umumnya mudah terurai disebut …',o:['Sampah organik','Sampah anorganik'],k:0,f:'Sampah organik, seperti kulit buah dan daun, umumnya mudah terurai secara alami.'},
'2A':{m:1,b:'C2',s:'P',t:'Benda yang tepat untuk ditambahkan ke kelompok sampah organik adalah …',o:['Kaleng bekas','Kulit jagung'],k:1,f:'Kulit jagung berasal dari tumbuhan sehingga termasuk sampah organik. Kaleng termasuk anorganik.'},
'3A':{m:2,b:'C1',s:'B',t:'Memisahkan sisa makanan dari bungkus plastik disebut kegiatan …',o:['Daur ulang','Pemilahan sampah'],k:1,f:'Memisahkan sampah sesuai jenisnya disebut pemilahan; belum terjadi pengolahan bahan.'},
'4A':{m:2,b:'C2',s:'B',t:'Ada potongan kertas dan kulit buah. Agar kertas dapat dimanfaatkan lagi, sebaiknya …',o:['Pisahkan kertas agar tetap bersih.','Campurkan kertas agar lebih mudah diolah.'],k:0,f:'Kertas yang tercampur sisa makanan dapat menjadi kotor. Memisahkannya membantu pemanfaatan kembali.'},
'5A':{m:3,b:'C1',s:'P',t:'Pengertian reuse yang tepat adalah …',o:['Menggunakan kembali barang yang masih layak.','Mengolah barang menjadi bahan baru.'],k:0,f:'Reuse memanfaatkan barang yang masih layak tanpa mengolah bahan dasarnya menjadi bahan baru.'},
'6A':{m:3,b:'C1',s:'E',t:'Pupuk hasil pengolahan daun kering dan sisa sayur disebut …',o:['Pupuk kompos','Pupuk urea'],k:0,f:'Kompos dihasilkan dari pengolahan bahan organik seperti daun dan sisa sayur.'},
'7A':{m:3,b:'C2',s:'P',t:'Kegiatan pertama: menggunakan kertas secukupnya. Kegiatan kedua: memakai kardus bekas untuk menyimpan buku. Label yang tepat secara berurutan adalah …',o:['Reuse, lalu Reduce','Reduce, lalu Reuse'],k:1,f:'Kegiatan pertama mengurangi penggunaan barang, sedangkan kegiatan kedua menggunakan barang yang sudah ada.'},
'8A':{m:3,b:'C2',s:'B',t:'Ada kotak biskuit bekas yang bersih dan tidak memiliki tepi tajam. Contoh reuse untuk kotak itu adalah …',o:['Mengirim kotak untuk dilebur menjadi logam baru.','Memakai kotak langsung sebagai tempat pensil.'],k:1,f:'Menggunakan kotak secara langsung merupakan reuse. Melebur logam untuk mengolah bahannya merupakan recycle.'},
'9A':{m:3,b:'C2',s:'P',t:'Pertama: botol bekas dijadikan pot tanpa mengolah bahan dasarnya. Kedua: plastik bekas diolah menjadi bahan plastik baru. Label yang tepat secara berurutan adalah …',o:['Reuse, lalu Recycle','Recycle, lalu Reuse'],k:0,f:'Reuse menggunakan barang kembali; recycle mengolah bahan agar dapat dimanfaatkan lagi.'},
'10A':{m:3,b:'C2',s:'E',t:'Manfaat mengolah daun kering di kebun menjadi kompos adalah …',o:['Daun berkurang dan kompos berguna bagi tanaman.','Daun berubah menjadi sampah anorganik.'],k:0,f:'Pengomposan mengurangi sampah organik yang perlu dibuang dan menghasilkan kompos yang berguna bagi tanaman.'},
};
const QK=Object.keys(Q),TOTALQ=QK.length;

const MISI=[{n:1,t:'Jenis sampah'},{n:2,t:'Pemilahan'},{n:3,t:'Prinsip 3R'}];
const FLOW=[
 ['mis',0],['card','m1a'],['q','1A'],['card','m1b'],['q','2A'],
 ['trans','Sekarang kamu sudah mengenal jenis sampah. Yuk, cari tahu cara memilahnya!'],
 ['mis',1],['card','m2a'],['q','3A'],['card','m2b'],['q','4A'],
 ['trans','Sampah yang sudah dipilah masih bisa dimanfaatkan. Yuk, kenali 3R!'],
 ['mis',2],['card','m3a'],['q','5A'],['q','6A'],['card','m3b'],['q','7A'],['card','m3c'],['q','8A'],['card','m3d'],['q','9A'],['card','m3e'],['q','10A'],
 ['sum'],['res']];

// ---------- pembuka (konteks + cara bermain) ----------
const INTRO=[
 'Tahukah kamu? Setiap hari kita menghasilkan sampah. Sampah memiliki jenis dan sifat yang berbeda. Kita juga bisa mengurangi, menggunakan kembali, dan mendaur ulang sampah.',
 'Hari ini SDN Gunung 01 Pagi akan memilih Duta Lingkungan. Untuk menjadi Duta Lingkungan, kamu harus menunjukkan pengetahuanmu melalui kuis Eco Genius.',
 'Ada tiga misi: <b>Jenis sampah</b>, <b>Pemilahan</b>, dan <b>Prinsip 3R</b>. Di setiap misi, baca dulu kartu materinya. Baca setiap kartu materi minimal <b>15 detik</b>. Setelah waktunya habis, tombol <b>Lanjut ke Soal</b> bisa diklik. Setiap soal punya waktu <b>10 detik</b>. Pilih <b>satu dari dua pilihan jawaban</b> sebelum waktunya habis, lalu baca penjelasannya.',
 'Ada 10 soal. Setiap jawaban yang tepat pada kesempatan pertama mendapat 1 poin. Kalau waktunya habis sebelum kamu menjawab, soal itu dianggap belum tepat. Di akhir, kamu akan mendapat <b>game log</b> berisi catatan permainanmu.<div class="fb" style="margin-top:12px"><b>Penghargaan</b><br>Duta Lingkungan: 8–10 poin · Sahabat Lingkungan: 0–7 poin</div>'
];
