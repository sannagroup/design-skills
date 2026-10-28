# Parts: pictures, people, logos and the building blocks

Everything here is in the kit (`assets/kit.html`) or in the templates.

- [Photos](#photos)
- [Team portraits](#team-portraits)
- [Customer duotones](#customer-duotones)
- [The person's own photos](#the-persons-own-photos)
- [Pictures in the post file](#pictures-in-the-post-file)
- [Customer and partner logos](#customer-and-partner-logos)
- [A new customer with no photo](#a-new-customer-with-no-photo)
- [Construction frame](#construction-frame)
- [Flate tile](#flate-tile)
- [Hairline and teardown drawings](#hairline-and-teardown-drawings)
- [Cell charts, glyph field, ruled index](#cell-charts-glyph-field-ruled-index)
- [Article attributes](#article-attributes)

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

Look at a photo before using it, and keep faces clear of the text and the crop. Full-bleed photos drift slowly into place (`class="drift"` on the `<img>`).

## Team portraits

`https://www.sanna.no/opco/team/{name}.webp`, 720 × 792. The roles below are departments, not titles: ask for the person's real title, and their full name and LinkedIn for tagging. Avoid crops with strong orange or red areas (a rust door frame reads as a second orange).

| Name | Role |
|---|---|
| petter | Daglig leder |
| truls, hege | Statsautorisert regnskapsfører |
| tom, martin | Regnskap |
| andrea, hallvard | Teknologi |
| konstantin | Teknologi og design |
| aurora | Forretningsutvikling |
| camilla | (check the role before use) |

First names only.

## Customer duotones

`https://www.sanna.no/opco/flate/qs-{karen,mathias,mats,kjetil,peder,engevik,schirmer}.webp` go only with that customer's own quote (the verbatim quotes are with the facts). Prefer the neutral and olive ones (kjetil, schirmer, karen, engevik); the peach ones (peder, mathias, mats) read as washed-out orange in a post.

## The person's own photos

A customer's team photo, an event, a new colleague: welcome. Ask for permission from the people in the picture, and check that faces stay clear of the text and the crop.
- **If you can run code:** `python3 scripts/new_post.py --edit post.html --photo photo.jpg` puts it into the post as a JPEG `data:` URL (at most 2160 px on the long side, quality 85). `--photo photo.jpg` alone replaces the office or team photo in every option; `--photo dsc04478=photo.jpg` replaces one named picture. Then the page and its downloads work anywhere. Never write the base64 yourself.
- **If you can't:** keep the photo from the library in the slot, and tell the person to **drag their own photo onto it** in the page. The page then uses it, and PNG, MP4 and PDF download with it. It is not saved in the file: to keep it, they send you the photo and someone who can run the script embeds it.
- `20-ny-kunde-foto` shows our own team photo (`dsc04478`) as a stand-in. Always replace it with the customer's photo.

## Pictures in the post file

The post loads every picture by its address, and no picture folder ships with this skill:
- **www.sanna.no pictures** stay as their full `https://www.sanna.no/…` address.
- **The person's pictures** go into the file as `data:` URLs, embedded by `scripts/new_post.py --photo` (above).
- A plain file path (`photo.jpg`) only works on the machine where that file sits next to the post, and the download buttons may not be allowed to read it. Embed it instead.

The export script stops and names the picture when one is missing (pictures from www.sanna.no that the machine can't reach are only a warning).

## Customer and partner logos

- `https://www.sanna.no/opco/flate/logos/customers/{audun,feelm,heist,stoud}.svg`
- `…/customers/{saro,youwell}.png`
- `…/logos/{kvist,sensorita}.svg`

Show them in ink, optically sized. They are content, not a second Sanna logo.

**Partners, investors and customers without a logo file** are set as Geist wordmarks (the name in Geist 500, in ink) until the person supplies the real logo file. Never draw an invented symbol.

## A new customer with no photo

Don't bury them in the logo wall (`26`). Use `70-kunder-rutenett`: their name in the title's ink sentence («Velkommen, Saro Robotics.»), the grey sentence «Én av 2&nbsp;100 selskapsbyggere.», and the orange row labelled with their name («Saro Robotics», one line). Their name stays a Geist wordmark in the title, logo file or not.

## Construction frame

`<figure class="cframe" data-label="fil.jpg">`: sanna.no's jobs card. It has a faint dot grid, dotted guides, square corner handles and a mono file name.
- The picture inside resolves out of glyphs (`data-glyph="reveal"`). This is the only place glyphs make a picture.
- The file name in `data-label` is visible on the post: change it to match the picture.
- The job-opening template (`42`) puts a real office photo in the frame, resolving out of glyphs like the others. The kit also has a glyph figure (`data-gfig="person"`, from sanna.no's jobs card) for a job post with no photo; no template uses it.

## Flate tile

`.tile > .inset > .app > .app-bar + .app-body`: the product, as sanna.no shows it.
- The glyph inset art is `https://www.sanna.no/opco/flate/inset-0…3.webp`.
- Put `data-fit` on the `.inset` so the card gets equal margins on all four sides.
- Inside the card:
  - a two-tone heading (`.t1`, `.t2`);
  - check rows (`.crow` with `data-icon="dcheck"`);
  - white rows (`.wrow`, `.itile`);
  - pills (`.spill`, `.spill.o`, `.spill.n`);
  - chat bubbles (`.qb`, `.ab`).
- Use example data only: Fjordlys Rådgivning AS, Fjord Kaffebar AS, the accountant Ingrid Hansen and the customer Kari.

## Hairline and teardown drawings

**Hairline drawings** (`<svg class="hfig">`): isometric line drawings of real objects (receipts, a letter tray, a calendar, desks). Each part assembles on arrival, and one `data-accent` part is orange, last. The templates include them; `scripts/sanna-iso.js` makes new ones.

**Teardown drawings:** exploded stacks of thin plates that explain how something is built (Sanna in four layers, the app card layer by layer, a receipt's journey). Labels sit on the grid with hairline leaders.

## Cell charts, glyph field, ruled index

**Cell charts**, all tone-on-tone with one orange:
- `data-cells="waffle"`: one ▣ per company, the newest in orange.
- `data-cells="bars"`: stacked glyph bars, the last one orange.
- `data-ht="numeral"`: a number set in glyph cells.

**Glyph field** (`<div class="field" data-field data-pattern="rise" data-tone="whisper|whisperPaper"><canvas></canvas></div>`): a quiet density rising from one edge. It is texture, not a picture. Keep it away from text, and use it rarely.

**Ruled index** (`.ruled`): a hairline across the column with the item under it. Use it for facts in a row, a programme or a list of deadlines.

## Article attributes

Each post is an `<article>` with:
- `class="post p-…"` (the scope class);
- `data-surface="night|paper"`;
- `data-format="portrait|square|story|landscape|banner"` (portrait is the default);
- `data-photo` (a milk logo over a photo);
- `data-logo="off"`.

Several `<article>`s in one option make a carousel. Options are `<section class="variant" data-name="…">` blocks; the kit turns them into the options bar.
