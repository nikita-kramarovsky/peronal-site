import sharp from 'sharp';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '../..');

async function createBanner() {
  const width = 800;
  const height = 800;

  const svg = `<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg" font-family="monospace">
    <defs>
      <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
        <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#162030" stroke-width="1"/>
      </pattern>
      <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#0a1628"/>
        <stop offset="100%" stop-color="#0d1f3c"/>
      </linearGradient>
      <marker id="arrow-faded" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#2a4a6a"/>
      </marker>
      <marker id="arrow-green" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#3dd68c"/>
      </marker>
    </defs>

    <!-- Background -->
    <rect width="${width}" height="${height}" fill="url(#bg)"/>
    <rect width="${width}" height="${height}" fill="url(#grid)"/>

    <!-- Corner brackets -->
    <path d="M 30 50 L 30 30 L 50 30" stroke="#2a5a8a" stroke-width="2" fill="none"/>
    <path d="M 750 30 L 770 30 L 770 50" stroke="#2a5a8a" stroke-width="2" fill="none"/>
    <path d="M 30 750 L 30 770 L 50 770" stroke="#2a5a8a" stroke-width="2" fill="none"/>
    <path d="M 750 770 L 770 770 L 770 750" stroke="#2a5a8a" stroke-width="2" fill="none"/>

    <!-- Title -->
    <text x="400" y="85" font-size="30" font-weight="bold" fill="#ffffff" text-anchor="middle" letter-spacing="1">Querying S3 Directly</text>
    <text x="400" y="118" font-size="13" fill="#4a9eff" text-anchor="middle" letter-spacing="3">REMOVING RDS FROM THE PIPELINE</text>
    <line x1="80" y1="138" x2="720" y2="138" stroke="#162030" stroke-width="1.5"/>

    <!-- Section labels -->
    <text x="190" y="168" font-size="12" fill="#cc4444" text-anchor="middle" letter-spacing="4" font-weight="bold">BEFORE</text>
    <text x="600" y="168" font-size="12" fill="#3dd68c" text-anchor="middle" letter-spacing="4" font-weight="bold">AFTER</text>
    <line x1="400" y1="148" x2="400" y2="360" stroke="#162030" stroke-width="1.5" stroke-dasharray="6 3"/>

    <!-- BEFORE: S3 bucket -->
    <ellipse cx="80" cy="228" rx="33" ry="9" fill="#0d1f3c" stroke="#2a4a6a" stroke-width="1.5"/>
    <rect x="47" y="228" width="66" height="52" fill="none" stroke="#2a4a6a" stroke-width="1.5"/>
    <ellipse cx="80" cy="280" rx="33" ry="9" fill="none" stroke="#2a4a6a" stroke-width="1.5"/>
    <text x="80" y="303" font-size="11" fill="#2a4a6a" text-anchor="middle">S3</text>

    <!-- BEFORE: Arrow S3→RDS -->
    <line x1="115" y1="254" x2="152" y2="254" stroke="#2a4a6a" stroke-width="1.5" marker-end="url(#arrow-faded)"/>

    <!-- BEFORE: RDS cylinder -->
    <ellipse cx="205" cy="228" rx="40" ry="10" fill="#0d1f3c" stroke="#2a4a6a" stroke-width="1.5"/>
    <rect x="165" y="228" width="80" height="52" fill="none" stroke="#2a4a6a" stroke-width="1.5"/>
    <ellipse cx="205" cy="280" rx="40" ry="10" fill="none" stroke="#2a4a6a" stroke-width="1.5"/>
    <ellipse cx="205" cy="244" rx="40" ry="10" fill="none" stroke="#2a4a6a" stroke-width="1" stroke-dasharray="4 2"/>
    <text x="205" y="303" font-size="11" fill="#2a4a6a" text-anchor="middle">RDS</text>
    <!-- Red X over RDS -->
    <line x1="168" y1="222" x2="244" y2="288" stroke="#cc3333" stroke-width="2.5"/>
    <line x1="244" y1="222" x2="168" y2="288" stroke="#cc3333" stroke-width="2.5"/>

    <!-- BEFORE: Arrow RDS→App -->
    <line x1="248" y1="254" x2="288" y2="254" stroke="#2a4a6a" stroke-width="1.5" marker-end="url(#arrow-faded)"/>

    <!-- BEFORE: App box -->
    <rect x="291" y="230" width="64" height="48" rx="6" fill="none" stroke="#2a4a6a" stroke-width="1.5"/>
    <text x="323" y="259" font-size="11" fill="#2a4a6a" text-anchor="middle">App</text>

    <!-- AFTER: S3 bucket -->
    <ellipse cx="468" cy="228" rx="33" ry="9" fill="#061628" stroke="#4a9eff" stroke-width="2"/>
    <rect x="435" y="228" width="66" height="52" fill="none" stroke="#4a9eff" stroke-width="2"/>
    <ellipse cx="468" cy="280" rx="33" ry="9" fill="none" stroke="#4a9eff" stroke-width="2"/>
    <text x="468" y="303" font-size="11" fill="#4a9eff" text-anchor="middle">S3</text>

    <!-- AFTER: Direct arrow with S3 Select label -->
    <line x1="504" y1="254" x2="618" y2="254" stroke="#3dd68c" stroke-width="2" marker-end="url(#arrow-green)"/>
    <rect x="528" y="237" width="70" height="18" rx="3" fill="#061a0e" stroke="#3dd68c" stroke-width="1"/>
    <text x="563" y="250" font-size="9" fill="#3dd68c" text-anchor="middle" letter-spacing="1">S3 SELECT</text>

    <!-- AFTER: App box -->
    <rect x="621" y="230" width="64" height="48" rx="6" fill="none" stroke="#4a9eff" stroke-width="2"/>
    <text x="653" y="259" font-size="11" fill="#ffffff" text-anchor="middle">App</text>

    <!-- Stats -->
    <line x1="80" y1="368" x2="720" y2="368" stroke="#162030" stroke-width="1.5"/>

    <text x="210" y="435" font-size="54" font-weight="bold" fill="#cc4444" text-anchor="middle">Days</text>
    <text x="210" y="462" font-size="11" fill="#664444" text-anchor="middle" letter-spacing="2">RUNTIME BEFORE</text>

    <text x="400" y="432" font-size="40" fill="#4a9eff" text-anchor="middle">&#8594;</text>

    <text x="590" y="435" font-size="54" font-weight="bold" fill="#3dd68c" text-anchor="middle">Hours</text>
    <text x="590" y="462" font-size="11" fill="#2a7a5a" text-anchor="middle" letter-spacing="2">RUNTIME AFTER</text>

    <line x1="80" y1="480" x2="720" y2="480" stroke="#162030" stroke-width="1.5"/>

    <!-- Key text -->
    <text x="400" y="522" font-size="13" fill="#4a9eff" text-anchor="middle">No RDS instance &#183; No ingestion step &#183; No schema migrations</text>
    <text x="400" y="550" font-size="12" fill="#5a7a9a" text-anchor="middle">Filter at the source. Move only the data you need.</text>

    <!-- Circuit decoration -->
    <line x1="80" y1="582" x2="720" y2="582" stroke="#162030" stroke-width="1"/>
    <circle cx="120" cy="622" r="4" fill="#2a4a6a"/>
    <line x1="126" y1="622" x2="200" y2="622" stroke="#162030" stroke-width="1.5"/>
    <circle cx="200" cy="622" r="4" fill="#2a4a6a"/>
    <line x1="206" y1="622" x2="300" y2="622" stroke="#162030" stroke-width="1.5"/>
    <circle cx="300" cy="622" r="4" fill="#2a6a4a"/>
    <line x1="306" y1="622" x2="400" y2="622" stroke="#1a3a2a" stroke-width="1.5"/>
    <circle cx="400" cy="622" r="6" fill="#3dd68c"/>
    <line x1="406" y1="622" x2="500" y2="622" stroke="#1a4a3a" stroke-width="2"/>
    <circle cx="500" cy="622" r="5" fill="#3dd68c" opacity="0.8"/>
    <line x1="506" y1="622" x2="600" y2="622" stroke="#1a4a3a" stroke-width="2"/>
    <circle cx="600" cy="622" r="5" fill="#3dd68c" opacity="0.8"/>
    <line x1="606" y1="622" x2="680" y2="622" stroke="#1a4a3a" stroke-width="2"/>
    <circle cx="680" cy="622" r="4" fill="#3dd68c" opacity="0.7"/>

    <!-- AWS S3 Select badge -->
    <rect x="240" y="672" width="320" height="62" rx="8" fill="#061a10" stroke="#3dd68c" stroke-width="1.5"/>
    <text x="400" y="698" font-size="11" fill="#3dd68c" text-anchor="middle" letter-spacing="2" font-weight="bold">AWS S3 SELECT</text>
    <text x="400" y="718" font-size="10" fill="#4a9eff" text-anchor="middle">Server-side filtering &#183; CSV &#183; JSON &#183; Parquet</text>
    <text x="400" y="736" font-size="9" fill="#2a4a6a" text-anchor="middle">Query your data without moving it</text>

    <line x1="80" y1="758" x2="720" y2="758" stroke="#162030" stroke-width="1"/>
  </svg>`;

  const outputPath = path.join(
    projectRoot,
    'public',
    'posts',
    'querying-s3-directly-how-i-removed-rds-from-my-pipeline',
    'banner.png'
  );

  await sharp(Buffer.from(svg)).png().toFile(outputPath);
  console.log(`Banner created: ${outputPath}`);
}

createBanner().catch(console.error);
