---
name: sanna-docs
description: "Makes and updates Sanna's A4 documents and PDFs, in Norwegian or English: avtale, kontrakt, databehandleravtale, tilbud, brev, rapport, månedsrapport, policy, håndbok, produktark, one-pager, onboarding guide, programme, price or invoice summary, as HTML that prints to PDF. Use it whenever someone asks for a Sanna document, a PDF in Sanna's brand, or a change to a Sanna document they already have. Sanna.no's look on paper: Paper and warm-grey cards, Ink, Geist embedded so the file works offline, two-tone titles, the dithered hill, one orange moment per page. Comes with the kit, agreed starting text for Sanna's two customer agreements, and scripts that assemble, render and check every page. Needs no other skill."
---

# Sanna docs

Version 3.0 · 4 November 2026. The kit, `assets/kit.html`, is version 3.0. All paths here are relative to this skill folder.

A Sanna document is a calm, exact page that respects the reader. It looks like sanna.no, because a customer who reads the site and then the agreement should meet the same company: Paper and warm-grey cards, Ink text, Geist, two-tone titles, the hill at golden hour, one orange moment. But a document is read, not scrolled, so it also has a reading measure, a type scale for print, numbers that hold their column, tables that add up and, where it needs them, clauses people can cite and signature lines they can sign.

You write one `<main class="doc">` with a `<section class="page">` per A4 sheet. `scripts/assemble.py` wraps it in the kit, with Geist and every picture embedded. The result is one HTML file with the pages stacked and a «Last ned PDF» button, and it prints exactly one A4 sheet per page. `scripts/render.mjs` makes the PDF and a PNG per page, and reports every problem it can see.

Three tiers decide what you may change. **Fixed** never varies. **System** is the vocabulary you compose with. **Free** is your job. Compose freely, then let `render.mjs` tell you what broke.

## When things pull against each other

Work down this list; a higher line beats a lower one.

1. **The facts as given.** Never strengthen, soften or invent one. Flag what you can't confirm.
2. **What this reader must understand, decide, sign or do.**
3. **A correct document:** it fits its sheets, the sums add up, the agreed wording stands.
4. **The brand** (tier 1).
5. **The composition:** what gets room, what comes first.
6. **Polish:** the rag, the air, the last detail.

Missing facts: ask for all of them once, in one message (step 2 under «Make a document»). If nobody can answer, build the document with each one flagged. A missing fact never stops the work, and you never fill one in.

## 1 · Fixed: the brand and a correct document

- **Colour only through the kit's tokens** (`var(--fg)`, `var(--body)`, `var(--fine)`, `var(--grey)`, `var(--card)`, `var(--inset)`, `var(--line)`). They are the brand hub's values, and a colour of your own is no longer Sanna's. Never invent, alias or redeclare one. Flat colour only: no gradients and no glow. Ink, never black.
- **One orange moment per page at most.** Orange marks; it never fills. A `.lit` word in a title, an orange `.eyebrow.o`, a `.pill.o`, one chart bar. Most text pages have none, and that is right. `render.mjs` counts them.
- **Grey and Orange are for large type only,** 21 px and up: Grey `#9C8F84` is 3:1 on Paper and Orange `#FF692E` under 3:1. Small text is Body or Fine. Someone has to be able to read the footnote of an agreement on an office printer. `render.mjs` measures it.
- **Geist only,** 400 and 500. Sentence case always, no italics, no all-caps, nothing under 11 px. Hierarchy comes from size and from Ink against Grey, never a third weight.
- **A4 portrait,** 794 × 1123 CSS px. One `<section class="page">` per sheet, nothing past y 1045. A page that overflows gets a red frame and «Innholdet går over siden – flytt innhold», on screen and in print. Never send that.
- **One logo per page,** injected by the kit, which also owns the footer, the page numbers, the PDF button and the overflow alarm. The kit is copied by `assemble.py`, never pasted, edited or "upgraded" inside a document.
- **No URLs.** Never write sanna.no. Contact is `hei@sanna.co`.
- **Real facts, or flagged facts.** Use only `references/facts.md` and the brief. Wrap each fact that still needs confirming in `<span class="confirm" data-confirm="why">…</span>`; with no price in the brief, flag the price and every line derived from it (mva, totals). `data-example` on `.doc` («Eksempel» in every footer) is only for demos, never a way to ship a real document with open facts.
- **Real people under their real names,** quotes verbatim, with no orange inside them. Real photographs only, of the people they name. No stock or AI imagery. The hill and the portraits in `assets/art/` are Sanna's own. Invented example parties come from `facts.md`.
- **Agreements are drafts until a lawyer has read them.** Every agreement carries `data-draft` on `.doc`, which prints «Utkast – ikke juridisk gjennomgått» on every page. Remove it only when the brief says a lawyer has reviewed this text. Don't rewrite legal clauses on your own; flag doubts for the lawyer.
- **Rules you propose are a draft, not facts.** In an internal document (a policy, a handbook page, a guide) the rules are Sanna's to decide. Write them as a clear proposal, set `data-draft="Utkast – til godkjenning"` (or `"Draft – for approval"`) on `.doc`, and use `.confirm` only for facts stated as true today. Say who should approve it when you deliver. For internal questions name the person or role from the brief; `hei@sanna.co` is for customers.
- **Reading text on the measure,** cols 4–12, 480 px, 14/22, about 62 characters a line. A line much longer than that is hard to follow back on paper. Clause numbers and side labels sit in cols 1–3 and never hang into the margin.
- **Static.** No animation, transition or fade, on screen or in print. What is on screen is what prints. The download bar is the only thing that moves, and it isn't part of the document.

## 2 · System: the defaults you compose with

These are exact, and the kit implements all of them. Break one only with intent, and never break tier 1 to do it.

**Grid.** 12 columns of 48 px, 6 px gutters (pitch 54), 76 px side margins, 642 px of content. Column *n* starts at x = 76 + (n − 1) × 54. The lines in use: **col 1** titles and the left edge · **col 4** the measure · **col 7** halves · **col 10** amounts. Spans: 1–3 = 156 (side labels) · 1–4 = 210 · 1–6 = 318 · **4–12 = 480, the measure** · 1–12 = 642. Cards sit on the 6 px gutter, sanna.no's tight gap. Two columns of bare text never do: leave a column between them.

**Baseline and space.** Every line-height is a multiple of 5.5 and every vertical space a multiple of 11; the engine pads each block so the next one starts on the grid. 5.5 between a label and its value · 11 within a group · 22 between the parts of one component · 44 between sections and under a page title · 66 between major groups. A heading sits closer to what it introduces than to what came before it.

**Zones.** Logo at y 44. The body runs from y 110 to y 1045, which is 85 baselines. Footer at y 1067. Add up every page against the budget in `references/fitting.md`.

**Surfaces.** Paper is for reading. A warm-grey `.card` (16 px corners, 22 px in, 6 px apart) holds what the reader looks up at a glance: a price, the parties, key figures, what to do next. A white `.panel` sits inside a `.card.nest`, as the form does on sanna.no, for a table or a chart that deserves its own sheet of light. Never a card in a card, never a card around running text. Hairlines (`--line`) only where the reader scans across: table rows, definition rows, the rule that starts a numbered clause, a signature line.

**Art.** `assets/art/` holds the hill: `horizon` (a vignette that dissolves into Paper, bleeding to the page's edges) and `desk`, `meadow`, `tree`, `slope`, `quiet` (rectangular, cropped in a `.media` box). Dithered art is never scaled, because scaling blurs the dots, so size the box and pick the crop with `--pos`. On a `.media` box a white `.ui-card` may float: sanna.no's signature, and the only real shadow in a document. It carries this document's true facts (the parties, the status, the period), never an invented screen. Art belongs on a cover or one closing page, not behind reading text. A document may have none, and a legal annex usually should.

**Marks.** The bullet ▣ (`.eyebrow`) is sanna.no's dithered square, drawn by the engine: in Ink by default, orange on what the reader must act on. The check is sanna.no's green circle (`.ticks`, `.done`), and green means included or done, never decoration. `.pill` is a status. No other icons, no clip-art, no glyph patterns.

**Type.**

| Class | px | Use |
|---|---|---|
| `.d-title` | 62/66, 500, −0.05em | Cover title: an ink line and a `.grey.line` |
| `.cv-num` | 264, trimmed to cap height | A cover numeral that means something |
| `.n-xl` `.n-l` `.n-m` | 44 · 30/33 · 15/22, tabular | Figures and prices; `.unit` sets the unit small |
| `.h1` | 34/38.5, 500, −0.045em | Page or appendix title, ink + grey |
| `.statement` | 25/33, 500 | One big sentence, a lit phrase if it earns one |
| `.h2` | 21/27.5, 500 | Section title, a quote, ink + grey |
| `.lead` | 18/27.5 | The one paragraph under a title |
| `.h3` | 15/22, 500 | Clause heading, party, name, card title |
| body | 14/22 | Reading text on the measure |
| `.small` | 12/16.5, Fine | Notes, captions, the second line in a table |
| `.label` | 12/16.5, 500 | A label over a value |
| `.eyebrow` | 12/22, 500 | With the bullet, above a title |

**Headings for the PDF's outline.** One `<h1>` in the document: the cover title, or the first page title. Page titles below it are `<h2 class="h1">`, section and clause headings `<h3>` (`<h2>` on a one-pager, where nothing sits between). `render.mjs` checks the `<h1>`, and the PDF gets bookmarks and tags from the headings.

**Components.** Covers are built from parts: eyebrow, title pair, lead, facts, horizon or art with a card, numeral, Night. Inside: page title, numbered clauses with cross-references, unnumbered blocks, sections, parties, key-value and definition lists, tables with totals, key figures, a callout, ticks, done rows, pills and progress, steps, a pull quote with a portrait, a bar chart, signatures, contents, an appendix header, a letter, a colophon. Markup for each is in `references/components.md`.

## 3 · Free: your job

The system says how things look. You decide what the reader meets, in what order, and what gets room. Work in four passes.

**Pass 1 · Frame the reader's job.** Before any markup, write down: who reads this, what they must understand, decide, sign or do, the strongest answer the facts support, the evidence for it, and the honest caveat. Every document has two readers. The hurried one reads only the titles and the figures, so the titles must carry the whole argument. The careful one reads every word, so the detail must be there and must hold. Simplify the language, never the claim.

**Pass 2 · Choose the composition.** The first page is the argument, not a masthead followed by setup.
- Match the opening to this reader's job. Ask what they would look for first if they only had a minute, and open on that. An owner comparing two offers looks for the price and what it covers. A busy founder reading a report looks for whether anything is wrong and what is asked of them. Two documents of one genre should not look alike if their readers want different things.
- **Decide if it needs a cover.** A document someone files, signs or reads over several pages gets one. A letter, a one-pager, a product sheet, a programme, a price summary or a short policy starts on page 1 with the page title, puts its key facts in `.facts` under it and spends the room on content.
- **Make the cover specific.** The grey line says what is particular («Månedsrapport / oktober 2026»). Fill `.facts` with the two or three things this reader checks first. Add a lead only when one sentence says what the document decides or promises. Choose by weight and by what this document has to say: type alone, Night, the horizon, a crop of art with a `.ui-card`, a numeral that is the number this reader cares about most. In a set for one customer, no two covers alike.
- **One idea leads each page,** and the page title says the point, not the category: «Oktober i korte trekk / en roligere måned, som ventet», not «Sammendrag». A price page that holds only the price card and one paragraph beats a crammed page.
- **Give each page one peak.** Decide the one thing a reader sees first, and let it be clearly bigger than the rest. The price may be set as large as a cover title (`.d-title` with a `.lit` line), and the way to say yes may close a last page as an `.h1` on Paper. Even sizes down a page read as a form.
- **Choose the form from the evidence.** A single number: a figure. A few numbers side by side: `.figs`. Change over time: `.bars`, from zero, on one scale. Exact values to check: a table. What is included: `.ticks`. A chart that doesn't change what the reader does gets cut.

**Pass 3 · Set it with the system.** Use the kit's classes. Everything on a page goes in `.pg-body`. Place the orange on the one thing that matters on the page, or nowhere. Leave air at the foot of a page rather than fill it. Look at `examples/komponenter.html` before you invent CSS.

**Pass 4 · Inspect and revise, privately.** Look at every page PNG at full size and go through it in this order. Fix the source, assemble and render again. Keep this review to yourself; deliver the document.

1. **First read:** titles and figures only. Does the argument hold? Does the first page state it?
2. **Language:** plain, concrete, no claim stronger than the facts, one idea per sentence.
3. **Composition:** one lead per page, the right thing got the room, the art cropped so its subject sits clear. Take one thing away: the callout, the second quote, the figure row that adds nothing. Read the promises against the small print: a title that says «alt inkludert» and a note that says what isn't is a contradiction a customer will find.
4. **Typography:** two-tone titles balanced, no widow, no heading alone at a page foot.
5. **Evidence:** every sum adds up, units and mva stated, charts from zero.
6. **Restraint:** at most one orange, no decorative art or card.
7. **Print:** the PDF has one sheet per page, signature lines have room to write on.
8. **Trust:** facts flagged, drafts marked, names real.

### Generated-design reflexes to reject

These are what a page looks like when nobody decided anything.

- A grid of equal cards with a heading and two lines each, because content arrived in threes.
- Every section in a card, or a card holding running text. Cards are for looking things up.
- A label above every heading. An `.eyebrow` is for the cover and the few sections the page leads with.
- A grey line under every section heading. The two-tone pair belongs to the page title; a section gets a grey line only when it says something new. «Si ja / før 15. desember» earns it. «Dette er inkludert / alt dere trenger» doesn't.
- Key figures nobody asked for, a chart that decorates, a quote that fills a gap, a progress bar whose fill isn't the number beside it.
- A page title that names a category («Sammendrag», «Om oss»).
- Art on every page, or art behind text. It is a moment, and one moment is the point.
- Grey for anything small. Orange on a heading because the page felt plain.
- Bold runs, boxes and rules for emphasis. Size, Ink and the grid do that.
- A slide deck on paper, or a Word template with coloured header bars.

Don't overcorrect into sterility either. A page with no point of view is a failure too. Restraint here means exact hierarchy, excellent type, clear evidence, strong alignment and deliberate tension: the one big price, the one lit word, the hill dissolving into the paper.

## Examples: study, don't copy

`python3 scripts/assemble.py --list` lists them. Assemble and render one to see it.

| File | What to learn from it |
|---|---|
| `examples/komponenter.html` | The kit on the page: four covers, the grid, the type scale and every component with its class name. |
| `examples/manedsrapport.html` | How a numbers-led document reads: the status on a card, figures in plain words, one chart, one action. |
| `examples/oppdragsavtale.html` | **Agreed starting text** for Sanna's customer agreement: clauses 1–7, signatures, appendix A. |
| `examples/databehandleravtale.html` | **Agreed starting text** for the GDPR article 28 agreement: definitions, clauses 1–8, appendices A and B. |

The two agreements carry content, not layout. For those agreements, start from their clause text and change only what the brief changes; they stay drafts until a lawyer has reviewed them. Their terms (notice period, payment terms, price adjustment, the 9 900 kr price) are examples: confirm or flag each one. Compose the pages and the cover for the new document; don't keep the example's page breaks out of habit.

For everything else, study how the examples solve a problem, then compose your own. None of them is a layout for its genre.

Starting a real document from an example file: remove `data-example`, set `"example": false` in its `@doc` comment (or delete the comment and pass `--title`), replace every example name, date, amount and reference, and delete or flag every sentence the brief and the facts don't support. Service promises in the examples are not facts.

## Make a document

1. **Read the references once:** `references/components.md`, `references/fitting.md`, `references/writing.md` and `references/facts.md`.
2. **Ask for missing facts in one message.** List every fact the document needs that neither the brief nor `facts.md` gives: usually who it is from and to, who signs, the dates, and every number the reader acts on. If the person can't answer, build with each one flagged with `.confirm` and say so when you deliver.
3. **Plan the pages** with the budget in `references/fitting.md`. Documents don't reflow.
4. **Write the fragment** in a working folder, not in the skill folder: an optional `<style>` with `s-` classes, then `<main class="doc" data-title="…" lang="nb">` (`lang="en"` for English, see `references/writing.md`) with one `<section class="page">` per sheet.
5. **Assemble:** `python3 scripts/assemble.py my-doc.html -o Tilbud-Fjordlys.html`. It embeds Geist and the pictures, and warns about URLs, ids used twice, colours that aren't tokens, kit classes you restyled, and a real document that still carries `data-example`.
6. **Render:** `node scripts/render.mjs Tilbud-Fjordlys.html`. It writes the PDF and `-p01.png …` next to the file, prints one line per problem (overflow, collisions, off the baseline, too much orange, type, contrast, the measure, a heading alone, a card in a card, the outline, a table that doesn't add up, sheet count, fonts), and ends with the facts still to confirm.
7. **Do pass 4.** The script catches what it can see. Hierarchy and judgement are yours.

No Node or no browser? `render.mjs` says so in one line. Then deliver the HTML, ask for a screenshot of each page, and see `references/print.md`.

## Update a document

Edit in place by default. If the person gives or points to a document made with this kit:
- Read it first: the kit version (the comment at the top of `<style>`), the pages, the clause numbering and the flags (`data-example`, `data-draft`, `.confirm`).
- Change only what was asked. Untouched clauses keep their exact wording; it matters legally. Don't re-create, re-assemble, restyle or reflow what nobody asked about.
- A document from before kit 3.0 keeps its old look unless the person asks for the new one. Then rebuild it in the new kit, keep the wording and numbering, and say so.
- If an edit makes a page overflow, move whole items or add a page (`references/fitting.md`), keep the numbering continuous and say which pages moved.
- For an agreement, end your reply with a change log that lists every changed clause by number.
- A document from before kit 1.2 links Google Fonts. `python3 scripts/assemble.py document.html` embeds the fonts in place and changes nothing else.
- Render it and look at the pages you changed. Save under the same name, or as `-v2` if you can't overwrite.
- Only a PDF? Say that the skill edits the HTML source, and ask for it. Rebuild from the PDF text only if the person agrees.

Rebuild instead when the person asks for a new document, the change rewrites most of it, or the file wasn't made with this kit. Say so in one sentence. Keep the agreed wording and numbering where they still apply.

## Deliver

Deliver the HTML (the editable source) and the PDF (what to send), side by side in the person's working folder. In the Claude app, work in a writable folder, find uploads in `/mnt/user-data/uploads/`, and put both files in `/mnt/user-data/outputs/`. `render.mjs` finds the sandbox's Chromium, and the embedded fonts and pictures need no network. If rendering is impossible, deliver the HTML and say that «Last ned PDF» in Chrome, Edge or Dia (Scale 100 %) makes the PDF.

Say which facts are still flagged, and which numbers you used where the brief and the facts disagreed. Never call a document ready to send while `render.mjs` lists a fact to confirm, or while it carries `data-example` or `data-draft`; `render.mjs` says so in its last line.

## Files

| Path | What it is |
|---|---|
| `references/components.md` | Page attributes, cover parts, every component's markup, the art |
| `references/fitting.md` | The page budget, overflow, continuing clauses and tables |
| `references/writing.md` | Genres, voice, numbers and typography, English documents |
| `references/facts.md` | Facts, approved lines, quotes, the legal entity, example parties |
| `references/print.md` | PDF by hand, browsers, the render script in detail, headless Chrome |
| `examples/` | Four documents to study (above) |
| `assets/kit.html`, `assets/fonts/`, `assets/art/` | The kit, Geist and the hill. Never read or retype them; `assemble.py` uses them. |
| `scripts/assemble.py` | `SOURCE [-o OUT.html] [--title "…"] [--lang en]`, or `--list`. Python 3, standard library. |
| `scripts/render.mjs` | `DOC.html [--out DIR] [--pages 1,3] [--scale 2] [--no-png] [--no-pdf] [--json]`. Node 22+, no packages. |

## Before you finish

The left column is what you can see on the page. Most lines are also checked by `render.mjs`.

| What you see | What to change |
|---|---|
| A red frame or «Innholdet går over siden» | Move the last whole clause, block or table on; split a clause with `data-cont`; add a page. Never shrink. |
| A heading alone at the foot of a page | Take at least two of its items with it, or move the whole clause |
| `render.mjs` lists a fact to confirm | Confirm it with the person and remove the span, or deliver as not ready to send |
| `data-example` on a real document | Remove it; flag the open facts with `.confirm` instead |
| An agreement without `data-draft` | Add it, unless the brief says a lawyer has reviewed the text |
| Two orange moments on a page | Keep the one that matters |
| Small text in Grey or Orange | Fine or Body |
| A hairline between groups that space already holds | Take it out; rules are for tables, definitions, clauses and signatures |
| A card around running text, or a card in a card | Back on Paper; one level of card, one panel inside it |
| A row of equal cards the reader doesn't compare | A list or a table |
| A cover on a letter, a one-pager or a short sheet | Start on page 1 with the page title |
| A second callout | Make it running text or a `.small` note |
| Body text in cols 1–12 | Put it on the measure, or `.w9` |
| A typed clause number («se punkt 4.2») | `<span data-ref="k4-2"></span>` |
| A table that doesn't add up, or an amount without mva stated | Fix the sum; say «eksklusive mva» or show the mva line |
| Signature columns split, or no room to sign | Keep both on one page with the last clause; `.sign-f.tall` for the signature |
| Two covers in a set that look alike | Change the surface, the art or the arrangement |
| A cover numeral that is decoration | Use one that means something, or another arrangement |
| A page title that names a category («Sammendrag») | Say the point in the title pair |
| A `.ui-card` with invented data | Put this document's true facts on it, or take it off |
| Art scaled, or art behind text | Size the `.media` box and crop with `--pos`; text on Paper |
| A URL, or sanna.no | hei@sanna.co |
