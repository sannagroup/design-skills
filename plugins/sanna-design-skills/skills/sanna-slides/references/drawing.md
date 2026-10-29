# Drawing a new hairline

The nine drawings in `assets/drawings/` are a start, not a limit. When the person asks for an object («tegn en kaffekopp», a laptop, a key, a mailbox), or none of the nine carries the idea, draw a new one with `scripts/sanna-iso.js`. It is Sanna's own helper, with no dependencies. It projects simple 3D shapes isometrically and returns one plain SVG string with one `<g>` per part, which the kit's hairline arrival animates.

## How to draw well

1. One object, one idea. A real object the audience knows: a receipt, a tray, a calendar, a desk. Build it from rounded boxes, thin plates, outlines and lines; a round thing (a cup, a coin, a cake) is a box with `w` = `d` and `r` = half of it, and the helper samples it smoothly. Simplify until it reads at a glance.
2. Rounded solids, single strokes in full ink: ink on Paper, milk on Night (lines take `currentColor`).
3. Opaque plates filled with the ground colour, painted back to front.
4. The teardowns' weights: the silhouette heaviest (1.6 px on the slide), edges 1.1 px, inner creases and guides 1 px.
5. No vertical corner lines on rounded solids.
6. No text inside the drawing. Labels sit on the grid outside it, with hairline leaders.
7. One accent part at most (`data-accent`), in orange.
8. At rest, the drawing must hold up as a composition, not a flat row.

## The helper

Write a small script next to your deck. `require` resolves a relative path from the script's own folder, not from where you run it, so load the helper by its absolute path. Pass the skill folder in an environment variable and the same script runs anywhere:

```js
const SannaIso = require(process.env.SKILL + "/scripts/sanna-iso.js");   // run as: SKILL=/abs/path/to/sanna-slides node kaffemaskin.js > kaffemaskin.svg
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

`scripts/example-calendar.js` redraws `assets/drawings/calendar-month.svg`; read it as a worked example. It sits next to the helper, so `node <skill>/scripts/example-calendar.js > calendar.svg` works from any folder. (In a page, `<script src="…/sanna-iso.js">` defines `window.SannaIso` instead.)

- **Painting.** Parts are sorted back to front, so opaque fills hide whatever is behind them. Shapes must not intersect.
- **What hides what.** In this view the nearest corner sits on the drawing's centre line, and roofs and overhangs cover what is under them. Put the part that matters (a flame, a key's bit, the accent) off the centre line or above the overhang, and check it at full size.
- **Classes** set the weight. `sil` is an outline (1.6 px; the surface that `data-texture` fills), `sil hi` the one part that should read first (`hi` alone is an outline left untextured), `lo` a crease or guide (1 px), no class an edge (1.1 px), and `nf` no fill. Set `accent: true` on one shape only.
- **Stroke and arrival** are set by `assemble.py`: the weights hold at any size, and the accent lands after the parts.

## Using it

Write the helper's output to a file next to your slides file and drop it in by path; that is all:

```
SKILL=/abs/path/to/sanna-slides node kaffemaskin.js > kaffemaskin.svg
<svg data-drawing="kaffemaskin.svg" data-texture style="left:160px; top:240px; width:640px" aria-label="En kaffemaskin"></svg>
```

`assemble.py` sets the stroke (`--hl-sw`) and the accent's timing (`--da`, from the number of parts) unless the file's `<svg>` sets them. A one-line `@drawing` comment at the top of the file (as in `assets/drawings/`) is optional: its `box` is used only when the placeholder gives no size. Lines take the surface's colour, so one drawing works on Paper and in a Night pane.

**Look at it alone first.** Put the placeholder on a one-slide fragment, large and centred, assemble and render it, and judge it at full size on the surface you'll use. Then place it in the deck.

## Beyond boxes and plates

The helper extrudes rounded rectangles. Everything else is a polyline you compute yourself:
- **A custom outline** (a key, a leaf, a speech bubble): `iso.line(points, { cls: "sil" })` with the last point equal to the first; it fills with the ground colour like a plate. For thickness, draw it twice, a little apart in z, and join the two at the silhouette's ends.
- **A circle on a vertical face** (a dial, a button): sample points around it in the face's plane, for example `[x, y0 + r·cos a, z0 + r·sin a]` on a face at constant x.
- **Holes you can see through:** draw the rim as a line, and paint what is behind it first.
- **One accent is one part.** Put every orange shape inside one `iso.group()`; separate orange paths count as separate orange things.
