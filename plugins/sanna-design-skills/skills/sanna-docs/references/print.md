# Print, PDF and render

## What the person gets

The HTML file is the deliverable and the PDF is made from it. The person opens the HTML in Chrome, Edge or Dia and presses «Last ned PDF» at the bottom of the window. It opens the print dialog with the hint «Velg «Lagre som PDF» · Skala 100 %». If a page doesn't fit, the bar says so instead.

Use Chromium browsers only. The kit is tested in Chromium, and Safari and Firefox print the dithered art and the cover numeral differently. The dots in the art are real pixels, so a PDF viewer at very high zoom may soften them; that is the viewer, not the file.

## PDF by hand

⌘P (Ctrl+P) → «Save as PDF», A4, Margins None, **Scale 100 %**, Background graphics on, Headers and footers off. Wait for the fonts and drawings to load first.

## The render script

`node scripts/render.mjs document.html [--out FOLDER] [--pages 1,3] [--scale 2] [--no-png] [--no-pdf] [--json]`

It loads the document once, waits for the kit's engine, reads the QA the kit writes, prints a tagged PDF with bookmarks taken from the headings (A4, backgrounds on, no browser header or footer), checks the sheet count and cuts one PNG per page from the same layout.

It needs Node 22+ and a Chromium browser. It looks for `$CHROME`, then the Claude app sandbox's `/opt/pw-browsers`, Playwright's browsers, Chrome, Edge, Brave and Chromium, then Dia. To choose one:
- macOS: `CHROME="/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge" node scripts/render.mjs document.html`
- Windows (PowerShell): `$env:CHROME="C:\Program Files\Google\Chrome\Application\chrome.exe"; node scripts/render.mjs document.html`
- Linux: `CHROME=$(which chromium) node scripts/render.mjs document.html`

In the sandbox it runs without a network, because the fonts and pictures are embedded.

Exit code 0: no problems with the document's layout. Facts still to confirm don't change the exit code; they are listed, and the last line says whether it is ready to send. 1: problems to fix, one line each. 2: it could not run; it says why in one line. Then ask the person to open the file and send a screenshot of each page.

## Headless Chrome by hand

When Node is missing but Chrome is there. `--virtual-time-budget` lets the fonts and the engine finish first.
- macOS: `"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless --no-pdf-header-footer --virtual-time-budget=10000 --print-to-pdf=out.pdf "file:///path/to/document.html"`
- Windows: `"C:\Program Files\Google\Chrome\Application\chrome.exe" --headless --no-pdf-header-footer --virtual-time-budget=10000 --print-to-pdf=out.pdf "file:///C:/path/to/document.html"`
- Linux: `google-chrome --headless --no-pdf-header-footer --virtual-time-budget=10000 --print-to-pdf=out.pdf "file:///path/to/document.html"`
- One page as PNG: add `--hide-scrollbars --window-size=794,1123 --force-device-scale-factor=2 --screenshot=p01.png` and `?page=1` to the URL instead of `--print-to-pdf`.

These don't report the kit's QA, so look at every page for the red label.

## The sheet check

The PDF has exactly one A4 sheet (595 × 841.9 pt) per `<section class="page">`. One sheet more than pages means a page broke across sheets: the scale was not 100 %, the margins were not None, or a page overflows. `render.mjs` checks this.
