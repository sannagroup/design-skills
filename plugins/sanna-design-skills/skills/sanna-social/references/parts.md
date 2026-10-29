# Parts: pictures, people, logos and the kit's components

- [The post itself](#the-post-itself)
- [Photos](#photos)
- [Team portraits and customer duotones](#team-portraits-and-customer-duotones)
- [Customer and partner logos](#customer-and-partner-logos)
- [The person's own photos](#the-persons-own-photos)
- [Flate tile: the product](#flate-tile-the-product)
- [Construction frame](#construction-frame)
- [Facts, lists and the orange as a mark](#facts-lists-and-the-orange-as-a-mark)
- [The pane](#the-pane)
- [Glyphs](#glyphs)

Everything here is in the kit (`assets/kit.html`). These are the words the kit understands; the snippets show the markup, not a layout. Hairline drawings have their own file: `references/drawings.md`.

## The post itself

- Each frame is `<article class="post p-…" data-surface="night|paper" aria-label="…">`. `data-format` is portrait unless set. `data-photo` makes the logo milk over a photo; `data-logo="off"` when the post shows the Sanna logo as content.
- **The scope class** (`p-…`) is unique in the whole file, and every CSS rule starts with it. Two options with the same scope class mix their CSS; the build warns.
- **Your own class names** take the scope as a prefix (`.p-pris .p-pris-bar`), because the kit's CSS hits any element with one of its names. Taken by the kit (from `assets/kit.html`): `ab abs app app-bar app-body av bar bars body btn cap cells-ax cframe chrome crow dcheck display dl drift event facts field frame grey h2 h3 hfig hint idx inset is-on itile kit-check kpi kpi-s krow lead lead-rule line lit lmark meta mini mk num numcol o-bar pane photo picker post posts qb quote r rule s scrim-b scrim-t sep solo spill statement status t1 t2 tag tag-o tickbox tile title track unit variant w who wrow xs`. Use the parts on purpose; the build warns when a page or engine name (`bar`, `frame`, `w` …) turns up in a fragment.
- `.abs` positions a block absolutely (`style="left; top; width"`). `.grey` and `.line` make the grey half of a title pair.
- `<em>` inside a `data-words` heading turns that word orange after the line lands. That is the post's orange.
- `.num` keeps a number on one line with tabular figures: `2&nbsp;100`. `.numcol` right-aligns a column of figures, also tabular; counters (`data-count`) are tabular already.

## Photos

`https://www.sanna.no/opco/foto/{file}.webp`, 2400 × 1600, real and warm:

| File | Shot |
|---|---|
| `dsc04478`, `dsc04490` | The team in front of the brick office |
| `dsc04359` | Two colleagues at a screen |
| `dsc04348-level` | Open office |
| `dsc04400` | Two developers |
| `dsc05494` | Two colleagues laughing by a window |
| `dsc04146` | Meeting room |
| `dsc04234`, `dsc04247`, `dsc04389`, `dsc04381` | Individuals: headset, laptop, phone, sofa |
| `dscf3314` | A desk from above |
| `dsc04440`, `dsc04433` | Laptop with flowers |
| `dscf3268` | A colleague walking down the corridor by the stairs |
| `dscf3284`, `dscf3356`, `dsc05680` | Portrait format, 1600 × 2400 |

Look at a photo before you use it. Keep faces clear of the text and the crop, and avoid readable screens and whiteboards.

- Full bleed: `<div class="photo">` with the `<img class="drift">` inside, `data-photo` on the article, and `.scrim-b` (and `.scrim-t` under the logo) between the photo and any text. `examples/photo-bleed.html` shows it.
- On the grid: `class="photo r"` gives 14 px corners.
- A cold photo can take a warm grade on the `<img>` (`filter: sepia(.4) saturate(.8)`), so it sits on Night.
- Pictures from www.sanna.no stay as their full `https://` address. A plain file path only works on one machine: embed the person's photos with the script.

## Team portraits and customer duotones

**Team portraits:** `https://www.sanna.no/opco/team/{name}.webp`, 720 × 792. The roles below are departments, not titles: ask for the person's real title, full name and LinkedIn for tagging. Avoid crops with strong orange or red areas (a rust door frame reads as a second orange).

| Name | Role |
|---|---|
| petter | Daglig leder |
| truls, hege | Statsautorisert regnskapsfører |
| tom, martin | Regnskap |
| andrea, hallvard | Teknologi |
| konstantin | Teknologi og design |
| aurora | Forretningsutvikling |
| camilla | (check the role before use) |

**Customer duotones:** `https://www.sanna.no/opco/flate/qs-{karen,mathias,mats,kjetil,peder,engevik,schirmer}.webp`. Each goes only with that customer's own quote (the verbatim quotes are in `references/facts.md`). Prefer the neutral and olive ones (kjetil, schirmer, karen, engevik); the peach ones (peder, mathias, mats) read as washed-out orange.

Never a real photo under an invented name, and never a portrait under another person's quote.

## Customer and partner logos

- `https://www.sanna.no/opco/flate/logos/customers/{audun,feelm,heist,stoud}.svg`
- `…/customers/{saro,youwell}.png`
- `…/logos/{kvist,sensorita}.svg`

```html
<span class="lmark" role="img" aria-label="Kvist Solutions" style="--src:url(https://www.sanna.no/opco/flate/logos/kvist.svg); width:130px; height:48px"></span>
```

`.lmark` draws the logo as a mask, so it takes the surface's ink. Size logos optically, not by box: script and thin marks need 15–30 % more height to look as heavy as solid ones. They are content, not a second Sanna logo. Sizes that look equal side by side (width × height, px): audun 195 × 38, feelm 144 × 34, heist 169 × 44, stoud 182 × 34, saro 180 × 57, youwell 155 × 60 (with `margin-bottom:-18px`, its descender), kvist 130 × 48, sensorita 236 × 56.

**Partners, investors and customers without a logo file** are set as Geist wordmarks (the name in Geist 500, in ink) until the person supplies the real file. Never draw an invented symbol. **A new customer with no photo** is not buried in a logo wall among eight others: their name carries the post.

## The person's own photos

A customer's team photo, an event, a new colleague: welcome. Ask for permission from the people in the picture.
- **If you can run code:** `python3 scripts/new_post.py --edit post.html --photo photo.jpg` puts it in as a JPEG `data:` URL (at most 2160 px on the long side). `--photo photo.jpg` alone replaces the first office or team photo in every option; `--photo dsc04478=photo.jpg` replaces one named picture. Never write base64 yourself.
- **If you can't:** keep a library photo in the slot and tell the person to **drag their own photo onto it** in the page. The page and its downloads then use it, but it isn't saved in the file.
- A library photo standing in for the customer's own is always flagged in the confirm list.

## Flate tile: the product

The product as sanna.no shows it: a warm tile, a glyph inset, and a white app card floating on it. Never a screenshot. The structure is `.tile > .inset[data-fit] > img + .app > .app-bar + .app-body`; `examples/app-card.html` shows it whole.

- `data-fit` on the `.inset` gives the card equal margins on all four sides. `data-fit="crop"` (with `--m`) keeps the margins left, top and right and lets the card run off the bottom, as if the list went on.
- Inset art: `https://www.sanna.no/opco/flate/inset-0…3.webp`.
- Inside the card: a two-tone heading (`.t1`, `.t2`); check rows (`.crow` + `data-icon="dcheck"`); key-value rows (`.krow`); white rows (`.wrow`, `.wrow.flag` for the one peach row); icon tiles (`.itile` + `data-icon`); pills (`.spill` green, `.spill.o` orange, `.spill.n` neutral); `.btn`; `.mini` stat cards; `.track` progress; a person (`.who` row with an `.av` avatar, initials or an `<img>`); chat bubbles (below).
- **Chat:** `.qb` is the customer's question (ink, right-aligned), `.ab` the answer (white, left). `data-type` holds the words to type, so a bare `data-type` shows nothing; leave the bubble empty. `data-fit` measures typed bubbles at their full text, so the card keeps its equal margins while the answer types.
  ```html
  <div class="app-body">
    <div class="who"><span class="av">IH</span><p class="r">Ingrid Hansen</p></div>
    <p class="qb" data-in="lift" style="--d:700ms">Er MVA-en levert?</p>
    <p class="ab" data-type="Ja, i går. Alt er avstemt." data-speed="20" style="--d:900ms"></p>
  </div>
  ```
- Icons (`data-icon`): bolt, wordmark, dcheck, tickbox, tickbox-empty, mk, check, receipt, calendar, chat, arrow, plus, pin, clock, doc, bank, user, linkedin.
- **One moment, 3–5 rows.** UI type stays at the kit's sizes (34 / 26 / 23 / 22). Use example data only: Fjordlys Rådgivning AS, Fjord Kaffebar AS, the accountant Ingrid Hansen and the customer Kari. Say it is example data in the confirm list.

## Construction frame

sanna.no's jobs card: a faint dot grid, dotted guides, square corner handles and a mono file name above.

```html
<figure class="cframe" data-label="kjetil.jpg" style="left:72px; top:600px; width:536px; height:630px">
  <div class="photo" data-glyph="reveal" data-tone="paper" data-cell="5" data-d="300" data-src="https://www.sanna.no/opco/flate/qs-kjetil.webp">
    <img src="https://www.sanna.no/opco/flate/qs-kjetil.webp" alt="Kjetil Holmefjord" crossorigin="anonymous"><canvas aria-hidden="true"></canvas></div></figure>
```

- The picture resolves out of glyphs (`data-glyph="reveal"`, `data-tone` = the surface). This is the only place glyphs make a picture.
- The file name in `data-label` shows on the post: make it match the picture. It sits above the frame, so a frame at top 232 puts the name on the 200 line.
- The frame's bones are the poster layer. To keep them still at t=0, add `.p-… .cframe .cf-deco, .p-… .cframe .cf-h, .p-… .cframe .cf-label { animation:none !important; opacity:1 !important; }`.
- With nobody to show (a job post), use a drawing (`desks-hiring`) or type, not a figure made of glyphs.

## Facts, lists and the orange as a mark

Space groups things; a hairline only where it carries information, like a programme the reader scans across. The gap between groups (at least twice the gap inside one) does the work a line would.

- **Facts:** `<div class="facts abs" style="left:72px; bottom:120px; width:936px; grid-template-columns:repeat(3, 296px)"><div><span class="meta">Når</span><p class="v">Torsdag 5. november</p></div> …</div>`. A mono label over the value, grouped by space.
- **Lists and steps:** a grid with a `row-gap` of 40 px or more; `.idx` is a mono number, `.kpi-s` a step number.
- **Ruled index** (`.ruled` on a list): a hairline across the column with the item under it, only for a list the reader scans across (a programme, a price list). **Rules:** `<i class="rule" style="left; top; width">` is a 1 px hairline. The check counts hairlines outside cards and drawings, so each one has to earn its place.
- **The orange as a small mark:** an `<em>` word in a `data-words` heading; `.tag-o` (a 16 px square, then a mono word); `.o-bar` (136 × 4, 48 px above a big number); a 52 px orange square as a full stop after a `.display` number; a drawing's accent. Rarely, in a ruled list, `.lead-rule` (a 2 px orange line drawn over the one rule that matters, `data-in="draw"`).
- **Check markers** (`.mk`) sit above their item, on the column edge, never hanging left of the text. `.mk.open` is an empty box. When every item would get the same check, use no marker.
- **Bars:** `.bars` with `<i style="height:…">` children; `i.now` is the orange lead. For two prices on one scale, draw two bars whose widths are in proportion and let the cheaper one be the orange.

## The pane

A second surface inside the post, for the split bookend: `<div class="pane" data-surface="night" style="left:0; right:0; top:810px; bottom:0">`. It sets its own `--bg`, `--fg` and the other surface tokens, so what sits inside it takes the Night colours. It clips its content and may bleed off the canvas edge. Put the drawing or photo inside it, positioned relative to the pane (`examples/bookend-split.html`). The values for each format are in `references/brand.md`.

## Glyphs

sanna.no's ▢▣▤▥▦▧▨▩■ cells live in three places in a post: a drawing's texture, a photo resolving out of glyphs in a construction frame, and the glyph inset under an app card. Never as a background pattern behind a post, never as the subject.

- **On a drawing:** `data-texture` on the placeholder fills the drawing's solids with faint glyph cells, 5 px on the post, tone on tone, like an engraving's shading. Hairlines texture their silhouettes; teardowns texture plate tops lightly and sides a little more, and leave peach and white faces and the orange flat. `data-texture="dense"` for a heavier tone.
- The kit still draws glyph fields and rasters (`data-field`, `data-ht`), glyph cells (`data-cells`), glyph numerals and glyph figures (`data-gfig`) so older posts keep working. Don't use them in a new post: the check flags them.
