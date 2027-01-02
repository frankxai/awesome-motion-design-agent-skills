// Render every sample frame by frame, then check the live pages.
// Needs playwright and ffmpeg, on a clean checkout. Usage: node examples/showcase/render.mjs
import { createServer } from "node:http";
import { readFile, mkdir, stat } from "node:fs/promises";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import path from "node:path";
import assert from "node:assert/strict";

const require = createRequire(process.env.MODULES ? path.join(process.env.MODULES, "x.js") : import.meta.url);
const { chromium } = require("playwright");
const root = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(root, "renders"), work = path.join(root, "out");
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2" };
const server = createServer(async (req, res) => {
  const file = path.join(root, path.normalize(new URL(req.url, "http://x").pathname));
  try {
    const body = await readFile(file);
    res.writeHead(200, { "content-type": types[path.extname(file)] ?? "application/octet-stream" }).end(body);
  } catch { res.writeHead(404).end(); }
}).listen(4173);
const base = "http://localhost:4173";
// name, width, height, seconds, preview width, frames per second
const samples = [
  ["reel", 1080, 1920, 8, 432, 15], ["principles", 1080, 1350, 9, 540, 15], ["launch", 1080, 1080, 6, 540, 15],
  ["orbits", 1440, 900, 10, 960, 12], ["catalogue", 1440, 900, 8, 960, 15], ["hero", 1600, 720, 8, 1600, 12],
];
const ffmpeg = (...args) => execFileSync("ffmpeg", ["-loglevel", "error", "-y", ...args]);
await mkdir(out, { recursive: true });
const browser = await chromium.launch();
const errors = [];
const open = async (url, options) => {
  const page = await browser.newPage(options);
  page.on("pageerror", (e) => errors.push(`${url}: ${e.message}`));
  page.on("console", (m) => m.type() === "error" && errors.push(`${url}: ${m.text()}`));
  await page.goto(url, { waitUntil: "load" });
  await page.waitForFunction(() => window.sample);
  await page.evaluate(() => document.fonts.ready);
  return page;
};
for (const [name, width, height, seconds, preview, fps] of samples) {
  const frames = path.join(work, name);
  await mkdir(frames, { recursive: true });
  const page = await open(`${base}/${name}.html?capture`, { viewport: { width, height } });
  const total = seconds * fps;
  for (let i = 0; i < total; i++) {
    await page.evaluate((t) => window.sample.seek(t), i / fps);
    await page.screenshot({ path: path.join(frames, `${String(i).padStart(4, "0")}.png`) });
  }
  await page.close();
  const input = ["-framerate", String(fps), "-i", path.join(frames, "%04d.png")];
  const webp = path.join(out, `${name}.webp`);
  ffmpeg(...input, "-vf", `scale=${preview}:-2:flags=lanczos`, "-c:v", "libwebp_anim", "-q:v", "72", "-compression_level", "5", "-loop", "0", webp);
  ffmpeg(...input, "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "20", "-movflags", "+faststart", path.join(work, `${name}.mp4`));
  ffmpeg(...input, "-vf", `select='not(mod(n\\,${Math.floor(total / 8)}))',scale=480:-2,tile=4x2:padding=8`, "-frames:v", "1", path.join(work, `${name}-sheet.png`));
  console.log(name, total, "frames", (await stat(webp)).size, "bytes");
}
// Live pages: phone width, and reduced motion holding still.
for (const [name] of samples) {
  for (const reducedMotion of ["no-preference", "reduce"]) {
    const page = await open(`${base}/${name}.html`, { viewport: { width: 375, height: 812 }, reducedMotion });
    await page.waitForTimeout(600);
    const before = await page.screenshot();
    await page.waitForTimeout(900);
    const after = await page.screenshot({ path: path.join(work, `${name}-375-${reducedMotion}.png`) });
    if (reducedMotion === "reduce") assert.ok(before.equals(after), `${name} moves with reduced motion`);
    await page.close();
  }
}
// Catalogue: open, reverse mid-way, and land back where it started.
const page = await open(`${base}/catalogue.html`, { viewport: { width: 1440, height: 900 } });
const card = page.locator(".card").nth(1);
await page.waitForTimeout(400);
await card.click({ force: true });
await page.waitForTimeout(80);
await page.keyboard.press("Escape");
await page.waitForTimeout(900);
assert.deepEqual(await card.boundingBox(), { x: 624, y: 300, width: 752, height: 250 });
await card.press("Enter");
await page.waitForTimeout(900);
assert.equal(Math.round((await card.boundingBox()).width), 1080);
await page.screenshot({ path: path.join(work, "catalogue-open.png") });
// The cards behind an open one cannot be reached, and another opens even while this one is closing.
const other = page.locator(".card").nth(0);
assert.equal(await other.evaluate((c) => c.inert), true);
await page.keyboard.press("Escape");
await other.dispatchEvent("click");
await page.waitForTimeout(900);
assert.equal(Math.round((await other.boundingBox()).width), 1080);
assert.equal(Math.round((await card.boundingBox()).width), 752);
// Taking over during the scripted tour closes from what is on screen, without a jump.
const tour = await open(`${base}/catalogue.html`, { viewport: { width: 1440, height: 900 } });
await tour.waitForFunction(() => document.querySelector(".card").offsetWidth === 1080);
const width = await tour.evaluate(() => new Promise((done) => {
  dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
  requestAnimationFrame(() => done(document.querySelector(".card").offsetWidth));
}));
assert.ok(width > 700 && width < 1080, `tour takeover jumped to ${width}px`);
await browser.close();
server.close();
assert.deepEqual(errors, []);
console.log("OK: rendered, reduced motion still, interrupted open reverses, no page errors");
