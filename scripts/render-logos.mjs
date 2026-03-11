/**
 * render-logos.mjs — Render HiramLab SVG logos to WebP
 *
 * Font dependency: The SVG text elements reference two macOS-only fonts:
 *   - BodoniSvtyTwoOSITCTT-Bold (Bodoni 72 Oldstyle, ships with macOS)
 *   - ToppanBunkyuMidashiMinchoStdN-ExtraBold (from Affinity / macOS Japanese fonts)
 *
 * This script must be run on a Mac where these fonts are installed.
 * It renders each SVG at 2x resolution (2000×2000) and saves as WebP
 * so the raster output can be served cross-platform.
 *
 * Usage: node scripts/render-logos.mjs
 * Prerequisites: npx playwright install chromium (if not already installed)
 */

import { chromium } from "playwright";
import sharp from "sharp";
import { fileURLToPath } from "url";
import path from "path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const assetsDir = path.resolve(__dirname, "../public/assets");

const logos = [
  "main-lab-light",
  "main-lab-dark-yellow",
  "lab-short-light",
  "lab-short-dark-yellow",
];

async function main() {
  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: { width: 2000, height: 2000 },
    deviceScaleFactor: 1,
  });

  for (const name of logos) {
    const svgPath = path.join(assetsDir, `${name}.svg`);
    const outPath = path.join(assetsDir, `${name}.webp`);

    const page = await context.newPage();
    await page.goto(`file://${svgPath}`);

    // Wait for any embedded images to load
    await page.waitForLoadState("networkidle");

    const pngBuffer = await page.screenshot({
      omitBackground: true,
      type: "png",
    });

    await sharp(pngBuffer)
      .webp({ quality: 90, effort: 6 })
      .toFile(outPath);

    console.log(`✓ ${name}.webp`);
    await page.close();
  }

  await browser.close();
  console.log("\nDone — 4 WebP files written to public/assets/");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
