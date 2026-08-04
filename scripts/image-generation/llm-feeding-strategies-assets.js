import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '../..');
const outDir = path.join(projectRoot, 'public', 'posts', 'llm-speed-cost-accuracy');
fs.mkdirSync(outDir, { recursive: true });

// Three inline diagrams, one per feeding strategy, title-free, dark blueprint.
// The teaching contrast: chunk divides the INPUT (text sliced), split divides the QUESTIONS (fields
// partitioned across calls on the whole record). One pass does neither: one call, every field.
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
function doc(x, y, w, h, label, nlines) {
  const pad = 18;
  const widths = [0.74, 0.92, 0.58, 0.86, 0.5, 0.8];
  let lines = '';
  for (let i = 0; i < nlines; i++) {
    lines += `<rect x="${x + pad}" y="${y + pad + i * 20}" width="${(w - 2 * pad) * widths[i % widths.length]}" height="7" rx="3.5" fill="${MUTED}"/>`;
  }
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${NODE}" stroke="${LINE}" stroke-width="2.5"/>` +
    lines +
    `<text x="${x + w / 2}" y="${y + h - 16}" font-family="${MONO}" font-size="14" fill="${TEAL}" text-anchor="middle">${label}</text>`;
}
function slice(x, y, w, h, color) {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${NODE}" stroke="${color}" stroke-width="2"/>` +
    `<rect x="${x + 14}" y="${y + 16}" width="${(w - 28) * 0.8}" height="6" rx="3" fill="${MUTED}"/>` +
    `<rect x="${x + 14}" y="${y + 34}" width="${(w - 28) * 0.52}" height="6" rx="3" fill="${MUTED}"/>`;
}
function box(x, y, w, h, stroke, label, sub, labelSize = 24) {
  const cx = x + w / 2, cy = y + h / 2;
  const subline = sub ? `<text x="${cx}" y="${cy + 22}" font-family="${MONO}" font-size="14" fill="${stroke}" text-anchor="middle">${sub}</text>` : '';
  const dy = sub ? -3 : 8;
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${NODE}" stroke="${stroke}" stroke-width="3"/>` +
    `<text x="${cx}" y="${cy + dy}" font-family="${SANS}" font-size="${labelSize}" font-weight="700" letter-spacing="1" fill="${TEXT}" text-anchor="middle">${label}</text>` +
    subline;
}
function resultCard(x, y, w, h, color) {
  const fields = ['date', 'amount', 'email', 'order-id', 'qty', 'notes'];
  let rows = '';
  fields.forEach((f, i) => {
    rows += `<text x="${x + 20}" y="${y + 72 + i * 27}" font-family="${MONO}" font-size="16" fill="${TEXT}">${f}</text>`;
    rows += `<rect x="${x + w - 66}" y="${y + 60 + i * 27}" width="48" height="7" rx="3.5" fill="${MUTED}"/>`;
  });
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${NODE}" stroke="${color}" stroke-width="2.5"/>` +
    `<text x="${x + 20}" y="${y + 32}" font-family="${MONO}" font-size="14" letter-spacing="2" fill="${color}">RESULT</text>` +
    `<line x1="${x + 18}" y1="${y + 44}" x2="${x + w - 18}" y2="${y + 44}" stroke="${color}" stroke-opacity="0.3" stroke-width="1"/>` +
    rows;
}
// A stack of pieces (chunks or claims) — the pre-processed input that split runs over.
function stack(x, y, w, h, color) {
  let s = '';
  for (let i = 2; i >= 0; i--) {
    const ox = x + i * 11, oy = y + i * 11, front = i === 0;
    s += `<rect x="${ox}" y="${oy}" width="${w}" height="${h}" rx="8" fill="${NODE}" stroke="${color}" stroke-width="${front ? 2.5 : 1.5}" ${front ? '' : 'stroke-opacity="0.45"'}/>`;
    if (front) {
      s += `<rect x="${ox + 16}" y="${oy + 22}" width="${(w - 32) * 0.82}" height="6" rx="3" fill="${MUTED}"/>`;
      s += `<rect x="${ox + 16}" y="${oy + 42}" width="${(w - 32) * 0.6}" height="6" rx="3" fill="${MUTED}"/>`;
      s += `<rect x="${ox + 16}" y="${oy + 62}" width="${(w - 32) * 0.72}" height="6" rx="3" fill="${MUTED}"/>`;
    }
  }
  return s;
}
function arrow(x1, y1, x2, y2, color = LINE) {
  const a = Math.atan2(y2 - y1, x2 - x1), hl = 12, hw = 7;
  const bx = x2 - hl * Math.cos(a), by = y2 - hl * Math.sin(a);
  const px = Math.cos(a + Math.PI / 2), py = Math.sin(a + Math.PI / 2);
  return `<line x1="${x1}" y1="${y1}" x2="${bx}" y2="${by}" stroke="${color}" stroke-width="3"/>` +
    `<polygon points="${bx + hw * px},${by + hw * py} ${bx - hw * px},${by - hw * py} ${x2},${y2}" fill="${color}"/>`;
}
function caption(text, color) {
  return `<text x="${W / 2}" y="424" font-family="${MONO}" font-size="16" letter-spacing="0.5" fill="${color}" text-anchor="middle">${text}</text>`;
}
function frame(inner) {
  return `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
    <rect width="${W}" height="${H}" fill="${BG}"/>${grid(W, H)}${corners(W, H)}${inner}</svg>`;
}

// ---------------- ONE PASS: one call, every field ----------------
async function onePass() {
  const DOC = { x: 96, y: 140, w: 190, h: 170 };
  const M = { x: 520, y: 165, w: 280, h: 120 };
  const R = { x: 1050, y: 105, w: 200, h: 232 };
  const cy = 225;
  const inner =
    arrow(DOC.x + DOC.w, cy, M.x, cy, TEAL) +
    arrow(M.x + M.w, cy, R.x, cy, TEAL) +
    doc(DOC.x, DOC.y, DOC.w, DOC.h, 'record', 6) +
    box(M.x, M.y, M.w, M.h, TEAL, 'MODEL', 'one call') +
    resultCard(R.x, R.y, R.w, R.h, TEAL) +
    caption('one record, one call, every field', SOFT);
  await sharp(Buffer.from(frame(inner))).png().toFile(path.join(outDir, 'one-pass.png'));
  console.log('one-pass.png created');
}

// ---------------- CHUNK: slice the text; each slice its own call ----------------
async function chunk() {
  const sx = 96, sw = 200, sh = 60;
  const ys = [110, 195, 280];
  const mx = 470, mw = 200, mh = 60;
  const MERGE = { x: 760, y: 165, w: 150, h: 120 };
  const R = { x: 1050, y: 105, w: 200, h: 232 };
  let inner = '';
  ys.forEach((y) => {
    const scy = y + sh / 2;
    inner += arrow(sx + sw, scy, mx, scy, GREEN);
    inner += arrow(mx + mw, scy, MERGE.x, 225, GREEN);
  });
  inner += arrow(MERGE.x + MERGE.w, 225, R.x, 221, GREEN);
  ys.forEach((y) => { inner += slice(sx, y, sw, sh, GREEN); });
  ys.forEach((y) => { inner += box(mx, y, mw, mh, GREEN, 'MODEL', '', 19); });
  inner += box(MERGE.x, MERGE.y, MERGE.w, MERGE.h, GREEN, 'MERGE', '');
  inner += resultCard(R.x, R.y, R.w, R.h, GREEN);
  inner += `<text x="${sx + sw / 2}" y="372" font-family="${MONO}" font-size="14" fill="${GREEN}" text-anchor="middle">record, sliced</text>`;
  inner += caption('split the text: each slice its own call, run in parallel', SOFT);
  await sharp(Buffer.from(frame(inner))).png().toFile(path.join(outDir, 'chunk.png'));
  console.log('chunk.png created');
}

// ---------------- SPLIT: fewer fields per call, run over chunks or claims (not the raw record) ----------------
async function split() {
  const S = { x: 96, y: 168, w: 150, h: 112 };
  const dcy = 235;
  const cx = 470, cw = 320, ch = 66;
  const ys = [110, 196, 282];
  const subs = ['date · amount', 'email · order-id', 'qty · notes'];
  const MERGE = { x: 860, y: 185, w: 148, h: 100 };
  const R = { x: 1070, y: 118, w: 200, h: 232 };
  let inner = '';
  ys.forEach((y) => { inner += arrow(S.x + S.w, dcy, cx, y + ch / 2, AMBER); });
  ys.forEach((y) => { inner += arrow(cx + cw, y + ch / 2, MERGE.x, 235, AMBER); });
  inner += arrow(MERGE.x + MERGE.w, 235, R.x, 234, AMBER);
  inner += stack(S.x, S.y, S.w, S.h, AMBER);
  ys.forEach((y, i) => { inner += box(cx, y, cw, ch, AMBER, 'MODEL', subs[i], 20); });
  inner += box(MERGE.x, MERGE.y, MERGE.w, MERGE.h, AMBER, 'MERGE', '');
  inner += resultCard(R.x, R.y, R.w, R.h, AMBER);
  inner += `<text x="${S.x + S.w / 2 + 6}" y="322" font-family="${MONO}" font-size="14" fill="${AMBER}" text-anchor="middle">chunks / claims</text>`;
  inner += caption('split the questions: fewer fields per call, over chunks or claims (not the raw record)', SOFT);
  await sharp(Buffer.from(frame(inner))).png().toFile(path.join(outDir, 'split.png'));
  console.log('split.png created');
}

(async () => {
  try {
    await onePass();
    await chunk();
    await split();
    console.log('Done. Assets in:', outDir);
  } catch (e) {
    console.error('Error creating assets:', e);
  }
})();
