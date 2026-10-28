# Layout: page, grid, type and fitting content

Contents
- Page, grid, type: the page and its zones, columns and spans, the 11 px baseline, the spacing scale, the type scale, typographic details
- Fitting content on a page: the page budget, what to do when a page overflows, continuing a clause on the next page, what cannot continue

## Page, grid, type

| | |
|---|---|
| Page | 210 × 297 mm (794 × 1123 px). `@page { size: A4; margin: 0 }`. Backgrounds always print. |
| Columns | 12 × 40 px, 14 px gutters (pitch 54), 80 px side margins, 634 px of content. Column *n* starts at x = 80 + (n − 1) × 54, and a span of *k* columns is 54k − 14 wide. |
| Spans | 1–2 = 94 (hanging numbers, kv labels) · 1–3 = 148 (terms, amounts) · 1–4 = 202 · 1–6 = 310 · 1–8 = 418 · **3–12 = 526, the reading measure** · 1–12 = 634 |
| Baseline | 11 px. Every line-height is a multiple of 5.5 and every space a multiple of 11. The engine pads each block and each table, list and definition row to whole baselines, so every block on every page starts on the 11 px grid. |
| Zones | Logo at top 44. `.pg-body` runs from y 110 to y 1045. The footer line sits at y 1067. `--foot` (78 px) is the distance from the page's foot to the body's foot; `.pg-body.at-foot` puts a short note on y 1045. |

**Spacing scale.** `--s1` 11 · `--s2` 22 · `--s3` 33 · `--s4` 44 · `--s6` 66 · `--s8` 88 (and `--s05` 5.5 between a label and its value). Utilities `.mt1` … `.mt8`, `.mt0`.

| Step | Use |
|---|---|
| 5.5 | A mono label and its value; a name and the role under it is 0. |
| 11 | Within a group: heading → text, paragraph → paragraph, clause items, list items. |
| 22 | Between parts of one component: title → lead, text → table, quote → caption. |
| 44 | Between sections: clause → clause, block → block. A heading sits 11 under its rule and 44 below the section before it. |
| 66 | Under the page title (`.pg-title`, `.appx`), and between major groups on a page. |

**Type scale**

| Class | px (size/line) | pt | Tracking | Use |
|---|---|---|---|---|
| `.d-title` | 60/66 | 45 | −0.05em | Cover title. An ink line plus `<span class="grey line">`. |
| `.cv-num` | 264, trimmed to cap height | | −0.06em | The Index cover numeral. |
| `.n-xl` `.n-l` `.n-m` | 44/44 · 30/33 · 15/22 | | −0.05 · −0.045 · −0.012em | Figures and prices. Tabular figures, `.unit` for the unit (half size, grey, never grows the line). |
| `.h1` | 28/33 | 21 | −0.03em | Page or appendix title (an ink line, optionally with a grey line) |
| `.lead` | 18/27.5 | 13.5 | −0.014em | The single paragraph under a title |
| `.h2` | 15/22 | 11.25 | −0.012em | Clause heading, party name, a person's name |
| body | 14/22 | 10.5 | 0 | Reading text, about 68 characters per line on the measure |
| `.kv dd`, clause numbers | 13/22 | 9.75 | 0 | Values in key-value lists, tabular |
| `.small` | 12/16.5 | 9 | 0 | Notes, captions, secondary table text |
| `.meta` | 10/16.5 Mono | 7.5 | +0.03em | Labels, footer, file names |

Running text (`p`, `li`, `dd`, `td`) has `text-wrap: pretty` and Norwegian hyphenation (`hyphens: auto` with `lang="nb"`, `hyphenate-limit-chars: 12 7 6`: only words of 12+ letters, never fewer than 7 before or 6 after the break). Headings, labels and figures never hyphenate, and headings use `text-wrap: balance`. Use «» for quotes, an en dash for ranges (1.–31. oktober), the minus sign for negative figures (−13 %), and `&nbsp;` as the thousands separator.

## Fitting content on a page

**Page budget.** The body holds **85 baselines** (935 px, 11 px each). Measured heights, in baselines, spacing included:

| Part | Baselines |
|---|---|
| Page title, ink line + grey line (`.pg-title`, with the 66 under it) | 12 · a one-line title 9 · each `.lead` line +2.5, plus 2 |
| Appendix header (`.appx`: label, title pair, a one-line lead, the 66 under it) | 21 |
| Running text on the measure (about 68 characters per line) | 2 per line, +1 between paragraphs |
| Clause heading (rule + `.h2`) | 3, +1 before the first item |
| Clause item | 2 per line, +1 between items |
| Between two clauses or blocks | 4 |
| Table: head · row · row with a `.small` line · total | 2 · 4 · 6 · 4 |
| Definition list row: one line · two lines | 4 · 6 |
| Callout with n lines of text | 5 + 2n |
| Key figures row (`.figs`) · parties (`.parties`, three kv rows) | 10 · 12 |
| Signature block: heading, one-line lead, three fields · four fields | 35 · 41 |
| Colophon (`.end`) | keep the last 7 baselines of the page free |

Add up a page before you write it. A full page of clauses is about 3 clauses of 4 two-line items.

**When a page overflows,** fix it in this order:
1. Move the last whole clause, block or table to the next page.
2. Split a clause between two items with `data-cont` (below). Never split inside an item or a paragraph.
3. Move optional parts out: a callout, a key-figure row, a note.
4. Cut words. Never shrink type, line height, margins or spacing, and never set body text in `.small` to make it fit.
5. Add a page. Pages are cheap. Then update typed page references («se side 4»); `data-ref` numbers update themselves.

Never leave a heading at the foot of a page: a clause heading needs at least two of its items, or the whole clause, under it. Keep the signatures together with the last clause or the closing sentence, and keep both signature columns on one page.

**Continuing a clause on the next page.** `data-cont` on a clause continues the one before it: no rule, no heading, and the items go on from the last number (4.3 → 4.4). `data-sub="3"` sets the count by hand (the first item becomes 4.4). `data-n="7"` on a normal clause restarts the numbering at 7.

```html
<!-- end of page 4 -->
<section class="clause" id="k4"><h2 class="cl-h"><span class="cl-n"></span>Pris og betaling</h2>
  <ol class="cl-items"><li id="k4-1">…</li><li id="k4-2">…</li><li id="k4-3">…</li></ol></section>
<!-- top of page 5 -->
<section class="clause" data-cont>
  <ol class="cl-items"><li id="k4-4"><span class="cl-n"></span><div><p>…</p></div></li></ol></section>
```

**What cannot continue across pages today, and what to do instead:**
- **Tables** (`.ptable`): split into two tables, repeat the `thead` on the second, and put the `tfoot` total only on the last one. If the reader needs it, end the first part with a `.small` note («Fortsetter på neste side»).
- **Definition lists** (`.deflist`): split between two rows into two `dl.deflist`, with the same `--dl` on both.
- **Blocks** (`.block`, signatures, letters): they don't continue. Move the whole block. If it is longer than a page, end it and start a new block with its own heading on the next page.
- **Single items, paragraphs, callouts, key-figure rows, rails, quotes, charts:** never split. Move them whole.
