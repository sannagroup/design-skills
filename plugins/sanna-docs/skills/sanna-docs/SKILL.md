---
name: sanna-docs
description: "Make or update on-brand Sanna A4 documents and PDFs — agreements (avtale, kontrakt, databehandleravtale), proposals (tilbud), letters (brev), reports (rapport), policies and one-pagers — as HTML that prints to PDF. Use whenever anyone asks for a Sanna document or a PDF in Sanna's brand, or to change a Sanna document they already have. Same brand as sanna-slides: paper and ink, Geist (embedded, so the file works offline), type-led covers and quiet line drawings. Needs no other skill."
---

# Sanna docs

**Version 1.2 · 28 October 2026.** One version for this skill, its kit (`assets/kit.html`) and `templates/komponenter.html`. The sister skill of `sanna-slides`: the same brand, but on A4 paper and made to be read.

All paths in this skill are relative to the skill folder (the folder that holds this SKILL.md). Run the scripts from there, or put the folder's path in front of them.

**Output:** one HTML file per document, with Geist embedded. On screen it shows the A4 pages stacked, with a «Last ned PDF» button at the bottom of the window; it prints to a PDF with exactly one A4 sheet per page. Deliver the HTML and, when you can render, the PDF.

---

## Rules that are never broken

1. **A4 portrait**, 794 × 1123 CSS px per page, `@page { size: A4; margin: 0 }`. One `<section class="page">` per sheet. Pages never reflow: you decide what goes on each page.
2. **Geist and Geist Mono only**, in weights 400 and 500. No italics, no all-caps.
3. **One orange element per page at most.** The engine warns when there are more.
4. **No URLs.** Never write sanna.no. Contact is `hei@sanna.co`.
5. **Numbers sit in their own column.** Clause numbers, list markers and labels never hang off the grid into the margin. Only punctuation hangs (the « of a pull quote).
6. **Reading text on the measure:** columns 3–12, 526 px, 14/22 px.
7. **Nothing past y 1045.** The engine marks an overflowing page with a red frame and the label «Innholdet går over siden – flytt innhold», on screen and in the PDF. Fix every such page before you send (`references/layout.md`, «Fitting content on a page»).
8. **Real facts or flagged facts.** Use only `references/facts.md` and the brief. In a **real** document, wrap each fact that still needs confirming in `<span class="confirm" data-confirm="why">…</span>`; it shows on screen and in print until someone confirms the fact and removes the span. `data-example` on `.doc` (every footer says «Eksempel») is only for example and demo documents: one open fact must never turn a real proposal into an «Eksempel». Never let an example price look like a real one: with no price in the brief, flag the price and every line derived from it (mva, totals).
9. **Templates, not legal advice.** Every agreement (oppdragsavtale, databehandleravtale, any contract) carries `data-draft` on `.doc`, which prints «Utkast – ikke juridisk gjennomgått» on every page. Remove it only when the brief says a lawyer has reviewed this text. Don't rewrite legal clauses on your own; flag doubts for the lawyer.
10. **One logo per page,** injected by the kit (the horizontal lockup, small, top-left).
11. **No motion.** Documents are static: no animation, transition or fade, on screen or in print. The only exception is the kit's download bar, which is not part of the document and never prints.
12. **The kit is copied by script, never retyped.** `scripts/assemble.py` puts your `<main class="doc">` into `assets/kit.html`. Never paste, edit or "upgrade" the kit inside a document.

---

## The idea

**A Sanna document is a calm, precise page that respects the reader.** It's the same brand as the slides: warm paper, espresso ink, Geist, hairlines and one orange thing. But a document is read, not presented. So it gets:
- a real reading measure (about 70 characters);
- a type scale for print;
- clause numbering that holds the grid;
- tables that add up;
- signature blocks people can actually sign.

Editorial, not corporate: generous air, structure from hairlines and the grid rather than boxes, and one visual moment at most: the cover, where confident type does the work and a quiet line drawing may support it. No glyph illustrations on covers, and no decorative glyph bands.

**What a Sanna document is not:**
- a slide deck on paper;
- a Word template with coloured header bars;
- clip-art, icons, stock photos, gradients or shadows;
- bold-everything, all-caps headings or URLs;
- more than one orange element per page.

---

## How a person asks

With the skill installed (in the Claude app or Claude Code), one paragraph is enough:

> Make a **[document type]** between/for **[parties or audience]** about **[subject]**, in **[Norwegian/English]**. Here is the content: **[terms, numbers, names]**.

To change a document, attach or point to its HTML file and say what to change. The person opens the HTML in Chrome, Edge or Dia, reads it, asks for changes, then presses «Last ned PDF» at the bottom of the window.

---

## Make a new document

1. **Read the references once, in full:** `references/layout.md` (grid, type, page budget, overflow), `references/components.md` (page attributes, covers, every component), `references/writing.md` (document types, voice, English) and `references/facts.md` (facts, approved lines, the legal entity). `templates/komponenter.html` shows every component on the page: assemble and render it when you want to see one.
2. **Ask for missing facts first, in one message.** List every fact the document needs that neither the brief nor `references/facts.md` gives: typically the price, the sender and signatory, the accountant's name, the validity period, the start date, and what is included (for example whether last year's årsoppgjør is). Only if the person can't answer, build with each of those facts flagged with `.confirm` (rule 8), and say so when you deliver.
3. **Plan the pages before writing.** Documents don't reflow. Add up each page with the page budget in `references/layout.md` (85 baselines).
4. **Start from the closest template** (table below). Copy it into your working folder and change the content; keep its structure and classes. A template is an example, so turning it into a real document means:
   - in the `@doc` comment, set `"example": false` and change the `title` (it becomes the file's `<title>`; or delete the comment and pass `--title`);
   - remove `data-example` from `<main class="doc">`;
   - replace every example name, company, date, amount and reference number;
   - delete or flag every sentence you can't source from the brief or the facts. The templates' service promises (for example «en kollega følger opp når hun er borte») are examples, not facts.
5. **Mark drafts** (rule 9): every agreement carries `data-draft`.
6. **Assemble** the document:
   `python3 scripts/assemble.py fjordlys-tilbud.src.html -o Tilbud-Fjordlys.html`
   It prints `✓ Tilbud-Fjordlys.html: 5 pages, title «…», lang nb, example: no, Geist embedded, 157 KB`, and warns about URLs in the text, ids used twice, and a real document that still carries `data-example` or `"example": true`.
7. **Render and check:**
   `node scripts/render.mjs Tilbud-Fjordlys.html`
   It writes `Tilbud-Fjordlys.pdf` and `Tilbud-Fjordlys-p01.png …` next to the file and prints one line per problem: overflow, collisions, blocks off the 11 px grid, more than one orange element, a PDF with more or fewer sheets than pages, fonts that didn't load. Exit code 0 means the kit's checks pass. It then lists every fact still to confirm in full and ends with «0 facts to confirm – ready to send» or «N facts to confirm – not ready to send».
8. **Look at the pages** and critique them like a design lead: hierarchy, air, rhythm, widows, a heading alone at a page foot, tables that add up. First one full pass over every page PNG at full size; fix the source, assemble and render again; then a second pass over the pages you changed.
9. **Deliver** the HTML and the PDF (see «In the Claude app» below for where). Say which facts are still flagged with `.confirm`, and which numbers you used if the brief and the facts disagreed. Each `.confirm` span shows a red «bekreft» badge on screen and in print; it disappears when the span is removed. Don't call a document ready to send while `render.mjs` lists any fact to confirm.

No Node or no browser? `render.mjs` says so in one line. Then deliver the HTML, ask the person to open it in Chrome, Edge or Dia and send a screenshot of each page, and use `references/print.md` for the PDF by hand.

## Update an existing document

Updating in place is the default. If the person gives, pastes or points to a document made with this kit, edit that HTML:
- Read it first: the kit version (the comment at the top of `<style>`), the pages, the clause numbering and the flags (`data-example`, `data-draft`, `.confirm`).
- Change only what was asked. Keep everything else exactly as it is: the wording of untouched clauses matters legally. Never re-create it from a template, never re-assemble or "upgrade" its kit, never reflow or restyle pages nobody asked about.
- If an edit makes a page overflow, move whole items to the next page or add a page (`references/layout.md`), keep the clause numbering continuous, and list the pages that moved.
- Agreements: never change terms beyond the request. End the reply with a short change log that lists every changed clause by number.
- A document made before 1.2 links Google Fonts. Where those can't load (the Claude app sandbox, offline), `python3 scripts/assemble.py document.html` embeds the fonts in place and changes nothing else.
- Render it (`node scripts/render.mjs document.html`) and look at the pages you changed.
- Only a PDF (no HTML)? Say that the skill edits the HTML source and ask for it. Rebuild from the PDF text only if the person agrees.
- Save under the same file name unless asked otherwise (or as `-v2` if you can't overwrite).

Rebuild instead when the person asks for a new or different document, the change rewrites most of it, the file wasn't made with this kit (a Word file, a PDF only), or the kit is too old for the request. Say in one sentence that you will rebuild, and why. Keep the agreed wording and clause numbering where they still apply, and for an agreement still list every changed clause.

---

## Colour

The same tokens as `sanna-slides`. On paper: `--paper #FBF8F0` (page), `--paper-card #F3EEE4`, `--paper-inset #E9E2D5`, `--paper-line #E6DFD2` (hairlines), `--ink #2F1602` (text), `--ink-body #5E4F44`, `--ink-grey #9C8F84`.
- **Night** (`--night #1A120D`, `--milk #F3ECE0`) is for covers only.
- **Orange** `#FF4800` is the one accent.
- **Peach** `#FCE6DA` is the one callout, at most once per document.
- **Green** `#9DBE1E` (tint `#E9F0BF`, deep `#4F7300`) means done or included, never decoration.

---

## Templates

Each file in `templates/` is one finished example document: an `@doc` comment (title, type, a one-line note), an optional `<style>` with `s-` classes, and one `<main class="doc">` with a `<section class="page">` per page. Copy the closest one whole and change the content. The example terms in them (notice periods, payment terms, price adjustment) are examples and must be confirmed before real use.

| Template | Type | Pages | Cover | What it is |
|---|---|---|---|---|
| `templates/oppdragsavtale.html` | Avtale | 6 | Drawing (`avtale`) | Oppdragsavtalen mellom Sanna og en kunde med driftsselskap: oppdraget, ansvar, fast pris, oppsigelse, taushetsplikt og signaturer, med vedlegg om hva som er inkludert. |
| `templates/databehandleravtale.html` | Avtale | 7 | Night | Databehandleravtalen etter personvernforordningen artikkel 28 som oppdragsavtalen viser til: plikter, underdatabehandlere, sikkerhet, avvik, revisjon og sletting, med vedlegg om behandlingen og underdatabehandlere. |
| `templates/tilbud.html` | Tilbud | 5 | Drawing (`spec`) | Tilbud fra Sanna til et driftsselskap: et personlig brev, hva som er inkludert, de tre stegene i byttet, fast pris, regnskapsføreren og hvordan dere takker ja. |
| `templates/brev.html` | Brev | 1 | none (letterhead) | Brev på Sanna-brevark til forrige regnskapsfører: bekrefter byttet fra 1. november og ber om regnskapsmaterialet innen en frist. Regnskapskontoret Vest AS er oppdiktet. |
| `templates/manedsrapport.html` | Rapport | 4 | Index | Månedsrapporten fra regnskapsføreren til Fjord Kaffebar AS: fire nøkkeltall, salget måned for måned, det som er gjort, ett bilag som mangler og et varsel om likviditet. |
| `templates/komponenter.html` | Referanse | 11 | all four | Kitets referanse: fire forsider, rutenettet og avstandsskalaen, typeskalaen og hver komponent med klassenavn. Se her når du trenger en komponent. |

---

## Files and when to read them

| File | What it holds | Read it |
|---|---|---|
| `references/layout.md` | Page, 12-column grid, 11 px baseline, zones, spacing and type scales; the page budget; what to do when a page overflows; continuing clauses, tables and lists on the next page | Before the first document, and whenever a page overflows |
| `references/components.md` | Page attributes (`data-example`, `data-draft`, `data-paper`, `.confirm`, `lang`), the running header and footer, the four cover variants, every component with its markup | Before the first document, and when you need a component |
| `references/writing.md` | Document types and their structure, writing in Sanna's voice, English documents | Before writing any text |
| `references/facts.md` | Facts, approved lines, customer quotes, the legal entity and example parties | Before writing any text |
| `references/print.md` | The PDF by hand in Chrome, Edge or Dia, browsers to avoid, headless Chrome commands for macOS, Windows and Linux, the render script in detail, the sheet check | When you print by hand or the render fails |
| `templates/*.html` | The six example documents (table above); `komponenter.html` shows every component | Copy the closest one; render `komponenter.html` to see a component |
| `assets/kit.html` | The kit: CSS and engine, with `<!-- your document goes here -->` | Never read or retype; `scripts/assemble.py` uses it |
| `assets/fonts/` | Geist and Geist Mono (woff2) and their licence, `OFL.txt` | Never; `scripts/assemble.py` embeds them |
| `scripts/assemble.py` | Kit + `<main>` → one document with Geist embedded; also embeds fonts in an older document | Run it |
| `scripts/render.mjs` | Document → PDF, page PNGs and the QA report | Run it |

---

## Scripts

Run them; you don't need to read them. Python 3 (standard library only) and Node 22 or newer (no packages).

- `python3 scripts/assemble.py SOURCE [-o OUT.html] [--title "…"] [--lang en]`
  SOURCE is a template, your own fragment (an optional `<style>` and one `<main class="doc">`), or a finished document. A fragment becomes a document in OUT (default: the source's file name, in the current folder). A finished document gets its fonts embedded in place. `--lang` defaults to the `lang` on `<main>`, else `nb`.
- `node scripts/render.mjs DOC.html [--out FOLDER] [--pages 1,3] [--scale 2] [--no-png] [--no-pdf] [--json]`
  Prints the PDF and one PNG per page (794 × 1123, or 2× with `--scale 2`), and the QA report. It finds a Chromium browser by itself (`CHROME=/path/to/chrome` picks one) and always closes it. Pictures from www.sanna.no that a sandbox can't reach are listed as warnings, not errors.

---

## In the Claude app

- **Fonts:** every document `assemble.py` makes has Geist embedded, so it renders in Geist in the sandbox, in previews and offline. Never put the Google Fonts link back.
- **Work in a writable folder,** not in the skill folder. A document the person uploads is in `/mnt/user-data/uploads/`.
- **Render** with `node scripts/render.mjs`; it finds the sandbox's Chromium. Look at the page PNGs before you deliver.
- **Deliver** the HTML and the PDF in `/mnt/user-data/outputs/`, so the person can download both. Tell them the HTML is the editable source and the PDF is what to send. The PDF from `render.mjs` is the same as the one «Last ned PDF» gives.
- If rendering is not possible, deliver the HTML and say that the person makes the PDF with «Last ned PDF» in Chrome, Edge or Dia (Scale 100 %).

---

## QA before you send

- [ ] `render.mjs` reports no problems: every page fits (no red frame or «Innholdet går over siden» label, nothing past y 1045), and the PDF has one A4 sheet per page.
- [ ] One full pass over every page at full size, then a second pass over the pages you changed.
- [ ] Reading text on the measure (columns 3–12), and clause numbers in their own column.
- [ ] No heading orphaned at the bottom of a page. A clause that continues uses `data-cont`.
- [ ] One orange element per page at most. Peach callout once per document at most.
- [ ] Geist only, no italics, no all-caps, no URLs.
- [ ] Facts from `references/facts.md` or the brief, or flagged: `.confirm` on each open fact in a real document, and `render.mjs` says «0 facts to confirm – ready to send» before it is sent. A real document has no `data-example` and `"example": false`.
- [ ] Every agreement carries `data-draft` until a lawyer has reviewed it.
- [ ] Tables add up; amounts state mva.
- [ ] Each cover in a set looks different from the others (another variant, or another drawing).
- [ ] Signatures have room to sign (`.sign-f.tall`).
