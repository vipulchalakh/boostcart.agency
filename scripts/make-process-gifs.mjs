/**
 * Renders the animated visuals of the homepage "How we work" section to public/gifs/process:
 * 1.gif to 6.gif (one per step card) and hub.gif, each with a .png still for reduced motion.
 * The step names and descriptions are not part of the images; they stay as text in HomeProcess.tsx.
 *
 * Usage (needs Google Chrome and ffmpeg, no dev server):  node scripts/make-process-gifs.mjs
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Link2, Search, ShoppingBag, Sparkles, TrendingUp } from "lucide-react";
import { chromium } from "playwright-core";
import sharp from "sharp";

const OUT = path.resolve(import.meta.dirname, "../public/gifs/process");
const LOOP_MS = 4000; // every animation period below divides this, so the loop is seamless
const FPS = 12.5; // GIF delays are in 1/100 s, so 8 per frame
const START_MS = 2400; // first frame (and the still): everything drawn

// The BoostCart mark for the centre of the hub, with its transparent padding cut off so it sits centred.
const MARK = `data:image/png;base64,${(
  await sharp(path.resolve(import.meta.dirname, "../public/boostcart-new-icon.png")).trim().resize({ width: 300 }).png().toBuffer()
).toString("base64")}`;

const icon = (I, size, stroke = 1.75) => renderToStaticMarkup(createElement(I, { size, strokeWidth: stroke }));
const css = `
  :root { --ink:#020617; --accent:#df37a7; --strong:#b81d86; --soft:rgba(223,55,167,.12); }
  * { margin:0; padding:0; box-sizing:border-box; }
  body { background:#fff; color:var(--ink); }
  #c { position:relative; overflow:hidden; background:#fff; }
  .a { position:absolute; }
  .mid { left:50%; top:50%; translate:-50% -50%; }
  .round { border-radius:50%; }
  .grid { display:grid; place-items:center; }
  @keyframes spin { to { rotate:360deg; } }
  @keyframes blip { 0%,100% { scale:.6; opacity:.25; } 15% { scale:1.4; opacity:1; } 60% { scale:1; opacity:.7; } }
  @keyframes draw { 0% { stroke-dashoffset:1; opacity:1; } 45%,90% { stroke-dashoffset:0; opacity:1; } 100% { stroke-dashoffset:0; opacity:0; } }
  @keyframes appear { 0%,5% { opacity:0; } 45%,90% { opacity:1; } 100% { opacity:0; } }
  @keyframes pop { 0%,42% { opacity:0; scale:0; } 50% { opacity:1; scale:1.5; } 56%,90% { opacity:1; scale:1; } 100% { opacity:0; scale:1; } }
  @keyframes bar { 0%,100% { scale:1 1; } 50% { scale:1 .45; } }
  @keyframes swell { 0%,50%,100% { scale:1; opacity:.8; } 20% { scale:1.06; opacity:1; } }
  @keyframes drop { 0% { translate:0 0; opacity:0; } 15%,85% { opacity:1; } 100% { translate:0 90px; opacity:0; } }
  @keyframes run { from { stroke-dashoffset:0; } to { stroke-dashoffset:-1; } }
  @keyframes lead { from { stroke-dashoffset:-.32; } to { stroke-dashoffset:-1.32; } }
  @keyframes ripple { 0% { scale:.34; opacity:.7; } 100% { scale:1; opacity:0; } }
  @keyframes bump { 0%,30%,100% { scale:1; border-color:rgba(2,6,23,.1); color:var(--ink); } 12% { scale:1.14; border-color:var(--accent); color:var(--accent); } }
  @keyframes nudge { 0%,100% { translate:-3px 3px; } 50% { translate:3px -3px; } }
  @keyframes march { to { stroke-dashoffset:-4; } }
`;

/* ---------- Step cards: 336 x 132 ---------- */

const radar = [0, 18, 36].map((i) => `<span class="a round" style="inset:${i}px;border:1px dashed rgba(2,6,23,.2)"></span>`).join("");
const card1 = `<div class="a" style="left:112px;top:10px;width:112px;height:112px">${radar}
  <span class="a round" style="inset:0;background:conic-gradient(transparent 270deg,rgba(223,55,167,.45));animation:spin 2s linear infinite"></span>
  <span class="a mid round" style="width:10px;height:10px;background:var(--accent);box-shadow:0 0 0 4px var(--soft)"></span>
  <span class="a round" style="left:84px;top:30px;width:9px;height:9px;background:var(--strong);animation:blip 2s -1.65s ease-out infinite"></span>
  <span class="a round" style="left:24px;top:74px;width:7px;height:7px;background:var(--strong);animation:blip 2s -.65s ease-out infinite"></span>
</div>`;

const CURVE = "M4 98 C22 98 22 76 40 76 S56 90 72 86 S92 52 110 52 S132 66 148 62 S168 26 184 28 S204 52 218 46 S238 10 252 8";
const card2 = `<svg class="a" style="left:20px;top:16px;overflow:visible" width="296" height="112" viewBox="0 0 260 112" preserveAspectRatio="none">
  <defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#df37a7" stop-opacity=".22"/><stop offset="1" stop-color="#df37a7" stop-opacity="0"/></linearGradient></defs>
  <path d="${CURVE} L252 112 L4 112 Z" fill="url(#g)" style="animation:appear 4s linear infinite"/>
  <path d="${CURVE}" fill="none" stroke="#df37a7" stroke-width="2.2" stroke-linecap="round" pathLength="1" stroke-dasharray="1" style="animation:draw 4s ease-in-out infinite"/>
  <circle cx="252" cy="8" r="4" fill="#b81d86" style="transform-origin:252px 8px;animation:pop 4s ease-out infinite"/>
</svg>`;

const card3 = `<div class="a" style="left:24px;top:16px;width:288px;height:112px">${[34, 56, 42, 54, 92, 30, 58, 76, 62]
  .map((h, i) => `<span class="a" style="left:${i * 33.5}px;bottom:0;width:20px;height:${h}%;border-radius:4px 4px 0 0;background:linear-gradient(var(--accent),rgba(223,55,167,.05));transform-origin:bottom;animation:bar 2s ${-i * 0.23}s ease-in-out infinite"></span>`)
  .join("")}</div>`;

// The right-hand cards share the left-hand style: one large pink graphic, no interface chrome.

// Money pages: a funnel that swells step by step while an order drops through it.
const card4 = `${[288, 216, 144, 80]
  .map((w, i) => `<span class="a" style="left:${168 - w / 2}px;top:${14 + i * 29}px;width:${w}px;height:22px;border-radius:6px;background:linear-gradient(var(--accent),rgba(223,55,167,.1));animation:swell 2s ${i * 0.25 - 2}s ease-in-out infinite"></span>`)
  .join("")}
  <span class="a round" style="left:163px;top:20px;width:10px;height:10px;background:var(--strong);box-shadow:0 0 0 3px #fff;animation:drop 2s ease-in infinite"></span>`;

// Content and authority: links drawing in from other sites to the store.
const NODES = [[40, 40], [92, 108], [112, 24], [232, 22], [296, 62], [240, 110]];
const card5 = `<svg class="a" style="left:0;top:0;overflow:visible" width="336" height="132">
  ${NODES.map(([x, y]) => `<path d="M${x} ${y} L168 68" stroke="rgba(2,6,23,.2)" stroke-dasharray="3 3"/>`).join("")}
  ${NODES.map(([x, y], n) => `<path d="M${x} ${y} L168 68" stroke="#df37a7" stroke-width="2.2" stroke-linecap="round" pathLength="1" stroke-dasharray="1" style="animation:draw 4s ${-n * 0.1}s ease-in-out infinite"/>`).join("")}
  ${NODES.map(([x, y], n) => `<circle cx="${x}" cy="${y}" r="${n % 2 ? 5 : 7}" fill="#b81d86" style="transform-origin:${x}px ${y}px;animation:blip 2s ${-n * 0.31}s ease-out infinite"/>`).join("")}
  </svg>
  <span class="a round" style="left:136px;top:36px;width:64px;height:64px;background:var(--soft);animation:swell 2s ease-in-out infinite"></span>
  <span class="a round" style="left:154px;top:54px;width:28px;height:28px;background:var(--accent);box-shadow:0 0 0 4px #fff"></span>`;

// Compounding loop: results travelling round and feeding back in.
const LOOP = "M168 68 C204 8 308 8 308 68 S204 128 168 68 S28 8 28 68 S132 128 168 68 Z";
const card6 = `<svg class="a" style="left:0;top:0;overflow:visible" width="336" height="132">
  <defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#df37a7" stop-opacity=".22"/><stop offset="1" stop-color="#df37a7" stop-opacity="0"/></linearGradient></defs>
  <path d="${LOOP}" fill="url(#g)" stroke="rgba(223,55,167,.25)" stroke-width="2.2"/>
  <path d="${LOOP}" fill="none" stroke="#df37a7" stroke-width="3.5" stroke-linecap="round" pathLength="1" stroke-dasharray=".32 .68" style="animation:run 2s linear infinite"/>
  <path d="${LOOP}" fill="none" stroke="#b81d86" stroke-width="11" stroke-linecap="round" pathLength="1" stroke-dasharray=".001 .999" style="animation:lead 2s linear infinite"/>
  </svg>`;

/* ---------- Hub: 504 x 584, a 440px circle centred in it ---------- */

const ring = (d, dashes, colour, seconds) => `<svg class="a mid" width="${d}" height="${d}" style="overflow:visible"><circle cx="${d / 2}" cy="${d / 2}" r="${d / 2 - 0.5}" fill="none" stroke="${colour}" pathLength="${dashes * 4}" stroke-dasharray="2 2" style="animation:march ${seconds}s linear infinite"/></svg>`;
const satellite = (I, x, y, n) => `<span class="a grid" style="left:${x - 37}px;top:${y - 37}px;width:74px;height:74px;border-radius:16px;background:#fff;border:1.5px solid rgba(2,6,23,.1);box-shadow:0 4px 12px -2px rgba(2,6,23,.12);animation:bump 4s ${n - 4}s ease-in-out infinite">${icon(I, 30)}</span>`;
const hub = `
  <div class="a mid" style="width:440px;height:440px">
    ${ring(503, 110, "rgba(2,6,23,.12)", 1)}
    <span class="a round" style="inset:0;border:1px solid rgba(223,55,167,.3);background:radial-gradient(closest-side,rgba(223,55,167,.02) 45%,rgba(223,55,167,.14))"></span>
    ${[0, 1].map((n) => `<span class="a round" style="inset:0;border:2px solid var(--accent);animation:ripple 4s ${-n * 2}s linear infinite"></span>`).join("")}
    ${ring(317, 64, "rgba(2,6,23,.24)", 0.8)}
    <span class="a mid round" style="width:229px;height:229px;border:1.5px solid var(--accent);background:radial-gradient(closest-side,#fff 55%,#fefeb9)"></span>
    <span class="a mid round grid" style="width:141px;height:141px;background:#fff;border:1px solid rgba(2,6,23,.1);box-shadow:0 18px 36px -12px rgba(2,6,23,.2)"><img src="${MARK}" alt="" style="display:block;width:96px;animation:nudge 2s ease-in-out infinite"></span>
    ${satellite(Search, 220, 62, 0)}${satellite(Sparkles, 378, 220, 1)}${satellite(ShoppingBag, 220, 378, 2)}${satellite(Link2, 62, 220, 3)}
  </div>
  <p class="a" style="left:50%;top:0;translate:-50% 0;display:flex;align-items:center;gap:8px;white-space:nowrap;padding:11px 16px;border-radius:8px;background:#f9f906;font:700 18px/24px 'Bricolage Grotesque';letter-spacing:-.02em">${icon(Sparkles, 20, 2)}Organic revenue</p>`;

/* ---------- Record ---------- */

const SCENES = [
  ...[card1, card2, card3, card4, card5, card6].map((html, i) => ({ name: String(i + 1), w: 336, h: 132, scale: 2, html })),
  { name: "hub", w: 504, h: 584, scale: 1.5, html: hub },
];

fs.mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch({ channel: "chrome" });
for (const { name, w, h, scale, html } of SCENES) {
  const frames = fs.mkdtempSync(path.join(os.tmpdir(), "process-gif-"));
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: scale });
  await page.setContent(
    `<!doctype html><link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@700&display=block" rel="stylesheet"><style>${css}</style><div id="c" style="width:${w}px;height:${h}px">${html}</div>`,
    { waitUntil: "networkidle" },
  );
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(() => document.getAnimations().forEach((a) => a.pause()));
  for (let i = 0; i < (LOOP_MS / 1000) * FPS; i++) {
    // Seek, then wait two frames so Chrome has painted the new state before the screenshot.
    await page.evaluate(
      (t) => {
        document.getAnimations().forEach((a) => (a.currentTime = t));
        return new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
      },
      (START_MS + (i * 1000) / FPS) % LOOP_MS,
    );
    await page.screenshot({ path: path.join(frames, `${String(i).padStart(3, "0")}.png`) });
  }
  await page.close();

  const gif = path.join(OUT, `${name}.gif`);
  execFileSync("ffmpeg", [
    "-v", "error", "-y", "-framerate", String(FPS), "-i", path.join(frames, "%03d.png"),
    "-vf", "split[a][b];[a]palettegen=stats_mode=full[p];[b][p]paletteuse=dither=bayer:bayer_scale=4:diff_mode=rectangle",
    "-loop", "0", gif,
  ]);
  fs.copyFileSync(path.join(frames, "000.png"), path.join(OUT, `${name}.png`));
  fs.rmSync(frames, { recursive: true });
  console.log(`${name}.gif  ${(fs.statSync(gif).size / 1024).toFixed(0)} KB  ${w * scale}x${h * scale}`);
}
await browser.close();
