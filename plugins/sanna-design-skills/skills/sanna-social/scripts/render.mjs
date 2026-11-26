#!/usr/bin/env node
/* Sanna posts → pictures, with a layout check of every post. Node 22+ and a Chromium browser; no packages to install.
     node scripts/render.mjs board.html               → for every option and format: NAME-OPTION-FORMAT.png at full size,
                                                        and NAME-sheet-FORMAT.jpg, the whole board as the person sees it
     node scripts/render.mjs board.html --option 2    → only that option
     node scripts/render.mjs board.html --out shots   → write into that folder
   Under each picture it prints what the kit's check found (✗): a headline that runs too long, a card that doesn't fit,
   cut-off text, a picture that didn't load. The browser: $CHROME, else the Claude app sandbox's Chromium, Playwright's
   cache, then Google Chrome, Chromium, Edge or Brave. It always closes the browser it started. */
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";

const args = process.argv.slice(2), file = args.find(a => /\.html?$/i.test(a));
const fail = (msg, code = 1) => { console.error("✗ " + msg); process.exit(code); };
if (!file) fail("usage: node scripts/render.mjs board.html [--option 2] [--out folder]");
if (!fs.existsSync(file)) fail(`There is no file called ${file}.`);
const opt = k => { const i = args.indexOf("--" + k); return i < 0 ? null : args[i + 1]; };
const ONLY = +(opt("option") || 0), OUT = opt("out") || path.dirname(file);
if (typeof WebSocket === "undefined") fail("This needs Node 22 or newer (node --version).");

// ── the browser
const HOME = os.homedir(), ENV = process.env, exists = p => { try { return fs.statSync(p).isFile(); } catch { return false; } };
const BIN = ["chrome", "chromium", "headless_shell", "chrome-headless-shell", "Google Chrome for Testing", "Chromium"];
function findIn(dir, depth = 6) {
  let found = null;
  const walk = (d, k) => {
    if (found || k < 0) return;
    let entries = []; try { entries = fs.readdirSync(d, { withFileTypes: true }); } catch { return; }
    for (const e of entries) { const p = path.join(d, e.name); if (BIN.includes(e.name) && exists(p)) { found = p; return; } }
    for (const e of entries) if ((e.isDirectory() || e.isSymbolicLink()) && !/^(Frameworks|Resources|locales|_CodeSignature)$/.test(e.name)) walk(path.join(d, e.name), k - 1);
  };
  walk(dir, depth); return found;
}
function browser() {
  if (ENV.CHROME) return exists(ENV.CHROME) ? ENV.CHROME : fail(`CHROME is set to ${ENV.CHROME}, but there is no program there.`, 2);
  if (exists("/opt/pw-browsers/chromium")) return "/opt/pw-browsers/chromium";
  for (const d of ["/opt/pw-browsers", ENV.PLAYWRIGHT_BROWSERS_PATH, `${HOME}/Library/Caches/ms-playwright`, `${HOME}/.cache/ms-playwright`].filter(Boolean)) {
    let subs = []; try { subs = fs.readdirSync(d); } catch { continue; }
    for (const sub of subs.filter(n => /^chromium/.test(n)).sort().reverse()) { const b = findIn(path.join(d, sub)); if (b) return b; }
  }
  const mac = n => [`/Applications/${n}`, `${HOME}/Applications/${n}`];
  const fixed = [...mac("Google Chrome.app/Contents/MacOS/Google Chrome"), ...mac("Chromium.app/Contents/MacOS/Chromium"),
    ...mac("Microsoft Edge.app/Contents/MacOS/Microsoft Edge"), ...mac("Brave Browser.app/Contents/MacOS/Brave Browser")].find(exists);
  if (fixed) return fixed;
  for (const n of ["google-chrome", "google-chrome-stable", "chromium", "chromium-browser"])
    for (const d of (ENV.PATH || "").split(path.delimiter)) if (d && exists(path.join(d, n))) return path.join(d, n);
  return null;
}
const CHROME = browser();
if (!CHROME) fail(`No Chromium browser found (CHROME=/path/to/chrome chooses one). Ask the person to open ${path.basename(file)} in their browser and send a screenshot.`, 2);

// ── the options and formats in the file
const html = fs.readFileSync(file, "utf8");
const names = [...html.matchAll(/<section class="option" data-name="([^"]*)"/g)].map(m => m[1]);
const formats = [...new Set([...html.matchAll(/<article data-format="(\w+)"/g)].map(m => m[1]))];
if (!names.length) fail(`${file} holds no options. Was it made with scripts/build.py?`);
const DIMS = { portrait: [1080, 1350], square: [1080, 1080], wide: [1920, 1080], story: [1080, 1920] };
const slug = s => s.toLowerCase().replace(/æ/g, "ae").replace(/ø/g, "o").replace(/å/g, "a").normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const stem = path.join(OUT, path.basename(file).replace(/\.html?$/i, ""));
fs.mkdirSync(OUT, { recursive: true });

// ── the browser session; cleaned up on every way out
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "sanna-render-"));
let chrome = null, ws = null, cleaned = false;
const cleanup = () => {
  if (cleaned) return; cleaned = true;
  try { ws && ws.close(); } catch {}
  try { chrome && chrome.exitCode === null && chrome.kill("SIGKILL"); } catch {}
  try { fs.rmSync(dir, { recursive: true, force: true }); } catch {}
};
for (const sig of ["SIGINT", "SIGTERM", "SIGHUP"]) process.on(sig, () => { cleanup(); process.exit(130); });
process.on("exit", cleanup);
let seq = 0; const pending = new Map();
const cdp = (method, params = {}, sessionId) => new Promise((res, rej) => { const id = ++seq; pending.set(id, [res, rej]); ws.send(JSON.stringify({ id, method, params, sessionId })); });
const sleep = ms => new Promise(r => setTimeout(r, ms));

let failed = 0;
try {
  const flags = ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${dir}`, "--hide-scrollbars", "--no-first-run", "--use-mock-keychain",
    "--password-store=basic", "--no-default-browser-check", "--allow-file-access-from-files", "--force-color-profile=srgb", "--disable-gpu"];
  if (process.platform === "linux") flags.push("--no-sandbox", "--disable-dev-shm-usage");
  chrome = spawn(CHROME, [...flags, "about:blank"], { stdio: ["ignore", "ignore", "pipe"] });
  const wsUrl = await new Promise((res, rej) => {
    let b = ""; const timer = setTimeout(() => rej(new Error(`${path.basename(CHROME)} did not start within 30 s.`)), 30000);
    chrome.stderr.on("data", d => { b += d; const m = b.match(/ws:\/\/\S+/); if (m) { clearTimeout(timer); res(m[0]); } });
    chrome.on("error", e => { clearTimeout(timer); rej(new Error(`Could not start ${CHROME}: ${e.message}`)); });
  });
  chrome.stderr.removeAllListeners("data"); chrome.stderr.resume();
  ws = new WebSocket(wsUrl);
  await new Promise((r, j) => { ws.addEventListener("open", r); ws.addEventListener("error", () => j(new Error("Could not talk to the browser."))); });
  ws.addEventListener("message", e => { const m = JSON.parse(e.data), p = pending.get(m.id); if (p) { pending.delete(m.id); m.error ? p[1](new Error(m.error.message)) : p[0](m.result); } });
  const { targetId } = await cdp("Target.createTarget", { url: "about:blank" });
  const { sessionId } = await cdp("Target.attachToTarget", { targetId, flatten: true });
  const s = (m, p) => cdp(m, p, sessionId);
  await s("Runtime.enable"); await s("Page.enable");
  const ev = async x => { const r = await s("Runtime.evaluate", { expression: x, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text); return r.result.value; };
  const load = async (url, w, h, scale = 1) => {
    await s("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: scale, mobile: false });
    await s("Page.navigate", { url });
    for (let k = 0; k < 600; k++) { if (await ev("document.body && document.body.dataset.ready === '1'").catch(() => false)) return; await sleep(50); }
    throw new Error("The page never became ready (30 s). Was it made with scripts/build.py?");
  };
  const shot = async (format = "png", extra = {}) => Buffer.from((await s("Page.captureScreenshot", { format, ...extra })).data, "base64");
  const url = pathToFileURL(path.resolve(file)).href;

  for (const [i, name] of names.entries()) {
    if (ONLY && i + 1 !== ONLY) continue;
    console.log(`── ${String(i + 1).padStart(2, "0")} ${name}`);
    for (const f of formats) {
      const [w, h] = DIMS[f];
      await load(`${url}?post=${i + 1}&format=${f}`, w, h);
      const out = `${stem}-${slug(name)}-${f}.png`;
      fs.writeFileSync(out, await shot());
      const problems = await ev(`SannaExport.check(document.querySelector(".post"))`);
      console.log(`  ${problems.length ? "✗" : "✓"} ${path.basename(out)}`);
      problems.forEach(p => console.log(`      ✗ ${p}`)); failed += problems.length;
    }
  }
  for (const f of formats) {   // the board, as the person will see it: judge the set here first
    await load(`${url}?format=${f}`, 1600, 1000, 1);
    const height = await ev("document.documentElement.scrollHeight");
    await s("Emulation.setDeviceMetricsOverride", { width: 1600, height: Math.min(height, 6000), deviceScaleFactor: 1, mobile: false }); await sleep(300);
    const out = `${stem}-sheet-${f}.jpg`; fs.writeFileSync(out, await shot("jpeg", { quality: 80 })); console.log(`✓ ${path.basename(out)} (the set at a glance)`);
  }
  console.log(failed ? `${failed} problem${failed === 1 ? "" : "s"} (✗): fix them, build again and look again.` : "Every post passes the layout check. Now look at each picture, the sheet first.");
  await cdp("Browser.close").catch(() => {});
} catch (e) {
  console.error("✗", e.message); process.exitCode = 1;
} finally { cleanup(); }
