// Renders the Open Graph images (1200×630), Apple touch icon and PNG/ICO favicons into public/.
// Run with `npm run og` after changing the name, role or headline in src/data/profile.ts.
// Uses playwright-core; set CHROMIUM_PATH if Chromium isn't found automatically.
import { chromium } from 'playwright-core';
import { mkdir, readFile, writeFile } from 'node:fs/promises';

const name = 'Ravi Shankar Dubey';
const role = 'Senior Full-Stack Engineer · Angular · TypeScript · Node.js';
const site = 'ravishankardubey.in';

const editorial = `
<body style="margin:0;width:1200px;height:630px;background:#f6f3ee;color:#1b1a17;font-family:Georgia,serif;display:flex;flex-direction:column;justify-content:space-between;padding:80px;box-sizing:border-box">
  <div style="font:600 22px/1 system-ui,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#9a4321">${role}</div>
  <div style="font-size:92px;line-height:1.02;letter-spacing:-.02em">${name}</div>
  <div style="display:flex;justify-content:space-between;font:400 26px system-ui,sans-serif;color:#56524a;border-top:2px solid #e2dcd2;padding-top:28px"><span>Bengaluru, India · Open to relocation</span><span>${site}/editorial</span></div>
</body>`;

const consoleCard = `
<body style="margin:0;width:1200px;height:630px;background:#0f1115;color:#e7e9ee;font-family:ui-monospace,Menlo,monospace;display:flex;flex-direction:column;justify-content:space-between;padding:80px;box-sizing:border-box">
  <div style="font-size:26px;color:#f5a524">~/rsdubey</div>
  <div>
    <div style="font-size:28px;color:#f5a524;margin-bottom:20px">&gt; hello, world. I'm</div>
    <div style="font:700 96px/1 system-ui,sans-serif;letter-spacing:-.03em">${name}</div>
  </div>
  <div style="display:flex;justify-content:space-between;font-size:24px;color:#9aa3b2;border-top:1px solid #2e3441;padding-top:28px"><span>Senior Full-Stack Engineer · Bengaluru</span><span>${site}</span></div>
</body>`;

const icon = `
<body style="margin:0;width:180px;height:180px;background:#1b1a17;display:grid;place-items:center">
  <div style="font:600 84px Georgia,serif;color:#f0b08e">RD</div>
</body>`;

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
const page = await browser.newPage();
await mkdir('public/og', { recursive: true });

for (const [html, path, width, height] of [
  [editorial, 'public/og/editorial.png', 1200, 630],
  [consoleCard, 'public/og/console.png', 1200, 630],
  [icon, 'public/apple-touch-icon.png', 180, 180],
]) {
  await page.setViewportSize({ width, height });
  await page.setContent(html);
  await page.screenshot({ path, type: 'png' });
  console.log(`wrote ${path}`);
}

// Favicons are rendered from favicon.svg; search engines want multiples of 48px.
const svg = await readFile('public/favicon.svg', 'utf8');
const renderFavicon = async (size) => {
  // Chrome garbles transparent screenshots of very small viewports, so clip a larger one.
  await page.setViewportSize({ width: 800, height: 600 });
  await page.setContent(`<style>body{margin:0}svg{display:block;width:${size}px;height:${size}px}</style>${svg}`);
  return page.screenshot({ type: 'png', omitBackground: true, clip: { x: 0, y: 0, width: size, height: size } });
};

await writeFile('public/favicon-96x96.png', await renderFavicon(96));
console.log('wrote public/favicon-96x96.png');

// An .ico can hold a PNG as is: a 6-byte header and a 16-byte directory entry, then the PNG.
const png = await renderFavicon(48);
const header = Buffer.alloc(22);
header.writeUInt16LE(1, 2); // type: icon
header.writeUInt16LE(1, 4); // image count
header.writeUInt8(48, 6); // width
header.writeUInt8(48, 7); // height
header.writeUInt16LE(1, 10); // colour planes
header.writeUInt16LE(32, 12); // bits per pixel
header.writeUInt32LE(png.length, 14);
header.writeUInt32LE(header.length, 18); // image offset
await writeFile('public/favicon.ico', Buffer.concat([header, png]));
console.log('wrote public/favicon.ico');

await browser.close();
