# Presenting and exporting

A deck is one HTML file made by `scripts/assemble.py`. Geist is embedded in it; the pictures load from sanna.no, so it needs a connection. Opening the file directly (`file://`) works: sanna.no sends CORS headers, so glyph renderers can read its images.

## Present

Open the deck in Chrome or Edge. → / Space / click right for next, ← for back, F for full screen. The URL hash is the slide number (`#7`).

## Deliver and the PDF

The HTML deck is the deliverable. The person opens it in Chrome or Edge and clicks «Last ned PDF» (it appears for the first seconds, when the pointer nears the bottom edge, or on Tab) or presses **P**, then chooses «Lagre som PDF». The button never shows in `?still`, in print or in a headless browser.

**PDF by hand:** open `deck.html?still`, ⌘P, «Lagre som PDF», no margins, background graphics on. The page size is set by the kit (1920 × 1080, one slide per page). Every canvas prints as one picture, so the PDF looks the same in Chrome and in macOS Preview.

**PDF by script** (when you can render, deliver it too). It writes the PNGs as well, replacing earlier ones:

```
node scripts/render.mjs deck.html --pdf
```

**Check the PDF:** one page per slide (no blank page at the end), photos present, no white or empty blocks, scrims under white text. `render.mjs` prints the page count next to the slide count. On a Mac, open it in Preview as well as the browser.

## PNG

```
node scripts/render.mjs deck.html                    → deck-01.png … one per slide, 1920 × 1080, the final frame
node scripts/render.mjs deck.html --slides 1,3-5     → only those slides
node scripts/render.mjs deck.html --scale 2          → 3840 × 2160 (for Slack, organisers or another deck)
node scripts/render.mjs deck.html --out shots        → into that folder
```

It needs Node 22 or newer and a Chromium browser, and installs nothing. It looks for one in this order: `$CHROME`; `/opt/pw-browsers` (the Claude app's sandbox); Playwright's browser cache; Google Chrome, Chromium, Edge and Brave on macOS; `google-chrome`, `chromium` and `chromium-browser` on Linux. Another browser: `CHROME=/path/to/browser node scripts/render.mjs deck.html`. It shoots `?still`, waits for fonts and pictures, prints missing pictures, a PDF page count that doesn't match and console errors as warnings, ends with a line such as «0 warnings: 8 PNGs written.», and always closes the browser.

- **On a Mac** it finds Google Chrome (or another Chromium browser) by itself.
- **In the Claude app's sandbox** it finds the sandbox's Chromium. Pictures from sanna.no may be blocked there: the script lists them as a warning and still renders, and the person's browser will load them. Say so when you deliver.
- **No browser** (the script says so in one line): ask the person to open the deck and send a screenshot of the slides you need to check.

By hand, on a Mac, any Chromium browser takes the same flags (serve the folder first with `python3 -m http.server`):

```
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless --hide-scrollbars --force-device-scale-factor=2 --window-size=1920,1080 --virtual-time-budget=12000 --screenshot=03.png "http://localhost:8000/deck.html?still#3"
```

`--virtual-time-budget` lets fonts and images load before the shot; raise it if Geist hasn't loaded. Headless browsers freeze animation, so always shoot `?still`. Glyph art can lose the race with the screenshot: re-shoot if a panel is blank.

## Other tools

- **Lovable / Figma Make / v0:** ask for this single HTML file served from `public/` in a full-viewport iframe. Do not rebuild the motion in another library, and do not let Tailwind reflow the slides.
- **Figma Slides / Keynote / Google Slides:** Night `#1A120D` and Paper `#FBF8F0` as masters, Geist, Dissolve transitions, and fade + short move up for builds.
