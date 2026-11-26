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
  const Z = { portrait: [64, 64, 64, 96], square: [64, 64, 64, 88], wide: [64, 64, 64, 80], landscape: [44, 44, 44, 56], story: [64, 250, 64, 340] }[fmt];   // left, top, right, foot: the foot is deeper
  const FLOOR = fmt === "landscape" ? 26 : 28;

  const lines = [];
  for (const el of els) for (const n of el.childNodes) {
    if (n.nodeType !== 3 || !n.textContent.trim()) continue;
    const g = document.createRange(); g.selectNodeContents(n);
    for (const r of g.getClientRects()) if (r.width > 1) lines.push({ el, b: box(r) });
  }

  for (const { el, b } of lines) {
    const cs = getComputedStyle(el), size = parseFloat(cs.fontSize), fam = cs.fontFamily.split(",")[0].replace(/["']/g, "").trim(), who = name(el);
    const free = el.closest(".hang, .app, .tc-card, .receipt");   // a receipt prints off the bottom edge on purpose
    if (b.l < -1 || b.t < -1 || b.r > W + 1 || b.b > H + 1) { if (!el.closest(".receipt, .app")) say("cut" + who, "cut off: " + who + " runs off the post"); }
    else if (!free && !el.closest(".app") && (b.l < Z[0] - 12 || b.r > W - Z[2] + 3 || b.t < Z[1] - size * .4 || b.b > H - Z[3] + size * .35)) say("frame" + who, "frame: " + who + " is outside the post's safe area (" + Z.join(", ") + ")");
    if (+cs.fontWeight > 500) say("w" + who, "type: " + who + " is weight " + cs.fontWeight + " (400 and 500 only)");
    if (cs.fontStyle !== "normal") say("i" + who, "type: " + who + " is italic");
    if (cs.textTransform === "uppercase") say("u" + who, "type: " + who + " is set in capitals");
    if (!/^Geist( Mono| Serif)?$/.test(fam)) say("f" + who, "type: " + who + " is in " + fam);
    if (fam === "Geist Mono" && !el.closest(".receipt, .ticket, .paper")) say("m" + who, "type: " + who + " is in Geist Mono, which belongs to the receipt");
    if (size < FLOOR - .5 && !el.closest(".logo")) say("s" + who, "type: " + who + " is " + Math.round(size) + " px; under " + FLOOR + " nobody reads it on a phone. Cut words, never shrink");
    const rgb = cs.color.match(/\d+/g) || [], grey = +rgb[0] === 156 && +rgb[1] === 143;
    if (grey && size < 44 && !el.closest(".app, .tc-name, .logo, .lockup-row, .duo")) say("g" + who, "colour: " + who + " is small type in Grey: Grey is for large type; use var(--fine) or var(--body)");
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
      if (el.closest(".app, .tc-card, .quote-card, .duo, .cells, .receipt, .logo, .mark, .big-logo, .badge, .ticket, .paper") || p.contains(el) || (own && own.contains(el))) continue;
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
  if (fmt !== "landscape" && fmt !== "wide") for (const p of pictures) { if (p.closest(".tiles, .cells, .tile, .inset, .app")) continue; const z = box(p.getBoundingClientRect()); if (z.b - z.t > H * .55 && z.r - z.l < W * .8) { if (lines.some(l => !l.el.closest(".logo, .mark") && overlap({ l: 0, r: W, t: z.t, b: z.b }, l.b) && (l.b.r <= z.l || l.b.l >= z.r))) say("side", "words beside a picture on a tall post: that is a horizontal layout. Stack them, unless the person asked for side by side"); } }
  // pacing: words too close to a logo in the same stack, one edge for everything
  for (const m of post.querySelectorAll(".mark")) { const g = box(m.getBoundingClientRect()); for (const { el, b } of lines) if (!el.closest(".mark, .lockup, .app, .tc-card") && b.l < g.r + 400 && b.t >= g.b && b.t - g.b < 40) { hint("markgap", "the logo is " + Math.round(b.t - g.b) + " px from " + name(el) + ": give it room, 56 or more"); break; } }
  { const M = Z[0]; for (const el of post.querySelectorAll(".pic, .art.round, .tiles, .cells, .inset, .tile")) { if (el.closest(".tile, .tiles, .cells") && !el.matches(".tiles, .cells, .tile")) continue; const r = box(el.getBoundingClientRect()); const edge = v => Math.abs(v) < 2 || Math.abs(v - M) < 2; if (!edge(r.l) && r.l > 0 && r.r < W && !edge(W - r.r)) hint("edge" + name(el), name(el) + " starts at x " + Math.round(r.l) + " and sits on no edge: pictures bleed, or respect the " + M + " px frame"); } }

  for (const c of post.querySelectorAll(".tc-name, .ui-row, .app-bar, .rc-row")) if (c.scrollWidth > c.clientWidth + 1) say("clip" + name(c), "clipped: " + name(c) + " doesn't fit its row: give it more width or fewer words");
  // nothing shrinks to make room: a card has to read at its natural size, and a surface hugs what it holds
  for (const a of post.querySelectorAll(".app")) { const c = box(a.getBoundingClientRect()); if (c.r - c.l < W * .5) hint("small" + name(a), "the card is " + Math.round((c.r - c.l) / W * 100) + " % of the post's width: nothing shrinks to make room. Show fewer things, larger"); }
  if (fmt !== "story") for (const s of post.querySelectorAll(".band, .strip")) { const o = box(s.getBoundingClientRect()), kids = [...s.children].map(k => box(k.getBoundingClientRect())); if (kids.length) { const top = Math.min(...kids.map(k => k.t)) - o.t, bot = o.b - Math.max(...kids.map(k => k.b)); if (Math.abs(top + (s.matches('.band') ? Z[3] - Z[1] : 0) - bot) > 24) hint("hug" + name(s), "the band has " + Math.round(top) + " px over and " + Math.round(bot) + " px under its words: a surface hugs what it holds, evenly"); } }
  for (const m of post.querySelectorAll(".mark:not(.logo)")) { const g = box(m.getBoundingClientRect()); for (const { el, b } of lines) if (!el.closest(".mark, .lockup, .lockup-row, .duo, .corners") && b.t < g.b && b.b > g.t) { hint("beside", "the logo sits beside " + name(el) + ": put it above or below the words, on the same edge"); break; } }

  // a post is a picture: nothing to click; colour is flat; only the kit casts shadows
  if (post.querySelector("button, a[href]")) say("click", "clickable: a button or link on a post. Say the next step in words");
  for (const el of els) {
    if (el instanceof SVGElement) continue;
    const cs = getComputedStyle(el);
    if (/gradient/.test(cs.backgroundImage) && !el.closest(".app, .pill, .chip, .bubble, .logo-chip, .duo, .tc-card, .ui-box, .ui-icon, .bars, .ticket, .badge, .art-text, .paper")) say("grad" + name(el), "gradient: " + name(el) + ": colour is flat (only the kit's lit cards carry a light)");
    if (cs.textShadow !== "none" || (/drop-shadow/.test(cs.filter) && !el.matches(".ticket, .paper, .badge"))) say("shadow" + name(el), "shadow: " + name(el));
  }

  // what a phone can take in: words and lines
  const words = (post.innerText || "").trim().split(/\s+/).filter(Boolean).length;
  const budget = 16;
  if (words > budget) hint("words", words + " words: a post is read in a second and a half. Cut, or make a carousel");
  for (const h of post.querySelectorAll(".hero, .head")) { const b = box(h.getBoundingClientRect()), n = Math.round(b.b - b.t) / parseFloat(getComputedStyle(h).lineHeight); if (n > 4.5) hint("lines" + name(h), name(h) + " runs " + Math.round(n) + " lines: say less"); }
  // proportion: words sit close to what they introduce, and a picture gets its share of the post
  for (const h of [...post.querySelectorAll(".head, .hero")].filter(x => !x.closest(".band, .strip, .tile, .app")).map(x => x.parentElement === post ? x : x.parentElement)) { const b = box(h.getBoundingClientRect()); for (const p of pictures) { if ((p.closest(".receipt:not(:scope), .tile") && !p.matches(".receipt")) || p.dataset.edge) continue; const z = box(p.getBoundingClientRect()), card = [...post.querySelectorAll(".app, .receipt, .tc-card")].map(c => box(c.getBoundingClientRect())).filter(c => c.t < z.t && c.b > z.t).map(c => c.t)[0], gap = (card ?? z.t) - b.b; if (gap > 72 && z.l < b.r && z.r > b.l) hint("gap" + name(h), name(h) + " is " + Math.round(gap) + " px above its picture: words and their picture are one group, about 56 px apart. Let the air gather elsewhere"); } }
  { const big = post.querySelector(".big") ? 0 : pictures.filter(p => !p.closest(".receipt, .tcard") && p.dataset.kind !== "drawing").reduce((s, p) => { const r = box(p.getBoundingClientRect()); return s + Math.max(0, Math.min(r.r, W) - Math.max(r.l, 0)) * Math.max(0, Math.min(r.b, H) - Math.max(r.t, 0)); }, 0); if (big && big / (W * H) < .3) hint("share", "the picture takes " + Math.round(big / (W * H) * 100) + " % of the post: on sanna.no the picture leads. Give it at least half"); }

  // a stale aria-label: its words should be on the post
  const label = post.getAttribute("aria-label") || "", norm = s => s.normalize("NFKC").toLowerCase().replace(/ /g, " ").match(/\p{L}+|\p{N}+/gu) || [];
  const on = norm(post.innerText), lw = norm(label).filter(w => w.length >= 4 || /\d/.test(w)), miss = lw.filter(w => !on.some(o => o === w || (o.length >= 4 && !/\d/.test(w) && (w.startsWith(o) || o.startsWith(w)))));
  if (miss.length * 2 > lw.length || miss.some(w => /\d/.test(w))) hint("aria", "the aria-label doesn't match the post (" + miss.slice(0, 4).join(", ") + "): update it");

  // proportions: a block on top or below takes 28–42 % of a tall post; a picture beside a column is at least 55 % of the width
  if (fmt !== "landscape" && fmt !== "story") for (const b of post.querySelectorAll(":scope > .band, :scope > .strip")) {
    const r = b.getBoundingClientRect().height / H;
    if (r < .27) hint("prop-thin", "proportion: the Paper block is " + Math.round(r * 100) + " % of the post: a sliver. Give it about a third (28–42 %), or crop the picture");
    else if (r > .48) hint("prop-fat", "proportion: the Paper block is " + Math.round(r * 100) + " % of the post: the picture loses. Cut words or let the picture take two thirds");
  }
  for (const c of post.querySelectorAll(":scope > .inset .app, :scope > .inset .logo-chip, :scope > .inset .duo, :scope > .inset .tc-card")) {
    const i = c.closest(".inset"), ib = i.getBoundingClientRect(), cb = c.getBoundingClientRect(), share = cb.width / ib.width;
    if (c.matches(".app, .tc-card") && share < .6 && ib.height > H * .4) hint("prop-card", "proportion: the card is " + Math.round(share * 100) + " % of its picture's width: it looks lost. 65–80 %");
    const mid = (cb.top + cb.bottom) / 2, opt = ib.top + ib.height * .47;
    if (Math.abs(mid - opt) > ib.height * .14 && !i.matches("[data-run]") && !c.closest(".receipt")) hint("prop-centre", "proportion: the " + (c.className.split(" ")[0]) + " sits off its picture's optical centre (a little above the middle)");
  }

  // ── standing rules, measured ─────────────────────────────────────────────────────────────────────────────────────
  const ART = [...post.querySelectorAll(".art, .pic, .inset, .tcard")].map(a => box(a.getBoundingClientRect()));
  const them = [...new Set([...post.querySelectorAll(".duo img, .lockup img, .lockup-row img, .corners img, .ui-logo, .logo-chip img")].filter(i => !i.closest(".facts")).map(i => (i.alt || "").trim()).filter(a => a && !/sanna/i.test(a)))];
  const area = r => Math.max(0, r.r - r.l) * Math.max(0, r.b - r.t), inter = (a, b) => area({ l: Math.max(a.l, b.l), r: Math.min(a.r, b.r), t: Math.max(a.t, b.t), b: Math.min(a.b, b.b) });

  // the foot: a picture, card or surface stops at the foot (96 on a tall post); only a ground band, the fact cells and planned bleeds reach the edge
  if (fmt !== "story") for (const e of post.querySelectorAll(".pic, .tile, .inset, .icon-tiles, .app, .tcard, .duo")) {
    if (e.closest(".tile, .inset, .tiles, .cells, .tcard, .icon-tiles, .app") !== e && e.parentElement.closest(".tile, .inset, .tiles, .cells, .tcard, .icon-tiles, .app")) continue;
    if (e.matches("[data-fill], [data-run]") || e.closest("[data-fill]")) continue;
    const r = box(e.getBoundingClientRect());
    if (r.b > H - Z[3] + 2 && r.b < H - 2) say("foot" + name(e), "foot: " + name(e) + " ends " + Math.round(H - r.b) + " px above the bottom edge: the foot is " + Z[3] + " px. Raise it, or let a band run to the edge");
  }

  // air: empty Paper gathers in one place. Rows that hold nothing: no letters, no picture, no surface, no plane
  const lockupAlone = !!post.querySelector(":scope > .lockup") && !post.querySelector(".head, .hero, .big, .pic, .art");
  if (lockupAlone) say("lockupbare", "lockup: alone on bare Paper it has failed every time. Put the hills under it (the lockup poster in parts.md)");   // judged by its own size below
  if (fmt !== "landscape" && !lockupAlone) {
    const occ = lines.filter(l => !l.el.closest("template")).map(l => [l.b.t, l.b.b]);
    for (const e of post.querySelectorAll(".pic, .art, .inset, .tile, .app, .receipt, .icon-art, .icon-tiles, .duo, .tiles, .cells, .facts, .rows, .bars, .mark, img, [class*='plane-'], .tcard")) { const r = box(e.getBoundingClientRect()); if (r.b > r.t) occ.push([Math.max(0, r.t), Math.min(H, r.b)]); }
    occ.sort((a, b) => a[0] - b[0]); let y = Z[1], big = 0;
    for (const [a, b] of occ) { if (a > y) big = Math.max(big, a - y); y = Math.max(y, b); }
    big = Math.max(big, H - Z[3] - y);
    if (big > H * .25) say("air", "air: " + Math.round(big) + " px of empty Paper in one stretch (" + Math.round(big / H * 100) + " % of the post): it reads unfinished. Let the picture or the object grow, or put it on a surface");
    else if (big > H * .16) hint("air", "air: " + Math.round(big) + " px of empty Paper in one stretch: is it the one open area, next to the words it frees?");
  }

  // a lockup turns on its ×, and a lockup alone is big
  for (const x of post.querySelectorAll(".lockup > .lockup-row:not(.small) > .x, .duo > .x")) { const c = box(x.getBoundingClientRect()), mid = (c.l + c.r) / 2, row = box(x.parentElement.getBoundingClientRect()); if (x.closest(".lockup") && Math.abs(mid - W / 2) > 8) hint("hinge", "lockup: the × is " + Math.round(mid - W / 2) + " px off the post's centre line"); }
  { const L = post.querySelector(":scope > .lockup"); if (L && !post.querySelector(".head, .hero, .big")) { const row = L.querySelector(".lockup-row") || L, r = box(row.getBoundingClientRect()), ink = [...row.children].map(c => box(c.getBoundingClientRect())), w = Math.max(...ink.map(i => i.r)) - Math.min(...ink.map(i => i.l));
    if (w > W * .66) say("lockupbig", "lockup: it spans " + Math.round(w / W * 100) + " % of the width: logos at a billboard's size look comic. 45–60 %, with the hills under them");
    const cy = (r.t + r.b) / 2; if (lockupAlone && Math.abs(cy - H * .48) > H * .06) hint("lockupmid", "lockup: its row sits at " + Math.round(cy / H * 100) + " % of the height: centre it, a little above the middle"); } }

  // a lit card stands on a picture, as on sanna.no; on Paper its light reads as a brown edge
  for (const c of post.querySelectorAll(".app, .duo, .logo-chip, .tc-card")) { if (c.closest(".receipt")) continue; const r = box(c.getBoundingClientRect()), a = area(r); if (!a) continue; const on = Math.min(a, ART.reduce((s, z) => s + inter(r, z), 0)); if (on / a < .6) say("liton" + name(c), "surface: the lit card " + name(c) + " is " + Math.round((1 - on / a) * 100) + " % on Paper: a lit card stands on a picture (an .inset or the hills). On Paper, use a .tile or the receipt"); }

  // icons: windows onto the art, in a white tile, and good news
  { const WARM = /^(hand-waving|handshake|heart|sparkle|confetti|gift|star|trophy|rocket|plant|sun|snowflake|coffee|users|users-three|user-circle|chat-circle|chats-circle|chart-line-up|buildings|briefcase|laptop|house|globe|map-pin|envelope|calendar|calendar-check|check-circle|book-open-text|lightning|clock)$/;
    for (const i of post.querySelectorAll(".icon-art")) { const s = i.getBoundingClientRect().width / (S.width / W), shape = i.dataset.shape || "";
      if (!i.closest(".icon-tiles > *, .tile, .app") && shape !== "glyph") say("iconalone" + shape, "icon: «" + shape + "» stands alone: an icon lives in a white tile on the warm-grey card (.icon-tiles), as on sanna.no. Alone and big it is a drawing");
      else if (s > 170 && shape !== "glyph") hint("iconbig" + shape, "icon: «" + shape + "» is " + Math.round(s) + " px: in a tile it is 80–160");
      if (them.length && !WARM.test(shape) && shape !== "glyph") say("iconthem" + shape, "icon: «" + shape + "» on a post about " + them[0] + ": there an icon is a gesture (hand-waving, handshake, sparkle, users, calendar), never their field or Sanna's services");
      if (/^(lock|key|bell|magnifying)/.test(shape)) hint("icontone" + shape, "icon: «" + shape + "» can read as danger or scrutiny: only with words that make it good news for the reader"); } }

  // tone: every post is good news. Threat words never go on the image (a verbatim quote excepted); pain words only as accounting pain going away
  { const THREAT = /^(innbrudd\w*|inntreng\w*|innbryt\w*|hack(er|ere|et|ing|e)?|angrep\w*|angrip\w*|trussel|trusler\w*|sårbar\w*|hull(et|ene|er)?|svindel\w*|tyveri\w*|lekkasje\w*|skadevare\w*|konkurs\w*|insolven\w*|inkasso\w*|død(e|en|sfall)?|breach\w*|vulnerab\w*|fraud\w*|theft|bankrupt\w*|attack\w*|threat\w*)$/iu;
    const PAIN = /(kaos|stress|frustras|bekym|problem|krise|mareritt|hodepine|forfalt|purring|frykt)/iu;
    for (const el of new Set(lines.map(l => l.el))) { if (el.closest("blockquote, .say, .quote-card, .receipt")) continue;
      const ws = (el.textContent.match(/\p{L}+/gu) || []);
      const bad = ws.find(w => THREAT.test(w)); if (bad) say("tone" + bad, "tone: «" + bad + "» on the post. Every post is good news: say what they build or gain, and leave their field to the caption in plain words");
      const sore = ws.find(w => PAIN.test(w)); if (sore) hint("pain" + sore, "tone: «" + sore + "» — only as accounting pain going away («uten stress»), never on a post about someone else"); } }

  // a post about another company is about them: no price, no list of Sanna's services; their people under words about them
  if (them.length) {
    if (post.querySelector(".receipt") || [...post.querySelectorAll(".icon-tiles .icon-art")].some(i => /^(bank|receipt|files|calculator|coins|wallet|money|credit-card|percent)$/.test(i.dataset.shape || "")) || /fastpris|månedspris|\d\s?kr\b|inkl\./i.test(post.innerText)) hint("sell", "a price or a list of Sanna's services on a post about " + them[0] + ": it reads as a sales post. Show their people, their logo, their moment");
    for (const img of post.querySelectorAll(".pic img")) { if (!/opco\/foto|dsc\d/i.test(img.currentSrc || img.src || "")) continue; const r = box(img.closest(".pic").getBoundingClientRect()); if (area(r) > W * H * .3) hint("whose" + name(img), "photo: Sanna's own people take " + Math.round(area(r) / (W * H) * 100) + " % of a post about " + them[0] + ": do the words say it's us («Hilsen hele gjengen»)?"); }
  }

  // no near-misses: a card either sits inside a picture, straddles its edge by a third or more on each side, or clears it; its sides align with the picture's or stand well clear
  for (const c of post.querySelectorAll(".app, .ticket, .badge, .paper, .duo, .tc-card, .logo-chip")) { if (c.parentElement.closest(".app, .ticket, .badge, .paper")) continue; const r = box(c.getBoundingClientRect()), h = r.b - r.t;
    for (const z of ART) { if (z.l <= r.l && z.r >= r.r && z.t <= r.t && z.b >= r.b) continue; if (!(r.l < z.r && r.r > z.l)) continue;
      for (const y of [z.t, z.b]) if (y > r.t + 2 && y < r.b - 2) { const f = Math.min(y - r.t, r.b - y) / h; if (f < .3) say("straddle" + name(c), "near-miss: " + name(c) + " crosses the picture's edge by " + Math.round(Math.min(y - r.t, r.b - y)) + " px: let it straddle by a third or more on each side, sit inside the picture, or clear it"); }
      for (const [a, b] of [[r.l, z.l], [r.r, z.r]]) { const d = Math.abs(a - b); if (d > 2 && d < 32 && r.t < z.b && r.b > z.t) say("align" + name(c), "near-miss: " + name(c) + "'s side is " + Math.round(d) + " px from the picture's: line them up, or stand 48 px or more clear"); } } }

  // dither only when asked: the horizon picture and dissolving edges are a look people ask for
  if (!post.closest("[data-dither]") && !post.hasAttribute("data-dither") && post.querySelector('[data-art="horizon"], [data-edge]')) say("dither", "dither: the horizon and dissolving edges are only for when someone asks for them (add data-dither to the article then)");

  // less text is better
  { const copy = post.cloneNode(true); copy.querySelectorAll("blockquote, .say, .receipt, template, style").forEach(e => e.remove()); const n = (copy.textContent || "").trim().split(/\s+/).filter(Boolean).length; if (n > 24) say("wordy", n + " words on the post (a verbatim quote not counted): say it in fewer. The caption carries the rest"); }

  // the basics, which make a set feel like one brand
  { // type from the scale only (the big hero, masked type and printed things excepted)
    const SCALE = fmt === "landscape" ? [26, 28, 30, 34, 36, 50, 60, 64] : [28, 30, 32, 34, 36, 38, 46, 56, 60, 64, 84];   // a link image has its own, smaller scale
    for (const el of new Set(lines.map(l => l.el))) { if (el.closest(".big, .art-text, .receipt, .ticket, .paper, .app, .badge, .tc-card, .bars, .rows, .lockup, .duo, .icon-tiles")) continue;
      const fs = parseFloat(getComputedStyle(el).fontSize); if (!SCALE.some(v => Math.abs(v - fs) < 1.01)) say("scale" + Math.round(fs), "type: " + name(el) + " is " + Math.round(fs) + " px, off the scale (" + SCALE.join(", ") + "): one scale across the set is what makes it read as one brand"); } }
  // tilts are subtle: 1–3°, one object
  { let n = 0; for (const el of post.querySelectorAll("*")) { const m = (getComputedStyle(el).transform || "").match(/^matrix\(([-\d.e]+), ([-\d.e]+)/); if (!m || el.matches(".badge::before")) continue; const deg = Math.abs(Math.atan2(+m[2], +m[1]) * 180 / Math.PI); if (deg > .5) { n++; if (deg > 3.2) say("tilt" + name(el), "tilt: " + name(el) + " leans " + deg.toFixed(1) + "°: keep a tilt subtle, 1–3°"); } } if (n > 1) say("tilts", "tilt: " + n + " things lean: one tilted object per post at most"); }
  // the orange plane carries words, in ink; logos and pictures stand on Paper or white
  for (const pl of post.querySelectorAll(".plane-orange")) { const z = box(pl.getBoundingClientRect());
    for (const e of post.querySelectorAll("img, .mark, .pic, .art, .icon-art, .lockup-row")) { if (e.closest(".app, .ticket, .paper, .badge, .duo, .logo-chip")) continue; const r = box(e.getBoundingClientRect()); if (area(r) && inter(r, z) / area(r) > .5) say("onorange" + name(e), "orange: " + name(e) + " stands on the orange plane. The plane carries words, in ink; logos and pictures go on the Paper above or below it"); }
    for (const { el, b } of lines) { if (inter(b, z) / Math.max(1, area(b)) < .5 || el.closest(".app, .ticket, .paper, .badge")) continue; const cs = getComputedStyle(el), rgb = (cs.color.match(/\d+/g) || []).map(Number); if (!(rgb[0] < 90 && rgb[1] < 60 && rgb[2] < 40)) say("orangeink" + name(el), "orange: " + name(el) + " on the orange plane must be ink (" + cs.color + " won't read)"); } }
  // reading order: the logos open the post, above the hero
  { const hero = post.querySelector(".big, .art-text, .hero"); if (hero && !post.querySelector(":scope > .band")) { const h = box(hero.getBoundingClientRect()); for (const m of post.querySelectorAll(".mark, .lockup-row.small")) { if (m.closest(".app, .ticket, .paper, .badge, .duo") || (m.matches(".mark") && m.closest(".lockup-row.small"))) continue; const r = box(m.getBoundingClientRect()); if (r.t > h.t) { say("order", "order: the logo sits below the hero. Logos first, then the hero, then the details"); break; } } } }
  return { out, tips, orange: hits.size, words };
};
