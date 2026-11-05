/* sanna-dots.js · Sanna's dotted drawings. Written for Sanna, no dependencies.
 *
 * Draws a real object in the language of sanna.no's art: hard square dots, Bayer-dithered, lit from the top left, so the
 * shadow side is dense espresso and the light side thins out. You build the object from simple 3D shapes; the helper looks
 * at it from the 2:1 isometric angle, shades it cell by cell and writes a PNG with one pixel per dot and a clear ground.
 *
 *   const D = require(process.env.SKILL + "/scripts/sanna-dots.js");   // run as: SKILL=/abs/path/to/sanna-social node mine.js
 *   const d = D({ width: 260, height: 210, zoom: 1 });                 // size in dots; on a post each dot is 4 or 5 px
 *   d.box({ x: 0, y: 0, z: 0, w: 90, d: 60, h: 6, r: 4 });             // a rounded block
 *   d.ball({ x: 20, y: 20, z: 30, r: 12, tone: .4 });                  // tone: 0 pale paper … 1 dark wood; rx, ry, rz for an egg
 *   d.tube({ x: 50, y: 20, z: 6, r: 6, h: 24, accent: true });         // the one orange part
 *   d.save("mine.png");
 *
 * World axes: x runs down-right on the picture, y down-left, z up. Lengths are in dots, before zoom.
 * Shapes: box (w, d, h, r), ball (r), tube (r, h: an upright cylinder), bar (from [x,y,z] to [x,y,z], r: a rounded rod).
 * Each takes tone (default .55) and optionally accent: true (orange) or green: true. cut: true carves the shape out of
 * everything drawn before it. Options: floor (default true) gives the object a sparse dotted shadow to stand on,
 * outline (default true) puts a dot on every edge so pale parts still read, and trim (default true) cuts the file to the
 * ink, so its box on the post is the drawing itself.
 */
"use strict";
const fs = require("fs");
const zlib = require("zlib");

const norm = v => { const n = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / n, v[1] / n, v[2] / n]; };
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const BAYER = (() => { const b = n => { if (n === 1) return [[0]]; const m = b(n / 2), s = n / 2, o = Array.from({ length: n }, () => Array(n)); for (let y = 0; y < s; y++) for (let x = 0; x < s; x++) { const v = m[y][x]; o[y][x] = 4 * v; o[y][x + s] = 4 * v + 2; o[y + s][x] = 4 * v + 3; o[y + s][x + s] = 4 * v + 1; } return o; }; return b(8).map(r => r.map(v => (v + .5) / 64)); })();
// The view: the 2:1 isometric of the old hairlines (45° turn, 30° up). `R` and `U` span the picture, `F` looks into it.
const C = Math.SQRT1_2, S30 = .5, C30 = Math.sqrt(3) / 2;
const R = [C, -C, 0], U = [C * S30, C * S30, C30].map((v, i) => (i === 2 ? v : -v)), F = norm([-C * C30, -C * C30, -S30]);
// Where the light comes from, on the picture: up, left and towards us (the art's light).
const L = (() => { const [x, y, z] = norm([-.55, -.65, .55]); return norm([R[0] * x + U[0] * -y - F[0] * z, R[1] * x + U[1] * -y - F[1] * z, R[2] * x + U[2] * -y - F[2] * z]); })();

function SannaDots({ width = 260, height = 210, zoom = 1, cx = null, cy = null, floor = true, outline = true, floorZ = 0, trim = true } = {}) {
  const shapes = [];
  const add = (sd, o) => { shapes.push({ sd, tone: o.tone == null ? .55 : o.tone, accent: !!o.accent, green: !!o.green, cut: !!o.cut, id: shapes.length + 1 }); return api; };
  const api = {
    box(o) { const { x = 0, y = 0, z = 0, w = 10, d = 10, h = 10, r = 0 } = o, c = [x + w / 2, y + d / 2, z + h / 2], b = [w / 2, d / 2, h / 2], rr = Math.min(r, w / 2, d / 2, h / 2);
      return add(p => { const q = [Math.abs(p[0] - c[0]) - b[0] + rr, Math.abs(p[1] - c[1]) - b[1] + rr, Math.abs(p[2] - c[2]) - b[2] + rr];
        return Math.hypot(Math.max(q[0], 0), Math.max(q[1], 0), Math.max(q[2], 0)) + Math.min(Math.max(q[0], q[1], q[2]), 0) - rr; }, o); },
    ball(o) { const { x = 0, y = 0, z = 0, r = 10, rx = r, ry = r, rz = r } = o, m = Math.min(rx, ry, rz);
      return add(p => (Math.hypot((p[0] - x) / rx, (p[1] - y) / ry, (p[2] - z) / rz) - 1) * m, o); },
    tube(o) { const { x = 0, y = 0, z = 0, r = 5, h = 10 } = o; return add(p => { const a = Math.hypot(p[0] - x, p[1] - y) - r, b = Math.abs(p[2] - z - h / 2) - h / 2; return Math.min(Math.max(a, b), 0) + Math.hypot(Math.max(a, 0), Math.max(b, 0)); }, o); },
    bar(o) { const { from, to, r = 2 } = o, ba = [to[0] - from[0], to[1] - from[1], to[2] - from[2]], bb = dot(ba, ba) || 1;
      return add(p => { const pa = [p[0] - from[0], p[1] - from[1], p[2] - from[2]], t = Math.min(1, Math.max(0, dot(pa, ba) / bb)); return Math.hypot(pa[0] - ba[0] * t, pa[1] - ba[1] * t, pa[2] - ba[2] * t) - r; }, o); },
    render, save(path) { const r = render(); fs.writeFileSync(path, png(r)); console.log(`${path}: ${r.W} × ${r.H} dots. Box on a post: ${r.W * 3} × ${r.H * 3}, ${r.W * 4} × ${r.H * 4} or ${r.W * 5} × ${r.H * 5}.`); return api; }, png() { return png(render()); },
  };

  const scene = p => { let best = 1e9, who = null; for (const s of shapes) { const v = s.sd(p); if (s.cut) { if (-v > best) { best = -v; } } else if (v < best) { best = v; who = s; } } return [best, who]; };
  const dist = p => scene(p)[0];
  const normal = p => { const e = .06; return norm([dist([p[0] + e, p[1], p[2]]) - dist([p[0] - e, p[1], p[2]]), dist([p[0], p[1] + e, p[2]]) - dist([p[0], p[1] - e, p[2]]), dist([p[0], p[1], p[2] + e]) - dist([p[0], p[1], p[2] - e])]); };
  const march = (o, d, far = 900) => { let t = 0; for (let i = 0; i < 90; i++) { const p = [o[0] + d[0] * t, o[1] + d[1] * t, o[2] + d[2] * t], v = dist(p); if (v < .02) return t; t += v; if (t > far) break; } return -1; };

  function render() {
    // The picture's centre looks at the world point (cx, cy, 0).
    const toWorld = (u, v, c) => [c[0] + R[0] * u + U[0] * v - F[0] * 400, c[1] + R[1] * u + U[1] * v - F[1] * 400, c[2] + R[2] * u + U[2] * v - F[2] * 400];
    const c = [cx == null ? 0 : cx, cy == null ? 0 : cy, 0];
    const W = width, H = height, id = new Int32Array(W * H), depth = new Float32Array(W * H).fill(1e9), shade = new Float32Array(W * H).fill(-1);
    const hit = (u, v) => { const o = toWorld(u, v, c), t = march(o, F); if (t < 0) return null; const p = [o[0] + F[0] * t, o[1] + F[1] * t, o[2] + F[2] * t]; return { p, t, s: scene(p)[1] }; };
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const u = (x + .5 - W / 2) / zoom, v = (H / 2 - y - .5) / zoom, h = hit(u, v), i = y * W + x;
      if (h && h.s) {
        const n = normal(h.p), lit = Math.max(0, dot(n, L));
        // the art's recipe: from dense in the shadow to sparse in the light; tone shifts the whole range.
        let dark = .92 - .62 * lit;
        dark = dark * (.28 + .9 * h.s.tone);
        // the object's own shadow on itself
        const o = [h.p[0] + n[0] * .3, h.p[1] + n[1] * .3, h.p[2] + n[2] * .3];
        if (march(o, L, 260) > 0) dark = Math.min(1, dark + .3);
        id[i] = h.s.id; depth[i] = h.t; shade[i] = dark;
      } else if (floor) {
        // the floor: only the shadow falling on it, thinning with distance from the object
        const a = toWorld(u, v, c); const k = (floorZ - a[2]) / F[2];
        if (k > 0) { const p = [a[0] + F[0] * k, a[1] + F[1] * k, floorZ + .01], t = march(p, L, 260); if (t > 0) shade[i] = -2 - Math.max(.05, .42 - t / 320); }
      }
    }
    const out = new Uint8Array(W * H);       // 0 clear, 1 ink, 2 orange, 3 green
    const by = new Map(shapes.map(s => [s.id, s]));
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const i = y * W + x, b = BAYER[y & 7][x & 7], v = shade[i];
      if (v <= -2) { if ((-v - 2) > b) out[i] = 1; continue; }
      if (v < 0) continue;
      const s = by.get(id[i]);
      let on = v > b;
      if (outline) {
        const edge = [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => { const X = x + dx, Y = y + dy; if (X < 0 || Y < 0 || X >= W || Y >= H) return true; const j = Y * W + X; return id[j] === 0 ? true : (id[j] !== id[i] && depth[j] > depth[i] + .5) || depth[j] > depth[i] + 2.2; });
        if (edge) on = true;
      }
      if (on) out[i] = s.accent ? 2 : s.green ? 3 : 1;
    }
    if (!trim) return { W, H, out };
    // cut the picture to its ink, so its box on the post is where the drawing really is, and spacing can be judged by it
    let l = W, r = -1, t = H, b = -1;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (out[y * W + x]) { if (x < l) l = x; if (x > r) r = x; if (y < t) t = y; if (y > b) b = y; }
    if (r < 0) return { W, H, out };
    const w = r - l + 1, h = b - t + 1, cut = new Uint8Array(w * h);
    for (let y = 0; y < h; y++) cut.set(out.subarray((y + t) * W + l, (y + t) * W + l + w), y * w);
    return { W: w, H: h, out: cut };
  }
  return api;
}

/* A PNG with a small palette: clear, ink, orange, green. Node's own zlib; nothing to install. */
function png({ W, H, out }) {
  const table = new Int32Array(256).map((_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? -306674912 ^ (c >>> 1) : c >>> 1; return c; });
  const crc = b => { let c = -1; for (const v of b) c = table[(c ^ v) & 255] ^ (c >>> 8); return (c ^ -1) >>> 0; };
  const chunk = (t, d) => { const n = Buffer.alloc(4); n.writeUInt32BE(d.length); const b = Buffer.concat([Buffer.from(t, "latin1"), d]), c = Buffer.alloc(4); c.writeUInt32BE(crc(b)); return Buffer.concat([n, b, c]); };
  const raw = Buffer.alloc((W + 1) * H); for (let y = 0; y < H; y++) { raw[y * (W + 1)] = 0; Buffer.from(out.buffer, y * W, W).copy(raw, y * (W + 1) + 1); }
  const hdr = Buffer.alloc(13); hdr.writeUInt32BE(W, 0); hdr.writeUInt32BE(H, 4); hdr[8] = 8; hdr[9] = 3;
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk("IHDR", hdr),
    chunk("PLTE", Buffer.from([0, 0, 0, 47, 22, 2, 255, 105, 46, 158, 171, 41])), chunk("tRNS", Buffer.from([0, 255, 255, 255])),
    chunk("IDAT", zlib.deflateSync(raw, { level: 9 })), chunk("IEND", Buffer.alloc(0))]);
}

module.exports = SannaDots;
