// Pengaturan Eco Genius. Ubah nilai di bawah ini sesuai kebutuhan.
window.ECO_CONFIG = {
  // URL Web App Google Apps Script (lihat README bagian "Menyimpan game log ke Google Sheets").
  // Biarkan kosong ('') jika game log cukup disimpan di perangkat saja.
  SHEET_URL: 'https://script.google.com/macros/s/AKfycbxwKKrGpvxWQbWlLH0ExZhiqON_Q2Fg0Y-MtRxk-BWZK65E-zJ-5da9z6rfu3Ep5j9_DQ/exec',

  // PIN/kode guru untuk membuka Halaman Guru dan game log di akhir permainan. Kosongkan ('') jika tidak ingin memakai PIN.
  // Jika memakai Google Sheets, PIN ini harus sama dengan PIN di Code.gs.
  TEACHER_PIN: '2005',

  // Pengaturan waktu (dalam detik).
  WAKTU: {
    MATERI: 15,       // waktu baca minimal kartu materi sebelum tombol Lanjut ke Soal bisa diklik
    SOAL: 10,         // waktu menjawab setiap soal
    UMPAN_BALIK: 6,   // waktu baca minimal penjelasan jawaban sebelum tombol Lanjut bisa diklik
    BACA: 5           // tombol Lanjut di layar pembuka baru bisa diklik setelah sekian detik
  }
};
