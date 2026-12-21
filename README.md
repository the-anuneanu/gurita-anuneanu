# UNINUS ZISWAF Center · Prototipe UI/UX

Prototipe statis platform zakat, infak, sedekah, wakaf, dan **Bersama UNINUS** (crowdfunding) untuk UNINUS ZISWAF Center. Tayang di <https://gurita.anuneanu.com> melalui GitHub Pages.

Semua angka, nama, dan transaksi adalah **data contoh**. Pembayaran, akun donatur, dan panel amil disimulasikan di browser (localStorage).

## Menjalankan

```bash
npm ci
npm run dev      # http://localhost:4321
npm run build    # hasil di dist/
```

## Struktur

| Lokasi | Isi |
| --- | --- |
| `src/data/*.json` | Program, inisiatif, laporan, cerita, parameter zakat. Diganti API Laravel di fase backend. |
| `src/pages/` | Halaman: beranda, pilar, program, kalkulator, bayar, kuitansi, Bersama UNINUS, kemitraan, laporan, Kebaikanku, layanan mustahik, panel amil, Zakat Payroll. |
| `src/scripts/store.js` | Penyimpanan simulasi di browser. Satu-satunya tempat yang perlu diganti saat backend siap. |
| `src/styles/global.css` | Token warna (terang dan gelap), tipografi, komponen dasar. |
| `.github/workflows/deploy.yml` | Build dan deploy otomatis ke GitHub Pages setiap push. |

## Catatan isi

- Nisab zakat penghasilan 2026: Rp7.640.144 per bulan (Keputusan Ketua BAZNAS No. 15 Tahun 2026).
- Harga emas, perak, tarif fitrah, dan fidyah di `src/data/zakat.json` adalah contoh dan perlu diperbarui amil.
- Logo memakai wordmark netral sampai ada izin resmi; foto memakai bingkai kosong berlabel.
