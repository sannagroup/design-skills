# Motion

Every post plays once and rests. LinkedIn and Instagram autoplay video silently in the feed: the motion is how a post earns the second look, and the still is what stays.

- **Every motion has a job:** reading order (the title first), explanation (rows checked, numbers counting, plates separating) or arrival (a drawing assembling, a photo resolving in its frame).
- **One curve:** the kit's `--ease`. No bounce, no overshoot, nothing flies across the post. Blocks rise 24 px and rows lift 12 px. Teardown plates use the second curve, `--ease-move`.
- **One timing table.** If you add a line, move every later `--d` by 100 ms, and never go past 2.5 s.

| Role | `--d` | Arrival |
|---|---|---|
| The poster layer: surface, photo, tile, frame, rules, the drawing's ground | present at t=0 | none, or `.drift` on a photo |
| Event line, labels | 100 | fade |
| Title or statement | 100 alone · 250 under an event line · 550 on a full-bleed photo | `data-words` |
| Picture or container contents: photo reveal, drawing parts, app card | 300 (app card 450) | plate · hfig · glyph reveal |
| Rows, list items, logos | 700 + 75 per row | lift |
| Numbers | their block's `--d`, count 1200 ms | count (tabular figures), but never years, percentages, single digits, or the post's hero number (the thumbnail would read 0) |
| Secondary: by-line, body, source | after the last row, by 1300 | fade |
| The one orange | 1600 | draw · pop · the lit word · the drawing's accent |
| Carousel frames 2… | Fixed parts don't re-arrive; only what changes animates, from 150 | |

- **t=0 is the thumbnail.** At a third of the size, the first frame must already be a post: the photo, the tile, the frame or the drawing's poster parts are there.
- **Landed by 2.5 s, at rest by 3.0 s.** The video holds the rest; it is at least 6 s long.
- **Nothing loops inside the post,** nothing shimmers or bounces, and the logo doesn't move. The platforms loop the video; that is fine, because the post rests long enough.
- Opaque things that arrive over a photo, a textured drawing or the glyph inset use `plate` (never `rise`), so nothing is ever half-transparent mid-motion.

| Attribute | Effect |
|---|---|
| `data-words` | Words rise out of a soft blur, 38 ms apart (faster for long quotes). `<em>` words turn orange after landing. |
| `data-in="rise / lift / fade / pop / draw / grow / plate / open"` + `style="--d:300ms"` | Basic arrivals. `plate` for tiles and cards; `draw` for rules (left to right); `open` with `--dy`/`--dx` for a part that settles into place |
| `data-out` + `--d` | Something that gives way: a state swap between carousel frames |
| `data-count="2100"` | Counts up (`data-dur` in ms) |
| `data-type="…"` | Types into a chat bubble (`data-speed` ms per character) |
| `data-glyph="reveal"` | A photo resolving out of glyphs (inside a `.cframe`) |
| `.hfig` + `--d`, `--da` | A hairline drawing assembling part by part, the accent at `--d` + `--da` |
| `.hfig[data-explode]` + `--dy` per part | Teardown plates sliding apart from the closed stack |
| `data-poster` | On a drawing part (or the whole `.hfig`): there at t=0, no arrival |
| `class="drift"` on an `<img>` | A slow push on a full-bleed photo |

A custom arrival in a post's own CSS goes under `.p-….is-on` (the kit adds `is-on` when the post plays), uses `var(--ease)` and `animation-fill-mode: both`, and its keyframes are named `p-…` too.

In the page: `?still` shows the final frame, `?t=1200` the exact frame at 1.2 s, and `?check` the grid, the zones, text under 22 px and the orange count and area. `prefers-reduced-motion` gives fades only.
