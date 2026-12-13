// Pengaturan Eco Genius. Ubah nilai di bawah ini sesuai kebutuhan.
window.ECO_CONFIG = {
  // URL Web App Google Apps Script (lihat README bagian "Menyimpan game log ke Google Sheets").
  // Biarkan kosong ('') jika game log cukup disimpan di perangkat saja.
  SHEET_URL: '',

  // PIN untuk membuka Halaman Guru. Kosongkan ('') jika tidak ingin memakai PIN.
  // Jika memakai Google Sheets, PIN ini harus sama dengan PIN di Code.gs.
  TEACHER_PIN: '1234',

  // Pengaturan waktu (dalam detik).
  WAKTU: {
    MATERI_MIN: 15,   // kartu materi terpendek tampil selama ini
    MATERI_MAKS: 20,  // kartu materi terpanjang tampil selama ini
    SOAL: 10,         // waktu menjawab setiap soal
    UMPAN_BALIK: 6    // lama penjelasan jawaban tampil sebelum lanjut otomatis
  }
};
