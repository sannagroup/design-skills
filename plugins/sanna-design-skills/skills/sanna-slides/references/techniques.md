# Techniques

Sanna's visual toolbox: glyphs, hairlines, drawings and Geist. Each entry is craft: what it is, when it shines, the values that make it look right, and the markup. None of them says where it goes on a slide; that is composition, and it is yours. Combine them freely (a drawing over a glyph band, a big number on a Night pane, a team card on a mosaic) as long as the essence in `SKILL.md` holds. Full markup and options are in `references/components.md`.

- [Type as the image](#type-as-the-image)
- [Hairline drawings](#hairline-drawings)
- [Teardowns](#teardowns)
- [Glyph texture](#glyph-texture)
- [Glyph fields and bands](#glyph-fields-and-bands)
- [Glyph resolve](#glyph-resolve)
- [Counted cells](#counted-cells)
- [Mosaic fields](#mosaic-fields)
- [Photography](#photography)
- [Cards](#cards)
- [Surfaces, panes and splits](#surfaces-panes-and-splits)
- [Quotes](#quotes)
- [Charts and lists](#charts-and-lists)
- [Motion](#motion)

## Type as the image

Geist at size carries a slide on its own; often the strongest picture is a sentence.

- **Statement** (`.statement`, 104 / 1.0): one thought, 2–3 lines, about 16 characters a line. Shines on covers, turns and closings. Anchor it to an edge of the frame so the empty space reads as intent.
- **Title pair** (`.title`, 76 / 1.04): an ink sentence and a `<span class="grey line">` grey sentence that finishes or qualifies it. The grey is the second voice, so the pair reads as one thought in two breaths. About 25 characters a line over 6 columns.
- **Big numbers:** `.display` (300 / .8) when the number *is* the slide, `.hero` (200) for a price or «Takk.», `.kpi` (104) and `.kpi-s` (64) in rows. Sizes from the scale keep numbers from looking like mistakes. Big type may hang left of its column by about 6 % of its size, so its stem, not its side bearing, sits on the line. Thousands with a space (`2&nbsp;100`).
- **Date lockup:** a `.event` line (22 px) over a statement: what and when, «Salgsmøte, oktober 2026», 24 px above it.
- **Lit words** (`.lit`): the closing words of a statement or a title's ink line arrive in ink and turn orange last (`--lit`, default the block's `--d` + 1.4 s). sanna.no's hero move, and the slide's one orange. Rare: two per deck at most, on the slide that matters most; most slides carry no orange at all, and that's fine. Never inside a quote or the grey line.
- Lines break on sense, not on width: shorten the copy before you widen the box. `text-wrap: balance` on short multi-line text.

## Hairline drawings

Isometric line drawings of real objects (a tray of post, a stack of receipts, a calendar, five desks): the metaphor made physical. Shine when the idea is a process or a state, and on covers.

- Drop in by placeholder: `<svg data-drawing="tray-waiting" data-texture style="left:…; top:…; width:…; --d:300ms"></svg>`. Give the width; the height follows (hairlines are 5 : 4).
- Weights hold at any size: outline 1.6 px, edge 1.1 px, crease 1 px, in full ink (`currentColor`: ink on Paper, milk on Night).
- Size by the ink, not the box: about 600 px of ink fills a 40 % pane. `references/assets.md` lists each drawing's ink offset for centring.
- One accent part in orange at most, landing last. Parts rise 6 units and fade, 35 ms apart, back to front.
- Draw a new object with `scripts/sanna-iso.js` (`references/drawing.md`) when the talk is about something the library lacks: a key, a lantern, a coffee machine.

## Teardowns

Exploded stacks of plates that show how something is built (`teardown-layers`, `teardown-app`, `teardown-receipt`, `teardown-price`). Shine for «how it works». Drawn for Paper, with peach and white faces.

- Labels sit beside the plates in Geist (`.h3` over `.body`), with the drawing's hairline leaders ending on the plate edges. `references/assets.md` gives the label lines in each drawing's own box; move them with the drawing.
- Mark a concept as one: «Konseptskisse, forenklet» in `.meta`.

## Glyph texture

`data-texture` fills a drawing's solids with faint glyph cells (▢ ▤ ▣ ■, 5 px on the slide), tone on tone, like an engraving's shading. `data-texture="dense"` for a heavier tone. Use it on most drawings: it is the quietest way glyphs enter a slide.

## Glyph fields and bands

A field of glyph cells as a surface or a band, rising from one edge in dithered density and falling off into the surface. It gives a slide atmosphere without a picture.

```html
<div class="field" data-field data-pattern="horizon" data-tone="whisperPaper" style="top:640px"><canvas></canvas></div>
```

- Patterns: `ridge` (a hill rising right), `horizon` (a low band across the bottom), `contour`, `columns` (a quiet bar chart), `drift` (sparse single glyphs), `rise`, `haze`, `dawn`. Place the box where the band should be (`left`, `top` or `inset`); it may bleed off the canvas.
- Tint: `data-tone="whisper"` on Night, `"whisperPaper"` on Paper: tone on tone, a few percent off the surface. The louder default tones are for photos, not fields.
- Density falls off toward the content; keep text on the empty side of the field, never over cells.
- Taste: a field is a surface, not decoration. One per slide, on a slide that is otherwise quiet (a statement, a number, a divider). Used on every slide, it becomes wallpaper and stops meaning anything. Never add `data-glint` (it loops).

## Glyph resolve

A photo or portrait resolving out of glyphs, inside a construction frame (`.cframe`: a dotted frame, corner handles, a mono file name). The glyph portrait is there from the first frame, and the photo resolves out of it, then rests as a photo.

```html
<figure class="cframe" data-label="hege.jpg" style="left:…; top:…; width:560px; height:600px; --d:300ms">
  <div class="photo" data-glyph="reveal" data-tone="paper" data-cell="4" data-src="https://www.sanna.no/opco/team/hege.webp">
    <img src="https://www.sanna.no/opco/team/hege.webp" alt="Hege" crossorigin="anonymous"><canvas aria-hidden="true"></canvas></div>
</figure>
```

`data-tone` matches the surface; `data-cell` 4–5 for a readable portrait; `data-pos` is the focal point.

## Counted cells

One glyph cell per thing, when the count is the point: 2 100 customers as 2 100 cells. `<div data-cells="waffle" data-n="2100" data-cols="60" data-lit="8" style="left:…; top:…; width:960px; height:560px"><canvas></canvas></div>`: the box is `data-cols` × `data-cell` (16 px) wide, and the lit cells are the orange, landing last. Shines when the quantity should feel large or small, not when it needs reading: pair it with the number in Geist. Never draw a chart's shape, a figure or a numeral out of glyphs: the glyph stays a unit, not the subject.

## Mosaic fields

sanna.no's glyph landscapes in three tints, tinted by meaning: **sand** calm, everyday; **peach** people, a customer, the one thing that needs you; **green** done, included, verified, statsautorisert.

- As a pane (`<div class="pane" data-mosaic="green">`), a band a white card stands on (`.mosaic` with `data-tint`, may bleed off the edge), a Flate tile's inset (`.inset data-tint`), or a team card's frame.
- A white card on a mosaic gets sanna.no's soft shadow from the kit (`--lift`), 150 ms after the card; it is the only shadow.
- Text goes on Paper, Night or inside the white card, never on the field: busy cells under words make both unreadable.
- Night is the calmer default for a pane; a mosaic is seasoning.

## Photography

Real, warm, golden-hour photos of our people, office and customers (`references/assets.md`).

- **Full bleed:** `.photo.drift` (a 12 s push), `data-photo` on the section for milk chrome, and the scrim under text, the one decorative gradient: `linear-gradient(to top, rgb(26 18 13 / .94), rgb(26 18 13 / .72) 42%, rgb(26 18 13 / 0))`. Shines at the emotional turn of a deck; once is enough.
- **On the grid:** a photo with the kit's radius and the 1 px inset outline at 10 % (`.portrait`, `.cframe`, team cards), so a light photo keeps its edge on Paper.
- **In a construction frame:** with glyph resolve (above).
- **Duotone:** the customers' `qs-*.webp` portraits; one tone per slide.
- **Edge to edge on one side:** a `.photo` box running off the canvas, or filling a pane (`inset:0`).

## Cards

- **Flate tile / app card:** the product the way sanna.no shows it: a warm `.tile`, a glyph `.inset`, a white `.app` card floating on it. Never a screenshot. `data-fit` sizes the card for equal margins (aim for about 100 px; size the tile, not the card). UI text 30 / 24 / 21 / 20 px, nothing under 20. One moment per card, 3–5 rows; the highlight inside the UI (a peach `.wrow.flag`, a pill), never stuck on top.
- **Status card:** a white `.app` card alone on a `.mosaic` band, a few rows with `dcheck` ticks and one pill. Shines for «it's done».
- **Team card** (`.tcard`): portrait, name over role, on a white card in a mosaic frame. Green + «Statsautorisert» pill for Truls and Hege, peach for a customer, sand for everyone else. Up to three in a row, 400 wide, 24 apart, staggered 80 ms; the last may bleed off the edge.

## Surfaces, panes and splits

- **Paper** (cream) for product, data and detail; **Night** (deep chocolate) for statements, photos and moments. Both carry the kit's faint top-light gradient; never add another.
- **Pane** (`.pane` with `data-surface` or `data-mosaic`): one side of a slide in the other surface, full height, at any proportion (40 %, half, a third). Whatever it holds takes its colours. Keep it on the side away from the logo and footer, or turn the footer off.
- A split is a strong move; vary its proportion and side across a deck so it never becomes a template.

## Quotes

Two ways, both valid:

- **Portrait in a construction frame** resolving out of glyphs, the words beside it at `.quote` (54 / 1.14).
- **Duotone as the field:** the customer's duotone large (a pane or a team card in a peach frame), the words on Paper beside it.

Either way the quote is verbatim, whole, with no orange and no highlight. Hang the opening « (`<span class="hang">«</span>`) so the text's edge stays on the column. A short quote can run at 104 as a statement.

## Charts and lists

- **Bar chart** (`.chart > .plot > i`): frosted bars (translucent, 3 px blur) lifted 8 px off the axis; one `i.now` in orange.
- **Meters** (`.track > i`, 10 px high), **timelines** (`.tl` + `.ms` milestones, `.dot.now`), **counters** (`data-count`), **steps** (`.kpi-s` numbers over `.h3`).
- **Lists** grouped by space: the gap between items at least twice the gap inside one. A hairline only where the reader scans across (a spec sheet, a table).
- A source line (`.meta`) about 32 px under the figure it sources.

## Motion

One curve, `cubic-bezier(.22, 1, .36, 1)` (`--ease`); no bounce, no overshoot, nothing loops. Motion explains, then rests.

- **Rise** (`data-in="rise"`, 24 px) for blocks, **lift** (12 px) for rows, **fade** for metadata, **pop** (from .95) for small UI, **draw** / **grow** for lines and bars.
- **Words** (`data-words`): rise out of a blur, 38 ms apart. **Counters** (`data-count`). **Drawings assembling** part by part. **Glyph resolve** for framed photos. **Lit words** lighting last.
- Choreography: title first (about 100 ms), its container next (250–600 ms), rows 70–80 ms apart, the proof and the orange last (1.3–2.3 s). The slide reads within 2.5 s. Between slides a 0.3 s cross-fade.
