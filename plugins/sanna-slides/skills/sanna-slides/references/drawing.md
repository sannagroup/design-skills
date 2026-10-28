# Making new drawings

When no hairline or teardown drawing in the layouts fits, draw a new one with `scripts/sanna-iso.js`. It is Sanna's own helper, written from scratch, with no dependencies. It projects simple 3D shapes isometrically and returns one plain SVG string with one `<g>` per part, which the kit's hairline arrival animates.

## How to draw well

1. One object, one idea.
2. Rounded solids, single strokes: 1.5 px on the slide, ink on Paper and milk on Night (lines take `currentColor`).
3. Opaque plates filled with the ground colour, painted back to front.
4. The silhouette is bright and inner creases are dim.
5. No vertical corner lines on rounded solids.
6. No text inside the drawing; labels sit on the grid outside it, with hairline leaders.
7. One accent part at most (`data-accent`), in orange.
8. At rest, the drawing must hold up as a composition, not a flat row.

## The helper

Write a small script next to your deck and load the helper by its path (in Node with `require`, or in a page with `<script src="…/sanna-iso.js">`, which defines `window.SannaIso`):

```js
const SannaIso = require("./scripts/sanna-iso.js");                    // the path to this skill's scripts/sanna-iso.js
const iso = SannaIso({ scale: 2 });                                     // x runs down-right, y down-left, z up (the 2:1 view)
iso.box({ x: 0, y: 0, z: 0, w: 120, d: 80, h: 6, r: 8 });               // a rounded block: silhouette + front crease
for (let i = 0; i < 4; i++)                                             // four plates stacked 22 apart
  iso.plate({ x: 10, y: 10, z: 10 + i * 22, w: 100, d: 60, cls: i === 3 ? "sil hi" : "sil" });
iso.line([[110, 40, 76], [140, 40, 76]], { dash: true });               // a dashed leader
iso.group(() => {                                                       // several shapes, one part of the arrival
  iso.box({ x: 40, y: 30, z: 78, w: 12, d: 12, h: 4 });
  iso.outline({ x: 43, y: 33, z: 82, w: 6, d: 6, r: 3, accent: true }); // the one orange accent
});
const svg = iso.svg({ pad: 10, label: "Fire lag" });                    // '<svg class="hfig" viewBox=…><g><g style="--i:0">…'
process.stdout.write(svg + "\n");
```

`scripts/example-calendar.js` redraws the month calendar from `58-hairline-month`: `node scripts/example-calendar.js > calendar.svg`.

- **Painting.** Parts are sorted back to front, so opaque fills hide whatever is behind them. Shapes must not intersect.
- **Classes.** `sil` is the default edge, `hi` the one bright highlight, `lo` dim, and `nf` no fill. Set `accent: true` on one shape only.
- **On the slide.** Put the SVG on the grid like the hairline layouts do, for example `<svg class="hfig" … style="left:972px; top:184px; width:828px; height:662px; --d:300ms; --hl-sw:.5; --da:900ms">`.
- **Stroke width.** `--hl-sw` is the stroke width in viewBox units: 1.5 × viewBox width ÷ box width.
- **Arrival.** `--da` is when the accent fades in, after the parts: about parts × 35 ms + 450 ms.

Render it, look at it at full size, and fix it before you use it.
