---
name: sanna-slides
description: "Makes and updates on-brand Sanna presentations: decks, slides, pitches, keynotes and event screens (presentasjon, foiler, lysbilder, salgspresentasjon). Use whenever anyone asks for a Sanna deck, slides, a presentation, an all-hands, a recruiting talk, an onboarding, an event or seasonal deck, a report, an investor update or a single slide, and when they ask for PowerPoint (.pptx): offer the HTML deck and its PDF instead. Builds one HTML file that animates and downloads as PDF. Holds the brand rules, the grid, type scale and motion system, the kit (CSS and engine), facts and approved copy, photos and hairline drawings, a few study examples, and scripts that assemble, render and check a deck. Claude composes each slide itself. Needs no other skill."
---

# Sanna slides

**Version 5.1 · 29 October 2026.** Company-wide. All paths in this skill are relative to this skill's folder. Write decks to your own working folder: the skill folder may be read-only.

A Sanna deck is one HTML file: the kit (`assets/kit.html`, the design system in code) plus slides you compose, put together by `scripts/assemble.py`. It animates, shows its final frame at `?still`, and downloads as PDF with its own «Last ned PDF» button. Geist is embedded; only pictures load, from sanna.no.

You design every slide, in three tiers of authority:

1. **Fixed: the brand.** Short, and it never varies.
2. **System: the defaults you compose with.** Grid, type, surfaces, motion and the kit's parts, with exact values. Break one only with intent.
3. **Free: your job.** The composition of each slide and the rhythm of the deck.

There are no templates. Compose, then let `scripts/render.mjs` tell you what broke: it renders every slide and checks it against tiers 1 and 2.

## How to build a deck

1. **Read this file in full** before you write anything. The rules interact.
2. **Write the spine.** At the top, the audience and what they should know, feel or do afterwards; then one sentence per slide. Show it to the person if the brief was vague.
3. **Ask for missing facts in one message** before you build: a price, a number to compare with, a date, a place, a presenter. If the person can't answer, build with the fact flagged (`data-example`) and say so when you deliver.
4. **Compose the slides** in one fragment, for example `slides.html`: one `<section class="slide s-name">` per slide, each with its own scope class (`s-…`, unique in the deck) that prefixes all its CSS. Name your own classes so they can't clash with the kit's (`assemble.py` warns when one does). Drawings go in by placeholder. Markup: `references/components.md`.
5. **Assemble and render** (put the skill folder's path in front of `scripts/`):

   ```
   python3 scripts/assemble.py deck.html --slides slides.html --title "Salgsmøte"     (add --lang en for English)
   node scripts/render.mjs deck.html
   ```

6. **Look and fix.** Open every PNG at full size and critique it as a design lead who will reject it. Fix what the check reports and what you see, render again, then make a second pass over everything you changed.
7. **Deliver the HTML deck,** and the PDF if you can render (`node scripts/render.mjs deck.html --pdf`). Say which numbers you used where the brief and the facts differ, and list any slide still flagged.

A single slide (for someone else's deck, a screen, a post) is the same flow with one section: no cover or closing. If `render.mjs` finds no browser, it says so: ask the person to open the deck and send screenshots. In the Claude app's sandbox, pictures from sanna.no may not load; the script warns and still renders, and the person's browser will load them.

---

## 1. Fixed: the brand

- **Colour only through the kit's tokens** (the table below), at full strength or at a lower opacity. No colour of your own.
- **Geist and Geist Mono only.** Headings 500, body 400, Mono 400 for footers, labels, axes and file names. No 600 or heavier, no italics, no all-caps text (ordinary capitalisation is fine).
- **Canvas 1920 × 1080**, a fixed composition scaled to the screen. Nothing reflows.
- **One logo per page:** the kit's horizontal lockup, top left. If a slide shows the logo as content, set `data-logo="off"`.
- **At most one orange element per slide,** on the thing to remember, landing last. Orange is a mark, not an area: a dot, a ring, a line, a word, one bar among grey ones. A large orange area shouts and flattens everything else.
- **No URLs on slides.** Never "sanna.no", never an underlined link. Contact is `hei@sanna.co` and LinkedIn «sannaregnskap» as plain text; Instagram «@sanna.regnskap» is optional.
- **Real facts, or flagged ones.** Every figure comes from `references/facts.md` or the brief, with a source line, or the slide carries `data-example` and its footer reads «Eksempel». A deck shown outside Sanna ships with no flag; a board with outside investors counts as outside.
- **Real people under their real names, and quotes verbatim.** Never a real person's photo under an invented name. A quote is shown as said: no orange, no highlight and no cut inside it.
- **No stock photos, no AI imagery, no icon packs, no clip-art.** Our people, office, customers and product, and Sanna's own drawings.
- **Glyphs are texture and transition, never the subject.** They live in three places: a drawing's surfaces (`data-texture`, like an engraving's shading), a photo resolving out of glyphs in a construction frame, and the inset under an app card. Never a pattern behind a slide (wallpaper), never a figure, chart or number drawn in glyphs (clip-art).
- **The kit's chrome stays as it is:** the logo, the footer (section name and `03 / 10`), the PDF button, `?still` and reduced motion. Nothing loops and nothing shimmers.

**What Sanna is not:** gradients as decoration, glassy cards, drop shadows, neon, purple, emoji; bullet walls; side-slide transitions, bouncing, spinning, confetti; eyebrow labels above titles; screenshots shrunk until the text is 14 px, fake browser windows, callout chips stuck on UI; giant wordmarks.

| Role | Paper | Night |
|---|---|---|
| Background | `--paper` #FBF8F0 | `--night` #1A120D (the brand espresso, deepened so it doesn't read muddy on screens) |
| Tiles, cards, panels | `--paper-card` | `--night-card` |
| Insets, wells, empty tracks | `--paper-inset` | `--night-inset` |
| Hairlines | `--paper-line` | `--night-line` |
| Titles, primary text | `--ink` #2F1602 | `--milk` #F3ECE0, never pure white |
| Body copy | `--ink-body` | `--milk-body` |
| The grey title line, metadata (24 px and up, or mono) | `--ink-grey` | `--milk-grey` |

Colour that speaks: `--orange` #FF4800 is the one orange thing. `--peach` marks the one row or tile that needs attention. `--green` means done, included or passing (ticks, bars, dots; never text), with `--green-deep` for check strokes and green UI text and `--green-tint` for check tiles and pills. In slide CSS use the surface-aware variables `--fg`, `--body`, `--grey`, `--card`, `--inset`, `--line` and `--bg`, so a part works on both surfaces. No shadows: a card is a fill and a 1 px hairline. The only gradient is a scrim under text on a full-bleed photo.

---

## 2. System: the defaults you compose with

A vocabulary, not a set of slots. Break a default when the slide is clearly better for it, never by accident, and never break tier 1. The check reports broken defaults too.

### Grid and zones

**12 columns, 120 px margins, 24 px gutters.** A column is 118 px and the pitch is 142 px. Column *n* starts at x = 120 + (n − 1) × 142, and a span of *k* columns is 142k − 24 wide. Spans you will use: 1–4 (x 120, 544 wide), 1–5 (686), 1–6 (828), 1–7 (970), 5–8 (x 688, 544), 6–12 (x 830, 970), 7–12 (x 972, 828), 9–12 (x 1 256, 544), 1–12 (1 680).

- **Title** at y 184 on every content slide. **Content** from y 448 to 960. A **source line** in `.meta` at top 920. A **side note** in `.body` at x 1 256, y 192, 544 wide.
- When the title sits in the left columns, a visual on the right (a photo, a frame, a tile, a chart, a drawing) may start at y 184, level with it. When a title runs to three lines, anchor the content to 960.
- The kit puts the logo at (120, 64) and the footer at bottom 56. Nothing else goes below 960.
- Position blocks absolutely: `class="abs" style="left:…; top:…; width:…"`. A slide is a poster, not a web page. Left edges land on column starts. Tops align, and where two columns end close together, bottoms align too. The gap between groups is at least twice the gap inside one.

### Covers, dividers and closings

The bookends have one precise spec, because the audience sees them longest.

- **Cover: a split, 60 and 40** (`examples/01-cover.html`). The slide is Paper; a Night `.pane` covers its last 40 %, from x 1152 to the right edge (768 wide). No footer (`data-foot="off"`).
  - *Words, on Paper:* one wrapper at left 120, bottom 184, up to 828 wide (columns 1–6), holding the `.event` line (what and when: «Salgsmøte, oktober 2026», «Julebord 2026»), a 24 px gap and the `.statement`. At 104 px a line holds about 16 characters (18 at most), so write 2–3 lines, about 45 characters in all. Write the cover's own line; an approved line may be too long for it.
  - *The pane* holds one visual, centred on what you see: a glyph-textured drawing (`data-texture`) whose ink is about 500 wide, a photo edge to edge, or a photo in a construction frame. Library drawings carry air in their boxes, so centre the ink, not the box (`references/components.md`, *Panes*).
- **Closing: the cover's partner** (`examples/07-closing.html`), the same split. On Paper: `.cl-head` (the event line on y 184), `.cl-say` (the statement: «Takk.», «Spørsmål?», the next step), and `.cl-contact`, a mono label (E-post, LinkedIn) over an `.event` value in each cell. The pane holds a photo of people, or a drawing that answers the cover's (the same object, a step later). Use a presenter's own e-mail or LinkedIn only if they gave it to you. An internal deck may leave the contact out; the statement then sits at bottom 184, like the cover's.
- **Divider:** the `.dvh` chapter number on y 184, and the title pair from y 248. Every divider in a deck shares the header; only the visual on the right changes. Its chapter number may be drawn huge, the one exception to the number scale.
- **The editorial pair** is the one exception to the split: a type-only cover on Paper (For, Presentert av and Dato in a row at y 184, grouped by space; the statement at bottom 184), closed by a big «Takk.» on Paper.

### Type

| Class | Size / line-height | Use |
|---|---|---|
| `.statement` | 104 / 1.0 | Covers, closings, photo statements, type-only quotes |
| `.title` | 76 / 1.04 | Every content slide: an ink sentence + `<span class="grey line">` a grey sentence |
| `.display` | 300 / .8 | One number that *is* the slide |
| `.hero` | 200 / .88 | A price or a hero number |
| `.kpi` / `.kpi-s` | 104 / 64 | Figures in a row; small figures and step numbers |
| `.quote` | 54 / 1.1 | A customer quote beside a portrait |
| `.h3` | 28 / 1.2 | Group headings |
| `.lead` | 30 / 1.4 | The one paragraph under a title |
| `.body` | 22 / 1.5 | Side notes, bodies |
| `.event` | 22 / 1.35 | The line over a cover or closing statement; contact values |
| `.meta` | Mono 15 | Sources, labels, axes, frame file names |

- **Numbers only at 300, 200, 104 or 64; quotes only at 54 or 104.** A number between sizes looks like a mistake.
- **Every title is a pair.** The grey line finishes or qualifies the ink line («Vi fører regnskapet. / Du bygger selskapet.»). Aim for 2–3 lines in all, never 4. At 76 px a line holds at most about 20 characters over 5 columns, 25 over 6, 29 over 7, 33 over 8 and 41 over 10; a `.statement` holds about 25 at 1 160 px. If a line breaks badly, shorten the copy before you change the width. English runs about 15 % longer than Norwegian: rewrite, don't shrink.
- **Numbers** take a space as the thousands separator (2 100, 27 000 kr), joined with `&nbsp;` or wrapped in `.num`. Every figure that counts or lines up uses tabular figures, so a counter never shifts while it runs and a column scans like a table. The kit sets them on the number classes, counters, `.num`, `.meta` and table cells; add `font-variant-numeric: tabular-nums` to any other figures in rows.

### Surfaces and rhythm

*Paper* (cream) carries product, data and detail. *Night* (deep chocolate) carries statements, photography and moments. Change surface at chapter breaks, and never put more than three slides in a row on one surface. A split works mid-deck too (a `.pane` of 40 % or a half, on either side), but spend it rarely: it is the bookends' signature.

### Space, not lines

Space groups things; a hairline goes only where it carries information: a table the reader scans across, a chart's axis or gridline, the UI's own lines inside an app card. No rule above a title, under a heading, between two numbers, or around a group that space already holds. The check counts hairlines outside cards and charts.

### Motion

Motion explains: things arrive in reading order, numbers count, rows land, drawings assemble, and the orange lands last.

- **One curve:** `cubic-bezier(.22, 1, .36, 1)` (`--ease`). No bounce, no overshoot, nothing flies across the slide. Blocks rise 24 px, rows lift 12 px.
- **Choreography:** the title first (100 ms), then its container (250–600 ms), then rows 70–80 ms apart, then the proof and the orange (1.3–2.3 s). The slide reads within 2.5 s.
- **Between slides** a 0.5 s cross-fade, and going back replays the slide. Photos and drawings build in once and rest.
- Set it with `data-in` and `--d`, `data-words`, `data-count` (`references/components.md`). The kit derives `?still` and reduced motion from them.

### Components

All in the kit; markup and options in `references/components.md`:

- **Flate tile:** a warm tile, a glyph inset and a white app card floating on it. This is how the product appears: never a screenshot. `data-fit` gives every card equal margins; size the tile, not the card. UI text is 16 px at least, one moment per card, the highlight inside the UI.
- **Pane:** 40 % (bookends) or a half of a slide in the other surface, full height (`<div class="pane" data-surface="night" style="left:1152px; right:0">`). Whatever it holds takes its colours.
- **Construction frame:** a dotted frame with corner handles and a mono file name, holding a photo that resolves out of glyphs.
- **Hairline and teardown drawings:** isometric line drawings of real objects, and exploded stacks of plates that explain how something is built. They go in by placeholder (`<svg data-drawing="tray-waiting" style="left:972px; top:184px; width:828px"></svg>`), never retyped, and `data-texture` fills their surfaces with faint glyph cells. Hairlines take the surface's colour and work on Paper or in a Night pane; teardowns are drawn for Paper. The nine in `assets/drawings/` are a start, not a limit: when the person names an object, or none fits the idea, draw a new one with `scripts/sanna-iso.js` (`references/drawing.md`).
- **Charts:** frosted bar charts on tracks lifted off the axis, meters, timelines, counters, and the number itself at `.display` size.
- **Lists:** items grouped by space; `.ruled` only for a list the reader scans across, like a spec sheet. The `.mk` check tile sits *above* its item on the column edge, never hanging left of the grid, and not at all if every item would get the same check.
- **No empty containers.** A box holds content, or it gives way to a drawing.

---

## 3. Free: your job

**Sanna is warm paper, pressed ink and precise drawings.** An accounting firm with its own accountants and its own technology, so a deck is human and calm on the surface, quietly precise underneath. Think of an editorial studio deck, not a SaaS template. The references are Legora (generous air, big confident type, mono details, cinematic photography) and Lovable (the product as the hero, big and centred on a soft ground; for Sanna that ground is the app card's glyph inset, never a gradient).

- **One idea per slide.** Decide what the slide says before how it looks. The title states that idea as a claim.
- **One bold move per slide.** A huge number, a drawing, a photograph, a quote, the product. Everything else stays quiet. Restraint is the style.
- **Take one thing away** before you call a slide done.
- **Place the orange on purpose.** On the thing to remember, or nowhere.
- **Find the metaphor in real things.** A tray of post, a stack of receipts, five desks, plates that separate, or whatever object this talk is about: a key for a first day, a lantern for a julebord, a stage for a launch. If it isn't in the library, draw it.
- **Stage it.** Things arrive in the order you would say them.
- **Compose the deck, not just the slides.** Vary scale, density and surface; follow a dense slide with an open one. Never use the same composition twice in a row (title left and visual right is one composition, whatever it holds), and never put two product tiles side by side. If the talk has a number worth remembering, land it in the first third; use a `.display` number at most twice and a full-bleed photo statement once, at the emotional turn. An agenda can return before each chapter, the current one in ink and the rest in grey. A 10-minute talk is 8–12 slides.

**Any topic, one system.** A sales meeting, a recruiting talk, an all-hands, an onboarding, a partner deck, a quarterly report, a julebord or a single slide all use the same brand and system; what changes is the bold move and the material. People, photos and their own words carry recruiting and culture. Numbers on Paper, each with its source, carry a report. A drawn object carries an occasion. Not every deck sells: leave out the price, the customer quotes and the approved sales lines when they don't serve the talk.

**Story shapes** are arcs to think with, not slide lists: cut, merge and reorder them.
- *Sales or seminar:* their problem → what changes → proof → price → switching → next step.
- *Recruiting:* the promise → the work → the people → how we work → how to apply.
- *All-hands or report:* the headline → the numbers that moved → one story behind them → what's next.
- *Investor or board:* where we are → what we launched → the numbers → learnings → roadmap and risks → the ask.
- *Onboarding* (a customer or a new colleague): welcome → who is who → how we work together → the first 30 days → what we need from you.
- *Keynote:* a claim → what changes → a concrete example → what stays human → advice.
- *Partner or referral* (a bank, a system vendor, an advisor): who Sanna is → their customers' problem → how it works → the partnership (flagged until agreed) → contact.
- *Event or seasonal:* the occasion → the programme → the people → the practical things.

**Examples.** `examples/` holds seven slides from one sales deck. Study how each solves its problem, then compose your own for your topic: don't copy them. `01-cover` and `07-closing` show the split bookends. `02-app-card` shows a Flate tile beside reasons grouped by space. `03-hairline` and `06-teardown` show drawings placed by placeholder and textured with glyphs, with labels on the grid. `04-number` shows a number that is the slide. `05-photo-statement` shows a full-bleed photo with its scrim. See them rendered: `python3 scripts/assemble.py study.html --examples`, then `render.mjs`; `--list` prints the examples and the drawings.

---

## Writing the deck

- **Titles are claims, not labels.** Each says something that could be false.
- **Copy is short, concrete and warm,** like sanna.no. Sentence case, «guillemets» in Norwegian, an en dash for ranges.
- **Facts, approved lines and customer quotes are in `references/facts.md`.** Learn the voice from the approved lines; use each on two slides at most. A line that restates a fact in your own words needs no flag; a new promise (a response time, a result, a saving) does.
- **Prices.** With no confirmed price for the audience's case, show the model (one fixed monthly price, what is included, «Fra 4 490 kr/år» for holding companies) and say their price comes at a meeting.
- **A brief that contradicts itself** (a weekday that doesn't match the date, two numbers for one thing): ask, or leave the uncertain part out and say so when you deliver.
- **Nothing is a placeholder.** No "XX", no "Lorem", no real person under an invented name.
- **Language:** Norwegian bokmål is the default. For English, assemble with `--lang en` (the flag and the PDF button follow it) and rewrite the titles to fit. Quotes stay in Norwegian with a translation underneath, marked "(translated)".
- **Footer section names** (`data-section`) are one or two plain words. Use these where they fit: Sanna, Agenda, Foredrag, Status, Arbeidsplassen, Problemet, Produktet, Kundene, Teamet, Pris, Bytte, Tall, Læring, Veien videre, Jobb, Spørsmål, Avslutning. Another kind of deck names its own in the same style (Velkommen, Program, Julebord). English decks use English words.

## Updating an existing deck

If the person gives you a deck, update it in place by default. Read it first, change only what was asked, and keep everything else byte for byte: copy, facts, flags, order, scope classes, ids and the kit. Never re-create the file or "upgrade" its kit. To add slides, write them in a fragment and insert them by script; the kit renumbers the footers:

```
python3 scripts/assemble.py --add deck.html --after 4 --slides new.html
```

Render the slides you touched and say exactly what changed, by slide number. Save under the same name (or as `-v2` if you can't overwrite). Rebuild only when the person asks for a new deck, the change touches most slides, or the file wasn't made with this kit; say so in one sentence and keep their copy, facts and order where they still apply. If a change needs a feature their older kit lacks, ask before swapping the kit.

## PowerPoint

If someone asks for a .pptx, explain that Sanna decks are made as HTML (animated, presented in the browser) and as PDF, and offer those. Don't hand off to a PowerPoint tool.

---

## Before you finish

| What you see | What to change |
|---|---|
| `orange: 2 things` in the check | Keep the one that carries the point; turn the rest ink or grey |
| A number at a size off the scale | The nearest of 300, 200, 104 or 64 |
| A title or statement of four lines, or a title without its grey line | Shorten the copy; write the pair |
| A title off y 184, content above 448 or below 960 | Move it onto the line, or know why it's off |
| Two slides in a row with the same composition | Recompose the second; change scale, density or surface |
| Everything on the slide asks for attention | Pick the one bold move and quiet the rest; take one thing away |
| A label above a title, a URL, an underline | Delete it |
| A box with nothing to say, or the same check on every item | Remove it |
| A screenshot or UI drawn straight on the slide | A Flate tile with an app card |
| A drawing pasted or retyped by hand | A `data-drawing` placeholder |
| A drawing that looks off-centre in its pane | Centre its ink, not its box |
| Everything arriving at once, or the orange early | Stagger in reading order; the orange lands last |
| A figure with no source line | Source it, or flag the slide (`data-example`) |
| «Eksempel» in a deck for people outside Sanna | Confirm the fact, ask, or cut the slide |
| Four slides in a row on one surface, or a cover or closing that isn't the split | Change surface at the chapter break; split bookends (or the editorial pair) |
| `glyph: … is the subject`, or a glyph pattern behind the slide | A photo, a drawing, the product or the number itself on a plain surface |
| `separators: N hairlines` | Take the lines out and let the gap group the items, unless the reader scans across them |
| A PDF page count that differs from the slide count | Look at the last page |

## Files

| Path | What it is |
|---|---|
| `references/facts.md` | Facts, approved lines, customer quotes, what to flag. Every deck. |
| `references/components.md` | The kit's parts and their markup, the motion attributes, changing the kit. When you compose. |
| `references/assets.md` | Photos, portraits, customer logos, product art, and the index of drawings. When you need a picture or a drawing. |
| `references/drawing.md` | Drawing a new hairline with `scripts/sanna-iso.js`. When the person asks for an object, or no drawing fits. |
| `references/export.md` | Presenting, the PDF, the PNGs and the check, other tools. When you deliver. |
| `references/changelog.md` | What changed in each version. When an older deck's kit differs. |
| `examples/` | Seven slides to study, each with a one-line `@meta` on what it shows. |
| `assets/kit.html` | The kit: CSS and engine. Never read or retype it: `assemble.py` copies it. |
| `assets/drawings/` | The drawings, one file each. `assemble.py` puts them in. |
| `assets/fonts/` | Geist and Geist Mono (SIL Open Font License). `assemble.py` embeds them. |
| `scripts/assemble.py` | Kit + your slides → deck; `--add`, `--examples`, `--list`. Run it, don't read it. |
| `scripts/render.mjs` | Deck → PNG per slide with the check; `--pdf`. Run it, don't read it. |
| `scripts/sanna-iso.js`, `scripts/example-calendar.js` | The drawing helper and an example. With `references/drawing.md`. |
