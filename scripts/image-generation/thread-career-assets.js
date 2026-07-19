import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '../..');
const outDir = path.join(projectRoot, 'public', 'posts', 'the-thread-that-didnt-break');
fs.mkdirSync(outDir, { recursive: true });

// Title-free by design: the page renders the title/tags/description as text.
// These images carry only the motif (the unbroken thread through what I built),
// brand furniture (grid, corner ticks), and the URL as a maker's mark on the
// share image. The only words are the node labels inside the diagram.
const BG = '#0d1b2e';
const GRID = 'rgba(120,170,210,0.05)';
const LINE = '#5b7a99';
const SUB = '#8fb2cc';
const TEAL = '#5ac8e0';
const AMBER = '#efb04d'; // the north star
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
  return `<circle cx="${cx}" cy="${cy}" r="11" fill="${BG}" stroke="${color}" stroke-width="3.5"/>` +
    `<circle cx="${cx}" cy="${cy}" r="4.5" fill="${color}"/>`;
}

// ---------------- HEADER (1600x440) — full-width thread, no title ----------------
async function createHeader() {
  const w = 1600, h = 440;
  const yThread = 232;
  const xs = MILESTONES.map((_, i) => 168 + i * 236); // 168..1348, spans the width
  const starX = 1452, starY = 118;

  const dots = xs.map((x, i) =>
    dot(x, yThread, TEAL) +
    `<text x="${x}" y="${yThread + 50}" font-family="${MONO}" font-size="28" fill="${SUB}" text-anchor="middle">${MILESTONES[i]}</text>`
  ).join('');

  const svg = `
  <svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">
    <rect width="${w}" height="${h}" fill="${BG}"/>
    ${grid(w, h)}
    ${corners(w, h)}
    <line x1="${xs[0]}" y1="${yThread}" x2="${xs[xs.length - 1]}" y2="${yThread}" stroke="${TEAL}" stroke-width="3.5"/>
    <line x1="${xs[xs.length - 1]}" y1="${yThread}" x2="${starX}" y2="${starY + 20}" stroke="${TEAL}" stroke-width="3.5"/>
    ${dots}
    ${star(starX, starY, 21, 8.5, AMBER)}
  </svg>`;

  await sharp(Buffer.from(svg)).png().toFile(path.join(outDir, 'header.png'));
  console.log('header.png created');
}

// ---------------- BANNER (800x800) — climbing thread, no title, URL mark ----------------
async function createBanner() {
  const w = 800, h = 800;
  const cx = 312;
  const yStar = 170;
  const ys = MILESTONES.map((_, i) => 244 + i * 76); // 244..624
  const bMiles = [...MILESTONES].reverse(); // latest nearest the star, path climbs toward it

  const dots = bMiles.map((label, i) =>
    dot(cx, ys[i], TEAL) +
    `<text x="${cx + 40}" y="${ys[i] + 8}" font-family="${MONO}" font-size="28" fill="${SUB}">${label}</text>`
  ).join('');

  const svg = `
  <svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">
    <rect width="${w}" height="${h}" fill="${BG}"/>
    ${grid(w, h)}
    ${corners(w, h)}
    <line x1="${cx}" y1="${yStar + 18}" x2="${cx}" y2="${ys[ys.length - 1]}" stroke="${TEAL}" stroke-width="3.5"/>
    ${star(cx, yStar, 23, 9.5, AMBER)}
    ${dots}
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
