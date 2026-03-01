const sharp = require('sharp');
const fs = require('fs');

const svgCode = `
<svg width="512" height="512" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
  <rect width="512" height="512" fill="#0f0f0f"/>
  <circle cx="256" cy="256" r="200" stroke="#f59e0b" stroke-width="24" fill="none"/>
  <circle cx="256" cy="256" r="200" stroke="#22c55e" stroke-width="24" stroke-dasharray="1256" stroke-dashoffset="400" fill="none"/>
  <text x="256" y="276" font-family="system-ui, sans-serif" font-size="120" font-weight="bold" fill="#ffffff" text-anchor="middle">16</text>
  <text x="256" y="360" font-family="system-ui, sans-serif" font-size="40" font-weight="bold" fill="#22c55e" text-anchor="middle">h</text>
</svg>
`;

async function main() {
    const buffer = Buffer.from(svgCode);

    await sharp(buffer)
        .resize(512, 512)
        .png()
        .toFile('./public/icon-512.png');

    await sharp(buffer)
        .resize(192, 192)
        .png()
        .toFile('./public/icon-192.png');

    console.log('Icons generated successfully.');
}

main().catch(console.error);
