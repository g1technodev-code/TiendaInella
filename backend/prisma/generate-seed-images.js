const fs = require("fs");
const path = require("path");

const UPLOADS_DIR = path.join(__dirname, "../uploads");
if (!fs.existsSync(UPLOADS_DIR)) fs.mkdirSync(UPLOADS_DIR, { recursive: true });

function svg({ file, color1, color2, label, emoji }) {
  const content = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 800 800">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${color1}"/>
      <stop offset="100%" stop-color="${color2}"/>
    </linearGradient>
  </defs>
  <rect width="800" height="800" fill="url(#g)"/>
  <text x="400" y="360" font-size="140" text-anchor="middle" dominant-baseline="middle">${emoji}</text>
  <text x="400" y="520" font-family="Segoe UI, Arial, sans-serif" font-size="40" font-weight="600" fill="rgba(255,255,255,0.92)" text-anchor="middle" dominant-baseline="middle">${label}</text>
</svg>`;
  fs.writeFileSync(path.join(UPLOADS_DIR, file), content, "utf8");
  console.log("wrote", file);
}

const items = [
  { file: "seed-remera-oversize.svg", color1: "#111111", color2: "#4c1d95", label: "Remera Oversize", emoji: "👕" },
  { file: "seed-buzo-canguro.svg", color1: "#9ca3af", color2: "#4c1d95", label: "Buzo Canguro Frisa", emoji: "🧥" },
  { file: "seed-campera-rompeviento.svg", color1: "#1d4ed8", color2: "#4c1d95", label: "Campera Rompeviento", emoji: "🧥" },
  { file: "seed-jean-slim.svg", color1: "#1e3a5f", color2: "#4c1d95", label: "Jean Slim Fit", emoji: "👖" },
  { file: "seed-iphone-13.svg", color1: "#334155", color2: "#0f172a", label: "iPhone 13", emoji: "📱" },
  { file: "seed-iphone-14.svg", color1: "#334155", color2: "#0f172a", label: "iPhone 14", emoji: "📱" },
  { file: "seed-iphone-15.svg", color1: "#334155", color2: "#0f172a", label: "iPhone 15", emoji: "📱" },
  { file: "seed-iphone-15-pro.svg", color1: "#334155", color2: "#0f172a", label: "iPhone 15 Pro", emoji: "📱" },
];

for (const item of items) svg(item);
