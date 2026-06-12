import fs from "node:fs/promises";
import path from "node:path";
import { chromium } from "file:///C:/Users/Administrator/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/.pnpm/playwright-core@1.60.0/node_modules/playwright-core/index.mjs";

const root = process.cwd();
const outDir = path.join(root, "promo", "export", "frames");
const width = 720;
const height = 1280;
const deviceScaleFactor = 1.5;
const fps = 30;
const duration = 20;
const totalFrames = fps * duration;
const edgePath = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const pageUrl = "http://127.0.0.1:4180/promo/wordpal-product-animation.html";

await fs.rm(outDir, { recursive: true, force: true });
await fs.mkdir(outDir, { recursive: true });

const browser = await chromium.launch({
  executablePath: edgePath,
  headless: true,
  args: [
    "--disable-background-timer-throttling",
    "--disable-renderer-backgrounding",
    "--disable-backgrounding-occluded-windows",
    "--hide-scrollbars"
  ]
});

const page = await browser.newPage({
  viewport: { width, height },
  deviceScaleFactor
});

for (let frame = 0; frame < totalFrames; frame += 1) {
  const time = frame / fps;
  const url = `${pageUrl}?t=${time.toFixed(5)}`;
  await page.goto(url, { waitUntil: "domcontentloaded", timeout: 15000 });
  await page.waitForTimeout(35);
  await page.screenshot({
    path: path.join(outDir, `frame-${String(frame + 1).padStart(5, "0")}.png`),
    fullPage: false
  });
  if ((frame + 1) % 60 === 0) {
    console.log(`Rendered ${frame + 1}/${totalFrames}`);
  }
}

await browser.close();
console.log(`Rendered ${totalFrames} frames to ${outDir}`);
