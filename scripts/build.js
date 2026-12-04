// AI NOTICE: Read AGENTS.md before making any changes.
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const rootDir = path.resolve(__dirname, '..');
const srcDir = path.join(rootDir, 'src');
const distFile = path.join(rootDir, 'dist', 'ha-smart-charger.js');

const modules = [
  'constants.js',
  'styles.js',
  'psu-3d.js',
  'telemetry.js',
  'battery-art.js',
  'battery.js',
  'card.js'
];

console.log('Building ha-smart-charger.js from src/ modules...');

let bundle = '/**\n * AI NOTICE: Read AGENTS.md before making any changes.\n *\n * XY6020L Smart Charger Card\n * HACS Custom Card for Home Assistant\n */\n(function() {\n  "use strict";\n\n';

for (const mod of modules) {
  const filePath = path.join(srcDir, mod);
  if (!fs.existsSync(filePath)) {
    console.error(`Error: Module file not found: ${filePath}`);
    process.exit(1);
  }
  const content = fs.readFileSync(filePath, 'utf8');
  bundle += `  // === Module: ${mod} ===\n`;
  // Indent content for clean nesting without trailing spaces on empty lines
  const lines = content.split('\n').map(l => l.trim() === '' ? '' : '  ' + l.trimEnd()).join('\n');
  bundle += lines + '\n\n';
}

bundle += '})();\n';

fs.mkdirSync(path.dirname(distFile), { recursive: true });
fs.writeFileSync(distFile, bundle, 'utf8');

console.log(`Bundle created: ${distFile} (${(bundle.length / 1024).toFixed(1)} KB)`);

try {
  execSync(`node --check ${distFile}`, { stdio: 'inherit' });
  console.log('Syntax check passed: OK');
} catch (err) {
  console.error('Syntax check failed!');
  process.exit(1);
}
