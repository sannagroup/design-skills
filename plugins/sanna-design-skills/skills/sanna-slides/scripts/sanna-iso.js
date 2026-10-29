/* sanna-iso.js · Sanna's small isometric drawing helper. Written from scratch for Sanna, no dependencies.
 *
 * Draws line figures in the hairline / teardown style as one plain SVG string, ready for the kit's hairline CSS:
 * one <g style="--i:n"> per part, painted back to front, plates filled with the slide's surface so near parts hide far
 * ones. World axes: x runs down-right on screen, y down-left, z up (the 2:1 view: 45° turn, 30° elevation).
 *
 *   const iso = SannaIso({ scale: 2 });
 *   iso.box({ x: 0, y: 0, z: 0, w: 60, d: 40, h: 8, r: 4 });        // a rounded block
 *   iso.plate({ x: 0, y: 0, z: 20, w: 60, d: 40, cls: "sil hi" });   // a thin plate, the part that reads first
 *   iso.line([[0, 0, 0], [0, 0, 20]], { dash: true });               // a dashed guide
 *   const svg = iso.svg({ pad: 10 });                                 // → "<svg class=\"hfig\" …>…</svg>"
 *
 * Classes on a shape set its weight, in full ink: "sil" outline (1.6 px on the slide; data-texture fills it), "sil hi" the one
 * part that reads first, no class an edge (1.1 px), "lo" a crease or guide (1 px), "nf" no fill.
 * accent: true marks the shape's outline as the figure's one orange accent (data-accent), which fades in last.
 */
(function (root) {
  const C45 = Math.SQRT1_2, SIN30 = 0.5, COS30 = Math.sqrt(3) / 2;
  const r1 = (n) => { const t = (Math.round(n * 10) / 10).toFixed(1).replace(/\.0$/, ""); return t === "-0" ? "0" : t; };

  /** A rounded rectangle on the ground plane, as a ring of [u, v, nu, nv] samples (position and outward normal). */
  function ring(x0, y0, x1, y1, r, steps) {
    r = Math.max(0, Math.min(r, (x1 - x0) / 2, (y1 - y0) / 2));
    steps = steps || Math.max(5, Math.ceil(r));   // more samples on a big radius, so a disc (r = w / 2) reads as a circle
    const out = [], corners = [[x1 - r, y0 + r, -90], [x1 - r, y1 - r, 0], [x0 + r, y1 - r, 90], [x0 + r, y0 + r, 180]];
    for (const [cx, cy, a0] of corners) for (let k = 0; k <= steps; k++) {
      const a = ((a0 + (90 * k) / steps) * Math.PI) / 180, nx = Math.cos(a), ny = Math.sin(a);
      out.push([cx + r * nx, cy + r * ny, nx, ny]);
    }
    return out;
  }

  /** Convex hull of 2D points (monotone chain), counter-clockwise. */
  function hull(pts) {
    const p = pts.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
    const lo = [], hi = [];
    for (const q of p) { while (lo.length > 1 && cross(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
    for (const q of p.reverse()) { while (hi.length > 1 && cross(hi[hi.length - 2], hi[hi.length - 1], q) <= 0) hi.pop(); hi.push(q); }
    return lo.slice(0, -1).concat(hi.slice(0, -1));
  }

  function SannaIso({ scale = 2 } = {}) {
    const items = [];
    let open = null;   // the group being collected, if any

    /** World → screen. */
    const p = (x, y, z = 0) => [(x - y) * C45 * scale, ((x + y) * C45 * SIN30 - z * COS30) * scale];
    const poly = (pts, close) => "M" + pts.map((q) => r1(q[0]) + " " + r1(q[1])).join("L") + (close ? "Z" : "");

    /** Adds one drawn path to the current group, or as a part of its own with this world box. */
    function add(paths, box) {
      if (open) { open.paths.push(...paths); grow(open.box, box); return; }
      items.push({ paths, box: { ...box } });
    }
    const grow = (a, b) => { a.x0 = Math.min(a.x0, b.x0); a.y0 = Math.min(a.y0, b.y0); a.z0 = Math.min(a.z0, b.z0);
      a.x1 = Math.max(a.x1, b.x1); a.y1 = Math.max(a.y1, b.y1); a.z1 = Math.max(a.z1, b.z1); };
    const attrs = (cls, accent) => (cls ? ` class="${cls}"` : "") + (accent ? " data-accent" : "");

    /** A rounded box from (x, y, z), w along x, d along y, h up: a filled silhouette and one crease along its front top edge. */
    function box({ x = 0, y = 0, z = 0, w, d, h, r = 3, inset = 1.2, cls = "sil", accent = false }) {
      const outer = ring(x, y, x + w, y + d, r), inner = ring(x + inset, y + inset, x + w - inset, y + d - inset, Math.max(0, r - inset));
      const sil = hull(outer.map((q) => p(q[0], q[1], z)).concat(outer.map((q) => p(q[0], q[1], z + h))));
      // the crease: the inset top ring where it faces the camera (normal pointing to +x or +y)
      const front = inner.map((q) => q[2] + q[3] > 0.05), start = front.findIndex((f) => !f), crease = [];
      if (start >= 0) for (let k = 1; k <= inner.length; k++) {
        const q = inner[(start + k) % inner.length];
        if (q[2] + q[3] > 0.05) crease.push(p(q[0], q[1], z + h)); else if (crease.length) break;
      }
      add([`<path${attrs(cls, accent)} d="${poly(sil, true)}"/>`, crease.length > 1 ? `<path class="nf lo" d="${poly(crease)}"/>` : ""],
        { x0: x, y0: y, z0: z, x1: x + w, y1: y + d, z1: z + h });
    }

    /** A thin plate: a box with a small thickness t. */
    const plate = ({ t = 2, r = 5, ...o }) => box({ ...o, h: t, r, inset: Math.min(1.6, (o.w || 10) / 6) });

    /** A flat outline lying on a plane at height z: a rounded rectangle (a label well, a screen, a key). */
    function outline({ x = 0, y = 0, z = 0, w, d, r = 2, cls = "nf lo", accent = false }) {
      add([`<path${attrs(cls, accent)} d="${poly(ring(x, y, x + w, y + d, r).map((q) => p(q[0], q[1], z)), true)}"/>`],
        { x0: x, y0: y, z0: z, x1: x + w, y1: y + d, z1: z });
    }

    /** A polyline through world points; dash: true draws a dotted guide or leader. */
    function line(points, { cls = "nf", dash = false, accent = false } = {}) {
      const xs = points.map((q) => q[0]), ys = points.map((q) => q[1]), zs = points.map((q) => q[2] || 0);
      add([`<path${attrs(cls + (dash ? " dash" : ""), accent)} d="${poly(points.map((q) => p(q[0], q[1], q[2] || 0)))}"/>`],
        { x0: Math.min(...xs), y0: Math.min(...ys), z0: Math.min(...zs), x1: Math.max(...xs), y1: Math.max(...ys), z1: Math.max(...zs) });
    }

    /** Collects everything drawn inside fn into one part (one <g>, one step of the arrival). */
    function group(fn) {
      open = { paths: [], box: { x0: Infinity, y0: Infinity, z0: Infinity, x1: -Infinity, y1: -Infinity, z1: -Infinity } };
      fn(); items.push(open); open = null;
    }

    /** Back to front: A goes before B when A is wholly behind B on some axis (the camera looks from +x, +y, +z). */
    function order() {
      const e = 1e-6, n = items.length, behind = (a, b) => a.x1 <= b.x0 + e || a.y1 <= b.y0 + e || a.z1 <= b.z0 + e;
      const depth = (b) => b.x0 + b.x1 + b.y0 + b.y1 + (b.z0 + b.z1) * 0.5;
      const before = items.map(() => new Set());
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++)
        if (i !== j && behind(items[i].box, items[j].box) && !behind(items[j].box, items[i].box)) before[j].add(i);
      const done = new Set(), out = [];
      while (out.length < n) {
        let pick = -1;
        for (let i = 0; i < n; i++) if (!done.has(i) && [...before[i]].every((k) => done.has(k)) && (pick < 0 || depth(items[i].box) < depth(items[pick].box))) pick = i;
        if (pick < 0) for (let i = 0; i < n; i++) if (!done.has(i) && (pick < 0 || depth(items[i].box) < depth(items[pick].box))) pick = i;   // a cycle: nearest-last
        done.add(pick); out.push(items[pick]);
      }
      return out;
    }

    /** The finished figure: viewBox fitted to the drawing plus pad, one <g style="--i:n"> per part. */
    function svg({ pad = 8, label = "" } = {}) {
      const parts = order();
      let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
      for (const it of parts) for (const m of it.paths.join(" ").matchAll(/[ML](-?[\d.]+) (-?[\d.]+)/g)) {
        x0 = Math.min(x0, +m[1]); x1 = Math.max(x1, +m[1]); y0 = Math.min(y0, +m[2]); y1 = Math.max(y1, +m[2]);
      }
      const vb = [x0 - pad, y0 - pad, x1 - x0 + 2 * pad, y1 - y0 + 2 * pad].map(r1).join(" ");
      const body = parts.map((it, i) => `<g style="--i:${i}">${it.paths.join("")}</g>`).join("");
      return `<svg class="hfig" viewBox="${vb}"${label ? ` role="img" aria-label="${label}"` : ' aria-hidden="true"'}><g>${body}</g></svg>`;
    }

    return { p, box, plate, outline, line, group, svg };
  }

  root.SannaIso = SannaIso;
  if (typeof module !== "undefined") module.exports = SannaIso;
})(typeof window !== "undefined" ? window : globalThis);
