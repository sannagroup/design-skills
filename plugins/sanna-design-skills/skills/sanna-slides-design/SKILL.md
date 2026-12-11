---
name: sanna-slides-design
description: "Makes and updates on-brand Sanna presentations: decks, slides, pitches, keynotes and event screens (presentasjon, foiler, lysbilder, salgspresentasjon). Use whenever anyone asks for a Sanna deck, slides, a presentation, an all-hands, a recruiting talk, an onboarding, a report, an investor update or a single slide, and when they ask for PowerPoint (.pptx): offer the HTML deck and its PDF instead. Builds one HTML file that animates and downloads as PDF, from a kit in sanna.no's look (Paper, warm-grey cards, one orange, Geist titles, the green hills, lit product cards), with facts, approved copy and a check. Claude composes each slide itself. Needs no other skill."
---

# Sanna slides

**Version 7.2 · 3 December 2026.** sanna.no's look: Geist throughout, the full-resolution green hills, «Ember» orange and lit cards. Paths are relative to this folder. Write decks to your own working folder.

A deck is one HTML file: the kit plus slides you write. Every slide should look as if it came from sanna.no, made big enough to read across a room. The kit holds the look and all the motion. You write the words and choose what goes where.

## Build a deck

1. Read `references/parts.md` (the markup) and `references/facts.md` (what you may say). Look at `examples/`: they are the bar. Match their quality, not their layouts.
2. Write one claim per slide. Say the spine back to the person if the brief was vague, and ask for missing facts in one message.
3. For the key slides, think of several ideas first and drop the first obvious one. Find something real to show: a person, the team, the product on the hills, a customer's sentence.
4. Write `slides.html`, one `<section class="slide s-name">` per slide, and build:
   ```
   python3 scripts/assemble.py deck.html --slides slides.html --title "Salgsmøte"     (--lang en for English)
   node scripts/render.mjs deck.html
   ```
5. **Look at every PNG at full size.** Reject what a designer would: what is crowded, what floats, what looks like a template. Fix every ⚠, weigh every «consider», render again. Don't say it is done if you did not look.
6. Deliver the HTML deck and `slides.html`, with the PDF if you can render (`--pdf`). Say which numbers you used where brief and facts differ, and list slides still flagged.

No browser? `render.mjs` says so: ask the person to open the deck and send screenshots.

## The rules

- **Opening and closing are the same split screen:** words on Paper on the left half, a picture filling the right half from x 960, edge to edge, top to bottom (`frame-0` … `frame-3`, or a photo). The closing mirrors the opening; never a floating picture there.
- **The logo and footer come by default, and not every slide needs them.** Turn them off where they get in the way: one sentence alone on a slide, a slide filled with a picture or cards (`data-logo="off"`, `data-foot="off"`).
- **A picture and its words each get their own space.** No text on a picture, its sky, or in a block laid over it. Only the product's lit white card stands on the hills.
- **The hills are full colour and full resolution,** the same files as sanna.no. They settle into place; the kit does this. Crop with `data-pos` and `data-zoom`. Use only the art and photos in `references/assets.md`. No drawings, no dotted or one-colour art, no stock, no new AI images, no emoji, no icon packs.
- **Numbers live in a sentence or a product card,** never as a giant bare figure or a chart for its own sake: «Over 2 000 selskapsbyggere har valgt Sanna» over their logos, or a figure in a white card.
- **At most one orange moment per slide,** landing last. Usually a title's second line, as on sanna.no (`<span class="lit line">`); otherwise a lit phrase, a pill, one bar. Several lit phrases in one sentence are one moment. Many slides have none. The art's own flowers don't count.
- **Tokens only.** No glow and no shadows or gradients of your own: only the kit's lit cards carry their soft light. Every slide is Paper, so a deck reads as one piece; warm cards sit on it.
- **The website's materials, not its controls.** Nothing on a slide can be clicked, so no buttons, links, arrows or «Les mer». The next step is a sentence; contact is plain text. No URLs.
- **Geist for everything, 400 and 500.** Titles and quotes are 500, set tight by the kit. No serif, no italics, no CSS capitals. Geist Mono only on the receipt.
- **Real facts, real people, verbatim quotes.** Every figure from `references/facts.md` or the brief, or the slide carries `data-example`; before a deck goes outside Sanna, confirm those or cut them. A quote is whole, with no orange.

## Tokens

`--paper` #FCFAF4 the slide · `--card` #F2EDE3 warm cards · `--inset` #E8E0D2 · `--line` #E4DCCD · `--ink` #2F1602 text, never black · `--body` #5E4F44 · `--grey` #9C8F84 the second line of a big title, never small text · `--fine` #76675C small text · `--orange` #FF5A00 «Ember» · `--orange-deep` #AD3809 orange text on a tint · `--green` #9EAB29 done · `--olive` #5D6611 green text in a pill.

## Type

| Class | Size | For |
|---|---|---|
| `.statement` | 88, 500 | The opening, the closing, one big thought |
| `.title` | 64, 500 | A claim: ink, often with `<span class="lit line">` an orange second line (grey when something else is orange) |
| `.quote` | 48, 500 | A customer's words |
| `.h3`, `.feature` | 36, 30 | Group and card headings |
| `.lead`, `.body`, `.small` | 30, 24, 20 | The one paragraph, text, card text |
| `.meta`, `.eyebrow` | 18, 22 | Sources; a line above a title, with the dotted bullet |

Nothing under 18 px, or under 20 in a card. If it doesn't fit, cut words, never shrink type. Titles stay calm: don't set them above these sizes.

## Grid and space

The canvas is 1920 × 1080. Text stays inside a 96 px frame: x 96–1824, y 96–984. Twelve columns, 24 px gutters, column *n* starts at 96 + (n − 1) × 146, a span of *k* is 146k − 24 wide. Pictures may run off the edge.

The logo sits at (96, 96) and the footer at bottom 96.

**Every block sits on the grid, both ways.** Vertically there are four lines: 96 (the frame's top, or the title's top with the logo off), 192 (the title line under the logo), 912 (the floor above the footer) and 984 (the frame's bottom, footer off). Each block's top or bottom is on one of them, or lines up with another block's edge (8 px apart in a bento counts). Nothing floats at a free height like 470 or 580. Across, a block starts on a column line (96 + (n − 1) × 146) or at 960, the middle of a split.

- **Words beside a picture** share its lines: the title's top on the picture's top, the paragraph's bottom on its bottom (`bottom:168px` is the 912 floor).
- **The opening and closing** stand on the frame's bottom: one block at `bottom:96px` holds the eyebrow, the statement and any contact lines, stacked with their own gaps. Never place those pieces one by one.
- **A centred slide** centres one block on the slide (`top:0; bottom:0` with flex centring), not each piece by hand.

`render.mjs` hints «grid» for any block off these lines. Gaps: 8 between cards, 8–24 inside a group, 48–72 from a title to what it introduces, Space is what makes a slide feel like the site: if something is crowded, take something away. Follow a dense slide with an open one, and don't repeat a composition back to back.

## Writing

Titles are claims that could be false. Short, concrete, warm, like sanna.no: sentence case, «guillemets», no full stop on a section title. Use each approved line at most twice. Don't invent a price, a date, a promise or how to apply: ask, or leave it out and say so. Bokmål by default; in English, quotes stay in Norwegian with a translation marked "(translated)". For a .pptx request, explain that Sanna decks are HTML and PDF, and offer those.

## Updating a deck

Keep `slides.html` next to the deck: edit it and build again. With only the deck: edit in place, change only what was asked, and run `python3 scripts/assemble.py --sync deck.html` if you named new art; add slides with `--add deck.html --after 4 --slides new.html`. An older deck keeps its look when you edit it: 7.1 has serif titles (the font is inside the file), anything before that dotted art. Tell the person, and rebuild it here if they want the new one, keeping their copy and facts.

## Presenting and PDF

Open the file in a browser. → / ← or click to move, F for full screen. «Last ned PDF» (near the bottom edge) or P, then «Lagre som PDF». `?still` shows every slide's final frame. `node scripts/render.mjs deck.html --pdf` also writes the PDF; `--slides 1,3-5` and `--strict` narrow or harden the check. `$CHROME` picks the browser.

## Files

`references/parts.md` the markup · `references/facts.md` facts and copy · `references/assets.md` pictures · `examples/` the bar · `assets/` the kit, art and fonts · `scripts/` assemble, render, check. Run scripts, don't read them.
