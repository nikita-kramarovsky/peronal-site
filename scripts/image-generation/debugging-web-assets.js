import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '../..');
const outDir = path.join(projectRoot, 'public', 'posts', 'debugging-web-the-right-way');
fs.mkdirSync(outDir, { recursive: true });

// Title-free by design (see thread-career-assets.js). The page renders the
// title/tags/description as text; these images carry only the motif (the symptom
// is observed at the component, the bug lives upstream), brand furniture, and the
// URL as a maker's mark. The only words are the node labels inside the diagram.
const BG = '#0d1b2e';
const GRID = 'rgba(120,170,210,0.05)';
const NODE = '#132639';
const MUTED = '#3d5a75';
const LINE = '#5b7a99';
const TEXT = '#e6edf3';
const TEAL = '#5ac8e0';
const GREEN = '#4ade9e';
const RED = '#e05252';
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

function node(x, y, w, h, stroke, label, sub) {
  const cxN = x + w / 2, cy = y + h / 2;
  const ly = sub ? cy - 4 : cy + 9;
  let o = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${NODE}" stroke="${stroke}" stroke-width="3"/>`;
  o += `<text x="${cxN}" y="${ly}" font-family="${SANS}" font-size="28" font-weight="700" fill="${TEXT}" text-anchor="middle">${label}</text>`;
  if (sub) o += `<text x="${cxN}" y="${cy + 24}" font-family="${MONO}" font-size="15" letter-spacing="1" fill="${stroke}" text-anchor="middle">${sub}</text>`;
  return o;
}

function arrowRight(x1, x2, y) {
  return `<line x1="${x1}" y1="${y}" x2="${x2 - 7}" y2="${y}" stroke="${LINE}" stroke-width="3"/>` +
    `<polygon points="${x2 - 8},${y - 5} ${x2 - 8},${y + 5} ${x2},${y}" fill="${LINE}"/>`;
}

function arrowDown(x, y1, y2) {
  return `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2 - 7}" stroke="${LINE}" stroke-width="3"/>` +
    `<polygon points="${x - 5},${y2 - 8} ${x + 5},${y2 - 8} ${x},${y2}" fill="${LINE}"/>`;
}

function magnifier(cx, cy, r, color) {
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${color}" stroke-width="2.5"/>` +
    `<line x1="${cx + r * 0.7}" y1="${cy + r * 0.7}" x2="${cx + r * 1.5}" y2="${cy + r * 1.5}" stroke="${color}" stroke-width="3" stroke-linecap="round"/>`;
}

// ---------------- HEADER (1600x440) — full-width chain, no title ----------------
async function createHeader() {
  const w = 1600, h = 440;
  const y = 168, nh = 100, cy = y + nh / 2;
  const C = { x: 150, w: 230 }, H = { x: 520, w: 180 }, K = { x: 850, w: 230 }, D = { x: 1210, w: 240 };

  const svg = `
  <svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">
    <rect width="${w}" height="${h}" fill="${BG}"/>
    ${grid(w, h)}
    ${corners(w, h)}
    ${magnifier(C.x + C.w / 2, y - 30, 17, TEAL)}
    ${node(C.x, y, C.w, nh, TEAL, 'Component', 'SYMPTOM')}
    ${arrowRight(C.x + C.w, H.x, cy)}
    ${node(H.x, y, H.w, nh, MUTED, 'Hook', '')}
    ${arrowRight(H.x + H.w, K.x, cy)}
    ${node(K.x, y, K.w, nh, RED, 'Cache', 'THE BUG')}
    ${arrowRight(K.x + K.w, D.x, cy)}
    ${node(D.x, y, D.w, nh, GREEN, 'Database', 'SOURCE OF TRUTH')}
  </svg>`;

  await sharp(Buffer.from(svg)).png().toFile(path.join(outDir, 'header.png'));
  console.log('header.png created');
}

// ---------------- BANNER (800x800) — vertical chain, no title, URL mark ----------------
async function createBanner() {
  const w = 800, h = 800;
  const nx = 295, nw = 210;
  const C = { y: 244, h: 66 }, H = { y: 338, h: 56 }, K = { y: 422, h: 66 }, D = { y: 514, h: 66 };
  const cx = nx + nw / 2;

  const svg = `
  <svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">
    <rect width="${w}" height="${h}" fill="${BG}"/>
    ${grid(w, h)}
    ${corners(w, h)}
    ${magnifier(nx - 26, C.y + C.h / 2, 16, TEAL)}
    ${node(nx, C.y, nw, C.h, TEAL, 'Component', 'SYMPTOM')}
    ${arrowDown(cx, C.y + C.h, H.y)}
    ${node(nx, H.y, nw, H.h, MUTED, 'Hook', '')}
    ${arrowDown(cx, H.y + H.h, K.y)}
    ${node(nx, K.y, nw, K.h, RED, 'Cache', 'THE BUG')}
    ${arrowDown(cx, K.y + K.h, D.y)}
    ${node(nx, D.y, nw, D.h, GREEN, 'Database', 'SOURCE OF TRUTH')}
    <text x="400" y="712" font-family="${MONO}" font-size="13" letter-spacing="2" fill="${LINE}" text-anchor="middle">ITSCOMPILICATED.DEV</text>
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
