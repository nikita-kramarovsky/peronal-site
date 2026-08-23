import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '../..');
const outDir = path.join(projectRoot, 'public', 'posts', 'you-got-promoted');
fs.mkdirSync(outDir, { recursive: true });

// Two inline diagrams for the "Don't Vote First" section, title-free, dark blueprint.
// buckets: you pick a container, you don't measure — 4L of work goes in the 5L bucket.
// effort-uncertainty: the team places the ticket on two axes and the number falls out.
const BG = '#0d1b2e';
const GRID = 'rgba(120,170,210,0.05)';
const NODE = '#132639';
const MUTED = '#5f7d99';
const LINE = '#5b7a99';
const TEXT = '#e6edf3';
const SOFT = '#9db4cc';
const TEAL = '#5ac8e0';
const GREEN = '#4ade9e';
const AMBER = '#efb04d';
const RED = '#e05252';
const SANS = "Arial, Helvetica, sans-serif";
const MONO = "'Courier New', ui-monospace, monospace";

const W = 1400, H = 460;

function grid(w, h, step = 50) {
  let s = '';
  for (let x = step; x < w; x += step) s += `<line x1="${x}" y1="0" x2="${x}" y2="${h}" stroke="${GRID}" stroke-width="1"/>`;
  for (let y = step; y < h; y += step) s += `<line x1="0" y1="${y}" x2="${w}" y2="${y}" stroke="${GRID}" stroke-width="1"/>`;
  return s;
}
function corners(w, h, inset = 22, len = 24) {
  const L = (x, y, dx, dy) => `<path d="M ${x + dx * len} ${y} L ${x} ${y} L ${x} ${y + dy * len}" stroke="${TEAL}" stroke-opacity="0.5" stroke-width="2" fill="none"/>`;
  return L(inset, inset, 1, 1) + L(w - inset, inset, -1, 1) + L(inset, h - inset, 1, -1) + L(w - inset, h - inset, -1, -1);
}
function caption(text, color) {
  return `<text x="${W / 2}" y="424" font-family="${MONO}" font-size="16" letter-spacing="0.5" fill="${color}" text-anchor="middle">${text}</text>`;
}
function frame(inner) {
  return `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
    <rect width="${W}" height="${H}" fill="${BG}"/>${grid(W, H)}${corners(W, H)}${inner}</svg>`;
}

// ---------------- BUCKETS: pick the container, don't measure ----------------
async function buckets() {
  const BASE = 330;
  const specs = [
    { v: 1, cx: 470, wt: 96, color: LINE, dim: true },
    { v: 2, cx: 600, wt: 104, color: LINE, dim: true },
    { v: 3, cx: 735, wt: 112, color: RED, dim: false, status: 'overflows' },
    { v: 5, cx: 890, wt: 126, color: GREEN, dim: false, status: 'fits' },
    { v: 8, cx: 1060, wt: 150, color: LINE, dim: true },
  ];

  // width of the vessel at a given fraction of its height (0 = floor, 1 = rim)
  const widthAt = (wt, wb, t) => wb + (wt - wb) * t;

  let inner = '';

  // the work being placed: a fixed 4 litres, regardless of which bucket you choose
  inner += `<rect x="96" y="196" width="180" height="108" rx="10" fill="${NODE}" stroke="${TEAL}" stroke-width="2.5"/>`;
  inner += `<text x="186" y="228" font-family="${MONO}" font-size="14" letter-spacing="2" fill="${TEAL}" text-anchor="middle">THE WORK</text>`;
  inner += `<line x1="118" y1="240" x2="254" y2="240" stroke="${TEAL}" stroke-opacity="0.3" stroke-width="1"/>`;
  inner += `<text x="186" y="284" font-family="${SANS}" font-size="38" font-weight="700" fill="${TEXT}" text-anchor="middle">4 L</text>`;
  inner += `<text x="186" y="332" font-family="${MONO}" font-size="14" fill="${SOFT}" text-anchor="middle">same work, either way</text>`;

  for (const s of specs) {
    const h = 40 + s.v * 18;
    const wb = s.wt * 0.72;
    const top = BASE - h;
    const stroke = s.dim ? LINE : s.color;
    const op = s.dim ? '0.55' : '1';

    // fill level if you poured 4 litres into a bucket of this capacity
    const t = 4 / s.v;
    const fillT = Math.min(1, t);
    const fillTop = BASE - h * fillT;

    if (!s.dim) {
      const wTop = widthAt(s.wt, wb, fillT);
      inner += `<path d="M ${s.cx - wb / 2} ${BASE} L ${s.cx + wb / 2} ${BASE} L ${s.cx + wTop / 2} ${fillTop} L ${s.cx - wTop / 2} ${fillTop} Z" fill="${s.color}" fill-opacity="0.16"/>`;
      inner += `<line x1="${s.cx - wTop / 2}" y1="${fillTop}" x2="${s.cx + wTop / 2}" y2="${fillTop}" stroke="${s.color}" stroke-width="2.5"/>`;
    }

    // the vessel itself, drawn over the fill
    inner += `<path d="M ${s.cx - s.wt / 2} ${top} L ${s.cx - wb / 2} ${BASE} L ${s.cx + wb / 2} ${BASE} L ${s.cx + s.wt / 2} ${top}" fill="none" stroke="${stroke}" stroke-opacity="${op}" stroke-width="2.5" stroke-linejoin="round"/>`;

    // where 4 litres would have reached if the walls were taller
    if (t > 1 && !s.dim) {
      const overTop = BASE - h * t;
      const wOver = widthAt(s.wt, wb, t);
      inner += `<line x1="${s.cx - wOver / 2}" y1="${overTop}" x2="${s.cx + wOver / 2}" y2="${overTop}" stroke="${s.color}" stroke-width="2" stroke-dasharray="6 5" stroke-opacity="0.85"/>`;
      inner += `<text x="${s.cx}" y="${overTop - 12}" font-family="${MONO}" font-size="13" fill="${s.color}" text-anchor="middle">4 L reaches here</text>`;
    }

    const labelColor = s.dim ? MUTED : s.color;
    inner += `<text x="${s.cx}" y="${BASE + 30}" font-family="${SANS}" font-size="22" font-weight="700" fill="${labelColor}" text-anchor="middle">${s.v} L</text>`;
    if (s.status) {
      inner += `<text x="${s.cx}" y="${BASE + 54}" font-family="${MONO}" font-size="14" fill="${s.color}" text-anchor="middle">${s.status}</text>`;
    }
  }

  inner += caption('you are choosing a container, not measuring the work', SOFT);
  await sharp(Buffer.from(frame(inner))).png().toFile(path.join(outDir, 'buckets.png'));
  console.log('buckets.png created');
}

// ---------------- EFFORT x UNCERTAINTY: the number falls out of the placement ----------------
async function effortUncertainty() {
  const CELL = 72;
  const X0 = 470, Y0 = 60;
  const FIB = [1, 2, 3, 5, 8, 13, 21];
  const LEVEL = [GREEN, GREEN, TEAL, TEAL, AMBER, AMBER, RED];

  let inner = '';

  // cells: value is fib(effort + uncertainty), so the low corner is a 1 and the high corner is a 21
  for (let j = 0; j < 4; j++) {
    for (let i = 0; i < 4; i++) {
      const idx = i + j;
      const x = X0 + i * CELL;
      const y = Y0 + (3 - j) * CELL;
      const color = LEVEL[idx];
      const corner = idx === 0 || idx === 6;
      inner += `<rect x="${x}" y="${y}" width="${CELL}" height="${CELL}" rx="6" fill="${color}" fill-opacity="${corner ? 0.2 : 0.1}" stroke="${color}" stroke-opacity="${corner ? 0.95 : 0.45}" stroke-width="${corner ? 2.5 : 1.5}"/>`;
      inner += `<text x="${x + CELL / 2}" y="${y + CELL / 2 + 9}" font-family="${SANS}" font-size="26" font-weight="700" fill="${corner ? TEXT : SOFT}" text-anchor="middle">${FIB[idx]}</text>`;
    }
  }

  const gridW = CELL * 4;
  const gridBottom = Y0 + gridW;

  // axes
  inner += `<line x1="${X0 - 16}" y1="${gridBottom + 16}" x2="${X0 + gridW}" y2="${gridBottom + 16}" stroke="${LINE}" stroke-width="2"/>`;
  inner += `<line x1="${X0 - 16}" y1="${gridBottom + 16}" x2="${X0 - 16}" y2="${Y0}" stroke="${LINE}" stroke-width="2"/>`;
  inner += `<text x="${X0 + gridW / 2}" y="${gridBottom + 42}" font-family="${MONO}" font-size="15" letter-spacing="2" fill="${SOFT}" text-anchor="middle">EFFORT</text>`;
  inner += `<text x="${X0 - 40}" y="${Y0 + gridW / 2}" font-family="${MONO}" font-size="15" letter-spacing="2" fill="${SOFT}" text-anchor="middle" transform="rotate(-90 ${X0 - 40} ${Y0 + gridW / 2})">UNCERTAINTY</text>`;

  // corner callouts
  inner += `<text x="${X0 + gridW + 34}" y="${Y0 + 26}" font-family="${MONO}" font-size="15" fill="${RED}">big, and nobody</text>`;
  inner += `<text x="${X0 + gridW + 34}" y="${Y0 + 48}" font-family="${MONO}" font-size="15" fill="${RED}">here has done it</text>`;
  inner += `<line x1="${X0 + gridW + 8}" y1="${Y0 + 34}" x2="${X0 + gridW + 26}" y2="${Y0 + 34}" stroke="${RED}" stroke-width="2" stroke-opacity="0.7"/>`;

  inner += `<text x="${X0 + gridW + 34}" y="${gridBottom - 34}" font-family="${MONO}" font-size="15" fill="${GREEN}">small, and you have</text>`;
  inner += `<text x="${X0 + gridW + 34}" y="${gridBottom - 12}" font-family="${MONO}" font-size="15" fill="${GREEN}">done it a hundred times</text>`;
  inner += `<line x1="${X0 + gridW + 8}" y1="${gridBottom - 26}" x2="${X0 + gridW + 26}" y2="${gridBottom - 26}" stroke="${GREEN}" stroke-width="2" stroke-opacity="0.7"/>`;

  inner += caption('the team places the ticket, the number falls out of where they placed it', SOFT);
  await sharp(Buffer.from(frame(inner))).png().toFile(path.join(outDir, 'effort-uncertainty.png'));
  console.log('effort-uncertainty.png created');
}

// The announcement that would have told you the job changed, written and never sent.
// Few words, big type, so it survives being scaled down to a card.
function memoCard(x, y, w, h, tilt, body) {
  const cx = x + w / 2, cy = y + h / 2;
  return `<rect x="${x + 12}" y="${y + 14}" width="${w}" height="${h}" rx="14" fill="#000" fill-opacity="0.28" transform="rotate(${tilt} ${cx} ${cy})"/>` +
    `<g transform="rotate(${tilt} ${cx} ${cy})">` +
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${NODE}" stroke="${TEAL}" stroke-width="4"/>` +
    body + `</g>`;
}
function stamp(cx, cy, label, size, angle = -13) {
  const bw = label.length * size * 0.78 + size * 1.6, bh = size * 2;
  return `<g transform="rotate(${angle} ${cx} ${cy})">` +
    `<rect x="${cx - bw / 2}" y="${cy - bh / 2}" width="${bw}" height="${bh}" rx="10" fill="${BG}" fill-opacity="0.5" stroke="${RED}" stroke-width="${size * 0.15}"/>` +
    `<text x="${cx}" y="${cy + size * 0.36}" font-family="${SANS}" font-size="${size}" font-weight="700" letter-spacing="${size * 0.14}" fill="${RED}" text-anchor="middle">${label}</text>` +
    `</g>`;
}

// ---------------- HEADER (1600x440) ----------------
async function createHeader() {
  const w = 1600, h = 440;
  const X = 300, Y = 46, SW = 1000, SH = 330, pad = 56;
  const body = `
    <text x="${X + pad}" y="${Y + 62}" font-family="${MONO}" font-size="20" letter-spacing="5" fill="${TEAL}">MEMO</text>
    <line x1="${X + pad}" y1="${Y + 84}" x2="${X + SW - pad}" y2="${Y + 84}" stroke="${TEAL}" stroke-opacity="0.3" stroke-width="2"/>
    <text x="${X + pad}" y="${Y + 128}" font-family="${MONO}" font-size="24" fill="${MUTED}">RE: YOUR PROMOTION</text>
    <text x="${X + pad}" y="${Y + 212}" font-family="${SANS}" font-size="58" font-weight="700" fill="${TEXT}">Your job changed.</text>
    <text x="${X + pad}" y="${Y + 286}" font-family="${SANS}" font-size="58" font-weight="700" fill="${GREEN}">Your title didn't.</text>
  `;
  const inner = memoCard(X, Y, SW, SH, -1.8, body) + stamp(1276, 300, 'UNSENT', 44);

  const svg = `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">
    <rect width="${w}" height="${h}" fill="${BG}"/>${grid(w, h)}${corners(w, h)}${inner}</svg>`;
  await sharp(Buffer.from(svg)).png().toFile(path.join(outDir, 'header.png'));
  console.log('header.png created');
}

// ---------------- BANNER (800x800) ----------------
async function createBanner() {
  const w = 800, h = 800;
  const X = 80, Y = 120, SW = 640, SH = 500, pad = 50;
  const body = `
    <text x="${X + pad}" y="${Y + 60}" font-family="${MONO}" font-size="19" letter-spacing="5" fill="${TEAL}">MEMO</text>
    <line x1="${X + pad}" y1="${Y + 82}" x2="${X + SW - pad}" y2="${Y + 82}" stroke="${TEAL}" stroke-opacity="0.3" stroke-width="2"/>
    <text x="${X + pad}" y="${Y + 124}" font-family="${MONO}" font-size="22" fill="${MUTED}">RE: YOUR PROMOTION</text>
    <text x="${X + pad}" y="${Y + 214}" font-family="${SANS}" font-size="52" font-weight="700" fill="${TEXT}">Your job</text>
    <text x="${X + pad}" y="${Y + 276}" font-family="${SANS}" font-size="52" font-weight="700" fill="${TEXT}">changed.</text>
    <text x="${X + pad}" y="${Y + 372}" font-family="${SANS}" font-size="52" font-weight="700" fill="${GREEN}">Your title</text>
    <text x="${X + pad}" y="${Y + 434}" font-family="${SANS}" font-size="52" font-weight="700" fill="${GREEN}">didn't.</text>
  `;
  const inner = memoCard(X, Y, SW, SH, -1.8, body) +
    stamp(568, 596, 'UNSENT', 42) +
    `<text x="${w / 2}" y="742" font-family="${MONO}" font-size="13" letter-spacing="2" fill="${LINE}" text-anchor="middle">ITSCOMPILICATED.DEV</text>`;

  const svg = `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">
    <rect width="${w}" height="${h}" fill="${BG}"/>${grid(w, h)}${corners(w, h)}${inner}</svg>`;
  await sharp(Buffer.from(svg)).png().toFile(path.join(outDir, 'banner.png'));
  console.log('banner.png created');
}

await buckets();
await effortUncertainty();
await createHeader();
await createBanner();
