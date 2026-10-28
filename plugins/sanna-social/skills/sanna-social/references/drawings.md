# Making new drawings

When no drawing in the templates fits, draw a new one with `scripts/sanna-iso.js`. It is dependency-free and written for Sanna. It projects simple 3D shapes isometrically and returns an SVG string with one `<g>` per part, which the kit's hairline arrival animates. Require it from a small Node script (give `require` the helper's full path), write the SVG it returns to a file, and paste that SVG into the post.

```js
const SannaIso = require("/path/to/sanna-social/scripts/sanna-iso.js");   // Node; in a page: <script src="…/sanna-iso.js"> → window.SannaIso
const iso = SannaIso({ scale: 2 });                     // x runs down-right, y down-left, z up (the 2:1 view)
iso.box({ x: 0, y: 0, z: 0, w: 120, d: 80, h: 6, r: 8 });             // a rounded block: silhouette + front crease
for (let i = 0; i < 4; i++)                                             // four plates stacked 22 apart
  iso.plate({ x: 10, y: 10, z: 10 + i * 22, w: 100, d: 60, cls: i === 3 ? "sil hi" : "sil" });
iso.line([[110, 40, 76], [140, 40, 76]], { dash: true });               // a dashed leader
iso.group(() => {                                                       // several shapes, one part of the arrival
  iso.box({ x: 40, y: 30, z: 78, w: 12, d: 12, h: 4 });
  iso.outline({ x: 43, y: 33, z: 82, w: 6, d: 6, r: 3, accent: true }); // the one orange accent
});
const svg = iso.svg({ pad: 10, label: "Fire lag" });                    // "<svg class=\"hfig\" viewBox=…><g><g style=\"--i:0\">…"
require("fs").writeFileSync("figure.svg", svg);
// In a post: put the SVG on the grid and set the stroke width in viewBox units (1.5 px on the post).
// <svg class="hfig" … style="left:72px; top:488px; width:936px; height:620px; --d:300ms; --hl-sw:.25; --da:900ms">
```

- **Painting.** Parts are sorted back to front, so opaque fills hide whatever is behind them. Shapes must not intersect.
- **Classes.** `sil` is the default edge, `hi` the one bright highlight, `lo` dim, and `nf` no fill. Set `accent: true` on one shape only.
- **Stroke width.** Set `--hl-sw` to 1.5 × viewBox width ÷ box width.
- **Arrival.** Set `--da` to about parts × 35 ms + 450 ms; the accent fades in then, after the parts.

## How to draw well

1. One object, one idea.
2. Use rounded solids and single strokes (1.5 px on the post).
3. Use opaque plates filled with the surface, painted back to front.
4. Make the silhouette bright and the inner lines dim.
5. Put no text inside the drawing.
6. One orange accent part at most.
7. At rest, the drawing must hold up as a composition.

Render it, look at it at full size, and fix it before you use it.
