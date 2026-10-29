# Hairline drawings

- [Placing a drawing](#placing-a-drawing)
- [The library](#the-library)
- [Labels on a teardown](#labels-on-a-teardown)
- [Drawing a new one](#drawing-a-new-one)
- [How to draw well](#how-to-draw-well)

Hairline drawings are isometric line drawings of real objects. Lines take the post's ink, plates are filled with the surface, and each part assembles on arrival. One part is the orange accent, and it lands last. The library's figures are long SVGs, so they live as files in `assets/drawings/`: place them, don't retype them. The library is a start, not a limit; when it doesn't carry the idea, [draw a new one](#drawing-a-new-one).

## Placing a drawing

Write an empty placeholder where the drawing goes. `scripts/new_post.py` replaces it with the drawing, at the build or at `--edit`.

```html
<svg data-drawing="receipt-stack" style="left:-200px; top:37px; width:1625px; --d:300ms; --da:1300ms"></svg>
```

- **`width` is required.** The script works out the height from the drawing's proportions and the line weight (`--hl-sw`) from its natural stroke, so lines stay about 1.5–2 px at any size.
- **`--d`** is when the parts start to assemble. **`--da`** is when the orange accent lands, counted from `--d`. Aim for the accent at 1600 ms (`--d:300ms; --da:1300ms`).
- An `aria-label` on the placeholder replaces the drawing's own label. Write it in the post's language.
- Set `height` or `--hl-sw` yourself only to override the script.
- Run `python3 scripts/new_post.py --drawings` to list them with their proportions.
- **`data-texture`** on the placeholder fills the drawing's surfaces with glyph cells, tone on tone (`"dense"` for a heavier tone). Use it on most drawings: it is where glyphs belong in a post.
- Lines are full ink in the teardowns' three weights (outline 1.6 px, edge 1.1, crease 1), so hairlines and teardowns read as one family.

**Composition.** A drawing is the picture. Let it be big: bleed it off the canvas edge, or let it fill the content area. The check exempts the sides a drawing bleeds off; a drawing that stops in the margin is flagged. Put it on the grid by its ink, not its box: the SVG box has air around the lines, so check the render and nudge until the drawn edges sit on a column edge or a zone line. Keep it clear of text. A drawing that holds the orange accent is the post's one orange thing; nothing else on the post is orange.

## The library

Each works on Paper and on Night unless the note says otherwise. «Poster» means the parts that are there at t=0, so the first frame is already a picture.

| Name | What it shows | W : H | The orange | Poster at t=0 | A placement that has worked |
|---|---|---|---|---|---|
| `receipt-stack` | A stack of receipts settling into a neat pile | 1.25 | A stamp on the top sheet | The bottom three sheets | Night bookend, bled: left −200, top 37, width 1625 |
| `receipt` | One long receipt, lying flat | 1.90 | The total line | The paper | Night cover, left 108, top 640, width 900 |
| `letter-tray` | A letter tray where everything is filed | 1.25 | One tab | The tray | Night close, left 211, top 323, width 877 |
| `desks-hiring` | A row of desks: five in use, three dashed and waiting for new colleagues | 1.67 | The next desk | The desks in use | Paper, under the logo: left 72, top 200, width 936 |
| `four-day-week` | Five desks, Monday to Friday; Friday's stands empty | 1.25 | Friday's desk top | All of it (brighter lines, made for Night) | Night, left −75, top 471, width 1128 |
| `shopfront` | A small shopfront with the door open | 1.04 | The open door | The ground slab | Night cover, left 297, top 575, width 696 |
| `breakfast-table` | A breakfast table with six cups; one is yours | 1.51 | The coffee in your cup | The table | Paper, left 64, top 430 (feed) or 710 (story), width 952 |
| `candle` | A lit candle in a holder | 0.57 | The flame | The dish | Night, right half: left 578, top 180, width 403; centred in a split bookend's pane: left 412, top 46, width 256 |
| `five-plates` | A teardown of five plates (what a fixed price includes) | 0.68 | A ring on the top plate | The closed stack | Paper, left 59.5, top 475.5, width 456, labels right |
| `four-layers` | Sanna in four layers: you, your accountant, automation, bank and systems | 0.73 | A dot on the top plate | The closed stack | Paper, left 72, top 489, width 538, labels right |
| `partner-layers` | A partner's plate at the bottom, Sanna's on top, three transactions rising between | 0.64 | The highest transaction | The closed stack | Paper, left 72, top 449, width 500, labels right |

The last three explode: the plates slide apart from a closed stack (`data-explode`, kept by the script). `four-layers` keeps its own times for its leaders and dot (1300–1600 ms), so give it `--d:300ms`.

## Labels on a teardown

The labels are HTML on the grid, not text inside the drawing. Each label is an `.h3` with a `.body` line under it, on column 8 (x 632, 376 wide). Leaders are 1 px ink lines with a small dot on the plate; they end 22 px before the label. Each label lifts in as its plate lands, between about 1000 and 1500 ms, in the order the plates settle.

Where the plates sit, as a share of the drawing's height (top to bottom):

| Drawing | Plate lines | Leaders |
|---|---|---|
| `five-plates` | 22.0 · 37.5 · 53.0 · 68.4 · 84.0 % | HTML, from the box's right edge |
| `four-layers` | label tops at 9.2 · 32.9 · 56.8 · 80.6 % | Drawn inside the SVG, ending at its right edge |
| `partner-layers` | 20.1 · 61.8 · 84.6 % (Sanna, the transactions, the partner) | HTML |

`examples/carousel-launch.html` (frame 2) shows the label and leader CSS.

## Drawing a new one

When the person asks for an object («tegn en kaffekopp», a laptop, a key), when a season needs one (an ice cream for 17. mai, a deck chair for summer, in ink with one orange accent, never a flag), or when none of the library carries the idea, draw a new figure with `scripts/sanna-iso.js`. It is dependency-free and written for Sanna. It projects simple 3D shapes isometrically and returns an SVG string with one `<g>` per part, which the kit's hairline arrival animates. Require it from a small Node script (give `require` the helper's full path), write the SVG to a file next to your fragments, and place it by path, like a library drawing: `<svg data-drawing="kaffemaskin.svg" data-texture style="left:…; top:…; width:…"></svg>`. The script sizes it and sets its stroke and accent timing.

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
// In a post: <svg data-drawing="figure.svg" data-texture style="left:72px; top:488px; width:936px; --d:300ms"></svg>
```

- **Painting.** Parts are sorted back to front, so opaque fills hide whatever is behind them. Shapes must not intersect.
- **Classes.** `sil` is the default edge, `hi` the one bright highlight, `lo` dim, `nf` no fill and `dash` dashed. Set `accent: true` on one shape only.
- **Stroke and arrival** are set by `new_post.py`. Put `data-poster` on one part (`<g data-poster>`) to have it there at t=0.
- **Beyond boxes and plates.** A custom outline (a key, a leaf) is `iso.line(points, { cls: "sil" })` closed on its first point; it fills like a plate. A round solid (a cup, a cake) is `iso.box` with `w` = `d` and `r` = half of it, sampled smoothly; a circle on a vertical face is points sampled in that face's plane. Keep every orange shape in one `iso.group()`: separate orange paths count as separate orange things.
- **Look at it alone first:** one post with only the drawing, large, on the surface you'll use. Then place it.
- **Keep it.** A new figure that works can become a library drawing: save it in `assets/drawings/` with `data-stroke` (its line weight in px) and a default `style="--d:…; --da:…"`, and add a row above.

## How to draw well

1. One object, one idea, built from rounded boxes, thin plates, outlines and lines. Simplify until it reads at a glance.
2. Use rounded solids and single strokes; the kit sets the weights.
3. Use opaque plates filled with the surface, painted back to front.
4. Make the silhouette bright and the inner lines dim.
5. Put no text inside the drawing.
6. One orange accent part at most.
7. At rest, the drawing must hold up as a composition.

Render it, look at it at full size, and fix it before you use it.
