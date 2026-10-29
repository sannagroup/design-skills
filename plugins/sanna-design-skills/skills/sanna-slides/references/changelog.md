# Changelog

## 5.1 · 29 October 2026

- Covers and closings are a split, 60 and 40: Paper with the words, a Night `.pane` from x 1152 with one visual centred in it (a drawing, a photo, a photo in a frame). The kit gained `.pane`, which carries its own surface.
- Hairline drawings use the teardowns' line weights, in full ink: outline 1.6 px, edge 1.1 px, crease 1 px.
- Glyph texture on drawings (`data-texture`): hairlines and teardowns get their surfaces filled with glyph cells, tone on tone. Glyphs live only there, in a photo's arrival and in the app card's inset: no background fields or rasters any more (the check flags them).
- Glyphs are texture and transition, never the subject. Glyph figures, glyph charts and glyph numerals are out of the vocabulary (the kit still draws them for older decks); the check flags them.
- Space, not lines: the closing, the contact cells and the divider header lost their hairlines, and the check counts hairlines outside cards and charts.
- Drawings: the library is a start. When someone names an object, Claude draws it with `scripts/sanna-iso.js`.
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
