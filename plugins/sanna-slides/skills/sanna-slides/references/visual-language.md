# Visual language and parts

Everything here is in the kit (`assets/kit.html`) or included in the layouts (`templates/`). Nothing needs another skill.

- [Glyph fields](#glyph-fields)
- [Construction frames and glyph figures](#construction-frames-and-glyph-figures)
- [Photography and people](#photography-and-people)
- [Product moments: Flate tiles](#product-moments-flate-tiles)
- [Hairline drawings](#hairline-drawings)
- [Teardown drawings](#teardown-drawings)
- [Glyph charts](#glyph-charts)
- [Motion](#motion)
- [Changing the kit](#changing-the-kit)

## Glyph fields

`<div class="field" data-field data-pattern="rise" data-tone="whisper|whisperPaper" data-cell="7"><canvas></canvas></div>` fills a slide with a tone-on-tone glyph pattern that builds in from one edge and rests.

Patterns:
- **In the layouts:** `rise` (`01b-cover-field`) and `dawn` (`03-cover-dawn`, `90-closing-thanks`). `dawn` is a soft light over a fine horizon, with one orange stretch of horizon line.
- **In the kit, but in no layout** (not reviewed in v4; render and look before you use one): `ridge` (also the fallback for an unknown name), `horizon`, `contour`, `columns`, `drift`, and `haze` (a fine horizon that collides with a cover's event line, so keep it for statements).

Use fields sparingly: on statements, dividers and the occasional cover. `data-glint` exists in the engine for old decks: never use it, because nothing loops. They are never behind text at full strength, and there are never two field slides in a row.

**Glyph rasters (`data-ht`)** are a smaller, placed relative of the field: an absolutely positioned box (left, top, width, height in its style) filled with dithered glyph cells in the slide's ink or milk, built in once from the left.
- `data-ht="right-top"`: dense at the right edge and the top (a divider on Night, columns 7–12).
- `data-ht="right"`: a strip along the right edge (a statement slide).
- `data-ht="numeral" data-numeral="02"`: the digits drawn in glyph cells (a numbered divider).
- Options: `data-cell` (px, default 9), `data-a0` / `data-a1` (lightest and densest alpha), `data-dur`, `data-d` (delay, ms). The dividers and the horizon statement (`11-divider-contour`, `12b-divider-number-glyph`, `20-statement-horizon`) use them.

## Construction frames and glyph figures

The glyph moment lives inside an **element**, never on a full-bleed image. It comes from the jobs card on sanna.no: a faint dot grid, dotted guide lines, a dotted frame with square corner handles, and a mono file name.

```html
<figure class="cframe" data-label="beste-kollega.jpg" style="left:1256px; top:184px; width:544px; height:600px; --d:300ms">
  <!-- a photo that resolves out of glyphs: -->
  <div class="photo" data-glyph="reveal" data-tone="paper" data-cell="5" data-src="https://www.sanna.no/opco/team/aurora.webp">
    <img src="https://www.sanna.no/opco/team/aurora.webp" alt="Aurora" crossorigin="anonymous"><canvas></canvas></div>
  <!-- …or a glyph figure (person, receipt, stack, bars, calendar, house, chat): -->
  <!-- <div class="cf-body" data-gfig="person"></div> -->
</figure>
```

Glyph figures are drawn in ink on Paper and milk on Night, with one orange cell that lands last. **The default cover is a construction frame with a glyph figure.**

## Photography and people

Photos are real, warm and golden-hour. Full-bleed photos fade in with a slow drift (`.drift`), with no glyph effect. Portraits and photos in a construction frame resolve out of glyphs (`data-glyph="reveal"`).

## Product moments: Flate tiles

The product is shown the way sanna.no shows it: **a warm tile holding a glyph inset, with a white app card floating on it**. It is never a screenshot and never UI drawn straight onto the slide.

- `.tile` > `.inset` (sanna.no art: `https://www.sanna.no/opco/flate/inset-0…3.webp`, `panel-peach/sand/green.webp`) > `.app` > `.app-bar` + `.app-body`.
- Put **`data-fit` on the `<section>`** (or on one `.tile` or `.inset`). The kit then widens every card until its margin is equal on all four sides, and stretches the cards on a slide to one height.
- Inside the card:
  - a two-tone heading (`.t1`, `.t2`);
  - check rows (`.crow` with `data-icon="dcheck"`);
  - white rows (`.wrow` with a tinted 40 px icon tile);
  - pills (`.spill`, green; `.spill.o`, orange tint);
  - minis, bubbles (`.qb`, `.ab`), confidence bars and tick boxes.
- One moment per card, 3–5 rows. Highlight inside the UI (a peach row, a pill), never on top of it.
- A status tag outside UI is `.tag-o`: a small orange square plus a mono word, and it counts as the slide's orange.
- Example data only: Fjordlys Rådgivning AS, Fjord Kaffebar AS, the accountant Ingrid Hansen, the customer Kari. The inbox tabs are «Til deg 3 · Hos oss 2 · Ferdig 14».

## Hairline drawings

Isometric line drawings of real objects: receipts, a letter tray, a desk calendar, five desks. They are drawn as inline SVG in single strokes, on rounded solids, with no fills except the ground colour (for hiding what's behind). One part can carry the orange accent (`data-accent`).

Mark the drawing up as `<svg class="hfig">` with one `<g style="--i:n">` per part. On arrival each part rises 6 units and fades in, 35 ms apart, back to front, and the accent arrives last. Lines take `currentColor`, so one drawing works on both surfaces (ink on Paper, milk on Night). The finished drawings are in the layouts: `04-cover-hairline`, `48-hairline-explainer`, `58-hairline-month`, `67-hairline-week` and `96-closing-hairline`.

## Teardown drawings

Exploded isometric stacks of thin plates explain how something is built:
- Sanna in four layers (`49-teardown-layers`);
- the app card, layer by layer (`49b-teardown-app`);
- a receipt's journey in five stations (`49c-teardown-receipt`);
- the fixed price as stacked slabs (`50b-teardown-price`).

Fine dark linework on Paper, plate fills from the paper tokens (peach for people), one small orange detail at most. Labels in Geist sit on the grid, with hairline leaders that end on the plate's edge. Motion is smooth: plates separate (or come together), then the labels fade in. When a drawing shows how Sanna works, mark it as a concept («Konseptskisse, forenklet») in mono at the bottom left.

## Glyph charts

Charts drawn in glyph cells, built cell by cell:
- the waffle (one cell per company, the newest eight in orange, last): `32-number-waffle`;
- the year heatmap (52 weeks × 7 days): `39-glyph-heatmap`;
- stacked glyph bars (one cell per ten companies): `39b-glyph-bars`.

They are in the kit and are tone-on-tone with one orange. Use `data-cells`; the older `data-waffle` is kept only for v3 decks.
- `data-cells="waffle"` takes `data-n`, `data-cols` and `data-lit`.
- `data-cells="bars"` takes `data-values`, `data-per` and `data-labels`.
- A bare `data-cells` takes a custom chart through `el.cellData`.

The bento's dots and squares (`data-bdots`, `data-bsquares`, `class="bento"`) are in the kit too (`63-bento-glance`).

## Motion

- **Every motion has a job:** reading order, explanation (rows checked, numbers adding up, plates separating), or arrival (a drawing assembling, a photo resolving inside its frame).
- **One curve:** `cubic-bezier(.22, 1, .36, 1)`. No bounce, no overshoot, nothing flies across the slide. Blocks rise 24 px and rows lift 12 px.
- **Choreography:** the title first (100 ms), then the container (250–600), then the rows (70–80 ms apart), then the proof and the orange last (1.3–2.3 s). The slide is readable within 2.5 s.
- **Nothing loops.** Fields and drawings build in and rest.
- **Between slides:** a 0.5 s cross-fade. Going back replays the slide.

| Attribute | Effect |
|---|---|
| `data-words` | Words rise out of a blur, 38 ms apart; `<em>` words turn orange after landing (once per deck at most) |
| `data-in="rise / lift / fade / pop / draw / grow"` + `style="--d:300ms"` | Basic arrivals |
| `data-count="2100"` | Counts up. Decimals work too: `data-count="9.4"` shows 9,4 in Norwegian and 9.4 in English. |
| `data-type="…"` | Types into a chat bubble (once per deck) |
| `data-field` | Glyph field |
| `data-glyph="reveal"` | Photo resolving out of glyphs (inside a `.cframe` only) |
| `data-glyph="art"` | Image drawn as glyphs |
| `data-gfig` | Glyph figure |
| `data-fit` | Equal app-card margins |
| `data-ht` | Ordered glyph raster: `right-top`, `right`, or `numeral` with `data-numeral` |
| `data-cells` | Glyph charts: `waffle`, `bars`, or a custom chart |
| `.drift` | Slow 12 s push on full-bleed photos |

`?still` renders the final frame of every slide; `prefers-reduced-motion` reduces everything to fades.

## Changing the kit

A deck's kit is copied from `assets/kit.html` by `scripts/assemble.py`. Each slide's `<style>` and `<script>` go with it, right before or after its `<section>`. Change the kit inside one deck only when no layout or part can do the job, and say so when you deliver.
- Every component extends `Comp` (`reset`, `frame(t)` returning `false` when done, `final` for still and PDF).
- New motion is a new `data-in` keyframe that follows *Motion* above.
- Images read by a glyph renderer need `crossorigin="anonymous"`; sanna.no sends CORS headers.
- Test on the projector or TV you'll present on: Night must still read as chocolate.
