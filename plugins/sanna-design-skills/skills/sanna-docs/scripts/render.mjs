#!/usr/bin/env node
/* Sanna documents → PDF, page PNGs and a QA report. Node 22+ and a Chromium browser; no packages to install.
     node scripts/render.mjs document.html                → document.pdf, document-p01.png … next to the file, and the QA report
     node scripts/render.mjs document.html --out renders  → the files go to renders/ instead
     node scripts/render.mjs document.html --pages 1,3    → PNGs of those pages only
     node scripts/render.mjs document.html --scale 2      → PNGs at 2× (1588 × 2246)
     node scripts/render.mjs document.html --no-png       → the PDF and the report only (--no-pdf: PNGs and report only)
     node scripts/render.mjs document.html --json         → the report as JSON on stdout
   It loads the whole document once (as a person sees it), waits for the kit's engine to finish, reads the QA the kit
   leaves in window.__QA (overflow, collisions, the 11 px grid, the orange count, type, contrast, the measure, headings
   alone, pictures and cards from an older kit, tables that don't add up, facts to confirm), prints a tagged PDF with bookmarks (A4, backgrounds
   on), checks that the PDF has one A4 sheet per page, and shoots each page.
   Exit code 0: no problems. 1: a problem to fix (listed). 2: it could not run (no browser, Node too old).
   Browser: $CHROME if set, else the first Chromium it finds (the Claude app sandbox's, Playwright's, Chrome, Edge,
   Brave, Chromium, Dia). The browser always closes, also on errors. */
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";

const args = process.argv.slice(2);
const file = args.find(a => /\.html?$/i.test(a));
const opt = k => { const i = args.indexOf("--" + k); return i < 0 ? null : (args[i + 1] && !args[i + 1].startsWith("--") ? args[i + 1] : true); };
const JSON_OUT = !!opt("json"), SCALE = +(opt("scale") || 1) || 1, NO_PNG = !!opt("no-png"), NO_PDF = !!opt("no-pdf");
const say = (...a) => { if (!JSON_OUT) console.log(...a); };
const stop = (msg, code = 2) => { if (JSON_OUT) console.log(JSON.stringify({ ok: false, fatal: msg })); else console.error("✗ " + msg); process.exit(code); };
if (!file) stop("usage: node scripts/render.mjs document.html [--out folder] [--pages 1,3] [--scale 2] [--no-png] [--no-pdf] [--json]");
if (!fs.existsSync(file)) stop(`There is no file called ${file}.`);
if (typeof WebSocket === "undefined") stop(`This needs Node 22 or newer (you have ${process.version}). Without it, ask the person to open ${path.basename(file)} in Chrome, Edge or Dia and send a screenshot of each page.`);

// ── the browser
const HOME = os.homedir(), ENV = process.env, isExe = p => { try { return fs.statSync(p).isFile(); } catch { return false; } };
const NAMES = ["chrome", "chromium", "headless_shell", "chrome-headless-shell", "Google Chrome for Testing", "Chromium"];
function search(dir, depth = 6) {                      // a Chromium binary somewhere under dir (Playwright and sandbox layouts)
  let found = [];
  let entries = [];
  try { entries = fs.readdirSync(dir, { withFileTypes: true }); } catch { return found; }
  for (const e of entries) {
    const p = path.join(dir, e.name);
    if (e.isFile() && NAMES.includes(e.name)) found.push(p);
    else if (e.isDirectory() && depth > 0 && !/^(locales|resources|Resources|Frameworks|lib|swiftshader)$/.test(e.name)) found = found.concat(search(p, depth - 1));
  }
  return found.sort((a, b) => /headless/.test(a) - /headless/.test(b));   // a full browser before a headless shell
}
const mac = n => [`/Applications/${n}`, `${HOME}/Applications/${n}`];
const which = n => (ENV.PATH || "").split(path.delimiter).map(d => path.join(d, n)).find(isExe);
function findBrowser() {
  if (ENV.CHROME) { if (!isExe(ENV.CHROME)) stop(`CHROME is set to ${ENV.CHROME}, but there is no program there.`); return ENV.CHROME; }
  for (const p of ["/opt/pw-browsers/chromium", "/opt/pw-browsers"]) {
    if (isExe(p)) return p;
    const hit = search(p)[0]; if (hit) return hit;
  }
  for (const c of [`${HOME}/Library/Caches/ms-playwright`, `${HOME}/.cache/ms-playwright`]) { const hit = search(c)[0]; if (hit) return hit; }
  const apps = [...mac("Google Chrome.app/Contents/MacOS/Google Chrome"), ...mac("Microsoft Edge.app/Contents/MacOS/Microsoft Edge"),
    ...mac("Brave Browser.app/Contents/MacOS/Brave Browser"), ...mac("Chromium.app/Contents/MacOS/Chromium")].find(isExe);
  if (apps) return apps;
  for (const n of ["google-chrome", "google-chrome-stable", "chromium", "chromium-browser", "microsoft-edge"]) { const p = which(n); if (p) return p; }
  return mac("Dia.app/Contents/MacOS/Dia").find(isExe) || null;
}
const CHROME = findBrowser();
if (!CHROME) stop(`No Chromium browser found, so the document cannot be rendered here. Ask the person to open ${path.basename(file)} in Chrome, Edge or Dia and send a screenshot of each page (or set CHROME=/path/to/chrome).`);

const outDir = path.resolve(typeof opt("out") === "string" ? opt("out") : path.dirname(path.resolve(file)));
const stem = path.basename(file).replace(/\.html?$/i, "");
const pickPages = typeof opt("pages") === "string" ? opt("pages").split(",").map(Number).filter(n => n > 0) : null;

// ── clean up on every way out
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "sanna-docs-"));
let chrome = null, ws = null, cleaned = false;
const cleanup = () => {
  if (cleaned) return; cleaned = true;
  try { ws && ws.close(); } catch {}
  try { chrome && chrome.exitCode === null && chrome.kill("SIGKILL"); } catch {}
  try { fs.rmSync(tmp, { recursive: true, force: true }); } catch {}
};
for (const [sig, code] of [["SIGINT", 130], ["SIGTERM", 143], ["SIGHUP", 129]]) process.on(sig, () => { cleanup(); process.exit(code); });
process.on("exit", cleanup);

let seq = 0; const pending = new Map(), listeners = [];
const cdp = (method, params = {}, sessionId) => new Promise((res, rej) => { const id = ++seq; pending.set(id, [res, rej]); ws.send(JSON.stringify({ id, method, params, sessionId })); });
const sleep = ms => new Promise(r => setTimeout(r, ms));

// what the kit found, read after the engine has finished (data-ready on <html>)
const READ = `(() => {
  const pages = [...document.querySelectorAll(".doc > .page")];
  const font = fam => [...document.fonts].some(f => f.family.replace(/["']/g, "") === fam && f.status === "loaded");
  const missing = [...document.images].filter(im => !im.complete || !im.naturalWidth).map(im => (im.currentSrc || im.getAttribute("src") || "(an <img> without src)").slice(0, 120));
  return {
    pages: pages.length, docs: document.querySelectorAll("main.doc").length,
    example: !!document.querySelector("main.doc[data-example]"), draft: !!document.querySelector("main.doc[data-draft]"),
    geist: font("Geist"), serif: font("Geist Serif") || !document.querySelector(".d-title, .h1, .h2, .pquote, .cl-n"), embedded: !!document.querySelector("style[data-fonts]"), missing, qa: window.__QA,
    rects: pages.map(p => { const r = p.getBoundingClientRect(); return { x: r.left + scrollX, y: r.top + scrollY, w: r.width, h: r.height }; })
  };
})()`;
// a PDF's pages and sheet sizes, read from the file itself (Chrome writes plain page objects)
function pdfInfo(buf) {
  const s = buf.toString("latin1");
  const sheets = (s.match(/\/Type\s*\/Page(?![a-zA-Z])/g) || []).length;
  const sizes = [...s.matchAll(/\/MediaBox\s*\[\s*([\d.]+)\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)\s*\]/g)].map(m => [+(m[3] - m[1]).toFixed(1), +(m[4] - m[2]).toFixed(1)]);
  const a4 = sizes.length > 0 && sizes.every(([w, h]) => Math.abs(w - 595.3) < 2 && Math.abs(h - 841.9) < 2);
  return { sheets, sizes: [...new Set(sizes.map(x => x.join(" × ")))], a4 };
}

const report = { file: path.resolve(file), browser: CHROME, ok: true, pages: 0, pdf: null, png: [], problems: [], warnings: [], confirm: [], console: [] };
const problem = (page, text) => { report.problems.push(page ? `page ${page}: ${text}` : text); };

try {
  const headless = /headless/i.test(path.basename(CHROME)) ? "--headless" : "--headless=new";
  const flags = [headless, "--remote-debugging-port=0", `--user-data-dir=${tmp}`, "--hide-scrollbars", "--no-first-run", "--use-mock-keychain", "--password-store=basic", "--no-default-browser-check",
    "--allow-file-access-from-files", "--force-color-profile=srgb", "--disable-gpu"];
  if (process.platform === "linux") flags.push("--disable-dev-shm-usage", ...(process.getuid && process.getuid() === 0 ? ["--no-sandbox"] : []));
  chrome = spawn(CHROME, [...flags, "about:blank"], { stdio: ["ignore", "ignore", "pipe"] });
  const wsUrl = await new Promise((res, rej) => {
    let b = "";
    const timer = setTimeout(() => rej(new Error(`${path.basename(CHROME)} did not start within 20 s. Set CHROME to another Chromium browser.`)), 20000);
    const done = (f, v) => { clearTimeout(timer); f(v); };
    chrome.stderr.on("data", d => { b += d; const m = b.match(/ws:\/\/\S+/); if (m) done(res, m[0]); });
    chrome.on("error", e => done(rej, new Error(`Could not start ${CHROME}: ${e.message}`)));
    chrome.on("exit", c => done(rej, new Error(`${path.basename(CHROME)} quit at start (exit ${c}). It may not run headless: set CHROME to Google Chrome or Chromium.`)));
  });
  chrome.stderr.removeAllListeners("data"); chrome.stderr.resume(); chrome.removeAllListeners("exit");
  ws = new WebSocket(wsUrl);
  await new Promise((r, j) => { ws.addEventListener("open", r); ws.addEventListener("error", () => j(new Error("Could not talk to the browser."))); });
  ws.addEventListener("message", e => {
    const m = JSON.parse(e.data), p = pending.get(m.id);
    if (p) { pending.delete(m.id); m.error ? p[1](new Error(m.error.message)) : p[0](m.result); }
    else if (m.method) listeners.forEach(f => f(m));
  });

  const { targetId } = await cdp("Target.createTarget", { url: "about:blank" });
  const { sessionId } = await cdp("Target.attachToTarget", { targetId, flatten: true });
  const s = (m, p) => cdp(m, p, sessionId);
  const ev = async x => { const r = await s("Runtime.evaluate", { expression: x, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text); return r.result.value; };
  const failed = [];
  listeners.push(m => {
    if (m.sessionId !== sessionId) return;
    if (m.method === "Runtime.consoleAPICalled" && ["error", "warning", "warn"].includes(m.params.type)) {
      const text = m.params.args.map(a => a.value ?? a.description ?? "").join(" ");
      report.console.push(`${m.params.type === "error" ? "error" : "warning"}: ${text}`);
    }
    if (m.method === "Runtime.exceptionThrown") problem(0, `script error: ${m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text}`.split("\n")[0]);
    if (m.method === "Network.loadingFailed" && m.params.type !== "Font") failed.push(m.params.requestId);
  });
  const urls = new Map();
  listeners.push(m => { if (m.sessionId === sessionId && m.method === "Network.requestWillBeSent") urls.set(m.params.requestId, m.params.request.url); });
  await s("Runtime.enable"); await s("Network.enable"); await s("Page.enable");
  // wide enough that the kit never zooms the stack (it zooms below 834 px); one page tall
  await s("Emulation.setDeviceMetricsOverride", { width: 1200, height: 1123, deviceScaleFactor: SCALE, mobile: false });
  await s("Page.navigate", { url: pathToFileURL(path.resolve(file)).href });
  let ready = false;
  for (let k = 0; k < 600 && !ready; k++) { ready = await ev("document.documentElement.dataset.ready === '1'").catch(() => false); if (!ready) await sleep(50); }
  if (!ready) throw new Error(`The kit's engine did not finish within 30 s. Was ${path.basename(file)} made with scripts/assemble.py (the kit with one <main class="doc">)?`);
  await sleep(150);
  const r = await ev(READ);
  report.pages = r.pages;
  if (r.docs !== 1) problem(0, `the file has ${r.docs} <main class="doc"> elements; it needs exactly one.`);

  // fonts: a document without Geist measures and prints wrongly
  if (!r.geist) problem(0, `Geist did not load, so the layout and the QA are not reliable. ` +
    (r.embedded ? "The embedded fonts are broken: assemble the file again with scripts/assemble.py." : "The file links Google Fonts, which this machine cannot reach: run python3 scripts/assemble.py on it to embed the fonts."));
  if (r.geist && !r.serif) problem(0, `Geist Serif did not load, so the titles fall back to another serif. Assemble the file again with scripts/assemble.py.`);
  // pictures: a 4.0 document has none (the QA names them below); a missing one from an older document is still reported
  for (const u of new Set([...r.missing, ...failed.map(id => urls.get(id)).filter(u => u && !/^data:|fonts\.(googleapis|gstatic)\.com/.test(u))])) {
    if (/(^|\/\/)(www\.)?sanna\.no\//.test(u)) report.warnings.push(`picture not loaded: ${u} (expected in the Claude app sandbox; the person's browser will load it)`);
    else problem(0, `missing picture: ${decodeURI(u.replace(/^file:\/\//, ""))}`);
  }
  // the kit's own QA, page by page
  if (r.qa.h1 !== 1) problem(0, `the document has ${r.qa.h1} <h1>; it needs exactly one, so the PDF's outline and a screen reader get one title (cover or first page title). Page titles below it are <h2 class="h1">.`);
  for (const u of r.qa.unknownRefs) problem(0, `unknown data-ref «${u}»`);
  for (const t of r.qa.totals) report.warnings.push(`${t}: check the sum, or put data-nosum on a row that isn't part of it.`);
  for (const p of r.qa.pages) {
    if (p.overflow) problem(p.n, `content runs ${p.overflow} px outside the body (y 110–1045, x 76–718): the page shows the red alarm label. Move content (references/fitting.md).`);
    if (p.collide.length) problem(p.n, `collision between zones (${p.collide.join(", ")}).`);
    if (p.offgrid.length) problem(p.n, `blocks off the 11 px baseline: ${p.offgrid.join(", ")}`);
    if (p.orange > 1) problem(p.n, `${p.orange} orange moments; one per page at most. Keep the one that matters.`);
    for (const x of p.type.slice(0, 4)) problem(p.n, `type: ${x}. Geist 400 or 500, Geist Serif 400 for titles and quotes, sentence case, 11 px or more.`);
    for (const x of p.contrast.slice(0, 4)) problem(p.n, `contrast: ${x}. Grey and Orange are for type of 21 px and up; small text takes Body or Fine.`);
    for (const x of p.measure.slice(0, 2)) problem(p.n, `measure: ${x}; running text sits on the measure (480 px, cols 4–12), never wider.`);
    for (const x of p.heading) problem(p.n, `heading: ${x}. A heading needs at least two items with it and must fit its column.`);
    for (const x of p.nesting.slice(0, 3)) problem(p.n, `surface: ${x}. See references/components.md for the 4.0 part.`);
    for (const c of p.confirm) report.confirm.push(`page ${p.n}: «${c}»`);
  }
  report.example = r.example; report.draft = r.draft;

  fs.mkdirSync(outDir, { recursive: true });
  // the PDF: what «Last ned PDF» gives, A4, backgrounds on, no browser header or footer
  if (!NO_PDF) {
    const { data } = await s("Page.printToPDF", { printBackground: true, preferCSSPageSize: true, displayHeaderFooter: false, generateTaggedPDF: true, generateDocumentOutline: true,
      marginTop: 0, marginBottom: 0, marginLeft: 0, marginRight: 0 });
    const buf = Buffer.from(data, "base64"), out = path.join(outDir, stem + ".pdf"), info = pdfInfo(buf);
    fs.writeFileSync(out, buf);
    report.pdf = { path: out, ...info };
    if (info.sheets !== r.pages) problem(0, `the PDF has ${info.sheets} sheets for ${r.pages} pages: a page breaks across sheets (see references/print.md).`);
    if (!info.a4) problem(0, `the PDF sheets are ${info.sizes.join(", ")} pt, not A4 (595.3 × 841.9).`);
  }
  // one PNG per page, cut from the same layout as the PDF
  if (!NO_PNG) {
    for (const [i, b] of r.rects.entries()) {
      if (pickPages && !pickPages.includes(i + 1)) continue;
      const { data } = await s("Page.captureScreenshot", { format: "png", captureBeyondViewport: true, clip: { x: Math.round(b.x), y: Math.round(b.y), width: Math.round(b.w), height: Math.floor(b.h), scale: 1 } });   // whole pixels: no resampling
      const out = path.join(outDir, `${stem}-p${String(i + 1).padStart(2, "0")}.png`);
      fs.writeFileSync(out, Buffer.from(data, "base64")); report.png.push(out);
    }
  }
  await cdp("Target.closeTarget", { targetId }).catch(() => {});
} catch (e) {
  problem(0, e.message);
} finally {
  if (ws && ws.readyState === 1 && chrome && chrome.exitCode === null) {
    const gone = new Promise(r => chrome.once("exit", r));
    cdp("Browser.close").catch(() => {});
    await Promise.race([gone, sleep(2000)]);
  }
  cleanup();
}

report.ok = report.problems.length === 0;
if (JSON_OUT) console.log(JSON.stringify(report, null, 1));
else {
  say(`sanna-docs render · ${path.basename(file)} · ${path.basename(CHROME)}`);
  if (report.pdf) say(`${report.pdf.sheets === report.pages && report.pdf.a4 ? "✓" : "✗"} ${path.relative(process.cwd(), report.pdf.path) || report.pdf.path}: ${report.pdf.sheets} A4 sheet${report.pdf.sheets !== 1 ? "s" : ""} for ${report.pages} page${report.pages !== 1 ? "s" : ""}`);
  if (report.png.length) say(`✓ ${report.png.length} page PNG${report.png.length > 1 ? "s" : ""}: ${path.relative(process.cwd(), report.png[0])}${report.png.length > 1 ? " … " + path.basename(report.png.at(-1)) : ""} (${794 * SCALE} × ${1122 * SCALE}). Look at every one at full size.`);
  for (const p of report.problems) say(`✗ ${p}`);
  for (const w of report.warnings) say(`! ${w}`);
  say(report.ok ? "✓ Layout: no problems found by the kit's checks. Now look at the pages." : `✗ Layout: ${report.problems.length} problem${report.problems.length > 1 ? "s" : ""} to fix before you send.`);
  for (const c of report.confirm) say(`! to confirm, ${c}`);
  const nc = report.confirm.length;
  const hold = [report.example && "it is an example (data-example on .doc)", report.draft && "it is a draft until a lawyer has reviewed it (data-draft on .doc)"].filter(Boolean);
  say(nc ? `✗ ${nc} fact${nc > 1 ? "s" : ""} to confirm – not ready to send. Confirm each with the person, then remove its .confirm span (its red «bekreft» badge goes with it).`
         : hold.length ? `! 0 facts to confirm, but not ready to send: ${hold.join("; ")}.`
         : "✓ 0 facts to confirm – ready to send" + (report.ok ? "." : " once the problems above are fixed."));
}
process.exitCode = report.ok ? 0 : 1;
