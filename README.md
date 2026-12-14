# Eco Genius

**Uji Pengetahuanmu Untuk Menjadi Eco Genius!**

Eco Genius adalah game kuis edukasi tentang pengelolaan sampah untuk siswa kelas VI SDN Gunung 01 Pagi. Materinya mencakup jenis sampah, pemilahan sampah, dan prinsip 3R (reduce, reuse, recycle). Sumber materinya adalah IPAS Bab 7 dan PLH Bab 1–2.

Game ini berupa website statis biasa (HTML, CSS, dan JavaScript), jadi tidak perlu proses build atau server khusus.

## Alur permainan

1. Layar judul, ditambah kode peserta yang boleh dikosongkan.
2. Konteks cerita dan cara bermain (4 layar).
3. Data diri fiktif: nama panggilan, pilih karakter Rudi atau Rani, dan tempat tinggal fiktif.
4. Kartu pelajar, lalu tombol **"Yuk Jadi Duta Lingkungan Sekolah!"**.
5. Tiga misi. Setiap misi diawali kartu materi, lalu soal dengan 2 pilihan jawaban.
   - Misi 1, Jenis sampah: 2 soal
   - Misi 2, Pemilahan: 2 soal
   - Misi 3, Prinsip 3R: 6 soal
6. Penutup, hasil, badge, dan **game log** milik setiap siswa.

Penilaian: setiap jawaban yang tepat pada kesempatan pertama bernilai 1 poin, jadi skornya 0–10. Siswa dengan skor 8–10 mendapat badge **Duta Lingkungan**, sedangkan skor 0–7 mendapat badge **Sahabat Lingkungan**.

## Struktur folder

```
eco-genius/  (semua file berada di folder utama repo)
├── index.html            Halaman utama
├── style.css             Tampilan
├── config.js             Pengaturan (URL Google Sheets, PIN guru)
├── data.js               Materi, soal, kunci jawaban, dan urutan permainan
├── game.js               Logika permainan, game log, dan halaman guru
├── rudi.png, rani.png    Sprite karakter
├── icon-192.png, icon-512.png   Ikon aplikasi untuk HP
├── manifest.webmanifest  Data aplikasi untuk install di HP
├── sw.js                 Service worker supaya bisa dimainkan offline
└── Code.gs               Skrip Google Sheets untuk menampung game log (opsional)
```

## Menjalankan di komputer

Cara paling mudah adalah membuka `index.html` langsung di browser.

Kalau ingin lebih mirip dengan kondisi online, jalankan server lokal dari folder ini, lalu buka `http://localhost:8000`:

```bash
python3 -m http.server 8000
# atau
npx serve .
```

## Upload ke GitHub dan online-kan dengan GitHub Pages

```bash
git init
git add .
git commit -m "Eco Genius versi awal"
git branch -M main
git remote add origin https://github.com/USERNAME/eco-genius.git
git push -u origin main
```

Setelah itu buka repo di GitHub, lalu masuk ke **Settings > Pages**. Di bagian **Source**, pilih **Deploy from a branch**, lalu pilih branch `main` dan folder `/ (root)`. Beberapa menit kemudian game bisa dibuka di `https://USERNAME.github.io/eco-genius/`.

Selain GitHub Pages, game ini juga bisa di-hosting di Netlify atau Vercel dengan cara drag and drop folder ini.

## Main di HP seperti aplikasi

Eco Genius sudah berbentuk **PWA (Progressive Web App)**. Artinya, setelah online di GitHub Pages, game ini bisa di-install ke layar utama HP, dibuka layar penuh tanpa address bar, dan tetap bisa dimainkan saat offline setelah dibuka sekali. Huruf (font) sudah disimpan di dalam `style.css`, jadi tampilan tetap sama walau tanpa internet.

- **Android (Chrome):** buka link GitHub Pages, ketuk menu ⋮, lalu pilih **Instal aplikasi** atau **Tambahkan ke layar utama**.
- **iPhone (Safari):** buka link, ketuk tombol **Bagikan**, lalu pilih **Tambahkan ke Layar Utama**.

Bagikan link atau QR code GitHub Pages ke siswa supaya mereka bisa langsung memasangnya.

Kalau file game diubah, naikkan versi `CACHE` di `sw.js` (misalnya `eco-genius-v2`) supaya HP siswa mengambil versi terbaru.

### Ingin file APK untuk Play Store atau dibagikan langsung?

1. Pastikan game sudah online di GitHub Pages.
2. Buka https://www.pwabuilder.com, tempel link GitHub Pages, lalu klik **Start**.
3. Pilih **Package for stores > Android**. PWABuilder akan membuat file `.apk` (untuk dipasang langsung) dan `.aab` (untuk Google Play).

Game di dalam APK tetap mengambil isi dari GitHub Pages, jadi setiap update yang di-push ke GitHub otomatis ikut terpakai.

## Game log

Setiap siswa yang selesai bermain akan mendapat game log dengan ID unik, contohnya `EG-261213-1031-9M43`. Isinya:

- nama panggilan, kode peserta, karakter, dan asal
- waktu mulai, waktu selesai, dan durasi
- skor, badge, dan skor per misi
- rincian setiap soal: jawaban pertama, kunci, tepat atau belum, dan waktu menjawab

Game log selalu disimpan di **perangkat** tempat siswa bermain (localStorage browser). Siswa juga bisa menekan **Salin Game Log** untuk mengirim lognya secara manual.

### Halaman guru

Klik **"Halaman guru: lihat game log"** di layar judul, atau buka alamat game dengan tambahan `#guru` (contoh: `.../eco-genius/#guru`). Halaman ini meminta PIN yang diatur di `config.js`, dengan nilai bawaan `2005`. Di sini guru bisa:

- melihat daftar log semua siswa dan mencarinya berdasarkan nama, kode, atau ID
- membuka rincian log setiap siswa
- **Unduh CSV** atau **Salin CSV** untuk diolah di Excel atau Google Sheets

Tanpa Google Sheets, halaman guru hanya menampilkan log dari perangkat yang sedang dibuka. Cara ini cocok kalau semua siswa bermain bergantian di satu laptop.

### Menyimpan game log ke Google Sheets (opsional, disarankan)

Ikuti langkah ini supaya log dari semua perangkat siswa terkumpul di satu tempat:

1. Buat Google Sheets baru, misalnya dengan nama "Game Log Eco Genius".
2. Buka menu **Ekstensi > Apps Script**.
3. Hapus isi `Code.gs` bawaan, lalu tempel seluruh isi `Code.gs`.
4. Ganti `const PIN = '2005';` dengan PIN pilihanmu, lalu simpan.
5. Klik **Deploy > Deployment baru**, lalu atur:
   - Jenis: **Aplikasi web**
   - Jalankan sebagai: **Saya**
   - Yang memiliki akses: **Siapa saja**
6. Klik **Deploy**, izinkan akses, lalu salin **URL aplikasi web** (berakhiran `/exec`).
7. Buka `config.js`, isi `SHEET_URL` dengan URL tadi, dan samakan `TEACHER_PIN` dengan PIN di Apps Script.
8. Commit dan push ulang ke GitHub.

Setelah itu, setiap siswa yang selesai bermain akan otomatis mengirim lognya ke Sheets. Log masuk ke tab **Log** (satu baris per siswa) dan tab **Jawaban** (satu baris per soal). Halaman guru juga akan membaca data dari Sheets. Kalau siswa bermain tanpa internet, log tetap tersimpan di perangkat dan otomatis terkirim begitu HP tersambung internet lagi (dan game dibuka). Bisa juga dikirim manual lewat tombol **Kirim Log Tertunda** di halaman guru.

Kalau isi `Code.gs` diubah, buat ulang deployment-nya lewat **Deploy > Kelola deployment > Edit > Versi baru**.

**Catatan keamanan:** PIN di `config.js` bisa dilihat siapa saja yang membuka kode website. Jadi PIN ini hanya pengaman ringan agar siswa tidak iseng, bukan pengamanan data yang sebenarnya. Minta siswa untuk tidak menulis nama lengkap atau alamat asli.

## Mengubah soal dan materi

Semua isi game ada di `data.js`:

- `CARDS` berisi kartu materi: judul, paragraf, dan ilustrasinya.
- `Q` berisi soal. Setiap soal punya `t` (pertanyaan), `o` (dua pilihan jawaban), `k` (indeks kunci jawaban: `0` untuk A, `1` untuk B), `f` (penjelasan), `m` (nomor misi), serta `b` dan `s` (label Bloom dan SCT untuk log).
- `FLOW` berisi urutan layar.
- `INTRO` berisi teks layar pembuka dan cara bermain.

Kalau jumlah soal diubah, sesuaikan juga `DUTA` (ambang badge Duta Lingkungan) di `game.js`.

## Kredit

- Desain visual dan karakter: tim GAME MAIRA.
- Font: Pixelify Sans dan Nunito dari Google Fonts.
- Ikon sampah dibuat dari emoji sistem yang dirender bergaya pixel, sehingga tampilannya bisa sedikit berbeda di tiap perangkat.
