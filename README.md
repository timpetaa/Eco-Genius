# Eco Champ!
**Petualangan Menjadi Duta Lingkungan Sekolah!**

Game petualangan 2D tentang pengelolaan sampah untuk siswa Kelas VI. Game ini bisa dimainkan di browser HP atau laptop, dan bisa dipasang di HP seperti aplikasi (PWA). Setelah dibuka sekali, game tetap bisa dimainkan tanpa internet.

## Isi folder (semua file ditaruh langsung di halaman utama repo, tanpa folder)
| File | Fungsi |
|---|---|
| index.html | Seluruh game (cerita, peta, soal, materi, game log) |
| Code.gs | Kode untuk Google Sheets, supaya game log semua anak terkumpul (lihat bagian di bawah) |
| manifest.webmanifest | Data aplikasi: nama, ikon, mode layar penuh dan landscape |
| sw.js | Menyimpan game di HP supaya bisa dimainkan offline |
| icon-192.png, icon-512.png | Ikon aplikasi di layar HP |
| README.md | Panduan ini |

## Cara upload ke GitHub
1. Buka github.com, login, klik tombol **+** di kanan atas, pilih **New repository**.
2. Isi **Repository name**: `Eco-Champ`. Pilih **Public**. Klik **Create repository**.
3. Di halaman repo baru, klik link **uploading an existing file**.
4. Seret SEMUA file dari folder ini (7 file) ke kotak upload. Jangan seret foldernya, seret file-filenya.
5. Klik **Commit changes**.
6. Klik **Settings**, lalu **Pages** di menu kiri.
7. Di **Branch**, pilih `main` dan folder `/ (root)`, klik **Save**.
8. Tunggu 1–3 menit, lalu buka `https://NAMA-AKUN.github.io/Eco-Champ/`.

## Cara pasang di HP
- **Android (Chrome):** buka link game, ketuk menu ⋮, pilih **Tambahkan ke layar utama** atau **Instal aplikasi**.
- **iPhone (Safari):** buka link game, ketuk tombol Bagikan, pilih **Tambahkan ke Layar Utama**.

Game dimainkan dalam posisi **landscape (miring)**.

## Mengubah game
- Pengaturan waktu ada di `index.html`, cari `CFG.waktu` (materi 15 detik, info awal 5 detik, soal 15 detik, jeda 5 detik).
- Kode guru ada di `index.html`, cari `pinGuru` (saat ini `2205`).
- Setiap kali `index.html` diubah, buka `sw.js` dan naikkan angka versi, misalnya `eco-champ-v4` jadi `eco-champ-v5`, supaya HP mengambil versi terbaru.

## Game log guru
- Di layar judul, klik **Halaman Guru**, atau buka link game dengan akhiran `#guru`. Masukkan kode guru (`2205`).
- Setiap permainan punya ID sendiri, jadi data anak tidak saling menimpa walaupun kodenya sama.
- Guru bisa **Lihat** detail tiap anak, **Hapus** satu anak, **Hapus semua**, dan **Salin CSV semua** (bisa ditempel ke Excel/Google Sheets).
- Semua data tersimpan otomatis di perangkat tempat anak bermain, **tanpa perlu internet**.

## Main offline dan mengumpulkan game log tanpa internet
1. Buka link game sekali saat ada internet (sebaiknya pasang sebagai aplikasi). Setelah itu game bisa dimainkan tanpa internet.
2. Kalau semua anak main bergantian di **satu HP/tablet/laptop**, semua game log langsung ada di Halaman Guru perangkat itu.
3. Kalau anak main di **HP yang berbeda-beda**:
   - Di HP anak: buka **Halaman Guru** → masukkan kode guru → tekan **Ekspor file game log**. Pilih Bluetooth/Nearby Share untuk mengirim ke HP guru, atau file tersimpan di folder Download.
   - Di HP guru: buka **Halaman Guru** → tekan **Impor file game log** → pilih file-file tadi (boleh beberapa sekaligus).
   - Data yang sama tidak akan dobel walaupun diimpor dua kali.
4. Bagian Google Sheets di bawah hanya tambahan (opsional) kalau ingin data terkirim otomatis saat ada internet.


## Game log semua anak (dari HP yang berbeda) ke Google Sheets
Lakukan sekali saja:
1. Buka sheets.google.com, buat spreadsheet kosong baru, beri nama `Game Log Eco Champ`.
2. Klik menu **Ekstensi** → **Apps Script**.
3. Hapus semua tulisan di kotak kode, lalu salin-tempel seluruh isi file `Code.gs`. Klik ikon **Simpan** (disket).
4. Klik **Terapkan** (Deploy) → **Deployment baru**. Klik ikon gerigi → pilih **Aplikasi web**.
5. Isi: **Jalankan sebagai: Saya**, **Yang memiliki akses: Siapa saja**. Klik **Terapkan**.
6. Kalau diminta izin, klik **Otorisasi akses**, pilih akun Google, klik **Lanjutan** → **Buka (tidak aman)** → **Izinkan**. Ini aman karena skripnya milikmu sendiri.
7. Salin **URL aplikasi web** (berakhiran `/exec`).
8. Di GitHub, buka file `index.html`, klik ikon pensil (Edit). Tekan Ctrl+F, cari `sheetUrl:''`.
9. Tempel URL di antara tanda petik, jadi seperti `sheetUrl:'https://script.google.com/macros/s/xxxx/exec',`.
10. Klik **Commit changes**. Lalu buka `sw.js`, ganti angka versi (`eco-champ-v4` jadi `eco-champ-v5`), **Commit changes**.

Setelah itu, setiap anak menjawab soal dan selesai bermain, datanya otomatis masuk ke sheet **GameLog**. Halaman Guru di perangkat mana pun akan menampilkan data semua anak, dan tombol Hapus juga menghapus data di Google Sheets. Kalau anak bermain tanpa internet, datanya dikirim otomatis saat HP tersambung lagi.

## Mengubah jadi aplikasi Android (.apk) nanti
Setelah game online di GitHub Pages, buka **pwabuilder.com**, tempel link game, lalu pilih **Package for stores → Android**. Hasilnya file aplikasi yang bisa dipasang di HP atau diunggah ke Play Store.
