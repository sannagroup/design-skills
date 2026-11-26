# Pictures

The art lives in this skill and goes into the post file when a post names it. Photos and logos load from www.sanna.no. Keep faces clear of cards.

## Art

sanna.no's illustrations since 25 November 2026: green rolling hills with pale and ochre peaks behind, at full resolution, the same files the site crops per slot. A picture covers its box: `data-pos` picks the part (`50% 70%` keeps the grass, `50% 20%` the peaks and sky), `data-zoom="1.4"` crops tighter. Never dotted, never one colour.

| Name | Size | What it is | Good for |
|---|---|---|---|
| `panel-peach`, `panel-green`, `panel-sand`, `panel-tree`, `panel-meadow`, `panel-woods` | 1120 × 1107 | Hills under a big sky, each a different crop | Behind a white card, a logo chip or a receipt; a square or tall plane |
| `inset-0`, `inset-1`, `inset-2`, `inset-3` | 1280 × 960 | Pale peaks over green and ochre hills | A wide plane under or over a block |
| `pillars-0`, `pillars-1`, `pillars-2` | 1280 × 960 | The same land, greener, more sky | A wide plane; cells of a logo grid |
| `frame-0`, `frame-1`, `frame-2`, `frame-3` | 880 × 1280 | Upright crops: a green valley, peaks behind | A tall column beside the words; behind a team card (`.tcard`) |
| `row-ask`, `row-unsure` | 1400 × 784 | Wide meadow with blue flowers in front | A wide strip; a carousel walk (`data-span`) |
| `pillars-0-soft` … `pillars-2-soft`, `frame-0-soft` … `frame-2-soft`, `inset-2-green-soft`, `inset-0-peach-soft`, `panel-meadow-soft` | small | The same pictures, softly blurred | Only inside a masked icon (`.icon-art`) |
| `qs-engevik`, `qs-schirmer`, `qs-mats`, `qs-karen`, `qs-peder`, `qs-kjetil`, `qs-mathias` | 960 × 1200 | The quoted customers in smooth sepia, face centred | A quote, only with that customer's own words |

Art is about 1100–1300 px across: it fills a 1080 post at its natural sharpness, and a carousel walk across four frames softens it. Prefer three frames, or a new photo per frame.

**Green first.** The hills read greenest low in each picture: `panel-meadow`, `panel-green` and `frame-1` at `data-pos="50% 85%"` show grass and a little sky; `inset-*` and `pillars-*` show pale dunes behind the grass, so crop them low too, and zoom in (1.3) when the box has the art's own shape. Look at the crop: a post about people and good news wants green, not desert.

## Photos

The whole shoot, full size, is on Frame.io (https://next.frame.io/share/692403b2-5509-4e75-9552-b0f235c71390/1d967042-1e36-4f04-bce5-41b9450c2ccc) and Google Drive (https://drive.google.com/drive/folders/16S8Adx7aZzWxNMHAucMIjFNHX5Z45y0k), named `DSC0xxxx.jpg`. Pick from there when the web copies below don't have the moment: download the original, and put it in with `assemble.py --edit post.html --photo <name>=DSC0xxxx.jpg`. If you can't reach either, ask the person to send a photo. Not sure who to show? Ask the person to pick a human.

Web copies: `https://www.sanna.no/opco/foto/{file}.webp`, 2400 × 1600. Look before you use one: keep faces clear of the crop, and avoid readable screens. `crossorigin="anonymous"` on every `<img>`, so the downloads can read it.

| File | Shot |
|---|---|
| `dsc04478`, `dsc04490` | The team in front of the brick office |
| `dsc04359`, `dsc04348-level` | Two colleagues at a screen, close; the same, wide |
| `dsc04400` | Two developers |
| `dsc05494` | Two colleagues by a window |
| `dsc04146` | Meeting in the wood-panelled room |
| `dsc04291` | An accountant smiling at the desk, flowers in front |
| `dsc05736` | On sanna.no since November: look before you use it |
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
| Patricia | Regnskap, Sverige (sanna.co/se) |

Never put a real photo under an invented name: the example accountant (Ingrid Hansen) gets initials or no picture.

## Logos

`https://www.sanna.no/opco/flate/logos/`:
- Customers: `customers/{audun,feelm,heist,stoud}.svg`, `customers/{saro,youwell}.png`, `kvist.svg`, `sensorita.svg`
- Systems: `systems/{tripletex,poweroffice,xledger}.svg`, `systems/finago.png`
- Credentials: `regnskap-norge.svg`, `finanstilsynet.png`. Finanstilsynet's mark holds the national coat of arms: say it in words unless legal has cleared the logo.

Partners without a file are set in Geist 500 until the person supplies one. Never draw an invented symbol.
