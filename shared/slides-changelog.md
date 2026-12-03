# Changelog

## 7.2 · 3 December 2026

- **Type:** titles and quotes are Geist 500, set tight (−4.5 % and −3.5 %), at the same sizes. Geist Serif is gone from the kit. A deck made before this carries the font inside it and keeps it.

## 7.0 · 4 November 2026

The brand followed sanna.no's November look, and the skill got much simpler: about 9 000 words to read before slide one became about 3 000. Same idea (a fixed brand, free composition, checks instead of templates).

- **Brand:** orange #FF692E, the hub's tokens, Paper and warm cards, flat colour. No Night or dark slides, no gradients, no scrims.
- **Art:** dithered art replaces glyphs and mosaics. A new engine keeps every dot on whole device pixels; art never moves, it arrives dot by dot. Drawings are now dotted objects from `sanna-dots.js`, cut to their ink, and always whole.
- **Composition:** opening and closing are a split screen with the picture on the right. The logo and footer stay by default and turn off where a slide doesn't need them. Every slide is Paper. A picture and its words each get their own space. Numbers live in a sentence or a card. Nothing looks clickable.
- **Simpler kit:** no timings to write, blocks arrive in reading order and the orange lands last. Every child of a slide is placed; fewer classes with readable names. Gone: panes, big-number classes, counted dots, construction frames, timelines, data-fit, data-in, data-words, typing, counters.
- **Simpler docs:** SKILL.md, `parts.md`, `facts.md`, `assets.md`, `drawing.md`. Techniques, components and export are merged away. This changelog moved out of the skill.
- **Facts:** the public price «fra 7 990 kr», what's included, the four switching steps, systems, credentials, phone, company details, Tobias and Camilla's role, Severin Schirmer's quote.
- **Check:** `scripts/slide-check.js`, adding text collisions, a card that doesn't fit, cropped drawings and buttons.

## 6.0 · 30 October 2026

The approach changed: from rules and fixed positions to **essence, techniques and free composition**.

- SKILL.md has three layers: a short essence that never breaks (Geist, the tokens, at most one orange thing, real facts and people, no stock, AI imagery or URLs, the text floors, the frame), a toolbox of techniques in the new `references/techniques.md` (type as the image, hairline drawings and teardowns, glyph patterns and fields, mosaic fields, photography, cards, splits, quotes, charts, motion), and principles for composition. The fixed title line, content zones, the 60/40 bookend and most "never" rules are gone.
- Glyph fields and patterns are now a technique (keep text off them).
- The frame is 96 px on all four sides: logo at (96, 96), footer at bottom 96. Grid: 12 columns of 122, pitch 146, x = 96 + (n − 1) × 146.
- The render check fails only on the essence (orange, text floors, text outside the frame or clipped, text on a field or face, fonts, URLs, sources). Layout findings print as «consider» hints.
- Ideas before layout: 8–10 rough ideas first, drop the obvious one, use at least one thing the library doesn't hand you.
- Orange is rarer: a slide may have none; lit words at most twice per deck (a hint counts them).
- Night's top light is stronger: #2E2017 to #150D09.
- The brief sets the slide count; unknown facts are asked for or left for the presenter to confirm.

Also in 6.0 (built as 5.2, never released):

- Mosaic fields from sanna.no, in three tints with a meaning: sand (calm, the default), peach (people, something that needs you), green (done, verified, statsautorisert). A split's pane may be a mosaic instead of Night, now and then; a white card may stand on a mosaic band. Never behind text, at most one field per slide. The check knows them.
- Team cards (`.tcard`): sanna.no's white card with portrait, name and role in a mosaic frame; green frame and «Statsautorisert» pill for statsautoriserte regnskapsførere, peach for customers.
- A second closing, the team closing: «Takk.», the next step lit in orange, contact cells, and the people they'll meet in team cards (the closing example). New example `08-quote-card.html`: the long quote whole beside a peach team card.
- Lit words (`.lit`): the closing words of a statement turn orange last, sanna.no's hero move. They count as the slide's one orange thing; never inside a quote or the grey line.
- A white card on a mosaic gets sanna.no's soft shadow; everywhere else cards stay flat.
- Paper and Night carry a barely-there vertical gradient, lighter at the top, like sanna.no's buttons.
- Polish: app-card UI text ×1.2 (20 px floor), big numbers in proportional figures at rest, hanging guillemets, quote leading 1.14, `.meta` 16 px, nested radii, a 1 px edge on photos, larger drawings in panes, source lines under their figure, a 0.3 s cross-fade.

## 5.1 · 29 October 2026

- Covers and closings are a split, 60 and 40: Paper with the words, a Night `.pane` from x 1152 with one visual centred in it (a drawing, a photo, a photo in a frame). The kit gained `.pane`, which carries its own surface.
- Hairline drawings use the teardowns' line weights, in full ink: outline 1.6 px, edge 1.1 px, crease 1 px.
- Glyph texture on drawings (`data-texture`): hairlines and teardowns get their surfaces filled with glyph cells, tone on tone. Glyphs live only there, in a photo's arrival and in the app card's inset: no background fields or rasters any more (the check flags them).
- Glyphs are texture and transition, never the subject. Glyph figures, glyph charts and glyph numerals are out of the vocabulary (the kit still draws them for older decks); the check flags them.
- Space, not lines: the closing, the contact cells and the divider header lost their hairlines, and the check counts hairlines outside cards and charts.
- Drawings: the library is a start. When someone names an object, Claude draws it with the old drawing helper.
- Example `04-glyph-chart` became `04-number`.
- SKILL.md: any topic on one system (all-hands, onboarding, reports, events, a single slide), story shapes as arcs to cut and reorder, footer section names beyond the list. Measured line lengths for titles and statements; centring a drawing by its ink (the offsets are in `references/assets.md`); clearer markup for timelines, bar charts, meters and `data-fit`; `require` by absolute path in `references/drawing.md`.

## 5.0 · 29 October 2026

Claude now composes every slide itself, on the brand system. Version 4 picked a finished layout from a catalogue of 74 and changed only the words. The decks were on brand but looked alike.
- SKILL.md is in three tiers: the brand (fixed), the system of defaults to compose with (grid, type, surfaces, motion, components), and the composition (free).
- The 74 layouts, the catalogue and the brief → layout table are gone. Seven study examples remain in `examples/`.
- The hairline and teardown drawings are assets in `assets/drawings/`. A placeholder (`data-drawing`) puts one in by script, with the stroke worked out for its size.
- `assemble.py` builds a deck from slides you wrote (`--slides`), inserts them into a deck (`--add`), and warns about CSS without a slide scope.
- `render.mjs` checks every slide it renders: the orange count, type, the scale, zones, overflow, URLs, placeholders.
- Facts and approved copy moved to `references/facts.md`, unchanged. The kit is unchanged (v4.3).

## 4.3 · 28 October 2026

The skill became a folder (SKILL.md, references, one file per layout, the kit in `assets/kit.html`), with `assemble.py` (Geist embedded) and `render.mjs` (PNG and PDF, also in the Claude app's sandbox). The surface rule states its one exception, the editorial pair.

## 4.2

PDF export fixed (photos print, no blank last page, glyph pages and scrims print in Preview), the «Last ned PDF» button, Norwegian as the kit's default, counters with decimals, and clearer rules for facts, flags and updating a deck.

## 4.0

Sanna's design lead reviewed a real sales deck and a library of 70+ slides on 28 October 2026, then the library was stress-tested with five full decks. What came out of it, and still holds: no links or URLs on slides; no orange shimmer on glyph fields; list markers on the grid, never hanging left; one logo per page; the cover's event line above the statement; glyph-to-photo transitions inside a construction frame, never on a full-bleed photo; a brighter green; app cards with equal margins; one type scale for numbers; one spec for dividers, covers and closings; more hairline and teardown illustration.
