# Components: the kit's vocabulary

Contents
- Document and page attributes
- Covers: the parts
- Components
- A document's own CSS

`examples/komponenter.html` shows every part below on the page, with its class name. Assemble and render it when you want to see one.

## Document and page attributes

On `<main class="doc">`:
- `data-draft` prints «Utkast – ikke juridisk gjennomgått» on every page. `data-draft="…"` sets other text.
- `data-example` adds «Eksempel» to every footer. Only for demos.
- `data-paper="white"` gives a white sheet for office printers.
- `lang="en"` switches the footer, draft marker, overflow label and hyphenation to English.
- `data-title="…"` is the footer title and the fallback `<title>`.

On a `<section class="page">`:
- `data-surface="night"` for a Night cover.
- `data-chrome="off"`, `data-header="off"`, `data-footer="off"` turn off the running header or footer.
- `data-title="…"` replaces the footer title on that page.

Inline: `<span class="confirm" data-confirm="why">9 900 kr</span>` marks one fact that still needs confirming. It shows a red «bekreft» badge on screen and in print, and `render.mjs` lists it.

The engine injects the logo (top-left, small) and the footer (title on the left, «Side 2 av 5» on the right; a cover leaves out the title). `?page=N` in the URL shows one page alone.

## Covers: the parts

`.page.cover > .pg-body` is a flex column from y 110 to y 1045. Whatever carries `margin-top: auto` (`.cv-foot`, `.cv-meta`) pushes itself and what follows to the foot. That is the whole layout engine of a cover. Compose with these parts:

| Part | Markup | Notes |
|---|---|---|
| Kicker | `p.cv-kicker` | Type · date, 14/22 in body grey. Quiet. |
| Title pair | `h1.d-title` + `<span class="grey line">` | 60/66. The ink line names the document, the grey line makes it specific. |
| Lead | `p.lead.cv-lead` | One sentence, max cols 1–8. |
| Foot group | `div.cv-foot` | Wraps kicker, title and lead when they sit at the foot. |
| Ruled row | `div.cv-meta.ruled3` (or `.ruled2`) > `.cell` > `p.meta` + `p.v` | The three or two facts the reader checks first. |
| Numeral | `div.cv-idx` > `p.cv-num` + `.cell` | 264 px, trimmed to cap height, in cols 1–6 beside a ruled note in cols 7–12. One or two digits that mean something. |
| Drawing | `figure.cv-fig[data-art="avtale"]` or `[data-art="spec"]` | A static line drawing in cols 5–12, y 154–616. `avtale` is an isometric teardown of an agreement with an orange signature line. `spec` is a spec poster of one app card with an orange fixed-price line. |
| Night | `data-surface="night"` on the page, `.cv-night` on it | Milk on espresso. `.cv-night` pins the first ruled row to the top and adds air under the title. |

`.cv-ed`, `.cv-index` and `.cv-art` are labels with no CSS. Only `.cv-night` has rules. The four arrangements in `komponenter.html` are four ways to stack these parts, not the only four.

Only `avtale` and `spec` exist as drawings. The kit's engine draws them in full ink in the teardowns' three line weights (outline 1 px, edge 0.7 px, crease 0.625 px on the page), as in sanna-slides. Don't draw cover art inside a document: a new drawing belongs in the kit. No glyphs, icons or photos on a cover.

## Components

| Component | Markup |
|---|---|
| Page title | `header.pg-title` > `h1.h1` (+ `<span class="grey line">`) + optional `p.lead`. 66 below it. |
| Appendix header | `header.appx` > `p.meta` («Vedlegg A», in ink) + `h1.h1` + `p.lead`. No rule; 66 below it. |
| Numbered clause | `section.clause#k4` > `h2.cl-h` > `span.cl-n` + text, then `ol.cl-items` > `li#k4-1` > `span.cl-n` + `div` > `p`. The engine fills every number. `p.cl-lead` holds an unnumbered paragraph under the heading, `div.cl-more` a table or callout on the measure. A hairline over the heading marks where each clause starts. |
| Cross-reference | `<span data-ref="k4-1"></span>` renders «4.1». Never type a clause number. |
| Unnumbered block | `section.block` > `h2.cl-h` > `<span></span>` + text. The clause's heading line with an empty number column and no rule: space holds it. The sections of a report, a guide or a policy. `.full` puts content at full width under it. |
| Ruled cells | `.ruled3` / `.ruled2` > `.cell` > `.meta` + `.v`. Facts the reader checks side by side; for anything else, group by space. |
| Parties | `.parties > .party` > `.meta` + `.h2` + `dl.kv` |
| Key-value list | `dl.kv` > `dt` + `dd`. Label in cols 1–2. |
| Definition list | `dl.deflist > div > dt + dd`. `style="--dl: var(--w4)"` widens the term column; `.muted` sets it in grey. |
| Table | `table.ptable` with `thead`, `tbody`, `tfoot > tr.total`, `tr.muted`. Two columns: the last is the amount, 148 px, right-aligned, tabular. More columns: `<colgroup><col class="c3"><col><col class="c3"></colgroup>` (`c2` `c3` `c4` = 94, 148, 202), `td.body` for a grey column, `.r` / `.l` to align. A second line in a cell: `<span class="small line">`. |
| Key figures | `.figs` > `div` > `.meta` + `.n-l` (with `.unit`) + `.small`. Three cells, or `style="--n:4"`. No rules: space holds the row. |
| Callout | `.callout` > `.meta` + `p`. Peach, at most once per document. `.callout.split` adds one figure on the right, on the text's last baseline. |
| List | `ul.list` (one item per 22 px line, no markers, `<b>` for the item name). `.ink`, `.grey`, `.ruled`. |
| Steps | `ol.rail > li` > `.n-l` + `.h2` + `p`. A hairline with a square handle per step; three, or `style="--n:4"`. |
| Pull quote | `figure.pquote > blockquote + figcaption` (`.h2` name, `.small` role). The opening « hangs in the margin. |
| Bar chart | `figure.bars[data-values][data-labels][data-sub][data-hi][data-div][data-label]` + `figcaption.small`. One bar per grid column (12 values) or per two columns (6 values). `data-hi` marks the one orange bar. 24 baselines tall. |
| Done rows | `ul.done > li` > `span.ok` + `div` (`.h2` + `.small`) + `p.n-m` (with `.unit`). Green check in cols 1–2, figure right in cols 10–12. |
| Signatures | `.sign > .sign-col` > `.meta` + `.h2` + `.sign-f` fields (44 px to write on, a 0.75 pt ink line, the label under it). `.sign-f.tall` gives 77 px for the signature. A pre-filled value goes in `span.sign-v`. |
| Table of contents | `ol.toc[data-toc]`, filled from every clause and every `[data-toc]` element (optional `data-toc-n`). |
| Letterhead | `.letterhead` > `.lh-to` + `dl.lh-ref.kv` («Vår ref.», «Deres ref.», «Dato»), then `.letter-body` (`.lh-subject`, text, `.lh-sign`, `dl.lh-cc` for «Kopi» and «Vedlegg»). The recipient sits in the C5/DL envelope window (21 mm, 45 mm); the body starts at y 352. No `.pg-body` needed. |
| Colophon | `div.end > .colophon` > two `.meta`: the company with its org.nr., and hei@sanna.co. Sits 44 above the body's foot on a last page. |
| Orange tag | `.tag-o`. A 7 px orange square before a label. It counts as the page's orange. |
| Foot note | `div.pg-body.at-foot` holds a short note that sits on y 1045, on a page with no other body (a letter). `div.pg-body.bottom` anchors a whole body to the foot, for example a `.figs` row under a letter. |
| Helpers | `.mt0` … `.mt8` (0 to 88 px), `.text` (the measure, cols 3–12), `.w10` `.w8` `.w6`, `.grid12`, `.small`, `.meta`, `.grey`, `.ink`, `.num` (tabular, no wrap). |

## A document's own CSS

Check the table first: tables, lists, steps, quotes, charts and done rows are all in the kit. If a document still needs its own CSS, put a `<style>` before `<main>` and prefix every class with `s-`. Use the kit's tokens (`var(--fg)`, `var(--rule)`, `var(--w4)`, `var(--s2)`) and keep every height a multiple of 11. Never restyle a kit class, a colour or a type size.
