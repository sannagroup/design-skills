# How a Sanna skill is built

Every skill in this repo follows this spec. It is written for whoever maintains the skills (a person or an agent).

## Where things live

```
sanna-design-skills/
  .claude-plugin/marketplace.json        one plugin per skill (install skill by skill)
  plugins/<skill>/.claude-plugin/plugin.json
  plugins/<skill>/skills/<skill>/        THE SKILL (generated for slides, social, docs)
  shared/fonts/                          Geist + Geist Mono woff2 (latin, latin-ext) + OFL.txt: canonical copy
  shared/skill-spec.md                   this file
  scripts/package.sh                     zips each skill for the Claude app → dist/<skill>.zip
```

The skill folders for slides, social and docs are **generated** from their source projects (see MAINTAINING.md). Never edit them by hand; edit the source and rebuild. sanna-email is hand-written in this repo.

## The skill folder

```
<skill>/
  SKILL.md              the overview: under 500 lines, ideally ~250–400 (≈5–7k tokens)
  references/*.md       topic files, read when needed; a table of contents at the top of any file over 100 lines
  references/catalogue.md   generated index of every template, one row each (when to use, swap, budget, file)
  templates/*.html      one file per layout / post template / example document, with its @meta comment
  assets/kit.html       the kit, copied by script, never read whole or retyped
  assets/fonts/         Geist woff2 + OFL.txt (copied from shared/fonts)
  scripts/              run, don't read: assemble (kit + templates → file), render/check
```

Rules:
- **References are one level deep.** SKILL.md links to every file Claude may need; reference files don't send Claude to further files.
- **All paths are relative to the skill folder** (the folder that holds SKILL.md). Say so once near the top of SKILL.md. Do not use `${CLAUDE_SKILL_DIR}` (not substituted in the Claude app).
- **SKILL.md front matter:** only `name` and `description` (optionally `license`, `metadata`). `name` equals the folder name. `description` is third person, says what and when, keeps the key trigger words in its first 200 characters, and stays under 1024 characters. Never "one self-contained file".
- **The most important rules come first** in SKILL.md. After a long conversation only the first ~5k tokens of a skill are re-attached.
- **No §-references to sections that no longer exist in SKILL.md.** Point to files by path. No "this file is all you need", no "cut it out of this file with a script", no "paste the kit from §12".
- **Scripts are run, not read.** SKILL.md gives the exact command line for each and what it prints. Scripts use only the Python 3 standard library or plain Node 22 (no npm installs needed), print clear messages, and never leave a browser running.
- **No local paths** (`/Users/…`, `~/Desktop`, `Prototypes`) and no owner-only assumptions in anything shipped.
- **No time-sensitive changelog** in SKILL.md: version and date on one line; history goes to `references/changelog.md` if kept at all.

## Fonts in the output

The Claude app sandbox blocks `fonts.gstatic.com`, and previews may block external fonts. So the assemble script **embeds Geist as `@font-face` data URIs** (from `assets/fonts/`) in every file it makes, replacing the Google Fonts `<link>`. The finished deck, post or document then renders in Geist anywhere, offline included. Check that the page looks identical to the Google Fonts version (pixel compare a few renders).

## Rendering for QA

The render script finds a Chromium in this order: `$CHROME`; `/opt/pw-browsers/chromium` (the Claude app sandbox; may be a directory holding the binary: search it); Playwright's cache (`~/Library/Caches/ms-playwright/*/chrome-*/…`, `~/.cache/ms-playwright/…`); Google Chrome, Edge, Brave, Chromium on macOS; `google-chrome`, `chromium`, `chromium-browser` on Linux. It talks to the browser over the DevTools protocol with Node 22's built-in WebSocket (no npm packages), like `sanna-shoot.mjs`. If no browser is found it says so in one line and tells Claude to ask the person to open the file and send a screenshot.

Pictures from www.sanna.no may be unreachable from the Claude app sandbox. The render script then lists the missing pictures as a **warning** ("expected in the Claude app sandbox; the person's browser will load them"), not as an error, and still renders.

## Content changes allowed while restructuring

- Keep every brand rule, fact, number, template and the kit's look and behaviour. This is a restructure, not a redesign.
- Fix confirmed contradictions, stale version cross-references and repeated prose (say each rule once, in the most relevant place; the QA checklist may repeat).
- Template files keep their geometry and copy; only a placeholder or comment may change when a reference to the old single file must go.

## Checks every build runs

1. SKILL.md under 500 lines; front matter valid (allowed keys, name = folder, description ≤ 1024 chars).
2. Every path mentioned in SKILL.md and references exists in the skill folder.
3. Banned strings in any shipped file: `/Users/`, `~/Desktop`, `Prototypes`, `this file is all you need`, `cut it out of this file`, `§1[1-4]` style references to removed sections.
4. Round trip: assemble every template with `scripts/assemble…` from the built folder and compare with the source project's own build (byte-identical apart from the font block), or render and compare.
5. Render a sample of templates with the folder's own render script.

## Versions

Bump the minor version when restructuring (slides 4.3, social 1.2, docs 1.2, email: next). One version line in SKILL.md, also in the kit header comment.
