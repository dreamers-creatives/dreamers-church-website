#!/usr/bin/env node
/**
 * Visual comparison: live-site capture (left) vs local build (right).
 *
 *   node scripts/compare.mjs <path> [--base=http://localhost:4321] [--out=<dir>]
 *                                   [--only=desktop|mobile] [--capture=<name>]
 *                                   [--width=<px>] [--no-freeze]
 *
 *   <path>       page path, e.g. /  /beliefs  /es/give
 *   --base       running dev/preview server (default http://localhost:4321)
 *   --out        output folder (default $COMPARE_OUT or
 *                /private/tmp/claude-501/s/962500880968/scratchpad/compare/<page>/,
 *                falling back to <os tmp>/dreamers-compare/<page>/)
 *   --only       just one viewport
 *   --capture    capture screenshot name to compare against (default derived
 *                from <path>: "/" -> index, "/beliefs" -> beliefs, "/es/give" -> es/give)
 *   --width      width of EACH side in the output (default 720 desktop, 390 mobile)
 *   --no-freeze  leave CSS animations running (default: paused before the shot)
 *
 * It screenshots the local page full-page at 1440x900 (dpr 1) and at 390x844
 * (dpr 1, iPhone user agent), after scrolling through the page so lazy images
 * and appear-on-scroll effects have fired and fonts have loaded. The capture's
 * mobile screenshots are 3x (1170px), so both sides are scaled to the same
 * width. Output: side-by-side JPEGs sliced into ~2400px-tall chunks:
 *   <out>/desktop-01.jpg, desktop-02.jpg, ..., mobile-01.jpg, ...
 *   plus the raw local screenshots local-desktop.png / local-mobile.png.
 *
 * Needs: Google Chrome (/Applications/Google Chrome.app), playwright-core
 * (borrowed from ../capture/_scripts/node_modules, not a site dependency),
 * and python3 with Pillow for the image work.
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const siteRoot = path.resolve(here, '..');
const captureRoot = path.resolve(siteRoot, '../capture');
const CHROME = process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

// ---------- args ----------
const args = process.argv.slice(2);
const opt = Object.fromEntries(
  args.filter((a) => a.startsWith('--')).map((a) => {
    const [k, ...v] = a.slice(2).split('=');
    return [k, v.length ? v.join('=') : true];
  }),
);
const pagePath = args.find((a) => !a.startsWith('--'));
if (!pagePath || opt.help) {
  console.log(fs.readFileSync(fileURLToPath(import.meta.url), 'utf8').split('*/')[0]);
  process.exit(pagePath ? 0 : 1);
}
const base = (opt.base || 'http://localhost:4321').replace(/\/$/, '');
const captureName = opt.capture || (pagePath === '/' ? 'index' : pagePath.replace(/^\//, '').replace(/\/$/, ''));
const pageSlug = captureName.replace(/\//g, '_');
const defaultScratch = '/private/tmp/claude-501/s/962500880968/scratchpad';
const outDir = path.resolve(
  opt.out ||
    (process.env.COMPARE_OUT
      ? path.join(process.env.COMPARE_OUT, pageSlug)
      : fs.existsSync(defaultScratch)
        ? path.join(defaultScratch, 'compare', pageSlug)
        : path.join(os.tmpdir(), 'dreamers-compare', pageSlug)),
);
fs.mkdirSync(outDir, { recursive: true });

// ---------- playwright-core (borrowed from the capture tooling) ----------
async function loadPlaywright() {
  const candidates = [
    path.join(captureRoot, '_scripts/node_modules/playwright-core/index.mjs'),
    path.join(siteRoot, 'node_modules/playwright-core/index.mjs'),
  ];
  for (const c of candidates) if (fs.existsSync(c)) return import(pathToFileURL(c).href);
  throw new Error('playwright-core not found (expected in ../capture/_scripts/node_modules)');
}
const { chromium } = await loadPlaywright();

const viewports = {
  desktop: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 },
  mobile: {
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 1,
    isMobile: true,
    hasTouch: true,
    userAgent:
      'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1',
  },
};
const which = opt.only ? [opt.only] : ['desktop', 'mobile'];

const browser = await chromium.launch({ executablePath: CHROME });
const shots = {};
try {
  for (const name of which) {
    const ctx = await browser.newContext(viewports[name]);
    const page = await ctx.newPage();
    const url = base + pagePath;
    const res = await page.goto(url, { waitUntil: 'load', timeout: 60000 });
    if (!res || !res.ok()) throw new Error(`${url} -> HTTP ${res?.status()}`);
    await page.evaluate(() => document.fonts.ready);
    // Scroll through to trigger lazy images and appear-on-scroll.
    await page.evaluate(async () => {
      const step = Math.round(window.innerHeight * 0.6);
      for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 120));
      }
      window.scrollTo(0, 0);
    });
    await page.evaluate(async () => {
      const imgs = Array.from(document.images);
      await Promise.all(
        imgs.map((img) => (img.complete ? null : new Promise((r) => { img.onload = img.onerror = r; setTimeout(r, 8000); }))),
      );
      document.querySelectorAll('[data-appear]').forEach((el) => el.classList.add('is-visible'));
    });
    if (!opt['no-freeze']) {
      await page.addStyleTag({
        content: '*,*::before,*::after{animation-play-state:paused!important;transition:none!important;caret-color:transparent!important}',
      });
    }
    await page.waitForTimeout(600);
    const file = path.join(outDir, `local-${name}.png`);
    await page.screenshot({ path: file, fullPage: true });
    shots[name] = file;
    await ctx.close();
  }
} finally {
  await browser.close();
}

// ---------- side-by-side with Pillow ----------
const py = String.raw`
import sys
from PIL import Image, ImageDraw
cap_path, loc_path, out_prefix, width, chunk = sys.argv[1], sys.argv[2], sys.argv[3], int(sys.argv[4]), int(sys.argv[5])
def load(p):
    im = Image.open(p).convert('RGB')
    h = round(im.height * width / im.width)
    return im.resize((width, h), Image.LANCZOS)
cap = load(cap_path) if cap_path != '-' else None
loc = load(loc_path)
H = max(loc.height, cap.height if cap else 0)
gap, bar = 12, 26
n = 0
y = 0
while y < H:
    h = min(chunk, H - y)
    out = Image.new('RGB', (width * 2 + gap, h + bar), (255, 0, 255))
    d = ImageDraw.Draw(out)
    d.rectangle([0, 0, out.width, bar], fill=(30, 30, 30))
    d.text((8, 7), 'CAPTURE (live)  y=%d' % y, fill=(255, 255, 255))
    d.text((width + gap + 8, 7), 'LOCAL  y=%d' % y, fill=(255, 255, 255))
    if cap is not None and y < cap.height:
        out.paste(cap.crop((0, y, width, min(y + h, cap.height))), (0, bar))
    if y < loc.height:
        out.paste(loc.crop((0, y, width, min(y + h, loc.height))), (width + gap, bar))
    n += 1
    out.save('%s-%02d.jpg' % (out_prefix, n), quality=80)
    y += chunk
print(n)
`;

for (const name of which) {
  const capFile = path.join(captureRoot, 'screenshots', `${captureName}-${name}.png`);
  const capArg = fs.existsSync(capFile) ? capFile : '-';
  if (capArg === '-') console.warn(`(no capture screenshot ${capFile}; output shows local only)`);
  const width = Number(opt.width) || (name === 'desktop' ? 720 : 390);
  const chunk = name === 'desktop' ? 1200 : 2400; // ~2400px of original desktop height per chunk
  for (const f of fs.readdirSync(outDir)) if (f.startsWith(`${name}-`) && f.endsWith('.jpg')) fs.unlinkSync(path.join(outDir, f));
  const n = execFileSync('python3', ['-c', py, capArg, shots[name], path.join(outDir, name), String(width), String(chunk)])
    .toString()
    .trim();
  console.log(`${name}: ${n} chunk(s) -> ${path.join(outDir, name)}-01.jpg ...`);
}
console.log(`raw local screenshots in ${outDir}`);
