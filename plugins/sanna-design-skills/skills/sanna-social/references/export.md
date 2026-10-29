# Viewing, exporting and posting

- [Look at it](#look-at-it)
- [The download buttons](#the-download-buttons)
- [The export script](#the-export-script)
- [With no browser, or in the Claude app](#with-no-browser-or-in-the-claude-app)
- [Posting](#posting)

## Look at it

Open the post file in Chrome or Edge.
- It plays once; a click (or R) replays it, and S shows the resting frame.
- The bar at the top switches between the options: keys 1–9, or ← and →. `?v=2` opens the second option.
- `?post=2` shows the second post in the file alone at 1:1. `?still` shows every post at rest, `?t=1200` the exact frame at 1.2 s, `?check` the check overlay.
- Dropping a photo onto a picture swaps it, for this page view only.

## The download buttons

At the bottom of the page. They work in Chrome and Edge, need nothing installed, and send nothing anywhere. The files are named after the HTML file and the option («fjordbank-banken-i-appen.mp4»).

| Button | You get |
|---|---|
| **PNG** | The resting frame at 1080 px wide; one PNG per frame of a carousel |
| **MP4** | H.264, 30 fps, the arrival once and then the end held, at least 6 s. A carousel gives **one** video, frame after frame (LinkedIn takes one video per post) |
| **PDF** | Carousels only: one frame per page, a LinkedIn document |

- Each frame is drawn from the page itself, so what you download is what you see, with Geist.
- A video takes a few seconds per frame. Leave the tab open until the button shows its name again.
- If the buttons do nothing (some chat previews block downloads), download the HTML file and open it in Chrome.
- If a picture is missing in the download, it is a local file the browser won't let the page read: embed it with `new_post.py --edit post.html --photo NAME=photo.jpg`.

## The export script

`scripts/sanna-shoot.mjs` checks (the moments of the motion, the check overlay) and exports files when the person asks for them. It needs Node 22 or newer (no packages), a Chromium browser, and ffmpeg for video. The files land next to the post file.

```sh
node scripts/sanna-shoot.mjs post.html                          # post.png, or post-1.png, post-2.png … (every post in the file, in order)
node scripts/sanna-shoot.mjs post.html --frames 0,300,900,1600  # the motion at those moments
node scripts/sanna-shoot.mjs post.html --check                  # the overlay and the summary; --strict makes a broken rule an error
node scripts/sanna-shoot.mjs post.html --video [--join]         # post.mp4; --join makes a carousel ONE video
node scripts/sanna-shoot.mjs post.html --pdf                    # a carousel as a PDF, one frame per page
node scripts/sanna-shoot.mjs post.html --scale 2                # PNG and PDF at 2× (the video is always 1×)
```

- **`--check`** prints the orange count and its area (CSS, SVG and canvas cells; photos are not counted, so look at them), text under 22 px, anything outside the format's zones (text, pictures and visible boxes; drawings, photos and a pane may bleed off the edge), an empty band under the title, glyphs used as a subject or a background, hairlines outside cards and drawings (`separators`: take them out where space already groups), the line count of every title, statement and quote (more than 3 is flagged, except a verbatim quote), and a stale `aria-label`.
- **The browser:** `$CHROME` if set, then the Claude app's Chromium, Playwright's cache, and the usual Chrome, Chromium, Edge and Brave installs. `CHROME=/path/to/chrome` chooses one.
- It stops with a plain message, and leaves nothing running, when a picture is missing or Node 22, ffmpeg or the browser is missing. Pictures from www.sanna.no that the machine can't reach are only a warning: they render blank here and load in the person's browser.

## With no browser, or in the Claude app

**No render at all:** check it yourself, then ask the person to open the page, press S and send a screenshot.
- Count the characters in every line against the type budget.
- Read the copy aloud for doubled words («Ny i … ny i»).
- Check the weekday of every date, and every fact and name.

**In the Claude app:** the sandbox runs `new_post.py`, and Geist goes into the file, so the page looks right although Google Fonts are blocked. `sanna-shoot.mjs` finds the sandbox's Chromium when there is one. Pictures from www.sanna.no are often unreachable there: judge layout and type from the render, and the pictures from the person's screenshot. Without ffmpeg, don't make video in the sandbox; the page's **MP4** button makes it in the person's browser. Give the person the HTML file to open in Chrome or Edge.

## Posting

| Platform | What to upload |
|---|---|
| LinkedIn feed | The 4:5 PNG or MP4 |
| LinkedIn carousel | The **PDF** (a LinkedIn document) |
| LinkedIn link | The landscape image |
| LinkedIn page cover | The banner PNG |
| Instagram feed | 4:5 PNG or MP4; a carousel as the PNGs |
| Instagram story or reel | 9:16 |

- A 4:5 post goes out as a feed video, not a reel: a reel crops it. Only 9:16 posts are for stories and reels.
- Upload the PNG as the video's cover: on LinkedIn, «Rediger miniatyrbilde» (on desktop); on Instagram, «Cover → Legg til fra kamerarull».
- Paste the alt text you wrote into the platform's alt text field. Both platforms have one.
