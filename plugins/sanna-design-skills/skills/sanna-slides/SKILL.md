---
name: sanna-slides
description: "Makes and updates on-brand Sanna presentations: decks, slides, pitches, keynotes and event screens (presentasjon, foiler, lysbilder, salgspresentasjon). Use whenever anyone asks for a Sanna deck, slides, a presentation, an all-hands, a recruiting talk, an onboarding, an event or seasonal deck, a report, an investor update or a single slide, and when they ask for PowerPoint (.pptx): offer the HTML deck and its PDF instead. Builds one HTML file that animates and downloads as PDF. Holds the brand rules, the grid, type scale and motion system, the kit (CSS and engine), facts and approved copy, photos and hairline drawings, a few study examples, and scripts that assemble, render and check a deck. Claude composes each slide itself. Needs no other skill."
---

# Sanna slides

**Version 6.0 · 30 October 2026.** Company-wide. All paths in this skill are relative to this skill's folder. Write decks to your own working folder: the skill folder may be read-only.

A Sanna deck is one HTML file: the kit (`assets/kit.html`, the design system in code) plus slides you compose, put together by `scripts/assemble.py`. It animates, shows its final frame at `?still`, and downloads as PDF with its own «Last ned PDF» button. Geist is embedded; only pictures load, from sanna.no.

This file has three layers:

1. **Essence:** the few things that make it Sanna. Never broken.
2. **Techniques:** the toolbox (glyphs, hairlines, drawings, Geist), as craft. `references/techniques.md`.
3. **Composition:** free, and your job. Two people given the same brief should make clearly different decks, both unmistakably Sanna.

There are no templates. Compose, then let `scripts/render.mjs` render every slide: it reports essence errors (⚠) and layout hints («consider»), which you may take or leave.

## How to build a deck

1. **Read this file, then `references/techniques.md`,** before you write anything.
2. **Write the spine.** The audience and what they should know, feel or do afterwards; then one sentence per slide. Show it to the person if the brief was vague.
3. **Ideas before layout.** For the deck's key slides, write 8–10 rough ideas first (a metaphor, an object, a crop, a number, a person), drop the first obvious one, and pick for contrast. At least one slide uses something the library doesn't hand you: an object drawn new with `scripts/sanna-iso.js`, a new glyph pattern, an unexpected crop of a photo. Approved lines and library drawings are a resource, not the default answer: two people with the same brief should get different decks.
4. **Ask for missing facts in one message** (a price, a date, a presenter). If no answer comes, build with the fact flagged (`data-example`) and say so.
5. **Compose the slides** in one fragment, for example `slides.html`: one `<section class="slide s-name" data-surface="paper|night">` per slide, its scope class (unique in the deck) prefixing all its CSS. Drawings go in by placeholder. Markup: `references/components.md`.
6. **Assemble and render** (put the skill folder's path in front of `scripts/`):

   ```
   python3 scripts/assemble.py deck.html --slides slides.html --title "Salgsmøte"     (add --lang en for English)
   node scripts/render.mjs deck.html
   ```

7. **Look and fix.** Open every PNG at full size and critique it as a design lead who will reject it. Fix every ⚠, weigh every «consider», render again.
8. **Deliver the HTML deck,** and the PDF if you can render (`--pdf`). Say which numbers you used where brief and facts differ, and list any slide still flagged.

A single slide is the same flow with one section. If `render.mjs` finds no browser, ask the person to open the deck and send screenshots. In a sandbox, pictures from sanna.no may not load; the script warns and still renders.

---

## 1. Essence

- **Geist and Geist Mono only.** Headings 500, text 400, Mono 400 for small labels (footers, sources, axes, file names). No other font, no italics, no all-caps, nothing heavier than 500: the calm comes from one family at two weights.
- **Colour only through the kit's tokens** (table below), at full strength or lower opacity. Paper and Night surfaces, ink or milk text, grey for the second voice, the mosaic tints, green for done. No colour of your own, so every deck sits in the same light.
- **At most one orange thing per slide,** on what to remember, landing last. A mark, not an area: a dot, a ring, a lit phrase, one bar among grey ones. Two oranges cancel each other. A slide may have zero orange, and most do; one is the maximum. Lit words are rarer still: two per deck at most, on the slide that matters most.
- **The logo once,** from the kit's chrome (set `data-logo="off"` if a slide shows it as content), because a second logo reads as an ad.
- **Real facts, real people, verbatim quotes.** Every figure from `references/facts.md` or the brief, with a source line, or the slide carries `data-example`. Real people under their real names; a quote as said, with no orange, highlight or cut. Trust is the product.
- **No stock photos, no AI imagery, no emoji, no icon packs, no clip-art.** Our people, office, customers, product and Sanna's own drawings, because borrowed pictures say «template».
- **No URLs on slides.** Contact as plain text: `hei@sanna.co`, LinkedIn «sannaregnskap».
- **Text never under the floor:** 20 px for UI text in cards and tiles, 16 px for mono labels, and the type scale's sizes for everything else. Text never sits on a busy pattern, a mosaic field or a face, so it always reads across a room.
- **The frame: 96 px on all four sides.** Text stays inside x 96–1824, y 96–984. Pictures, panes, mosaics, glyph fields and drawings may bleed off the canvas edge. The frame is what makes a free composition still feel held.
- **The kit's chrome as it is:** logo at top left, footer (section, page number), the PDF button, `?still`, reduced motion. Canvas 1920 × 1080, fixed, scaled to the screen.
- **Motion explains, then rests:** one ease-out curve (`--ease`), no bounce, nothing loops or shimmers. Things arrive in reading order and the orange lands last.
- **No shadows and no added gradients,** except the kit's own (a white card on a mosaic, the surface's top light, the photo scrim): depth comes from surfaces, not effects.

| Role | Paper | Night |
|---|---|---|
| Background | `--paper` #FBF8F0 | `--night` #1A120D |
| Cards, panels / insets, wells | `--paper-card` / `--paper-inset` | `--night-card` / `--night-inset` |
| Hairlines | `--paper-line` | `--night-line` |
| Titles, primary text / body | `--ink` #2F1602 / `--ink-body` | `--milk` #F3ECE0 / `--milk-body` |
| The grey second voice, metadata | `--ink-grey` | `--milk-grey` |

`--orange` #FF4800 is the one orange thing. `--peach` marks the one row or tile that needs attention; `--green` means done (ticks, bars, dots, never text), with `--green-deep` and `--green-tint`. In slide CSS use the surface-aware `--fg`, `--body`, `--grey`, `--card`, `--inset`, `--line`, `--bg`, so a part works on both surfaces.

---

## 2. Techniques

The toolbox, in `references/techniques.md`: what each is, when it shines, the values that make it right, the markup. None of them says where it goes.

- **Type as the image:** statements, title pairs (ink + grey), big numbers, the date lockup, lit words.
- **Hairline drawings and teardowns:** isometric objects and exploded plates, from the library or drawn new with `scripts/sanna-iso.js` (`references/drawing.md`).
- **Glyphs:** texture on drawings, glyph fields and bands as a surface, a photo resolving out of glyphs, counted cells.
- **Mosaic fields** in sand (calm), peach (people, attention) and green (done, verified).
- **Photography:** full bleed with the scrim, on the grid, in a construction frame, duotones.
- **Cards:** the Flate tile and app card (the product, never a screenshot), the status card, the team card.
- **Surfaces, panes and splits** at any proportion; **quotes** two ways; **charts and lists**; **motion.**

### The type scale

| Class | Size / line-height | Use |
|---|---|---|
| `.statement` | 104 / 1.0 | One thought that carries the slide |
| `.title` | 76 / 1.04 | An ink sentence + `<span class="grey line">` a grey sentence |
| `.display` / `.hero` | 300 / .8, 200 / .88 | One number that is the slide; a price, «Takk.» |
| `.kpi` / `.kpi-s` | 104 / 64 | Figures in a row; small figures and steps |
| `.quote` | 54 / 1.14 | A customer quote; hang its « with `<span class="hang">«</span>` |
| `.h3` / `.lead` / `.body` | 28, 30 / 1.4, 22 / 1.5 | Group headings, the one paragraph, side notes |
| `.event` / `.meta` | 22 / Mono 16 | The line over a statement, contact values / sources, labels |

Sizes between steps look like mistakes, so numbers and headlines stay on the scale. Thousands take a space (`2&nbsp;100`); figures that count or line up use tabular numbers (the kit sets them on its number classes and `.num`).

### The grid

**12 columns inside the 96 px frame:** 1728 wide, 24 px gutters, column 122, pitch 146. Column *n* starts at x = 96 + (n − 1) × 146; a span of *k* columns is 146k − 24 wide. Starts: 96, 242, 388, 534, 680, 826, 972, 1118, 1264, 1410, 1556, 1702. Spans: 4 → 560, 5 → 706, 6 → 852, 7 → 998, 8 → 1144, 12 → 1728.

Position blocks absolutely (`class="abs" style="left:…; top:…; width:…"`): a slide is a poster, not a web page. The logo sits at (96, 96), the footer at bottom 96; content lives between them. A comfortable default is a title about 96 px under the logo (y 216), but there is no fixed title line.

---

## 3. Composition

**Sanna is warm paper, pressed ink and precise drawings:** human and calm on the surface, quietly precise underneath. An editorial studio deck, not a SaaS template.

- **The grid is a tool.** Align to columns and the frame; break them with intent, never by accident.
- **One idea per slide,** stated as a claim. **One bold move:** a huge number, a drawing, a photo, a quote, the product, a glyph field. Everything else stays quiet. **Take one thing away** before you call it done.
- **Air groups things.** The gap between groups is at least twice the gap inside one; a hairline only where the reader scans across.
- **Find the metaphor in real things:** a tray of post, a stack of receipts, plates that separate, or the object this talk is about (a key for a first day, a lantern for a julebord). If the library lacks it, draw it.
- **Combine techniques freely:** a drawing over a glyph band, a big number on a Night pane, a team card on a mosaic, a duotone beside a statement. The essence is the only limit.
- **Compose the deck, not the slide.** Vary scale, density, surface and technique; follow a dense slide with an open one; don't repeat a composition back to back. Land the memorable number early; give the emotional turn the photo. The brief's slide count wins; when it gives none, 8–12 slides for 10 minutes is a rough guide.
- **Open and close with intent.** The cover is seen longest: one statement and one picture, composed for this talk. The closing answers it: the next step, the people they will meet, or «Takk.».
- **Stage it:** things arrive in the order you would say them.

**Any topic, one system.** Sales, recruiting, an all-hands, an onboarding, a report, a julebord: what changes is the bold move and the material. People and their own words carry recruiting; numbers with sources carry a report; a drawn object carries an occasion. Not every deck sells: leave out prices, quotes and sales lines when they don't serve the talk.

**Story shapes** are arcs to think with, not slide lists:
- *Sales:* their problem → what changes → proof → price → switching → next step.
- *Recruiting:* the promise → the work → the people → how we work → how to apply.
- *All-hands or report:* the headline → the numbers that moved → one story behind them → what's next.
- *Investor or board:* where we are → what we launched → the numbers → learnings → roadmap and risks → the ask.
- *Onboarding:* welcome → who is who → how we work together → the first 30 days → what we need from you.
- *Partner:* who Sanna is → their customers' problem → how it works → the partnership (flagged until agreed) → contact.
- *Event or seasonal:* the occasion → the programme → the people → the practical things.

**Examples** (`examples/`) are one way it was done, never a catalogue: eight slides from one sales deck, each with a one-line `@meta`. Study how each solves its problem, then make your own. See them rendered: `python3 scripts/assemble.py study.html --examples`, then `render.mjs`; `--list` prints the examples and the drawings.

---

## Writing the deck

- **Titles are claims, not labels:** each says something that could be false. Copy is short, concrete and warm, like sanna.no: sentence case, «guillemets» in Norwegian, an en dash for ranges.
- **Facts, approved lines and customer quotes** are in `references/facts.md`; use each approved line on two slides at most. A new promise (a response time, a saving) needs a flag.
- **Prices:** with no confirmed price, show the model (one fixed monthly price, what is included, «Fra 4 490 kr/år» for holding companies) and say their price comes at a meeting.
- **Facts nobody gave you** (how to apply for a job, a date, who to contact): don't invent them. Ask, or write them in the delivery note as something the presenter must confirm; a deck for outsiders can't carry the «Eksempel» flag, so the presenter confirms before showing it.
- **A brief that contradicts itself:** ask, or leave the uncertain part out and say so. Nothing is a placeholder: no "XX", no "Lorem".
- **Language:** bokmål by default; `--lang en` for English, rewriting titles to fit. Quotes stay in Norwegian with a translation marked "(translated)".
- **Footer sections** (`data-section`): one or two plain words (Sanna, Agenda, Problemet, Produktet, Kundene, Teamet, Pris, Tall, Veien videre, Avslutning).

## Updating an existing deck

Update in place by default. Change only what was asked and keep everything else byte for byte: copy, facts, flags, order, scope classes and the kit. Add slides by script (the kit renumbers footers):

```
python3 scripts/assemble.py --add deck.html --after 4 --slides new.html
```

Render the slides you touched and say what changed, by slide number. Rebuild only when asked, when most slides change, or when the file wasn't made with this kit; say so and keep their copy and facts.

## PowerPoint

For a .pptx request, explain that Sanna decks are HTML (animated, presented in the browser) and PDF, and offer those. Don't hand off to a PowerPoint tool.

## Files

| Path | What it is |
|---|---|
| `references/techniques.md` | The toolbox, as craft. Every deck. |
| `references/facts.md` | Facts, approved lines, customer quotes, what to flag. Every deck. |
| `references/components.md` | The kit's parts and their markup, motion attributes, changing the kit. When you compose. |
| `references/assets.md` | Photos, portraits, logos, mosaic art, the index of drawings. When you need a picture. |
| `references/drawing.md` | Drawing a new hairline with `scripts/sanna-iso.js`. |
| `references/export.md` | Presenting, the PDF, the PNGs and the check. When you deliver. |
| `references/changelog.md` | What changed in each version. |
| `examples/` | Eight slides to study. |
| `assets/kit.html` | The kit. Never read or retype it: `assemble.py` copies it. |
| `assets/drawings/`, `assets/fonts/` | The drawings and Geist; `assemble.py` puts them in. |
| `scripts/assemble.py` | Kit + your slides → deck; `--add`, `--examples`, `--list`. Run it, don't read it. |
| `scripts/render.mjs` | Deck → PNG per slide with the check; `--pdf`, `--strict` (fails on ⚠ only). Run it, don't read it. |
| `scripts/sanna-iso.js`, `scripts/example-calendar.js` | The drawing helper and an example. |
