import sharp from 'sharp';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '../..');

// Wide/short header banner for the top of the post. Shares the palette, logo
// mark, and pipeline motif of the square card banner (stepbook-banner.js) but
// lays them out horizontally: brand on the left, the replay pipeline on the
// right. Branding pulled from stepbook.dev (VitePress dark theme).
const SANS = "'Inter','Liberation Sans','DejaVu Sans',sans-serif";
const MONO = "ui-monospace,'DejaVu Sans Mono',monospace";

const C = {
  bg: '#1b1b1f',
  elev: '#202127',
  line: '#2c2c32',
  text: '#dfdfd6',
  dim: '#98989f',
  faint: '#6a6a71',
  indigo: '#7c8cff',
  indigoLt: '#a8b1ff',
  cyan: '#22d3ee',
  purple: '#c084fc',
  green: '#3fcf8e',
};

// The stepbook mark, straight from /img/favicon.svg (64x64 viewBox).
function logoMark(x, y, scale) {
  return `<g transform="translate(${x},${y}) scale(${scale})">
    <rect x="13" y="14" width="8"  height="36" rx="2" fill="${C.indigo}"/>
    <rect x="24" y="17" width="22" height="8"  rx="2" fill="${C.cyan}"/>
    <rect x="24" y="28" width="30" height="8"  rx="2" fill="${C.purple}"/>
    <rect x="24" y="39" width="18" height="8"  rx="2" fill="${C.green}"/>
  </g>`;
}

// A pipeline step chip. Upstream chips replay from cache (dim, accent tint, ↻);
// the edited chip is highlighted in indigo.
function chip(cx, cy, accent, edited) {
  const w = 78, h = 56;
  if (edited) {
    return `
      <rect x="${cx - w / 2}" y="${cy - h / 2}" width="${w}" height="${h}" rx="9"
            fill="rgba(124,140,255,0.16)" stroke="${C.indigoLt}" stroke-width="2.5"/>
      <text x="${cx}" y="${cy + 6}" font-size="18" fill="${C.indigoLt}" text-anchor="middle" font-family="${MONO}">edit</text>`;
  }
  return `
    <rect x="${cx - w / 2}" y="${cy - h / 2}" width="${w}" height="${h}" rx="9"
          fill="${C.elev}" stroke="${C.line}" stroke-width="2"/>
    <rect x="${cx - w / 2}" y="${cy - h / 2}" width="5" height="${h}" rx="2.5" fill="${accent}"/>
    <text x="${cx}" y="${cy + 9}" font-size="26" fill="${accent}" text-anchor="middle">&#8635;</text>`;
}

async function createHeader() {
  const width = 1600;
  const height = 440;

  // Pipeline row on the right half.
  const chipY = 188;
  const centers = [745, 915, 1085, 1255, 1425];
  const accents = [C.cyan, C.purple, C.green, C.indigo, C.indigoLt];
  const chips = centers
    .map((cx, i) => {
      const edited = i === centers.length - 1;
      const arrow =
        i < centers.length - 1
          ? `<line x1="${cx + 44}" y1="${chipY}" x2="${centers[i + 1] - 44}" y2="${chipY}" stroke="${C.faint}" stroke-width="1.5" marker-end="url(#arrow)"/>`
          : '';
      return chip(cx, chipY, accents[i], edited) + arrow;
    })
    .join('');
  const rightCx = 1085;

  const svg = `<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg" font-family="${SANS}">
    <defs>
      <radialGradient id="glow" cx="26%" cy="14%" r="60%">
        <stop offset="0%" stop-color="#2a2b52" stop-opacity="0.55"/>
        <stop offset="100%" stop-color="${C.bg}" stop-opacity="0"/>
      </radialGradient>
      <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="${C.faint}"/>
      </marker>
    </defs>

    <!-- Background -->
    <rect width="${width}" height="${height}" fill="${C.bg}"/>
    <rect width="${width}" height="${height}" fill="url(#glow)"/>

    <!-- Brand (left) -->
    ${logoMark(96, 146, 2.1)}
    <text x="256" y="216" font-size="78" font-weight="bold" fill="${C.text}" letter-spacing="1">Stepbook</text>
    <text x="258" y="268" font-size="29" fill="${C.indigoLt}" letter-spacing="0.5">Storybook for typed pipelines</text>
    <text x="258" y="314" font-size="23" fill="${C.dim}">Edit one step, replay the rest for free.</text>

    <!-- Divider -->
    <line x1="690" y1="116" x2="690" y2="324" stroke="${C.line}" stroke-width="1"/>

    <!-- Pipeline: replay upstream, call only the edited step (right) -->
    ${chips}
    <text x="${rightCx}" y="250" font-size="19" fill="${C.dim}" text-anchor="middle" letter-spacing="0.4">replay upstream from cache &#183; call the model only on the step you edited</text>
    <text x="${rightCx}" y="306" font-size="36" fill="${C.text}" text-anchor="middle">from <tspan fill="${C.faint}">hundreds of calls</tspan> to <tspan fill="${C.green}" font-weight="bold">one</tspan></text>
  </svg>`;

  const outputPath = path.join(
    projectRoot,
    'public',
    'posts',
    'debugging-llm-pipelines-without-rerunning',
    'header.png'
  );

  await sharp(Buffer.from(svg)).png().toFile(outputPath);
  console.log(`Header banner created: ${outputPath}`);
}

createHeader().catch(console.error);
