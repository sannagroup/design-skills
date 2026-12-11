#!/usr/bin/env node
/* Sanna deck → PNG per slide (and PDF), with a check of every slide. Node 22+ and a Chromium browser; no packages to install.
     node scripts/render.mjs deck.html                  → deck-01.png … deck-NN.png, 1920 × 1080, the final frame (?still),
                                                          and under each one what breaks the brand rules (scripts/slide-check.js)
     node scripts/render.mjs deck.html --slides 1,3-5   → only those slides
     node scripts/render.mjs deck.html --pdf            → also deck.pdf, one page per slide (the PNGs are written too)
     node scripts/render.mjs deck.html --scale 2        → PNGs at 3840 × 2160
     node scripts/render.mjs deck.html --out shots      → write into that folder
     node scripts/render.mjs deck.html --no-check       → pictures only
     node scripts/render.mjs deck.html --strict         → exit with an error when a brand check fails (hints never fail)
   The browser: $CHROME, else the Claude app sandbox's Chromium (/opt/pw-browsers), Playwright's cache, then Google Chrome,
   Chromium, Edge or Brave. Missing pictures (sanna.no is often blocked in a sandbox) and console errors are warnings;
   the slides are still rendered. Talks to the browser over the DevTools protocol and always closes it. */
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";

const args = process.argv.slice(2), isPage = a => /\.html?$/i.test(a), file = args.find(isPage);
const fail = (msg, code = 1) => { console.error("✗ " + msg); process.exit(code); };
if (!file) { console.log("usage: node scripts/render.mjs deck.html [--slides 1,3-5] [--pdf] [--scale 2] [--out folder] [--no-check] [--strict]"); process.exit(1); }
if (!fs.existsSync(file)) fail(`There is no file called ${file}.`);
const opt = k => { const i = args.indexOf("--" + k); return i < 0 ? null : (args[i + 1] && !args[i + 1].startsWith("--") && !isPage(args[i + 1]) ? args[i + 1] : true); };
const SCALE = +(opt("scale") || 1) || 1, PDF = !!opt("pdf"), CHECKS = !opt("no-check"), STRICT = !!opt("strict"), OUT = typeof opt("out") === "string" ? opt("out") : path.dirname(file);
const stem = path.join(OUT, path.basename(file).replace(/\.html?$/i, ""));
if (typeof WebSocket === "undefined") fail("This needs Node 22 or newer (node --version).");

// ── the browser
const HOME = os.homedir(), ENV = process.env, exists = p => { try { return fs.statSync(p).isFile(); } catch { return false; } };
const BIN = ["chrome", "chromium", "headless_shell", "chrome-headless-shell", "Google Chrome for Testing", "Chromium"];
const findIn = (dir, depth = 6) => {                       // a folder that holds a Chromium binary somewhere inside
  let found = null;
  const walk = (d, k) => {
    if (found || k < 0) return;
    let entries = []; try { entries = fs.readdirSync(d, { withFileTypes: true }); } catch { return; }
    for (const e of entries) { const p = path.join(d, e.name); if (BIN.includes(e.name) && exists(p)) { found = p; return; } }
    const dirs = entries.filter(e => e.isDirectory() || e.isSymbolicLink()).map(e => e.name)
      .sort((x, y) => (/^(MacOS|chrome-|chromium)/.test(y) ? 1 : 0) - (/^(MacOS|chrome-|chromium)/.test(x) ? 1 : 0));   // the likely folders first
    for (const n of dirs) if (!/^(Frameworks|Resources|locales|_CodeSignature)$/.test(n)) walk(path.join(d, n), k - 1);
  };
  walk(dir, depth); return found;
};
const mac = n => [`/Applications/${n}`, `${HOME}/Applications/${n}`];
function browser() {
  if (ENV.CHROME) return exists(ENV.CHROME) ? ENV.CHROME : fail(`CHROME is set to ${ENV.CHROME}, but there is no program there. Fix the path, or unset CHROME to let the script look for a browser.`, 2);
  if (exists("/opt/pw-browsers/chromium")) return "/opt/pw-browsers/chromium";             // the Claude app sandbox
  for (const d of ["/opt/pw-browsers/chromium", "/opt/pw-browsers", ENV.PLAYWRIGHT_BROWSERS_PATH,
                   `${HOME}/Library/Caches/ms-playwright`, `${HOME}/.cache/ms-playwright`].filter(Boolean)) {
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
if (!CHROME) fail(`No Chromium browser found (set CHROME=/path/to/chrome to choose one). Ask the person to open ${path.basename(file)} in Chrome or Edge and send a screenshot of the slides you need to check.`, 2);

// ── which slides
const html = fs.readFileSync(file, "utf8");
const N = (html.match(/<section[^>]*\sclass="slide[\s"]/g) || []).length;
if (!N) fail(`${file} holds no slides (<section class="slide …">). Is it a Sanna deck made with scripts/assemble.py?`);
let which = [...Array(N).keys()].map(i => i + 1);
if (typeof opt("slides") === "string") {
  which = [];
  for (const part of opt("slides").split(",")) { const [a, b] = part.split("-").map(Number); for (let i = a; i <= (b || a); i++) if (i >= 1 && i <= N) which.push(i); }
  if (!which.length) fail(`--slides picked no slide: the deck has ${N}.`);
}
fs.mkdirSync(OUT, { recursive: true });

// ── clean up on every way out
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "sanna-render-"));
let chrome = null, ws = null, cleaned = false;
const cleanup = () => {
  if (cleaned) return; cleaned = true;
  try { ws && ws.close(); } catch {}
  try { chrome && chrome.exitCode === null && chrome.kill("SIGKILL"); } catch {}
  try { fs.rmSync(dir, { recursive: true, force: true }); } catch {}
};
for (const [sig, code] of [["SIGINT", 130], ["SIGTERM", 143], ["SIGHUP", 129]]) process.on(sig, () => { console.error(`\n✗ Stopped (${sig}).`); cleanup(); process.exit(code); });
process.on("exit", cleanup);

let seq = 0; const pending = new Map(), listeners = [];
const cdp = (method, params = {}, sessionId) => new Promise((res, rej) => { const id = ++seq; pending.set(id, [res, rej]); ws.send(JSON.stringify({ id, method, params, sessionId })); });
const sleep = ms => new Promise(r => setTimeout(r, ms));

// every picture the deck uses: <img>, the glyph renderers' sources, CSS backgrounds and masks
const MISSING = `(async () => {
  const bad = new Set(), urls = new Set();
  document.querySelectorAll(".stage img").forEach(im => { const u = im.currentSrc || im.src; if (u) urls.add(u); });
  document.querySelectorAll(".stage *:not(svg *)").forEach(el => {
    if (el.dataset && el.dataset.src) urls.add(new URL(el.dataset.src, location.href).href);
    const cs = getComputedStyle(el);
    [cs.maskImage, cs.webkitMaskImage, cs.backgroundImage].forEach(v => v && v.replace(/url\\("?([^")]+)"?\\)/g, (_, u) => { if (!u.startsWith("data:")) urls.add(u); }));
  });
  await Promise.all([...urls].map(u => new Promise(r => { const im = new Image(); const t = setTimeout(() => { bad.add(u); r(); }, 15000);
    im.onload = () => { clearTimeout(t); r(); }; im.onerror = () => { clearTimeout(t); bad.add(u); r(); }; im.src = u; })));
  return [...bad].map(u => decodeURI(u.replace(/^file:\\/\\//, "")));
})()`;

// ── the check: scripts/slide-check.js runs in the page on the active slide's final frame.
const CHECK_SRC = fs.readFileSync(new URL("./slide-check.js", import.meta.url), "utf8");
const CHECK = i => `${CHECK_SRC}\nsannaCheck(${i})`;

let failed = 0, tipped = 0;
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
  ws.addEventListener("message", e => {
    const m = JSON.parse(e.data), p = pending.get(m.id);
    if (p) { pending.delete(m.id); m.error ? p[1](new Error(m.error.message)) : p[0](m.result); }
    else if (m.method) listeners.forEach(f => f(m));
  });

  const { targetId } = await cdp("Target.createTarget", { url: "about:blank" });
  const { sessionId } = await cdp("Target.attachToTarget", { targetId, flatten: true });
  const s = (m, p) => cdp(m, p, sessionId);
  const errors = new Set();
  listeners.push(m => {
    if (m.sessionId !== sessionId) return;
    if (m.method === "Runtime.exceptionThrown") errors.add((m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text || "").split("\n")[0]);
    if (m.method === "Runtime.consoleAPICalled" && m.params.type === "error") errors.add(m.params.args.map(a => a.value ?? a.description ?? "").join(" ").slice(0, 200));
  });
  await s("Runtime.enable"); await s("Page.enable");
  await s("Emulation.setDeviceMetricsOverride", { width: 1920, height: 1080, deviceScaleFactor: SCALE, mobile: false });
  const ev = async x => { const r = await s("Runtime.evaluate", { expression: x, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text); return r.result.value; };
  const shot = async () => (await s("Page.captureScreenshot", { format: "png" })).data;

  await s("Page.navigate", { url: `${pathToFileURL(path.resolve(file)).href}?still#1` });
  for (let k = 0; k < 600 && !(await ev("document.readyState === 'complete'").catch(() => false)); k++) await sleep(50);
  await ev("document.fonts.ready.then(() => true)");
  const missing = await ev(MISSING);
  let warnings = missing.length ? 1 : 0;
  if (missing.length) {
    const remote = missing.filter(u => /^https?:/.test(u));
    console.log(`⚠ ${missing.length} picture${missing.length > 1 ? "s" : ""} did not load${remote.length ? " (expected in the Claude app sandbox, where sanna.no is often blocked: the person's browser will load them; anywhere else, check the connection)" : ""}:`);
    missing.forEach(u => console.log("    " + u));
    if (remote.length < missing.length) console.log("  A local picture is missing: fix its path, or use its full https://www.sanna.no/… address.");
  }
  await sleep(400);                                          // the art draws its final frame once its image is decoded

  const pad = String(N).length < 2 ? 2 : String(N).length;
  for (const i of which) {
    await ev(`(location.hash = "#${i}", new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => r(true)))))`);
    await sleep(120);
    let a = await shot(), b;
    for (let k = 0; k < 10; k++) { await sleep(250); b = await shot(); if (b === a) break; a = b; }   // wait until the slide is still
    const name = `${stem}-${String(i).padStart(pad, "0")}.png`;
    fs.writeFileSync(name, Buffer.from(a, "base64"));
    if (CHECKS) {
      const r = await ev(CHECK(i));
      console.log("✓", name, `· orange ${r.orange}`);
      r.out.forEach(m => console.log("    ⚠ " + m));
      r.tips.forEach(m => console.log("    · consider: " + m));
      tipped += r.tips.length;
      if (r.example) console.log("    «Eksempel»: confirm these facts or cut them before the deck is shown outside Sanna");
      failed += r.out.length;
    } else console.log("✓", name);
  }
  if (PDF) {
    // as a stream: a deck with photos makes a PDF of many megabytes, too big for one DevTools message
    const { stream } = await s("Page.printToPDF", { printBackground: true, preferCSSPageSize: true, marginTop: 0, marginBottom: 0, marginLeft: 0, marginRight: 0, transferMode: "ReturnAsStream" });
    const parts = [];
    for (;;) { const r = await s("IO.read", { handle: stream, size: 1 << 20 }); parts.push(Buffer.from(r.data, r.base64Encoded ? "base64" : "latin1")); if (r.eof) break; }
    await s("IO.close", { handle: stream });
    const pdf = Buffer.concat(parts), pages = (pdf.toString("latin1").match(/\/Type\s*\/Page[^s]/g) || []).length;
    fs.writeFileSync(stem + ".pdf", pdf);
    if (pages !== N) warnings++;
    console.log(pages === N ? "✓" : "⚠", `${stem}.pdf: ${pages} page${pages === 1 ? "" : "s"} for ${N} slide${N === 1 ? "" : "s"}${pages === N ? "" : " (should be equal: look at the last page)"}`);
  }
  if (errors.size) { warnings++; console.log(`⚠ console errors:`); [...errors].forEach(e => console.log("    " + e)); }
  console.log(`${warnings} warning${warnings === 1 ? "" : "s"}${warnings ? " (see above)" : ""}: ${which.length} PNG${which.length === 1 ? "" : "s"}${PDF ? " and the PDF" : ""} written.` +
    (CHECKS ? ` ${failed ? `${failed} brand check${failed === 1 ? "" : "s"} failed (⚠ under the slides): fix them.` : "Every slide passes the brand checks; now look at the PNGs."}` +
      (tipped ? ` ${tipped} hint${tipped === 1 ? "" : "s"} (· consider): take them or leave them.` : "") : ""));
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
