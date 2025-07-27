import sharp from 'sharp';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '../..');

async function createWireframeEvolution() {
  try {
    // Configuration
    const totalWidth = 800;
    const totalHeight = 500;
    const imageWidth = totalWidth / 2;
    
    // Load and resize the sketch image (left side)
    const sketchPath = '/home/nikita/Downloads/PXL_20250727_053341094.jpg';
    const sketchBuffer = await sharp(sketchPath)
      .resize(imageWidth, totalHeight, { fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 1 } })
      .png()
      .toBuffer();
    
    // Load and resize the Figma wireframe (right side)
    const figmaPath = '/home/nikita/Downloads/Desktop - 1.png';
    const figmaBuffer = await sharp(figmaPath)
      .resize(imageWidth, totalHeight, { fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 1 } })
      .png()
      .toBuffer();
    
    // Create text labels
    const labelHeight = 40;
    const adjustedImageHeight = totalHeight - labelHeight;
    
    // Resize images to account for label space
    const sketchResized = await sharp(sketchPath)
      .resize(imageWidth, adjustedImageHeight, { fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 1 } })
      .png()
      .toBuffer();
    
    const figmaResized = await sharp(figmaPath)
      .resize(imageWidth, adjustedImageHeight, { fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 1 } })
      .png()
      .toBuffer();
    
    // Create SVG for labels
    const labelSvg = `
      <svg width="${totalWidth}" height="${labelHeight}">
        <text x="${imageWidth / 2}" y="25" font-family="Arial, sans-serif" font-size="16" text-anchor="middle" fill="#434343">Initial Sketch</text>
        <text x="${imageWidth + imageWidth / 2}" y="25" font-family="Arial, sans-serif" font-size="16" text-anchor="middle" fill="#434343">Figma Wireframe</text>
      </svg>
    `;
    
    const labelBuffer = Buffer.from(labelSvg);
    
    // Create the composite image
    const outputPath = path.join(projectRoot, 'public', 'posts', 'starting-fresh', 'wireframe-evolution.png');
    
    await sharp({
      create: {
        width: totalWidth,
        height: totalHeight,
        channels: 4,
        background: { r: 255, g: 255, b: 255, alpha: 1 }
      }
    })
    .composite([
      { input: sketchResized, left: 0, top: 0 },
      { input: figmaResized, left: imageWidth, top: 0 },
      { input: labelBuffer, left: 0, top: adjustedImageHeight }
    ])
    .png()
    .toFile(outputPath);
    
    console.log(`Wireframe evolution image created successfully at: ${outputPath}`);
    
  } catch (error) {
    console.error('Error creating wireframe evolution image:', error);
  }
}

createWireframeEvolution();