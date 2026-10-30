# Presenting, rendering and exporting

A deck is one HTML file made by `scripts/assemble.py`. Geist is embedded in it; the pictures load from sanna.no, so it needs a connection. Opening the file directly (`file://`) works.

## Present

Open the deck in Chrome or Edge. → / Space / click right for next, ← for back, F for full screen. The URL hash is the slide number (`#7`).

## The PDF

The HTML deck is the deliverable. The person opens it and clicks «Last ned PDF» (it shows for the first seconds, when the pointer nears the bottom edge, or on Tab) or presses **P**, then chooses «Lagre som PDF». The button never shows in `?still`, in print or in a headless browser.

- **By script** (when you can render, deliver it too): `node scripts/render.mjs deck.html --pdf`. It writes the PNGs as well.
- **By hand:** open `deck.html?still`, ⌘P, «Lagre som PDF», no margins, background graphics on. The kit sets the page (1920 × 1080, one slide per page) and prints every canvas as one picture, so the PDF looks the same in Chrome and in macOS Preview.
- **Check it:** one page per slide (`render.mjs` prints the page count next to the slide count), no blank last page, photos present, no white blocks, scrims under milk text.

## Render and check

```
node scripts/render.mjs deck.html                    → deck-01.png … 1920 × 1080, the final frame, and the check
node scripts/render.mjs deck.html --slides 1,3-5     → only those slides
node scripts/render.mjs deck.html --scale 2          → 3840 × 2160 (for Slack, organisers or another deck)
node scripts/render.mjs deck.html --out shots        → into that folder
node scripts/render.mjs deck.html --strict           → exit with an error when a check fails
```

Under each slide it prints two kinds of line. **⚠ errors** are the essence, and fail `--strict`: more than one orange thing (CSS, SVG and canvas; photos are not counted; a lit phrase counts once), weights other than 400 and 500, italics, capitals, fonts other than Geist, text under 16 px (20 px inside an app card or tile), text outside the 96 px frame or cut off or clipped, URLs, placeholders, a drawing placeholder left in, two logos, text on a mosaic field, lit words inside a quote or the grey line, and shadows other than the kit's on a white card on a mosaic. **· consider** lines are layout hints and never fail: text close to the footer, sizes off the type scale, a title or statement over three lines, hairline separators, more than one mosaic field, a field covering the slide, glyphs as the subject, more than two lit phrases in the deck, and (in `assemble.py`) four slides in a row on one surface. It also flags «Eksempel» slides, missing pictures, console errors and a PDF page count that doesn't match.

It needs Node 22 or newer and a Chromium browser, and installs nothing. It looks for `$CHROME`, then the Claude app sandbox's Chromium (`/opt/pw-browsers`), Playwright's cache, then Google Chrome, Chromium, Edge or Brave. Another browser: `CHROME=/path/to/browser node scripts/render.mjs deck.html`.

- **In the Claude app's sandbox,** pictures from sanna.no may be blocked: the script lists them as a warning and still renders, and the person's browser will load them. Say so when you deliver.
- **No browser** (the script says so in one line): ask the person to open the deck and send a screenshot of the slides you need to check.
- **By hand** on a Mac (serve the folder first with `python3 -m http.server`): `"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless --hide-scrollbars --window-size=1920,1080 --virtual-time-budget=12000 --screenshot=03.png "http://localhost:8000/deck.html?still#3"`. Always shoot `?still`; re-shoot if a glyph panel is blank.

## Other tools

- **Lovable, Figma Make, v0:** serve this one HTML file from `public/` in a full-viewport iframe. Don't rebuild the motion in another library, and don't let Tailwind reflow the slides.
- **Figma Slides, Keynote, Google Slides:** Night `#1A120D` and Paper `#FBF8F0` as masters, Geist, Dissolve transitions, and fade plus a short move up for builds.
