---
name: sanna-docs
description: "Makes and updates Sanna's A4 documents and PDFs, in Norwegian or English: avtale, kontrakt, databehandleravtale, tilbud, brev, rapport, månedsrapport, policy, håndbok, produktark, one-pager, onboarding guide, programme, price or invoice summary, as HTML that prints to PDF. Use it whenever someone asks for a Sanna document, a PDF in Sanna's brand, or a change to a Sanna document they already have. The same brand as sanna-slides, on paper: warm paper and espresso ink, Geist embedded so the file works offline, type-led pages, structure from space and the grid, one orange thing per page. Comes with the kit, agreed starting text for Sanna's two customer agreements, and scripts that assemble, render and check every page. Needs no other skill."
---

# Sanna docs

Version 2.1 · 29 October 2026. The kit, `assets/kit.html`, is version 2.1. All paths here are relative to this skill folder.

A Sanna document is a calm, precise page that respects the reader. It is the slide brand on A4: warm paper, espresso ink, Geist, air and one orange thing. But a document is read, not presented, so it gets a real reading measure, a type scale for print, numbers that hold the grid, tables that add up and, where it needs them, clauses and signature blocks people can sign. The same system makes an agreement, a letter, a report, a product sheet, a handbook page or an event programme.

You write one `<main class="doc">` with a `<section class="page">` per A4 sheet. `scripts/assemble.py` wraps it in the kit, with Geist embedded. The result is one HTML file that shows the pages stacked with a «Last ned PDF» button, and prints exactly one A4 sheet per page. `scripts/render.mjs` makes the PDF and a PNG per page, and reports every problem.

Three tiers decide what you may change. **Fixed** never varies. **System** is the vocabulary you compose with. **Free** is your job. Compose freely, then let `render.mjs` tell you what broke.

## 1 · Fixed: the brand and a correct document

These never vary, in any document.

- **Colour only through the kit.** Paper `#FBF8F0`, ink `#2F1602`, body `#5E4F44`, grey `#9C8F84`, hairlines `#E6DFD2`. Night `#1A120D` with milk `#F3ECE0` is for covers only. Peach `#FCE6DA` is one callout per document at most. Green `#9DBE1E` means done or included, never decoration.
- **One orange element per page at most.** Orange `#FF4800` is the accent, a mark rather than a field: a tag, a rule, a bar, a dot. The engine counts it.
- **Geist and Geist Mono only,** weights 400 and 500. No italics, no all-caps.
- **A4 portrait,** 794 × 1123 CSS px. One `<section class="page">` per sheet. Nothing past y 1045. A page that overflows gets a red frame and «Innholdet går over siden – flytt innhold», on screen and in print. Never send that.
- **One logo per page,** injected by the kit. The kit also owns the footer, the page numbers, the PDF button and the overflow alarm. The kit is copied by `assemble.py`, never pasted, edited or "upgraded" inside a document.
- **No URLs.** Never write sanna.no. Contact is `hei@sanna.co`.
- **Real facts, or flagged facts.** Use only `references/facts.md` and the brief. In a real document, wrap each fact that still needs confirming in `<span class="confirm" data-confirm="why">…</span>`; with no price in the brief, flag the price and every line derived from it (mva, totals). `data-example` on `.doc` («Eksempel» in every footer) is only for demos, never a way to ship a real document with open facts.
- **Real people under their real names,** quotes verbatim. Invented example parties come from `facts.md`.
- **Agreements are drafts until a lawyer has read them.** Every agreement carries `data-draft` on `.doc`, which prints «Utkast – ikke juridisk gjennomgått» on every page. Remove it only when the brief says a lawyer has reviewed this text. Don't rewrite legal clauses on your own; flag doubts for the lawyer.
- **Rules you propose are a draft, not facts.** In an internal document (a policy, a handbook page, a guide) the rules are Sanna's to decide. Write them as a clear proposal, set `data-draft="Utkast – til godkjenning"` (or `"Draft – for approval"`) on `.doc`, and use `.confirm` only for facts stated as true today: a name, a date, an amount, a system. Say who should approve it when you deliver. For internal questions name the person or role from the brief; `hei@sanna.co` is for customers.
- **Reading text on the measure,** columns 3–12, 526 px, 14/22. Clause numbers, list markers and labels sit in their own column (1–2) and never hang into the margin. Only punctuation hangs (the « of a pull quote).
- **Static.** No animation, transition or fade, on screen or in print.

A Sanna document is not a slide deck on paper, a Word template with coloured header bars, or a form. No clip-art, icons, glyphs (no glyph patterns, figures, numerals or fields behind content), stock or AI imagery, gradients or shadows. No bold-everything, no boxes around everything.

## 2 · System: the defaults you compose with

These are exact, and the kit implements all of them. Break one only with intent, and never break tier 1 to do it.

**Grid.** 12 columns of 40 px, 14 px gutters (pitch 54), 80 px side margins, 634 px of content. Column *n* starts at x = 80 + (n − 1) × 54. Spans: 1–2 = 94 (numbers, labels) · 1–3 = 148 (terms, amounts) · 1–4 = 202 · 1–6 = 310 · **3–12 = 526, the measure** · 1–12 = 634.

**Baseline and space.** Every line-height is a multiple of 5.5 and every space a multiple of 11; the engine pads each block so the next one starts on the 11 px grid. 5.5 between a label and its value · 11 within a group · 22 between the parts of one component · 44 between sections · 66 under a page title and between major groups. A heading sits closer to what it introduces than to what came before it.

**Space, not lines.** Space groups things. A hairline only where it carries information: a table or ledger the reader scans across (`.ptable`, `.deflist`, `.done`, the contents), the rule that starts a numbered clause, a signature line, the ruled row of facts on a cover. No rule above a title, under a heading, over a number or around a group that space already holds; the kit leaves them out of unnumbered blocks, key figures, the appendix header and the colophon.

**Zones.** Logo at y 44. The body runs from y 110 to y 1045, which is 85 baselines. Footer at y 1067. Add up every page against the budget in `references/fitting.md`.

**Type.**

| Class | px | Use |
|---|---|---|
| `.d-title` | 60/66, 500, −0.05em | Cover title: an ink line and a `.grey.line` |
| `.cv-num` | 264, trimmed to cap height | A cover numeral that means something |
| `.n-xl` `.n-l` `.n-m` | 44 · 30/33 · 15/22, tabular | Figures and prices; `.unit` sets the unit at half size in grey |
| `.h1` | 28/33, 500 | Page or appendix title, ink + grey |
| `.lead` | 18/27.5 | The one paragraph under a title |
| `.h2` | 15/22, 500 | Clause heading, party, a person's name |
| body | 14/22 | Reading text, about 68 characters a line on the measure |
| `.small` | 12/16.5 | Notes, captions, the second line in a table |
| `.meta` | 10/16.5 Geist Mono | Labels, footer |

Hierarchy comes from size and grey, never from a third weight.

**Components.** Covers are built from parts: kicker, title pair, lead, ruled row, numeral, drawing, Night. Inside: page title, numbered clauses with cross-references, unnumbered blocks, parties, key-value and definition lists, tables with totals, key figures, one callout, lists, steps, a pull quote, a bar chart, done rows, signatures, a table of contents, an appendix header, a letterhead and a colophon. The engine numbers clauses, fills the contents, draws the drawings and charts, and checks every page. Markup for each is in `references/components.md`.

## 3 · Free: your job

The system says how things look. You decide what the reader meets, in what order, and what gets room.

**Start from the reader's task.** What must they understand, decide, sign or do? Put that first and give it room. A price page that holds only the table and one sentence beats a crammed page. The genres in `references/writing.md` list what a reader expects, not an order to follow.

**Decide if it needs a cover.** A document someone files, signs or reads over several pages gets one: an agreement, a proposal, a report, a handbook of three pages or more. A letter, a one-pager, a product sheet, a programme, a price summary or a short policy (one or two pages) starts on page 1 with the page title, puts its key facts (owner, «Sist oppdatert», who it applies to) in a row under the title, and spends the room on content.

**Make the cover specific.** The cover is the document's one visual moment, and type carries it. The four arrangements in `examples/komponenter.html` (editorial, Night, numeral, drawing) are four ways to stack the same parts, not a menu. To make a cover belong to this document:
- Let the grey title line say what is particular: «Månedsrapport / oktober 2026», «Databehandleravtale / for regnskapsoppdraget».
- Use a numeral only when it is the number this reader cares about most: the month of a report, the year of an årsoppgjør, the article a policy implements. One or two digits. A proposal's number is its price, and that belongs on the price page, so a proposal cover rarely wants a numeral. Never reach for a numeral just to fill the arrangement.
- Fill the ruled row with the two or three facts this reader checks first: the parties and «Gjelder fra» for an agreement, «Til», «Fra» and «Gyldig til» for a proposal, the period for a report, the owner and «Sist oppdatert» for a handbook, the date and place for a programme.
- Add a lead only when one sentence says what the document decides or promises.
- Choose by weight and company: Night for the document that should feel grave or that sits beside a paper sibling; the `avtale` drawing for agreements; `spec` for something about the product or the offer; type alone for everything else.
- In a set for one customer, no two covers alike.

**Compose each page.** One idea leads each page, and the page title says the point, not the category: «Oktober i korte trekk / en roligere måned, som ventet.», not «Sammendrag». Structure comes from space and the grid, not boxes or rules. Leave air at the foot of a page rather than fill it.

**Place the orange.** A mark, never a field: put it on the one thing that matters on that page, such as this month's bar, the signature line in the drawing, or a `.tag-o` on what the reader must act on (the price or the way to say yes on a price page, the deadline in a guide). Never a heading's decoration. Most text pages have none, and that is right.

**Take one thing away.** Before you finish, remove the callout, the second quote or the decorative figure row that adds nothing. Editorial, not corporate: think of how Legora and Lovable present themselves, confident type and nothing decorative.

## Examples: study, don't copy

`python3 scripts/assemble.py --list` lists them. Assemble and render one to see it.

| File | What to learn from it |
|---|---|
| `examples/komponenter.html` | The kit on the page: four cover arrangements, the grid, the type scale and every component with its class name. Look here before you invent CSS. |
| `examples/oppdragsavtale.html` | **Agreed starting text** for Sanna's customer agreement: clauses 1–7, signatures, appendix A. |
| `examples/databehandleravtale.html` | **Agreed starting text** for the GDPR article 28 agreement: definitions, clauses 1–8, appendices A and B. |
| `examples/manedsrapport.html` | How a numbers-led document reads: a cover numeral that means something, figures explained in plain words, one chart, one action for the reader. |

The two agreements carry content, not layout. For those agreements, start from their clause text and change only what the brief changes; they stay drafts until a lawyer has reviewed them. Their terms (notice period, payment terms, price adjustment, the 9 900 kr price) are examples: confirm or flag each one. Compose the pages and the cover for the new document; don't keep the example's page breaks out of habit.

For everything else, study how the examples solve a problem, then compose your own. None of them is a layout for its genre.

Starting a real document from an example file: remove `data-example`, set `"example": false` in its `@doc` comment (or delete the comment and pass `--title`), replace every example name, date, amount and reference, and delete or flag every sentence the brief and the facts don't support. Service promises in the examples, such as «en kollega følger opp når hun er borte», are not facts.

## Make a document

1. **Read the references once:** `references/components.md`, `references/fitting.md`, `references/writing.md` and `references/facts.md`.
2. **Ask for missing facts in one message.** List every fact the document needs that neither the brief nor `facts.md` gives: usually who it is from and to, who signs, the dates, and every number the reader acts on (a price, an amount, a deadline). If the person can't answer, build with each one flagged with `.confirm` and say so when you deliver.
3. **Plan the pages** with the budget in `references/fitting.md`. Documents don't reflow.
4. **Write the fragment** in a working folder, not in the skill folder: an optional `<style>` with `s-` classes, then `<main class="doc" data-title="…" lang="nb">` (`lang="en"` for English, see `references/writing.md`) with one `<section class="page">` per sheet.
5. **Assemble:** `python3 scripts/assemble.py my-doc.html -o Tilbud-Fjordlys.html`. It embeds Geist and warns about URLs, ids used twice and a real document that still carries `data-example`.
6. **Render:** `node scripts/render.mjs Tilbud-Fjordlys.html`. It writes the PDF and `-p01.png …` next to the file, prints one line per problem (overflow, collisions, off the baseline, too much orange, sheet count, fonts), and ends with the facts still to confirm.
7. **Look at every page PNG at full size** and critique it like a design lead: hierarchy, air, a heading alone at a page foot, a widow, a table that doesn't add up. Fix the source, assemble and render again, then look again at the pages you changed.

No Node or no browser? `render.mjs` says so in one line. Then deliver the HTML, ask for a screenshot of each page, and see `references/print.md`.

## Update a document

Edit in place by default. If the person gives or points to a document made with this kit:
- Read it first: the kit version (the comment at the top of `<style>`), the pages, the clause numbering and the flags (`data-example`, `data-draft`, `.confirm`).
- Change only what was asked. Untouched clauses keep their exact wording; it matters legally. Don't re-create, re-assemble, restyle or reflow what nobody asked about.
- If an edit makes a page overflow, move whole items or add a page (`references/fitting.md`), keep the numbering continuous and say which pages moved.
- For an agreement, end your reply with a change log that lists every changed clause by number.
- A document from before kit 1.2 links Google Fonts. `python3 scripts/assemble.py document.html` embeds the fonts in place and changes nothing else.
- Render it and look at the pages you changed. Save under the same name, or as `-v2` if you can't overwrite.
- Only a PDF? Say that the skill edits the HTML source, and ask for it. Rebuild from the PDF text only if the person agrees.

Rebuild instead when the person asks for a new document, the change rewrites most of it, or the file wasn't made with this kit. Say so in one sentence. Keep the agreed wording and numbering where they still apply.

## Deliver

Deliver the HTML (the editable source) and the PDF (what to send). In the Claude app, work in a writable folder, find uploads in `/mnt/user-data/uploads/`, and put both files in `/mnt/user-data/outputs/`. `render.mjs` finds the sandbox's Chromium, and the embedded fonts need no network. If rendering is impossible, deliver the HTML and say that «Last ned PDF» in Chrome, Edge or Dia (Scale 100 %) makes the PDF.

Say which facts are still flagged, and which numbers you used where the brief and the facts disagreed. Never call a document ready to send while `render.mjs` lists a fact to confirm, or while it carries `data-example` or `data-draft`; `render.mjs` says so in its last line.

## Files

| Path | What it is |
|---|---|
| `references/components.md` | Page attributes, cover parts and every component's markup |
| `references/fitting.md` | The page budget, overflow, continuing clauses and tables |
| `references/writing.md` | Genres, voice, numbers and typography, English documents |
| `references/facts.md` | Facts, approved lines, quotes, the legal entity, example parties |
| `references/print.md` | PDF by hand, browsers, the render script in detail, headless Chrome |
| `examples/` | Four documents to study (above) |
| `assets/kit.html`, `assets/fonts/` | The kit and Geist. Never read or retype them; `assemble.py` uses them. |
| `scripts/assemble.py` | `SOURCE [-o OUT.html] [--title "…"] [--lang en]`, or `--list`. Python 3, standard library. |
| `scripts/render.mjs` | `DOC.html [--out DIR] [--pages 1,3] [--scale 2] [--no-png] [--no-pdf] [--json]`. Node 22+, no packages. |

## Before you finish

| What you see | What to change |
|---|---|
| A red frame or «Innholdet går over siden» | Move the last whole clause, block or table on; split a clause with `data-cont`; add a page. Never shrink. |
| A heading alone at the foot of a page | Take at least two of its items with it, or move the whole clause |
| `render.mjs` lists a fact to confirm | Confirm it with the person and remove the span, or deliver as not ready to send |
| `data-example` on a real document | Remove it; flag the open facts with `.confirm` instead |
| An agreement without `data-draft` | Add it, unless the brief says a lawyer has reviewed the text |
| Two orange elements on a page | Keep the one that matters |
| A hairline between groups that space already holds | Take it out; rules are for tables, ledgers, clauses and signatures |
| A cover on a letter, a one-pager or a short sheet | Start on page 1 with the page title |
| A second peach callout | Make it running text or a `.small` note |
| Body text in cols 1–12, or a number hanging in the margin | Put the text on the measure, the number in cols 1–2 |
| A typed clause number («se punkt 4.2») | `<span data-ref="k4-2"></span>` |
| A table that doesn't add up, or an amount without mva stated | Fix the sum; say «eksklusive mva» or show the mva line |
| Signature columns split, or no room to sign | Keep both on one page with the last clause; `.sign-f.tall` for the signature |
| Two covers in a set that look alike | Change the arrangement, the surface or the drawing |
| A cover numeral that is decoration | Use one that means something, or another arrangement |
| A page title that names a category («Sammendrag») | Say the point in the title pair |
| A box, a bold run, an icon or a third weight for emphasis | Size, grey, a hairline or the grid |
| A URL, or sanna.no | hei@sanna.co |
