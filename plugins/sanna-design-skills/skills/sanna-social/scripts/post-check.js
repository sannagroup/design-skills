/* The check, run in the page on a post's final frame by scripts/render.mjs. Errors (✗) are the brand and things that are plainly
   broken; hints («consider») are composition, which is free. sannaCheck() → { out, tips, orange, words }. */
window.sannaCheck = function () {
  const post = document.querySelector(".post"), S = post.getBoundingClientRect(), fmt = post.dataset.format || "portrait";
  const out = [], tips = [], seen = new Set();
  const say = (key, msg) => { if (!seen.has(key)) { seen.add(key); out.push(msg); } };
  const hint = (key, msg) => { if (!seen.has(key)) { seen.add(key); tips.push(msg); } };
  const box = r => ({ l: r.left - S.left, t: r.top - S.top, r: r.right - S.left, b: r.bottom - S.top });
  const overlap = (a, b, m = 2) => a.l < b.r - m && a.r > b.l + m && a.t < b.b - m && a.b > b.t + m;
  const name = el => { const t = (el.textContent || "").trim().replace(/\s+/g, " "); return t ? "«" + (t.length > 34 ? t.slice(0, 33) + "…" : t) + "»" : "." + (el.getAttribute("class") || el.tagName.toLowerCase()).split(/\s+/)[0]; };
  const els = [...post.querySelectorAll("*")].filter(el => !el.closest("defs, style, script"));

  // the frame text stays in, and the smallest type a phone can read: 28 px is 10 pt on the phone
  const W = S.width, H = S.height;
  const Z = { portrait: [64, 64, 64, 64], square: [64, 64, 64, 64], landscape: [44, 44, 44, 44], story: [64, 250, 64, 340] }[fmt];
  const FLOOR = fmt === "landscape" ? 26 : 28;

  const lines = [];
  for (const el of els) for (const n of el.childNodes) {
    if (n.nodeType !== 3 || !n.textContent.trim()) continue;
    const g = document.createRange(); g.selectNodeContents(n);
    for (const r of g.getClientRects()) if (r.width > 1) lines.push({ el, b: box(r) });
  }

  for (const { el, b } of lines) {
    const cs = getComputedStyle(el), size = parseFloat(cs.fontSize), fam = cs.fontFamily.split(",")[0].replace(/["']/g, "").trim(), who = name(el);
    const free = el.closest(".hang, .app, .tc-card");
    if (b.l < -1 || b.t < -1 || b.r > W + 1 || b.b > H + 1) { if (!el.closest(".receipt, .app")) say("cut" + who, "cut off: " + who + " runs off the post"); }
    else if (!free && !el.closest(".app") && (b.l < Z[0] - 12 || b.r > W - Z[2] + 3 || b.t < Z[1] - size * .4 || b.b > H - Z[3] + size * .45)) say("frame" + who, "frame: " + who + " is outside the post's safe area (" + Z.join(", ") + ")");
    if (+cs.fontWeight > 500) say("w" + who, "type: " + who + " is weight " + cs.fontWeight + " (400 and 500 only)");
    if (cs.fontStyle !== "normal") say("i" + who, "type: " + who + " is italic");
    if (cs.textTransform === "uppercase") say("u" + who, "type: " + who + " is set in capitals");
    if (!/^Geist( Mono| Serif)?$/.test(fam)) say("f" + who, "type: " + who + " is in " + fam);
    if (fam === "Geist Mono" && !el.closest(".receipt")) say("m" + who, "type: " + who + " is in Geist Mono, which belongs to the receipt");
    if (size < FLOOR - .5 && !el.closest(".logo")) say("s" + who, "type: " + who + " is " + Math.round(size) + " px; under " + FLOOR + " nobody reads it on a phone. Cut words, never shrink");
    const rgb = cs.color.match(/\d+/g) || [], grey = +rgb[0] === 156 && +rgb[1] === 143;
    if (grey && size < 44 && !el.closest(".app, .tc-name, .logo")) say("g" + who, "colour: " + who + " is small type in Grey: Grey is for large type; use var(--fine) or var(--body)");
    const words = el.textContent;
    if (/https?:\/\/|www\.|\b[a-z0-9-]+\.(no|com|io|net|org|app)\b/i.test(words)) say("url" + who, "url: " + who + " (no URLs; the link goes in the caption)");
    if (/\b(XX+|Lorem|ipsum|TODO|TBD)\b/.test(words)) say("ph" + who, "placeholder: " + who);
  }

  // text on text
  for (let a = 0; a < lines.length; a++) for (let c = a + 1; c < lines.length; c++) {
    const A = lines[a], C = lines[c];
    if (A.el === C.el || A.el.contains(C.el) || C.el.contains(A.el) || A.el.closest("[data-icon]")) continue;
    const pa = A.el.closest("h1, h2, h3, p, blockquote"), pc = C.el.closest("h1, h2, h3, p, blockquote");
    if (pa && pa === pc) continue;
    const mid = x => { const h = (x.b - x.t) * .25; return { l: x.l, r: x.r, t: x.t + h, b: x.b - h }; };
    if (overlap(mid(A.b), mid(C.b), 1)) say("hit" + name(A.el), "collision: " + name(A.el) + " overlaps " + name(C.el));
  }

  // pictures: words go beside a picture, never on it; only the product's card stands on art
  const pictures = [...post.querySelectorAll(".art, .pic")].filter(p => !p.closest(".tcard, .receipt"));
  const OWN = ".tile, .tcard, .receipt, .app";
  for (const p of pictures) {
    const drawn = p.dataset.kind === "drawing", ink = drawn && p.querySelector(":scope > canvas"), z = box((ink || p).getBoundingClientRect()), need = drawn ? 56 : 32, own = p.closest(OWN);
    const vis = { l: Math.max(z.l, 0), t: Math.max(z.t, 0), r: Math.min(z.r, W), b: Math.min(z.b, H) };
    for (const { el, b } of lines) {
      if (el.closest(".app, .tc-card, .quote-card, .duo, .cells, .receipt, .logo, .mark, .big-logo") || p.contains(el) || (own && own.contains(el))) continue;
      const who = name(el.closest("h1, h2, h3, p, blockquote") || el);
      if (overlap(b, vis)) { say("pic" + who, "picture: " + who + " sits on a picture: give the picture and the words each their own space"); continue; }
      const gap = Math.max(vis.l - b.r, b.l - vis.r, vis.t - b.b, b.t - vis.b, 0);
      if (gap < need - 1 && !el.closest(".tile")) hint("air" + who, who + " is " + Math.round(gap) + " px from " + (drawn ? "the drawing" : "the picture") + ": leave about " + need);
    }
    const cv = p.querySelector(":scope > canvas");
    if (p.matches(".art")) {
      if (!cv || !cv.width) say("art" + p.dataset.art, "art: «" + (p.dataset.art || p.dataset.src) + "» did not draw: give it a width and a height, and check its name");
      else if (drawn) { const c = box(cv.getBoundingClientRect()); if (c.l < z.l - 1 || c.t < z.t - 1 || c.r > z.r + 1 || c.b > z.b + 1) say("crop" + p.dataset.art, "cropped: the drawing «" + p.dataset.art + "» doesn't fit its box"); }
      if (drawn && (z.l < -1 || z.t < -1 || z.r > W + 1 || z.b > H + 1)) say("off" + p.dataset.art, "cropped: the drawing «" + p.dataset.art + "» runs off the post: drawings stay whole");
    }
  }

  // the logo: not on a picture, once only
  const logo = post.querySelector(":scope > .logo");
  if (logo) { const lb = box(logo.getBoundingClientRect());
    for (const { el, b } of lines) if (!el.closest(".logo") && overlap(lb, b, 0)) say("logotext", "logo: it touches " + name(el));
    for (const { el, b } of lines) if (!el.closest(".logo") && b.l < lb.r && b.r > lb.l && b.t >= lb.b && b.t - lb.b < 44) hint("logotop", name(el) + " starts " + Math.round(b.t - lb.b) + " px under the logo: the logo signs the frame and the words are their own group, so leave 64 or more"); }

  // cards and blocks that don't fit what holds them
  for (const a of post.querySelectorAll(".inset > .app")) { const c = box(a.getBoundingClientRect()), o = box(a.parentElement.getBoundingClientRect());
    if (c.t < o.t - 1 || c.b > o.b + 1 || c.l < o.l - 1 || c.r > o.r + 1) if (!a.parentElement.hasAttribute("data-run")) say("fit" + name(a), "overflow: the card " + name(a) + " doesn't fit its inset"); }
  for (const t of post.querySelectorAll(".tile")) if (t.scrollHeight > t.clientHeight + 2) say("tile" + name(t), "overflow: " + name(t) + " holds more than its tile shows");
  for (const c of post.querySelectorAll(".app-body")) if (c.scrollHeight > c.clientHeight + 2) say("body" + name(c), "overflow: " + name(c) + " holds more than its card shows");

  // orange: at most one moment. Lit phrases in one sentence are one moment. Art's own flowers don't count, but say so.
  const rgba = c => { const m = (c || "").match(/rgba?\(([^)]+)\)/); if (!m) return null; const v = m[1].split(/[ ,/]+/).filter(Boolean).map(parseFloat); return { r: v[0], g: v[1], b: v[2], a: v[3] === undefined ? 1 : v[3] }; };
  const isOrange = (c, minA = .5) => { const x = rgba(c); return !!x && x.a >= minA && x.r >= 175 && x.g <= 125 && x.b <= 70 && x.r - x.g >= 100; };
  const hits = new Set();
  for (const el of els) {
    if (el.closest(".art")) continue;
    const cs = getComputedStyle(el), own = [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim());
    let o = (own && isOrange(cs.color)) || isOrange(cs.backgroundColor, .1) || el.matches(".ui-box.flag, .ui-icon.o, .bars i.now");
    if (!o && !(el instanceof SVGElement)) { const ps = getComputedStyle(el, "::before"); if (ps.content !== "none" && isOrange(ps.backgroundColor, .1)) o = true; }
    if (o) hits.add(el.closest(".lit, .w.lit") ? el.closest("h1, h2, h3, p") || el : el.closest(".pill, .ui-box, .eyebrow") || el);
  }
  if (hits.size > 1) say("orange", "orange: " + hits.size + " things, at most one: " + [...hits].map(name).join(" · "));

  for (const r of post.querySelectorAll(".receipt")) if (!r.matches(".push") && box(r.getBoundingClientRect()).b < H) hint("receipt", "the receipt ends inside the post: it prints from the bottom edge, so let it run off");

  // the logo belongs on the Paper, with the words
  { const m = post.querySelector(":scope > .logo"); if (m && m.dataset.under) hint("logopaper", "the logo sits on a picture: put it in a .strip or .band with the words"); }
  // the logo on a picture needs a calm place that's clearly light or dark
  { const m = post.querySelector(":scope > .logo"), u = m && m.dataset.under; if (u) { const [mean, spread] = u.split(" ").map(Number); if (spread > .17 || (mean > .38 && mean < .56)) hint("logoread", "the logo sits on a " + (spread > .17 ? "busy" : "mid-tone") + " part of the picture (brightness " + mean + ", spread " + spread + "): crop so a calm area is under it, or set it on the Paper"); } }
  // composition follows the canvas: tall and square posts stack, only a wide one goes side by side
  if (fmt !== "landscape") for (const p of pictures) { if (p.closest(".tiles, .cells, .tile, .inset, .app")) continue; const z = box(p.getBoundingClientRect()); if (z.b - z.t > H * .55 && z.r - z.l < W * .8) { if (lines.some(l => !l.el.closest(".logo, .mark") && overlap({ l: 0, r: W, t: z.t, b: z.b }, l.b) && (l.b.r <= z.l || l.b.l >= z.r))) hint("side", "words beside a picture on a tall post: that is a horizontal layout. Stack them, unless the person asked for side by side"); } }
  // pacing: words too close to a logo in the same stack, one edge for everything
  for (const m of post.querySelectorAll(".mark")) { const g = box(m.getBoundingClientRect()); for (const { el, b } of lines) if (!el.closest(".mark, .lockup, .app, .tc-card") && b.l < g.r + 400 && b.t >= g.b && b.t - g.b < 40) { hint("markgap", "the logo is " + Math.round(b.t - g.b) + " px from " + name(el) + ": give it room, 56 or more"); break; } }
  { const M = Z[0]; for (const el of post.querySelectorAll(".pic, .art.round, .tiles, .cells, .inset, .tile")) { if (el.closest(".tile, .tiles, .cells") && !el.matches(".tiles, .cells, .tile")) continue; const r = box(el.getBoundingClientRect()); const edge = v => Math.abs(v) < 2 || Math.abs(v - M) < 2; if (!edge(r.l) && r.l > 0 && r.r < W && !edge(W - r.r)) hint("edge" + name(el), name(el) + " starts at x " + Math.round(r.l) + " and sits on no edge: pictures bleed, or respect the " + M + " px frame"); } }

  for (const c of post.querySelectorAll(".tc-name, .ui-row, .app-bar, .rc-row")) if (c.scrollWidth > c.clientWidth + 1) say("clip" + name(c), "clipped: " + name(c) + " doesn't fit its row: give it more width or fewer words");
  // nothing shrinks to make room: a card has to read at its natural size, and a surface hugs what it holds
  for (const a of post.querySelectorAll(".app")) { const c = box(a.getBoundingClientRect()); if (c.r - c.l < W * .5) hint("small" + name(a), "the card is " + Math.round((c.r - c.l) / W * 100) + " % of the post's width: nothing shrinks to make room. Show fewer things, larger"); }
  if (fmt !== "story") for (const s of post.querySelectorAll(".band, .strip")) { const o = box(s.getBoundingClientRect()), kids = [...s.children].map(k => box(k.getBoundingClientRect())); if (kids.length) { const top = Math.min(...kids.map(k => k.t)) - o.t, bot = o.b - Math.max(...kids.map(k => k.b)); if (Math.abs(top - bot) > 24 || top > 80) hint("hug" + name(s), "the band has " + Math.round(top) + " px over and " + Math.round(bot) + " px under its words: a surface hugs what it holds, evenly"); } }
  for (const m of post.querySelectorAll(".mark:not(.logo)")) { const g = box(m.getBoundingClientRect()); for (const { el, b } of lines) if (!el.closest(".mark, .lockup, .duo") && b.t < g.b && b.b > g.t) { hint("beside", "the logo sits beside " + name(el) + ": put it above or below the words, on the same edge"); break; } }

  // a post is a picture: nothing to click; colour is flat; only the kit casts shadows
  if (post.querySelector("button, a[href]")) say("click", "clickable: a button or link on a post. Say the next step in words");
  for (const el of els) {
    if (el instanceof SVGElement) continue;
    const cs = getComputedStyle(el);
    if (/gradient/.test(cs.backgroundImage) && !el.closest(".app, .pill, .chip, .bubble, .logo-chip, .duo, .tc-card, .ui-box, .ui-icon, .bars")) say("grad" + name(el), "gradient: " + name(el) + ": colour is flat (only the kit's lit cards carry a light)");
    if (cs.textShadow !== "none" || /drop-shadow/.test(cs.filter)) say("shadow" + name(el), "shadow: " + name(el));
  }

  // what a phone can take in: words and lines
  const words = (post.innerText || "").trim().split(/\s+/).filter(Boolean).length;
  const budget = 28;
  if (words > budget) hint("words", words + " words: a post is read in a second and a half. Cut, or make a carousel");
  for (const h of post.querySelectorAll(".hero, .head")) { const b = box(h.getBoundingClientRect()), n = Math.round(b.b - b.t) / parseFloat(getComputedStyle(h).lineHeight); if (n > 4.5) hint("lines" + name(h), name(h) + " runs " + Math.round(n) + " lines: say less"); }
  // proportion: words sit close to what they introduce, and a picture gets its share of the post
  for (const h of [...post.querySelectorAll(".head, .hero")].filter(x => !x.closest(".band, .strip, .tile, .app")).map(x => x.parentElement === post ? x : x.parentElement)) { const b = box(h.getBoundingClientRect()); for (const p of pictures) { if ((p.closest(".receipt:not(:scope), .tile") && !p.matches(".receipt")) || p.dataset.edge) continue; const z = box(p.getBoundingClientRect()), gap = z.t - b.b; if (gap > 72 && z.l < b.r && z.r > b.l) hint("gap" + name(h), name(h) + " is " + Math.round(gap) + " px above its picture: words and their picture are one group, about 56 px apart. Let the air gather elsewhere"); } }
  { const big = pictures.filter(p => !p.closest(".receipt, .tcard") && p.dataset.kind !== "drawing").reduce((s, p) => { const r = box(p.getBoundingClientRect()); return s + Math.max(0, Math.min(r.r, W) - Math.max(r.l, 0)) * Math.max(0, Math.min(r.b, H) - Math.max(r.t, 0)); }, 0); if (big && big / (W * H) < .3) hint("share", "the picture takes " + Math.round(big / (W * H) * 100) + " % of the post: on sanna.no the picture leads. Give it at least half"); }

  // a stale aria-label: its words should be on the post
  const label = post.getAttribute("aria-label") || "", norm = s => s.normalize("NFKC").toLowerCase().replace(/ /g, " ").match(/\p{L}+|\p{N}+/gu) || [];
  const on = norm(post.innerText), lw = norm(label).filter(w => w.length >= 4 || /\d/.test(w)), miss = lw.filter(w => !on.some(o => o === w || (o.length >= 4 && !/\d/.test(w) && (w.startsWith(o) || o.startsWith(w)))));
  if (miss.length * 2 > lw.length || miss.some(w => /\d/.test(w))) hint("aria", "the aria-label doesn't match the post (" + miss.slice(0, 4).join(", ") + "): update it");

  // proportions: a block on top or below takes 28–42 % of a tall post; a picture beside a column is at least 55 % of the width
  if (fmt !== "landscape" && fmt !== "story") for (const b of post.querySelectorAll(":scope > .band, :scope > .strip")) {
    const r = b.getBoundingClientRect().height / H;
    if (r < .24) hint("prop-thin", "proportion: the Paper block is " + Math.round(r * 100) + " % of the post: a sliver. Give it about a third (28–42 %), or crop the picture");
    else if (r > .48) hint("prop-fat", "proportion: the Paper block is " + Math.round(r * 100) + " % of the post: the picture loses. Cut words or let the picture take two thirds");
  }
  for (const c of post.querySelectorAll(":scope > .inset .app, :scope > .inset .logo-chip, :scope > .inset .duo, :scope > .inset .tc-card")) {
    const i = c.closest(".inset"), ib = i.getBoundingClientRect(), cb = c.getBoundingClientRect(), share = cb.width / ib.width;
    if (c.matches(".app, .tc-card") && share < .6 && ib.height > H * .4) hint("prop-card", "proportion: the card is " + Math.round(share * 100) + " % of its picture's width: it looks lost. 65–80 %");
    const mid = (cb.top + cb.bottom) / 2, opt = ib.top + ib.height * .47;
    if (Math.abs(mid - opt) > ib.height * .14 && !i.matches("[data-run]") && !c.closest(".receipt")) hint("prop-centre", "proportion: the " + (c.className.split(" ")[0]) + " sits off its picture's optical centre (a little above the middle)");
  }
  return { out, tips, orange: hits.size, words };
};
