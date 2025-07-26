import sharp from 'sharp';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '../..');

async function createColorPaletteShowcase() {
  try {
    // Configuration
    const canvasWidth = 800;
    const canvasHeight = 700;
    const swatchSize = 60;
    const swatchGap = 10;
    const rowHeight = 120;
    const startY = 80;
    const startX = 40;
    
    // Color families from your colors.css with actual used values highlighted
    const colorFamilies = [
      {
        name: 'Amber Orange',
        usage: 'Primary - Headers & CTAs',
        actualColors: ['#ffca28', '#ffa000', '#ff6f00'], // 400, 700, 900
        colors: {
          50: '#fff8e1',
          100: '#ffecb3',
          200: '#ffe082',
          300: '#ffd54f',
          400: '#ffca28',
          500: '#ffc107',
          600: '#ffb300',
          700: '#ffa000',
          800: '#ff8f00',
          900: '#ff6f00'
        }
      },
      {
        name: 'Pastel Orange',
        usage: 'Background - Page backgrounds',
        actualColors: ['#FFFAE9', '#FFF4D2', '#F7DDAD'], // 100, 200, 500
        colors: {
          50: '#FFFBF5',
          100: '#FFFAE9',
          200: '#FFF4D2',
          300: '#FFEFC7',
          400: '#FFE9BC',
          500: '#F7DDAD',
          600: '#E0C99E',
          700: '#C8B490',
          800: '#B09F81',
          900: '#988A72'
        }
      },
      {
        name: 'Army Green',
        usage: 'Accent - Links & highlights',
        actualColors: ['#94CBB8'], // 200
        colors: {
          50: '#E7F1EE',
          100: '#BFDED3',
          200: '#94CBB8',
          300: '#6CB69C',
          400: '#55A789',
          500: '#469778',
          600: '#418A6C',
          700: '#3A7A5E',
          800: '#326A51',
          900: '#264E38'
        }
      },
      {
        name: 'Celestial Blue',
        usage: 'Tech - Technical elements',
        actualColors: ['#8AA0DF', '#0046B3', '#00369E'], // 200, 500, 700
        colors: {
          50: '#E1E8FF',
          100: '#B7C5F1',
          200: '#8AA0DF',
          300: '#5A7CCC',
          400: '#2F61C0',
          500: '#0046B3',
          600: '#003FAA',
          700: '#00369E',
          800: '#002C92',
          900: '#001B7D'
        }
      },
      {
        name: 'Black',
        usage: 'Text - Body text & labels',
        actualColors: ['#9D9D9D', '#434343', '#262626', '#000000'], // 400, 700, 800, 900
        colors: {
          50: '#F5F5F5',
          100: '#E9E9E9',
          200: '#D9D9D9',
          300: '#C4C4C4',
          400: '#9D9D9D',
          500: '#7B7B7B',
          600: '#555555',
          700: '#434343',
          800: '#262626',
          900: '#000000'
        }
      }
    ];
    
    const steps = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900];
    
    let svgContent = `<svg width="${canvasWidth}" height="${canvasHeight}" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <style>
            .title { font-family: sans-serif; font-size: 24px; font-weight: 600; fill: #434343; }
            .family-name { font-family: sans-serif; font-size: 14px; font-weight: 600; fill: #434343; }
            .usage { font-family: sans-serif; font-size: 12px; fill: #666; }
            .hex-code { font-family: monospace; font-size: 10px; fill: #666; }
            .step-label { font-family: sans-serif; font-size: 10px; fill: #888; }
          </style>
        </defs>
        
        <rect width="${canvasWidth}" height="${canvasHeight}" fill="white"/>
        
        <text x="${canvasWidth / 2}" y="35" class="title" text-anchor="middle">Colors Derived from the Tintin Aesthetic</text>`;
    
    colorFamilies.forEach((family, familyIndex) => {
      const y = startY + familyIndex * rowHeight;
      
      // Family name and usage (escape special characters)
      const familyName = family.name.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
      const usage = family.usage.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
      svgContent += `<text x="${startX}" y="${y - 10}" class="family-name">${familyName}</text>`;
      svgContent += `<text x="${startX}" y="${y + 5}" class="usage">${usage}</text>`;
      
      steps.forEach((step, stepIndex) => {
        const x = startX + stepIndex * (swatchSize + swatchGap);
        const color = family.colors[step];
        const isActualColor = family.actualColors.some(actualColor => 
          color.toLowerCase() === actualColor.toLowerCase()
        );
        
        // Highlight border for actual used color
        if (isActualColor) {
          svgContent += `<rect x="${x - 2}" y="${y + 15 - 2}" width="${swatchSize + 4}" height="${swatchSize + 4}" fill="none" stroke="#434343" stroke-width="2" rx="4"/>`;
        }
        
        // Color swatch
        svgContent += `<rect x="${x}" y="${y + 15}" width="${swatchSize}" height="${swatchSize}" fill="${color}" stroke="#ddd" stroke-width="1" rx="2"/>`;
        
        // Step label
        svgContent += `<text x="${x + swatchSize / 2}" y="${y + 85}" class="step-label" text-anchor="middle">${step}</text>`;
        
        // Hex code - escape any special characters
        const hexCode = color.toUpperCase().replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
        svgContent += `<text x="${x + swatchSize / 2}" y="${y + 97}" class="hex-code" text-anchor="middle">${hexCode}</text>`;
      });
    });
    
    svgContent += '</svg>';
    
    // Create and save the image
    const outputPath = path.join(projectRoot, 'public', 'posts', 'starting-fresh', 'color-palette-showcase.png');
    
    const svgBuffer = Buffer.from(svgContent);
    
    await sharp(svgBuffer)
      .png()
      .toFile(outputPath);
    
    console.log(`Color palette showcase created successfully at: ${outputPath}`);
    console.log(`Canvas: ${canvasWidth}x${canvasHeight}px`);
    console.log(`Generated ${colorFamilies.length} color families with ${steps.length} steps each`);
    console.log('Highlighted actual used colors:');
    colorFamilies.forEach(f => {
      console.log(`  ${f.name}: ${f.actualColors.join(', ')}`);
    });
    
  } catch (error) {
    console.error('Error creating color palette showcase:', error);
  }
}

createColorPaletteShowcase();