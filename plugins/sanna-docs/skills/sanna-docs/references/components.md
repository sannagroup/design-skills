# Components: page attributes, covers and every part of the kit

Contents
- Page attributes: per page and on `.doc`; the running header and footer; overflow
- Covers: the four variants and their markup
- Components: every component with its markup
- A document's own CSS

Every component below is shown with its class name in `templates/komponenter.html`: assemble and render it to see them on the page.

## Page attributes

- `data-surface="paper|night"`: Night is for covers.
- `data-chrome="off"`, `data-header="off"`, `data-footer="off"`: turn off the running header and footer per page.
- `data-title="…"` on a page replaces the footer title for that page.
- On `.doc`, `data-example` adds «Eksempel» to every footer.
- On `.doc`, `data-draft` puts «Utkast – ikke juridisk gjennomgått» on the logo line of every page (`data-draft="…"` sets other text).
- `<span class="confirm" data-confirm="why">9 900 kr</span>` marks one fact that still needs confirming: a light red highlight and a small «bekreft» on screen and in print, a QA note on the page and a list in the console. When the fact is confirmed, remove the span (search the file for `confirm`).
- On `.doc`, `data-paper="white"` gives a white sheet for office printers.
- `lang="en"` on `<main class="doc">` gives "Page 2 of 5", "Example", "Draft – not legally reviewed", the English overflow label and English hyphenation.
- `?page=N` in the URL shows one page alone.

The engine injects the logo top-left (the horizontal lockup, small, one logo per page). The footer shows the title and «Eksempel» on the left and «Side 2 av 5» on the right. A cover footer leaves out the title.

**Overflow is never silent.** A page whose content runs past y 1045 (or above y 110), or into another zone (the footer, the letterhead, an absolutely placed `.end` colophon or `.abs` block inside the body), gets a red frame and the label «Innholdet går over siden – flytt innhold» with the reason, on screen and in the PDF, plus a console error. Never send a PDF with that label: move content, never shrink it.

## Covers

Type is the hero on every cover. Each one has a quiet kicker (document type · date), the title pair at 60 px, and a ruled row of three cells (Til / Fra / Dato, or the parties and «Gjelder fra»). Give each document in a set (one customer's folder) a cover that looks different: another variant, or the Drawing variant with another drawing. The Fjordlys examples show it: the agreement and the proposal both use Drawing, one with `avtale` and one with `spec`, and the data processing agreement uses Night. The variant classes are labels: only `.cv-night` has CSS of its own; `.cv-ed`, `.cv-index` and `.cv-art` carry no CSS, and the markup inside (`.cv-idx`, `.cv-fig`, `.cv-foot`) makes the layout.

| Variant | Markup | Composition | Used by |
|---|---|---|---|
| Editorial (paper) | `.page.cover.cv-ed` | Kicker and title at the top, optional `.lead.cv-lead`, the ruled row at the foot, open paper between. | `komponenter` |
| Night | `.page.cover.cv-night[data-surface=night]` | The ruled row at the top, kicker and title (and an optional lead) anchored at the foot. | `databehandleravtale` |
| Index | `.page.cover.cv-index` | `.cv-idx` at the top: one large numeral that means something (`.cv-num`: month 10, article 28) beside a ruled note cell. `.cv-foot` (kicker, title) and the ruled row at the foot. | `manedsrapport` («10»), sample in `komponenter` («28») |
| Drawing (paper) | `.page.cover.cv-art` + `figure.cv-fig[data-art]` | A static line drawing in cols 5–12 (y 154–616), the type group and ruled row at the foot. `data-art="avtale"`: a teardown of the agreement (three exploded sheets and a signature plate, isometric). `data-art="spec"`: a spec poster of one app card with hairline dimensions, plain ring markers and a dotted construction frame. No words, numerals or logo in either; one orange detail (the signature line, the fixed-price line). | `oppdragsavtale` (avtale), `tilbud` (spec), sample in `komponenter` |

Structure inside `.pg-body`: `.cv-kicker`, `h1.d-title`, then `div.cv-meta.ruled3`. Wrap the kicker and title in `.cv-foot` when they sit at the foot. The kit's engine draws the two drawings at a 0.8 px hairline whatever their size. Only `avtale` and `spec` exist: don't draw cover art inside a document (a new drawing is added to the kit itself). No glyph figures on covers.

## Components

| Component | Markup |
|---|---|
| Covers | See above: `.cv-ed`, `.cv-night`, `.cv-index`, `.cv-art` |
| Ruled cells | `.ruled3` / `.ruled2` > `.cell` (`.meta` label, `.v` value) |
| Page title | `header.pg-title` > `.h1` (+ `.lead`). 66 below it. |
| Parties | `.parties > .party` (`.meta`, `.h2`, `dl.kv`) |
| Key-value list | `dl.kv` (label in cols 1–2) |
| Numbered clauses | `section.clause#k4 > h2.cl-h > span.cl-n` + `ol.cl-items > li#k4-1 > span.cl-n + div`. The engine fills the numbers. `.cl-lead` holds an unnumbered paragraph and `.cl-more` holds a table or callout on the measure. `data-cont` continues a clause on the next page. |
| Cross-reference | `<span data-ref="k4-1"></span>` renders as «4.1» |
| Unnumbered block | `section.block` (the same rule and heading line, with an empty number column). `.full` puts content at full width under it. |
| Definition list | `dl.deflist > div > dt + dd`. `style="--dl: var(--w4)"` gives a wider term column, and `.muted` sets the list in grey. |
| Table | `table.ptable` (`thead`, `tbody`, `tfoot > tr.total`, `tr.muted`). Two columns: the last is the amount, 148 px, right-aligned, tabular. More columns: `<colgroup><col class="c3"><col><col class="c3"></colgroup>` (`c2` `c3` `c4` = 94, 148, 202 px), `td.body` for a grey column, `.r` / `.l` to align. Rows are 44 px, 66 with a `.small` second line; the total line has an ink rule. |
| Key figures | `.figs` (three cells, or `style="--n:4"` for four) > `div` > `.meta` + `.n-l` + `.small` |
| Callout | `.callout` (peach). `.callout.split` puts one figure on the right, on the text's last baseline. At most one per document. |
| List | `ul.list` (one item per 22 px line, no markers; `<b>` for the item name), `.list.ink`, `.list.grey`, `.list.ruled` |
| Numbered rail | `ol.rail > li` > `.n-l` + `.h2` + `p`. A hairline with a square handle at each step; three steps, or `style="--n:4"`. |
| Pull quote | `figure.pquote > blockquote + figcaption` (`.h2` name, `.small` role). 28/33 at 400 in ink; the opening « hangs in the margin. |
| Bar chart | `figure.bars[data-values][data-labels][data-sub][data-hi][data-div][data-label]` + `figcaption.small`. One bar per grid column (12 values = 12 columns, 6 values = 2 columns each), the value above each bar, one orange bar. |
| Done rows | `ul.done > li` > `span.ok` + `div` (`.h2`, `.small`) + `p.n-m` (with `.unit`). The check hangs in cols 1–2, the figure sits right in cols 10–12. |
| Signatures | `.sign > .sign-col` > `.meta` + `.h2` + `.sign-f` (44 px to write on, a 0.75 pt ink line, the label under it; `.tall` gives 77 px for the signature). Put a pre-filled value in `.sign-v`. |
| Table of contents | `ol.toc[data-toc]`, filled automatically from every clause and every `[data-toc]` element (optional `data-toc-n`) |
| Appendix header | `header.appx` > `.meta` («Vedlegg A») + `.h1` + `.lead`. An ink hairline over cols 1–6. |
| Letterhead | `.letterhead` > `.lh-to` + `dl.lh-ref.kv` («Vår ref.», «Deres ref.», «Dato»), then `.letter-body` (`.lh-subject`, `.list`, `.lh-sign`, `dl.lh-cc` for «Kopi» and «Vedlegg»). The recipient sits in the C5/DL envelope window (21 mm, 45 mm); the body starts at y 352. |
| Colophon | `div.end > .colophon` with two `.meta` items: the company with its org.nr. and `hei@sanna.co`. It sits 44 above the body's foot. |
| Orange tag | `.tag-o`. It counts as the page's orange. |
| Note at the foot | `div.pg-body.at-foot` holds a short note on the body's foot (y 1045), on a page that has no other body. |

## A document's own CSS

If a document needs its own CSS, put a `<style>` block before `<main>` and prefix its classes with `s-`. Before you do, check the components above: tables, lists, steps, quotes, charts and done-rows are all in the kit.
