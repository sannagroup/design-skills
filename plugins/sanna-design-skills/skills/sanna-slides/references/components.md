# The kit's components

Everything here is in the kit (`assets/kit.html`). These are the parts you compose a slide from. The markup is the API; the composition is yours.

- [Writing a slide](#writing-a-slide)
- [Lists, indexes and markers](#lists-indexes-and-markers)
- [Panes: the split slide](#panes-the-split-slide)
- [Glyphs](#glyphs)
- [Mosaic fields](#mosaic-fields)
- [Team cards](#team-cards)
- [Lit words](#lit-words)
- [Construction frames](#construction-frames)
- [Photography](#photography)
- [Flate tiles: the product](#flate-tiles-the-product)
- [Drawings](#drawings)
- [Charts](#charts)
- [Motion attributes](#motion-attributes)
- [Changing the kit](#changing-the-kit)

## Writing a slide

A slides file holds one or more sections, each with its own scope class and, if needed, its own `<style>` and `<script>`:

```html
<style>
.s-proof .rows { display: grid; row-gap: 36px; }
</style>
<section class="slide s-proof" data-surface="paper" data-section="Kundene" aria-label="The sentence the slide says">
  <h2 class="title abs" style="left:96px; top:216px; width:998px; --d:100ms" data-words>Ink sentence. <span class="grey line">Grey sentence.</span></h2>
  <div class="rows abs" style="left:96px; top:480px; width:560px">…</div>
  <p class="meta abs" style="left:96px; top:880px; --d:1800ms" data-in="fade">Kilde: Sanna, oktober 2026.</p>
</section>
```

- Write slide CSS with the surface-aware variables, so it works on Paper and Night: `--fg`, `--body`, `--grey`, `--card`, `--inset`, `--line`, `--bg`.
- A slide's `<script>` runs before the kit's engine, so markup it writes still gets motion. Scope its queries to the slide (`.s-proof …`).
- Section attributes: `data-surface="paper|night"` (a `.pane` takes it too), `data-section` (the footer name), `data-example` (the «Eksempel» flag), `data-photo` (milk chrome over a full-bleed photo), `data-logo="off"`, `data-foot="off"`, `data-chrome="off"`, `data-fit` (equal app-card margins), `lang="en"` (one English slide in a Norwegian deck).

## Lists, indexes and markers

- Group items by space: a grid with a `row-gap` at least twice the gap inside an item. That is the default for agendas, reasons, steps and contact rows.
- `.ruled > *`: a hairline across the column with the item under it. Only for a list the reader scans across, like a spec sheet of label and value (the check counts these lines; keep them only there).
- `.idx`: mono 16 numbers for an index (01, 02 …).
- `.feats` (a grid of 3–6 items) and `.checks` (a short vertical list) hold the `.mk` check tile, 52 px, or `.mk.sm`, 32 px: `<span class="mk" data-icon="mk"></span>`. The marker sits *above* its item, on the column edge, never hanging left of it. If every item would get the same check, use no marker.
- `.reasons`: items grouped by space alone.
- `.dvh`: the divider header, the chapter number at y 216 across columns 1–5: `<div class="dvh" data-in="fade" style="--d:100ms"><p class="meta">02</p></div>`.
- `.cl-head`, `.cl-say`, `.cl-contact`: the split closing's text column; the team closing (`examples/07-closing.html`) uses `.cl-contact` alone. Set `--cl-b` on the section to move the contact's bottom edge onto a visual's bottom edge (default 896).
- `.tag-o`: a small orange square and a mono word, a status outside UI. It is the slide's orange.
- `data-icon`: `bolt`, `wordmark`, `dcheck`, `tickbox`, `receipt`, `check`, `mk`, `linkedin`. Nothing else: no icon packs.

## Panes: the split slide

A `.pane` is one side of a slide in the other surface, full height and edge to edge. It sets its own colour tokens, so whatever it holds (a drawing, a photo, a frame) takes them. Positions inside it are relative to the pane.

```html
<section class="slide s-cover" data-surface="paper" data-foot="off" …>
  <div class="pane" data-surface="night" style="left:1152px; right:0;">
    <svg data-drawing="tray-done" data-texture style="left:56px; top:254px; width:640px; --d:300ms"></svg>
  </div>
  <div class="abs" style="left:96px; bottom:96px; width:852px;">…the event line and the statement…</div>
</section>
```

- A cover often splits 60 and 40, at x 1152 (any proportion works); the pane is 768 × 1080. A mid-deck pane may be a half (from x 960). A photo fills it with `<div class="photo drift" style="inset:0">`.
- **Centring a drawing.** Its height *h* follows its width *w* and its box's proportions (`references/assets.md`; the hairlines are all 5 : 4, so *h* = 0.8 *w*). The box is centred at left (768 − *w*) ÷ 2, top (1080 − *h*) ÷ 2, but the ink is not centred in the box: subtract the ink's offset from that table (as a share of *w* and *h*). `tray-done` at 770 × 616: box at −1, 232; its ink sits 1 % right and 6 % low, so −1 − 8 = −9 and 232 − 37 = 195. Size a drawing by its ink, about 600 wide in a 40 % pane (at least 72 px from each pane edge), so the cover's one picture holds the pane: 770 for the trays, the calendar and the desks, about 860 for `receipt-stack`. The pane clips only the box's air. Then render and judge it by eye.
- The logo and footer follow the section's surface, so put the pane on the right, away from them, or turn the footer off.
- Text stays on the section's own surface. A pane holds a visual, not a second column of copy.
- A **mosaic pane** (`data-mosaic="sand|peach|green"`, no `data-surface`) is a Paper surface drawn with a glyph landscape; it centres its one child, so a white card needs only a width (see *Mosaic fields*).

## Glyphs

The glyph (▢ ▣ ▤ ▥ ▦ ▧ ▨ ▩ ■) is the square cell sanna.no draws with: on a drawing's texture (`data-texture`), in a photo resolving out of glyphs, as a glyph field or band, as counted cells, and in the mosaic fields below. The craft (density, tint, keeping text off it) is in `references/techniques.md`.

## Mosaic fields

sanna.no's glyph landscapes, as a surface. The kit picks the wide art or the tall one by the element's shape and paints the tint's colour under it, so a render without sanna.no still reads. Tint by meaning: **sand** calm, the default; **peach** people, a customer, the one thing that needs you; **green** done, included, verified, statsautorisert.

```html
<!-- a split pane (a cover, a closing, a mid-deck split): one white card, centred, or nothing -->
<div class="pane" data-mosaic="green" style="left:1152px; right:0;">
  <div class="app" data-in="rise" style="width:600px; --d:400ms">…app-bar, app-body…</div>
</div>

<!-- the band a white card stands on: it may bleed off the slide's edges (here right and bottom; footer off) -->
<div class="mosaic" data-tint="peach" style="left:972px; top:480px; width:948px; height:600px;">
  <div class="app" data-in="rise" style="width:720px; --d:400ms">…</div>
</div>

<!-- a Flate tile's inset, tinted: leave out its <img> -->
<div class="tile" style="left:972px; top:216px; width:852px; height:654px;"><div class="inset" data-tint="sand"><div class="app">…</div></div></div>
```

- Usually a split pane, the band under a white card (`.mosaic` or a tinted `.inset`), or a team card's frame. One field per slide reads calmest (the check hints when there are more).
- Never behind text: the check flags any text box that overlaps a field, except text inside the white card on it. Mind the footer: turn it off (`data-foot="off"`) when a field reaches the bottom corner.
- Not a drawing (lines on mosaic fight) and not a photo.
- A white card on a field gets sanna.no's soft shadow (`--lift`), arriving 150 ms after the card. That is the only shadow in a deck; the kit adds it, so never write one.

## Team cards

sanna.no/om-oss's card: a mosaic frame, a white card, the portrait, then the name over the role and, for the statsautoriserte, the green pill. The frame's tint says who: **green** statsautorisert (Truls and Hege, with the pill), **peach** a customer, **sand** everyone else.

```html
<figure class="tcard" data-tint="green" data-in="rise" style="left:826px; bottom:184px; width:400px; --d:500ms">
  <div class="tc-card"><div class="tc-photo"><img src="https://www.sanna.no/opco/team/hege.webp" alt="Hege, statsautorisert regnskapsfører i Sanna"></div>
    <figcaption class="tc-name"><div><p class="tc-n">Hege</p><p class="tc-r">Regnskap</p></div><span class="spill">Statsautorisert</span></figcaption></div>
</figure>
```

- `.tc-photo` is 383 px tall; set `height` on it for another shape (about 600 for a single quote card 616 wide).
- A row: up to three cards 400 wide, 24 px apart from column 6 (826, 1250, 1674), staggered 80 ms; the last may bleed off the right edge. Put a card without a pill last, so the bleed never cuts a pill.
- A customer: `data-tint="peach"`, the duotone `qs-{name}.webp`, the name in full and the role as on sanna.no. Beside it, the quote whole in a `.quote` block on column 6, its « hung with `<span class="hang">«</span>`.
- Real names and roles only (`references/assets.md`); the team goes by first name.

## Lit words

The closing words of a statement or a title's ink line, lit in orange: sanna.no's hero move.

```html
<p class="abs next" style="left:96px; top:480px; width:706px; --d:300ms; --lit:1900ms" data-in="rise">Neste steg: <span class="lit">et møte med regnskapsføreren din.</span></p>
```

- The words arrive in ink with their line and turn orange at `--lit` (default: the block's `--d` + 1.4 s), after everything else on the slide. Inside `data-words`, a `.lit` span (or an `<em>`) lights word by word.
- It is the slide's one orange thing, counted once however many lines it runs to. Two per deck at most (the check hints when there are more). Never inside a quote, never in the grey line.

## Construction frames

The glyph moment lives inside an element, never on a full-bleed image. The construction frame comes from the jobs card on sanna.no: a faint dot grid, dotted guides, a dotted frame with square corner handles and a mono file name.

```html
<figure class="cframe" data-label="beste-kollega.jpg" style="left:1264px; top:216px; width:560px; height:600px; --d:300ms">
  <div class="photo" data-glyph="reveal" data-tone="night" data-cell="4" data-src="https://www.sanna.no/opco/team/aurora.webp">
    <img src="https://www.sanna.no/opco/team/aurora.webp" alt="Aurora" crossorigin="anonymous"><canvas aria-hidden="true"></canvas></div>
</figure>
```

- The photo resolves out of glyphs and then rests as the photo: the glyphs are the arrival, not the picture.
- `data-tone` on a reveal matches the surface (`paper` or `night`); `data-pos` sets the focal point, like `object-position`.
- `--cf-pad` changes the 12 px inset of whatever the frame holds.

## Photography

Real, warm, golden-hour photos from sanna.no (`references/assets.md`).

- **Full bleed:** the photo fades in with a slow drift (`.drift`, 12 s), with no glyph effect. Set `data-photo` on the section for milk chrome. Text on it needs a scrim, the only gradient allowed: `linear-gradient(to top, rgb(26 18 13 / .94), rgb(26 18 13 / .72) 42%, rgb(26 18 13 / 0))`. See `examples/05-photo-statement.html`.
- **In a frame:** portraits and photos in a `.cframe` resolve out of glyphs (`data-glyph="reveal"`); the glyph portrait is there at t = 0 and the photo resolves out of it.
- Photos on the grid (`.cframe`, `.portrait`, team cards) carry a 1 px inset outline at 10 %, so a light photo keeps its edge on Paper; full-bleed and pane photos don't.
- **Edge to edge on one side:** a `.photo` box running off the slide's edge, with `.drift`.

## Flate tiles: the product

The product appears the way sanna.no shows it: a warm tile holding a glyph inset, with a white app card floating on it (`examples/02-app-card.html`).

- `.tile` > `.inset` (art: `https://www.sanna.no/opco/flate/inset-0…3.webp`, `panel-peach/sand/green.webp`; `.inset.wide` repeats it) > `.app` > `.app-bar` + `.app-body`.
- `data-fit` on the section (or one `.tile` or `.inset`) widens each card until its margin is equal on all four sides, and gives the cards on a slide one height. It sets the card's width, so don't write one on the card: size the tile (`width` and `height`) and the card follows. The tile's shape and the card's rows set the margin together: aim for about 100 px (`examples/02-app-card.html`: an 828 × 654 tile, a card of 5 rows). A tall card in a short tile gets a thin margin, a short card in a big tile floats small in a wide one: change the tile's height or the card's rows until it looks right.
- Inside the card: `.t1` / `.t2` (the two-tone heading), `.crow` check rows with `data-icon="dcheck"`, `.wrow` white rows with a 40 px `.itile`, `.wrow.flag` (the peach row), `.spill` (green pill) and `.spill.o` (orange tint), `.mini`, `.qb` / `.ab` chat bubbles, `.conf` confidence bars, `.tickbox`, `.btn`, `.av`, `.online`, `.sep`, `.krow`. UI type is 30 / 24 / 21 / 20 (`.t1`, `.r`, `.s`, `.xs`). Nothing under 20 px inside a card or tile.
- One moment per card, 3–5 rows. Highlight inside the UI (a peach row, a pill), never on top of it. No callout chips stuck on the card.
- `.tile.lead` is a peach tile with text and no orange. `.cap` holds a caption under the inset.

## Drawings

Hairlines and teardowns are long SVGs: never retype one. Put a placeholder in your slides file and `assemble.py` puts the drawing in:

```html
<svg data-drawing="tray-waiting" style="left:972px; top:216px; width:852px; --d:300ms"></svg>
```

- Give `left`, `top` and `width`; the height follows the drawing's proportions. The ink doesn't fill the box (`receipt-stack` carries the most air), so centre the ink: `references/assets.md` lists each hairline's offset, and *Panes* above shows the sum. Leave all three out to get the drawing's own box. `--d` is when it starts.
- The script sets the stroke unit (`--hl-sw`), so the lines keep the teardowns' weights at any size: outline 1.6 px, edge 1.1 px, crease 1 px on the slide, in full ink. It also times the accent (`--da`). Add `aria-label` to describe the drawing in the slide's words.
- Hairlines take `currentColor`: ink on Paper, milk on Night. Each part rises 6 units and fades in, 35 ms apart, back to front; the one orange accent lands last.
- **Glyph texture:** add `data-texture` to the placeholder and the drawing's solids are filled with faint glyph cells (▢ ▤ ▣ ■, 5 px on the slide), tone on tone, like an engraving's shading. Hairlines texture their silhouettes; teardowns texture plate tops lightly and sides densely, and leave peach and white faces and the orange flat. `data-texture="dense"` for a heavier tone. Use it on most drawings: it is where glyphs belong.
- Teardowns are drawn for Paper. Their labels sit on the grid in Geist, with hairline leaders that end on the plate's edge; the drawing's index in `references/assets.md` gives the label lines in its own box. Mark one that shows how Sanna works as a concept: «Konseptskisse, forenklet» in mono at the bottom left.
- The drawings and what each shows: `references/assets.md`. A new one: `references/drawing.md`.

## Charts

- **A number that is the slide:** `.display` or `.hero` with `data-count`, a short label beside it, a source line. Often the strongest chart is no chart.
- **Bar charts** (`.chart` > `.plot` > `i`): frosted bars (translucent, 3 px blur) lifted 8 px off the axis so the blur never smears it. Each bar's `height` is its value as a share of the plot. `.rule` is a gridline (its `top` in the chart), `.axis` the mono labels under the plot, `i.now` the one orange bar, `.tag` its value.
  ```html
  <div class="chart" style="left:96px; top:480px; width:998px; height:440px">
    <div class="rule" style="top:240px"><span class="meta">1 000</span></div>
    <div class="plot" style="height:440px"><i style="height:22%; --d:500ms" data-in="grow"></i><i style="height:48%; --d:570ms" data-in="grow"></i><i class="now" style="height:91%; --d:640ms" data-in="grow"></i></div>
    <div class="axis meta" style="top:460px"><span>2024</span><span>2025</span><span>2026</span></div>
  </div>
  ```
- **Meters:** `.track > i` with `--w`, 10 px high, in ink; `i.now` makes the one meter that matters orange.
- **Timeline:** one `.tl` line (2 px; `.tl.future` dashed) and, as its siblings (not inside it), one `.ms` milestone per point. Give each milestone the line's `top` and its own `left` on a column start, so its `.dot` sits on the line (`.dot.now` is the orange one). A milestone is 300 px wide; set `width` for longer text, and keep the last one's right edge inside 1824. Inside: the `.dot` first, then a `.meta` date and a `.r` heading. Everything takes the surface's colours, on Paper and Night.
  ```html
  <div class="tl" style="left:96px; top:640px; width:1728px; --d:300ms" data-in="draw"></div>
  <div class="ms" style="left:96px; top:640px; --d:500ms" data-in="rise"><div class="dot"></div><p class="meta">Januar 2027</p><p class="r">Årsoppgjøret starter</p></div>
  <div class="ms" style="left:680px; top:640px; --d:580ms" data-in="rise"><div class="dot now"></div><p class="meta">Mai 2027</p><p class="r">Skattemeldingen levert</p></div>
  ```
- Numbers count with `data-count`. Never put `data-count` on a year: it would count to «2 025».

## Motion attributes

| Attribute | Effect |
|---|---|
| `data-words` | Words rise out of a blur, 38 ms apart. An `<em>` or `.lit` word turns orange after landing (see *Lit words*). |
| `data-in="rise / lift / fade / pop / draw / grow"` + `style="--d:300ms"` | Arrivals: a block rises 24 px, a row lifts 12 px, `pop` scales from .95; `draw` and `grow` scale a line or bar from 0. `--dur` changes the length. |
| `data-count="2100"` | Counts up. `data-count="9.4"` shows 9,4 in Norwegian and 9.4 in English. `data-d`, `data-dur` time it. |
| `data-type="…"` | Types into a chat bubble (once per deck). |
| `data-glyph="reveal"` | A photo resolving out of glyphs, inside a `.cframe` only. |
| `.drift` | The slow 12 s push on a full-bleed photo. |

`?still` renders every slide's final frame; `prefers-reduced-motion` reduces everything to fades. The kit does both for every attribute above.

## Changing the kit

Glyph fields (`data-field`) and counted cells (`data-cells="waffle"`) are techniques (`references/techniques.md`). Glyph figures (`data-gfig`), glyph numerals and glyph pictures (`data-glyph="art"`) stay for older decks; the check hints when a glyph becomes the subject.

Change the kit inside one deck only when no part above can do the job, and say so when you deliver. Every component extends `Comp` (`reset`, `frame(t)` returning `false` when done, `final` for still and PDF). New motion is a new `data-in` keyframe on the one curve. Images read by a glyph renderer need `crossorigin="anonymous"`; sanna.no sends CORS headers. Test on the projector or TV you'll present on: Night must still read as chocolate.
