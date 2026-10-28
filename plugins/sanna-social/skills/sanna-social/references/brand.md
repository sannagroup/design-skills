# Brand: the idea, colour, type and grid

- [The idea](#the-idea)
- [Surfaces and colour](#surfaces-and-colour)
- [Type](#type)
- [Canvas, grid and zones](#canvas-grid-and-zones)
- [Carousels](#carousels)

## The idea

**Sanna is warm paper, pressed ink and precise drawings.** Sanna is an accounting firm with its own accountants and its own technology. A post should feel the same way: human and calm on the surface, quietly precise underneath. Think of an editorial studio's feed, not a SaaS template.

The mood comes from two places:
- **Legora:** generous air, big confident type, structure from hairlines and the grid, small mono details, cinematic photography.
- **Lovable:** one thing per post, the product big and centred on a soft field, very little text. For Sanna that field is the glyph inset, never a gradient.

Six ideas carry every post:

1. **One idea per post.** A post is read in 1.5 seconds, at a third of its size, between two other things. If it needs explaining, it is two posts or a carousel.
2. **Two surfaces.** *Night* (deep chocolate) for news, people, photography and statements. *Paper* (cream) for product, data and knowledge.
3. **Type is the hero, at a calm size.** Geist Medium. Every title is a pair: an ink sentence and a quieter grey sentence.
4. **Colour with intent.** One orange thing per post, on the thing to remember. Green means done. Everything else is ink, milk and grey.
5. **Real things only.** Our people, our office, our customers and our product (redrawn crisply), plus hairline drawings. No stock, no AI imagery, no icon packs, no mock-ups of other things.
6. **Motion explains.** Things arrive in reading order, numbers count, drawings assemble, photos resolve, and the orange lands last. Then it rests. Nothing loops.

**Restraint is the style.** Spend boldness in one place. Before you call a post done, take one thing away.

## Surfaces and colour

| Token | Hex | Use |
|---|---|---|
| `--paper` | `#FBF8F0` | Paper surface |
| `--paper-card` / `--paper-inset` / `--paper-line` | `#F3EEE4` / `#E9E2D5` / `#E6DFD2` | Tiles, wells, hairlines on Paper |
| `--ink` / `--ink-body` / `--ink-grey` | `#2F1602` / `#5E4F44` / `#9C8F84` | Titles / body / the grey line and labels |
| `--night` | `#1A120D` | Night surface |
| `--night-card` / `--night-inset` / `--night-line` | `#231812` / `#2D2018` / `#3A2B21` | Tiles, wells, hairlines on Night |
| `--milk` / `--milk-body` / `--milk-grey` | `#F3ECE0` / `#CDBFAE` / `#8E7F71` | Titles / body / the grey line on Night (never pure white) |
| `--orange` | `#FF4800` | The one orange element |
| `--green` / `--green-deep` / `--green-tint` | `#9DBE1E` / `#4F7300` / `#E9F0BF` | Done, included, passing: ticks and status pills. Never for text. |
| `--peach` | `#FCE6DA` | Only for the one row inside drawn UI that needs attention. Never a surface. |

**Depth.** No shadows. Cards are screens laid flat: a fill and a 1 px hairline.

**Photos.** Full bleed, with the Night scrim (`.scrim-b`, `.scrim-t`) under any text: the only gradient allowed. Or inside a construction frame.

**Feed rhythm.** Alternate Night and Paper from post to post, so the profile grid reads as one calm block.

## Type

Sizes in px on the 1080 canvas. A phone shows the post at about a third of this size.

| Class | Size / line-height | Use |
|---|---|---|
| `.statement` | 88 / 1.0 | Bookend statements: covers, photo posts, closings |
| `.title` | 64 / 1.04 | Every content post: `Ink sentence. <span class="grey line">Grey sentence.</span>` |
| `.h2` | 48 / 1.08 | A big second level, carousel frames |
| `.quote` | 56 / 1.1 | Customer quotes |
| `.h3` | 34 / 1.2 | Group headings |
| `.lead` | 34 / 1.38 | The one paragraph under a title |
| `.body` | 28 / 1.45 | Bodies, notes |
| `.event` | Geist 28 | The line above a bookend statement: what, when, where |
| `.meta` | Geist Mono 22 | Labels, sources, file names, axes |
| `.display` / `.kpi` / `.kpi-s` | 300 / 120 / 72 | The only sizes for numbers, with `.unit` |
| UI | 34 / 26 / 23 / 22 | Inside app cards: heading / row / secondary / small |

## Canvas, grid and zones

| Format | Size | `data-format` |
|---|---|---|
| Portrait (the default) | 1080 × 1350 | `portrait` |
| Square | 1080 × 1080 | `square` |
| Story / reel | 1080 × 1920 | `story` |
| Landscape (a LinkedIn link image) | 1200 × 627 | `landscape` |
| Banner (the LinkedIn page cover) | 1584 × 396 | `banner` |

**12 columns, 72 px margins, 24 px gutters.** A column is 56 px and the pitch is 80 px. Column *n* starts at x = 72 + (n − 1) × 80. A span of *k* columns is 80k − 24 wide.

| Columns | x | Width |
|---|---|---|
| 1–12 | 72 | 936 |
| 1–6 / 7–12 | 72 / 552 | 456 |
| 1–8 / 5–12 | 72 / 392 | 616 |
| 1–4 / 5–8 / 9–12 | 72 / 392 / 712 | 296 |

| Zone | Rule |
|---|---|
| Logo | (72, 72), injected by the kit, alone |
| Title | top y 200 |
| Content | from y 488 to H − 120 |
| Bookend statement | `.event` line, a 28 px gap, then `.statement`, in one wrapper anchored at **bottom 120**, columns 1–11. When a drawing, a list or a frame needs the room below, the statement takes the title's place at **top y 200** instead (`18` frame 1, `53` frames 1 and 5, `64`) |
| Pictures | Full bleed, or on the grid with 14 px corners, or in a construction frame |
| Story | All content between y 250 and y 1580 (Instagram covers the rest); logo at y 250 |
| Landscape 1200 × 627 | A link image. 60 px margins, logo at (60, 56); one statement and one picture, nothing below H − 60 |
| Banner 1584 × 396 | The LinkedIn page cover. Logo top-right (the kit puts it there); the profile picture covers the bottom-left corner, so keep content right of x 420 |

Position blocks absolutely (`class="abs" style="left; top; width"`). A post is a poster, not a web page. **Tops align. Where two blocks end close together, bottoms align too.** The gap between groups is at least twice the gap inside one. At least 40 % of the post is empty.

## Carousels

2–5 frames of the same format, never more.
- **Frame 1** is the hook: a statement or a picture, never a list.
- **The inner frames** share one layout and only the content changes.
- **The last frame** closes: what to do, or who to ask.
