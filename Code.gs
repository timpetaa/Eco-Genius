/**
 * Eco Genius: penerima game log untuk Google Sheets.
 *
 * Cara pakai singkat (lengkapnya di README.md):
 * 1. Buat Google Sheets baru, lalu buka Ekstensi > Apps Script.
 * 2. Hapus isi Code.gs bawaan, tempel seluruh isi file ini, lalu simpan.
 * 3. Ganti PIN di bawah (harus sama dengan TEACHER_PIN di js/config.js).
 * 4. Deploy > Deployment baru > Jenis: Aplikasi web.
 *    Jalankan sebagai: Saya. Yang memiliki akses: Siapa saja.
 * 5. Salin URL Web App (berakhiran /exec) ke SHEET_URL di js/config.js.
 */

const PIN = '2005';

const LOG_HEADERS = ['id_log', 'diterima', 'kode_peserta', 'nama_panggilan', 'karakter', 'asal',
  'mulai', 'selesai', 'durasi_detik', 'skor', 'maks', 'badge', 'misi_1', 'misi_2', 'misi_3', 'json'];
const ANS_HEADERS = ['id_log', 'kode_peserta', 'nama_panggilan', 'no', 'id_butir', 'misi', 'bloom', 'sct',
  'soal', 'jawaban_pertama', 'kunci', 'tepat', 'waktu_jawab_detik'];

function sheet_(name, headers) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    sh.appendRow(headers);
    sh.setFrozenRows(1);
  }
  return sh;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

// Menerima satu game log dari game (dikirim saat siswa selesai bermain).
function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const l = JSON.parse(e.postData.contents);
    if (!l || !l.id || !Array.isArray(l.jawaban)) return json_({ ok: false, error: 'format salah' });

    const logSheet = sheet_('Log', LOG_HEADERS);
    // Abaikan jika ID log sudah pernah diterima (misalnya terkirim dua kali).
    const ids = logSheet.getRange(1, 1, logSheet.getLastRow(), 1).getValues().flat();
    if (ids.indexOf(l.id) !== -1) return json_({ ok: true, duplikat: true });

    const m = l.misi || [];
    const misi = i => (m[i] ? m[i].benar + '/' + m[i].jumlah : '');
    logSheet.appendRow([l.id, new Date(), l.kode || '', l.nama || '', l.karakter || '', l.asal || '',
      new Date(l.mulai), new Date(l.selesai), l.durasi, l.skor, l.maks, l.badge,
      misi(0), misi(1), misi(2), JSON.stringify(l)]);

    const ansSheet = sheet_('Jawaban', ANS_HEADERS);
    const rows = l.jawaban.map(j => [l.id, l.kode || '', l.nama || '', j.no, j.id, j.misi, j.bloom, j.sct,
      j.soal, j.dipilih, j.kunci, j.tepat ? 1 : 0, j.detik]);
    if (rows.length) ansSheet.getRange(ansSheet.getLastRow() + 1, 1, rows.length, ANS_HEADERS.length).setValues(rows);

    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

// Dipakai Halaman Guru untuk membaca semua game log. Wajib menyertakan PIN.
function doGet(e) {
  if (!e.parameter || e.parameter.pin !== PIN) return json_({ ok: false, error: 'PIN salah' });
  const sh = sheet_('Log', LOG_HEADERS);
  const last = sh.getLastRow();
  if (last < 2) return json_({ ok: true, logs: [] });
  const col = LOG_HEADERS.indexOf('json') + 1;
  const logs = sh.getRange(2, col, last - 1, 1).getValues()
    .map(r => { try { return JSON.parse(r[0]); } catch (x) { return null; } })
    .filter(Boolean);
  return json_({ ok: true, logs: logs });
}
