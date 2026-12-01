// Generates the HTML "stage" pages used for video segments A (prompt card)
// and B (code editor) from the real game source. Run: node gen-shots.mjs
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const dir = dirname(fileURLToPath(import.meta.url));
const work = join(dir, "video-work");
mkdirSync(work, { recursive: true });

const PROMPT =
  "Build a tiny browser game where a little rocket dodges falling asteroids " +
  "and collects stars to score, with three lives and speed that rises as you play " +
  "— all in a single HTML file.";

// ---- Segment A: prompt card. ?chars=N shows the first N chars + cursor ----
writeFileSync(join(work, "prompt.html"), `<!DOCTYPE html>
<html><head><meta charset="utf-8"><style>
html,body{margin:0;height:100%;background:#070b1a;font-family:'DejaVu Sans',sans-serif;}
.stage{width:1280px;height:720px;display:flex;flex-direction:column;align-items:center;justify-content:center;}
.kicker{color:#8ea0c9;letter-spacing:.35em;font-size:22px;margin-bottom:28px;}
.card{width:980px;background:#0d1538;border:2px solid #2b3a66;border-radius:18px;padding:44px 52px;box-shadow:0 24px 80px rgba(0,0,0,.55);}
.label{color:#ffd75e;font-size:18px;letter-spacing:.25em;margin-bottom:18px;}
.text{color:#f2f5ff;font-family:'DejaVu Sans Mono',monospace;font-size:31px;line-height:1.55;min-height:200px;white-space:pre-wrap;}
.cursor{display:inline-block;width:18px;height:38px;background:#ffd75e;vertical-align:-6px;animation:blink 1s steps(1) infinite;}
@keyframes blink{50%{opacity:0}}
.foot{margin-top:26px;color:#8ea0c9;font-size:20px;letter-spacing:.12em;}
.foot b{color:#ffd75e;}
</style></head><body>
<div class="stage">
  <div class="kicker">ONE PROMPT &nbsp;·&nbsp; ONE GAME</div>
  <div class="card">
    <div class="label">▸ THE PROMPT</div>
    <div class="text"><span id="t"></span><span class="cursor"></span></div>
  </div>
  <div class="foot">My AI agent gets <b>one sentence</b> — and has to ship a game.</div>
</div>
<script>
const PROMPT = ${JSON.stringify(PROMPT)};
const n = parseInt(new URLSearchParams(location.search).get("chars") || "9999", 10);
document.getElementById("t").textContent = PROMPT.slice(0, n);
</script></body></html>
`);

// ---- Segment B: editor showing the REAL game source ----
const src = readFileSync(join(dir, "index.html"), "utf8");
const esc = src.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const lines = esc.split("\n").map((l, i) =>
  `<div class="ln"><span class="no">${i + 1}</span><span class="tx">${l || " "}</span></div>`).join("\n");
writeFileSync(join(work, "editor.html"), `<!DOCTYPE html>
<html><head><meta charset="utf-8"><style>
html,body{margin:0;background:#0b1020;font-family:'DejaVu Sans Mono',monospace;}
.bar{position:sticky;top:0;z-index:2;display:flex;gap:10px;align-items:center;background:#131a30;color:#c8d3f2;
  font-size:17px;padding:12px 18px;border-bottom:1px solid #2b3a66;}
.dot{width:13px;height:13px;border-radius:50%;}
pre{margin:0;padding:14px 0 40px 0;font-size:16.5px;line-height:1.5;}
.ln{display:flex;white-space:pre;}
.no{width:64px;text-align:right;padding-right:18px;color:#4a5a86;flex:none;user-select:none;}
.tx{color:#d6e2ff;}
</style></head><body>
<div class="bar"><span class="dot" style="background:#ff5f57"></span><span class="dot" style="background:#febc2e"></span><span class="dot" style="background:#28c840"></span><span style="margin-left:8px">index.html — Star Rocket · agent is writing…</span></div>
<pre>${lines}</pre>
</body></html>
`);
console.log("wrote prompt.html + editor.html into", work);
