import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '../..');
const outDir = path.join(projectRoot, 'public', 'posts', 'querying-s3-directly-how-i-removed-rds-from-my-pipeline');
fs.mkdirSync(outDir, { recursive: true });

// Title-free (see post-asset-conventions). The page renders the title as text.
// Motif: the RDS middleman removed — S3 -> RDS -> App collapses to S3 -> App.
const BG = '#0d1b2e';
const GRID = 'rgba(120,170,210,0.05)';
const NODE = '#132639';
const MUTED = '#3d5a75';
const LINE = '#5b7a99';
const TEXT = '#e6edf3';
const SUB = '#8fb2cc';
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

function pill(x, y, w, h, stroke, label) {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${NODE}" stroke="${stroke}" stroke-width="3"/>` +
    `<text x="${x + w / 2}" y="${y + h / 2 + 9}" font-family="${SANS}" font-size="27" font-weight="700" fill="${TEXT}" text-anchor="middle">${label}</text>`;
}

function crossOut(x, y, w, h) {
  const m = 6;
  return `<line x1="${x + m}" y1="${y + m}" x2="${x + w - m}" y2="${y + h - m}" stroke="${RED}" stroke-width="4" stroke-linecap="round"/>` +
    `<line x1="${x + w - m}" y1="${y + m}" x2="${x + m}" y2="${y + h - m}" stroke="${RED}" stroke-width="4" stroke-linecap="round"/>`;
}

function arrowRight(x1, x2, y, color = LINE) {
  return `<line x1="${x1}" y1="${y}" x2="${x2 - 8}" y2="${y}" stroke="${color}" stroke-width="3"/>` +
    `<polygon points="${x2 - 9},${y - 6} ${x2 - 9},${y + 6} ${x2},${y}" fill="${color}"/>`;
}

function arrowDown(x, y1, y2, color = LINE) {
  return `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2 - 8}" stroke="${color}" stroke-width="3"/>` +
    `<polygon points="${x - 6},${y2 - 9} ${x + 6},${y2 - 9} ${x},${y2}" fill="${color}"/>`;
}

async function createBanner() {
  const w = 800, h = 800;
  const nh = 64;

  // BEFORE: S3 -> RDS(x) -> App
  const bY = 236;
  const s1 = { x: 128, w: 130 }, rds = { x: 335, w: 130 }, a1 = { x: 542, w: 130 };
  // AFTER: S3 -> App
  const aY = 470;
  const s2 = { x: 198, w: 130 }, a2 = { x: 472, w: 130 };

  const svg = `
  <svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">
    <rect width="${w}" height="${h}" fill="${BG}"/>
    ${grid(w, h)}
    ${corners(w, h)}

    <text x="128" y="${bY - 22}" font-family="${MONO}" font-size="16" letter-spacing="3" fill="${SUB}">BEFORE</text>
    ${pill(s1.x, bY, s1.w, nh, TEAL, 'S3')}
    ${arrowRight(s1.x + s1.w, rds.x, bY + nh / 2)}
    ${pill(rds.x, bY, rds.w, nh, RED, 'RDS')}
    ${crossOut(rds.x, bY, rds.w, nh)}
    ${arrowRight(rds.x + rds.w, a1.x, bY + nh / 2)}
    ${pill(a1.x, bY, a1.w, nh, MUTED, 'App')}

    ${arrowDown(400, bY + nh + 18, aY - 18, GREEN)}

    <text x="198" y="${aY - 22}" font-family="${MONO}" font-size="16" letter-spacing="3" fill="${GREEN}">AFTER</text>
    ${pill(s2.x, aY, s2.w, nh, TEAL, 'S3')}
    <text x="${(s2.x + s2.w + a2.x) / 2}" y="${aY + nh / 2 - 12}" font-family="${MONO}" font-size="14" fill="${GREEN}" text-anchor="middle">S3 SELECT</text>
    ${arrowRight(s2.x + s2.w, a2.x, aY + nh / 2, GREEN)}
    ${pill(a2.x, aY, a2.w, nh, GREEN, 'App')}

    <text x="400" y="712" font-family="${MONO}" font-size="13" letter-spacing="2" fill="${LINE}" text-anchor="middle">ITSCOMPILICATED.DEV</text>
  </svg>`;

  await sharp(Buffer.from(svg)).png().toFile(path.join(outDir, 'banner.png'));
  console.log('banner.png created');
}

// ---------------- HEADER (1600x440) — before/after side by side ----------------
async function createHeader() {
  const w = 1600, h = 440, nh = 78, y = 181, cy = y + nh / 2;
  const s1 = { x: 120, w: 140 }, rds = { x: 320, w: 140 }, a1 = { x: 520, w: 140 };
  const s2 = { x: 946, w: 140 }, a2 = { x: 1206, w: 170 };
  const midFrom = a1.x + a1.w + 24; // gap after BEFORE
  const midTo = s2.x - 18;          // gap before AFTER

  const svg = `
  <svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">
    <rect width="${w}" height="${h}" fill="${BG}"/>
    ${grid(w, h)}
    ${corners(w, h)}

    <text x="${s1.x}" y="${y - 22}" font-family="${MONO}" font-size="16" letter-spacing="3" fill="${SUB}">BEFORE</text>
    ${pill(s1.x, y, s1.w, nh, TEAL, 'S3')}
    ${arrowRight(s1.x + s1.w, rds.x, cy)}
    ${pill(rds.x, y, rds.w, nh, RED, 'RDS')}
    ${crossOut(rds.x, y, rds.w, nh)}
    ${arrowRight(rds.x + rds.w, a1.x, cy)}
    ${pill(a1.x, y, a1.w, nh, MUTED, 'App')}

    <text x="${(midFrom + midTo) / 2}" y="${cy - 16}" font-family="${MONO}" font-size="15" fill="${GREEN}" text-anchor="middle">S3 SELECT</text>
    ${arrowRight(midFrom, midTo, cy, GREEN)}

    <text x="${s2.x}" y="${y - 22}" font-family="${MONO}" font-size="16" letter-spacing="3" fill="${GREEN}">AFTER</text>
    ${pill(s2.x, y, s2.w, nh, TEAL, 'S3')}
    ${arrowRight(s2.x + s2.w, a2.x, cy, GREEN)}
    ${pill(a2.x, y, a2.w, nh, GREEN, 'App')}
  </svg>`;

  await sharp(Buffer.from(svg)).png().toFile(path.join(outDir, 'header.png'));
  console.log('header.png created');
}

(async () => {
  try {
    await createHeader();
    await createBanner();
    console.log('Done. Assets in:', outDir);
  } catch (e) {
    console.error('Error creating asset:', e);
  }
})();
