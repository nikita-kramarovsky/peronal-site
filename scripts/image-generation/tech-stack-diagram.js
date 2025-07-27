import sharp from 'sharp';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '../..');

// Logo override config - replace with actual file paths if available
const logoOverrides = {
  typescript: '/home/nikita/Downloads/Icon Container(15).svg', // path/to/typescript-logo.png
  vite: '/home/nikita/Downloads/logo.svg',       // path/to/vite-logo.png
  react: '/home/nikita/Downloads/Icon Container.svg',      // path/to/react-logo.png
  css: '/home/nikita/Downloads/Icon Container(3).svg',        // path/to/css-logo.png
  docusaurus: '/home/nikita/Downloads/docusaurus_keytar.svg', // path/to/docusaurus-logo.png
  nextjs: '/home/nikita/Downloads/nextjs.svg',     // path/to/nextjs-logo.png
  gatsby: '/home/nikita/Downloads/gatsby.svg'      // path/to/gatsby-logo.png
};

// Generate fallback SVG logos
function generateLogo(tech) {
  const logoSize = 80;
  
  switch(tech) {
    case 'typescript':
      return `<svg width="${logoSize}" height="${logoSize}" viewBox="0 0 80 80">
        <rect width="80" height="80" rx="8" fill="#3178C6"/>
        <text x="40" y="55" font-family="sans-serif" font-size="32" font-weight="bold" text-anchor="middle" fill="white">TS</text>
      </svg>`;
      
    case 'vite':
      return `<svg width="${logoSize}" height="${logoSize}" viewBox="0 0 80 80">
        <defs>
          <linearGradient id="viteGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#41D1FF"/>
            <stop offset="100%" style="stop-color:#BD34FE"/>
          </linearGradient>
        </defs>
        <path d="M40 10 L65 60 L15 60 Z" fill="url(#viteGrad)"/>
        <circle cx="40" cy="25" r="3" fill="white"/>
      </svg>`;
      
    case 'react':
      return `<svg width="${logoSize}" height="${logoSize}" viewBox="0 0 80 80">
        <g fill="#61DAFB">
          <circle cx="40" cy="40" r="4" fill="#61DAFB"/>
          <ellipse cx="40" cy="40" rx="25" ry="10" fill="none" stroke="#61DAFB" stroke-width="2"/>
          <ellipse cx="40" cy="40" rx="25" ry="10" fill="none" stroke="#61DAFB" stroke-width="2" transform="rotate(60 40 40)"/>
          <ellipse cx="40" cy="40" rx="25" ry="10" fill="none" stroke="#61DAFB" stroke-width="2" transform="rotate(-60 40 40)"/>
        </g>
      </svg>`;
      
    case 'css':
      return `<svg width="${logoSize}" height="${logoSize}" viewBox="0 0 80 80">
        <polygon points="15,10 20,65 40,70 60,65 65,10" fill="#1572B6"/>
        <polygon points="40,15 40,65 55,62 58,15" fill="#33A9DC"/>
        <text x="40" y="45" font-family="sans-serif" font-size="16" font-weight="bold" text-anchor="middle" fill="white">CSS</text>
      </svg>`;
      
    case 'docusaurus':
      return `<svg width="${logoSize}" height="${logoSize}" viewBox="0 0 80 80">
        <circle cx="40" cy="40" r="35" fill="#25C2A0"/>
        <text x="40" y="50" font-family="sans-serif" font-size="32" font-weight="bold" text-anchor="middle" fill="white">D</text>
      </svg>`;
      
    case 'nextjs':
      return `<svg width="${logoSize}" height="${logoSize}" viewBox="0 0 80 80">
        <circle cx="40" cy="40" r="35" fill="#000000"/>
        <path d="M30 25 L50 40 L30 55 Z" fill="white"/>
      </svg>`;
      
    case 'gatsby':
      return `<svg width="${logoSize}" height="${logoSize}" viewBox="0 0 80 80">
        <circle cx="40" cy="40" r="35" fill="#663399"/>
        <text x="40" y="50" font-family="sans-serif" font-size="32" font-weight="bold" text-anchor="middle" fill="white">G</text>
      </svg>`;
      
    default:
      return `<rect width="${logoSize}" height="${logoSize}" fill="#ccc"/>`;
  }
}

// Load logo (override or fallback)
async function loadLogo(tech) {
  const overridePath = logoOverrides[tech];
  
  if (overridePath && fs.existsSync(overridePath)) {
    // Use override logo file
    return await sharp(overridePath)
      .resize(80, 80, { fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 0 } })
      .png()
      .toBuffer();
  } else {
    // Use generated SVG fallback
    const svgLogo = generateLogo(tech);
    return Buffer.from(svgLogo);
  }
}

async function createTechStackDiagram() {
  try {
    // Configuration
    const canvasWidth = 800;
    const canvasHeight = 400;
    const logoSize = 80;
    const logoSpacing = 140;
    const rowSpacing = 180;
    
    // Technology definitions
    const chosenTech = [
      { id: 'typescript', name: 'TypeScript' },
      { id: 'vite', name: 'Vite' },
      { id: 'react', name: 'React' },
      { id: 'css', name: 'CSS' }
    ];
    
    const rejectedTech = [
      { id: 'docusaurus', name: 'Docusaurus' },
      { id: 'nextjs', name: 'Next.js' },
      { id: 'gatsby', name: 'Gatsby' }
    ];
    
    // Calculate positions
    const chosenStartX = (canvasWidth - (chosenTech.length * logoSpacing - (logoSpacing - logoSize))) / 2;
    const rejectedStartX = (canvasWidth - (rejectedTech.length * logoSpacing - (logoSpacing - logoSize))) / 2;
    const chosenY = 80;
    const rejectedY = chosenY + rowSpacing;
    
    // Create base SVG
    let svgContent = `<svg width="${canvasWidth}" height="${canvasHeight}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <style>
          .tech-name { font-family: sans-serif; font-size: 14px; font-weight: 600; fill: #434343; text-anchor: middle; }
          .section-title { font-family: sans-serif; font-size: 18px; font-weight: 700; fill: #434343; text-anchor: middle; }
          .connection-line { stroke: #469778; stroke-width: 2; fill: none; }
          .red-slash { stroke: #DC2626; stroke-width: 10; stroke-linecap: round; }
        </style>
      </defs>
      
      <rect width="${canvasWidth}" height="${canvasHeight}" fill="white"/>
      
      <!-- Section titles -->
      <text x="${canvasWidth / 2}" y="30" class="section-title">Chosen Tech Stack</text>
      <text x="${canvasWidth / 2}" y="${rejectedY - 30}" class="section-title">Rejected Alternatives</text>`;
    
    // Add connection lines between chosen technologies
    for (let i = 0; i < chosenTech.length - 1; i++) {
      const x1 = chosenStartX + i * logoSpacing + logoSize;
      const x2 = chosenStartX + (i + 1) * logoSpacing;
      const y = chosenY + logoSize / 2;
      svgContent += `<line x1="${x1 + 10}" y1="${y}" x2="${x2 - 10}" y2="${y}" class="connection-line"/>`;
      svgContent += `<polygon points="${x2 - 10},${y - 4} ${x2 - 10},${y + 4} ${x2 - 2},${y}" fill="#469778"/>`;
    }
    
    svgContent += '</svg>';
    
    // Create base canvas
    const svgBuffer = Buffer.from(svgContent);
    let canvas = await sharp(svgBuffer).png().toBuffer();
    
    // Composite operations array
    const compositeOps = [];
    
    // Add chosen tech logos and labels
    for (let i = 0; i < chosenTech.length; i++) {
      const tech = chosenTech[i];
      const x = chosenStartX + i * logoSpacing;
      const logoBuffer = await loadLogo(tech.id);
      
      compositeOps.push({
        input: logoBuffer,
        top: chosenY,
        left: x
      });
      
      // Add tech name label
      const labelSvg = `<svg width="120" height="30">
        <text x="60" y="20" font-family="sans-serif" font-size="14" font-weight="600" text-anchor="middle" fill="#434343">${tech.name}</text>
      </svg>`;
      const labelBuffer = Buffer.from(labelSvg);
      
      compositeOps.push({
        input: labelBuffer,
        top: chosenY + logoSize + 10,
        left: x - 20
      });
    }
    
    // Add rejected tech logos with red slashes and labels
    for (let i = 0; i < rejectedTech.length; i++) {
      const tech = rejectedTech[i];
      const x = rejectedStartX + i * logoSpacing;
      const logoBuffer = await loadLogo(tech.id);
      
      compositeOps.push({
        input: logoBuffer,
        top: rejectedY,
        left: x
      });
      
      // Add dramatic red slash
      const slashSvg = `<svg width="${logoSize}" height="${logoSize}">
        <line x1="${logoSize - 10}" y1="10" x2="10" y2="${logoSize - 10}" stroke="#DC2626" stroke-width="10" stroke-linecap="round"/>
      </svg>`;
      const slashBuffer = Buffer.from(slashSvg);
      
      compositeOps.push({
        input: slashBuffer,
        top: rejectedY,
        left: x
      });
      
      // Add tech name label
      const labelSvg = `<svg width="120" height="30">
        <text x="60" y="20" font-family="sans-serif" font-size="14" font-weight="600" text-anchor="middle" fill="#434343">${tech.name}</text>
      </svg>`;
      const labelBuffer = Buffer.from(labelSvg);
      
      compositeOps.push({
        input: labelBuffer,
        top: rejectedY + logoSize + 10,
        left: x - 20
      });
    }
    
    // Apply all composite operations
    const outputPath = path.join(projectRoot, 'public', 'posts', 'starting-fresh', 'tech-stack-diagram.png');
    
    await sharp(canvas)
      .composite(compositeOps)
      .png()
      .toFile(outputPath);
    
    console.log(`Tech stack diagram created successfully at: ${outputPath}`);
    console.log(`Canvas: ${canvasWidth}x${canvasHeight}px`);
    console.log(`Chosen technologies: ${chosenTech.map(t => t.name).join(', ')}`);
    console.log(`Rejected technologies: ${rejectedTech.map(t => t.name).join(', ')}`);
    console.log('Logo overrides used:', Object.entries(logoOverrides).filter(([k, v]) => v).map(([k]) => k).join(', ') || 'None - using generated logos');
    
  } catch (error) {
    console.error('Error creating tech stack diagram:', error);
  }
}

createTechStackDiagram();