import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '../..');
const outDir = path.join(projectRoot, 'public', 'posts', 'debugging-web-the-right-way');
fs.mkdirSync(outDir, { recursive: true });

// ---- shared palette ----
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
  let lines = '';
  for (let x = step; x < w; x += step) lines += `<line x1="${x}" y1="0" x2="${x}" y2="${h}" stroke="${GRID}" stroke-width="1"/>`;
  for (let y = step; y < h; y += step) lines += `<line x1="0" y1="${y}" x2="${w}" y2="${y}" stroke="${GRID}" stroke-width="1"/>`;
  return lines;
}

function corners(w, h, inset = 24, len = 26) {
  const c = TEAL;
  const o = 0.5;
  const L = (x, y, dx, dy) =>
    `<path d="M ${x + dx * len} ${y} L ${x} ${y} L ${x} ${y + dy * len}" stroke="${c}" stroke-opacity="${o}" stroke-width="2" fill="none"/>`;
  return (
    L(inset, inset, 1, 1) +
    L(w - inset, inset, -1, 1) +
    L(inset, h - inset, 1, -1) +
    L(w - inset, h - inset, -1, -1)
  );
}

function node(x, y, w, h, stroke, label, sub) {
  const cy = y + h / 2;
  const labelY = sub ? cy - 2 : cy + 5;
  let out = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" fill="${NODE}" stroke="${stroke}" stroke-width="2"/>`;
  out += `<text x="${x + w / 2}" y="${labelY}" font-family="${SANS}" font-size="17" font-weight="600" fill="${TEXT}" text-anchor="middle">${label}</text>`;
  if (sub) out += `<text x="${x + w / 2}" y="${cy + 16}" font-family="${MONO}" font-size="11" letter-spacing="1" fill="${stroke}" text-anchor="middle">${sub}</text>`;
  return out;
}

function arrowDown(x, y1, y2) {
  return `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2 - 7}" stroke="${LINE}" stroke-width="2"/>` +
    `<polygon points="${x - 5},${y2 - 8} ${x + 5},${y2 - 8} ${x},${y2}" fill="${LINE}"/>`;
}

function arrowRight(x1, x2, y) {
  return `<line x1="${x1}" y1="${y}" x2="${x2 - 7}" y2="${y}" stroke="${LINE}" stroke-width="2"/>` +
    `<polygon points="${x2 - 8},${y - 5} ${x2 - 8},${y + 5} ${x2},${y} " fill="${LINE}"/>`;
}

function magnifier(cx, cy, r = 15, color = TEAL) {
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${color}" stroke-width="2.5"/>` +
    `<line x1="${cx + r * 0.7}" y1="${cy + r * 0.7}" x2="${cx + r * 1.5}" y2="${cy + r * 1.5}" stroke="${color}" stroke-width="3" stroke-linecap="round"/>`;
}

// ---------------- HEADER (1600x440) ----------------
async function createHeader() {
  const w = 1600, h = 440;
  const cy = 200;
  // horizontal chain nodes
  const n1 = { x: 840, w: 120 };   // Component / symptom
  const n2 = { x: 1010, w: 90 };   // Hook
  const n3 = { x: 1170, w: 120 };  // Cache / bug
  const n4 = { x: 1360, w: 130 };  // Database / source
  const ny = cy - 30, nh = 60;

  const svg = `
  <svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">
    <rect width="${w}" height="${h}" fill="${BG}"/>
    ${grid(w, h)}
    ${corners(w, h)}

    <text x="72" y="150" font-family="${MONO}" font-size="17" letter-spacing="3" fill="${TEAL}" fill-opacity="0.85">// DEBUGGING THE WEB</text>
    <text x="70" y="212" font-family="${SANS}" font-size="58" font-weight="700" fill="${TEXT}">Debugging the Web</text>
    <text x="70" y="280" font-family="${SANS}" font-size="58" font-weight="700" fill="${TEXT}">the Right Way</text>
    <text x="72" y="324" font-family="${SANS}" font-size="26" fill="${TEAL}">A method, not a guess</text>

    <line x1="792" y1="110" x2="792" y2="330" stroke="${MUTED}" stroke-width="1.5"/>

    ${magnifier(n1.x + n1.w / 2, 150)}
    ${node(n1.x, ny, n1.w, nh, TEAL, 'Component', 'SYMPTOM')}
    ${arrowRight(n1.x + n1.w, n2.x, cy)}
    ${node(n2.x, ny, n2.w, nh, MUTED, 'Hook', '')}
    ${arrowRight(n2.x + n2.w, n3.x, cy)}
    ${node(n3.x, ny, n3.w, nh, RED, 'Cache', 'THE BUG')}
    ${arrowRight(n3.x + n3.w, n4.x, cy)}
    ${node(n4.x, ny, n4.w, nh, GREEN, 'Database', 'SOURCE')}

    <text x="1165" y="322" font-family="${MONO}" font-size="15" fill="${SUB}" text-anchor="middle">the symptom shows here &#8212; the bug lives upstream</text>
  </svg>`;

  await sharp(Buffer.from(svg)).png().toFile(path.join(outDir, 'header.png'));
  console.log('header.png created');
}

// ---------------- BANNER (800x800) ----------------
async function createBanner() {
  const w = 800, h = 800;
  const cx = 380;
  const nC = { x: 300, y: 322, w: 160, h: 54 };
  const nH = { x: 320, y: 402, w: 120, h: 46 };
  const nB = { x: 300, y: 476, w: 160, h: 54 };
  const nD = { x: 300, y: 556, w: 160, h: 54 };

  const svg = `
  <svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">
    <rect width="${w}" height="${h}" fill="${BG}"/>
    ${grid(w, h)}
    ${corners(w, h)}

    <text x="400" y="112" font-family="${MONO}" font-size="15" letter-spacing="3" fill="${TEAL}" fill-opacity="0.85" text-anchor="middle">// A DEBUGGING METHOD</text>
    <text x="400" y="172" font-family="${SANS}" font-size="44" font-weight="700" fill="${TEXT}" text-anchor="middle">Debugging the Web</text>
    <text x="400" y="220" font-family="${SANS}" font-size="44" font-weight="700" fill="${TEXT}" text-anchor="middle">the Right Way</text>
    <text x="400" y="260" font-family="${SANS}" font-size="22" fill="${TEAL}" text-anchor="middle">A method, not a guess</text>
    <line x1="320" y1="288" x2="480" y2="288" stroke="${MUTED}" stroke-width="1.5"/>

    ${magnifier(272, nC.y + nC.h / 2, 14)}
    ${node(nC.x, nC.y, nC.w, nC.h, TEAL, 'Component', '')}
    <text x="480" y="${nC.y + 24}" font-family="${MONO}" font-size="13" fill="${TEAL}">SYMPTOM</text>
    <text x="480" y="${nC.y + 42}" font-family="${MONO}" font-size="12" fill="${SUB}">observed here</text>
    ${arrowDown(cx, nC.y + nC.h, nH.y)}

    ${node(nH.x, nH.y, nH.w, nH.h, MUTED, 'Hook', '')}
    ${arrowDown(cx, nH.y + nH.h, nB.y)}

    ${node(nB.x, nB.y, nB.w, nB.h, RED, 'Cache', '')}
    <text x="480" y="${nB.y + 33}" font-family="${MONO}" font-size="13" fill="${RED}">THE BUG</text>
    ${arrowDown(cx, nB.y + nB.h, nD.y)}

    ${node(nD.x, nD.y, nD.w, nD.h, GREEN, 'Database', '')}
    <text x="480" y="${nD.y + 33}" font-family="${MONO}" font-size="12" fill="${GREEN}">source of truth</text>

    <rect x="90" y="662" width="620" height="52" rx="9" fill="none" stroke="${MUTED}" stroke-width="1.5"/>
    <text x="400" y="694" font-family="${MONO}" font-size="14.5" fill="${SUB}" text-anchor="middle">Reproduce &#183; Read the evidence &#183; Walk the tree &#183; Prove yourself wrong</text>
    <text x="400" y="748" font-family="${MONO}" font-size="13" letter-spacing="2" fill="${LINE}" text-anchor="middle">ITSCOMPILICATED.DEV</text>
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
