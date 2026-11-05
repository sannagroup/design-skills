# Pictures

Art and drawings live in this skill and go into the post file when a post names them. Photos and logos load from www.sanna.no. Art looks best large and full bleed. Keep faces clear of cards.

## Art

The same hill and meadow as sanna.no. One file pixel is one dot.

| Name | Dots | What it is | Good for |
|---|---|---|---|
| `split-desk` | 400 × 450 | The hillside with the desk in the middle | The desk as a subject. It's a summer hill: leave it out of posts about Christmas or snow |
| `split-hill` | 400 × 450 | The hill and desk, low, under a big sunset sky | A calm picture |
| `desk` | 660 × 380 | The desk among rocks and flowers | A wide picture |
| `hill` | 800 × 365 | The hill and desk under an open sky | The horizon: `data-dot="3" data-pos="60% 100%" data-edge="top"` centres the desk. A walk across a carousel: `data-dot="7" data-span="3" data-pos="15% 90%"` ends at the desk |
| `horizon` | 660 × 331 | The closer view in an oval, dissolving into Paper | With `data-whole`, on Paper, in a lot of room |
| `panel-1`, `panel-2`, `panel-3` | 500 × 494 | A tree, a slope, a meadow | A big picture |
| `meadow-1` … `meadow-6` | 480 × 360 | Meadow and slopes in full colour (`meadow-3` and `meadow-5` hold a small desk) | Behind a white card |
| `mono-sand`, `mono-green`, `mono-peach` | 480 × 360 | One Sanna colour each, quiet | When a picture should step back |
| `qs-engevik`, `qs-schirmer`, `qs-mats`, `qs-karen`, `qs-peder`, `qs-kjetil`, `qs-mathias` | 240 × 300 | The quoted customers in sepia | A quote, only with that customer's own words |

Tested through phone resampling and JPEG and H.264 recompression: 4 px keeps its dots at phone size and compresses best, 3 px stays calm behind a card, and a full-width portrait needs 5. Don't re-dither art to coarsen it: crop instead.

## Drawings

Dotted objects, cut to their ink. Give each a box of its dots × 3, 4 or 5. No fit? Draw one (`references/drawing.md`).

| Name | Dots | What it shows |
|---|---|---|
| `uke` | 235 × 144 | Five days in a row: four heavy blocks, the fifth flat with an orange sun. The four-day week. It shows the free day last, so check that with the facts, which name no day |
| `desk-dots` | 196 × 142 | The empty desk and its chair. What a `.receipt` prints, at 392 × 284 |
| `receipts` | 183 × 116 | A stack of receipts with an orange stamp |
| `tray` | 217 × 155 | A letter tray with one orange tab |
| `calendar` | 179 × 94 | A desk calendar, with an orange dot on the last day. Flat: it needs 5 px a dot |
| `layers` | 162 × 202 | Four plates over each other, with an orange dot on top |

## Photos

`https://www.sanna.no/opco/foto/{file}.webp`, 2400 × 1600. Look before you use one: keep faces clear of the crop, and avoid readable screens. `crossorigin="anonymous"` on every `<img>`, so the downloads can read it.

| File | Shot |
|---|---|
| `dsc04478`, `dsc04490` | The team in front of the brick office |
| `dsc04359`, `dsc04348-level` | Two colleagues at a screen, close; the same, wide |
| `dsc04400` | Two developers |
| `dsc05494` | Two colleagues by a window |
| `dsc04146` | Meeting in the wood-panelled room |
| `dsc04291` | An accountant smiling at the desk, flowers in front |
| `dsc04234`, `dsc04247`, `dsc04389`, `dsc04381` | Headset; laptop in an armchair; on the phone; on the sofa |
| `dsc03988`, `dsc04080`, `dsc03595`, `dsc03562`, `dsc03621`, `dsc03520`, `dsc03847`, `dsc03967` | Portraits around the office. The people's names aren't listed: ask before naming anyone |
| `dscf3314` | A desk from above |
| `dsc04440`, `dsc04433` | At a laptop, flowers in front; by the window |
| `dscf3268`, `dscf3284`, `dscf3356`, `dsc05680` | Upright, 1600 × 2400. `dsc05680`: the smile in the white Sanna sweater |

## Team

`https://www.sanna.no/opco/team/{name}.webp`, 720 × 792. First names on a card. At the post's full width they go a little soft: fine on a phone, and a larger photo from the person is better.

| Name | Role |
|---|---|
| Petter | Daglig leder |
| Truls, Hege | Regnskap, with the «Statsautorisert» pill |
| Tom, Martin, Camilla, Tobias | Regnskap |
| Andrea, Hallvard | Teknologi |
| Konstantin | Teknologi og design |
| Aurora | Forretningsutvikling |

Never put a real photo under an invented name: the example accountant (Ingrid Hansen) gets initials or no picture.

## Logos

`https://www.sanna.no/opco/flate/logos/`:
- Customers: `customers/{audun,feelm,heist,stoud}.svg`, `customers/{saro,youwell}.png`, `kvist.svg`, `sensorita.svg`
- Systems: `systems/{tripletex,poweroffice,xledger}.svg`, `systems/finago.png`
- Credentials: `regnskap-norge.svg`, `finanstilsynet.png`. Finanstilsynet's mark holds the national coat of arms: say it in words unless legal has cleared the logo.

Partners without a file are set in Geist 500 until the person supplies one. Never draw an invented symbol.
