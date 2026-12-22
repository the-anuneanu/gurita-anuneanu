const rp = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 });
const num = new Intl.NumberFormat('id-ID');

export const rupiah = (n) => rp.format(Math.round(n || 0)).replace(/\s/g, '').replace('Rp', 'Rp');
export const angka = (n) => num.format(Math.round(n || 0));
export const singkat = (n) => {
  if (n >= 1e9) return `Rp${(n / 1e9).toLocaleString('id-ID', { maximumFractionDigits: 2 })} M`;
  if (n >= 1e6) return `Rp${(n / 1e6).toLocaleString('id-ID', { maximumFractionDigits: 1 })} jt`;
  if (n >= 1e3) return `Rp${(n / 1e3).toLocaleString('id-ID', { maximumFractionDigits: 0 })} rb`;
  return rupiah(n);
};
export const persen = (a, b) => (b ? Math.min(100, Math.round((a / b) * 100)) : 0);

const bulan = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
export const namaBulan = (i) => bulan[i];
// Tanggal ditampilkan menurut WIB, di mana pun kode dijalankan (build di server UTC atau di browser).
const wib = (iso) => new Date(new Date(iso + (iso.length === 10 ? 'T00:00:00+07:00' : '')).getTime() + 7 * 36e5);
export const tanggal = (iso) => {
  const d = wib(iso);
  return `${d.getUTCDate()} ${bulan[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
};
export const tanggalPendek = (iso) => {
  const d = wib(iso);
  return `${d.getUTCDate()} ${bulan[d.getUTCMonth()].slice(0, 3)}`;
};
// Tanggal acuan prototipe, supaya angka "sisa hari" konsisten saat demo.
export const HARI_INI = '2026-12-21';
export const sisaHari = (iso) => Math.max(0, Math.ceil((new Date(iso) - new Date(HARI_INI)) / 864e5));
