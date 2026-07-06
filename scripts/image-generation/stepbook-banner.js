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
  const w = 58, h = 42;
  if (edited) {
    return `
      <rect x="${cx - w / 2}" y="${cy - h / 2}" width="${w}" height="${h}" rx="8"
            fill="rgba(124,140,255,0.14)" stroke="${C.indigoLt}" stroke-width="2"/>
      <text x="${cx}" y="${cy + 4}" font-size="12" fill="${C.indigoLt}" text-anchor="middle" font-family="${MONO}">edit</text>`;
  }
  return `
    <rect x="${cx - w / 2}" y="${cy - h / 2}" width="${w}" height="${h}" rx="8"
          fill="${C.elev}" stroke="${C.line}" stroke-width="1.5"/>
    <rect x="${cx - w / 2}" y="${cy - h / 2}" width="4" height="${h}" rx="2" fill="${accent}"/>
    <text x="${cx}" y="${cy + 5}" font-size="15" fill="${accent}" text-anchor="middle">&#8635;</text>`;
}

async function createBanner() {
  const width = 800;
  const height = 800;

  const centers = [224, 312, 400, 488, 576];
  const accents = [C.cyan, C.purple, C.green, C.indigo, C.indigoLt];

  const chips = centers
    .map((cx, i) => {
      const edited = i === centers.length - 1;
      const arrow =
        i < centers.length - 1
          ? `<line x1="${cx + 31}" y1="400" x2="${centers[i + 1] - 32}" y2="400" stroke="${C.line}" stroke-width="1.5" marker-end="url(#arrow)"/>`
          : '';
      return chip(cx, 400, accents[i], edited) + arrow;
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
    ${logoMark(352, 92, 1.6)}
    <text x="400" y="232" font-size="56" font-weight="bold" fill="${C.text}" text-anchor="middle" letter-spacing="1">Stepbook</text>
    <text x="400" y="273" font-size="21" fill="${C.indigoLt}" text-anchor="middle" letter-spacing="0.5">Storybook for typed pipelines</text>

    <line x1="200" y1="320" x2="600" y2="320" stroke="${C.line}" stroke-width="1"/>

    <!-- Pipeline: replay upstream, call only the edited step -->
    ${chips}
    <text x="400" y="452" font-size="12.5" fill="${C.dim}" text-anchor="middle" letter-spacing="0.5">replay upstream from cache &#183; call the model only on the step you edited</text>

    <!-- Value line -->
    <text x="400" y="522" font-size="22" fill="${C.text}" text-anchor="middle">from <tspan fill="${C.faint}">hundreds of calls</tspan> per iteration to <tspan fill="${C.green}" font-weight="bold">one</tspan></text>

    <!-- Supporting description -->
    <text x="400" y="566" font-size="15" fill="${C.dim}" text-anchor="middle">Edit one step, re-run only what changed &#8212; then diff to see exactly what it did.</text>

    <!-- Install badge -->
    <rect x="255" y="606" width="290" height="60" rx="10" fill="${C.elev}" stroke="${C.indigo}" stroke-width="1.5"/>
    <text x="400" y="634" font-size="15" fill="${C.indigoLt}" text-anchor="middle" font-family="${MONO}">npx @stepbook/cli init</text>
    <text x="400" y="654" font-size="11" fill="${C.faint}" text-anchor="middle">alpha &#183; runs locally &#183; nothing leaves your machine</text>

    <!-- Footer -->
    <text x="400" y="712" font-size="12.5" fill="${C.faint}" text-anchor="middle" letter-spacing="1.5">MIT-LICENSED &#183; ON NPM &#183; STEPBOOK.DEV</text>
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
