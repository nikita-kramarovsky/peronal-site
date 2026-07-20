import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '../..');
const outDir = path.join(projectRoot, 'public', 'posts', 'keeping-up-with-technology');
fs.mkdirSync(outDir, { recursive: true });

// Title-free (see post-asset-conventions). Motif: one dev wired to many stacks —
// breadth / keeping up with the onslaught of technologies. Blueprint palette.
const BG = '#0d1b2e';
const GRID = 'rgba(120,170,210,0.05)';
const NODE = '#132639';
const LINE = '#5b7a99';
const TEAL = '#5ac8e0';
const AMBER = '#efb04d';
const TEXT = '#e6edf3';
const SANS = "Arial, Helvetica, sans-serif";
const MONO = "'Courier New', ui-monospace, monospace";

const TECHS = ['JavaScript', 'Java', 'C++', 'Node.js', 'Swift', 'Android'];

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

function pill(cx, cy, label, { stroke, w, h = 62, fontSize = 27, labelColor = TEXT }) {
  return `<rect x="${cx - w / 2}" y="${cy - h / 2}" width="${w}" height="${h}" rx="9" fill="${NODE}" stroke="${stroke}" stroke-width="2.5"/>` +
    `<text x="${cx}" y="${cy + fontSize * 0.35}" font-family="${SANS}" font-size="${fontSize}" font-weight="700" fill="${labelColor}" text-anchor="middle">${label}</text>`;
}

const chipW = (label, fs = 27) => Math.max(104, Math.round(label.length * fs * 0.6 + 34));

function ringSvg(w, h, cx, cy, rx, ry, hubW) {
  const pts = TECHS.map((label, i) => {
    const a = (-90 + i * (360 / TECHS.length)) * Math.PI / 180;
    return { label, x: cx + rx * Math.cos(a), y: cy + ry * Math.sin(a) };
  });
  const spokes = pts.map(p => `<line x1="${cx}" y1="${cy}" x2="${p.x.toFixed(1)}" y2="${p.y.toFixed(1)}" stroke="${LINE}" stroke-width="2.5"/>`).join('');
  const chips = pts.map(p => pill(p.x, p.y, p.label, { stroke: TEAL, w: chipW(p.label) })).join('');
  const hub = pill(cx, cy, 'you', { stroke: AMBER, w: hubW, h: 74, fontSize: 33, labelColor: AMBER });
  return `
    <rect width="${w}" height="${h}" fill="${BG}"/>
    ${grid(w, h)}
    ${corners(w, h)}
    ${spokes}
    ${chips}
    ${hub}`;
}

async function createBanner() {
  const w = 800, h = 800;
  const svg = `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">
    ${ringSvg(w, h, 400, 384, 220, 220, 150)}
    <text x="400" y="734" font-family="${MONO}" font-size="13" letter-spacing="2" fill="${LINE}" text-anchor="middle">ITSCOMPILICATED.DEV</text>
  </svg>`;
  await sharp(Buffer.from(svg)).png().toFile(path.join(outDir, 'banner.png'));
  console.log('banner.png created');
}

(async () => {
  try {
    await createBanner();
    console.log('Done. Assets in:', outDir);
  } catch (e) {
    console.error('Error creating asset:', e);
  }
})();
