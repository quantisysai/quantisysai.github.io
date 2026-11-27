// Regenerates raster brand assets in /public from inline SVG.
// Run: node scripts/generate-assets.mjs
import sharp from "sharp";
import { readFileSync } from "node:fs";

const mark = (s) => `
  <circle cx="${17 * s}" cy="${17 * s}" r="${11.5 * s}" fill="none" stroke="#FFFFFF" stroke-width="${3.5 * s}"/>
  <circle cx="${17 * s}" cy="${17 * s}" r="${3 * s}" fill="#FF8A1F"/>
  <path transform="scale(${s})" d="M24.5 24.5C26 31 31 35 37.5 35.5C37 29 33 24.5 26.5 23.5Z" fill="#C7F25C"/>`;

const wave = Array.from({ length: 12 }, (_, i) =>
  `<path d="M0 ${470 + i * 9} C360 ${400 + i * 16}, 780 ${640 - i * 12}, 1200 ${455 + i * 11}" stroke="${i < 6 ? "#FF8A1F" : "#C7F25C"}" stroke-width="1.6" fill="none" opacity="${(0.3 + i * 0.055).toFixed(2)}"/>`
).join("");

const favicon = readFileSync("public/favicon.svg");
await sharp(favicon, { density: 600 }).resize(180, 180).png().toFile("public/apple-touch-icon.png");
await sharp(favicon, { density: 600 }).resize(512, 512).png().toFile("public/logo.png");

const font = "Inter, 'Helvetica Neue', Helvetica, Arial, sans-serif";
const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#0B0B0D"/>
  <g transform="translate(80 70)">${mark(1.6)}</g>
  <text x="155" y="118" font-family="${font}" font-size="46" font-weight="700" fill="#FFFFFF" letter-spacing="-2.5">quantisys</text>
  <text x="80" y="290" font-family="${font}" font-size="82" font-weight="700" fill="#FFFFFF" letter-spacing="-4">Intelligence meets</text>
  <text x="80" y="380" font-family="${font}" font-size="82" font-weight="700" fill="#C7F25C" letter-spacing="-4">imagination.</text>
  ${wave}
  <text x="80" y="590" font-family="${font}" font-size="24" fill="#C8C8D0">PixelLeaf Studios · Enterprise products · Consulting — Quantisys Consulting LLC</text>
</svg>`;
await sharp(Buffer.from(og)).png().toFile("public/og.png");
console.log("Assets generated.");
