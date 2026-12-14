// Pengaturan Eco Genius. Ubah nilai di bawah ini sesuai kebutuhan.
window.ECO_CONFIG = {
  // Alamat database game log online (Firebase Realtime Database).
  // Game log disimpan di HP dulu, lalu otomatis diunggah ke sini setiap kali HP tersambung internet.
  // Biarkan kosong ('') jika game log cukup disimpan di perangkat saja.
  FIREBASE_URL: 'https://eco-champ-gamelog-default-rtdb.asia-southeast1.firebasedatabase.app/ecogenius',

  // PIN/kode guru untuk membuka Halaman Guru dan game log di akhir permainan. Kosongkan ('') jika tidak ingin memakai PIN.
  TEACHER_PIN: '2005',

  // Pengaturan waktu (dalam detik).
  WAKTU: {
    MATERI: 15,       // waktu baca minimal kartu materi sebelum tombol Lanjut ke Soal bisa diklik
    SOAL: 10,         // waktu menjawab setiap soal
    UMPAN_BALIK: 6,   // waktu baca minimal penjelasan jawaban sebelum tombol Lanjut bisa diklik
    BACA: 5           // tombol Lanjut di layar pembuka baru bisa diklik setelah sekian detik
  }
};
