# Components: the kit's vocabulary

Contents
- The skeleton
- Document and page attributes
- Tokens
- Covers: the parts
- Components
- From an older kit
- A document's own CSS

`examples/komponenter.html` shows every part below on the page, with its class name. Assemble it and open it when you want to see one.

## The skeleton

```html
<main class="doc" data-title="Tilbud til Nordhavn" lang="nb">
  <section class="page cover" aria-label="Forside">
    <div class="pg-body">
      <p class="eyebrow">Tilbud · 4. november 2026</p>
      <h1 class="d-title mt2">Ink line <span class="grey line">grey line</span></h1>
    </div>
  </section>
  <section class="page" aria-label="Pris">
    <div class="pg-body">
      <header class="pg-title"><h2 class="h1">The point <span class="grey line">continues here</span></h2></header>
      …
    </div>
  </section>
</main>
```

Everything on a page goes inside `.pg-body`, except a letter's `.letterhead` and `.letter-body`.

## Document and page attributes

On `<main class="doc">`:
- `data-draft` prints «Utkast – ikke juridisk gjennomgått» at the top right of every page. `data-draft="…"` sets other text.
- `data-example` adds «Eksempel» to every footer. Only for demos.
- `data-paper="white"` gives a white sheet for office printers.
- `lang="en"` switches the footer, draft marker, overflow label and hyphenation to English.
- `data-title="…"` is the footer title and the fallback `<title>`.

On a `<section class="page">`:
- `class="page cover"` makes the body a flex column; the footer leaves out the title.
- `data-chrome="off"`, `data-header="off"`, `data-footer="off"` turn off the header (logo and draft marker) or the footer.
- `data-title="…"` replaces the footer title on that page.
- `aria-label="…"` names the page for a screen reader.

Inline: `<span class="confirm" data-confirm="why">9 900 kr</span>` marks one fact that still needs confirming. It shows a red «bekreft» badge on screen and in print, and `render.mjs` lists it. Wrap the figure or the name, not a whole sentence.

The engine injects the header and the footer. Page 1 carries the Sanna logo in Ink; every page after it carries the same logo in Grey, as a quiet running head. The footer has the title on the left and «Side 2 av 5» on the right. `?page=N` in the URL shows one page alone.

## Tokens

Use these in your own CSS, and nothing else. They are sanna.no's values (landing-page, `src/opco/options/flate/theme.ts`).

| Token | Value | Use |
|---|---|---|
| `--fg` | Ink `#2F1602` | Titles, values, emphasis, the ink rule |
| `--body` | Body `#5E4F44` | Reading text, labels |
| `--fine` | Fine `#76675C` | Small print, notes, captions |
| `--grey` | Grey `#9C8F84` | Second line of a title, 21 px and up only; the running logo |
| `--bg` | Paper `#FCFAF4` | The sheet |
| `--inset` | Inset `#E8E0D2` | Chart bars, empty progress |
| `--chip` | Chip `#EDE6DA` | A waiting pill |
| `--line`, `--rule` | Line `#E4DCCD` | Hairlines between rows |
| `--rule-ink` | Ink | Where a group starts: a party, a figure, a step, a signature, the callout, a table's total |
| `--rule-strong` | Ink 64 % | A signature line |
| `--orange` | Ember `#FF5A00` | The one mark |
| `--green`, `--olive` | `#9EAB29`, `#5D6611` | Checks and dots; text on a green pill |
| Space | `--s05` 5.5 · `--s1` 11 · `--s15` 16.5 · `--s2` 22 · `--s3` 33 · `--s4` 44 · `--s6` 66 · `--s8` 88 | |
| Width | `--w12` 642 · `--w9` 480 · `--w8` 426 · `--w6` 318 · `--w4` 210 · `--w3` 156 · `--w2` 102 · `--x4` 162 (col 4's offset) | |

## Covers: the parts

`.page.cover > .pg-body` is a flex column from y 110 to y 1045. Whatever carries `.push` pushes itself and what follows to the foot. That is the whole layout engine of a cover. Compose with these parts:

| Part | Markup | Notes |
|---|---|---|
| Eyebrow | `p.eyebrow` | Type · date, after a small ink square. `.eyebrow.o` makes the square orange (it counts). |
| Title pair | `h1.d-title` + `<span class="grey line">` | Geist 500, 54/60.5. The ink line names the document, the grey line makes it specific. |
| Lead | `p.lead.mt3.w9` | One sentence or two: what the document decides or promises. |
| Statement | `p.statement.w9` | The answer in one sentence, when the document has one («Oktober er nesten i boks»). A `.lit` phrase is the page's orange. |
| Facts | `div.facts` > `.fact` > `p.label` + `p.v` | Ruled rows: the two to four things this reader checks first. |
| Key figures | `div.figs` | Three or four numbers that are the point of the document. |

The three covers in `komponenter.html` stack these parts three ways: the title on top and the facts at the foot; the facts on top and the title at the foot; the title, a statement and figures. A cover has no picture, no card and no numeral: its weight comes from the title, the space around it and the order of the parts.

## Components

| Component | Markup |
|---|---|
| Page title | `header.pg-title` > `h2.h1` (+ `<span class="grey line">`) + optional `p.lead` or `.facts`. 44 below it. The first page title of a document with no cover is `h1.h1`. |
| Appendix header | `header.appx` > `p.eyebrow` («Vedlegg A») + `h2.h1` + `p.lead`. 44 below it. `data-toc="Vedlegg A · …"` lists it in the contents. |
| Numbered clause | `section.clause#k4` > `h3.cl-h` > `span.cl-n` + text, then `ol.cl-items` > `li#k4-1` > `span.cl-n` + `div` > `p`. The heading in cols 1–3 with its number in Fine, the items on the measure. The engine fills every number. `p.cl-lead` holds an unnumbered paragraph on the measure, `div.cl-more` a table or callout, `.full` something at full width. A hairline marks where each clause starts. |
| Cross-reference | `<span data-ref="k4-1"></span>` renders «4.1». Never type a clause number. |
| Unnumbered block | `section.block` > `h3.cl-h` + `div.cl-more` or `p.cl-lead`. Same two columns, no rule, no number. |
| Section | `section.sec` > `h3.h2` (+ an optional grey line) + content. The heading on top and content at full width: for reports, guides and offers. 44 above it. |
| Side label | `div.split` > a label + text on the measure. |
| Columns | `div.cols` > `div` × n, each under an ink rule, 22 apart. `style="--n:3"` sets how many (default 2), `style="--cols: var(--w4) minmax(0, 1fr)"` other widths. Inside: `.label`, `.h3` or `.h2`, `p`, `.small`, `.ticks`, `.kv`. For things side by side the reader compares; a list or a table otherwise. |
| Parties | `div.cols` > `div.party` > `p.label` + `p.h2` (the name) + `dl.kv`. |
| Facts | `div.facts` > `div.fact` > `p.label` + `p.v` (+ `<span class="small">` for a note). Ruled rows, the label in cols 1–4. On a cover, under a page title, or in a section. |
| Key-value list | `dl.kv` > `dt` + `dd`. `style="--kv: 102px"` sets the label's width. |
| Definition list | `dl.deflist > div > dt + dd`. `style="--dl: var(--w4)"` widens the term column; `.muted` sets it in Fine. |
| Table | `table.ptable` with `thead`, `tbody`, `tfoot > tr.total` (an ink rule above it), `tr.muted`. Two columns: the last is the amount, right-aligned, tabular. More columns: `<colgroup><col class="c3"><col><col class="c3"></colgroup>` (`c2` `c3` `c4` = 102, 156, 210), `td.body` for a quieter column, `.r` / `.l` to align. A second line in a cell: `<span class="small">`. `render.mjs` adds the column up against the total; put `data-nosum` on a row that isn't part of it. |
| Key figures | `.figs` > `div` > `p.label` + `p.n-l` (with `.unit`) + `p.small`. Three ruled columns; `.figs.four` for four, with the numbers smaller. |
| Callout | `.callout` > `p.eyebrow` + `p`, once per document: a note between an ink rule and a hairline. `.eyebrow.o` when it is what the reader must do (it counts as the orange). `.callout.split` adds one figure on the right. |
| Ticks | `ul.ticks > li`. The green check is added by the engine: what is included. `.ticks.two` for two columns. |
| Done rows | `ul.done > li` > `span.ok` + `div` (`.h3` + `.small`) + `p.n-m` (with `.unit`). |
| Pill | `span.pill` green (done, on track), `.pill.q` neutral (waiting), `.pill.o` orange (the reader must act; it counts as the orange). |
| Progress | `div.seg[data-of="4"][data-on="3"]` counts steps. `div.meter[data-of="129"][data-on="128"]` shows a true ratio; `.meter.o` marks what is left in orange (it counts). Never draw a ratio you can't state in the words beside it. |
| List | `ul.list` (no markers, `<b>` for the item name), `.list.dot` with a marker, `.list.ink`. |
| Steps | `ol.steps > li` > `span.step-n` (the engine numbers an empty one, in Grey) + `p.h3` + `p`. Three ruled columns, or `style="--n:4"`. |
| Pull quote | `figure.pquote > blockquote + figcaption` (`.h3` name, `.small` role). The words on the measure. A real customer's words, verbatim, from `facts.md`. |
| Statement | `p.statement`. One big sentence; a `.lit` phrase is the page's orange. |
| Bar chart | `figure.bars[data-values][data-labels][data-sub][data-hi][data-lit][data-div][data-label]` + `figcaption.small`. On paper, fills its container, from zero. `data-hi` marks a bar in Ink, `data-lit` in orange (it counts). `data-h` sets the height. `data-label` is the description a screen reader gets. |
| Signatures | `div.sign` > `div.sign-col` × 2 > `.label` + `.h2` («For Sanna Regnskap AS») + `.sign-f` fields (44 px to write on, a line, the `span.small` label under it). `.sign-f.tall` gives 77 px for the signature. A pre-filled value goes in `span.sign-v`. Inside a `.block`, it spans both columns. |
| Table of contents | `ol.toc[data-toc]`, filled from every clause and every `[data-toc]` element (optional `data-toc-n`). |
| Letter | `.letterhead` > `.lh-to` (`p.label` + `p`) + `dl.lh-ref.kv` («Vår ref.», «Deres ref.», «Dato»), then `.letter-body` (`h2.h2.lh-subject`, text, `.lh-sign`, `dl.kv.lh-cc`). The recipient sits in the C5/DL envelope window; the body starts at y 352 in cols 1–9. No `.pg-body` needed. |
| Closing line | `div.end > div.colophon` > two `p.small`: the company with its org.nr., and hei@sanna.co. On the body's foot on a last page. |
| Foot note | `div.pg-body.at-foot` holds a short note on y 1045, on a page with no other body (a letter). `div.pg-body.bottom` anchors a whole body to the foot. `.pg-body.flow` makes any page's body a flex column, so `.push` works. |
| Helpers | `.mt0` `.mt05` `.mt1` `.mt15` `.mt2` `.mt3` `.mt4` `.mt6` `.mt8` (0 to 88 px), `.text` (the measure, cols 4–12), `.w9` `.w8` `.w6`, `.small`, `.label`, `.grey`, `.ink`, `.num` (tabular, no wrap), `.lit`, `.spread` (two things on one line, baseline-aligned). The engine keeps numbers and their units, dates and «AS» on one line. A long word in a narrow column takes `&shy;`. |

## From an older kit

sanna-docs-design 4.1 sets titles, quotes and numbers in Geist, where 4.0 used a serif. The markup is the same: put the document's `<main>` in a fragment, assemble it, and look for titles that now break differently.

sanna-docs-design 4.0 removed every picture and every filled surface. When you update a document from 3.x into the new kit, swap the parts like this. The kit's QA names any old part left on a page.

| 3.x | 4.0 |
|---|---|
| `.horizon`, `.media` with `img[data-art]`, `.ui-card` on a cover | Nothing: compose the cover from the title, a lead or statement, and `.facts`. Put the facts the white card carried in `.facts`. |
| `.cv-num`, `data-surface="night"` | Nothing: a `.statement` or `.figs` carries the number. |
| `div.cards` > `.card` | `div.cols` > `div` |
| `.card.party` with `p.h3` | `.party` with `p.h2` |
| `.card.facts` | `.facts` (ruled rows) |
| `.card.nest` > `.panel` around a chart or table | The chart or table on paper |
| `.card.nest.sign` > `.panel.sign-col` with `p.h3` | `.sign` > `.sign-col` with `p.h2` |
| `.pquote.withphoto` | `.pquote`, words only |

## A document's own CSS

Check the tables first. If a document still needs its own CSS, put a `<style>` before `<main>` and prefix every class with `s-`. Use the kit's tokens and keep every height a multiple of 11. Never restyle a kit class, a colour, a font or a type size, and never add a fill, a radius or a shadow; `assemble.py` warns when you do.
