import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '../..');
const outDir = path.join(projectRoot, 'public', 'posts', 'the-thread-that-didnt-break');
fs.mkdirSync(outDir, { recursive: true });

// palette (matches the other post assets)
const BG = '#0d1b2e';
const GRID = 'rgba(120,170,210,0.05)';
const MUTED = '#3d5a75';
const LINE = '#5b7a99';
const TEXT = '#e6edf3';
const SUB = '#8fb2cc';
const TEAL = '#5ac8e0';
const AMBER = '#efb04d'; // site primary — the north star
const SANS = "Arial, Helvetica, sans-serif";
const MONO = "'Courier New', ui-monospace, monospace";

const MILESTONES = ['Games', 'Mobile', 'TV', 'Thermostat', 'Telecom', 'Full-Stack + AI'];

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

function star(cx, cy, rOuter, rInner, color) {
  let pts = '';
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? rOuter : rInner;
    const a = (-90 + i * 36) * Math.PI / 180;
    pts += `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)} `;
  }
  return `<circle cx="${cx}" cy="${cy}" r="${rOuter + 8}" fill="${color}" opacity="0.12"/>` +
    `<polygon points="${pts.trim()}" fill="${color}"/>`;
}

function dot(cx, cy, color) {
  return `<circle cx="${cx}" cy="${cy}" r="8" fill="${BG}" stroke="${color}" stroke-width="3"/>` +
    `<circle cx="${cx}" cy="${cy}" r="3" fill="${color}"/>`;
}

// ---------------- HEADER (1600x440) ----------------
async function createHeader() {
  const w = 1600, h = 440;
  const yThread = 210;
  const xs = MILESTONES.map((_, i) => 852 + i * 124); // 852..1472
  const starX = 1524, starY = 96;

  const dots = xs.map((x, i) =>
    dot(x, yThread, TEAL) +
    `<text x="${x}" y="${yThread + 34}" font-family="${MONO}" font-size="12" fill="${SUB}" text-anchor="middle">${MILESTONES[i]}</text>`
  ).join('');

  const svg = `
  <svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">
    <rect width="${w}" height="${h}" fill="${BG}"/>
    ${grid(w, h)}
    ${corners(w, h)}

    <text x="72" y="150" font-family="${MONO}" font-size="17" letter-spacing="3" fill="${TEAL}" fill-opacity="0.85">// MY JOURNEY SO FAR</text>
    <text x="70" y="212" font-family="${SANS}" font-size="58" font-weight="700" fill="${TEXT}">The Thread That</text>
    <text x="70" y="280" font-family="${SANS}" font-size="58" font-weight="700" fill="${TEXT}">Didn't Break</text>

    <line x1="800" y1="110" x2="800" y2="330" stroke="${MUTED}" stroke-width="1.5"/>

    <!-- the unbroken thread -->
    <line x1="${xs[0]}" y1="${yThread}" x2="${xs[xs.length - 1]}" y2="${yThread}" stroke="${TEAL}" stroke-width="2.5"/>
    <line x1="${xs[xs.length - 1]}" y1="${yThread}" x2="${starX}" y2="${starY + 20}" stroke="${TEAL}" stroke-width="2.5" stroke-dasharray="1 0"/>
    ${dots}
    ${star(starX, starY, 15, 6, AMBER)}
  </svg>`;

  await sharp(Buffer.from(svg)).png().toFile(path.join(outDir, 'header.png'));
  console.log('header.png created');
}

// ---------------- BANNER (800x800) ----------------
async function createBanner() {
  const w = 800, h = 800;
  const cx = 340;
  const yStar = 300;
  const ys = MILESTONES.map((_, i) => 358 + i * 54); // 358..628

  // latest nearest the star at top, earliest at the bottom, so the path climbs toward the star
  const bMiles = [...MILESTONES].reverse();
  const dots = bMiles.map((label, i) =>
    dot(cx, ys[i], TEAL) +
    `<text x="${cx + 30}" y="${ys[i] + 5}" font-family="${MONO}" font-size="16" fill="${SUB}">${label}</text>`
  ).join('');

  const svg = `
  <svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">
    <rect width="${w}" height="${h}" fill="${BG}"/>
    ${grid(w, h)}
    ${corners(w, h)}

    <text x="400" y="104" font-family="${MONO}" font-size="15" letter-spacing="3" fill="${TEAL}" fill-opacity="0.85" text-anchor="middle">// MY JOURNEY SO FAR</text>
    <text x="400" y="164" font-family="${SANS}" font-size="44" font-weight="700" fill="${TEXT}" text-anchor="middle">The Thread That</text>
    <text x="400" y="212" font-family="${SANS}" font-size="44" font-weight="700" fill="${TEXT}" text-anchor="middle">Didn't Break</text>

    <!-- north star and the thread hanging from it -->
    ${star(cx, yStar, 16, 7, AMBER)}
    <text x="${cx + 30}" y="${yStar + 5}" font-family="${MONO}" font-size="13" fill="${AMBER}">north star: I build things</text>
    <line x1="${cx}" y1="${yStar + 18}" x2="${cx}" y2="${ys[ys.length - 1]}" stroke="${TEAL}" stroke-width="2.5"/>
    ${dots}

    <text x="400" y="726" font-family="${MONO}" font-size="13" letter-spacing="2" fill="${LINE}" text-anchor="middle">ITSCOMPILICATED.DEV</text>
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
