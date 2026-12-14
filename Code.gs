/**
 * Eco Champ!: penyimpan game log semua pemain di Google Sheets.
 * Cara pasang ada di README.md (bagian "Game log semua anak").
 * PIN harus sama dengan pinGuru di index.html.
 */
const PIN = '2205';
const HEAD = ['id', 'diperbarui', 'kode', 'nama', 'asal', 'karakter', 'mulai', 'status', 'poin', 'gelar',
  'waktu_bermain_detik', '1A', '2A', '3A', '4A', '5A', '6A', '7A', '8A', '9A', '10A', 'json'];
const SOAL = ['1A', '2A', '3A', '4A', '5A', '6A', '7A', '8A', '9A', '10A'];

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName('GameLog');
  if (!sh) { sh = ss.insertSheet('GameLog'); sh.appendRow(HEAD); sh.setFrozenRows(1); }
  return sh;
}
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function rowOf_(sh, id) {
  const n = sh.getLastRow(); if (n < 2) return -1;
  const ids = sh.getRange(2, 1, n - 1, 1).getValues().flat();
  const i = ids.indexOf(id); return i < 0 ? -1 : i + 2;
}

// Game mengirim data pemain setiap selesai menjawab soal dan saat tamat.
function doPost(e) {
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    const b = JSON.parse(e.postData.contents);
    const d = b && b.data; if (!d || !d.uid) return json_({ ok: false, error: 'format salah' });
    const sh = sheet_();
    const jaw = SOAL.map(id => {
      const a = d.ans && d.ans[id]; if (!a) return '';
      return (a === 'T' ? 'waktu habis' : a) + (d.ok && d.ok[id] === 1 ? ' (1)' : ' (0)');
    });
    const row = [d.uid, new Date(), d.kode || '', d.nama || '', d.asal || '', d.char || '',
      d.t0 ? new Date(d.t0) : '', d.done ? 'selesai' : 'belum selesai (' + d.ci + ')', d.poin, d.gelar,
      d.play].concat(jaw, [JSON.stringify(d)]);
    const r = rowOf_(sh, d.uid);
    if (r > 0) sh.getRange(r, 1, 1, row.length).setValues([row]); else sh.appendRow(row);
    return json_({ ok: true });
  } catch (err) { return json_({ ok: false, error: String(err) }); }
  finally { lock.releaseLock(); }
}

// Halaman Guru: aksi=daftar (lihat semua) atau aksi=hapus&id=ID1,ID2. Wajib PIN.
function doGet(e) {
  const p = e.parameter || {};
  if (p.pin !== PIN) return json_({ ok: false, error: 'PIN salah' });
  const sh = sheet_();
  if (p.aksi === 'hapus') {
    const lock = LockService.getScriptLock(); lock.waitLock(20000);
    try {
      String(p.id || '').split(',').filter(String).forEach(id => { const r = rowOf_(sh, id); if (r > 0) sh.deleteRow(r); });
      return json_({ ok: true });
    } finally { lock.releaseLock(); }
  }
  const n = sh.getLastRow(); if (n < 2) return json_({ ok: true, logs: [] });
  const c = HEAD.indexOf('json') + 1;
  const logs = sh.getRange(2, c, n - 1, 1).getValues()
    .map(r => { try { return JSON.parse(r[0]); } catch (x) { return null; } }).filter(Boolean);
  return json_({ ok: true, logs: logs });
}
