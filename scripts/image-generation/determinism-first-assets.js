import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '../..');
const outDir = path.join(projectRoot, 'public', 'posts', 'determinism-first-ai');
fs.mkdirSync(outDir, { recursive: true });

// Title-free by design. The visual argument: a record is overwhelmingly deterministic. Most fields
// have a format (green cells: parse them, $0), and only a thin sliver of free text (amber: notes)
// ever needs the model. Shrink the non-deterministic surface to that sliver.
const BG = '#0d1b2e';
const GRID = 'rgba(120,170,210,0.05)';
const NODE = '#132639';
const LINE = '#5b7a99';
const TEXT = '#e6edf3';
const SOFT = '#9db4cc';
const TEAL = '#5ac8e0';
const GREEN = '#4ade9e';
const AMBER = '#efb04d';
const MONO = "'Courier New', ui-monospace, monospace";

const GREEN_FIELDS = ['date', 'amount', '...', 'tax', 'total'];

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
function cell(x, y, w, h, color, label, strong = false) {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="${color}" fill-opacity="${strong ? 0.24 : 0.15}" stroke="${color}" stroke-width="2"/>` +
    `<text x="${x + w / 2}" y="${y + h / 2 + 5}" font-family="${MONO}" font-size="14" fill="${TEXT}" text-anchor="middle">${label}</text>`;
}
// Bracket under a horizontal span, ticks pointing up toward the bar.
function bracketH(x1, x2, y, color) {
  return `<path d="M ${x1} ${y - 9} L ${x1} ${y} L ${x2} ${y} L ${x2} ${y - 9}" stroke="${color}" stroke-width="2" fill="none"/>`;
}
// Brace to the right of a vertical span, ticks pointing left toward the bar.
function braceV(x, y1, y2, color) {
  return `<path d="M ${x - 9} ${y1} L ${x} ${y1} L ${x} ${y2} L ${x - 9} ${y2}" stroke="${color}" stroke-width="2" fill="none"/>`;
}

// ---------------- HEADER (1600x440): one horizontal record, green mass + amber sliver ----------------
async function createHeader() {
  const w = 1600, h = 440;
  const barY = 150, barH = 108, cellW = 170, gap = 6;
  const n = GREEN_FIELDS.length;
  const greenSpan = n * cellW + (n - 1) * gap;
  const amberGap = 16, amberW = cellW;
  const totalW = greenSpan + amberGap + amberW;
  const startX = Math.round((w - totalW) / 2);
  const greenEnd = startX + greenSpan;
  const amberX = greenEnd + amberGap;
  let cells = '';
  GREEN_FIELDS.forEach((f, i) => {
    cells += cell(startX + i * (cellW + gap), barY, cellW, barH, GREEN, f);
  });
  cells += cell(amberX, barY, amberW, barH, AMBER, 'notes', true);
  const bY = barY + barH + 16;

  const svg = `
  <svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">
    <rect width="${w}" height="${h}" fill="${BG}"/>
    ${grid(w, h)}
    ${corners(w, h)}
    <text x="${(startX + amberX + amberW) / 2}" y="112" font-family="${MONO}" font-size="15" letter-spacing="2" fill="${TEAL}" text-anchor="middle">ONE RECORD</text>
    ${cells}
    ${bracketH(startX, greenEnd, bY, GREEN)}
    ${bracketH(amberX, amberX + amberW, bY, AMBER)}
    <text x="${(startX + greenEnd) / 2}" y="${bY + 28}" font-family="${MONO}" font-size="16" fill="${GREEN}" text-anchor="middle">deterministic · $0</text>
    <text x="${amberX + amberW / 2}" y="${bY + 28}" font-family="${MONO}" font-size="16" fill="${AMBER}" text-anchor="middle">needs a model</text>
    <text x="${w / 2}" y="392" font-family="${MONO}" font-size="18" letter-spacing="0.5" fill="${SOFT}" text-anchor="middle">parse what has a format; model only what's left</text>
  </svg>`;

  await sharp(Buffer.from(svg)).png().toFile(path.join(outDir, 'header.png'));
  console.log('header.png created');
}

// ---------------- BANNER (800x800): one vertical record, tall green column + amber cap ----------------
async function createBanner() {
  const w = 800, h = 800;
  const barX = 288, barW = 184;
  const segH = 64, gap = 8, startY = 150;
  const n = GREEN_FIELDS.length;
  const greenEnd = startY + n * segH + (n - 1) * gap;
  const amberY = greenEnd + 12, amberH = segH;
  let cells = '';
  GREEN_FIELDS.forEach((f, i) => {
    cells += cell(barX, startY + i * (segH + gap), barW, segH, GREEN, f);
  });
  cells += cell(barX, amberY, barW, amberH, AMBER, 'notes', true);
  const bx = barX + barW + 20;

  const svg = `
  <svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">
    <rect width="${w}" height="${h}" fill="${BG}"/>
    ${grid(w, h)}
    ${corners(w, h)}
    <text x="${barX + barW / 2}" y="112" font-family="${MONO}" font-size="15" letter-spacing="2" fill="${TEAL}" text-anchor="middle">ONE RECORD</text>
    ${cells}
    ${braceV(bx, startY, greenEnd, GREEN)}
    ${braceV(bx, amberY, amberY + amberH, AMBER)}
    <text x="${bx + 16}" y="${(startY + greenEnd) / 2 - 6}" font-family="${MONO}" font-size="16" fill="${GREEN}">deterministic</text>
    <text x="${bx + 16}" y="${(startY + greenEnd) / 2 + 18}" font-family="${MONO}" font-size="16" fill="${GREEN}">$0, no model</text>
    <text x="${bx + 16}" y="${amberY + amberH / 2 + 5}" font-family="${MONO}" font-size="16" fill="${AMBER}">needs a model</text>
    <text x="${w / 2}" y="726" font-family="${MONO}" font-size="16" letter-spacing="0.5" fill="${SOFT}" text-anchor="middle">model only what's left</text>
    <text x="${w / 2}" y="762" font-family="${MONO}" font-size="13" letter-spacing="2" fill="${LINE}" text-anchor="middle">ITSCOMPILICATED.DEV</text>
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
