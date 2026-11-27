// Regenerates raster brand assets in /public from inline SVG.
// Run: node scripts/generate-assets.mjs
import sharp from "sharp";
import { readFileSync } from "node:fs";

const mark = (s) => `
  <circle cx="${14 * s}" cy="${14 * s}" r="${9 * s}" fill="none" stroke="#F8FAFC" stroke-width="${3 * s}"/>
  <path d="M${20.5 * s} ${20.5 * s}L${26 * s} ${26 * s}" stroke="#3B82F6" stroke-width="${3 * s}" stroke-linecap="round"/>
  <circle cx="${26.5 * s}" cy="${26.5 * s}" r="${3 * s}" fill="#3B82F6"/>
  <circle cx="${14 * s}" cy="${14 * s}" r="${2.5 * s}" fill="#F8FAFC"/>`;

const favicon = readFileSync("public/favicon.svg");
await sharp(favicon, { density: 600 }).resize(180, 180).png().toFile("public/apple-touch-icon.png");
await sharp(favicon, { density: 600 }).resize(512, 512).png().toFile("public/logo.png");

const font = "Inter, 'Helvetica Neue', Helvetica, Arial, sans-serif";
const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#101C2D"/>
  <g stroke="rgba(148,163,184,0.10)">${Array.from({ length: 47 }, (_, i) => `<path d="M${i * 26} 0V630"/>`).join("")}${Array.from({ length: 25 }, (_, i) => `<path d="M0 ${i * 26}H1200"/>`).join("")}</g>
  <g transform="translate(80 80)">${mark(2)}</g>
  <text x="160" y="128" font-family="${font}" font-size="44" font-weight="600" fill="#F8FAFC" letter-spacing="-1.5">quantisys</text>
  <text x="80" y="330" font-family="${font}" font-size="72" font-weight="600" fill="#F8FAFC" letter-spacing="-2.5">Technology with purpose.</text>
  <text x="80" y="420" font-family="${font}" font-size="72" font-weight="600" fill="#94A3B8" letter-spacing="-2.5">Innovation with impact.</text>
  <text x="80" y="540" font-family="${font}" font-size="28" fill="#CBD5E1">Quantisys Consulting LLC · New Jersey, United States</text>
  <rect x="80" y="470" width="80" height="4" fill="#3B82F6"/>
</svg>`;
await sharp(Buffer.from(og)).png().toFile("public/og.png");
console.log("Assets generated.");
