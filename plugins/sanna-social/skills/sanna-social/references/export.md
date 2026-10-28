# Viewing, exporting and posting

- [Look at it](#look-at-it)
- [The download buttons](#the-download-buttons)
- [The export script](#the-export-script)
- [A carousel and video](#a-carousel-and-video)
- [If you can't render](#if-you-cant-render)
- [In the Claude app](#in-the-claude-app)
- [Posting](#posting)
- [Cover and alt text](#cover-and-alt-text)

## Look at it

Open the post file in Chrome or Edge.
- It plays once; a click (or R) replays it, and S shows the resting frame.
- With options, the bar at the top switches between them: keys 1–9, or ← and →. `?v=2` opens the second option.
- `?post=2` shows the second post in the file alone at 1:1.
- `?still` shows every post at rest, `?t=1200` the exact frame at 1.2 s, `?check` the check overlay.
- Dropping a photo onto a picture in a post swaps it, for this page view only.

## The download buttons

At the bottom of the page. They work in Chrome and Edge, need nothing installed, and send nothing anywhere.

| Button | You get |
|---|---|
| **PNG** | The resting frame at 1080 px wide. A carousel gives one PNG per frame. |
| **MP4** | H.264, 30 fps. It plays the arrival once and holds the end, at least 6 s. A carousel gives **one** video, frame after frame (LinkedIn takes one video per post). |
| **PDF** | Carousels only: one frame per page, for a LinkedIn document. |

The files are named after the HTML file and the option («fjordbank-banken-i-appen.mp4»).
- **Each frame is drawn from the page itself**, so what you download is what you see. Geist is inside the file, so the downloads use it offline too.
- **A video takes a few seconds per frame of the carousel.** Leave the tab open until the button shows its name again.
- **If the buttons do nothing** (some chat previews block downloads), download the HTML file and open it in Chrome.
- **If a picture is missing in the download,** it is a local file the browser won't let the page read. Embed it with `python3 scripts/new_post.py --edit post.html --photo NAME=photo.jpg`.

## The export script

`scripts/sanna-shoot.mjs` is for checking: the moments of the motion, the check overlay and frame-exact renders; and for exporting files when the person asks you for them. It needs **Node 22 or newer** (no packages), a Chromium browser, and ffmpeg for video (`brew install ffmpeg`, `winget install ffmpeg`, `sudo apt install ffmpeg`). The files land next to the post file.

```sh
node scripts/sanna-shoot.mjs post.html                          # post.png, or post-1.png, post-2.png … for a carousel (1080 wide)
node scripts/sanna-shoot.mjs post.html --frames 0,300,900,1600  # the motion at those moments, for QA
node scripts/sanna-shoot.mjs post.html --check                  # the grid, the zones, text under 22 px and the orange count
node scripts/sanna-shoot.mjs post.html --check --strict         # the same, and exit with an error when a rule is broken
node scripts/sanna-shoot.mjs post.html --video                  # post.mp4 (H.264, 30 fps, plays once and holds the end)
node scripts/sanna-shoot.mjs post.html --video --join           # a carousel as ONE video, frame after frame
node scripts/sanna-shoot.mjs post.html --pdf                    # a carousel as a PDF, one frame per page (LinkedIn document)
node scripts/sanna-shoot.mjs post.html --scale 2                # PNG and PDF at 2× (the video is always 1×)
```

- With options in the file, it renders every post in order (`post-1.png` … across all options).
- **The browser:** `$CHROME` if set; then the Claude app's Chromium (`/opt/pw-browsers`); Playwright's cache; Google Chrome, Chromium, Edge, Brave, Vivaldi; `google-chrome`, `chromium`, `chromium-browser` on Linux; Dia last. Set `CHROME=/path/to/chrome` to choose.
- It stops with a plain message, and leaves nothing running, when a picture is missing, the file has no `<article class="post">`, or ffmpeg, Node 22 or the browser is missing. With no browser it says so in one line: then use the no-render path below.
- **Pictures from www.sanna.no that the machine can't reach** (the Claude app sandbox) are a warning, not an error: the render still runs with those pictures blank, and the person's browser will load them.
- `--check` prints a summary next to the overlay: the orange count (CSS, SVG and canvas cells; photos are not counted), text under 22 px, anything outside the format's zones, the line count of every title, statement and quote with each post's budget (from its template's `@meta` comment), and a warning when an `aria-label` no longer matches the words on its post (update the label). `--strict` makes a broken rule an error.

## A carousel and video

LinkedIn takes one video per post, and a LinkedIn carousel is a PDF of stills. So for a carousel, deliver the PDF and, for Instagram, the PNGs. If the person asked for video, the **MP4** button (or `--video --join`) gives one clip of all frames.

## If you can't render

Do these checks yourself, then ask the person to open the page, press S and send a screenshot:
- count every line against the budget;
- read the copy aloud for doubled words («Ny i … ny i»);
- check the weekday of every date;
- check every fact and name.

## In the Claude app

- The sandbox can run `python3 scripts/new_post.py`; Geist goes into the file, so the page looks right even though Google Fonts are blocked there.
- `scripts/sanna-shoot.mjs` needs Node 22 and finds the sandbox's Chromium in `/opt/pw-browsers` when there is one. Pictures from www.sanna.no are often unreachable from the sandbox: the script warns and renders them blank. Judge layout and type from the render, and the pictures from the person's screenshot.
- ffmpeg may be missing there: then don't make video in the sandbox. The page's **MP4** button makes it in the person's browser.
- Give the person the HTML file to download and open in Chrome or Edge. The chat preview may block the download buttons.

## Posting

| Platform | What to upload |
|---|---|
| LinkedIn feed | The 4:5 PNG or MP4 |
| LinkedIn carousel | The **PDF** (a LinkedIn document) |
| LinkedIn link | The landscape image |
| Instagram feed | 4:5 |
| Instagram story / reel | 9:16 |

A 4:5 post goes out as a feed video, not a reel: a reel crops it. Only 9:16 templates are for stories and reels.

## Cover and alt text

- Upload the PNG as the video's cover: on LinkedIn, «Rediger miniatyrbilde» (on desktop); on Instagram, «Cover → Legg til fra kamerarull».
- Paste the alt text you wrote into the platform's alt text field. Both platforms support it. Describe the picture and include every word on the post; the article's `aria-label` is only a short title.
