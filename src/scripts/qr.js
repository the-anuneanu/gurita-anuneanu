// Gambar mirip QR untuk simulasi. Bukan QR yang bisa dipindai.
export function fakeQR(seed, size = 29) {
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  const rnd = () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909)) >>> 0) / 4294967296;
  const cells = [];
  const finder = (x, y) => {
    for (let i = 0; i < 7; i++) for (let j = 0; j < 7; j++) {
      const edge = i === 0 || i === 6 || j === 0 || j === 6;
      const core = i >= 2 && i <= 4 && j >= 2 && j <= 4;
      if (edge || core) cells.push([x + i, y + j]);
    }
  };
  const inFinder = (x, y) => (x < 8 && y < 8) || (x > size - 9 && y < 8) || (x < 8 && y > size - 9);
  for (let x = 0; x < size; x++) for (let y = 0; y < size; y++) if (!inFinder(x, y) && rnd() > 0.52) cells.push([x, y]);
  finder(0, 0); finder(size - 7, 0); finder(0, size - 7);
  const rects = cells.map(([x, y]) => `<rect x="${x}" y="${y}" width="1" height="1"/>`).join('');
  return `<svg viewBox="-2 -2 ${size + 4} ${size + 4}" width="100%" height="100%" shape-rendering="crispEdges" role="img" aria-label="Kode QRIS simulasi"><rect x="-2" y="-2" width="${size + 4}" height="${size + 4}" fill="#fff"/><g fill="#111">${rects}</g></svg>`;
}
