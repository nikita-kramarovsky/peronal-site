import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '../..');
const outDir = path.join(projectRoot, 'public', 'posts', 'llm-speed-cost-accuracy');
fs.mkdirSync(outDir, { recursive: true });

// Title-free by design. A record of text feeds one decision (a diamond with a ?), fanning out to three
// extraction techniques: one pass (the default), chunk, or split. No branch labels; the box names and
// colors carry it. Condensed, centered composition.
const BG = '#0d1b2e';
const GRID = 'rgba(120,170,210,0.05)';
const NODE = '#132639';
const MUTED = '#5f7d99';
const LINE = '#5b7a99';
const TEXT = '#e6edf3';
const TEAL = '#5ac8e0';
const GREEN = '#4ade9e';
const AMBER = '#efb04d';
const SANS = "Arial, Helvetica, sans-serif";
const MONO = "'Courier New', ui-monospace, monospace";

function grid(w, h, step = 50) {
  let s = '';
  for (let x = step; x < w; x += step) s += `<line x1="${x}" y1="0" x2="${x}" y2="${h}" stroke="${GRID}" stroke-width="1"/>`;
  for (let y = step; y < h; y += step) s += `<line x1="0" y1="${y}" x2="${w}" y2="${y}" stroke="${GRID}" stroke-width="1"/>`;
  return s;
}
function corners(w, h, inset = 24, len = 26) {
  const L = (x, y, dx, dy) => `<path d="M ${x + dx * len} ${y} L ${x} ${y} L ${x} ${y + dy * len}" stroke="${TEAL}" stroke-opacity="0.5" stroke-width="2" fill="none"/>`;
  return L(inset, inset, 1, 1) + L(w - inset, inset, -1, 1) + L(inset, h - inset, 1, -1) + L(w - inset, h - inset, -1, -1);
}
function doc(x, y, w, h, label, nlines = 4) {
  const pad = 18;
  const widths = [0.74, 0.92, 0.58, 0.86, 0.5];
  let lines = '';
  for (let i = 0; i < nlines; i++) {
    const wr = widths[i % widths.length];
    lines += `<rect x="${x + pad}" y="${y + pad + i * 17}" width="${(w - 2 * pad) * wr}" height="6.5" rx="3" fill="${MUTED}"/>`;
  }
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${NODE}" stroke="${LINE}" stroke-width="2.5"/>` +
    lines +
    `<text x="${x + w / 2}" y="${y + h - 15}" font-family="${MONO}" font-size="14" letter-spacing="0.5" fill="${TEAL}" text-anchor="middle">${label}</text>`;
}
function box(x, y, w, h, stroke, label, sub, sw = 3, labelSize = 26) {
  const cx = x + w / 2, cy = y + h / 2;
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${NODE}" stroke="${stroke}" stroke-width="${sw}"/>` +
    `<text x="${cx}" y="${cy - 3}" font-family="${SANS}" font-size="${labelSize}" font-weight="700" letter-spacing="1" fill="${TEXT}" text-anchor="middle">${label}</text>` +
    `<text x="${cx}" y="${cy + 22}" font-family="${MONO}" font-size="14" fill="${stroke}" text-anchor="middle">${sub}</text>`;
}
function diamondQ(cx, cy, hw, hh, qs = 72) {
  const pts = `${cx},${cy - hh} ${cx + hw},${cy} ${cx},${cy + hh} ${cx - hw},${cy}`;
  return `<polygon points="${pts}" fill="${NODE}" stroke="${TEAL}" stroke-width="3.5"/>` +
    `<text x="${cx}" y="${cy + qs * 0.34}" font-family="${SANS}" font-size="${qs}" font-weight="700" fill="${TEAL}" text-anchor="middle">?</text>`;
}
function arrow(x1, y1, x2, y2, color = LINE) {
  const a = Math.atan2(y2 - y1, x2 - x1), hl = 12, hw = 7;
  const bx = x2 - hl * Math.cos(a), by = y2 - hl * Math.sin(a);
  const px = Math.cos(a + Math.PI / 2), py = Math.sin(a + Math.PI / 2);
  return `<line x1="${x1}" y1="${y1}" x2="${bx}" y2="${by}" stroke="${color}" stroke-width="3"/>` +
    `<polygon points="${bx + hw * px},${by + hw * py} ${bx - hw * px},${by - hw * py} ${x2},${y2}" fill="${color}"/>`;
}

// ---------------- HEADER (1600x440): condensed, centered. record -> ? -> three techniques ----------------
async function createHeader() {
  const w = 1600, h = 440;
  const DOC = { x: 300, y: 156, w: 176, h: 128 };
  const D = { cx: 636, cy: 220, hw: 86, hh: 86 };
  const bx = 880, bw = 420;
  const CHUNK = { x: bx, y: 50, w: bw, h: 92 };
  const ONE = { x: bx, y: 168, w: bw, h: 104 };
  const SPLIT = { x: bx, y: 298, w: bw, h: 92 };

  const svg = `
  <svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">
    <rect width="${w}" height="${h}" fill="${BG}"/>
    ${grid(w, h)}
    ${corners(w, h)}

    ${arrow(DOC.x + DOC.w, D.cy, D.cx - D.hw, D.cy)}
    ${arrow(679, 177, bx, CHUNK.y + CHUNK.h / 2, GREEN)}
    ${arrow(D.cx + D.hw, D.cy, bx, ONE.y + ONE.h / 2, TEAL)}
    ${arrow(679, 263, bx, SPLIT.y + SPLIT.h / 2, AMBER)}

    ${doc(DOC.x, DOC.y, DOC.w, DOC.h, 'one record', 4)}
    ${diamondQ(D.cx, D.cy, D.hw, D.hh, 74)}
    ${box(CHUNK.x, CHUNK.y, CHUNK.w, CHUNK.h, GREEN, 'CHUNK', 'slice the record')}
    ${box(ONE.x, ONE.y, ONE.w, ONE.h, TEAL, 'ONE PASS', 'default · cheapest · 1 call', 4, 29)}
    ${box(SPLIT.x, SPLIT.y, SPLIT.w, SPLIT.h, AMBER, 'SPLIT', 'fewer fields / call')}
  </svg>`;

  await sharp(Buffer.from(svg)).png().toFile(path.join(outDir, 'header.png'));
  console.log('header.png created');
}

// ---------------- BANNER (800x800): condensed. record -> ? -> three techniques ----------------
async function createBanner() {
  const w = 800, h = 800;
  const DOC = { x: 312, y: 44, w: 176, h: 120 };
  const D = { cx: 400, cy: 290, hw: 84, hh: 84 };
  const CHUNK = { x: 70, y: 440, w: 220, h: 92 };
  const SPLIT = { x: 510, y: 440, w: 220, h: 92 };
  const ONE = { x: 250, y: 598, w: 300, h: 104 };

  const svg = `
  <svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">
    <rect width="${w}" height="${h}" fill="${BG}"/>
    ${grid(w, h)}
    ${corners(w, h)}

    ${arrow(400, DOC.y + DOC.h, D.cx, D.cy - D.hh)}
    ${arrow(358, 332, CHUNK.x + CHUNK.w / 2, CHUNK.y, GREEN)}
    ${arrow(442, 332, SPLIT.x + SPLIT.w / 2, SPLIT.y, AMBER)}
    ${arrow(D.cx, D.cy + D.hh, ONE.x + ONE.w / 2, ONE.y, TEAL)}

    ${doc(DOC.x, DOC.y, DOC.w, DOC.h, 'one record', 4)}
    ${diamondQ(D.cx, D.cy, D.hw, D.hh, 72)}
    ${box(CHUNK.x, CHUNK.y, CHUNK.w, CHUNK.h, GREEN, 'CHUNK', 'slice it')}
    ${box(SPLIT.x, SPLIT.y, SPLIT.w, SPLIT.h, AMBER, 'SPLIT', 'fewer fields')}
    ${box(ONE.x, ONE.y, ONE.w, ONE.h, TEAL, 'ONE PASS', 'default · cheapest', 4, 29)}

    <text x="400" y="762" font-family="${MONO}" font-size="13" letter-spacing="2" fill="${LINE}" text-anchor="middle">ITSCOMPILICATED.DEV</text>
  </svg>`;

  await sharp(Buffer.from(svg)).png().toFile(path.join(outDir, 'banner.png'));
  console.log('banner.png created');
}

(async () => {
  try {
    await createHeader();
    await createBanner();
    console.log('Done. Assets in:', outDir);
  } catch (e) {
    console.error('Error creating assets:', e);
  }
})();
