import { exec } from 'child_process';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '../..');

async function createDependencyTreeDiagram() {
  try {
    const outDir = path.join(projectRoot, 'public', 'posts', 'debugging-web-the-right-way');
    fs.mkdirSync(outDir, { recursive: true });
    const outputPath = path.join(outDir, 'method-dependency-tree.png');

    const mermaidDefinition = `
%%{init: {
  'theme': 'base',
  'themeVariables': {
    'fontFamily': 'Inter, sans-serif',
    'darkMode': true,
    'primaryColor': '#132639',
    'primaryTextColor': '#e6edf3',
    'primaryBorderColor': '#3d5a75',
    'lineColor': '#5b7a99',
    'secondaryColor': '#132639',
    'tertiaryColor': '#0d1b2e',
    'edgeLabelBackground': '#0d1b2e'
  }
}}%%
flowchart TB
    Symptom["🔎 Component<br/>renders the wrong value<br/><b>SYMPTOM · observed here</b>"]
    Hook["Hook"]
    Request["Request"]
    Endpoint["Endpoint"]
    Cache["⚠ Cache<br/>value becomes wrong here<br/><b>THE BUG</b>"]
    DB["Database<br/>source of truth"]

    Symptom --> Hook
    Hook --> Request
    Request --> Endpoint
    Endpoint --> Cache
    Cache --> DB

    Down["⬇ Walk DOWN<br/>where did this value come from?"]
    Up["⬆ Walk UP<br/>what else consumes it?"]

    Down -. trace backward .-> Symptom
    Up -. then check dependents .-> DB

    classDef symptom fill:#1b3350,stroke:#5ac8e0,stroke-width:2px,color:#e6edf3;
    classDef bug fill:#3a1f22,stroke:#e05252,stroke-width:3px,color:#ffd9d9;
    classDef normal fill:#132639,stroke:#3d5a75,stroke-width:1.5px,color:#c9d6e2;
    classDef source fill:#163a2e,stroke:#4ade9e,stroke-width:2px,color:#d6f7e8;
    classDef note fill:#0d1b2e,stroke:#5b7a99,stroke-width:1px,color:#8fb2cc,font-style:italic;

    class Symptom symptom;
    class Cache bug;
    class Hook,Request,Endpoint normal;
    class DB source;
    class Down,Up note;
`;

    const tempMmdPath = path.join(__dirname, 'temp-dependency-tree.mmd');
    fs.writeFileSync(tempMmdPath, mermaidDefinition);

    // Scale up for a crisp asset
    const command = `npx -y @mermaid-js/mermaid-cli -i "${tempMmdPath}" -o "${outputPath}" -b "#0d1b2e" -s 3`;

    exec(command, { cwd: projectRoot }, (error, _stdout, stderr) => {
      fs.unlinkSync(tempMmdPath);
      if (error) {
        console.error('Error generating diagram:', error.message);
        return;
      }
      if (stderr) console.warn('Warning:', stderr);
      console.log(`Diagram created successfully at: ${outputPath}`);
    });
  } catch (error) {
    console.error('Error creating diagram:', error);
  }
}

createDependencyTreeDiagram();
