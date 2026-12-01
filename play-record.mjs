// Records real gameplay + prompt/editor frames for the bounty video.
// Headless Chrome via playwright (executablePath = chrome-headless-shell).
// Run from anywhere: node play-record.mjs
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire("/home/hatch/workspace/makefun/tools/node_modules/playwright/package.json");
const { chromium } = require("playwright");

const dir = dirname(fileURLToPath(import.meta.url));
const work = join(dir, "video-work");
const frames = join(work, "frames");
mkdirSync(join(frames, "game"), { recursive: true });
mkdirSync(join(frames, "prompt"), { recursive: true });
mkdirSync(join(frames, "editor"), { recursive: true });

const CHROME = "/home/hatch/workspace/makefun/tools/chrome-headless-shell/linux-157.0.8103.78/chrome-headless-shell-linux64/chrome-headless-shell";
const GAME_URL = "file://" + join(dir, "index.html");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const log = [];
const errors = [];

const browser = await chromium.launch({
  executablePath: CHROME,
  args: ["--no-sandbox", "--disable-dev-shm-usage", "--force-device-scale-factor=1"],
});
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
page.on("pageerror", (e) => errors.push(String(e)));

// ---------- Segment A: prompt typing frames ----------
const PROMPT_LEN = 193; // chars in the prompt (approx; slice clamps anyway)
for (let i = 0; i <= 10; i++) {
  const chars = Math.round((PROMPT_LEN * i) / 10);
  await page.goto("file://" + join(work, "prompt.html") + "?chars=" + chars);
  await sleep(120);
  await page.screenshot({ path: join(frames, "prompt", `p-${String(i).padStart(2, "0")}.png`) });
}
await page.goto("file://" + join(work, "prompt.html") + "?chars=9999");
await sleep(150);
await page.screenshot({ path: join(frames, "prompt", "p-11.png") });
log.push("prompt frames: 12");

// ---------- Segment B: editor scroll shots ----------
await page.goto("file://" + join(work, "editor.html"));
await sleep(300);
const docH = await page.evaluate(() => document.body.scrollHeight);
log.push("editor docHeight=" + docH);
const stops = [0, 420, 840, 1260, 1680, 2100, 2520, 2940].filter((y) => y < docH - 600);
for (let i = 0; i < stops.length; i++) {
  await page.evaluate((y) => window.scrollTo(0, y), stops[i]);
  await sleep(120);
  await page.screenshot({ path: join(frames, "editor", `e-${String(i).padStart(2, "0")}.png`) });
}
log.push("editor frames: " + stops.length);

// ---------- Segment C: real gameplay ----------
await page.goto(GAME_URL);
await sleep(800);
await page.screenshot({ path: join(frames, "game", "title.png") });
const boot = await page.evaluate(() => !!window.__starRocket);
log.push("game boot __starRocket=" + boot);
await page.keyboard.press("Space");
await sleep(300);

let held = null; // "ArrowLeft" | "ArrowRight" | null
const setDir = async (d) => {
  if (d === held) return;
  if (held) await page.keyboard.up(held);
  held = d;
  if (held) await page.keyboard.down(held);
};

const TICKS = 260; // 26 s at 10 fps
let maxScore = 0, overCount = 0;
for (let t = 0; t < TICKS; t++) {
  const s = await page.evaluate(() => {
    const g = window.__starRocket;
    return { state: g.state, score: g.score, lives: g.lives, rx: g.rocketX,
             ast: g.asteroids, stars: g.stars, w: g.width };
  });
  if (s.score > maxScore) maxScore = s.score;
  if (s.state === "over") {
    overCount++;
    await setDir(null);
    await page.screenshot({ path: join(frames, "game", `g-${String(t).padStart(4, "0")}.png`) });
    await sleep(900);
    await page.keyboard.press("Space");
    await sleep(300);
    continue;
  }
  if (s.state === "playing") {
    // Autopilot: chase nearest star unless an asteroid threatens, then dodge.
    let target = null, dodge = 0;
    for (const a of s.ast) {
      const dy = 610 - a.y; // rocket y ~610
      if (dy > -20 && dy < 260 && Math.abs(a.x - s.rx) < a.r + 46) {
        dodge = a.x >= s.rx ? -1 : 1; // move away
        break;
      }
    }
    if (dodge !== 0) target = s.rx + dodge * 130;
    else if (s.stars.length) {
      let best = null, bd = 1e9;
      for (const st of s.stars) { const d = Math.abs(st.x - s.rx); if (d < bd) { bd = d; best = st; } }
      if (best) target = best.x;
    }
    if (target === null) await setDir(null);
    else if (target < s.rx - 14) await setDir("ArrowLeft");
    else if (target > s.rx + 14) await setDir("ArrowRight");
    else await setDir(null);
  }
  await page.screenshot({ path: join(frames, "game", `g-${String(t).padStart(4, "0")}.png`) });
  await sleep(100);
}
await setDir(null);
const final = await page.evaluate(() => {
  const g = window.__starRocket;
  return { state: g.state, score: g.score, lives: g.lives, level: g.level };
});
log.push(`gameplay: ticks=${TICKS} maxScore=${maxScore} gameOvers=${overCount} final=${JSON.stringify(final)}`);
log.push("console errors: " + (errors.length ? errors.join(" | ") : "none"));

await browser.close();
writeFileSync(join(work, "record-log.txt"), log.join("\n") + "\n");
console.log(log.join("\n"));
