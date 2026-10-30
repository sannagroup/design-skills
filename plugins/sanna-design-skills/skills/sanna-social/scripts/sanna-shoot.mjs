#!/usr/bin/env node
/* Sanna posts → PNG, MP4 and PDF. Node 22+, a Chromium browser (CHROME=/path to choose one), ffmpeg for video.
     node scripts/sanna-shoot.mjs post.html                       → post.png (a carousel: post-1.png, post-2.png …), 1080 wide
     node scripts/sanna-shoot.mjs post.html --frames 300,900,1600  → also post-t300.png …: the motion at those moments, for QA
     node scripts/sanna-shoot.mjs post.html --check                → also post-check.png and a summary. Errors (✗): the orange count and area, text under
                                                                     22 px, text outside the margin frame, text on a mosaic field, shadows, lit words in a quote.
                                                                     Hints («consider»): layout findings, never errors
     node scripts/sanna-shoot.mjs post.html --check --strict       → the same, and exit with an error when an error is found (hints never fail)
     node scripts/sanna-shoot.mjs post.html --video                → also post.mp4: plays once at 30 fps and holds the end (≥ 6 s)
     node scripts/sanna-shoot.mjs post.html --video --join         → a carousel's clips joined into one post.mp4 (LinkedIn takes one video)
     node scripts/sanna-shoot.mjs post.html --pdf                  → a carousel as post.pdf, one frame per page (a LinkedIn document)
     node scripts/sanna-shoot.mjs post.html --scale 2              → PNG and PDF at 2× (the video is always 1×)
   The files land next to post.html. It opens the file with ?post=N, waits for the fonts and pictures (and stops if one
   is missing; pictures from www.sanna.no that this machine can't reach are only a warning), and steps the kit's clock
   frame by frame, so the video is exact whatever the machine. Talks to the browser over the DevTools protocol with
   Node's built-in WebSocket; no packages to install. */
import { spawn, spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";

const args = process.argv.slice(2), isPage = a => /\.html?$/i.test(a), file = args.find(isPage);
if (!file) { console.log("usage: node scripts/sanna-shoot.mjs post.html [--frames 300,900,1600] [--check [--strict]] [--video [--join]] [--pdf] [--scale 2]"); process.exit(1); }
if (!fs.existsSync(file)) { console.error(`✗ There is no file called ${file}.`); process.exit(1); }
const opt = k => { const i = args.indexOf("--" + k); return i < 0 ? null : (args[i + 1] && !args[i + 1].startsWith("--") && !isPage(args[i + 1]) ? args[i + 1] : true); };
const SCALE = +(opt("scale") || 1) || 1, VIDEO = !!opt("video"), CHECK = !!opt("check"), STRICT = !!opt("strict");
const FRAMES = opt("frames") ? String(opt("frames")).split(",").map(Number).filter(n => n >= 0) : [];
const FPS = 30, HOLD = 2500, DIMS = { portrait: [1080, 1350], square: [1080, 1080], story: [1080, 1920], landscape: [1200, 627], banner: [1584, 396] };
const fail = msg => { console.error("✗ " + msg); process.exit(1); };

// ── the browser: any Chromium build that runs headless, in this order: $CHROME; the Claude app sandbox's Playwright
// Chromium (/opt/pw-browsers); Playwright's cache; Google Chrome, Chromium, Edge, Brave … ; Linux names on the PATH.
// Dia works too, as a last resort (Arc doesn't run headless).
const HOME = os.homedir(), ENV = process.env, mac = n => [`/Applications/${n}`, `${HOME}/Applications/${n}`];
const win = p => ["PROGRAMFILES", "PROGRAMFILES(X86)", "LOCALAPPDATA"].map(v => ENV[v] && path.join(ENV[v], p));
const EXE = new Set(["chrome", "chromium", "Chromium", "Google Chrome for Testing", "chrome-headless-shell", "headless_shell", "chrome.exe", "headless_shell.exe", "chrome-headless-shell.exe"]);
const isExe = p => { try { const s = fs.statSync(p); return s.isFile() && (process.platform === "win32" || (s.mode & 0o111) !== 0); } catch { return false; } };
// a folder that holds a browser somewhere inside (Playwright's layout): the first executable named like Chromium, depth ≤ 6
const findIn = (dir, depth = 6) => {
  if (!dir || depth < 0) return null;
  let ents; try { ents = fs.readdirSync(dir, { withFileTypes: true }); } catch { return null; }
  for (const e of ents) if (!e.isDirectory() && EXE.has(e.name) && isExe(path.join(dir, e.name))) return path.join(dir, e.name);
  for (const e of ents) if (e.isDirectory() && e.name.endsWith(".app")) {   // a macOS app: only its own program, never its frameworks
    const p = path.join(dir, e.name, "Contents/MacOS", e.name.slice(0, -4)); if (EXE.has(e.name.slice(0, -4)) && isExe(p)) return p; }
  for (const e of ents) if ((e.isDirectory() || e.isSymbolicLink()) && !e.name.endsWith(".app")) { const f = findIn(path.join(dir, e.name), depth - 1); if (f) return f; }
  return null;
};
// Playwright keeps one folder per build (chromium-1234, chromium_headless_shell-1234): full Chromium first, newest first
const pwCache = root => { let ds; try { ds = fs.readdirSync(root); } catch { return []; } const n = d => +(d.match(/\d+$/) || [0])[0];
  return ds.filter(d => /^chromium/.test(d)).sort((a, b) => (/headless/.test(a) - /headless/.test(b)) || n(b) - n(a)).map(d => path.join(root, d)); };
const onPath = n => (ENV.PATH || "").split(path.delimiter).map(d => d && path.join(d, n));
const browsers = function* () {
  if (fs.existsSync("/opt/pw-browsers/chromium")) yield isExe("/opt/pw-browsers/chromium") ? "/opt/pw-browsers/chromium" : findIn("/opt/pw-browsers/chromium");
  for (const d of pwCache("/opt/pw-browsers")) yield findIn(d);
  for (const root of [ENV.PLAYWRIGHT_BROWSERS_PATH, `${HOME}/Library/Caches/ms-playwright`, `${HOME}/.cache/ms-playwright`, ENV.LOCALAPPDATA && path.join(ENV.LOCALAPPDATA, "ms-playwright")])
    for (const d of pwCache(root)) yield findIn(d);
  yield* [
    ...mac("Google Chrome.app/Contents/MacOS/Google Chrome"), ...mac("Chromium.app/Contents/MacOS/Chromium"),
    ...mac("Microsoft Edge.app/Contents/MacOS/Microsoft Edge"), ...mac("Brave Browser.app/Contents/MacOS/Brave Browser"),
    ...mac("Google Chrome Canary.app/Contents/MacOS/Google Chrome Canary"), ...mac("Vivaldi.app/Contents/MacOS/Vivaldi"),
    ...win("Google\\Chrome\\Application\\chrome.exe"), ...win("Microsoft\\Edge\\Application\\msedge.exe"),
    ...win("BraveSoftware\\Brave-Browser\\Application\\brave.exe"),
    ...["google-chrome", "google-chrome-stable", "chromium", "chromium-browser", "microsoft-edge", "brave-browser"].flatMap(onPath),
    "/snap/bin/chromium",
    ...mac("Dia.app/Contents/MacOS/Dia"),
  ];
};
if (ENV.CHROME && !fs.existsSync(ENV.CHROME)) fail(`CHROME is set to ${ENV.CHROME}, but there is no program there.`);
const CHROME = ENV.CHROME || (() => { for (const p of browsers()) if (p && isExe(p)) return p; return null; })();
if (!CHROME) fail(`No Chrome or Chromium found here (set CHROME=/path/to/chrome if there is one), so nothing can be rendered: ask the person to open ${path.basename(file)} in Chrome, press S for the still and send you a screenshot.`);
if (typeof WebSocket === "undefined") fail("This needs Node 22 or newer (node --version). Install it from https://nodejs.org.");
if (VIDEO && spawnSync("ffmpeg", ["-version"], { stdio: "ignore" }).error) fail(`--video needs ffmpeg, and it isn't installed.
  macOS:   brew install ffmpeg
  Windows: winget install ffmpeg
  Linux:   sudo apt install ffmpeg
  Then run this again. PNG and PDF work without it.`);

// ── the posts in the file: every <article> whose class has the word "post", attributes in any order
// an @meta comment with a "max" (a copy budget) becomes a marker, so the posts after it print that budget
const metas = [], html = fs.readFileSync(file, "utf8").replace(/<!--\s*@meta\s*(\{[\s\S]*?\})\s*-->/g, (m, j) => `\u0000M${metas.push(j) - 1}\u0000`)
  .replace(/<!--[\s\S]*?-->|<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, "");
const attr = (tag, a) => (tag.match(new RegExp(`\\s${a}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, "i")) || []).slice(1).find(v => v != null);
const formats = [...html.matchAll(/<article\b[^>]*>/gi)].map(m => m[0]).filter(t => /(^|\s)post(\s|$)/.test(attr(t, "class") || "")).map(t => attr(t, "data-format") || "portrait");
if (!formats.length) fail(`No posts in ${file}: it needs at least one <article class="post …">, pasted where the kit says <!-- posts go here -->.`);
const unknown = formats.filter(f => !DIMS[f]);
if (unknown.length) fail(`Unknown data-format "${unknown[0]}" in ${file}. Use portrait, square, story, landscape or banner.`);
const budgets = []; { let cur = null;
  for (const m of html.matchAll(/\u0000M(\d+)\u0000|<article\b[^>]*>/gi)) {
    if (m[1] != null) { try { cur = JSON.parse(metas[+m[1]]).max || null; } catch { cur = null; } }
    else if (/(^|\s)post(\s|$)/.test(attr(m[0], "class") || "")) budgets.push(cur);
  } }
const stem = file.replace(/\.html?$/i, "");

// ── clean up on every way out: the browser is killed and the temp folder removed
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "sanna-"));
let chrome = null, ws = null, ff = null, cleaned = false;
const cleanup = () => {
  if (cleaned) return; cleaned = true;
  try { ws && ws.close(); } catch {}
  try { ff && ff.kill("SIGKILL"); } catch {}
  try { chrome && chrome.exitCode === null && chrome.kill("SIGKILL"); } catch {}
  try { fs.rmSync(dir, { recursive: true, force: true }); } catch {}
};
for (const [sig, code] of [["SIGINT", 130], ["SIGTERM", 143], ["SIGHUP", 129]]) process.on(sig, () => { console.error(`\n✗ Stopped (${sig}).`); cleanup(); process.exit(code); });
process.on("exit", cleanup);

let seq = 0; const pending = new Map();
const cdp = (method, params = {}, sessionId) => new Promise((res, rej) => { const id = ++seq; pending.set(id, [res, rej]); ws.send(JSON.stringify({ id, method, params, sessionId })); });
async function tab(w, h, scale) {
  const { targetId } = await cdp("Target.createTarget", { url: "about:blank" });
  const { sessionId } = await cdp("Target.attachToTarget", { targetId, flatten: true });
  const s = (m, p) => cdp(m, p, sessionId);
  const size = sc => s("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: sc, mobile: false });
  await size(scale);
  const ev = async x => { const r = await s("Runtime.evaluate", { expression: x, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text); return r.result.value; };
  const shot = async () => Buffer.from((await s("Page.captureScreenshot", { format: "png" })).data, "base64");
  const ready = async () => { for (let k = 0; k < 600; k++) { if (await ev("window.__ready === true").catch(() => false)) return; await new Promise(r => setTimeout(r, 50)); } throw new Error("The page never became ready (30 s): is the kit pasted verbatim, and does it open in a browser?"); };
  return { s, ev, shot, ready, size, close: () => cdp("Target.closeTarget", { targetId }) };
}
const pngSize = b => [b.readUInt32BE(16), b.readUInt32BE(20)];

// every picture the shown post uses: <img>, the glyph reveals' sources, and CSS backgrounds and logo masks
const MISSING = `(async () => {
  const post = document.querySelector(".post"), bad = new Set(), css = new Set();
  post.querySelectorAll("img").forEach(im => { if (!im.complete || !im.naturalWidth) (/\\.svg/i.test(im.src) ? css.add(im.src) : bad.add(im.getAttribute("src") || "(an <img> without src)")); });
  [post, ...post.querySelectorAll("*")].forEach(el => {
    if (el.dataset && el.dataset.src) css.add(el.dataset.src);
    const cs = getComputedStyle(el);
    [cs.maskImage, cs.webkitMaskImage, cs.backgroundImage].forEach(v => v && v.replace(/url\\("?([^")]+)"?\\)/g, (_, u) => css.add(u)));
  });
  await Promise.all([...css].map(u => new Promise(r => { const im = new Image(); im.onload = () => { if (!im.naturalWidth && !/\\.svg/i.test(u)) bad.add(u); r(); }; im.onerror = () => { bad.add(u); r(); }; im.src = u; })));
  const list = [...bad].map(u => decodeURI(u.replace(/^file:\\/\\//, "")));
  // pictures from www.sanna.no: can this machine reach the site at all? (the Claude app sandbox often can't)
  const site = list.filter(u => /^https?:\\/\\/(www\\.)?sanna\\.no\\//.test(u));
  let reach = true;
  if (site.length) reach = await Promise.race([fetch(site[0], { mode: "no-cors", cache: "no-store" }).then(() => true, () => false), new Promise(r => setTimeout(() => r(false), 8000))]);
  return { missing: reach ? list : list.filter(u => !site.includes(u)), unreachable: reach ? [] : site };
})()`;

let broken = 0;
try {
  chrome = spawn(CHROME, ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${dir}`, "--hide-scrollbars", "--no-first-run",
    "--no-default-browser-check", "--allow-file-access-from-files", "--force-color-profile=srgb",
    ...(process.platform === "linux" ? ["--disable-dev-shm-usage", ...(process.getuid && process.getuid() === 0 ? ["--no-sandbox"] : [])] : []), "about:blank"], { stdio: ["ignore", "ignore", "pipe"] });
  const wsUrl = await new Promise((res, rej) => {
    let b = "";
    const timer = setTimeout(() => rej(new Error(`${path.basename(CHROME)} did not start within 20 s. Try Google Chrome, or set CHROME to another Chromium browser.`)), 20000);
    const done = (f, v) => { clearTimeout(timer); f(v); };
    chrome.stderr.on("data", d => { b += d; const m = b.match(/ws:\/\/\S+/); if (m) done(res, m[0]); });
    chrome.on("error", e => done(rej, new Error(`Could not start ${CHROME}: ${e.message}`)));
    chrome.on("exit", c => done(rej, new Error(`${path.basename(CHROME)} quit at start (exit ${c}). It may not run headless: try Google Chrome.`)));
  });
  chrome.stderr.removeAllListeners("data"); chrome.stderr.resume(); chrome.removeAllListeners("exit");
  ws = new WebSocket(wsUrl); await new Promise((r, j) => { ws.addEventListener("open", r); ws.addEventListener("error", () => j(new Error("Could not talk to the browser."))); });
  ws.addEventListener("message", e => { const m = JSON.parse(e.data); const p = pending.get(m.id); if (p) { pending.delete(m.id); m.error ? p[1](new Error(m.error.message)) : p[0](m.result); } });

  const names = [], clips = [];
  for (let i = 0; i < formats.length; i++) {
    const [w, h] = DIMS[formats[i]], name = formats.length > 1 ? `${stem}-${i + 1}` : stem;
    const t = await tab(w, h, SCALE);
    await t.s("Page.navigate", { url: `${pathToFileURL(path.resolve(file))}?post=${i + 1}` });
    await t.ready();
    const { missing, unreachable } = await t.ev(MISSING);
    if (missing.length) throw new Error(`Frame ${i + 1} is missing ${missing.length > 1 ? "pictures" : "a picture"}:\n    ${missing.join("\n    ")}\n  Put the person's picture into the file with scripts/new_post.py --edit ${path.basename(file)} --photo NAME=picture.jpg, use the picture's full https://www.sanna.no/… address, or fix the file name.`);
    if (unreachable.length) console.log(`  ! frame ${i + 1}: www.sanna.no can't be reached from here, so ${unreachable.length > 1 ? `${unreachable.length} pictures are` : "a picture is"} blank in this render (expected in the Claude app sandbox; the person's browser will load them):\n      ${unreachable.join("\n      ")}`);
    await t.ev("window.__final()"); fs.writeFileSync(name + ".png", await t.shot()); names.push(name + ".png"); console.log("✓", name + ".png");
    for (const ms of FRAMES) { await t.ev(`window.__seek(${ms})`); fs.writeFileSync(`${name}-t${ms}.png`, await t.shot()); console.log("✓", `${name}-t${ms}.png`); }
    if (CHECK) {
      await t.ev("window.__final()");
      const r = await t.ev("SannaKit.check(document.querySelector('.post'))");
      fs.writeFileSync(name + "-check.png", await t.shot());
      const o = r.orange, line = (k, v) => console.log(`    ${k.padEnd(18)}${v}`);
      console.log("✓", name + "-check.png", `(${r.format} ${w} × ${h})`);
      line("orange", `${o.total}${o.canvas ? ` (${o.css} in CSS/SVG, ${o.canvas} drawn on a canvas)` : ""}${o.pct ? `, ${o.pct} % of the canvas` : ""}${o.total > 1 ? "  ✗ more than one orange thing" : ""}` +
        `${o.big ? "  ✗ a field, not a mark: make it a dot, a line, a word or one cell (under 1.5 %)" : ""}  (photos are not counted: look at them)`);
      line("< 22 px", r.small.length ? `✗ ${r.small.join(" · ")}` : "none");
      line("frame", r.outside.length ? `✗ text outside ${r.zone}: ${r.outside.join(" · ")}` : `all text inside ${r.zone}`);
      if (r.mosaic && r.mosaic.length) line("on a field", `✗ ${r.mosaic.join(" · ")}`);
      if (r.shadow && r.shadow.length) line("shadow", `✗ ${r.shadow.slice(0, 3).join(", ")}: no shadows; only a white card standing on a mosaic gets the kit's soft shadow, by itself`);
      if (r.lit && r.lit.length) line("lit", `✗ ${r.lit.join(", ")}: lit words close a statement or a title's ink line, never inside a quote or the grey line`);
      line("lines", r.lines.map(l => `${l.cls} ${l.n}`).join(" · ") || "no headings");
      (r.hints || []).forEach(h => line("consider", h));
      if (budgets[i]) line("budget", budgets[i]);
      // a stale aria-label: its words (and every number in it) should be on the post
      const lb = await t.ev(`(() => { const p = document.querySelector(".post"), label = p.getAttribute("aria-label") || "";
        const words = s => s.normalize("NFKC").toLowerCase().replace(/\\u00a0/g, " ").match(/\\p{L}+|\\p{N}+/gu) || [];
        const on = words(p.innerText + " " + [...p.querySelectorAll("[data-numeral]")].map(e => e.dataset.numeral).join(" ")), lw = words(label).filter(w => w.length >= 4 || /\\d/.test(w));
        // a word counts as on the post when a word there starts the same way (millioner ~ mill.)
        const has = w => on.some(o => o === w || (!/\\d/.test(w) && o.length >= 4 && (w.startsWith(o) || o.startsWith(w))));
        const miss = lw.filter(w => !has(w)), year = w => /^(19|20)\\d\\d$/.test(w);
        return { label, miss, stale: miss.some(w => /\\d/.test(w) && !year(w)) || miss.length * 2 > lw.length };
      })()`);
      if (lb.stale) line("aria-label", `! «${lb.label}» doesn't match the post (${lb.miss.map(w => `«${w}»`).join(", ")} not on it): update it to the new words`);
      if (r.broken.length) broken += r.broken.length;
    }
    if (VIDEO) {
      // always 1×: reload at scale 1 when the page was drawn at another scale or carries the check overlay
      if (SCALE !== 1 || CHECK) { await t.size(1); await t.ev("window.__ready = false"); await t.s("Page.reload", {}); await t.ready(); }
      const dur = await t.ev("window.__duration()"), total = Math.max(dur + HOLD, 6000), n = Math.ceil(total * FPS / 1000);
      const bg = await t.ev(`(() => { const m = getComputedStyle(document.querySelector(".post")).backgroundColor.match(/\\d+/g) || [0, 0, 0]; return m.slice(0, 3).map(v => (+v).toString(16).padStart(2, "0")).join(""); })()`);
      // H.264 needs even sizes: 1200 × 627 gets one more row in the post's own colour
      ff = spawn("ffmpeg", ["-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", String(FPS), "-i", "-",
        "-vf", `pad=ceil(iw/2)*2:ceil(ih/2)*2:0:0:color=0x${bg}`, "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "15", "-preset", "slow",
        "-movflags", "+faststart", name + ".mp4"], { stdio: ["pipe", "inherit", "pipe"] });
      let err = "";
      ff.stderr.on("data", d => (err += d));
      const finished = new Promise(res => { ff.on("error", e => res({ code: -1, why: e.message })); ff.on("close", code => res({ code })); });
      ff.stdin.on("error", () => {});   // a closed pipe shows up as ffmpeg's exit below
      let closed = null; finished.then(r => (closed = r));
      for (let f = 0; f < n && !closed; f++) {
        await t.ev(`window.__seek(${f * 1000 / FPS})`);
        const png = await t.shot();
        if (f === 0) { const [pw, ph] = pngSize(png); if (pw !== w || ph !== h) throw new Error(`The video frame came out ${pw} × ${ph}, not ${w} × ${h}.`); }
        if (!ff.stdin.write(png)) await Promise.race([new Promise(r => ff.stdin.once("drain", r)), finished]);
      }
      ff.stdin.end();
      const { code, why } = await finished; ff = null;
      if (code !== 0) { try { fs.rmSync(name + ".mp4", { force: true }); } catch {} throw new Error(`ffmpeg could not make ${name}.mp4 (${why || "exit " + code}).${err.trim() ? "\n  ffmpeg said: " + err.trim().split("\n").slice(-3).join("\n  ") : ""}`); }
      clips.push(name + ".mp4"); console.log("✓", name + ".mp4", `${(total / 1000).toFixed(1)} s`);
    }
    await t.close();
  }
  if (opt("join") && clips.length > 1) {   // one video for the whole carousel: frame 1's clip, then frame 2's …
    const list = path.join(dir, "clips.txt");
    fs.writeFileSync(list, clips.map(c => `file '${path.resolve(c).replace(/'/g, "'\\''")}'`).join("\n"));
    const r = spawnSync("ffmpeg", ["-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", list, "-c", "copy", "-movflags", "+faststart", stem + ".mp4"], { stdio: "inherit" });
    if (r.status !== 0) throw new Error(`ffmpeg could not join the clips into ${stem}.mp4 (exit ${r.status}).`);
    console.log("✓", stem + ".mp4", "(all frames, one after the other)");
  } else if (opt("join") && !VIDEO) console.log("  --join only works with --video.");
  if (opt("pdf")) {   // a LinkedIn document carousel: one frame per page, at the post's size
    const [w, h] = DIMS[formats[0]], page = path.join(dir, "pdf.html");
    fs.writeFileSync(page, `<!doctype html><style>@page{size:${w}px ${h}px;margin:0}html,body{margin:0}img{display:block;width:${w}px;height:${h}px;break-after:page}</style>` +
      names.map(n => `<img src="${pathToFileURL(path.resolve(n))}">`).join(""));
    const t = await tab(w, h, 1);
    await t.s("Page.navigate", { url: pathToFileURL(page).href });
    await new Promise(r => setTimeout(r, 800));
    const { data } = await t.s("Page.printToPDF", { printBackground: true, preferCSSPageSize: true, marginTop: 0, marginBottom: 0, marginLeft: 0, marginRight: 0 });
    fs.writeFileSync(stem + ".pdf", Buffer.from(data, "base64")); console.log("✓", stem + ".pdf", `${names.length} pages`);
    await t.close();
  }
  if (broken && STRICT) { console.error(`✗ ${broken} rule${broken > 1 ? "s" : ""} broken (see the check above).`); process.exitCode = 1; }
  else if (broken) console.log(`  ${broken} rule${broken > 1 ? "s" : ""} broken: see above. (--strict turns this into an error.)`);
} catch (e) {
  console.error("✗", e.message); process.exitCode = 1;
} finally {   // close the browser politely, then make sure it is gone
  if (ws && ws.readyState === 1 && chrome && chrome.exitCode === null) {
    const gone = new Promise(r => chrome.once("exit", r));
    cdp("Browser.close").catch(() => {});
    await Promise.race([gone, new Promise(r => setTimeout(r, 2000))]);
  }
  cleanup();
}
