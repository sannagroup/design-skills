# Changelog

## 4.3 · 28 October 2026

- The skill is a folder instead of one file: SKILL.md with the rules and the facts, `references/` for the details, one file per layout in `templates/`, the kit in `assets/kit.html`.
- `scripts/assemble.py` builds a deck from the kit and the layouts (and inserts layouts into an existing deck), with Geist embedded, so decks render in Geist offline and in the Claude app.
- `scripts/render.mjs` renders every slide to PNG and the deck to PDF, also in the Claude app's sandbox.
- The surface rhythm states its exception (the editorial cover and closing on Paper) next to the rule.
- The kit is unchanged apart from its header comment and the slide placeholder.

## 4.2

PDF export fixed (photos print, no blank last page, glyph pages and photo scrims print correctly in Preview), a «Last ned PDF» button, Norwegian as the kit's default language, counters with decimals, and clearer rules for facts, flags and updating a deck.

## 4.0

In review rounds on 28 Oct 2026, Sanna's design lead reviewed a real sales deck and then a library of 70+ slides. The library was then stress-tested with five full decks of different content (recruiting, an investor update in English, customer onboarding, a keynote and an all-hands). What came out of it:
- No links or URLs on slides.
- No orange shimmer on glyph fields.
- List markers sit on the grid, never hanging left of it.
- One logo per page.
- The cover's event line sits above the statement.
- Glyph→photo transitions happen inside a construction frame, never on a full-bleed photo.
- A brighter green.
- App cards with equal margins on all sides.
- One type scale for numbers.
- One spec for dividers, covers and closings.
- More hairline and teardown illustration.
