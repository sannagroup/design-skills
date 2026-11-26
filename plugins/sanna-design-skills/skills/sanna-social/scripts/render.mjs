#!/usr/bin/env node
/* Sanna posts → pictures and video, with a check of every post. Node 22+ and a Chromium browser; no packages to install.
     node scripts/render.mjs post.html              → for each post in the file: NAME.png (1:1) and
                                                      NAME-phone.jpg (as a phone shows it: 390 wide, JPEG-recompressed),
                                                      and under each one what breaks the brand rules (scripts/post-check.js)
     node scripts/render.mjs post.html --option 2   → only that option
     node scripts/render.mjs post.html --frames 400,900,1600  → also NAME-t400.png …: the motion at those moments
     node scripts/render.mjs post.html --video [--join]       → also NAME.mp4 (needs ffmpeg). --join: a carousel as ONE video
     node scripts/render.mjs post.html --pdf        → a carousel as one PDF per option, a LinkedIn document
     node scripts/render.mjs post.html --scale 2    → PNG at 2×
     node scripts/render.mjs post.html --out shots  → write into that folder
     node scripts/render.mjs post.html --strict     → exit with an error when a brand check fails (hints never fail)
   The browser: $CHROME, else the Claude app sandbox's Chromium (/opt/pw-browsers), Playwright's cache, then Google Chrome,
   Chromium, Edge or Brave. Missing pictures (sanna.no is often blocked in a sandbox) are warnings; a post with a missing
   picture is still rendered. Talks to the browser over the DevTools protocol and always closes it. */
import { spawn, spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";

const args = process.argv.slice(2), isPage = a => /\.html?$/i.test(a), file = args.find(isPage);
const fail = (msg, code = 1) => { console.error("✗ " + msg); process.exit(code); };
if (!file) { console.log("usage: node scripts/render.mjs post.html [--option 2] [--frames 400,900] [--video [--join]] [--pdf] [--scale 2] [--out folder] [--strict]"); process.exit(1); }
if (!fs.existsSync(file)) fail(`There is no file called ${file}.`);
const opt = k => { const i = args.indexOf("--" + k); return i < 0 ? null : (args[i + 1] && !args[i + 1].startsWith("--") && !isPage(args[i + 1]) ? args[i + 1] : true); };
const SCALE = +(opt("scale") || 1) || 1, VIDEO = !!opt("video"), JOIN = !!opt("join"), PDF = !!opt("pdf"), STRICT = !!opt("strict"), OUT = typeof opt("out") === "string" ? opt("out") : path.dirname(file);
const FRAMES = typeof opt("frames") === "string" ? opt("frames").split(",").map(Number).filter(n => n >= 0) : [];
const ONLY = typeof opt("option") === "string" ? +opt("option") : 0;
if (typeof WebSocket === "undefined") fail("This needs Node 22 or newer (node --version).");
if (VIDEO && spawnSync("ffmpeg", ["-version"], { stdio: "ignore" }).error) fail("--video needs ffmpeg (brew install ffmpeg, winget install ffmpeg or apt install ffmpeg). PNG and PDF work without it; the page's MP4 button needs nothing.");

// ── the browser
const HOME = os.homedir(), ENV = process.env, exists = p => { try { return fs.statSync(p).isFile(); } catch { return false; } };
const BIN = ["chrome", "chromium", "headless_shell", "chrome-headless-shell", "Google Chrome for Testing", "Chromium"];
const findIn = (dir, depth = 6) => {
  let found = null;
  const walk = (d, k) => {
    if (found || k < 0) return;
    let entries = []; try { entries = fs.readdirSync(d, { withFileTypes: true }); } catch { return; }
    for (const e of entries) { const p = path.join(d, e.name); if (BIN.includes(e.name) && exists(p)) { found = p; return; } }
    const dirs = entries.filter(e => e.isDirectory() || e.isSymbolicLink()).map(e => e.name)
      .sort((x, y) => (/^(MacOS|chrome-|chromium)/.test(y) ? 1 : 0) - (/^(MacOS|chrome-|chromium)/.test(x) ? 1 : 0));
    for (const n of dirs) if (!/^(Frameworks|Resources|locales|_CodeSignature)$/.test(n)) walk(path.join(d, n), k - 1);
  };
  walk(dir, depth); return found;
};
const mac = n => [`/Applications/${n}`, `${HOME}/Applications/${n}`];
function browser() {
  if (ENV.CHROME) return exists(ENV.CHROME) ? ENV.CHROME : fail(`CHROME is set to ${ENV.CHROME}, but there is no program there. Fix the path, or unset CHROME to let the script look for a browser.`, 2);
  if (exists("/opt/pw-browsers/chromium")) return "/opt/pw-browsers/chromium";             // the Claude app sandbox
  for (const d of ["/opt/pw-browsers/chromium", "/opt/pw-browsers", ENV.PLAYWRIGHT_BROWSERS_PATH, `${HOME}/Library/Caches/ms-playwright`, `${HOME}/.cache/ms-playwright`].filter(Boolean)) {
    let subs = []; try { subs = fs.readdirSync(d); } catch { continue; }
    const full = subs.filter(n => /^chromium-\d/.test(n)).sort().reverse(), shell = subs.filter(n => /^chromium_headless_shell/.test(n)).sort().reverse();
    for (const sub of [...full, ...shell, ...(full.length || shell.length ? [] : ["."])]) { const b = findIn(path.join(d, sub)); if (b) return b; }
  }
  const fixed = [
    ...mac("Google Chrome.app/Contents/MacOS/Google Chrome"), ...mac("Chromium.app/Contents/MacOS/Chromium"),
    ...mac("Microsoft Edge.app/Contents/MacOS/Microsoft Edge"), ...mac("Brave Browser.app/Contents/MacOS/Brave Browser"),
  ].find(exists);
  if (fixed) return fixed;
  for (const n of ["google-chrome", "google-chrome-stable", "chromium", "chromium-browser"])
    for (const d of (ENV.PATH || "").split(path.delimiter)) if (d && exists(path.join(d, n))) return path.join(d, n);
  return null;
}
const CHROME = browser();
if (!CHROME) fail(`No Chromium browser found (set CHROME=/path/to/chrome to choose one). Ask the person to open ${path.basename(file)} in Chrome or Edge, press S and send a screenshot, and press M to see it at phone size.`, 2);

// ── the posts in the file, in order, each with its option and its frame
const html = fs.readFileSync(file, "utf8");
const body = (html.match(/<main class="posts">([\s\S]*)<\/main>/) || [, html])[1];
const ATTR = (tag, a) => (tag.match(new RegExp(`\\s${a}\\s*=\\s*"([^"]*)"`, "i")) || [])[1];
const slug = s => s.toLowerCase().normalize("NFKD").replace(/æ/g, "ae").replace(/ø/g, "o").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const DIMS = { portrait: [1080, 1350], square: [1080, 1080], wide: [1920, 1080], landscape: [1200, 627], story: [1080, 1920] };
const dimsOf = p => { const s = (p.size || "").match(/^(\d+)x(\d+)$/); return s ? [+s[1], +s[2]] : DIMS[p.format] || DIMS.portrait; };
const stem = path.join(OUT, path.basename(file).replace(/\.html?$/i, ""));
const posts = []; { let opt = 0, oname = "", frame = 0;
  for (const m of body.matchAll(/<section class="variant"[^>]*>|<article\b[^>]*>/g)) {
    if (m[0].startsWith("<section")) { opt++; oname = (ATTR(m[0], "data-name") || `forslag-${opt}`); frame = 0; continue; }
    if (!/(^|\s)post(\s|$)/.test(ATTR(m[0], "class") || "")) continue;
    frame++; posts.push({ i: posts.length + 1, opt, oname, frame, format: ATTR(m[0], "data-format") || "portrait", size: ATTR(m[0], "data-size") });
  }
  // An option may come in several formats (4:5, 1:1, 16:9) and each format may be a carousel: name by format, then by frame.
  const FN = { portrait: "", square: "-1x1", wide: "-16x9", landscape: "-lenke", story: "-story" };
  posts.forEach(p => { const same = posts.filter(q => q.opt === p.opt && q.format === p.format), k = same.indexOf(p) + 1; p.count = same.length; p.name = stem + (p.opt ? "-" + slug(p.oname).slice(0, 28) : "") + (FN[p.format] ?? "-" + p.format) + (same.length > 1 ? "-" + k : ""); });
}
if (!posts.length) fail(`${file} holds no posts (<article class="post …">). Is it a Sanna post file made with scripts/assemble.py?`);
const which = posts.filter(p => !ONLY || p.opt === ONLY);
if (!which.length) fail(`--option ${ONLY} picked nothing: the file has ${Math.max(...posts.map(p => p.opt))} options.`);
fs.mkdirSync(OUT, { recursive: true });

// ── clean up on every way out
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "sanna-render-"));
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
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function tab(w, h, scale) {
  const { targetId } = await cdp("Target.createTarget", { url: "about:blank" });
  const { sessionId } = await cdp("Target.attachToTarget", { targetId, flatten: true });
  const s = (m, p) => cdp(m, p, sessionId);
  await s("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: scale, mobile: false });
  await s("Runtime.enable"); await s("Page.enable");
  const ev = async x => { const r = await s("Runtime.evaluate", { expression: x, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text); return r.result.value; };
  const shot = async (format = "png", quality) => Buffer.from((await s("Page.captureScreenshot", { format, ...(quality ? { quality } : {}), optimizeForSpeed: false })).data, "base64");
  const ready = async () => { for (let k = 0; k < 600; k++) { if (await ev("window.__ready === true").catch(() => false)) return; await sleep(50); } throw new Error("The page never became ready (30 s). Was it built with scripts/assemble.py?"); };
  return { s, ev, shot, ready, close: () => cdp("Target.closeTarget", { targetId }) };
}

// every picture the shown post uses
const MISSING = `(async () => {
  const post = document.querySelector(".post"), urls = new Set(), bad = new Set();
  post.querySelectorAll("img").forEach(im => { const u = im.currentSrc || im.src; if (u && !u.startsWith("data:")) urls.add(u); });
  post.querySelectorAll("[data-src]").forEach(el => { if (!el.dataset.src.startsWith("data:")) urls.add(new URL(el.dataset.src, location.href).href); });
  await Promise.all([...urls].map(u => new Promise(r => { const im = new Image(); const t = setTimeout(() => { bad.add(u); r(); }, 15000);
    im.onload = () => { clearTimeout(t); r(); }; im.onerror = () => { clearTimeout(t); bad.add(u); r(); }; im.src = u; })));
  return [...bad].map(u => decodeURI(u.replace(/^file:\\/\\//, "")));
})()`;
const CHECK_SRC = fs.readFileSync(new URL("./post-check.js", import.meta.url), "utf8");

let failed = 0, tipped = 0, warnings = 0;
try {
  const flags = ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${dir}`, "--hide-scrollbars", "--no-first-run", "--use-mock-keychain", "--password-store=basic",
    "--no-default-browser-check", "--allow-file-access-from-files", "--force-color-profile=srgb", "--disable-gpu"];
  if (process.platform === "linux") flags.push("--no-sandbox", "--disable-dev-shm-usage");
  chrome = spawn(CHROME, [...flags, "about:blank"], { stdio: ["ignore", "ignore", "pipe"] });
  const wsUrl = await new Promise((res, rej) => {
    let b = "";
    const timer = setTimeout(() => rej(new Error(`${path.basename(CHROME)} did not start within 30 s. Set CHROME to another Chromium browser.`)), 30000);
    const done = (f, v) => { clearTimeout(timer); f(v); };
    chrome.stderr.on("data", d => { b += d; const m = b.match(/ws:\/\/\S+/); if (m) done(res, m[0]); });
    chrome.on("error", e => done(rej, new Error(`Could not start ${CHROME}: ${e.message}`)));
    chrome.on("exit", c => done(rej, new Error(`${path.basename(CHROME)} quit at start (exit ${c}). It may not run headless: set CHROME to another Chromium browser.`)));
  });
  chrome.stderr.removeAllListeners("data"); chrome.stderr.resume(); chrome.removeAllListeners("exit");
  ws = new WebSocket(wsUrl);
  await new Promise((r, j) => { ws.addEventListener("open", r); ws.addEventListener("error", () => j(new Error("Could not talk to the browser."))); });
  ws.addEventListener("message", e => { const m = JSON.parse(e.data), p = pending.get(m.id); if (p) { pending.delete(m.id); m.error ? p[1](new Error(m.error.message)) : p[0](m.result); } });

  const url = `${pathToFileURL(path.resolve(file)).href}`, clips = new Map(), pngs = new Map();
  let t = await tab(1080, 1350, SCALE);                        // one tab for the whole run: a tab in the background stops drawing frames
  for (const p of which) {
    const [w, h] = dimsOf(p);
    if (p.frame === 1 && p.opt) console.log(`── ${p.oname}`);
    for (let attempt = 1; ; attempt++) { const kept = [failed, tipped, warnings]; try {   // a browser sometimes drops a tab: open another and redo this post
    await t.s("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: SCALE, mobile: false });
    await t.ev("window.__ready = false").catch(() => {});
    await t.s("Page.navigate", { url: `${url}?post=${p.i}` });
    await t.ready();
    const missing = await t.ev(MISSING);
    if (missing.length) {
      warnings++;
      const remote = missing.filter(u => /^https?:/.test(u));
      console.log(`  ⚠ ${missing.length} picture${missing.length > 1 ? "s" : ""} did not load${remote.length ? " (expected in the Claude app sandbox: the person's browser will load them)" : ""}:`);
      missing.forEach(u => console.log("      " + u));
    }
    for (const ms of FRAMES) { await t.ev(`window.__seek(${ms})`); fs.writeFileSync(`${p.name}-t${ms}.png`, await t.shot()); }
    await t.ev("window.__final()"); await sleep(60);
    const png = await t.shot(); fs.writeFileSync(p.name + ".png", png); pngs.set(p, p.name + ".png");
    const r = await t.ev(`${CHECK_SRC}\nsannaCheck()`);
    console.log("✓", p.name + ".png", `· orange ${r.orange} · ${r.words} words`);
    r.out.forEach(m => console.log("    ✗ " + m)); r.tips.forEach(m => console.log("    · consider: " + m));
    failed += r.out.length; tipped += r.tips.length;
    // as a phone shows it: 390 wide, resampled and recompressed
    await t.s("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: 390 / w * 2, mobile: false });
    await sleep(120);
    fs.writeFileSync(p.name + "-phone.jpg", await t.shot("jpeg", 72));
    await t.s("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: SCALE, mobile: false });
    await sleep(60);
    if (VIDEO) {
      const FPS = 30, HOLD = 2500, dur = await t.ev("window.__duration()"), total = Math.max(dur + HOLD, 6000), n = Math.ceil(total * FPS / 1000);
      ff = spawn("ffmpeg", ["-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", String(FPS), "-i", "-", "-vf", "pad=ceil(iw/2)*2:ceil(ih/2)*2:0:0:color=0xFBF8F0",
        "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "15", "-preset", "slow", "-movflags", "+faststart", p.name + ".mp4"], { stdio: ["pipe", "inherit", "pipe"] });
      let err = ""; ff.stderr.on("data", d => (err += d));
      const finished = new Promise(res => { ff.on("error", e => res({ code: -1, why: e.message })); ff.on("close", code => res({ code })); });
      ff.stdin.on("error", () => {});
      for (let f = 0; f < n; f++) { await t.ev(`window.__seek(${f * 1000 / FPS})`); if (!ff.stdin.write(await t.shot())) await Promise.race([new Promise(r => ff.stdin.once("drain", r)), finished]); }
      ff.stdin.end();
      const { code, why } = await finished; ff = null;
      if (code !== 0) throw new Error(`ffmpeg could not make ${p.name}.mp4 (${why || "exit " + code}). ${err.trim().split("\n").slice(-2).join(" ")}`);
      (clips.get(p.opt) || clips.set(p.opt, []).get(p.opt)).push(p.name + ".mp4");
      console.log("  ✓", p.name + ".mp4", `${(total / 1000).toFixed(1)} s`);
    }
    break; } catch (e) {
      if (attempt >= 3 || !/session|target|never became ready/i.test(e.message)) throw e;
      [failed, tipped, warnings] = kept;
      try { ff && ff.kill("SIGKILL"); } catch {} ff = null;
      console.log("  ! The browser dropped the tab: doing this post again.");
      t = await tab(1080, 1350, SCALE);
    } }
  }
  if (JOIN) for (const [o, list] of clips) if (list.length > 1) {
    const l = path.join(dir, "clips.txt"), oname = which.find(p => p.opt === o), name = stem + (o ? "-" + slug(oname.oname).slice(0, 28) : "") + ".mp4";
    fs.writeFileSync(l, list.map(c => `file '${path.resolve(c).replace(/'/g, "'\\''")}'`).join("\n"));
    const r = spawnSync("ffmpeg", ["-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", l, "-c", "copy", "-movflags", "+faststart", name], { stdio: "inherit" });
    if (r.status !== 0) throw new Error(`ffmpeg could not join the clips into ${name}.`);
    console.log("✓", name, "(all frames, one after the other)");
  }
  if (PDF) for (const key of new Set(which.map(p => p.opt + "|" + p.format))) {
    const [o] = key.split("|"), frames = which.filter(p => p.opt + "|" + p.format === key); if (frames.length < 2) continue;
    const [w, h] = dimsOf(frames[0]), page = path.join(dir, `pdf-${o}.html`), name = stem + (o ? "-" + slug(frames[0].oname).slice(0, 28) : "") + ".pdf";
    fs.writeFileSync(page, `<!doctype html><style>@page{size:${w}px ${h}px;margin:0}html,body{margin:0}img{display:block;width:${w}px;height:${h}px;break-after:page}</style>` + frames.map(p => `<img src="${pathToFileURL(path.resolve(pngs.get(p)))}">`).join(""));
    await t.s("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: 1, mobile: false });
    await t.s("Page.navigate", { url: pathToFileURL(page).href }); await sleep(800);
    const { data } = await t.s("Page.printToPDF", { printBackground: true, preferCSSPageSize: true, marginTop: 0, marginBottom: 0, marginLeft: 0, marginRight: 0 });
    fs.writeFileSync(name, Buffer.from(data, "base64")); console.log("✓", name, `${frames.length} pages`);
  }
  // The set at a glance: the board itself, five across and two down, as the person will see it. Judge the set here first.
  if (new Set(which.map(p => p.opt)).size > 1) {
    await t.s("Emulation.setDeviceMetricsOverride", { width: 1600, height: 1000, deviceScaleFactor: 1.5, mobile: false });
    await t.ev("window.__ready = false").catch(() => {});
    for (const f of [...new Set(which.map(p => p.format || "portrait"))]) {
      const out = stem + "-sheet" + (f === "portrait" ? "" : "-" + f) + ".jpg";
      await t.s("Page.navigate", { url: url + "?f=" + f }); await t.ready().catch(() => {}); await sleep(600);
      fs.writeFileSync(out, await t.shot("jpeg", 80)); console.log("✓", out, "(the set at a glance)");
    }
  }
  console.log(`${which.length} post${which.length === 1 ? "" : "s"} rendered. ${failed ? `${failed} brand check${failed === 1 ? "" : "s"} failed (✗): fix them.` : "Every post passes the brand checks; now look: the phone picture first, then the first frame, then the full size."}` + (tipped ? ` ${tipped} hint${tipped === 1 ? "" : "s"} (consider): look at each one, and take it unless you can say why not.` : "") + (warnings ? " See the picture warnings above." : ""));
  if (STRICT && failed) process.exitCode = 1;
} catch (e) {
  console.error("✗", e.message); process.exitCode = 1;
} finally {
  if (ws && ws.readyState === 1 && chrome && chrome.exitCode === null) {
    const gone = new Promise(r => chrome.once("exit", r));
    cdp("Browser.close").catch(() => {});
    await Promise.race([gone, sleep(2000)]);
  }
  cleanup();
}
