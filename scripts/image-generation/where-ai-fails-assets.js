import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '../..');
const outDir = path.join(projectRoot, 'public', 'posts', 'where-ai-coding-agents-fail');
fs.mkdirSync(outDir, { recursive: true });

// Title-free by design. The motif: the agent's attention (a magnifier + spotlight cone) lands on the
// plausible step (infer), which is fine, while the actual bug sits upstream in the dark (extract, flaky)
// and the wrong result falls out the end. It hunts the tidy culprit and stays 100% sure.
const BG = '#0d1b2e';
const GRID = 'rgba(120,170,210,0.05)';
const NODE = '#132639';
const LINE = '#5b7a99';
const TEXT = '#e6edf3';
const SOFT = '#9db4cc';
const TEAL = '#5ac8e0';
const GREEN = '#4ade9e';
const AMBER = '#efb04d';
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
function box(x, y, w, h, stroke, label, sub, fillOp = 0.05) {
  const cx = x + w / 2, cy = y + h / 2;
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${stroke}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="3"/>` +
    `<text x="${cx}" y="${cy - 2}" font-family="${SANS}" font-size="24" font-weight="700" letter-spacing="0.5" fill="${TEXT}" text-anchor="middle">${label}</text>` +
    `<text x="${cx}" y="${cy + 22}" font-family="${MONO}" font-size="14" fill="${stroke}" text-anchor="middle">${sub}</text>`;
}
function arrow(x1, y1, x2, y2, color = LINE) {
  const a = Math.atan2(y2 - y1, x2 - x1), hl = 12, hw = 7;
  const bx = x2 - hl * Math.cos(a), by = y2 - hl * Math.sin(a);
  const px = Math.cos(a + Math.PI / 2), py = Math.sin(a + Math.PI / 2);
  return `<line x1="${x1}" y1="${y1}" x2="${bx}" y2="${by}" stroke="${color}" stroke-width="3"/>` +
    `<polygon points="${bx + hw * px},${by + hw * py} ${bx - hw * px},${by - hw * py} ${x2},${y2}" fill="${color}"/>`;
}
function chip(cx, cy, text, color) {
  const w = text.length * 10 + 20, h = 28;
  return `<rect x="${cx - w / 2}" y="${cy - h / 2}" width="${w}" height="${h}" rx="6" fill="${BG}" stroke="${color}" stroke-width="1.5"/>` +
    `<text x="${cx}" y="${cy + 6}" font-family="${MONO}" font-size="15" letter-spacing="0.5" fill="${color}" text-anchor="middle">${text}</text>`;
}
// A spotlight cone from an apex down/across to a box edge — the agent's focus.
function cone(apexX, apexY, x1, y1, x2, y2, color) {
  return `<polygon points="${apexX},${apexY} ${x1},${y1} ${x2},${y2}" fill="${color}" fill-opacity="0.14"/>`;
}
// The agent's eye: an almond with an iris/pupil looking toward the target (px,py = gaze direction).
// The cone leaving the eye is its line of sight.
// W,H = visual half-width / half-height of the eye. Bézier control points sit at 2*H so the lid
// actually reaches H at the center (a quadratic curve only reaches half its control height).
function eye(cx, cy, W, H, color, px, py) {
  const almond = `M ${cx - W} ${cy} Q ${cx} ${cy - 2 * H} ${cx + W} ${cy} Q ${cx} ${cy + 2 * H} ${cx - W} ${cy} Z`;
  const iris = H * 0.85;
  const ix = cx + px * W * 0.20, iy = cy + py * H * 0.14;
  const id = `eyeclip_${Math.round(cx)}_${Math.round(cy)}`;
  return `<defs><clipPath id="${id}"><path d="${almond}"/></clipPath></defs>` +
    `<path d="${almond}" fill="${color}" fill-opacity="0.06" stroke="none"/>` +
    `<g clip-path="url(#${id})">` +
    `<circle cx="${ix}" cy="${iy}" r="${iris}" fill="${color}" fill-opacity="0.18" stroke="${color}" stroke-width="3"/>` +
    `<circle cx="${ix}" cy="${iy}" r="${iris * 0.44}" fill="${color}"/>` +
    `<circle cx="${ix - iris * 0.26}" cy="${iy - iris * 0.26}" r="${iris * 0.15}" fill="${TEXT}"/>` +
    `</g>` +
    `<path d="${almond}" fill="none" stroke="${color}" stroke-width="4"/>`;
}

// ---------------- HEADER (1600x440): horizontal chain, cone on the middle step ----------------
async function createHeader() {
  const w = 1600, h = 440;
  const bY = 236, bH = 104, bW = 290;
  const EX = { x: 200 }, IN = { x: 610 }, RE = { x: 1020 };
  const inCx = IN.x + bW / 2; // 755
  const lensX = inCx, lensY = 108, lensR = 44;

  const svg = `
  <svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">
    <rect width="${w}" height="${h}" fill="${BG}"/>
    ${grid(w, h)}
    ${corners(w, h)}

    ${cone(lensX, lensY + 40, IN.x + 12, bY, IN.x + bW - 12, bY, TEAL)}

    ${arrow(EX.x + bW, bY + bH / 2, IN.x, bY + bH / 2, AMBER)}
    ${arrow(IN.x + bW, bY + bH / 2, RE.x, bY + bH / 2, LINE)}

    ${box(EX.x, bY, bW, bH, AMBER, 'extract', 'flaky', 0.10)}
    ${box(IN.x, bY, bW, bH, GREEN, 'infer', 'looks fine', 0.12)}
    ${box(RE.x, bY, bW, bH, RED, 'result', 'wrong', 0.10)}

    ${eye(lensX, lensY, 88, 40, TEAL, 0, 1)}
    <text x="${lensX}" y="42" font-family="${MONO}" font-size="15" letter-spacing="2" fill="${TEAL}" text-anchor="middle">AGENT</text>
    ${chip(lensX - 162, lensY + 2, '100% sure', TEAL)}

    ${chip(EX.x + bW / 2, bY + bH + 30, 'the actual bug', AMBER)}
    <text x="${w / 2}" y="418" font-family="${MONO}" font-size="17" letter-spacing="0.5" fill="${SOFT}" text-anchor="middle">the cone lands on the plausible step; the bug is upstream, in the dark</text>
  </svg>`;

  await sharp(Buffer.from(svg)).png().toFile(path.join(outDir, 'header.png'));
  console.log('header.png created');
}

// ---------------- BANNER (800x800): vertical chain, cone from the right onto the middle step ----------------
async function createBanner() {
  const w = 800, h = 800;
  const bX = 158, bW = 300, bH = 100;
  const EX = { y: 150 }, IN = { y: 336 }, RE = { y: 522 };
  const inCy = IN.y + bH / 2; // 386
  const lensX = 640, lensY = inCy, lensR = 44;

  const svg = `
  <svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">
    <rect width="${w}" height="${h}" fill="${BG}"/>
    ${grid(w, h)}
    ${corners(w, h)}

    ${cone(lensX - 82, lensY, bX + bW, IN.y + 12, bX + bW, IN.y + bH - 12, TEAL)}

    ${arrow(bX + bW / 2, EX.y + bH, bX + bW / 2, IN.y, AMBER)}
    ${arrow(bX + bW / 2, IN.y + bH, bX + bW / 2, RE.y, LINE)}

    ${box(bX, EX.y, bW, bH, AMBER, 'extract', 'flaky', 0.10)}
    ${box(bX, IN.y, bW, bH, GREEN, 'infer', 'looks fine', 0.12)}
    ${box(bX, RE.y, bW, bH, RED, 'result', 'wrong', 0.10)}

    ${eye(lensX, lensY, 82, 38, TEAL, -1, 0)}
    <text x="${lensX}" y="${lensY - 66}" font-family="${MONO}" font-size="14" letter-spacing="2" fill="${TEAL}" text-anchor="middle">AGENT</text>
    ${chip(lensX, lensY + 74, '100% sure', TEAL)}
    ${chip(bX + bW / 2, EX.y - 30, 'the actual bug', AMBER)}

    <text x="${w / 2}" y="672" font-family="${MONO}" font-size="16" letter-spacing="0.5" fill="${SOFT}" text-anchor="middle">it lights the plausible step; the bug is upstream</text>
    <text x="${w / 2}" y="748" font-family="${MONO}" font-size="13" letter-spacing="2" fill="${LINE}" text-anchor="middle">ITSCOMPILICATED.DEV</text>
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
