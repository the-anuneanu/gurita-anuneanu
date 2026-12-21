# Sistem desain Gurita / UNINUS ZISWAF Center

Dokumen ini adalah acuan untuk tampilan, perilaku, dan bahasa antarmuka. Semua nilai dasar ada di
`src/styles/global.css` (bagian *Design tokens*). Jangan menulis warna, ukuran huruf, atau sudut
secara langsung di halaman. Gunakan token.

## 1. Hasil audit (21 Desember 2026)

| Area | Temuan | Tindakan |
|---|---|---|
| Navigasi | Menu atas sempat ganda (menu utama + bilah kanal). | Satu menu: Bersama UNINUS, Zakat, Infak, Sedekah, Wakaf, Laporan. Jejak halaman (breadcrumb) menampilkan halaman aktif. |
| Beranda | Lima bagian memakai kartu identik, sehingga terasa seperti templat dan tidak membedakan cara orang memberi. | Setiap bagian disusun menurut fungsinya: Bersama (progres dan tenggat), Zakat (hitung dulu, lalu salurkan), Infak dan Sedekah (daftar ringkas, bisa rutin), Wakaf (dana abadi + harga per unit), Laporan (angka dengan konteks). |
| Klaim | Ada klaim tanpa dasar: "Amil resmi", "Tanpa biaya admin", "Selesai kurang dari satu menit". | Diganti fakta cara kerja sistem. Status UPZ ditulis apa adanya: pengajuan kemitraan dengan BAZNAS sedang diproses. Kebijakan biaya menunggu payment gateway. |
| Warna | Hijau tua dan latar krem membuat kesan berat dan redup. | Latar putih, hijau primer lebih segar, kunyit sebagai warna sekunder untuk penanda waktu. |
| Komponen | Tombol berbentuk kapsul, bayangan dan blur di header, pola arsir di bingkai foto, animasi progres. | Sudut kecil dan seragam, header solid, bingkai foto polos, progres statis. |
| Formulir | Validasi hanya lewat toast "Lengkapi isian yang wajib" tanpa menunjuk isian yang salah. | Pesan di bawah isian, ringkasan di atas formulir, label "Opsional" otomatis, validasi nomor WhatsApp. |
| Aksesibilitas | Teks abu-abu kecil mendekati batas kontras. Fokus memakai warna emas. | Semua pasangan teks lolos WCAG 2.2 AA (lihat tabel kontras). Fokus biru 2 px. Progres punya `role="progressbar"`. |

Fitur yang dipertahankan tanpa perubahan perilaku: alur bayar 3 langkah, kuitansi dan sertifikat
wakaf, kalkulator zakat, Bersama UNINUS (daftar, detail, ajukan), Kebaikanku, ajukan dan lacak
bantuan, panel amil (verifikasi, moderasi, status bantuan, penyaluran), laporan dan unduh CSV,
Zakat Payroll, kemitraan. Semua URL tetap sama.

## 2. Arah desain

**Manusiawi, cerah, jelas, tertata, yakin, dapat dipercaya.**

- Hijau UNINUS tetap menjadi identitas, tetapi lebih segar agar tidak terasa muram.
- Judul memakai serif (Source Serif 4) untuk kesan editorial dan tenang. Isi dan angka memakai Plus Jakarta Sans.
- Setiap elemen harus punya fungsi. Tidak ada ilustrasi pengganti, gradien, atau ikon hiasan.
- Angka selalu disertai konteks: periode, pembanding, atau satuan.

## 3. Token

### Warna (mode terang)

| Token | Nilai | Pemakaian |
|---|---|---|
| `--paper` / `--surface` | #ffffff | Latar halaman dan kartu |
| `--sunken` | #f2f5f3 | Pita, kepala halaman, area kerja |
| `--ink` | #13201a | Teks utama |
| `--ink-2` | #47534d | Teks pendukung |
| `--ink-3` | #66716b | Metadata |
| `--green` | #0a7a4c | Tombol utama, progres, status terpilih |
| `--green-text` | #08683f | Tautan dan teks hijau |
| `--gold` / `--gold-text` | #f2a614 / #8a5200 | Penanda waktu ("berakhir 10 hari lagi"), pita prototipe |
| `--good` `--warn` `--bad` `--info` | #187a47, #8f5600, #b3261e, #1a5fbf | Status berhasil, perhatian, gagal, informasi |
| `--focus` | #1a5fbf | Cincin fokus keyboard |

Mode gelap memiliki padanan untuk setiap token.

### Kontras (diukur)

| Pasangan | Rasio |
|---|---|
| Teks pendukung di atas putih | 8,0 : 1 |
| Metadata di atas putih / pita | 5,1 : 1 / 4,6 : 1 |
| Teks putih di tombol hijau | 5,4 : 1 |
| Tautan hijau di atas putih | 6,9 : 1 |
| Teks kunyit di latar kunyit muda | 5,8 : 1 |
| Merah galat di atas putih | 6,5 : 1 |
| Mode gelap, metadata di kartu | 5,4 : 1 |

### Tipografi

| Token | Ukuran | Pemakaian |
|---|---|---|
| `--fs-h1` | 30–44 px | Satu per halaman |
| `--fs-h2` | 24–30 px | Judul bagian |
| `--fs-h3` | 18 px | Judul kartu atau kelompok |
| `--fs-lg` | 18 px | Pengantar |
| `--fs-md` | 16 px | Isi |
| `--fs-sm` | 14 px | Keterangan, label |
| `--fs-xs` | 13 px | Metadata. Tidak ada teks di bawah 13 px. |

Ketebalan: 400 isi, 600 judul serif, 650 label dan tombol, 700 judul kartu dan angka utama. Angka memakai `.num` (tabular).

### Jarak, sudut, bayangan

- Jarak kelipatan 4: `--s-1` 4 px sampai `--s-8` 64 px. Jarak antarbagian beranda `--s-7` (48 px).
- Sudut: `--r` 10 px (kartu), `--r-sm` 6 px (tombol, input, chip), `--r-xs` 4 px (label status). Lingkaran hanya untuk penanda langkah dan avatar.
- Bayangan hanya `--shadow-pop` untuk elemen melayang (toast). Kartu dibedakan dengan garis, bukan bayangan.

## 4. Komponen

| Komponen | Kelas | Aturan |
|---|---|---|
| Tombol | `.btn` + `.btn-primary` / `.btn-outline` / `.btn-ghost` / `.btn-danger`, ukuran `.btn-sm`, lebar `.btn-block` | Satu tombol utama per area. Tinggi minimal 44 px (38 px untuk `.btn-sm` di dalam baris). `.is-busy` menampilkan indikator saat proses berjalan. |
| Nominal cepat | `QuickGive.astro` | Dua atau tiga nominal, lebar sama, menuju `/bayar` dengan nominal terisi. |
| Label status | `.tag` + `-green` / `-gold` / `-warn` / `-bad` / `-info` | Selalu berisi teks, bukan hanya warna. |
| Input | `.field` > `.label` + `.input` / `.select` / `.textarea` + `.hint` | Wajib secara bawaan. Isian tidak wajib otomatis diberi "Opsional" oleh `initForm()`. |
| Validasi | `initForm(form)`, `validateForm(form)`, `setError(el, pesan)` di `src/scripts/shell.js` | Pesan menjelaskan apa yang perlu dilakukan, ditampilkan di bawah isian dan dirangkum di atas formulir. |
| Pilihan segmen | `.seg` | Untuk 2–4 pilihan yang saling meniadakan. |
| Chip | `.chip` (`aria-pressed`) | Untuk nominal dan pilihan cepat. |
| Kartu | `.card`, `.card-pad` | Garis 1 px, tanpa bayangan. |
| Bingkai foto | `Frame.astro` | Tempat foto asli. Polos dengan keterangan "Foto dokumentasi". |
| Progres | `.progress > i` + `role="progressbar"` | Selalu disertai angka terkumpul dan target. |
| Tabel | `.table` dalam `.table-wrap` | Angka rata kanan (`.r`). Kepala tabel berlatar `--sunken`. Kosong: `.empty`. |
| Kotak info | `.note` + `.green` / `.gold` / `.info` | Untuk penjelasan, bukan promosi. |
| Toast | `toast(pesan)` | Konfirmasi singkat setelah tindakan berhasil. Galat formulir tidak memakai toast. |

## 5. Bahasa

- Bahasa Indonesia yang wajar dan langsung. Istilah Inggris hanya di halaman Kemitraan dan pada nama program resmi dari blueprint.
- Pesan galat menyebut apa yang salah dan apa langkah berikutnya, misalnya "Nomor WhatsApp minimal 9 digit, contoh 0812 3456 7890."
- Diksi: inisiatif (bukan kampanye), inisiator, kontributor. Zakat tidak disebut investasi sosial.
- Tidak menulis klaim, angka, atau testimoni yang tidak ada dasarnya. Data prototipe selalu ditandai "data contoh".

## 6. Gerak

Hanya transisi warna 120 ms pada hover dan tekanan tombol 1 px. Tidak ada animasi berulang, paralaks, atau objek melayang. `prefers-reduced-motion` mematikan semua transisi.
