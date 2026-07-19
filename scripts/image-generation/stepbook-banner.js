import sharp from 'sharp';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '../..');

// Branding pulled from stepbook.dev (VitePress dark theme):
//   background #1b1b1f, elevated #202127, indigo brand #7c8cff / #a8b1ff,
//   logo-bar accents cyan #22d3ee, purple #c084fc, green #3fcf8e,
//   text #dfdfd6 / dim #98989f, Inter (base) + mono. Tagline: "Storybook for typed pipelines".
// Inter isn't installed locally; sans fallback is fine because all text is centre-anchored.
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

async function createBanner() {
  const width = 800;
  const height = 800;

  const chipY = 486;
  const centers = [180, 290, 400, 510, 620];
  const accents = [C.cyan, C.purple, C.green, C.indigo, C.indigoLt];

  const chips = centers
    .map((cx, i) => {
      const edited = i === centers.length - 1;
      const arrow =
        i < centers.length - 1
          ? `<line x1="${cx + 42}" y1="${chipY}" x2="${centers[i + 1] - 42}" y2="${chipY}" stroke="${C.faint}" stroke-width="1.5" marker-end="url(#arrow)"/>`
          : '';
      return chip(cx, chipY, accents[i], edited) + arrow;
    })
    .join('');

  const svg = `<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg" font-family="${SANS}">
    <defs>
      <radialGradient id="glow" cx="50%" cy="18%" r="55%">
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

    <!-- Logo mark + wordmark -->
    ${logoMark(352, 174, 1.6)}
    <text x="400" y="322" font-size="76" font-weight="bold" fill="${C.text}" text-anchor="middle" letter-spacing="1">Stepbook</text>
    <text x="400" y="372" font-size="33" fill="${C.indigoLt}" text-anchor="middle" letter-spacing="0.5">Storybook for typed pipelines</text>

    <line x1="250" y1="412" x2="550" y2="412" stroke="${C.line}" stroke-width="1"/>

    <!-- Pipeline: replay upstream, call only the edited step -->
    ${chips}
    <text x="400" y="566" font-size="28" fill="${C.dim}" text-anchor="middle" letter-spacing="0.5">replay the rest from cache</text>

    <!-- Value line -->
    <text x="400" y="628" font-size="42" font-weight="bold" fill="${C.text}" text-anchor="middle">from <tspan fill="${C.faint}">hundreds of calls</tspan> to <tspan fill="${C.green}">one</tspan></text>
  </svg>`;

  const outputPath = path.join(
    projectRoot,
    'public',
    'posts',
    'debugging-llm-pipelines-without-rerunning',
    'banner.png'
  );

  await sharp(Buffer.from(svg)).png().toFile(outputPath);
  console.log(`Banner created: ${outputPath}`);
}

createBanner().catch(console.error);
