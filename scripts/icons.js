const sharp = require('sharp');
const fs = require('fs');

fs.mkdirSync('build', { recursive: true });
fs.mkdirSync('assets', { recursive: true });

const svg = fs.readFileSync('icon.svg');

(async () => {
  await sharp(svg, { density: 300 }).resize(512, 512).png().toFile('build/icon.png');
  await sharp(svg, { density: 300 }).resize(1024, 1024).png().toFile('assets/icon-only.png');
  console.log('Iconos generados');
})();
