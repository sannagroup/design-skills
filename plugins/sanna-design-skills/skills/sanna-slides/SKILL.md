---
name: sanna-slides
description: "Makes and updates on-brand Sanna presentations: decks, slides, pitches, keynotes and event screens (presentasjon, foiler, lysbilder, salgspresentasjon). Use whenever anyone asks for a Sanna deck, slides, a presentation, an all-hands, a recruiting talk, an onboarding, a report, an investor update or a single slide, and when they ask for PowerPoint (.pptx): offer the HTML deck and its PDF instead. Builds one HTML file that animates and downloads as PDF, from a kit in sanna.no's look (Paper, warm-grey cards, one orange, Geist, dithered art), with facts, approved copy and a check. Claude composes each slide itself. Needs no other skill."
---

# Sanna slides

**Version 7.0 · 4 November 2026.** Paths are relative to this folder. Write decks to your own working folder.

A deck is one HTML file: the kit plus slides you write. Every slide should look as if it came from sanna.no, made big enough to read across a room. The kit holds the look and all the motion. You write the words and choose what goes where.

## Build a deck

1. Read `references/parts.md` (the markup) and `references/facts.md` (what you may say). Look at `examples/`: they are the bar. Match their quality, not their layouts.
2. Write one claim per slide. Say the spine back to the person if the brief was vague, and ask for missing facts in one message.
3. For the key slides, think of several ideas first and drop the first obvious one. Find something real to show: a person, the product, a sentence, or an object drawn with `references/drawing.md`.
4. Write `slides.html`, one `<section class="slide s-name">` per slide, and build:
   ```
   python3 scripts/assemble.py deck.html --slides slides.html --title "Salgsmøte"     (--lang en for English)
   node scripts/render.mjs deck.html
   ```
5. **Look at every PNG at full size.** Reject what a designer would: what is crowded, what floats, what looks like a template. Fix every ⚠, weigh every «consider», render again. Don't say it is done if you did not look.
6. Deliver the HTML deck and `slides.html`, with the PDF if you can render (`--pdf`). Say which numbers you used where brief and facts differ, and list slides still flagged.

No browser? `render.mjs` says so: ask the person to open the deck and send screenshots.

## The rules

- **Opening and closing are a split screen:** words on Paper on the left, a picture filling the right half, edge to edge, with the whole scene in view (`split-desk`, `split-hill`, or a photo).
- **The logo and footer come by default, and not every slide needs them.** Turn them off where they get in the way: one sentence alone on a slide, a slide filled with a picture or cards (`data-logo="off"`, `data-foot="off"`).
- **A picture and its words each get their own space.** No text on a picture, its sky, or in a block laid over it. Only the product's white UI card stands on art.
- **Drawings stay whole.** Never crop one or run it off the slide. Art and photos may crop to their box.
- **Art never moves or scales.** It arrives dot by dot; the kit does this. Use only the art and photos in `references/assets.md` and objects you draw. No stock, no new AI images, no emoji, no icon packs.
- **Numbers live in a sentence or a product card,** never as a giant bare figure or a chart for its own sake: «Over 2 000 selskapsbyggere har valgt Sanna» over their logos, or a figure in a white card.
- **At most one orange moment per slide,** landing last. It marks, it never fills: a lit phrase, a pill, one bar. Several lit phrases in one sentence are one moment. Many slides have none. The art's own flowers don't count.
- **Flat colour, tokens only.** No gradients, no glow, no shadows of your own. Every slide is Paper, so a deck reads as one piece; warm cards sit on it.
- **The website's materials, not its controls.** Nothing on a slide can be clicked, so no buttons, links, arrows or «Les mer». The next step is a sentence; contact is plain text. No URLs.
- **Geist, weights 400 and 500.** No italics, no CSS capitals. Geist Mono only on the receipt.
- **Real facts, real people, verbatim quotes.** Every figure from `references/facts.md` or the brief, or the slide carries `data-example`; before a deck goes outside Sanna, confirm those or cut them. A quote is whole, with no orange.

## Tokens

`--paper` #FBF8F0 the slide · `--card` #F2EDE3 warm cards · `--inset` #E8E0D2 · `--line` #E4DCCD · `--ink` #2F1602 text, never black · `--body` #5E4F44 · `--grey` #9C8F84 the second line of a big title, never small text · `--fine` #76675C small text · `--orange` #FF692E · `--orange-deep` #D24F17 orange text in a pill · `--green` #9EAB29 done · `--olive` #5D6611 green text in a pill.

## Type

| Class | Size | For |
|---|---|---|
| `.statement` | 96 | The opening, the closing, one big thought |
| `.title` | 72 | A claim: ink, often with `<span class="grey line">` a grey second line |
| `.quote` | 50 | A customer's words |
| `.h3`, `.feature` | 36, 30 | Group and card headings |
| `.lead`, `.body`, `.small` | 30, 24, 20 | The one paragraph, text, card text |
| `.meta`, `.eyebrow` | 18, 22 | Sources; a line above a title, with the dotted bullet |

Nothing under 18 px, or under 20 in a card. If it doesn't fit, cut words, never shrink type. When a slide has less to say, make it bigger.

## Grid and space

The canvas is 1920 × 1080. Text stays inside a 96 px frame: x 96–1824, y 96–984. Twelve columns, 24 px gutters, column *n* starts at 96 + (n − 1) × 146, a span of *k* is 146k − 24 wide. Pictures may run off the edge.

The logo sits at (96, 96) and the footer at bottom 96. With the logo on, a title starts about y 192; with the footer on, content ends about y 912; without them they get the whole frame. Gaps: 8 between cards, 8–24 inside a group, 48–72 from a title to what it introduces, 64 or more around a drawing. Space is what makes a slide feel like the site: if something is crowded, take something away. Follow a dense slide with an open one, and don't repeat a composition back to back.

## Writing

Titles are claims that could be false. Short, concrete, warm, like sanna.no: sentence case, «guillemets», no full stop on a section title. Use each approved line at most twice. Don't invent a price, a date, a promise or how to apply: ask, or leave it out and say so. Bokmål by default; in English, quotes stay in Norwegian with a translation marked "(translated)". For a .pptx request, explain that Sanna decks are HTML and PDF, and offer those.

## Updating a deck

Keep `slides.html` next to the deck: edit it and build again. With only the deck: edit in place, change only what was asked, and run `python3 scripts/assemble.py --sync deck.html` if you named new art; add slides with `--add deck.html --after 4 --slides new.html`. A deck from before version 7 has the old look: tell the person, and rebuild it here if they want the new one, keeping their copy and facts.

## Presenting and PDF

Open the file in a browser. → / ← or click to move, F for full screen. «Last ned PDF» (near the bottom edge) or P, then «Lagre som PDF». `?still` shows every slide's final frame. `node scripts/render.mjs deck.html --pdf` also writes the PDF; `--slides 1,3-5` and `--strict` narrow or harden the check. `$CHROME` picks the browser.

## Files

`references/parts.md` the markup · `references/facts.md` facts and copy · `references/assets.md` pictures · `references/drawing.md` drawing an object · `examples/` the bar · `assets/` the kit, art, drawings and fonts · `scripts/` assemble, render, check, draw. Run scripts, don't read them.
