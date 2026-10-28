---
name: sanna-slides
description: "Makes on-brand Sanna presentations, or updates an existing Sanna deck: decks, single slides, event and TV screens, as one HTML file that downloads as PDF. Use whenever anyone asks for a Sanna deck, slides, a presentation, a pitch, a keynote, an all-hands, a recruiting talk, an investor update or a single slide, also in Norwegian: presentasjon, foiler, lysbilder, salgspresentasjon, pitch. If someone asks for PowerPoint (.pptx), use this skill and offer the HTML deck and its PDF instead. Holds the rules, the facts, the kit (CSS + engine), 74 finished layouts with hairline and teardown drawings, construction frames, glyph figures and glyph charts, and scripts that assemble and render a deck. Needs no other skill."
---

# Sanna slides

**Version 4.3 · 28 October 2026.** Company-wide.

**All paths in this skill are relative to this skill's folder** (the folder that holds this SKILL.md). In the commands below, put that folder's path in front of `scripts/…`, and write decks to your own working folder: the skill folder may be read-only. For example, with the skill at `/path/to/sanna-slides`:

```
cd /path/to/work
python3 /path/to/sanna-slides/scripts/assemble.py deck.html 01-cover-field 90-closing-thanks
node /path/to/sanna-slides/scripts/render.mjs deck.html
```

A Sanna deck is **one HTML file**: the kit (`assets/kit.html`: CSS and engine) plus finished layouts from `templates/`, put together by `scripts/assemble.py`. Every deck animates by default and has a final frame for PDF and PNG (`?still`). The HTML deck is the deliverable: it downloads as PDF with its own «Last ned PDF» button. Nothing loads from anywhere except images on sanna.no (Geist is embedded).

**PowerPoint.** If someone asks for a .pptx, explain that Sanna decks are made as HTML (animated, presented in the browser) and as PDF, and offer those. Don't hand off to a PowerPoint tool.

---

## How a person asks

Write one paragraph:

> Make a Sanna deck for **[audience]** so that they **[decision or feeling]**. About **[N]** slides, in **[Norwegian/English]**. Here is the content: **[notes, numbers, links]**.

Review it in the browser, ask for changes slide by slide, then download the PDF.

## How Claude builds a deck

Do this in order:

1. **Read this file in full** before writing anything. The rules interact.
2. **Write the spine** (see *Writing the deck*): one sentence per slide. Show it to the person if the brief was vague.
3. **Ask for missing facts first.** If the brief needs a fact this skill doesn't have (above all a price, a number to compare with a traditional agency, a date, a place, a presenter), ask the person in **one** message that lists everything missing, before you build. Only if they can't answer, build with the fact flagged (`data-example`, «Eksempel») and say so when you deliver. Never invent a price or a comparison number: for a price-vs-agency brief without a confirmed agency number, use `37-comparison-table` (claims, no numbers) instead of `19-two-numbers`, and say so.
4. **Pick a layout for each sentence** from `references/catalogue.md` (one row per layout: file, surface, flag, size, when to use). Use the brief → layouts table below. Vary the rhythm and the surfaces.
5. **Assemble the deck by script.** Never paste or retype the kit or a template by hand (the drawing layouts hold SVG lines of up to 17 000 characters):

   ```
   python3 scripts/assemble.py deck.html 01-cover-field 10-agenda 30-problem-stats 49-teardown-layers 90-closing-thanks --title "Salgsmøte"
   ```

   It writes `deck.html` with the kit, Geist embedded and the layouts in that order, and prints one line per slide (number, layout, surface, «Eksempel» or not), then any scope class used twice. Add `--lang en` for an English deck. `python3 scripts/assemble.py --list` prints every layout.
6. **Edit `deck.html`: change words, numbers and pictures only**, never geometry. In the drawing layouts, change only the labels outside the `<svg>`. If a layout is used twice, rename one copy's scope class (`s-…`) in its `<style>` and `<section>`. **Always replace** the template's own specifics:
   - the cover's and closing's event line (e.g. «Salgsmøte, oktober 2026»), dates, the city, presenter names;
   - example names, companies and amounts in app cards, unless you keep them as clearly illustrative;
   - template copy that makes claims (e.g. the rows in `35-before-after` and `37-comparison-table`): it counts as approved only if it is in the facts below. Otherwise keep it general, or ask.
7. **Facts:** use only the facts below and the brief. Flag everything else (`data-example`, see *Writing the deck*).
8. **Render and critique.** `node scripts/render.mjs deck.html` writes `deck-01.png`, `deck-02.png` … (1920 × 1080, the final frame) and prints warnings. Look at every slide at full size and critique it as a design lead who will reject it (the QA checklist below). Make one full pass over every slide, fix, render again, then make a second pass over everything you changed.
9. **Deliver the HTML deck.** The person opens it in Chrome or Edge and clicks «Last ned PDF» (or presses P). If you can render, also deliver the PDF (`node scripts/render.mjs deck.html --pdf`, which also rewrites the PNGs), and PNGs if asked. Say which numbers you used where the brief and the facts differ.

If `render.mjs` finds no browser, it says so: then ask the person to open the deck and send a screenshot of the slides you need to check. Pictures from sanna.no may not load in the Claude app's sandbox; the script lists them as a warning and still renders, and the person's browser will load them.

### Updating an existing deck

If the person gives you a deck (a file, a path, or pasted HTML), **update it in place by default**:
- Read it first: the kit version in its header comment, the slides, their layouts and data attributes.
- Change only what was asked. Keep everything else byte for byte: copy, facts, flags, slide order, scope classes, ids. Never re-create the file from `assets/kit.html`, never re-paste or "upgrade" the kit, never reorder, rename or restyle slides nobody asked about.
- To add a slide, insert the closest layout by script, then change only its words, numbers and pictures. The kit numbers the footers itself.

  ```
  python3 scripts/assemble.py --add deck.html --after 4 23-quote-portrait
  ```

  This inserts the layout after slide 4 (`--after 0` puts it first) and touches nothing else in the file.
- If the change needs a feature the deck's older kit lacks, say so and ask before swapping the kit.
- Afterwards, render and check the slides you touched, and tell the person exactly what changed, by slide number.
- Save under the same file name unless asked otherwise (or as a `-v2` copy if you can't overwrite).

Rebuild instead only when the person asks for a new or different deck, the change touches most slides (a new story or structure), the file wasn't made with this kit, or its kit is too old for the request. Then say in one sentence that you'll rebuild and why, and keep their copy, facts and slide order wherever they still apply.

---

## The idea

**Sanna is warm paper, pressed ink and precise drawings.**

Sanna is an accounting firm with its own accountants and its own technology. A deck should feel the same way: human and calm on the surface, quietly precise underneath. Think of an editorial studio deck, not a SaaS template. The references are Legora (generous air, big confident type, hairlines, mono details, cinematic photography) and Lovable (the product as the hero, big and centred on a soft field; for Sanna that field is the glyph inset, never a gradient).

Sanna's signature textures are the **glyph** (▢ ▣ ▤ ▥ ▦ ▧ ▨ ▩ ■, the square cells sanna.no draws with) and the **hairline drawing** (isometric line drawings of real objects: receipts, a tray, a calendar, desks, exploded layers).

Six ideas carry every slide:

1. **Two surfaces.** *Paper* (cream) for product, data and detail. *Night* (deep chocolate) for openings, statements, photography and the close.
2. **One grid.** Every title starts on the same line, every content block on the same line, every edge lands on a column.
3. **Type is the hero, at a calm size.** Geist Medium. Every title is a pair: an ink line plus a quieter grey line.
4. **Colour with intent.** At most one orange thing per slide, on the thing to remember. Green means done, included or passing. Everything else is ink, milk and grey.
5. **Real things only.** Our people, office, customers and product (redrawn crisply), plus glyph and hairline drawings. No stock, no AI imagery, no icon packs.
6. **Motion explains.** Things arrive in reading order, numbers count, rows land, drawings assemble, and the orange lands last. Nothing loops, and nothing shimmers.

**Restraint is the style.** Spend boldness in one place per slide. Before you call a slide done, take one thing away.

**What a Sanna deck is not:**
- gradients as decoration, glassy cards, soft drop shadows, neon, purple, emoji;
- icon packs, clip-art, stock photos, bullet walls;
- side-slide transitions, bouncing, spinning, confetti;
- eyebrow labels above titles, URLs, underlined links, orange sparkle;
- screenshots shrunk until the text is 14 px, fake browser windows, callout chips stuck on top of UI;
- giant wordmarks, more than one orange element per slide.

---

## Rules that are never broken

1. **Canvas 1920 × 1080**, a fixed composition scaled to the screen. Nothing reflows.
2. **Geist and Geist Mono only.** Headings 500, body 400, Mono 400 only for footers, labels, axes and file names. No 600+, no italics, no all-caps.
3. **Only the colours below** (*Surfaces and colour*), and only through the kit's tokens.
4. **At most one orange element per slide.** Count them in the still frame. The orange is the last thing to land.
5. **No URLs on slides.** Never write "sanna.no"; never an underlined link. Contact is `hei@sanna.co` plus LinkedIn as the mark and the handle «sannaregnskap», as plain text. Instagram «@sanna.regnskap» is optional, as a third cell.
6. **One logo per page.** The kit puts the logo top-left. If a slide shows the logo as content, set `data-logo="off"`. The logo is always the horizontal lockup, bolt to the left of the wordmark.
7. **No shimmer.** Glyph fields build in and rest. No light passing over them, no sparkle.
8. **Markers never hang left of the grid.** A check sits *above* its item, on the column edge (`.mk`, 52 px, or `.mk.sm`, 32 px). If every item would get the same check, use no marker at all.
9. **The grid is law** (*Grid and zones*). 120 px margins, titles at y 184 (on dividers the hairline header is at 184 and the title pair at 248), content from y 448, nothing below y 960 except the footer.
10. **One type scale** (*Type*). Numbers only at `.display` 300, `.hero` 200, `.kpi` 104 or `.kpi-s` 64. Quotes only at `.quote` 54 or `.statement` 104.
11. **App cards have equal margins** on all four sides of their glyph inset (`data-fit`). UI text is at least 16 px. Nothing in UI wraps by accident.
12. **No eyebrows.** Nothing small sits above a title, except the cover and closing `.event` line and the divider header.
13. **No empty containers.** A box holds content, or it is replaced by a hairline drawing.
14. **Real numbers or flagged numbers.** Every figure on the slide comes from the facts below or the brief, with a source line, or the slide carries `data-example` (the footer then reads «Eksempel» / "Example"), which never ships in a customer deck (*Writing the deck*). Example data *inside* a drawn app card (890 kr, «128 av 129») is illustration and needs no flag. Never put `data-count` on a year: it would count to «2 025».
15. **Animated and static.** Motion by default, `?still` gives the final frame, and `prefers-reduced-motion` gives fades only. The kit does all three; don't break it.
16. **Every slide has its own scope class** (`s-…`), unique in the deck. Prefix all slide CSS with it.

---

## Surfaces and colour

### Paper

| Token | Hex | Use |
|---|---|---|
| `--paper` | `#FBF8F0` | Slide background |
| `--paper-card` | `#F3EEE4` | Tiles, cards, panels |
| `--paper-inset` | `#E9E2D5` | Insets, wells, empty tracks |
| `--paper-line` | `#E6DFD2` | Hairlines |
| `--ink` | `#2F1602` | Titles, primary text |
| `--ink-body` | `#5E4F44` | Body copy |
| `--ink-grey` | `#9C8F84` | Second title line, metadata (≥ 24 px, or mono) |

### Night

| Token | Hex | Use |
|---|---|---|
| `--night` | `#1A120D` | Slide background (the brand espresso, desaturated and deepened, because `#2F1602` reads muddy on screens) |
| `--night-card` | `#231812` | Cards on Night |
| `--night-inset` | `#2D2018` | Wells, inputs |
| `--night-line` | `#3A2B21` | Hairlines |
| `--milk` | `#F3ECE0` | Titles, primary text (never pure white) |
| `--milk-body` | `#CDBFAE` | Body copy |
| `--milk-grey` | `#8E7F71` | Second title line, metadata |

### Colour that speaks

| Token | Hex | Use |
|---|---|---|
| `--orange` | `#FF4800` | The one orange element per slide |
| `--peach` | `#FCE6DA` | The one row or tile that needs attention |
| `--green` | `#9DBE1E` | Done, included, passing: ticks, bars, status dots. Brighter than sanna.no's `#9EAB29`, same olive family. Never for text. |
| `--green-deep` | `#4F7300` | Check strokes and green text in UI |
| `--green-tint` | `#E9F0BF` | The tinted check tile, green pills |

**Depth.** No shadows. Cards are screens laid flat on the slide: a fill and a 1 px hairline.
**Bars** are frosted (translucent with a 3 px blur), sit on a background track, and start 8 px above the axis so the blur never smears it.
**Scrims** under text on a full-bleed photo are the only gradients allowed.
**Surface rhythm:** open on Night and close on Night. The one exception is the editorial pair: the editorial cover (`05-cover-editorial`) opens on Paper, and a deck that opens on it may close on Paper with the editorial «Takk.» (`95-closing-editorial`). Change surface at chapter breaks, and never put more than three slides in a row on one surface.

---

## Type

| Class | Size / line-height | Use |
|---|---|---|
| `.statement` | 104 / 1.0, −0.05em | Covers, closings, photo statements, type-only quotes |
| `.title` | 76 / 1.04, −0.045em | Every content slide: ink sentence + `<span class="grey line">` grey sentence |
| `.display` | 300 / .8 | One number that *is* the slide |
| `.hero` | 200 / .88 | A price or a hero number |
| `.kpi` | 104 / 1 | Figures in a row |
| `.kpi-s` | 64 / 1 | Small figures, step numbers |
| `.quote` | 54 / 1.1 | Customer quotes beside a portrait |
| `.h3` | 28 / 1.2 | Group headings (34 on cards) |
| `.lead` | 30 / 1.4 | The one paragraph under a title |
| `.body` | 22 / 1.5 | Side notes, bodies |
| `.event` | Geist 22 / 1.35 | The line above a cover or closing statement; contact rows |
| `.meta` | Geist Mono 15 | Footer, sources, labels, axes, frame file names |
| UI | 26 / 20 / 18 / 16 | Inside app cards: heading / row / secondary / small |

**Title fit.** The grey line finishes or qualifies the ink line ("Vi fører regnskapet. / Du bygger selskapet."). Aim for 2–3 lines in total, never 4. Characters per line at 76 px, as a budget:

| Title width | Columns | ≈ characters per line |
|---|---|---|
| 686 | 1–5 | 20 |
| 828 | 1–6 | 25 |
| 970 | 1–7 | 30 |
| 1 110 | 1–8 | 34 |
| 1 400 | 1–10 | 44 |

For `.statement` (104 px), budget about 27 characters per line at 1 160 px. If a line breaks badly, shorten the copy before you change the width. English runs about 15 % longer than Norwegian: rewrite rather than shrink.

**Numbers** use a space as the thousands separator (2 100, 27 000 kr), joined with `&nbsp;` or wrapped in `.num`.
**Copy** is short, concrete and warm, like sanna.no. Titles are claims, not labels. Use sentence case, «guillemets» in Norwegian and an en dash for ranges.

---

## Grid and zones

**12 columns, 120 px margins, 24 px gutters.** A column is 118 px and the pitch is 142 px. Column *n* starts at x = 120 + (n − 1) × 142. A span of *k* columns is 142k − 24 wide.

| Columns | x | Width |
|---|---|---|
| 1–4 | 120 | 544 |
| 1–5 | 120 | 686 |
| 1–12 | 120 | 1 680 |
| 5–8 | 688 | 544 |
| 6–12 | 830 | 970 |
| 7–12 | 972 | 828 |
| 9–12 | 1 256 | 544 |

| Zone | Rule |
|---|---|
| Logo | (120, 64), injected by the kit, alone |
| Title | y 184 on every content slide. Dividers are the one exception: their `.dvh` header sits on 184 and the title pair starts at 248. |
| Side note | `.body` at x 1 256, y 192, 544 wide |
| Content | Starts at y 448 at the earliest, ends by 960. It may start lower to share a line with something else (figure rows at 512, a lead under a statement at 560). If a title runs to 3 lines, anchor the content to the bottom (960) instead. One exception: when the title sits in the left columns, a visual on the right (a photo or construction frame, an app tile, a chart, a waffle, a quote, a drawing) may start at y 184, level with the title. |
| Source line | `.meta` at top 920, bottom-aligned with the content where possible |
| Footer | Section name bottom-left, `03 / 10` bottom-right, mono 15, at bottom 56. Injected by the kit. |
| **Covers** | `.event` line, then 24 px gap, then `.statement`, in one wrapper anchored at bottom 184 and up to 1 160 wide. The construction frame sits top-right (columns 9–12, from y 184 to about 584), so the statement may run under it but never into it. |
| **Closings** | One spec, the text in columns 1–5 (statement) and 1–4 (contact). `.cl-head` is a hairline on y 184 with the event line under it. `.cl-say` is the statement, 64 px above the contact. `.cl-contact` holds ruled cells with a mono label (E-post, LinkedIn) and an `.event` value. The contact's bottom edge sits on the visual's bottom edge: set `--cl-b` on the section (default 896). |
| **Dividers** | `.dvh`: a hairline at y 184 across columns 1–5, the chapter number in ink on it, the title pair from y 248. Only the visual on the right changes. |
| **Photo frames** | On the right at x 972 from y 184 (columns 7–12), as a `.cframe` or a photo with 12 px radius |

**Footer section names** (`data-section`) come from one list: Sanna, Agenda, Foredrag, Arbeidsplassen, Problemet, Produktet, Kundene, Teamet, Pris, Bytte, Tall, Veien videre, Jobb, Spørsmål, Avslutning. In English decks use the English equivalents.

Position blocks absolutely: `class="abs" style="left:…; top:…; width:…"`. A slide is a poster, not a web page. **Tops align. Where two columns end close together, bottoms align too.** Group with space; the gap between groups is at least twice the gap inside one.

**Section attributes** (on `<section class="slide s-…">`):
- `data-surface="paper|night"`
- `data-section="…"` (the footer's section name)
- `data-example` (the «Eksempel» / "Example" flag)
- `data-photo` (milk chrome over a full-bleed photo)
- `data-logo="off"`, `data-foot="off"`, `data-chrome="off"`
- `data-fit` (equal app-card margins)
- `lang="en"` (one English slide in a Norwegian deck)

---

## Any brief → layouts

| The content is… | Use (family in `references/catalogue.md`) |
|---|---|
| The opening | A cover from **Åpning**. The default is the construction-frame glyph figure (`01-cover-field`). |
| An agenda, a chapter, a programme, a speaker, a demo, a pause | **Struktur** |
| A belief, a feeling, a customer's words, a story | **Utsagn** (statements, photo, quotes, case study) |
| Numbers, a chart, a comparison, a board update | **Tall** |
| How the product works, a flow, a screen | **Produkt** (Flate tiles with app cards, anatomy, moments, teardown, hairline) |
| Price, what's included, switching, a timeline, FAQ, roadmap, onboarding | **Tilbud** |
| Customers, the team, one person, a job, the workplace | **Mennesker** |
| Questions, thanks, next step, contact | **Avslutning** |

Don't use the same layout twice in a row, and don't put two product-tile layouts (`40-split-app` to `47-ui-moments`) next to each other: separate them with a statement, a number or a person. If nothing fits, build from the same parts (`references/visual-language.md`) and hold the grid.

**Composing a deck.** Start with a cover, end with a closing. Put a number in the first third, and use a photo statement once, for the emotional turn. A 10-minute deck is 8–12 slides.

Story shapes:
- *Sales:* their pain → what changes → proof → offer and price → switching → next step.
- *Recruiting:* the promise → the deal → the people → how we work → apply.
- *Investor/board:* where we are → what we launched → unit economics → learnings → roadmap → risks → the ask.
- *Onboarding:* welcome → who is who → how we work together → the first 30 days → what we need → the monthly rhythm → what's included → next meeting.
- *Keynote:* a claim → what changes → what stays human → a concrete example → advice → Q&A.
- *Seminar or event talk for a local audience* (a breakfast seminar, a business network): a problem they recognise → what changes → how it works → a customer's words → the price, compared without invented numbers → how to switch → questions → contact.
- *Partner / referral* (a bank, an accounting-system vendor, an advisor): who Sanna is → their customers' problem → how it works → price → what the partnership looks like (steps, flagged until agreed) → contact.

---

## Writing the deck

1. **Audience and decision first.** Write them at the top of the spine.
2. **Spine:** one sentence per slide, before any layout.
3. **Claims, not labels.** Every title says something that could be false.
4. **Numbers:** from the facts below or the brief, with a source line, or flag the slide with `data-example`. The footer then says «Eksempel» / "Example". Invented facts that aren't numbers (a roadmap item, a new colleague, a date) are flagged too.
   - **Brief vs facts.** When the brief's numbers disagree with the facts below (customers, team size, price), use the brief's only if the person confirms them. Say which numbers you used when you deliver.
   - **No flags in customer decks.** A customer deck is any deck shown to people outside Sanna: customers, prospects, seminar and event audiences, partners, investors. It ships with no «Eksempel». Before delivering one, list the flagged slides and, for each, replace the claim with a confirmed fact (the facts below or the person's answer), ask the person, or cut the slide.
5. **Quotes are verbatim.** In an English deck, keep them in Norwegian with your translation underneath, marked "(translated)".
6. **No placeholders ship.** No "XX", no "Lorem", no real person under an invented name.
7. **Language:** Norwegian bokmål for Norwegian audiences; `nb` is the default. For English, assemble with `--lang en` (the «Example» flag and the download button follow it) and rewrite titles to fit (*Type*).

---

## Facts and approved copy

The single source of truth. Anything not here or in the brief gets flagged.

| Fact | Value | Notes |
|---|---|---|
| What Sanna is | A modern accounting firm: your own accountant, technology that removes routine work, one fixed monthly price | «Et moderne regnskapsfirma med din egen regnskapsfører, teknologi som gjør hverdagen enklere og én fast månedspris.» |
| Started | Autumn 2025 | |
| Customers | **2 100** (October 2026) | «Over 2 000 selskapsbyggere» is fine in running text |
| Team | **20** people, accountants and developers in one office | |
| Work week | **Four-day week** for accountants, full pay and bonus, measured on results, not hours | Recruiting, culture, investor decks: yes. Sales decks: only if asked. |
| New | Accounting for operating companies (*driftsselskap*), launched October 2026 | |
| Price, holding | From **4 490 kr/år** | |
| Price, operating company | One fixed monthly price, everything included | The site's example card shows 9 900 kr/mnd. That is an example: flag it unless the brief confirms it. |
| Included (operating) | Bokføring, lønn og a-melding, MVA, årsoppgjør, your own accountant | |
| Switching | 1. Meet your new accountant. 2. Give us access; we collect from your previous accountant. 3. We take care of the rest. | |
| Credentials | Statsautoriserte regnskapsførere on the team | |
| Contact | hei@sanna.co · LinkedIn «sannaregnskap» · Instagram «@sanna.regnskap» | Never URLs |
| Derived | Arithmetic on these facts is fine (2 100 ÷ 20 = 105 per person); show the sum in the source line | |
| Don't | Name investors or unannounced rounds; promise response times; claim "we're hiring" unless the brief says so | |

**Approved lines** (each used on at most two slides per deck):
- «Effektivt regnskap og personlig oppfølging, til fastpris.»
- «Folk med navn, ikke en kø.»
- «Slutt på e-postkaos med regnskapsføreren.»
- «Et regnskapsteam med teknologi i ryggen.»
- «Få mer ut av tallene dine.»
- «Ett sted for alt mellom deg og regnskapsføreren.»
- «Regnskap for bedrifter som har bedre ting å gjøre.»
- «Vi bygger Norges beste arbeidsplass for regnskapsførere.»
- «De beste regnskapsførerne har valgmuligheter. Derfor tilbyr vi firedagersuke med full lønn og bonus, og måler resultater – ikke timer.»
- «Kjenner du en dyktig regnskapsfører, eller er du det selv? Ta kontakt.»
- «Regnskap for selskapsbyggere.» / "Accounting for company builders."

Customer quotes are verbatim, from sanna.no:
- **Karen Dolva**, Gründer, No Isolation: «Autorisert regnskapsfører som gjør regnskapet for meg, til samme pris som et regnskapssystem? I’m in. Dette er en game-changer.»
- **Mathias Lia Carlsen**, Daglig leder i Whitson: «Autorisert regnskapsfører til prisen av et regnskapssystem? Jeg trodde ikke det var mulig.»
- **Mats Lyngstad**, Medgründer i SkatteFUNNguide: «Med Sanna slipper jeg å bekymre meg for at regnskapet blir feil. Deres regnskapsførere fikser det, og er alltid tilgjengelige for spørsmål.»
- **Kjetil Holmefjord**, Partner i Sondo: «Det å føre eget regnskap har både tatt mye tid og skapt mye frustrasjon. 10/10 fornøyd med å kunne slippe det uten å betale én krone mer enn når jeg gjorde det selv.»
- **Peder Andreas Dalby**, Data Scientist i Odins AI: «Endelig slipper jeg frustrasjonen og stresset rundt regnskapet – og den evige følelsen av å ikke vite om jeg har gjort alt riktig.»
- **Mathias Berntzen Engevik**, COO & gründer, Kvist Solutions: «Målet vårt var å bruke mindre tid på regnskap. Med Sanna får vi både en god regnskapsfører og en løsning som gjør samarbeidet mye mer effektivt.»

---

## QA before you share

Render every slide at full size and critique it like a design lead: one full pass over every slide, then a second pass over everything you changed.

- [ ] Titles at y 184 (dividers: header 184, title 248), content from 448 (a right-hand visual may start at 184), nothing below 960. Left edges land on column starts.
- [ ] Every title is an ink + grey pair, 2–3 lines, with no orphan.
- [ ] **At most one orange element per slide**, landing last.
- [ ] No URL, no link, no shimmer, no eyebrow, no empty box.
- [ ] One logo per page.
- [ ] Number and quote sizes only from *Type*.
- [ ] App cards: equal margins, UI text ≥ 16 px, no accidental wraps, highlight inside the UI.
- [ ] Markers above items, or none.
- [ ] Bars on tracks, lifted off the axis.
- [ ] Covers and closings follow *Grid and zones*. Dividers share one header.
- [ ] Surfaces: open and close on Night (or the Paper editorial pair), never four in a row on one surface.
- [ ] Every number sourced or flagged; every quote verbatim; no real person under an invented name.
- [ ] Each approved line on at most two slides.
- [ ] Every scope class unique; slide CSS prefixed with it (`assemble.py` warns).
- [ ] Motion: readable within 2.5 s, the orange lands last, back replays cleanly, `?still` complete, no console errors (`render.mjs` prints them).
- [ ] **Check the PDF**: page count = slide count, no blank page, photos present, no white blocks, scrims intact.
- [ ] Facts: missing facts asked for; brief numbers that differ from the facts confirmed; a customer deck (anyone outside Sanna) carries no «Eksempel».

---

## Files

| Path | What it is | When to read it |
|---|---|---|
| `references/catalogue.md` | Every layout, one row each: file, name, surface, «Eksempel» flag, size, when to use | Step 3, every deck |
| `references/visual-language.md` | Glyph fields, construction frames, photography, Flate tiles, hairline and teardown drawings, glyph charts, motion and its attributes, changing the kit | When you change more than words, numbers and pictures, or build a slide no layout covers |
| `references/assets.md` | Photo, portrait, customer duotone and logo addresses on sanna.no | When you swap a picture or a person |
| `references/export.md` | Presenting, the PDF, PNGs (macOS and the Claude app), Lovable and other tools | When you deliver, or the person asks how to present or export |
| `references/drawing.md` | How to draw a new hairline or teardown drawing with `scripts/sanna-iso.js` | Only when no drawing in the templates fits |
| `references/changelog.md` | What changed in each version | When an older deck's kit differs, or someone asks |
| `templates/*.html` | The 74 layouts, one file each, with a `@meta` comment | Don't read them whole: `assemble.py` copies them. Open one only to see its markup before an edit. |
| `assets/kit.html` | The kit: CSS and engine, with `<!-- slides go here -->` | Never read or retype it: `assemble.py` copies it |
| `assets/fonts/` | Geist and Geist Mono (woff2, SIL Open Font License) | `assemble.py` embeds them |
| `scripts/assemble.py` | Kit + layouts → deck; `--add` inserts into a deck; `--list` | Run it, don't read it |
| `scripts/render.mjs` | Deck → PNG per slide, `--pdf` for the PDF (Node 22 and a Chromium browser) | Run it, don't read it |
| `scripts/sanna-iso.js`, `scripts/example-calendar.js` | The drawing helper and an example | With `references/drawing.md` |
