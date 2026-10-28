# Print, PDF and render

Contents
- What the person gets
- Browsers
- PDF by hand
- The render script (macOS, Windows, Linux, the Claude app sandbox)
- Headless Chrome by hand, when Node is missing
- The sheet check

## What the person gets

The deliverable is the HTML file; the PDF is made from it. The person opens the HTML in Chrome, Edge or Dia and presses «Last ned PDF» (bottom centre of the window, on screen only). It opens the print dialog; the hint next to it says «Velg «Lagre som PDF» · Skala 100 %». If a page doesn't fit, the bar shows that instead of the hint. Documents never animate: what is on screen is exactly what prints. `?page=N` at the end of the file's address shows page N alone.

## Browsers

Chrome, Edge or Dia (all Chromium). Firefox doesn't support `text-box: trim-both` (the Index cover numeral), Safari supports it only from version 18.2, and the kit is tested in Chromium only, so don't make PDFs in Firefox or Safari.

## PDF by hand

⌘P (Ctrl+P on Windows) → Destination «Save as PDF», Paper size A4, Margins None, **Scale 100 %**, Background graphics on, Headers and footers off. Wait until the page has loaded (fonts and drawings) before you print.

## The render script

`node scripts/render.mjs document.html` loads the whole document once, waits for the kit's engine to finish, reads the QA the kit writes on every page, prints the PDF (A4, backgrounds on, no browser header or footer), checks the sheets and cuts one PNG per page from the same layout. Options: `--out FOLDER`, `--pages 1,3`, `--scale 2`, `--no-png`, `--no-pdf`, `--json`.

It needs Node 22 or newer and a Chromium browser. It looks for one in this order: `$CHROME`; the Claude app sandbox's `/opt/pw-browsers`; Playwright's browsers; Google Chrome, Microsoft Edge, Brave and Chromium on macOS; `google-chrome`, `chromium`, `chromium-browser` and `microsoft-edge` on Linux; Dia. To choose one:
- macOS: `CHROME="/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge" node scripts/render.mjs document.html`
- Windows (PowerShell): `$env:CHROME="C:\Program Files\Google\Chrome\Application\chrome.exe"; node scripts/render.mjs document.html`
- Linux: `CHROME=$(which chromium) node scripts/render.mjs document.html`

In the Claude app sandbox it finds the sandbox's Chromium by itself, and it runs there without a network: the fonts are embedded. Pictures from www.sanna.no that the sandbox can't reach are listed as warnings (the person's browser will load them), not errors.

Exit code 0: no problems. 1: problems to fix, one line each. 2: it could not run (no browser, Node too old); it says so in one line. Then ask the person to open the file and send a screenshot of each page.

## Headless Chrome by hand

When Node is missing but Chrome is there. `--virtual-time-budget` lets the fonts and the engine finish before Chrome prints.
- macOS: `"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless --no-pdf-header-footer --virtual-time-budget=10000 --print-to-pdf=out.pdf "file:///path/to/document.html"` (Edge: `/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge`)
- Windows: `"C:\Program Files\Google\Chrome\Application\chrome.exe" --headless --no-pdf-header-footer --virtual-time-budget=10000 --print-to-pdf=out.pdf "file:///C:/path/to/document.html"`
- Linux: `google-chrome --headless --no-pdf-header-footer --virtual-time-budget=10000 --print-to-pdf=out.pdf "file:///path/to/document.html"` (or `chromium`)
- A PNG of one page: the same browser with `--headless --hide-scrollbars --window-size=794,1123 --force-device-scale-factor=2 --virtual-time-budget=10000 --screenshot=p01.png "file:///path/to/document.html?page=1"`

These commands don't report the kit's QA: look at every page for the red label.

## The sheet check

The PDF has exactly as many A4 sheets as the document has `<section class="page">` (Chrome writes A4 as 595 × 841.9 pt), and no page shows the red «Innholdet går over siden» label. One sheet more than pages means a page breaks across sheets: the scale was not 100 %, the margins were not None, or a page overflows. `render.mjs` checks both.
