/*
  Menyiapkan foto situs.
  Daftar foto ada di foto-sumber/daftar.json:
    { "<kunci>": { "file": "nama.jpg" | "url": "<URL raw images.unsplash.com>", "alt": "...", "credit": "...", "ilustrasi": true, "pos": "50% 30%" } }
  - "file": foto asli UNINUS di folder foto-sumber/.
  - "url": alamat raw foto Unsplash (lisensi Unsplash, bebas pakai). Wajib "ilustrasi": true.
  Hasil: public/foto/<kunci>-800.webp dan -1600.webp, serta src/data/foto.json.
  Jalankan: node scripts/foto.mjs
*/
import fs from 'node:fs/promises';
import sharp from 'sharp';

const daftar = JSON.parse(await fs.readFile('foto-sumber/daftar.json', 'utf8'));
await fs.mkdir('public/foto', { recursive: true });
const manifest = {};

for (const [key, d] of Object.entries(daftar)) {
  let buf;
  if (d.file) buf = await fs.readFile(`foto-sumber/${d.file}`);
  else if (d.url) {
    const u = new URL(d.url);
    u.searchParams.set('w', '2000'); u.searchParams.set('q', '85'); u.searchParams.set('fm', 'jpg');
    const res = await fetch(u);
    if (!res.ok) { console.error(`Gagal mengunduh ${key}: HTTP ${res.status}`); continue; }
    buf = Buffer.from(await res.arrayBuffer());
  } else continue;
  for (const w of [800, 1600]) {
    await sharp(buf).rotate().resize({ width: w, withoutEnlargement: true }).webp({ quality: w === 800 ? 72 : 68 }).toFile(`public/foto/${key}-${w}.webp`);
  }
  manifest[key] = { alt: d.alt, ...(d.credit && { credit: d.credit }), ...(d.profil && { profil: d.profil }), ...(d.halaman && { halaman: d.halaman }), ...(d.ilustrasi && { ilustrasi: true }), ...(d.pos && { pos: d.pos }) };
  console.log('ok', key);
}
await fs.writeFile('src/data/foto.json', JSON.stringify(manifest, null, 2) + '\n');
