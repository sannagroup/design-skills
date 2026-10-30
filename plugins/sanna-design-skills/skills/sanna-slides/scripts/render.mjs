#!/usr/bin/env node
/* Sanna deck → PNG per slide (and PDF), with a check of every slide. Node 22+ and a Chromium browser; no packages to install.
     node scripts/render.mjs deck.html                  → deck-01.png … deck-NN.png, 1920 × 1080, the final frame (?still),
                                                          and under each one what breaks the brand rules (see CHECK below)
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

// ── the check: run in the page on the active slide's final frame. It reads what the browser drew, so it holds for any
// slide, however it was composed. Two severities: the essence (orange, type, the frame, URLs, text on a field) is an
// error (⚠, fails --strict); layout (title line, zones, separators, scale, mosaic count, glyphs) is a hint («consider»),
// because composition is free.
const CHECK = i => `(() => {
  const slide = document.querySelectorAll(".stage .slide")[${i} - 1], S = slide.getBoundingClientRect(), k = S.width / 1920;
  const out = [], tips = [], seen = new Set(), say = (key, msg) => { if (!seen.has(key)) { seen.add(key); out.push(msg); } };
  const hint = (key, msg) => { if (!seen.has(key)) { seen.add(key); tips.push(msg); } };
  const box = r => ({ l: (r.left - S.left) / k, t: (r.top - S.top) / k, r: (r.right - S.left) / k, b: (r.bottom - S.top) / k });
  const shown = el => { for (let e = el; e && e !== slide; e = e.parentElement) { const cs = getComputedStyle(e);
    if (cs.display === "none" || cs.visibility === "hidden" || +cs.opacity < .05) return false; } return true; };
  const quiet = el => el.closest(".chrome, defs, symbol, clipPath, mask, pattern, [aria-hidden=true]");
  const name = el => { const dr = el.closest("[data-drawn]"); if (dr && el !== dr) return "the drawing «" + dr.dataset.drawn + "»";
    const t = (el.textContent || "").trim().replace(/\\s+/g, " ");
    return t ? "«" + (t.length > 34 ? t.slice(0, 33) + "…" : t) + "»" : el.tagName.toLowerCase() + (el.getAttribute("class") ? "." + el.getAttribute("class").trim().split(/\\s+/).join(".") : ""); };
  // orange: pure #FF4800 and the tinted UI oranges (#C2430F, #D24F17, #B83C0B), at any strength that reads as orange
  const rgba = c => { const m = (c || "").match(/rgba?\\(([^)]+)\\)/); if (!m) return null; const v = m[1].split(/[ ,/]+/).filter(Boolean).map(parseFloat); return { r: v[0], g: v[1], b: v[2], a: v[3] ?? 1 }; };
  const isOrange = (c, minA = .5) => { const x = rgba(c); return !!x && x.a >= minA && x.r >= 175 && x.g <= 115 && x.b <= 70 && x.r - x.g >= 100; };
  const hits = [];
  const els = [...slide.querySelectorAll("*")].filter(el => !el.closest(".chrome, defs, symbol, clipPath, mask, pattern") && shown(el));
  for (const el of els) {
    const cs = getComputedStyle(el), r = el.getBoundingClientRect();
    if (!r.width && !r.height) continue;
    const ownText = [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim());
    const svg = el instanceof SVGElement;
    let o = (ownText && isOrange(cs.color)) || isOrange(cs.backgroundColor, .1) || (cs.boxShadow.match(/rgba?\\([^)]+\\)/g) || []).some(c => isOrange(c)) ||
      ["Top", "Right", "Bottom", "Left"].some(s => parseFloat(cs["border" + s + "Width"]) > 0 && isOrange(cs["border" + s + "Color"]));
    if (svg && !o) o = (cs.fill !== "none" && isOrange(cs.fill)) || (cs.stroke !== "none" && parseFloat(cs.strokeWidth) > 0 && isOrange(cs.stroke));
    if (!svg && !o) for (const p of ["::before", "::after"]) { const ps = getComputedStyle(el, p);
      if (ps.content !== "none" && (isOrange(ps.backgroundColor, .1) || isOrange(ps.borderTopColor) && parseFloat(ps.borderTopWidth) > 0)) o = true; }
    // a lit phrase (.lit, or the <em> / .lit words of a data-words line) is one orange thing however many lines it runs to
    const lit = el.closest(".lit:not(.w)") || (el.matches(".w.lit") ? el.closest("[data-words]") : null);
    if (o) hits.push({ ...box(r), what: name(lit || el), root: lit });
  }
  for (const cv of slide.querySelectorAll("canvas")) {   // glyph fields, rasters and charts draw their orange on a canvas
    if (!shown(cv) || !cv.width) continue;
    let d; try { d = cv.getContext("2d").getImageData(0, 0, cv.width, cv.height).data; } catch { continue; }
    const r = cv.getBoundingClientRect(), sx = r.width / cv.width, sy = r.height / cv.height, step = 3;
    for (let y = 0; y < cv.height; y += step) for (let x = 0; x < cv.width; x += step) {
      const j = (y * cv.width + x) * 4;
      if (d[j + 3] > 120 && d[j] > 200 && d[j + 1] < 125 && d[j + 2] < 70 && d[j] - d[j + 1] > 110) {
        const l = (r.left - S.left) / k + x * sx, t = (r.top - S.top) / k + y * sy;
        hits.push({ l, t, r: l + step * sx, b: t + step * sy, what: "orange cells on a " + (cv.parentElement.dataset.field !== undefined ? "glyph field" : "canvas") });
      }
    }
  }
  // things closer than 40 px are one thing (a pill and its dot, a waffle's last cells, an orange word)
  const groups = [], lits = new Map();
  for (const h of hits.splice(0)) {
    if (!h.root) { hits.push(h); continue; }
    const m = lits.get(h.root);
    if (!m) { lits.set(h.root, h); hits.push(h); continue; }
    m.l = Math.min(m.l, h.l); m.t = Math.min(m.t, h.t); m.r = Math.max(m.r, h.r); m.b = Math.max(m.b, h.b);
  }
  for (const h of hits) {
    const near = groups.filter(g => g.some(x => h.l - 40 < x.r && x.l - 40 < h.r && h.t - 40 < x.b && x.t - 40 < h.b));
    const g = near.length ? near[0] : (groups.push([]), groups[groups.length - 1]);
    g.push(h); near.slice(1).forEach(o => { g.push(...o); groups.splice(groups.indexOf(o), 1); });
  }
  if (groups.length > 1) say("orange", "orange: " + groups.length + " things, at most one: " + groups.map(g => g[0].what + " at " + Math.round(g[0].l) + "," + Math.round(g[0].t)).join(" · "));

  // text: zones, type and words
  const SCALE = [54, 64, 76, 104, 200, 300];
  for (const el of els) {
    if (el instanceof SVGElement && el.tagName !== "text") continue;
    const nodes = [...el.childNodes].filter(n => n.nodeType === 3 && n.textContent.trim());
    if (!nodes.length) continue;
    const cs = getComputedStyle(el), size = parseFloat(cs.fontSize), fam = cs.fontFamily.split(",")[0].replace(/["']/g, "").trim();
    const rects = nodes.flatMap(n => { const g = document.createRange(); g.selectNodeContents(n); return [...g.getClientRects()]; }).filter(r => r.width > 1);
    if (!rects.length) continue;
    const b = rects.map(box).reduce((a, x) => ({ l: Math.min(a.l, x.l), t: Math.min(a.t, x.t), r: Math.max(a.r, x.r), b: Math.max(a.b, x.b) }));
    const who = name(el), deco = !!quiet(el) || el.matches(".hang");   // a hung guillemet sits outside the column on purpose
    const nudge = size >= 100 ? size * .06 : 2;              // big type may hang a little left, for optical alignment
    const vn = size >= 54 ? size * .2 : 2;                   // a glyph's box overhangs a tight line-height
    if (deco) {}
    else if (el.closest(".tcard") && (b.l < 96 || b.r > 1824)) {}    // a row of team cards may bleed off the edge
    else if (b.l < -1 || b.t < -1 || b.r > 1921 || b.b > 1081) say("cut" + who, "cut off: " + who + " runs off the slide");
    else if (b.l < 96 - nudge || b.r > 1826 || b.t < 96 - vn || b.b > 984 + vn) say("margin" + who, "frame: " + who + " reaches " + [b.l, b.t, b.r, b.b].map(Math.round).join(", ") + ", outside the 96 px frame (x 96–1824, y 96–984)");
    else if (b.b > 944 && slide.dataset.foot !== "off" && slide.dataset.chrome !== "off") hint("foot" + who, "zone: " + who + " ends at y " + Math.round(b.b) + ", close to the footer");
    if (+cs.fontWeight > 500) say("w" + who, "type: " + who + " is weight " + cs.fontWeight + " (400 and 500 only)");
    if (cs.fontStyle !== "normal") say("i" + who, "type: " + who + " is italic");
    if (cs.textTransform === "uppercase") say("u" + who, "type: " + who + " is set in capitals");
    if (!/^Geist( Mono)?$/.test(fam)) say("f" + who, "type: " + who + " is in " + fam + " (Geist and Geist Mono only)");
    const ui = fam !== "Geist Mono" && el.closest(".app, .tile, .person");   // the product is read across a room: UI text 20 px at least
    if (size < (ui ? 19.5 : 15.5)) say("s" + who, "type: " + who + " is " + Math.round(size * 10) / 10 + " px (" + (ui ? "20 px at least inside an app card or tile" : "16 px at least") + ")");
    if (!deco && size > 41 && !SCALE.some(s => Math.abs(s - size) < .6)) hint("scale" + who, "type: " + who + " is " + Math.round(size) + " px, off the scale (54, 64, 76, 104, 200, 300)");
    const words = nodes.map(n => n.textContent).join(" ");
    if (/https?:\\/\\/|www\\.|\\b[a-z0-9-]+\\.(no|com|io|net|org|app)\\b/i.test(words)) say("url" + who, "url: " + who + " (no URLs on slides; contact is hei@sanna.co and LinkedIn as text)");
    if (/\\b(XX+|Lorem|ipsum|TODO|TBD)\\b|\\[[^\\]]*\\]/.test(words)) say("ph" + who, "placeholder: " + who);
  }
  // the length of titles and statements
  for (const t of slide.querySelectorAll(".title, .statement")) {
    if (!shown(t)) continue;
    const r = box(t.getBoundingClientRect()), lh = parseFloat(getComputedStyle(t).lineHeight), lines = Math.round((r.b - r.t) / lh);
    if (lines > 3) hint("tl", "title: " + lines + " lines: shorter copy usually reads better");
  }
  // text that its own box clips
  for (const el of els) {
    if (el instanceof SVGElement) continue;
    const cs = getComputedStyle(el);
    if (!/hidden|clip/.test(cs.overflow) || !el.textContent.trim() || el.querySelector("canvas, img")) continue;
    if (el.scrollHeight > el.clientHeight + 2 || el.scrollWidth > el.clientWidth + 2) say("clip" + name(el), "overflow: " + name(el) + " holds more than it shows");
  }
  // glyphs are texture and transition, never the subject
  for (const g of slide.querySelectorAll("[data-gfig], [data-cells]:not([data-cells=waffle]), [data-ht=numeral], [data-glyph=art]"))
    if (shown(g)) hint("glyph", "glyph: " + (g.dataset.gfig ? "a glyph figure (" + g.dataset.gfig + ")" : g.dataset.cells !== undefined ? "a glyph chart" : g.dataset.ht ? "a glyph numeral" : "a glyph picture") + " is the subject: glyphs are texture and transition. Show a photo, a drawing, the product or the number itself");
  // separators: a hairline only where it carries information (a table's rows, a chart's axis, the UI's own lines)
  const lines = els.filter(el => { if (el.closest(".app, .tile, .chart, table, .cframe, svg, .field, .tcard")) return false;
    const cs = getComputedStyle(el), thin = s => { const w = parseFloat(cs["border" + s + "Width"]); return w > 0 && w <= 2; };
    return thin("Top") || thin("Bottom") || /inset/.test(cs.boxShadow) && /0px (-?1|2)px 0px/.test(cs.boxShadow); });
  if (lines.length) hint("sep", "separators: " + lines.length + " hairline" + (lines.length > 1 ? "s" : "") + " (" + lines.slice(0, 3).map(name).join(", ") + "): if space already groups them, take the lines out");
  // mosaic fields are surfaces in three places: a split pane, the band under a white card, a team card's frame. They are not
  // glyph wallpaper (the glyph checks above leave them alone), but text never sits on one, and a slide has one at most.
  const FIELD = ".mosaic, .pane[data-mosaic], .inset[data-tint]", CARD = ".app, .tc-card";
  const fields = [...slide.querySelectorAll(FIELD)].filter(shown), frames = [...slide.querySelectorAll(".tcard")].filter(shown);
  if (fields.length > 1) hint("mz", "mosaic: " + fields.length + " fields, one per slide at most (team-card frames aside): keep the one that carries the slide");
  for (const f of fields) { const b = box(f.getBoundingClientRect());
    if ((Math.min(b.r, 1920) - Math.max(b.l, 0)) * (Math.min(b.b, 1080) - Math.max(b.t, 0)) > .8 * 1920 * 1080) hint("mzall", "mosaic: a field covers the slide: it is a pane, a band under a white card or a frame, never the whole canvas"); }
  const zones = [...fields, ...frames].map(f => box(f.getBoundingClientRect()));
  if (zones.length) {
    const tw = document.createTreeWalker(slide, NodeFilter.SHOW_TEXT);
    for (let n; (n = tw.nextNode());) {
      const el = n.parentElement;
      if (!n.textContent.trim() || !el || el.closest(CARD + ", defs, symbol, [aria-hidden=true]") || !shown(el)) continue;
      const g = document.createRange(); g.selectNodeContents(n);
      if ([...g.getClientRects()].map(box).some(b => zones.some(z => b.l < z.r - 2 && b.r > z.l + 2 && b.t < z.b - 2 && b.b > z.t + 2)))
        { const blk = el.closest("[data-words]") || el; say("mzt" + name(blk), "mosaic: " + name(blk) + " sits on a mosaic field: text goes on Paper, on Night or inside a white card"); }
    }
  }
  const ART = /opco.flate.(inset|panel|frame)-/;
  for (const el of slide.querySelectorAll("img, div, figure, section, span")) {
    const src = el.tagName === "IMG" ? el.currentSrc || el.src : getComputedStyle(el).backgroundImage;
    if (ART.test(src || "") && shown(el) && !el.closest(".inset, .mosaic, .pane[data-mosaic], .tcard"))
      hint("mzw", "glyph: mosaic art on " + name(el) + " is wallpaper: a field goes in a split pane (data-mosaic), under a white card (.mosaic, a tinted .inset) or round a team card");
  }
  // lit words light the end of a statement or a title's ink line: never a quote, never the grey line
  for (const l of slide.querySelectorAll(".lit:not(.w), [data-words] em"))
    if (l.closest(".quote, blockquote, q, .grey")) say("litq", "lit: " + name(l) + " is lit inside a quote or the grey line: a quote stays as said, the grey line stays grey");
  // shadows: a card is a fill and a hairline; only a white card on a mosaic carries the soft shadow (the kit's --lift)
  const LIFTED = ":is(.mosaic, .pane[data-mosaic], .inset[data-tint]) .app, .tc-card";
  const drop = v => (v || "none").split(/,(?![^(]*\\))/).some(l => !/inset|^\\s*none\\s*$/.test(l) &&
    (l.replace(/[a-z]+\\([^)]*\\)|#\\w+/g, "").match(/-?[\\d.]+px/g) || []).slice(0, 3).some(v => parseFloat(v) !== 0));
  for (const el of els) {
    if (el instanceof SVGElement) continue;
    const cs = getComputedStyle(el), own = drop(cs.boxShadow) || /drop-shadow/.test(cs.filter) || cs.textShadow !== "none";
    const pseudo = ["::before", "::after"].some(p => drop(getComputedStyle(el, p).boxShadow));
    if (own || pseudo && !el.matches(LIFTED)) say("shadow" + name(el), "shadow: " + name(el) + " casts a shadow: a card is a fill and a hairline. Only a white card on a mosaic field is lifted, and the kit does that");
  }
  if (slide.querySelector("[data-drawing]")) say("draw", "drawing: a data-drawing placeholder is still there: build the slide with scripts/assemble.py");
  if (slide.dataset.logo !== "off" && slide.dataset.chrome !== "off" && slide.querySelector('[data-icon="wordmark"]')) say("logo", "logo: two logos (set data-logo=\\"off\\" on the section when the slide shows the logo)");
  return { out, tips, orange: groups.length, lit: lits.size, example: slide.hasAttribute("data-example") };
})()`;

let failed = 0, tipped = 0, litSlides = [];
try {
  const flags = ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${dir}`, "--hide-scrollbars", "--no-first-run",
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
  await sleep(400);                                          // glyph renderers draw their final frame once their image is decoded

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
      if (r.lit) litSlides.push(...Array(r.lit).fill(i));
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
  // lit words are rare: two per deck at most, on the slide that matters most (a hint, never an error)
  if (CHECKS && litSlides.length > 2) { tipped++; console.log(`· consider: ${litSlides.length} lit phrases (slides ${[...new Set(litSlides)].join(", ")}): keep at most two in the deck, on the slide that matters most; most slides need no orange at all`); }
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
