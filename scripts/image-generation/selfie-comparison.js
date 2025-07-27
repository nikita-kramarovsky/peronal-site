import sharp from 'sharp';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '../..');

async function createSelfieComparison() {
  try {
    // Configuration
    const canvasWidth = 800;
    const canvasHeight = 370;
    const imageWidth = 350;
    const imageHeight = 300;
    const gap = 50;
    const labelHeight = 40;
    
    // Source images
    const originalPath = '/home/nikita/Downloads/PXL_20250405_072710980.jpg';
    const tintinPath = '/home/nikita/Downloads/ChatGPT Image Apr 11, 2025, 02_34_14 PM.png';
    
    // Load and resize images
    const originalBuffer = await sharp(originalPath)
      .resize(imageWidth, imageHeight, { fit: 'inside', withoutEnlargement: true })
      .png()
      .toBuffer();
    
    const tintinBuffer = await sharp(tintinPath)
      .resize(imageWidth, imageHeight, { fit: 'inside', withoutEnlargement: true })
      .png()
      .toBuffer();
    
    // Get actual dimensions of resized images
    const originalMeta = await sharp(originalBuffer).metadata();
    const tintinMeta = await sharp(tintinBuffer).metadata();
    
    // Calculate positions for centering
    const leftImageX = (imageWidth - originalMeta.width) / 2 + 50;
    const rightImageX = imageWidth + gap + (imageWidth - tintinMeta.width) / 2 + 50;
    const imageY = 20;
    
    // Create SVG with labels
    const svg = `
      <svg width="${canvasWidth}" height="${canvasHeight}" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <style>
            .label { 
              font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; 
              font-size: 18px; 
              font-weight: 500; 
              fill: #434343; 
              text-anchor: middle; 
            }
          </style>
        </defs>
        <rect width="${canvasWidth}" height="${canvasHeight}" fill="white"/>
        <text x="${leftImageX + originalMeta.width / 2}" y="${imageY + imageHeight + 30}" class="label">Original</text>
        <text x="${rightImageX + tintinMeta.width / 2}" y="${imageY + imageHeight + 30}" class="label">Tintin Style</text>
      </svg>
    `;
    
    // Create base canvas
    const svgBuffer = Buffer.from(svg);
    const baseCanvas = await sharp(svgBuffer).png().toBuffer();
    
    // Composite all elements
    const outputPath = path.join(projectRoot, 'public', 'posts', 'starting-fresh', 'selfie-comparison.png');
    
    // Ensure directory exists
    await sharp({
      create: {
        width: canvasWidth,
        height: canvasHeight,
        channels: 4,
        background: { r: 255, g: 255, b: 255, alpha: 1 }
      }
    })
    .composite([
      { input: baseCanvas, top: 0, left: 0 },
      { input: originalBuffer, top: imageY, left: Math.round(leftImageX) },
      { input: tintinBuffer, top: imageY, left: Math.round(rightImageX) }
    ])
    .png()
    .toFile(outputPath);
    
    console.log(`Selfie comparison created successfully at: ${outputPath}`);
    console.log(`Canvas: ${canvasWidth}x${canvasHeight}px`);
    console.log(`Original image: ${originalMeta.width}x${originalMeta.height}px at (${Math.round(leftImageX)}, ${imageY})`);
    console.log(`Tintin image: ${tintinMeta.width}x${tintinMeta.height}px at (${Math.round(rightImageX)}, ${imageY})`);
    
  } catch (error) {
    console.error('Error creating selfie comparison:', error);
  }
}

createSelfieComparison();