import sharp from 'sharp';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '../..');

async function createAIWorkflowDiagram() {
  try {
    // Configuration
    const width = 1200;
    const height = 480;
    const circleRadius = 50;
    const boxWidth = 240;
    const boxHeight = 100;
    const detailHeight = 80;
    
    // Colors from project palette
    const colors = {
      primary: '#FFA000',    // amber orange
      accent: '#469778',     // army green
      tech: '#0046B3',       // celestial blue
      text: '#434343',       // warm black
      background: '#FFFFFF',
      lightBlue: '#E3F2FD',
      teal: '#4DD0E1'
    };
    
    // Calculate positions for 4 steps (horizontal layout)
    const stepWidth = width / 4;
    const topY = 60;
    const circleY = topY + 60;
    const boxY = circleY + circleRadius + 20;
    const detailY = boxY + boxHeight + 10;
    
    // Atlas configuration
    const atlasPath = '/home/nikita/Downloads/icons.png';
    const atlasConfig = {
      iconSize: 512,    // Size of each icon in the atlas (1024x1024 total = 512x512 each)
      columns: 2,       // Number of columns in atlas (2x2 grid)
      icons: [
        { row: 0, col: 0 }, // Lightbulb position (top-left)
        { row: 0, col: 1 }, // Robot position (top-right)
        { row: 1, col: 0 }, // Magnifying glass position (bottom-left)
        { row: 1, col: 1 }, // Wrench position (bottom-right)
      ]
    };

    // Load atlas if specified
    const icons = [];
    if (atlasPath) {
      try {
        const atlas = sharp(atlasPath);
        const metadata = await atlas.metadata();
        
        for (const icon of atlasConfig.icons) {
          const buffer = await sharp(atlasPath).extract({ 
            left: icon.col * atlasConfig.iconSize, 
            top: icon.row * atlasConfig.iconSize, 
            width: atlasConfig.iconSize, 
            height: atlasConfig.iconSize 
          }).png().toBuffer();
          icons.push(`data:image/png;base64,${buffer.toString('base64')}`);
        }
        console.log(`Loaded ${icons.length} icons from atlas`);
      } catch (error) {
        console.error('Error loading or processing atlas:', error);
      }
    }

    // Content for each step
    const steps = [
      {
        title: 'Architect the solution',
        description: 'What do I want and why?',
        icon: icons[0],
      },
      {
        title: 'Delegate implementation', 
        description: 'Let the agent handle the details',
        icon: icons[1],
      },
      {
        title: 'Review and refine',
        description: 'Catch the inevitable issues and guide improvements', 
        icon: icons[2],
      },
      {
        title: 'Step in when needed',
        description: 'Sometimes it\'s faster to just fix it yourself',
        icon: icons[3],
      }
    ];

    // Create the SVG
    const svg = `
      <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="arrowhead" markerWidth="12" markerHeight="8" refX="10" refY="4" orient="auto">
            <polygon points="0 0, 12 4, 0 8" fill="${colors.text}" />
          </marker>
        </defs>
        
        <!-- Background -->
        <rect width="${width}" height="${height}" fill="${colors.background}"/>
        
        <!-- Title -->
        <text x="${width/2}" y="30" text-anchor="middle" 
              font-family="Arial, sans-serif" font-size="24" font-weight="bold" 
              fill="${colors.text}">AI Development Process</text>
        
        <!-- Steps -->
        ${steps.map((step, i) => {
          const x = stepWidth * i + stepWidth/2;
          
          return `
            <!-- Arrow (except for last step) -->
            ${i < steps.length - 1 ? `
              <line x1="${x + circleRadius + 10}" y1="${circleY}" 
                    x2="${x + stepWidth - circleRadius - 10}" y2="${circleY}" 
                    stroke="${colors.text}" stroke-width="2" marker-end="url(#arrowhead)"/>
            ` : ''}
            
            <!-- Circle with icon -->
            <circle cx="${x}" cy="${circleY}" r="${circleRadius}" 
                    fill="${colors.background}" stroke="${colors.text}" stroke-width="3"/>
            
            <!-- Image Icon -->
            <image href="${step.icon}" x="${x - 20}" y="${circleY - 20}" width="40" height="40"/>
            
            <!-- Title box -->
            <rect x="${x - boxWidth/2}" y="${boxY}" width="${boxWidth}" height="${boxHeight}" 
                  rx="8" ry="8" fill="${colors.teal}" stroke="none"/>
            
            <!-- Title text -->
            <text x="${x}" y="${boxY + boxHeight/2 + 5}" text-anchor="middle" 
                  font-family="Arial, sans-serif" font-size="16" font-weight="bold" 
                  fill="${colors.text}">${step.title}</text>
            
            <!-- Detail box -->
            <rect x="${x - boxWidth/2}" y="${detailY}" width="${boxWidth}" height="${detailHeight}" 
                  rx="8" ry="8" fill="${colors.lightBlue}" stroke="none"/>
            
            <!-- Detail text -->
            ${(() => {
              const words = step.description.split(' ');
              const maxCharsPerLine = 30; // Approximate chars that fit in 220px width with larger font
              const lines = [];
              let currentLine = '';
              
              for (const word of words) {
                if ((currentLine + ' ' + word).length <= maxCharsPerLine) {
                  currentLine = currentLine ? currentLine + ' ' + word : word;
                } else {
                  if (currentLine) lines.push(currentLine);
                  currentLine = word;
                }
              }
              if (currentLine) lines.push(currentLine);
              
              const lineHeight = 16;
              const startY = detailY + (detailHeight - (lines.length * lineHeight)) / 2 + 14;
              
              return lines.map((line, i) => 
                `<text x="${x}" y="${startY + i * lineHeight}" text-anchor="middle" 
                       font-family="Arial, sans-serif" font-size="16" 
                       fill="${colors.text}">${i === 0 ? '• ' : ''}${line}</text>`
              ).join('');
            })()}
          `;
        }).join('')}
      </svg>
    `;
    
    // Process and save
    const buffer = Buffer.from(svg);
    const outputPath = path.join(projectRoot, 'public', 'posts', 'starting-fresh', 'ai-workflow-diagram.png');
    
    await sharp(buffer)
      .png()
      .toFile(outputPath);
    
    console.log(`AI Workflow Diagram created successfully at: ${outputPath}`);
    
  } catch (error) {
    console.error('Error creating AI workflow diagram:', error);
  }
}

createAIWorkflowDiagram();