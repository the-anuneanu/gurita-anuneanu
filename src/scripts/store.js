// Penyimpanan prototipe di browser (localStorage).
// Di fase backend, setiap fungsi di sini diganti panggilan API Laravel tanpa mengubah tampilan.

const KEY = 'zw-data-v1';

const blank = () => ({ tx: [], rutin: [], bantuan: [], inisiatif: [], penyaluran: [], verified: {}, keahlian: [], payroll: null, user: null });

export function load() {
  try {
    return { ...blank(), ...JSON.parse(localStorage.getItem(KEY) || '{}') };
  } catch {
    return blank();
  }
}

export function save(d) {
  localStorage.setItem(KEY, JSON.stringify(d));
}

export function update(fn) {
  const d = load();
  fn(d);
  save(d);
  return d;
}

const rand = (n) => Array.from({ length: n }, () => '23456789ABCDEFGHJKLMNPQRSTUVWXYZ'[Math.floor(Math.random() * 32)]).join('');

export function newId(prefix = 'ZW') {
  const d = new Date();
  const yymm = String(d.getFullYear()).slice(2) + String(d.getMonth() + 1).padStart(2, '0');
  return `${prefix}-${yymm}-${rand(5)}`;
}

export function addTx(tx) {
  const rec = { id: newId('ZW'), waktu: new Date().toISOString(), status: 'berhasil', ...tx };
  update((d) => {
    d.tx.unshift(rec);
    if (tx.rutin) {
      d.rutin.unshift({ id: newId('RT'), program: tx.program, nominal: tx.nominal, akad: tx.akad, frekuensi: tx.frekuensi || 'bulanan', mulai: rec.waktu, aktif: true });
    }
  });
  return rec;
}

export function getTx(id) {
  return load().tx.find((t) => t.id === id);
}

export function addBantuan(b) {
  const rec = { tiket: newId('BNT'), waktu: new Date().toISOString(), status: 0, ...b };
  update((d) => d.bantuan.unshift(rec));
  return rec;
}

export function addInisiatif(i) {
  const rec = { id: newId('INS'), waktu: new Date().toISOString(), status: 'menunggu', terkumpul: 0, kontributor: 0, ...i };
  update((d) => d.inisiatif.unshift(rec));
  return rec;
}

export const STATUS_BANTUAN = ['Diterima', 'Diverifikasi', 'Disurvei', 'Disetujui', 'Disalurkan'];

export function seedDemo(programs) {
  const now = Date.now();
  const day = 864e5;
  const mk = (daysAgo, program, akad, nominal, extra = {}) => ({
    id: newId('ZW'), waktu: new Date(now - daysAgo * day).toISOString(), status: 'berhasil',
    program, akad, nominal, nama: 'Hamba Allah', metode: 'QRIS', ...extra,
  });
  update((d) => {
    d.user = d.user || { nama: 'Dr. Siti Rahmawati (contoh)', peran: 'Dosen FKIP' };
    d.tx = [
      mk(2, 'zakat-umum', 'zakat', 312500, { jenis: 'penghasilan', nama: 'Siti Rahmawati' }),
      mk(9, 'wakaf-kursi-kuliah', 'wakaf', 450000, { inisiatif: 'angkatan-2010-wakaf-kursi', nama: 'Siti Rahmawati' }),
      mk(14, 'jumat-berkah', 'sedekah', 10000, { anonim: true }),
      mk(33, 'zakat-umum', 'zakat', 312500, { jenis: 'penghasilan', nama: 'Siti Rahmawati' }),
      mk(40, 'education-endowment', 'wakaf', 1000000, { nama: 'Siti Rahmawati' }),
      mk(63, 'zakat-umum', 'zakat', 312500, { jenis: 'penghasilan', nama: 'Siti Rahmawati' }),
      ...d.tx,
    ];
    if (!d.rutin.length) {
      d.rutin = [
        { id: newId('RT'), program: 'zakat-umum', akad: 'zakat', nominal: 312500, frekuensi: 'bulanan', mulai: new Date(now - 63 * day).toISOString(), aktif: true },
        { id: newId('RT'), program: 'jumat-berkah', akad: 'sedekah', nominal: 10000, frekuensi: 'mingguan', mulai: new Date(now - 14 * day).toISOString(), aktif: true },
      ];
    }
  });
}

export function rupiah(n) {
  return 'Rp' + Math.round(n || 0).toLocaleString('id-ID');
}

export function tgl(iso) {
  return new Date(iso).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
}

export function jam(iso) {
  return new Date(iso).toLocaleString('id-ID', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
}

export function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
