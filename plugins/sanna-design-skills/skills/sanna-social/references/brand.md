# Brand: the idea, colour, type and grid

- [The idea](#the-idea)
- [Surfaces and colour](#surfaces-and-colour)
- [Type](#type)
- [Canvas, grid and zones](#canvas-grid-and-zones)
- [Carousels and stories](#carousels-and-stories)

## The idea

**Sanna is warm paper, pressed ink and precise drawings.** Sanna is an accounting firm with its own accountants and its own technology. A post should feel the same way: human and calm on the surface, quietly precise underneath. Think of an editorial studio's feed, not a SaaS template.

The mood comes from two places. **Legora:** generous air, big confident type, structure from the grid and space, small mono details, cinematic photography. **Lovable:** one thing per post, big, with very little text. When that thing is the product, it floats on the glyph inset, never on a gradient.

A post is read in 1.5 seconds, at a third of its size, between two other things. So: one idea per post; type as the hero at a calm size; at most one orange thing, on the thing to remember, and often none; real things only; motion that explains and then rests. The same holds for every subject, from a deadline to a Christmas greeting.

## Surfaces and colour

| Token | Hex | Use |
|---|---|---|
| `--paper` | `#FBF8F0` | Paper surface |
| `--paper-card` / `--paper-inset` / `--paper-line` | `#F3EEE4` / `#E9E2D5` / `#E6DFD2` | Tiles, wells, hairlines on Paper |
| `--ink` / `--ink-body` / `--ink-grey` | `#2F1602` / `#5E4F44` / `#9C8F84` | Titles / body / the grey line and labels |
| `--night` | `#1A120D` | Night surface |
| `--night-card` / `--night-inset` / `--night-line` | `#231812` / `#2D2018` / `#3A2B21` | Tiles, wells, hairlines on Night |
| `--milk` / `--milk-body` / `--milk-grey` | `#F3ECE0` / `#CDBFAE` / `#8E7F71` | Titles / body / the grey line on Night (never pure white) |
| `--orange` | `#FF4800` | The one orange mark |
| `--green` / `--green-deep` / `--green-tint` | `#9DBE1E` / `#4F7300` / `#E9F0BF` | Done, included, passing: ticks and status pills. Never for text. |
| `--peach` | `#FCE6DA` | Only for the one row inside drawn UI that needs attention. Never a flat surface (the peach mosaic is a picture, below). |
| `--mosaic-sand` / `--mosaic-peach` / `--mosaic-green` | `#E1D8CA` / `#FFD1BB` / `#D9DCB7` | Under a mosaic field's picture (its average), so a render without www.sanna.no still reads. The kit sets them. |

In a post's CSS, prefer the surface-aware tokens the kit sets on each `<article>`: `--bg`, `--fg`, `--body`, `--grey`, `--card`, `--inset`, `--line`, `--rule`. They give the right value on Paper and on Night, so a block can move between surfaces unchanged.

**The surfaces' top light.** Paper and Night carry a barely-there vertical gradient of their own colour, lighter at the top, like sanna.no's buttons but quieter. The kit draws it on the post and on a Paper or Night pane; never add another.

**Depth.** No shadows. Cards are screens laid flat: a fill and a 1 px hairline. The one exception: a white card standing on a mosaic field gets sanna.no's soft shadow at feed scale (the site's values × 2), because a flat card loses its edge on a busy landscape. The kit draws it under `.mosaic > .app`, a pane's or a tinted inset's card and a team card; never write a shadow yourself.

**Mosaic fields.** sanna.no's glyph landscapes, from www.sanna.no, as a surface. The kit picks the wide or the tall picture from the element's shape. A field is Paper-family (whatever it holds takes the Paper tokens), so it sits on a Paper post.

| Tint | Means | Use it for |
|---|---|---|
| `sand` | Calm, the default, everyday | A product card at rest, a person on the team, anything without a reason for colour |
| `peach` | People, warmth, a customer, the one thing that needs you | A new colleague, a customer's card, a reminder |
| `green` | Done, included, verified, statsautorisert | A finished status, «alt er med», the statsautoriserte |

Where a field shines: a split pane (`data-mosaic` on the `.pane`), the band a white card stands on (`.mosaic`, or `.inset[data-tint]`; a band may bleed off the canvas edge like a photo), and a team card's frame. Never behind text. One field usually reads stronger than two, and a field over the whole canvas leaves the words no ground.

**Photos.** Full bleed, with the Night scrim (`.scrim-b`, `.scrim-t`) under any text: the only gradient a post adds (the surfaces' top light is the kit's). Or on the grid with 14 px corners. Or inside a construction frame. Or, for a customer quote, the customer's wide duotone as the field across the top.

**Feed rhythm.** Alternate Night and Paper from post to post, so the profile grid reads as one calm block.

## Type

Sizes in px on the 1080 canvas. A phone shows the post at about a third of this size.

| Class | Size / line-height | Use |
|---|---|---|
| `.statement` | 88 / 1.0 | Bookend statements: covers, photo posts, closings |
| `.title` | 64 / 1.04 | Every content post: `Ink sentence. <span class="grey line">Grey sentence.</span>` |
| `.h2` | 48 / 1.08 | A big second level, carousel frames |
| `.quote` | 56 / 1.1 | Customer quotes |
| `.h3` | 34 / 1.2 | Group headings, labels on a teardown |
| `.lead` | 34 / 1.38 | The one paragraph under a title |
| `.body` | 28 / 1.45 | Bodies, notes |
| `.event` | Geist 28 | The line above a bookend statement (what, when, where), a short standfirst, a contact line |
| `.meta` | Geist Mono 22 | Labels, sources, file names, axes |
| `.display` / `.kpi` / `.kpi-s` | 300 / 120 / 72 | The only sizes for numbers, with `.unit`; add `.num` for tabular figures |
| UI | 34 / 26 / 23 / 22 | Inside app cards: heading / row / secondary / small |

Two weights, 400 and 500. No italics, no caps. Size and grey make the hierarchy, not weight.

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
| 1–11 / 1–10 | 72 | 856 / 776 |

Positions below are comfortable defaults, not rules: the essence (text inside the margins, a story's safe zone) is in SKILL.md.

| Zone | Default |
|---|---|
| Logo | (72, 72), injected by the kit, alone |
| Title | Top at y 200 |
| Content | From y 488 to H − 120 |
| Bookend statement | `.event` line, a 28 px gap, then `.statement`, in one wrapper anchored at **bottom 120**. When a drawing, a list or a frame needs the room below, the statement takes the title's place at **top y 200** instead |
| Split bookend | The post is Paper; a Night `.pane` (or, sometimes, a mosaic pane: `data-mosaic`) covers the last 40 %, edge to edge, and may bleed. Portrait `top:810px` (540 tall), square `top:648px` (432), story `top:1152px` (768; centre the picture in y 1152–1580, above the reply bar), landscape the right side (`left:720px`). The words sit on Paper, their bottom 72 px above the pane (portrait `bottom:612px`); on landscape they keep the left 60 %. The pane holds one textured drawing or a photo, centred; a mosaic pane holds one white card centred (a team card about 400 wide with its portrait cropped to about 300 tall fits the portrait pane), or nothing |
| Pictures | Full bleed, or on the grid with 14 px corners, or in a construction frame |
| Story | Everything between y 250 and y 1580 (see below); the logo at y 250 |
| Landscape 1200 × 627 | A link image. 60 px margins, logo at (60, 56); one statement and one picture, nothing below H − 60 |
| Banner 1584 × 396 | The LinkedIn page cover. Logo top-right (the kit puts it there); the profile picture covers the bottom-left corner, so keep content right of x 420 |

Position blocks absolutely (`class="abs" style="left; top; width"`). A post is a poster, not a web page. **Tops align. Bottoms align too, if two blocks already end within 96 px of each other;** otherwise the trailing text follows its own group: a lead 48 px under its title, a by-line 40 px under its quote, a source line 32 px under the figure or label it sources. Pulling text to a far bottom tears its group in two. The gap between groups is at least twice the gap inside one. At least 40 % of the post is empty.

## Carousels and stories

**Carousels** are 2–5 frames of the same format, never more. Several `<article>`s in one option make one.
- **Frame 1** is the hook: a statement or a picture, never a list.
- **The inner frames** share one layout, and only the content changes. Parts that stay don't re-arrive on a swipe; only what changes animates, from about 150 ms.
- **The last frame** closes: what to do, or who to ask (`hei@sanna.co` as plain text).
- A LinkedIn carousel is a PDF of stills; Instagram takes the PNGs. One video per post on LinkedIn: the frames joined.

**Stories** (1080 × 1920) are their own grid. Instagram covers the top 250 px with the progress bar and the bottom 340 px with the reply bar, so everything sits between y 250 and y 1580 and the logo moves to y 250. A statement starts high (about y 360); the bottom anchor is y 1580 (`bottom:340px`). The tall middle holds one picture or drawing: don't stretch a feed layout to fill it. A link sticker goes in the strip under y 1580, added in Instagram, never drawn. The feed post and the story of the same news are two files.
