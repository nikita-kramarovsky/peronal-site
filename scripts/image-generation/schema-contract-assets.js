import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '../..');
const outDir = path.join(projectRoot, 'public', 'posts', 'schema-is-the-contract');
fs.mkdirSync(outDir, { recursive: true });

// Title-free by design. The motif: one schema is the contract at both ends. It feeds the model (in),
// and the same schema checks the model's output (out). Matching output passes green to the pipeline;
// malformed output is caught red at the boundary. A dashed link shows the check is the same schema.
const BG = '#0d1b2e';
const GRID = 'rgba(120,170,210,0.05)';
const NODE = '#132639';
const LINE = '#5b7a99';
const TEXT = '#e6edf3';
const SOFT = '#9db4cc';
const MUTED = '#5f7d99';
const TEAL = '#5ac8e0';
const GREEN = '#4ade9e';
const RED = '#e05252';
const SANS = "Arial, Helvetica, sans-serif";
const MONO = "'Courier New', ui-monospace, monospace";

const CONTRACT = ['- total: number [REQUIRED]', '- issued: string [REQUIRED]', '- items: array'];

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
function schemaCard(x, y, w, h) {
  let out = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${TEAL}" fill-opacity="0.06" stroke="${TEAL}" stroke-width="3"/>`;
  out += `<text x="${x + 18}" y="${y + 28}" font-family="${MONO}" font-size="14" letter-spacing="2" fill="${TEAL}">SCHEMA</text>`;
  out += `<line x1="${x + 16}" y1="${y + 40}" x2="${x + w - 16}" y2="${y + 40}" stroke="${TEAL}" stroke-opacity="0.3" stroke-width="1"/>`;
  CONTRACT.forEach((l, i) => { out += `<text x="${x + 18}" y="${y + 68 + i * 26}" font-family="${MONO}" font-size="15" fill="${TEXT}">${l}</text>`; });
  return out;
}
function box(x, y, w, h, color, label, sub, labelSize = 25) {
  const cx = x + w / 2, cy = y + h / 2;
  const subline = sub ? `<text x="${cx}" y="${cy + 22}" font-family="${MONO}" font-size="14" fill="${color}" text-anchor="middle">${sub}</text>` : '';
  const dy = sub ? -3 : 8;
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${color}" fill-opacity="0.06" stroke="${color}" stroke-width="3"/>` +
    `<text x="${cx}" y="${cy + dy}" font-family="${SANS}" font-size="${labelSize}" font-weight="700" letter-spacing="0.5" fill="${TEXT}" text-anchor="middle">${label}</text>` + subline;
}
function diamond(cx, cy, hw, hh, l1, l2, color = TEAL) {
  const pts = `${cx},${cy - hh} ${cx + hw},${cy} ${cx},${cy + hh} ${cx - hw},${cy}`;
  return `<polygon points="${pts}" fill="${color}" fill-opacity="0.06" stroke="${color}" stroke-width="3"/>` +
    `<text x="${cx}" y="${cy - 4}" font-family="${MONO}" font-size="17" fill="${TEXT}" text-anchor="middle">${l1}</text>` +
    `<text x="${cx}" y="${cy + 18}" font-family="${MONO}" font-size="17" fill="${TEXT}" text-anchor="middle">${l2}</text>`;
}
function arrow(x1, y1, x2, y2, color = LINE) {
  const a = Math.atan2(y2 - y1, x2 - x1), hl = 12, hw = 7;
  const bx = x2 - hl * Math.cos(a), by = y2 - hl * Math.sin(a);
  const px = Math.cos(a + Math.PI / 2), py = Math.sin(a + Math.PI / 2);
  return `<line x1="${x1}" y1="${y1}" x2="${bx}" y2="${by}" stroke="${color}" stroke-width="3"/>` +
    `<polygon points="${bx + hw * px},${by + hw * py} ${bx - hw * px},${by - hw * py} ${x2},${y2}" fill="${color}"/>`;
}
function chip(cx, cy, text, color) {
  const w = text.length * 9.5 + 18, h = 26;
  return `<rect x="${cx - w / 2}" y="${cy - h / 2}" width="${w}" height="${h}" rx="6" fill="${BG}" stroke="${color}" stroke-width="1.5"/>` +
    `<text x="${cx}" y="${cy + 6}" font-family="${MONO}" font-size="14" fill="${color}" text-anchor="middle">${text}</text>`;
}
function dashed(d, color) {
  return `<path d="${d}" fill="none" stroke="${color}" stroke-width="2" stroke-dasharray="6 6" stroke-opacity="0.6"/>`;
}

// ---------------- HEADER (1600x440) ----------------
async function createHeader() {
  const w = 1600, h = 440;
  const SC = { x: 64, y: 150, w: 300, h: 150 };
  const M = { x: 470, y: 196, w: 180, h: 88 };
  const D = { cx: 858, cy: 240, hw: 94, hh: 70 };
  const V = { x: 1170, y: 120, w: 360, h: 96 };
  const R = { x: 1170, y: 292, w: 360, h: 96 };

  const svg = `
  <svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">
    <rect width="${w}" height="${h}" fill="${BG}"/>
    ${grid(w, h)}
    ${corners(w, h)}

    ${dashed(`M ${SC.x + SC.w / 2} ${SC.y} Q ${(SC.x + SC.w / 2 + D.cx) / 2} 62 ${D.cx} ${D.cy - D.hh}`, TEAL)}
    <text x="${(SC.x + SC.w / 2 + D.cx) / 2}" y="52" font-family="${MONO}" font-size="14" letter-spacing="1" fill="${TEAL}" text-anchor="middle">same schema</text>

    ${arrow(SC.x + SC.w, 240, M.x, 240)}
    ${arrow(M.x + M.w, 240, D.cx - D.hw, 240)}
    ${arrow(905, 205, V.x, V.y + V.h / 2, GREEN)}
    ${arrow(905, 275, R.x, R.y + R.h / 2, RED)}

    ${schemaCard(SC.x, SC.y, SC.w, SC.h)}
    <text x="${SC.x + SC.w / 2}" y="${SC.y + SC.h + 26}" font-family="${MONO}" font-size="15" fill="${TEAL}" text-anchor="middle">the contract</text>
    ${box(M.x, M.y, M.w, M.h, TEAL, 'MODEL', '')}
    ${diamond(D.cx, D.cy, D.hw, D.hh, 'matches', 'schema?')}
    ${box(V.x, V.y, V.w, V.h, GREEN, 'VALID', 'into the pipeline')}
    ${box(R.x, R.y, R.w, R.h, RED, 'REJECTED', 'total came back "1,299.00"')}

    ${chip(417, 214, 'in', LINE)}
    ${chip(754, 214, 'output', LINE)}
    ${chip(1045, 168, 'match', GREEN)}
    ${chip(1045, 320, 'malformed', RED)}

    <text x="${w / 2}" y="418" font-family="${MONO}" font-size="16" letter-spacing="0.5" fill="${SOFT}" text-anchor="middle">one contract, both ends: malformed output fails a check at the boundary</text>
  </svg>`;

  await sharp(Buffer.from(svg)).png().toFile(path.join(outDir, 'header.png'));
  console.log('header.png created');
}

// ---------------- BANNER (800x800) ----------------
async function createBanner() {
  const w = 800, h = 800;
  const SC = { x: 250, y: 60, w: 300, h: 140 };
  const M = { x: 320, y: 266, w: 160, h: 78 };
  const D = { cx: 400, cy: 470, hw: 90, hh: 66 };
  const V = { x: 56, y: 600, w: 300, h: 92 };
  const R = { x: 444, y: 600, w: 300, h: 92 };

  const svg = `
  <svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">
    <rect width="${w}" height="${h}" fill="${BG}"/>
    ${grid(w, h)}
    ${corners(w, h)}

    ${dashed(`M ${SC.x + SC.w} ${SC.y + 44} Q ${SC.x + SC.w + 140} ${(SC.y + D.cy) / 2} ${D.cx + D.hw} ${D.cy}`, TEAL)}
    <text x="${SC.x + SC.w + 104}" y="${(SC.y + D.cy) / 2 - 4}" font-family="${MONO}" font-size="13" letter-spacing="1" fill="${TEAL}" text-anchor="middle">same schema</text>

    ${arrow(400, SC.y + SC.h, 400, M.y)}
    ${arrow(400, M.y + M.h, D.cx, D.cy - D.hh)}
    ${arrow(355, 503, V.x + V.w / 2, V.y, GREEN)}
    ${arrow(445, 503, R.x + R.w / 2, R.y, RED)}

    ${schemaCard(SC.x, SC.y, SC.w, SC.h)}
    ${box(M.x, M.y, M.w, M.h, TEAL, 'MODEL', '')}
    ${diamond(D.cx, D.cy, D.hw, D.hh, 'matches', 'schema?')}
    ${box(V.x, V.y, V.w, V.h, GREEN, 'VALID', 'passes through')}
    ${box(R.x, R.y, R.w, R.h, RED, 'REJECTED', 'caught at the door')}

    ${chip(446, 235, 'in', LINE)}
    ${chip(452, 375, 'output', LINE)}
    ${chip(252, 560, 'match', GREEN)}
    ${chip(556, 560, 'malformed', RED)}

    <text x="${w / 2}" y="726" font-family="${MONO}" font-size="15" letter-spacing="0.5" fill="${SOFT}" text-anchor="middle">one contract, both ends</text>
    <text x="${w / 2}" y="760" font-family="${MONO}" font-size="13" letter-spacing="2" fill="${LINE}" text-anchor="middle">ITSCOMPILICATED.DEV</text>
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
