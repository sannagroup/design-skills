# Fitting content on pages

Pages never reflow. You decide what goes on each page, so add each page up before you write it, and fix overflow by moving content, never by shrinking it.

## The page budget

The body runs from y 110 to y 1045: **85 baselines** of 11 px. Measured heights, spacing included:

| Part | Baselines |
|---|---|
| Page title, ink + grey line (with the 44 under it) | 11 · a one-line title 8 · with a `.lead`, +2 and +2.5 a line |
| Appendix header (eyebrow, title pair, one-line lead, 44 under it) | 16 |
| Running text on the measure (about 62 characters a line) | 2 a line, +1 between paragraphs |
| Clause item (about 56 characters a line, the heading beside it) | 2 a line, +1 between items, +1 for the clause's rule |
| Between two clauses or blocks | 3 |
| Section (`.sec`): heading with a grey line · one line | 7 · 5, and 4 above it |
| Table: head · row · row with a `.small` line · total | 2 · 4 · 6 · 4 |
| Definition list row: one line · two lines · three lines | 4 · 6 · 8 |
| Callout with n lines of text: with a title · without | 6 + 2n · 4 + 2n |
| Key figures (`.figs`) | 10 |
| Facts (`.facts`), per row of one-line values | 4 |
| Parties (`.cols` > `.party`, three key-value rows) | 11 |
| Steps (`.steps`, two lines of text) | 12 |
| Pull quote, two lines, with name and role | 11, +2.5 per extra line |
| Bar chart on paper, with a one-line caption | 22, +1 per 11 px of `data-h` over 165 |
| Signatures: two fields · three · four | 21 · 27 · 33 |
| Closing line (`.end`) | keep the last 3 free |

A full page of clauses holds about three clauses of four two-line items.

## When a page overflows

The kit marks it: a red frame and «Innholdet går over siden – flytt innhold», on screen and in the PDF. `render.mjs` names the page. Fix it in this order:

1. Move the last whole clause, block or table to the next page.
2. Split a clause between two items with `data-cont` (below). Never split inside an item or a paragraph.
3. Move an optional part out: a callout, a key-figure row, a note.
4. Cut words.
5. Add a page. Pages are cheap. Then fix any typed page reference («se side 4»); `data-ref` numbers update themselves.

Never shrink type, line height, margins or spacing, and never set body text in `.small` to make it fit.

**Keep together.** A clause heading needs at least two of its items under it, or the whole clause. Signatures stay with the last clause or the closing sentence, and both signature columns stay on one page.

## Continuing a clause

`data-cont` on a clause continues the one before it: no rule, no heading, and the numbers go on (4.3 → 4.4). `data-sub="3"` sets the count by hand, so the first item becomes 4.4. `data-n="7"` on a normal clause restarts the numbering at 7.

```html
<!-- foot of page 4 -->
<section class="clause" id="k4"><h3 class="cl-h"><span class="cl-n"></span>Pris og betaling</h3>
  <ol class="cl-items"><li id="k4-1">…</li><li id="k4-2">…</li><li id="k4-3">…</li></ol></section>
<!-- top of page 5 -->
<section class="clause" data-cont>
  <ol class="cl-items"><li id="k4-4"><span class="cl-n"></span><div><p>…</p></div></li></ol></section>
```

## What cannot continue

- **Tables:** split into two tables. Repeat the `thead` on the second, and put the `tfoot` total only on the last. End the first part with a `.small` «Fortsetter på neste side» if the reader needs it.
- **Definition lists:** split between two rows into two `dl.deflist` with the same `--dl`.
- **Blocks** (`.block`, signatures, a letter): move the whole block. If one is longer than a page, end it and start a new block with its own heading.
- **Items, paragraphs, callouts, key figures, steps, quotes, charts:** never split. Move them whole.
