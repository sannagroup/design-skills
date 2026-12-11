/* The check, run in the page on a slide's final frame by scripts/render.mjs. Errors (⚠) are the brand and things that are
   plainly broken; hints («consider») are spacing, because composition is free. sannaCheck(i) → { out, tips, orange, example }. */
window.sannaCheck = function (i) {
  const slide = document.querySelectorAll(".stage .slide")[i - 1], S = slide.getBoundingClientRect(), k = S.width / 1920;
  const out = [], tips = [], seen = new Set();
  const say = (key, msg) => { if (!seen.has(key)) { seen.add(key); out.push(msg); } };
  const hint = (key, msg) => { if (!seen.has(key)) { seen.add(key); tips.push(msg); } };
  const box = r => ({ l: (r.left - S.left) / k, t: (r.top - S.top) / k, r: (r.right - S.left) / k, b: (r.bottom - S.top) / k });
  const overlap = (a, b, m = 2) => a.l < b.r - m && a.r > b.l + m && a.t < b.b - m && a.b > b.t + m;
  const name = el => { const t = (el.textContent || "").trim().replace(/\s+/g, " "); return t ? "«" + (t.length > 34 ? t.slice(0, 33) + "…" : t) + "»" : "." + (el.getAttribute("class") || el.tagName.toLowerCase()).split(/\s+/)[0]; };
  const els = [...slide.querySelectorAll("*")].filter(el => !el.closest("defs, style, script"));

  // every line of text on the slide, with its block
  const lines = [];
  for (const el of els) for (const n of el.childNodes) {
    if (n.nodeType !== 3 || !n.textContent.trim()) continue;
    const g = document.createRange(); g.selectNodeContents(n);
    for (const r of g.getClientRects()) if (r.width > 1) lines.push({ el, b: box(r) });
  }

  // type
  for (const { el, b } of lines) {
    const cs = getComputedStyle(el), size = parseFloat(cs.fontSize), fam = cs.fontFamily.split(",")[0].replace(/["']/g, "").trim(), who = name(el);
    const free = el.closest(".receipt, .tcard, .hang");
    if (b.l < -1 || b.t < -1 || b.r > 1921 || b.b > 1081) say("cut" + who, "cut off: " + who + " runs off the slide");
    else if (!free && (b.l < 92 || b.r > 1828 || b.t < 96 - size * .2 || b.b > 984 + size * .2)) say("frame" + who, "frame: " + who + " is outside the 96 px frame");
    if (+cs.fontWeight > 500) say("w" + who, "type: " + who + " is weight " + cs.fontWeight + " (400 and 500 only)");
    if (cs.fontStyle !== "normal") say("i" + who, "type: " + who + " is italic");
    if (cs.textTransform === "uppercase") say("u" + who, "type: " + who + " is set in capitals");
    const oldSerif = fam === "Geist Serif" && [...document.fonts].some(f => /Geist Serif/.test(f.family));   // a deck from before 7.2 carries its own
    if (!/^Geist( Mono)?$/.test(fam) && !oldSerif) say("f" + who, "type: " + who + " is in " + fam);
    if (fam === "Geist Mono" && !el.closest(".receipt")) say("m" + who, "type: " + who + " is in Geist Mono, which belongs to the receipt");
    if (size < (el.closest(".app, .tile, .receipt") ? 19.5 : 17.5)) say("s" + who, "type: " + who + " is " + Math.round(size) + " px (20 in a card, 18 elsewhere)");
    const words = el.textContent;
    if (/https?:\/\/|www\.|\b[a-z0-9-]+\.(no|com|io|net|org|app)\b/i.test(words)) say("url" + who, "url: " + who + " (no URLs; contact is plain text)");
    if (/\b(XX+|Lorem|ipsum|TODO|TBD)\b/.test(words)) say("ph" + who, "placeholder: " + who);
  }

  // text on text: two blocks that collide
  for (let a = 0; a < lines.length; a++) for (let c = a + 1; c < lines.length; c++) {
    const A = lines[a], C = lines[c];
    if (A.el === C.el || A.el.contains(C.el) || C.el.contains(A.el) || A.el.closest("[data-icon]")) continue;
    const pa = A.el.closest("h1, h2, h3, p, blockquote"), pc = C.el.closest("h1, h2, h3, p, blockquote");
    if (pa && pa === pc) continue;
    // a line's box is taller than its letters, so compare the middle of each line
    const mid = x => { const h = (x.b - x.t) * .25; return { l: x.l, r: x.r, t: x.t + h, b: x.b - h }; };
    if (overlap(mid(A.b), mid(C.b), 1)) say("hit" + name(A.el), "collision: " + name(A.el) + " overlaps " + name(C.el));
  }

  // pictures: words go beside a picture, never on it; only the product's UI card stands on art
  const pictures = [...slide.querySelectorAll(".art, .pic")].filter(p => !p.closest(".tcard, .receipt"));
  const OWN = ".tile, .tcard, .receipt, .app";
  for (const p of pictures) {
    const z = box(p.getBoundingClientRect()), drawn = p.dataset.kind === "drawing", need = drawn ? 64 : 48, own = p.closest(OWN);
    const vis = { l: Math.max(z.l, 0), t: Math.max(z.t, 0), r: Math.min(z.r, 1920), b: Math.min(z.b, 1080) };
    for (const { el, b } of lines) {
      if (el.closest(".app, .tc-card, .receipt") || p.contains(el) || (own && own.contains(el))) continue;
      if (el.closest(".foot-l, .foot-r") && !overlap(b, vis)) continue;
      const who = name(el.closest("h1, h2, h3, p, blockquote") || el);
      if (overlap(b, vis)) { say("pic" + who, "picture: " + who + " sits on a picture: give the picture its own space"); continue; }
      const gap = Math.max(vis.l - b.r, b.l - vis.r, vis.t - b.b, b.t - vis.b, 0);
      if (gap < need && !el.closest(".tile")) hint("air" + who, "air: " + who + " is " + Math.round(gap) + " px from " + (drawn ? "the drawing" : "the picture") + ": leave at least " + need);
    }
    const cv = p.querySelector(":scope > canvas");
    if (p.matches(".art")) {
      if (!cv || !cv.style.width) say("art" + p.dataset.art, "art: «" + p.dataset.art + "» did not draw: give it a width and a height, and check its name");
      else if (drawn) { const c = box(cv.getBoundingClientRect()); if (c.l < z.l - 1 || c.t < z.t - 1 || c.r > z.r + 1 || c.b > z.b + 1) say("crop" + p.dataset.art, "cropped: the drawing «" + p.dataset.art + "» doesn't fit its box"); }
      if (drawn && (z.l < -1 || z.t < -1 || z.r > 1921 || z.b > 1081)) say("off" + p.dataset.art, "cropped: the drawing «" + p.dataset.art + "» runs off the slide: drawings stay whole");
    }
  }

  // the logo: not on a picture, and room under it
  const logo = slide.querySelector(":scope > .logo");
  if (logo) { const lb = box(logo.getBoundingClientRect());
    for (const p of pictures) if (overlap(lb, box(p.getBoundingClientRect()), 0)) say("logoart", "logo: it sits on a picture: start the picture further in, or set data-logo=\"off\"");
    for (const { el, b } of lines) if (!el.closest(".logo, .foot-l, .foot-r") && b.l < lb.r && b.r > lb.l && b.t >= lb.b && b.t - lb.b < 56) hint("logotop", "air: " + name(el) + " starts " + Math.round(b.t - lb.b) + " px under the logo: leave about 72, or set data-logo=\"off\""); }

  // a card that doesn't fit what holds it
  for (const a of slide.querySelectorAll(".inset > .app")) { const c = box(a.getBoundingClientRect()), o = box(a.parentElement.getBoundingClientRect());
    if (c.t < o.t - 1 || c.b > o.b + 1 || c.l < o.l - 1 || c.r > o.r + 1) say("fit" + name(a), "overflow: the card " + name(a) + " doesn't fit its inset"); }
  for (const t of slide.querySelectorAll(".tile")) if (t.scrollHeight > t.clientHeight + 2) say("tile" + name(t), "overflow: " + name(t) + " holds more than its tile shows");

  // orange: at most one moment; the art's own flowers don't count. Lit phrases in one sentence are one moment.
  const rgba = c => { const m = (c || "").match(/rgba?\(([^)]+)\)/); if (!m) return null; const v = m[1].split(/[ ,/]+/).filter(Boolean).map(parseFloat); return { r: v[0], g: v[1], b: v[2], a: v[3] === undefined ? 1 : v[3] }; };
  const isOrange = (c, minA = .5) => { const x = rgba(c); return !!x && x.a >= minA && x.r >= 175 && x.g <= 125 && x.b <= 70 && x.r - x.g >= 100; };
  const hits = new Set();
  for (const el of els) {
    if (el.closest(".art")) continue;
    const cs = getComputedStyle(el), own = [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim());
    let o = (own && isOrange(cs.color)) || isOrange(cs.backgroundColor, .1) || el.matches(".ui-box.flag, .ui-icon.o, .mark, .chart > i.now");
    if (!o && !(el instanceof SVGElement)) { const ps = getComputedStyle(el, "::before"); if (ps.content !== "none" && isOrange(ps.backgroundColor, .1)) o = true; }
    if (o) hits.add(el.closest(".lit, .w.lit") ? el.closest("h1, h2, h3, p") || el : el.closest(".pill, .ui-box") || el);
  }
  for (const p of slide.querySelectorAll('.art[data-kind="drawing"]')) { const cv = p.querySelector("canvas"); if (!cv || !cv.width) continue;
    const d = cv.getContext("2d").getImageData(0, 0, cv.width, cv.height).data; for (let j = 0; j < d.length; j += 4) if (d[j + 3] > 120 && d[j] > 200 && d[j + 1] < 125 && d[j + 2] < 70) { hits.add(p); break; } }
  if (hits.size > 1) say("orange", "orange: " + hits.size + " things, at most one: " + [...hits].map(name).join(" · "));

  // a slide is not a page; colour is flat; only the kit casts shadows
  if (slide.querySelector("button, a[href]")) say("click", "clickable: a button or link on a slide. Say the next step in words");
  for (const el of els) {
    if (el instanceof SVGElement) continue;
    const cs = getComputedStyle(el);
    if (/gradient/.test(cs.backgroundImage) && !el.closest(".app, .pill, .chip, .bubble, .tc-card, .ui-box, .ui-fig, .ui-icon, .chart")) say("grad" + name(el), "gradient: " + name(el) + ": colour is flat");
    if (cs.textShadow !== "none" || /drop-shadow/.test(cs.filter)) say("shadow" + name(el), "shadow: " + name(el));
  }
  // the grid: every block starts or ends on a grid line, or lines up with another block. Vertical lines: the frame (96, 984),
  // the title line under the logo (192), the floor above the footer (912), the slide's edges; horizontal: the 12 columns and the middle.
  {
    const blocks = [...slide.children].filter(el => !el.matches("style, script, .logo, .foot-l, .foot-r") && el.getClientRects().length).map(el => ({ el, b: box(el.getBoundingClientRect()) }));
    const near = (v, list) => list.some(x => Math.abs(v - x) <= 4);
    const colL = [0, 960, ...Array.from({ length: 12 }, (_, n) => 96 + n * 146)], colR = [960, 1824, 1920, ...Array.from({ length: 12 }, (_, n) => 96 + n * 146 + 122)];
    for (const { el, b } of blocks) {
      const others = blocks.filter(o => o.el !== el).flatMap(o => [o.b.t, o.b.b, o.b.t - 8, o.b.b + 8]), rows = [0, 96, 192, 912, 984, 1080, ...others];
      const centred = Math.abs((b.t + b.b) / 2 - 540) <= 8;
      if (!near(b.t, rows) && !near(b.b, rows) && !centred) hint("gridy" + name(el), "grid: " + name(el) + " sits at y " + Math.round(b.t) + "–" + Math.round(b.b) + ": put its top on 96 or 192, its bottom on 912 or 984, or line it up with another block");
      if (!near(b.l, colL) && !near(b.r, colR)) hint("gridx" + name(el), "grid: " + name(el) + " starts at x " + Math.round(b.l) + ", off the columns: start it on a column line (96 + n × 146) or at 960");
    }
  }
  return { out, tips, orange: hits.size, example: slide.hasAttribute("data-example") };
};
