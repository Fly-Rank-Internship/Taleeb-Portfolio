import { chromium } from "playwright";
import sharp from "sharp";

const outDir = "public/images";

// 1. Real captures of the live FYP Portal sign-in screen.
const browser = await chromium.launch();
const hideScrollbar =
  "::-webkit-scrollbar{display:none} html{scrollbar-width:none}";

const desktop = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
await desktop.goto("https://fypportaluoh.tech/", { waitUntil: "networkidle", timeout: 90000 });
await desktop.addStyleTag({ content: hideScrollbar });
await desktop.waitForTimeout(2500);
await desktop.screenshot({ path: `${outDir}/fyp-login-desktop.png` });
await desktop.close();

const mobile = await browser.newPage({
  viewport: { width: 390, height: 844 },
  isMobile: true,
  hasTouch: true,
  deviceScaleFactor: 1,
});
await mobile.goto("https://fypportaluoh.tech/", { waitUntil: "networkidle", timeout: 90000 });
await mobile.addStyleTag({ content: hideScrollbar });
await mobile.waitForTimeout(2500);
await mobile.screenshot({ path: `${outDir}/fyp-login-mobile.png` });
await mobile.close();
await browser.close();

// 2. Quiet warm-paper halftone texture: paper base, subtle grain and fibres,
//    slate halftone dots fading in from the right edge, terracotta bar bottom-left.
const W = 1400;
const H = 700;

let dots = "";
for (let x = 820; x <= W + 12; x += 11) {
  for (let y = -6; y <= H + 6; y += 11) {
    const t = (x - 820) / (W - 820);
    const fade = Math.pow(t, 1.7);
    if (fade < 0.03) continue;
    const r = 4.4 * Math.sqrt(fade);
    const rowShift = (Math.floor(y / 11) % 2) * 5.5;
    dots += `<circle cx="${(x + rowShift).toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(2)}" fill="#2F4B63" fill-opacity="${(0.35 + 0.55 * fade).toFixed(2)}"/>`;
  }
}

const fibres = [
  [120, 140, 140, 118], [420, 96, 446, 82], [700, 150, 716, 158], [980, 88, 1002, 74],
  [250, 420, 272, 432], [540, 500, 556, 488], [840, 430, 856, 444], [1120, 520, 1146, 534],
  [160, 600, 176, 588], [640, 610, 662, 598], [330, 290, 350, 300], [760, 300, 776, 288],
  [90, 330, 106, 342], [460, 660, 474, 646], [1030, 300, 1050, 312], [1240, 640, 1262, 652],
];
const fibreSvg = fibres
  .map(
    ([x1, y1, x2, y2]) =>
      `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="#C9BFA8" stroke-opacity="0.55" stroke-width="1.2" fill="none"/>`,
  )
  .join("");

const speckles = [
  [180, 230, 1.2], [510, 170, 1.0], [300, 560, 1.1], [880, 580, 1.0], [620, 250, 0.9],
  [1010, 190, 1.0], [410, 380, 0.9], [720, 520, 1.1], [1310, 130, 1.0], [1150, 620, 0.9],
];
const speckSvg = speckles
  .map(([cx, cy, r]) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#BFAF92" fill-opacity="0.5"/>`)
  .join("");

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" fill="#F7F2E7"/>
  <rect width="${W}" height="${H}" fill="url(#warm)"/>
  <defs>
    <radialGradient id="warm" cx="35%" cy="45%" r="80%">
      <stop offset="0%" stop-color="#FBF8EF" stop-opacity="0.9"/>
      <stop offset="100%" stop-color="#F2EAD9" stop-opacity="0.6"/>
    </radialGradient>
    <filter id="grain" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="7" result="n"/>
      <feColorMatrix in="n" type="saturate" values="0"/>
    </filter>
  </defs>
  <rect width="${W}" height="${H}" filter="url(#grain)" opacity="0.07"/>
  ${fibreSvg}
  ${speckSvg}
  ${dots}
  <rect x="0" y="645" width="408" height="14" fill="#C0643A"/>
</svg>`;

await sharp(Buffer.from(svg))
  .jpeg({ quality: 84, mozjpeg: true })
  .toFile(`${outDir}/hero-texture-option-b.jpg`);

console.log("Assets written to", outDir);
