# Techniques: Sanna's toolbox

Each technique here is craft: what it is, when it shines, the values that make it look right, and the markup. None of them says where it goes on the post; that is composition, and it is yours. Combine them freely (a drawing over a glyph band, a big number beside a team card, a quote under a duotone) as long as the essence in SKILL.md holds. Component markup in full is in `parts.md`, drawings in `drawings.md`, timings in `motion.md`.

The current brand, in four words: **Geist, hairlines, glyphs, drawings.** Social sizes are on the 1080 canvas, which a phone shows at about a third.

- [Type as the image](#type-as-the-image)
- [Hairline drawings and teardowns](#hairline-drawings-and-teardowns)
- [Glyphs](#glyphs)
- [Mosaic fields](#mosaic-fields)
- [Photography](#photography)
- [Cards](#cards)
- [Surfaces and splits](#surfaces-and-splits)
- [Quotes, two ways](#quotes-two-ways)
- [Charts, counters and lists](#charts-counters-and-lists)
- [The orange mark](#the-orange-mark)
- [Motion vocabulary](#motion-vocabulary)
- [The grid](#the-grid)

## Type as the image

When the sentence is strong, type alone beats any picture. Geist 500 for the ink, 400 for the grey, size and grey carrying the hierarchy.

- **When type is the picture,** the main statement or title is there at t=0: no `data-words`, no `data-in`, so the thumbnail is never empty. Let the smaller parts (an event line, a source, a lit word) carry the arrival.
- **Statement** (`.statement`, 88 / 1.0): the post's one sentence. Two or three lines, about 20 characters a line. Shines on covers, photo posts, closings and greetings.
- **Title pair** (`.title`, 64 / 1.04): `Ink sentence. <span class="grey line">Grey sentence.</span>`. The grey half finishes or qualifies the ink half; it is the second voice, never a subtitle. About 30 characters a line.
- **Big number** (`.display` 300, `.kpi` 120, `.kpi-s` 72, with `.unit` and `.num`): a number that is the post. Set it in type, still at t=0, so the thumbnail reads it. A space as the thousands separator (`2&nbsp;100`). Give it what it counts in `.lead` close under it, and a mono source line.
- **Date lockup:** the day as a number (`.kpi` or `.display`), the month and weekday beside or under it in `.h3` and `.meta`, the tops aligned to the figure's cap height. Shines on deadlines and invitations. A date never counts up.
- **Lit words** (`<span class="lit">`): the closing words of a statement or a title's ink line arrive in ink and turn orange last, sanna.no's hero move. One way among several, not the default: a statement in ink and grey with no orange is often stronger. Never in a quote or the grey line.
- **Event line** (`.event`, Geist 28) above a statement, 28 px of air between: what, when, where.
- Fit before you shrink. If the copy doesn't fit three lines, cut it or make a carousel; never go under 22 px.

## Hairline drawings and teardowns

Isometric line drawings of real objects: full ink lines in three weights (outline 1.6 px, edge 1.1, crease 1), plates filled with the surface, one part as the orange accent landing last. Eleven are in `assets/drawings/`; draw new ones with `scripts/sanna-iso.js` (`drawings.md`).

- **When it shines:** an object carries the idea (a receipt, a candle, a desk waiting), a season, a product idea with no screen.
- **Values:** `<svg data-drawing="name" data-texture style="left; top; width; --d:300ms; --da:1300ms"></svg>`. Width is all it needs; lines stay 1.5–2 px at any size. Let it be big: half the canvas or more, bled off an edge, or centred in a pane with air on all sides. A small drawing in a corner reads as clip-art.
- **Bleeding a library drawing:** the placements in `drawings.md` sit inside the frame. To bleed one, raise its width by a third or more and move `left` negative (or let `left + width` pass the canvas width) until the ink, not just the box, runs off the edge; keep the accent inside the frame. Check the render: the box has air around the lines.
- **Poster:** the ground or the closed stack is there at t=0 (`data-poster`), the rest assembles, the accent lands at 1600.
- **Teardowns** (`five-plates`, `four-layers`, `partner-layers`): plates slide apart from the closed stack (`data-explode`). Labels are HTML on the grid: an `.h3` over a `.body` line, leaders 1 px ink with a 6 px dot on the plate, ending 22 px before the label; each label lifts in as its plate lands (1000–1500 ms). Shines when the post explains what is included.

## Glyphs

sanna.no's cells (▢ ▣ ▤ ▥ ▦ ▧ ▨ ▩ ■) are the brand's texture. Four ways to use them:

- **Texture on a drawing** (`data-texture`, `"dense"` for heavier): faint cells in the drawing's solids, tone on tone, like an engraving's shading. Use it on most drawings.
- **A glyph field as a surface or a band** (`<div class="field" data-field data-pattern="horizon" data-cell="12" style="left:0; right:0; top:640px; bottom:0"></div>`): there at t=0 in a lighter form, its detail settling over 2.2 s, then resting. Patterns: `horizon` (a landscape whose ridge runs about a third down its box; size the box to where the land should be), `rise` (density from the right edge), `contour`, `columns`, `drift` (sparse single cells). `data-tone="whisper"` (Night) or `"whisperPaper"` (Paper) for a quieter field; the default tone is the surface's. `data-fade="top|left|…"` fades it toward the words. Cells 9–12 px. **Craft:** let it fall off into the surface, keep the words on the plain part, one field per post. It becomes wallpaper when it covers more than half the post, sits behind text, or competes with a drawing or a photo.
- **Glyph resolve:** a photo or portrait resolving out of glyphs in a construction frame (`data-glyph="reveal"`). The glyph portrait is the poster at t=0; the photo resolves from `data-d`. See [Quotes](#quotes-two-ways) and `parts.md`.
- **Glyph cells as a counted quantity** (`data-cells="waffle" data-n="48" data-cols="12" data-cell="78" data-lit="1"`): one cell per thing, the newest one orange. Shines when the count is small enough to see (up to a few hundred). Beyond that the cells become texture: set the number in type instead.

## Mosaic fields

sanna.no's glyph landscapes as a surface, tinted by meaning, never by mood: **sand** calm (the default), **peach** people, a customer, the one thing that needs you, **green** done, included, verified, statsautorisert.

- **Where they shine:** a pane in a split, the band a white card stands on (`.mosaic`, or a tinted Flate inset that bleeds off the canvas like a photo), a team card's frame.
- **Values:** `<div class="mosaic" data-tint="green" style="left:0; right:0; top:600px; bottom:0">` with the card inside; `<div class="pane" data-mosaic="peach" …>`. A field is Paper's family: on Night it reads as a hole.
- **Craft:** words go on Paper beside or above the field, never on it; the card on it carries any text inside it. A white card on a field gets the kit's soft shadow by itself (never write one). One field usually reads stronger than two.

## Photography

Our own photos (`parts.md` lists them), never stock or AI.

- **Full bleed with the scrim:** `.photo` with `<img class="drift">`, `data-photo` on the article (the logo turns milk), `.scrim-b` and `.scrim-t` under any text. The statement arrives at 550 ms, after the picture. Shines on news about people and places.
- **On the grid:** `class="photo r"` (14 px corners, the kit's 1 px edge). Shines beside a title pair.
- **In a construction frame:** `.cframe` with a mono file name above, the picture resolving out of glyphs. Shines on one person.
- **Duotones:** the customers' `qs-` (portrait) and `qsw-` (wide) duotones, each only with that customer's own quote.
- **Craft:** look at the photo first. Keep faces clear of the text and the crop; avoid readable screens.

## Cards

- **App card / Flate tile:** the product as sanna.no shows it, never a screenshot. `.tile > .inset[data-fit] > img + .app`. One moment, 3–5 rows of example data, UI type at 34 / 26 / 23 / 22, equal margins from `data-fit`. The tile is the poster; rows lift in from 700 ms, 75 apart.
- **Status card:** an `.app` with a `.spill` pill, a two-tone heading and a few segments or check rows; on a green mosaic it says done.
- **Team card** (`.tcard`): portrait, first name and role in a white card in a mosaic frame. Green frame and the «Statsautorisert» pill for the statsautoriserte, peach for a customer, sand for everyone else. 400–520 wide; two at most, staggered 80 ms.

## Surfaces and splits

- **Paper** (warm, for product, data and knowledge) and **Night** (for news, people, photos and statements), both with the kit's barely-there top light.
- **Panes:** a second surface inside the post (`.pane`, Night, mosaic or photo), at any proportion and from any edge. A 60 / 40 split with the words on Paper and one drawing centred in a Night pane is one way; a narrow mosaic strip down one side is another.
- **Craft:** a split has one idea on each side, never two; the pane holds one thing, centred by its ink, with air.

## Quotes, two ways

A quote is verbatim: no orange, no cut, no highlight. Open it with `<span class="hang">«</span>` so the words start on the column. `.quote` is 56 / 1.1.

- **The duotone as the field:** the customer's wide duotone bleeds off the top and sides over about half the post, the poster at t=0 with a slow drift; the quote on Paper 56 px below it, the by-line under it. `examples/quote-field.html`.
- **The portrait in a construction frame:** the quote large, the customer's duotone resolving out of glyphs in a frame beside or under it, the glyph portrait there at t=0. `examples/quote-frame.html`.

## Charts, counters and lists

- **Bars:** `.bars` with `<i style="height:…">` children; `i.now` is the orange lead. Two prices on one scale: two bars in proportion, the cheaper one orange.
- **Meters and tracks:** `.track` inside a card; segments of 10 px with 12 px gaps.
- **Counters:** `data-count` counts up in tabular figures over 1200 ms, but never years, percentages, single digits or the hero number (the thumbnail would read 0).
- **Timelines and steps:** a grid with a row gap of 40 px or more; `.idx` mono numbers or `.kpi-s` step numbers. For 2–3 steps, scale up: `.kpi` numbers, `.h2` headings, a 72 px row gap.
- **Facts:** `.facts` (a mono label over the value), grouped by space. A hairline (`.rule`, `.ruled`) only for a list the reader scans across, like a programme.

## The orange mark

Optional: none, or one per post, on the thing to remember, landing last, under 1.5 % of the canvas: an `<em>` word or lit words, `.tag-o` (a 16 px square and a mono word), `.o-bar` (136 × 4, 48 px above a big number), a 52 px square as a full stop after a `.display` number, one waffle cell, a drawing's accent. None is just as good, and often better; a quote has none. Across five options, let some have no orange.

## Motion vocabulary

One curve (`--ease`), no bounce, nothing loops; everything has landed by 2.5 s. t=0 is the thumbnail.

| Move | Markup | Use |
|---|---|---|
| Rise | `data-in="rise"` (24 px) | Blocks of text |
| Lift | `data-in="lift"` (12 px), 75 ms apart | Rows, list items, logos |
| Fade | `data-in="fade"` | Event lines, labels, by-lines, sources |
| Words | `data-words` (38 ms apart) | Titles, statements, quotes |
| Plate / settle | `data-in="plate"`, `"settle"` | Cards over pictures; a white card on a mosaic |
| Counter | `data-count` | A number that is not the hero |
| Drawing assembling | `data-drawing` + `--d`, `--da` | Hairlines and teardowns |
| Glyph resolve | `data-glyph="reveal"` | A photo out of glyphs |
| Field settle | `data-field` | A glyph band, there at t=0, its detail settling over 2.2 s |
| Lit words | `.lit` | Ink first, orange at 1600 |
| Drift | `class="drift"` on an `<img>` | A slow push on a full-bleed photo |

## The grid

A tool, not a set of slots. 12 columns, 72 px margins, 24 px gutters: column *n* starts at x = 72 + (n − 1) × 80, *k* columns are 80k − 24 wide (936 for all twelve). The logo sits at (72, 72). A comfortable title line is about y 200, and a bottom anchor about H − 120; both are habits, not rules. A story keeps everything in y 250–1580 (Instagram's bars), a landscape link image has 60 px margins, a banner keeps clear of x 0–420 at the bottom. Text stays inside the frame; pictures, panes, fields and drawings may bleed off the canvas edge.
