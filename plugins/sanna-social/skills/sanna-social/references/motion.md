# Motion

Every post plays once and rests. LinkedIn and Instagram autoplay video silently in the feed: the motion is how a post earns the second look, and the still is what stays.

- **Every motion has a job:** reading order (the title first), explanation (rows checked, numbers counting, plates separating) or arrival (a drawing assembling, a photo resolving in its frame).
- **One curve:** the kit's `--ease`. No bounce, no overshoot, nothing flies across the post. Blocks rise 24 px and rows lift 12 px.
- **One timing table.** Every template follows it. If you add a line, move every later `--d` by 100 ms, and never go past 2.5 s.

| Role | `--d` | Arrival |
|---|---|---|
| The poster layer: surface, photo, tile, frame, rules, the drawing's ground | present at t=0 | none, or `.drift` on a photo |
| Event line, ruled labels | 100 | fade |
| Title or statement | 100 alone · 250 under an event line · 550 on a full-bleed photo | `data-words` |
| Picture or container contents: photo reveal, drawing parts, cells, app card | 300 (app card 450) | plate · hfig · cells |
| Rows, list items, logos | 700 + 75 per row | lift |
| Numbers | their block's `--d`, count 1200 ms | count (never years, percentages or single digits) |
| Secondary: by-line, body, source | after the last row, by 1300 | fade |
| The one orange | 1600 | draw · pop · the lit word |
| Carousel frames 2… | Fixed parts don't re-arrive; only what changes animates, from 150 | |

- **t=0 is the thumbnail.** At a third of the size, the first frame must already be a post: the photo, the tile or the frame is there.
- **Landed by 2.5 s, at rest by 3.0 s.** The video holds the rest; it is at least 6 s long.
- **Nothing loops inside the post,** nothing shimmers or bounces, and the logo doesn't move. The platforms loop the video; that is fine, because the post rests long enough.
- Opaque things that arrive over a texture or a photo use `plate` (never `rise`), so nothing is ever half-transparent over the glyph hills.

| Attribute | Effect |
|---|---|
| `data-words` | Words rise out of a soft blur, 38 ms apart. `<em>` words turn orange after landing. |
| `data-in="rise / lift / fade / pop / draw / grow / plate / open"` + `style="--d:300ms"` | Basic arrivals. `plate` for tiles and cards; `open` with `--dy` for a part that settles into place |
| `data-count="2100"` | Counts up (`data-dur` in ms) |
| `data-type="…"` | Types into a chat bubble |
| `data-glyph="reveal"` | A photo resolving out of glyphs (inside a `.cframe`) |
| `data-gfig` | A glyph figure building row by row (inside a `.cframe`) |
| `.hfig` + `--d`, `--da` | A hairline drawing assembling part by part, the accent at `--d` + `--da` |
| `.hfig[data-explode]` + `--dy` per part | Teardown plates sliding apart from the closed stack |
| `data-cells`, `data-ht` | Cell charts building in |
| `data-field` | A quiet glyph texture building in |
| `class="drift"` on an `<img>` | A slow push on a full-bleed photo |

In the page: `?still` shows the final frame, `?t=1200` the exact frame at 1.2 s, and `?check` the grid, the zones, text under 22 px and the orange count. `prefers-reduced-motion` gives fades only.
