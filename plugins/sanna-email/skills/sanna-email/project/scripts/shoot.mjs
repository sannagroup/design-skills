#!/usr/bin/env node
/* Screenshots a rendered email, light and dark, at desktop and phone width. Node 22+ and a Chromium browser;
   no packages. Talks to the browser over the DevTools protocol and always closes it.
     node scripts/shoot.mjs out/<name>.html              → out/<name>-600.png, -375.png, -dark-600.png, -dark-375.png
     node scripts/shoot.mjs out/<name>.html --light      → light only (--dark: dark only)
     node scripts/shoot.mjs out/<name>.html --widths 600,375,320
   It prints how many lines the title block takes and warns when it runs over 2 lines at desktop width.
   Dark is the real dark design (the browser reports prefers-color-scheme: dark), as Apple Mail shows it.
   Images that don't load (www.sanna.no can be unreachable from a sandbox) are listed as a warning, not an error.
   CHROME=/path/to/chrome chooses the browser. */
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";

const args = process.argv.slice(2);
const file = args.find((a) => /\.html?$/i.test(a));
const fail = (m) => { console.error("✗ " + m); process.exit(1); };
if (!file) fail("Usage: node scripts/shoot.mjs out/<name>.html [--light | --dark] [--widths 600,375]");
if (!fs.existsSync(file)) fail(`There is no file called ${file}. Render it first: npx tsx scripts/render.tsx emails/<name>.tsx`);
const wi = args.indexOf("--widths");
const WIDTHS = wi >= 0 ? String(args[wi + 1] || "").split(",").map(Number).filter((n) => n > 0) : [600, 375];
const MODES = args.includes("--light") ? ["light"] : args.includes("--dark") ? ["dark"] : ["light", "dark"];
if (typeof WebSocket === "undefined") fail("This needs Node 22 or newer (node --version).");

// ── find a Chromium: $CHROME, the Claude app sandbox, Playwright's cache, installed browsers
const HOME = os.homedir(), ENV = process.env;
const findIn = (dir, names, depth = 4) => {          // a directory that holds the binary somewhere below it
  if (!dir || depth < 0 || !fs.existsSync(dir)) return null;
  let st; try { st = fs.statSync(dir); } catch { return null; }
  if (st.isFile()) return dir;
  let entries; try { entries = fs.readdirSync(dir, { withFileTypes: true }); } catch { return null; }
  for (const e of entries) if (e.isFile() && names.includes(e.name)) return path.join(dir, e.name);
  for (const e of entries) if (e.isDirectory()) { const f = findIn(path.join(dir, e.name), names, depth - 1); if (f) return f; }
  return null;
};
const BIN = ["chrome", "chromium", "headless_shell", "chrome-headless-shell", "Chromium", "Google Chrome for Testing", "chrome.exe"];
const playwright = [path.join(HOME, "Library/Caches/ms-playwright"), path.join(HOME, ".cache/ms-playwright"), ENV.LOCALAPPDATA && path.join(ENV.LOCALAPPDATA, "ms-playwright")]
  .filter((d) => d && fs.existsSync(d))
  .flatMap((d) => fs.readdirSync(d).filter((n) => /^chromium/.test(n)).sort().reverse().map((n) => path.join(d, n)));
const mac = (n) => [`/Applications/${n}`, `${HOME}/Applications/${n}`];
const candidates = [
  () => ENV.CHROME,
  () => findIn("/opt/pw-browsers", BIN, 5),
  ...playwright.map((d) => () => findIn(d, BIN, 5)),
  ...[
    ...mac("Google Chrome.app/Contents/MacOS/Google Chrome"), ...mac("Microsoft Edge.app/Contents/MacOS/Microsoft Edge"),
    ...mac("Brave Browser.app/Contents/MacOS/Brave Browser"), ...mac("Chromium.app/Contents/MacOS/Chromium"),
    "/usr/bin/google-chrome", "/usr/bin/google-chrome-stable", "/usr/bin/chromium", "/usr/bin/chromium-browser", "/snap/bin/chromium",
    ...["PROGRAMFILES", "PROGRAMFILES(X86)", "LOCALAPPDATA"].filter((v) => ENV[v]).flatMap((v) => [
      path.join(ENV[v], "Google\\Chrome\\Application\\chrome.exe"), path.join(ENV[v], "Microsoft\\Edge\\Application\\msedge.exe")]),
  ].map((p) => () => p),
];
let CHROME = null;
for (const c of candidates) { const p = c(); if (p && fs.existsSync(p) && fs.statSync(p).isFile()) { CHROME = p; break; } }
if (ENV.CHROME && CHROME !== ENV.CHROME) fail(`CHROME is set to ${ENV.CHROME}, but there is no program there.`);
if (!CHROME) {
  console.error("! No Chromium browser found, so no screenshots. Deliver out/<name>.html (and -dark.html) and ask the person to open them and check light, dark and a narrow window.");
  process.exit(2);
}

// ── clean up on every way out
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "sanna-email-"));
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
const cdp = (method, params = {}, sessionId) => new Promise((res, rej) => {
  const id = ++seq; pending.set(id, [res, rej]); ws.send(JSON.stringify({ id, method, params, sessionId }));
});
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const LOADED = `(async () => {
  const t = Date.now();
  while (document.readyState !== "complete" && Date.now() - t < 15000) await new Promise(r => setTimeout(r, 100));
  await Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 5000))]);
  const visible = [...document.images].filter(i => i.getBoundingClientRect().width > 0);
  const missing = visible.filter(i => !i.complete || !i.naturalWidth).map(i => i.getAttribute("src"));
  const h1 = document.querySelector("h1.h1"), grey = h1 && h1.querySelector(".hz-grey");
  const lh = h1 ? parseFloat(getComputedStyle(h1).lineHeight) : 0;
  const total = h1 && lh ? Math.round(h1.getBoundingClientRect().height / lh) : 0;
  const greyLines = grey ? new Set([...grey.getClientRects()].map(r => Math.round(r.top))).size : 0;
  return { missing, height: Math.ceil(document.documentElement.scrollHeight), title: { total, ink: total - greyLines, grey: greyLines } };
})()`;

try {
  chrome = spawn(CHROME, ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${dir}`, "--hide-scrollbars", "--no-first-run",
    "--no-default-browser-check", "--force-color-profile=srgb", "--no-sandbox", "about:blank"], { stdio: ["ignore", "ignore", "pipe"] });
  const wsUrl = await new Promise((res, rej) => {
    let b = "";
    const timer = setTimeout(() => rej(new Error(`${path.basename(CHROME)} did not start within 20 s.`)), 20000);
    chrome.stderr.on("data", (d) => { b += d; const m = b.match(/ws:\/\/\S+/); if (m) { clearTimeout(timer); res(m[0]); } });
    chrome.on("error", (e) => { clearTimeout(timer); rej(new Error(`Could not start ${CHROME}: ${e.message}`)); });
    chrome.on("exit", (c) => { clearTimeout(timer); rej(new Error(`${path.basename(CHROME)} quit at start (exit ${c}).`)); });
  });
  chrome.stderr.removeAllListeners("data"); chrome.stderr.resume(); chrome.removeAllListeners("exit");
  ws = new WebSocket(wsUrl);
  await new Promise((r, j) => { ws.addEventListener("open", r); ws.addEventListener("error", () => j(new Error("Could not talk to the browser."))); });
  ws.addEventListener("message", (e) => { const m = JSON.parse(e.data); const p = pending.get(m.id); if (p) { pending.delete(m.id); m.error ? p[1](new Error(m.error.message)) : p[0](m.result); } });

  const url = pathToFileURL(path.resolve(file)).href, stem = file.replace(/\.html?$/i, "");
  const warned = new Set();
  for (const mode of MODES) for (const w of WIDTHS) {
    const { targetId } = await cdp("Target.createTarget", { url: "about:blank" });
    const { sessionId } = await cdp("Target.attachToTarget", { targetId, flatten: true });
    const s = (m, p) => cdp(m, p, sessionId);
    await s("Emulation.setEmulatedMedia", { features: [{ name: "prefers-color-scheme", value: mode }] });
    await s("Emulation.setDeviceMetricsOverride", { width: w, height: 900, deviceScaleFactor: 2, mobile: false });
    await s("Page.navigate", { url });
    await sleep(300);
    const r = await s("Runtime.evaluate", { expression: LOADED, awaitPromise: true, returnByValue: true });
    const { missing, height, title } = r.result.value;
    for (const m of missing) if (!warned.has(m)) { warned.add(m); console.warn(`! image did not load: ${m} (expected in a sandbox without access to www.sanna.no; the reader's mail app will load it)`); }
    await s("Emulation.setDeviceMetricsOverride", { width: w, height, deviceScaleFactor: 2, mobile: false });
    await sleep(150);
    const { data } = await s("Page.captureScreenshot", { format: "png" });
    const out = `${stem}${mode === "dark" ? "-dark" : ""}-${w}.png`;
    fs.writeFileSync(out, Buffer.from(data, "base64"));
    const t = title.total ? `, title ${title.total} lines (${title.ink} + ${title.grey} grey)` : "";
    console.log(`✓ ${out}  (${mode}, ${w} × ${height} px, @2x${t})`);
    if (mode === MODES[0] && w > 520 && title.total > 2) console.warn(`! The title block runs to ${title.total} lines at ${w} px (aim for 2: about 26 characters each for title and titleGrey). Shorten it.`);
    await cdp("Target.closeTarget", { targetId });
  }
} catch (e) {
  console.error("✗", e.message); process.exitCode = 1;
} finally {
  if (ws && ws.readyState === 1 && chrome && chrome.exitCode === null) {
    const gone = new Promise((r) => chrome.once("exit", r));
    cdp("Browser.close").catch(() => {});
    await Promise.race([gone, sleep(2000)]);
  }
  cleanup();
}
