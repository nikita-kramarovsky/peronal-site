import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '../..');
const outDir = path.join(projectRoot, 'public', 'posts', 'llm-extraction-go-big-or-small');
fs.mkdirSync(outDir, { recursive: true });

// Title-free by design (see debugging-web-assets.js / thread-career-assets.js). The
// page renders title/tags/description as text; these images carry only the motif
// (walk DOWN the model ladder: each model smaller and cheaper, all hitting the SAME
// schema), brand furniture, and the URL as a maker's mark. Words are node labels only.
const BG = '#0d1b2e';
const GRID = 'rgba(120,170,210,0.05)';
const NODE = '#132639';
const MUTED = '#3d5a75';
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

// A model box: bold label + mono cost/where sub, sized to convey "bigger vs smaller".
function model(x, y, w, h, stroke, label, sub, labelSize = 30) {
  const cx = x + w / 2, cy = y + h / 2;
  let o = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${NODE}" stroke="${stroke}" stroke-width="3"/>`;
  o += `<text x="${cx}" y="${cy - 3}" font-family="${SANS}" font-size="${labelSize}" font-weight="700" fill="${TEXT}" text-anchor="middle">${label}</text>`;
  o += `<text x="${cx}" y="${cy + 22}" font-family="${MONO}" font-size="15" letter-spacing="1" fill="${stroke}" text-anchor="middle">${sub}</text>`;
  return o;
}

// The constant target: one schema card, identical no matter which model runs.
function schemaCard(x, y, w, h, fields) {
  let o = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${NODE}" stroke="${TEAL}" stroke-width="3"/>`;
  o += `<text x="${x + 20}" y="${y + 36}" font-family="${MONO}" font-size="22" font-weight="700" fill="${TEAL}">{ }</text>`;
  o += `<text x="${x + w - 16}" y="${y + 34}" font-family="${MONO}" font-size="13" letter-spacing="1.5" fill="${MUTED}" text-anchor="end">SAME SCHEMA</text>`;
  const startY = y + 66, stepY = (h - 74) / fields.length;
  fields.forEach((f, i) => {
    o += `<circle cx="${x + 26}" cy="${startY + i * stepY - 6}" r="3" fill="${GREEN}"/>`;
    o += `<text x="${x + 40}" y="${startY + i * stepY}" font-family="${MONO}" font-size="18" fill="${TEXT}">${f}</text>`;
  });
  return o;
}

// Generic arrow from (x1,y1) to (x2,y2) with a filled head.
function arrow(x1, y1, x2, y2, color = LINE) {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const hl = 11, hw = 6;
  const bx = x2 - hl * Math.cos(a), by = y2 - hl * Math.sin(a);
  const px = Math.cos(a + Math.PI / 2), py = Math.sin(a + Math.PI / 2);
  return `<line x1="${x1}" y1="${y1}" x2="${bx}" y2="${by}" stroke="${color}" stroke-width="3"/>` +
    `<polygon points="${bx + hw * px},${by + hw * py} ${bx - hw * px},${by - hw * py} ${x2},${y2}" fill="${color}"/>`;
}

// ---------------- HEADER (1600x440): horizontal chain, boxes shrink L->R, one schema ----------------
async function createHeader() {
  const w = 1600, h = 440;
  const cy = 220; // every box shares this vertical center — a clean baseline, not a diagonal
  // Boxes shrink left -> right (bigger/pricier model to smaller/cheaper); cost drops $$$ -> ~$0.
  const b1 = { x: 80, w: 250, h: 124, s: MUTED, l: '4o-mini', sub: '$$$  HOSTED' };
  const b2 = { x: 420, w: 228, h: 106, s: TEAL, l: 'Mistral S', sub: '$$  FREE TIER' };
  const b3 = { x: 740, w: 208, h: 92, s: GREEN, l: 'Qwen3 4B', sub: '~$0  LOCAL' };
  const card = { x: 1110, w: 350, h: 220 };
  const top = (o) => cy - o.h / 2;

  const svg = `
  <svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">
    <rect width="${w}" height="${h}" fill="${BG}"/>
    ${grid(w, h)}
    ${corners(w, h)}
    ${arrow(b1.x + b1.w, cy, b2.x, cy)}
    ${arrow(b2.x + b2.w, cy, b3.x, cy)}
    ${arrow(b3.x + b3.w, cy, card.x, cy, GREEN)}
    ${model(b1.x, top(b1), b1.w, b1.h, b1.s, b1.l, b1.sub, 32)}
    ${model(b2.x, top(b2), b2.w, b2.h, b2.s, b2.l, b2.sub, 29)}
    ${model(b3.x, top(b3), b3.w, b3.h, b3.s, b3.l, b3.sub, 27)}
    ${schemaCard(card.x, cy - card.h / 2, card.w, card.h, ['vendor', 'date', 'total', 'currency', 'lineItems[]'])}
  </svg>`;

  await sharp(Buffer.from(svg)).png().toFile(path.join(outDir, 'header.png'));
  console.log('header.png created');
}

// ---------------- BANNER (800x800): vertical descent, schema at the foot, URL mark ----------------
async function createBanner() {
  const w = 800, h = 800;
  const cx = 400;
  const b1 = { x: 240, y: 150, w: 320, h: 92, s: MUTED, l: '4o-mini', sub: '$$$  HOSTED' };
  const b2 = { x: 275, y: 288, w: 250, h: 84, s: TEAL, l: 'Mistral S', sub: '$$  FREE TIER' };
  const b3 = { x: 305, y: 418, w: 190, h: 78, s: GREEN, l: 'Qwen3 4B', sub: '~$0  LOCAL' };
  const card = { x: 265, y: 540, w: 270, h: 132 };

  const svg = `
  <svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">
    <rect width="${w}" height="${h}" fill="${BG}"/>
    ${grid(w, h)}
    ${corners(w, h)}
    ${arrow(cx, b1.y + b1.h, cx, b2.y)}
    ${arrow(cx, b2.y + b2.h, cx, b3.y)}
    ${arrow(cx, b3.y + b3.h, cx, card.y, GREEN)}
    ${model(b1.x, b1.y, b1.w, b1.h, b1.s, b1.l, b1.sub, 32)}
    ${model(b2.x, b2.y, b2.w, b2.h, b2.s, b2.l, b2.sub, 29)}
    ${model(b3.x, b3.y, b3.w, b3.h, b3.s, b3.l, b3.sub, 27)}
    ${schemaCard(card.x, card.y, card.w, card.h, ['vendor', 'total', 'lineItems[]'])}
    <text x="${cx}" y="720" font-family="${MONO}" font-size="13" letter-spacing="2" fill="${LINE}" text-anchor="middle">ITSCOMPILICATED.DEV</text>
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
