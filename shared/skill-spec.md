# How a Sanna skill is built

Every skill in this repo follows this spec. It is written for whoever maintains the skills, a person or an agent.

## Where things live

```
sanna-design-skills/
  .claude-plugin/marketplace.json        one plugin: sanna-design-skills
  plugins/sanna-design-skills/.claude-plugin/plugin.json
  plugins/sanna-design-skills/skills/<skill>/   THE SKILL (sanna-slides-design, sanna-social-media-design, sanna-docs-design, sanna-email-design, sanna-interface, sanna-ux-writing)
  shared/fonts/                          Geist + Geist Mono woff2 (latin, latin-ext) + OFL.txt: canonical copy
  shared/skill-spec.md                   this file
  scripts/package.sh                     zips each skill for the Claude app → dist/<skill>.zip
  scripts/check.py                       static checks for every skill (front matter, paths, banned strings)
```

Each skill folder is self-contained, because the Claude app takes one skill per zip. A skill never reads files from a sibling skill.

## The idea: brand fixed, composition free

A skill teaches a system and trusts Claude to design with it. It does not hand Claude finished layouts to fill in. Every SKILL.md says which tier each rule belongs to:

1. **Fixed: the brand.** Colours (through the kit's tokens), Geist, the canvas, one logo, at most one orange element, no URLs, real or flagged facts, real people under real names, no stock or AI imagery. Short, absolute, never broken.
2. **System: the defaults you compose with.** The grid, the type scale, surfaces, the motion vocabulary, the kit's components. Exact values, stated once. Break a default only with intent.
3. **Free: Claude's job.** The composition, the idea, the metaphor, the rhythm. Here the skill gives taste and principles, never picks.

Brand **assets** (photos, portraits, logos, drawings, glyph figures) are a library to use. Brand **layouts** are not: a skill keeps at most about eight study examples, framed as "see how this solves X", never as a catalogue to choose from.

Guard rails come from **checks, not templates**. The render scripts count orange, measure text, check zones and overflow, and list facts to confirm. Compose freely, then let the check say what broke.

## The skill folder

```
<skill>/
  SKILL.md              principles first: ~150–260 lines, never over 500
  references/*.md       one topic each, read when needed; a contents list at the top of any file over 100 lines
  references/facts.md   facts, approved lines, quotes: the single source of truth for that skill
  examples/*.html       a few study examples, each with a one-line @meta comment on what it shows
  assets/kit.html       the kit (CSS + engine), copied by script, never read whole or retyped
  assets/drawings/      reusable line drawings, where a skill has them
  assets/fonts/         Geist woff2 + OFL.txt (copied from shared/fonts)
  scripts/              run, don't read: assemble (kit + your fragment → file), render/check
```

sanna-email-design has its own shape (a React Email project) and is not part of this restructure. sanna-social-media-design (7.1) keeps its kit as `assets/kit.css`, `assets/kit.js` and `assets/board.html`, its pictures in `assets/photos/`, `assets/art/` and `assets/logos/`, and `scripts/build.py` in place of assemble: it is a fixed system of six windows rather than free composition (MAINTAINING.md says why). sanna-interface is one SKILL.md plus `assets/fonts/`, with no kit or examples: it builds into real app codebases, and Lovable stores only that one file. sanna-ux-writing is SKILL.md plus `references/`: it makes text, not files, so it has no kit, fonts, examples or scripts.

Rules:
- **References are one level deep.** SKILL.md links to every file Claude may need. Reference files don't send Claude to further files.
- **All paths are relative to the skill folder.** Say so once near the top of SKILL.md. Do not use `${CLAUDE_SKILL_DIR}`, because the Claude app does not substitute it.
- **SKILL.md front matter:** only `name` and `description` (optionally `license`, `metadata`). `name` equals the folder name. The description:
  - is in the third person;
  - says what the skill does and when to use it;
  - keeps the key trigger words, Norwegian included, in its first 200 characters;
  - stays under 1024 characters;
  - doesn't count templates or examples.
- **The most important rules come first.** After a long conversation, only the first ~5k tokens of a skill are re-attached.
- **Each principle carries its why**, in one or two sentences. A rule without a reason gets followed literally or ignored.
- **Scripts are run, not read.** SKILL.md gives the exact command line for each script and what it prints. Scripts:
  - use only the Python 3 standard library or plain Node 22 (no npm installs);
  - print clear messages;
  - never leave a browser running.
- **No local paths** (`/Users/…`, `~/Desktop`, `Prototypes`) and no owner-only assumptions in anything shipped.
- **No changelog** in SKILL.md: one version line with the date. History goes to the repo, not the skill (`shared/slides-changelog.md`).

## Fonts in the output

The Claude app sandbox blocks `fonts.gstatic.com`, and previews may block external fonts. So the assemble script **embeds Geist as `@font-face` data URIs** (from `assets/fonts/`) in every file it makes. The finished deck, post or document then renders in Geist anywhere, offline included.

## Rendering for QA

The render script looks for a Chromium in this order:

1. `$CHROME`;
2. `/opt/pw-browsers/chromium` (the Claude app sandbox; this may be a directory that holds the binary, so search it);
3. Playwright's cache;
4. Google Chrome, Edge, Brave or Chromium on macOS;
5. `google-chrome`, `chromium` or `chromium-browser` on Linux.

It talks to the browser over the DevTools protocol, using Node 22's built-in WebSocket. If it finds no browser, it says so in one line and tells Claude to ask the person to open the file and send a screenshot.

Pictures from www.sanna.no may be unreachable from the Claude app sandbox. The render script lists them as a **warning**, not an error, and still renders.

## Checks before a release

`python3 scripts/check.py` runs checks 1–3 for every skill (the release action runs it too). Checks 4–5 use each skill's own scripts (MAINTAINING.md).

1. SKILL.md is under 500 lines, and its front matter is valid.
2. Every path mentioned in SKILL.md and the references exists in the skill folder.
3. No shipped file contains a banned string: `/Users/`, `~/Desktop`, `Prototypes`, `this file is all you need`, `cut it out of this file`.
4. Every example assembles with the skill's own script and renders without errors.
5. A fragment written from scratch, with no example, assembles and renders, and the checks pass.

## Versions

Two kinds of version. **The plugin's** (`plugin.json`, 2.0.0 for the first single-plugin release) is what Claude Code updates on: bump it in every change to `plugins/` (patch, minor, major), or nobody gets the change; the pull-request check enforces it. **Each skill's** is the version line in its SKILL.md: bump the major when the approach changes (slides 5.0, social 2.0 and docs 2.0 moved from template catalogues to composition) and the minor for everything else, with the same version in the kit's header comment if the kit changed.
