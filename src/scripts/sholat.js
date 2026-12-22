/*
  Jadwal sholat dihitung di browser, tanpa layanan luar.
  Metode Kemenag RI: Subuh 20°, Isya 18°, Ashar mazhab Syafi'i (bayangan 1x), ihtiyat 2 menit.
  Lokasi bawaan: Bandung (kampus UNINUS).
*/
const LOKASI = { nama: 'Bandung', lat: -6.9175, lng: 107.6191, tz: 7 };
const IHTIYAT = 2 / 60;

const rad = (d) => (d * Math.PI) / 180;
const deg = (r) => (r * 180) / Math.PI;
const fix = (a, b) => { a -= b * Math.floor(a / b); return a < 0 ? a + b : a; };

function julian(y, m, d) {
  if (m <= 2) { y -= 1; m += 12; }
  const A = Math.floor(y / 100);
  const B = 2 - A + Math.floor(A / 4);
  return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + B - 1524.5;
}

function sun(jd) {
  const D = jd - 2451545.0;
  const g = fix(357.529 + 0.98560028 * D, 360);
  const q = fix(280.459 + 0.98564736 * D, 360);
  const L = fix(q + 1.915 * Math.sin(rad(g)) + 0.02 * Math.sin(rad(2 * g)), 360);
  const e = 23.439 - 0.00000036 * D;
  const RA = fix(deg(Math.atan2(Math.cos(rad(e)) * Math.sin(rad(L)), Math.cos(rad(L)))) / 15, 24);
  return { decl: deg(Math.asin(Math.sin(rad(e)) * Math.sin(rad(L)))), eqt: q / 15 - RA };
}

export function jadwal(date = new Date(), loc = LOKASI) {
  // Tanggal kalender di zona lokasi
  const local = new Date(date.getTime() + loc.tz * 36e5);
  const jd = julian(local.getUTCFullYear(), local.getUTCMonth() + 1, local.getUTCDate()) - loc.lng / 360;
  const noon = (t) => fix(12 - sun(jd + t / 24).eqt, 24);
  const angleTime = (angle, t, before) => {
    const { decl } = sun(jd + t / 24);
    const x = (-Math.sin(rad(angle)) - Math.sin(rad(decl)) * Math.sin(rad(loc.lat))) / (Math.cos(rad(decl)) * Math.cos(rad(loc.lat)));
    const T = deg(Math.acos(Math.max(-1, Math.min(1, x)))) / 15;
    return noon(t) + (before ? -T : T);
  };
  const asrTime = (t) => {
    const { decl } = sun(jd + t / 24);
    const angle = -deg(Math.atan(1 / (1 + Math.tan(rad(Math.abs(loc.lat - decl))))));
    return angleTime(angle, t, false);
  };
  // Dua putaran agar posisi matahari dihitung pada jam yang mendekati
  let t = { subuh: 5, terbit: 6, dzuhur: 12, ashar: 13, maghrib: 18, isya: 18 };
  for (let i = 0; i < 2; i++) {
    t = {
      subuh: angleTime(20, t.subuh, true),
      terbit: angleTime(0.833, t.terbit, true),
      dzuhur: noon(t.dzuhur),
      ashar: asrTime(t.ashar),
      maghrib: angleTime(0.833, t.maghrib, false),
      isya: angleTime(18, t.isya, false),
    };
  }
  const shift = loc.tz - loc.lng / 15;
  const out = {};
  for (const [k, v] of Object.entries(t)) out[k] = v + shift + (k === 'terbit' ? -IHTIYAT : IHTIYAT);
  out.imsak = out.subuh - 10 / 60;
  return out;
}

export const jam = (h) => {
  const m = Math.round(fix(h, 24) * 60);
  return `${String(Math.floor(m / 60) % 24).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
};

export function initSholat() {
  const bar = document.getElementById('sholat');
  if (!bar) return;
  const render = () => {
    const now = new Date();
    const j = jadwal(now);
    const local = new Date(now.getTime() + LOKASI.tz * 36e5);
    const nowH = local.getUTCHours() + local.getUTCMinutes() / 60;
    const urut = ['subuh', 'dzuhur', 'ashar', 'maghrib', 'isya'];
    const next = urut.find((k) => j[k] > nowH) || 'subuh';
    bar.querySelectorAll('[data-w]').forEach((el) => {
      const k = el.dataset.w;
      el.querySelector('time').textContent = jam(j[k]);
      el.classList.toggle('is-next', k === next);
      if (k === next) el.setAttribute('aria-current', 'time'); else el.removeAttribute('aria-current');
    });
    const tgl = bar.querySelector('[data-tanggal]');
    if (tgl) tgl.textContent = new Intl.DateTimeFormat('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Jakarta' }).format(now);
  };
  render();
  setInterval(render, 60 * 1000);
}
