# Assets: pictures and drawings

Every picture loads from www.sanna.no, which sends CORS headers, so glyph renderers can read the images even from a file opened directly (`file://`). Look at a photo before you use it, and keep faces clear of text. Drawings live in `assets/drawings/` and go in by placeholder.

## Photos

`https://www.sanna.no/opco/foto/{file}.webp`, 2400 × 1600:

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
| `dscf3268`, `dscf3284`, `dscf3356`, `dsc05680` | Portrait format, 1600 × 2400 |

## Team portraits

`https://www.sanna.no/opco/team/{name}.webp`, 720 × 792:

| Name | Role on a team card | Frame |
|---|---|---|
| Petter | Daglig leder | sand |
| Truls, Hege | Regnskap, with the «Statsautorisert» pill (both are statsautoriserte regnskapsførere) | green |
| Tom, Martin | Regnskap | sand |
| Andrea, Hallvard | Teknologi | sand |
| Konstantin | Teknologi og design | sand |
| Aurora | Forretningsutvikling | sand |
| Camilla | (no confirmed role: ask) | sand |

Only Truls and Hege get the green frame and the pill.

The team goes by first name. Write only facts about a person that are in `references/facts.md` or that the person confirmed. Never put a real person's photo under an invented name: for the example accountant (Ingrid Hansen) or a new hire, use initials in an `.av`, a drawing of their desk, or no picture.

## Customers

- **Duotone portraits** of the quoted customers: `https://www.sanna.no/opco/flate/qs-{karen,mathias,mats,kjetil,peder,engevik,schirmer}.webp`. One tone per slide.
- **Logos:** `https://www.sanna.no/opco/flate/logos/customers/{audun,feelm,heist,stoud}.svg`, `…/logos/customers/{saro,youwell}.png` and `https://www.sanna.no/opco/flate/logos/{kvist,sensorita}.svg`. Render them in ink, optically the same size, in a calm row or grid held by space, not lines.

## Mosaic art

The glyph landscapes behind Flate tiles, mosaic panes, bands and team-card frames, at `https://www.sanna.no/opco/flate/{file}.webp`. The kit picks the file from `data-tint` (or `data-mosaic`) and the element's shape, so you rarely name one; the colour is what shows if the picture doesn't load.

| Tint | Means | Wide (w/h > 1.1), 1000 × 700 | Tall, 900 × 1100 | Team-card frame, 700 × 960 | Colour |
|---|---|---|---|---|---|
| `sand` | calm, everyday, the default | `inset-0` (also `inset-1`, `inset-2`, `inset-3`) | `panel-sand` | `frame-3` | #E1D8CA |
| `peach` | people, a customer, the one thing that needs you | `inset-0-peach` | `panel-peach` | `frame-0` | #FFD1BB |
| `green` | done, included, verified, statsautorisert | `inset-2-green` | `panel-green` | `frame-1` | #D9DCB7 |

## Drawings

Drop one in with `<svg data-drawing="name" style="left:…; top:…; width:…; --d:300ms"></svg>` in your slides file (`references/components.md`, *Drawings*). Without a position it takes its own box, listed here. `python3 scripts/assemble.py --list` prints the same index.

*Ink* is where the lines sit inside the box: how far the ink's centre lies from the box's centre (right and down are positive, as a share of the box's width and height) and how much of the box's width it fills. Subtract the offset to centre the ink (`references/components.md`, *Panes*). The hairlines' boxes are all 5 : 4.

| Drawing | Drawn for | What it shows | Its own box | Ink |
|---|---|---|---|---|
| `receipt-stack` | Night | A neat stack of receipts in one thin line; the orange stamp on top lands last. | 688, 64, 1112 × 890 | +6 %, −6 %; 70 % wide |
| `tray-waiting` | Paper | A letter tray with three compartments (waiting for you, with us, done); the slip waiting for you has the orange tab. | 972, 184, 828 × 662 | +1 %, +6 %; 79 % wide |
| `tray-done` | Night | The same tray with everything filed under done; nothing waits for you. The last slip has the orange tab. | 830, 120, 970 × 776 | +1 %, +6 %; 79 % wide |
| `calendar-month` | Paper | A desk calendar whose days are pressed down when done; only the last day stands, with an orange ring. | 546, 298, 828 × 662 | 0, +5 %; 82 % wide |
| `desks-week` | Paper | Five desks, Monday to Friday: four in use, Friday's empty (the four-day week). No accent. | 830, 184, 970 × 776 | +5 %, 0; 83 % wide |
| `teardown-layers` | Paper | Sanna in four plates: the bank and your systems, automation, your own accountant (peach), you (orange dot). The plates separate. | 830, 184, 970 × 776 | Placed by its own box, with labels |
| `teardown-app` | Paper | The app card exploded into its layers, up to the one question waiting for you (peach, orange dot). | 830, 184, 970 × 776 | Placed by its own box, with labels |
| `teardown-receipt` | Paper | One receipt through five stations, left to right; each station lifts what it adds. | 120, 400, 1680 × 560 | Placed by its own box, with labels |
| `teardown-price` | Paper | What is included, as plates that come together into one block with one price. No orange. | 830, 184, 970 × 776 | Placed by its own box, with labels |

Hairlines (`receipt-stack`, the trays, `calendar-month`, `desks-week`) take the surface's colour and work on both surfaces, whatever they were drawn for. Teardowns use Paper fills, so keep them on Paper.

**Teardown labels** in each drawing's own box (left, top in px; move them with the drawing if you move it):
- `teardown-layers`, at left 1398, width 402: Du 255 · Din egen regnskapsfører 434 · Automatisering 613 · Banken og systemene dine 792.
- `teardown-app`, at left 1398, width 402: Det ene du må gjøre 184 · Status 300 · Radene 449 · Sanna-appen 586 · Regnskapet ditt 703.
- `teardown-receipt`, at top 742, width 260: Fotografert 262 · Lest 546 · Bokført 830 · Avstemt 1114 · Godkjent 1398.
- `teardown-price`, at left 1398, width 402: Én fast pris 484 · Din egen regnskapsfører 606 · Årsoppgjør 663 · MVA 719 · Lønn og a-melding 775 · Bokføring 831.

No drawing fits? Draw one (`references/drawing.md`).
