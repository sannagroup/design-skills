# Components: the kit's vocabulary

Contents
- The skeleton
- Document and page attributes
- Tokens
- Covers: the parts
- Art and photos
- Components
- A document's own CSS

`examples/komponenter.html` shows every part below on the page, with its class name. Assemble and render it when you want to see one.

## The skeleton

```html
<main class="doc" data-title="Tilbud til Nordhavn" lang="nb">
  <section class="page cover" aria-label="Forside">
    <div class="pg-body">
      <p class="eyebrow">Tilbud · 4. november 2026</p>
      <h1 class="d-title">Ink line <span class="grey line">grey line</span></h1>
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
- `data-draft` prints «Utkast – ikke juridisk gjennomgått» on every page. `data-draft="…"` sets other text.
- `data-example` adds «Eksempel» to every footer. Only for demos.
- `data-paper="white"` gives a white sheet for office printers.
- `lang="en"` switches the footer, draft marker, overflow label and hyphenation to English.
- `data-title="…"` is the footer title and the fallback `<title>`.

On a `<section class="page">`:
- `class="page cover"` makes the body a flex column; the footer leaves out the title.
- `data-surface="night"` for a Night page, for covers only.
- `data-chrome="off"`, `data-header="off"`, `data-footer="off"` turn off the logo or the footer.
- `data-title="…"` replaces the footer title on that page.
- `aria-label="…"` names the page for a screen reader.

Inline: `<span class="confirm" data-confirm="why">9 900 kr</span>` marks one fact that still needs confirming. It shows a red «bekreft» badge on screen and in print, and `render.mjs` lists it. Wrap the figure or the name, not a whole sentence.

The engine injects the logo and the footer (title on the left, «Side 2 av 5» on the right). `?page=N` in the URL shows one page alone.

## Tokens

Use these in your own CSS, and nothing else. They follow the page's surface, so they work on Night too.

| Token | Paper | Use |
|---|---|---|
| `--fg` | Ink `#2F1602` | Titles, values, emphasis |
| `--body` | Body `#5E4F44` | Reading text, labels |
| `--fine` | Fine `#76675C` | Small print, notes, captions |
| `--grey` | Grey `#9C8F84` | Second line of a title, 21 px and up only |
| `--bg` | Paper `#FBF8F0` | The sheet |
| `--card` | Card `#F2EDE3` | Warm-grey cards |
| `--inset` | Inset `#E8E0D2` | Chart bars, empty progress |
| `--banner` | Banner `#F2EBDF` | The draft marker |
| `--line`, `--rule` | Line `#E4DCCD` | Hairlines |
| `--rule-strong` | Ink 64 % | A total's rule, a signature line |
| `--orange` | Orange `#FF692E` | The one mark |
| `--green`, `--olive` | `#9EAB29`, `#5D6611` | Checks and dots; text on a green pill |
| Space | `--s05` 5.5 · `--s1` 11 · `--s15` 16.5 · `--s2` 22 · `--s3` 33 · `--s4` 44 · `--s6` 66 · `--s8` 88 | |
| Width | `--w12` 642 · `--w9` 480 · `--w8` 426 · `--w6` 318 · `--w4` 210 · `--w3` 156 · `--w2` 102 · `--x4` 162 (col 4's offset) | |

## Covers: the parts

`.page.cover > .pg-body` is a flex column from y 110 to y 1045. Whatever carries `.push` pushes itself and what follows to the foot. That is the whole layout engine of a cover. Compose with these parts:

| Part | Markup | Notes |
|---|---|---|
| Eyebrow | `p.eyebrow` | Type · date, with the bullet. Quiet. |
| Title pair | `h1.d-title` + `<span class="grey line">` | 62/66. The ink line names the document, the grey line makes it specific. A `.lit` word is the page's orange. |
| Lead | `p.lead.mt2.w9` | One sentence or two. |
| Facts | `div.facts` > `.fact` > `p.label` + `p.v` | Three by default, `style="--n:2"` for two. On Paper, or `div.card.facts` in a card. |
| Horizon | `img.horizon[data-art="horizon"]` with `alt=""` | 495 tall, bleeds to the page's edges. Add `.push` to send it to the foot. |
| Art with a card | `div.media` + `img[data-art]` + `div.ui-card` | See below. |
| Numeral | `p.cv-num` | 264 px, trimmed to cap height. One or two digits that mean something. |
| Night | `data-surface="night"` on the page | Milk on espresso. Facts go in a `.card.facts`. |

The four covers in `komponenter.html` are four ways to stack these parts, not the only four.

## Art and photos

```html
<div class="media" style="height: 594px; --pos: 60% 100%">
  <img data-art="tree" alt="">
  <div class="ui-card" style="left: 132px; right: 132px; top: 154px">
    <div class="ui-bar"><span class="ui-name"><span class="ui-mark"></span>Fjord Kaffebar AS</span><span class="pill">1.–31. oktober</span></div>
    <div class="ui-body"><p class="h2">Oktober er nesten i boks <span class="grey line">dere har én ting å gjøre</span></p></div>
  </div>
</div>
```

`assemble.py` fills in every `<img data-art="name">`. The heights of `.media` go in multiples of 11.

| Name | Size (px) | What it is |
|---|---|---|
| `horizon` | 800 × 495, bleeds | The hill with the empty orange desk, an oval dissolving into the sheet on every side. On `data-paper="white"` `assemble.py` uses its white twin. Not on Night. |
| `desk` | 1000 × 702 | The hill closer, with the desk |
| `meadow` | 1000 × 988 | White flowers, boulders, a white desk far off |
| `tree` | 1000 × 988 | The tree on the hill, mountains behind |
| `slope` | 1000 × 988 | The slope, pink rock, no sky to speak of |
| `quiet` | 960 × 720 | The tree in sand tones, for a quieter page |
| `portrait-karen`, `-mathias`, `-mats`, `-kjetil`, `-peder`, `-engevik` | 352 × 264 | The customers quoted in `facts.md`, dithered. Only beside their own quote. |

Dithered art is shown at its own size, cropped by its box: `--pos` is the `object-position` of the crop. Never set a width on the image. A box wider than the picture shows Inset at the edges, so stay within its size.

A photo of your own: `<div class="media" style="height: 330px"><img src="foto.jpg" alt="Hvem det er"></div>`. `assemble.py` embeds the file, named relative to the fragment. A photo fills the box (`object-fit: cover`). Real people only, under their real names.

`.ui-card` is the white floating card: `.ui-bar` (a `.ui-mark` for the bolt, the name, a `.pill`) over a `.ui-body`. Place it with `left`, `right` and `top` or `bottom` on the card. Put this document's true facts on it, in the document's own words.

## Components

| Component | Markup |
|---|---|
| Page title | `header.pg-title` > `h2.h1` (+ `<span class="grey line">`) + optional `p.lead` or `.facts`. 44 below it. The first page title of a document with no cover is `h1.h1`. |
| Appendix header | `header.appx` > `p.eyebrow` («Vedlegg A») + `h2.h1` + `p.lead`. 44 below it. `data-toc="Vedlegg A · …"` lists it in the contents. |
| Numbered clause | `section.clause#k4` > `h3.cl-h` > `span.cl-n` + text, then `ol.cl-items` > `li#k4-1` > `span.cl-n` + `div` > `p`. The heading in cols 1–3, the items on the measure. The engine fills every number. `p.cl-lead` holds an unnumbered paragraph on the measure, `div.cl-more` a table or callout, `.full` something at full width. A hairline marks where each clause starts. |
| Cross-reference | `<span data-ref="k4-1"></span>` renders «4.1». Never type a clause number. |
| Unnumbered block | `section.block` > `h3.cl-h` + `div.cl-more` or `p.cl-lead`. Same two columns, no rule, no number. |
| Section | `section.sec` > `h3.h2` (ink + grey) + content. The heading on top and content at full width: for reports, guides and offers. 44 above it. |
| Side label | `div.split` > a label + text on the measure. |
| Cards | `div.cards` > `.card`. `style="--n:2"` sets how many, `style="--cols: var(--w4) minmax(0, 1fr)"` other widths. Inside: `.eyebrow`, `.h3`, `.h2`, `p`, `.small`, `.ticks`. In a card a third as wide as the page, a `.h2` holds about 14 characters a line: use `.h3`, or a shorter line. |
| Panel in a card | `div.card.nest` > `div.panel`. `style="--nest: var(--w4) minmax(0, 1fr)"` sets columns; `div.pad` is text beside a panel. |
| Parties | `div.cards[style="--n:2"]` > `.card.party` > `p.label` + `p.h3` + `dl.kv`. |
| Key-value list | `dl.kv` > `dt` + `dd`. `style="--kv: 102px"` sets the label's width. |
| Definition list | `dl.deflist > div > dt + dd`. `style="--dl: var(--w4)"` widens the term column; `.muted` sets it in Fine. |
| Table | `table.ptable` with `thead`, `tbody`, `tfoot > tr.total`, `tr.muted`. Two columns: the last is the amount, right-aligned, tabular. More columns: `<colgroup><col class="c3"><col><col class="c3"></colgroup>` (`c2` `c3` `c4` = 102, 156, 210), `td.body` for a quieter column, `.r` / `.l` to align. A second line in a cell: `<span class="small">`. `render.mjs` adds the column up against the total; put `data-nosum` on a row that isn't part of it. |
| Key figures | `.figs` > `div` > `p.label` + `p.n-l` (with `.unit`) + `p.small`. Three cards; `.figs.four` for four, with the numbers smaller. |
| Callout | `.callout` > `p.eyebrow` + `p`, once per document. `.eyebrow.o` when it is what the reader must do (it counts as the orange). `.callout.split` adds one figure on the right. |
| Ticks | `ul.ticks > li`. The green check is added by the engine: what is included. `.ticks.two` for two columns. |
| Done rows | `ul.done > li` > `span.ok` + `div` (`.h3` + `.small`) + `p.n-m` (with `.unit`). |
| Pill | `span.pill` green (done, on track), `.pill.q` neutral (waiting), `.pill.o` orange (the reader must act; it counts as the orange). |
| Progress | `div.seg[data-of="4"][data-on="3"]` counts steps. `div.meter[data-of="129"][data-on="128"]` shows a true ratio; `.meter.o` marks what is left in orange (it counts). Never draw a ratio you can't state in the words beside it. |
| List | `ul.list` (no markers, `<b>` for the item name), `.list.dot` with a marker, `.list.ink`. |
| Steps | `ol.steps > li` > `span.step-n` (the engine numbers an empty one) + `p.h3` + `p`. Three cards, or `style="--n:4"`. `.steps.plain` drops the cards when the page already has one. |
| Pull quote | `figure.pquote > blockquote + figcaption` (`.h3` name, `.small` role) on Paper; or `figure.pquote.withphoto` > `div.media` + `div.q-text` for a portrait beside it (24 baselines). |
| Statement | `p.statement`. One big sentence; a `.lit` phrase is the page's orange. |
| Bar chart | `figure.bars[data-values][data-labels][data-sub][data-hi][data-lit][data-div][data-label]` + `figcaption.small`. Fills its container, from zero. `data-hi` marks a bar in Ink, `data-lit` in orange (it counts). `data-h` sets the height. `data-label` is the description a screen reader gets. |
| Signatures | `div.card.nest.sign` > `div.panel.sign-col` > `.label` + `.h3` + `.sign-f` fields (44 px to write on, a line, the `span.small` label under it). `.sign-f.tall` gives 77 px for the signature. A pre-filled value goes in `span.sign-v`. |
| Table of contents | `ol.toc[data-toc]`, filled from every clause and every `[data-toc]` element (optional `data-toc-n`). |
| Letter | `.letterhead` > `.lh-to` (`p.label` + `p`) + `dl.lh-ref.kv` («Vår ref.», «Deres ref.», «Dato»), then `.letter-body` (`h2.h2.lh-subject`, text, `.lh-sign`, `dl.kv.lh-cc`). The recipient sits in the C5/DL envelope window; the body starts at y 352 in cols 1–9. No `.pg-body` needed. |
| Closing line | `div.end > div.colophon` > two `p.small`: the company with its org.nr., and hei@sanna.co. On the body's foot on a last page. |
| Foot note | `div.pg-body.at-foot` holds a short note on y 1045, on a page with no other body (a letter). `div.pg-body.bottom` anchors a whole body to the foot. `.pg-body.flow` makes any page's body a flex column, so `.push` works. |
| Helpers | `.mt0` `.mt05` `.mt1` `.mt15` `.mt2` `.mt3` `.mt4` `.mt6` `.mt8` (0 to 88 px), `.text` (the measure, cols 4–12), `.w9` `.w8` `.w6`, `.small`, `.label`, `.grey`, `.ink`, `.num` (tabular, no wrap), `.lit`, `.spread` (two things on one line, baseline-aligned). The engine keeps numbers and their units, dates and «AS» on one line. A long word in a narrow column takes `&shy;`. |

## A document's own CSS

Check the tables first. If a document still needs its own CSS, put a `<style>` before `<main>` and prefix every class with `s-`. Use the kit's tokens and keep every height a multiple of 11. Never restyle a kit class, a colour or a type size; `assemble.py` warns when you do.
