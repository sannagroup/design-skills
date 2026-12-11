# Maintaining the skills

How a skill must be built (folder layout, the three tiers, checks): [shared/skill-spec.md](shared/skill-spec.md).

## One plugin, six skills

Everything ships as one Claude Code plugin, `sanna-design-skills`, at `plugins/sanna-design-skills/`. Each skill is a folder under `plugins/sanna-design-skills/skills/`. For the Claude app, each skill is also zipped on its own.

The plugin has one version, in `plugins/sanna-design-skills/.claude-plugin/plugin.json` (now **9.0.0**). Claude Code offers an update only when that version changes, so every change to a skill bumps it: the patch number for a fix, the minor for a new feature or rule, the major when the approach changes. Each skill also keeps its own version line in its SKILL.md, for people reading it. Never put a version in `marketplace.json`.

| Skill | Version | Check a change with |
|---|---|---|
| sanna-slides-design | 7.2 | `python3 scripts/assemble.py study.html --slides examples/*.html`, then `node scripts/render.mjs study.html --strict`, and no «grid» hints |
| sanna-social-media-design | 7.2 | `python3 scripts/build.py study.html --formats portrait,square,wide,story --option "A=arrangement.html" …` with every example (`--list` names them), then `node scripts/render.mjs study.html`, and look at every format |
| sanna-docs-design | 4.1 | `python3 scripts/assemble.py examples/komponenter.html -o k.html` and every other example, then `node scripts/render.mjs k.html` (or open it in a browser and read `window.__QA`), and look at every page |
| sanna-email-design | 2.5 | render one email from `project/` |
| sanna-interface | 2.0 | a fresh agent building a screen in a real shadcn/ui project, in Lovable and locally; and its two CSS blocks rendered on a plain HTML page beside the platform's UI kit |
| sanna-ux-writing | 1.1 | a fresh agent writing and reviewing real copy in Norwegian, with every fact traced to `references/facts.md` |

**Four skills were renamed in 9.0.0 (10 Dec 2026):** `sanna-slides`, `sanna-social`, `sanna-docs` and `sanna-email` became `sanna-slides-design`, `sanna-social-media-design`, `sanna-docs-design` and `sanna-email-design`. Folder, `name:` and zip all changed; nothing else did, so their own version lines stayed. `sanna-interface` and `sanna-ux-writing` kept their names. Plugin users get the rename by itself; app and `npx skills` users must remove the old skill, or they have two (README says how). Older notes, branch names and the slides changelog still say the old names.

**The skill folders in this repo are the source.** Edit them here, by hand. (Up to slides 4.3, social 1.2 and docs 1.2, slides, social and docs were generated from prototype projects on the design owner's machine. Those build scripts write the old template-catalogue layout to the old `plugins/sanna-<skill>/` paths. Don't run them against this repo any more.)

**sanna-interface also lives in Lovable.** Lovable stores one `SKILL.md` per workspace skill, so all of sanna-interface's rules stay in that one file, and only its fonts are separate. After merging a change, put the same SKILL.md in the Sanna Lovable workspace (`update_workspace_skill`, or by hand).

**sanna-interface follows the platform's UI kit.** Since 2.0 its tokens and surface classes are the Sanna design system as the platform repo draws it: `src/lib/ui/staff-surface.css`, shown on the kit page (`bun run kit`). The platform styles ReUI and shadcn/ui parts by their `data-slot` attributes; the skill carries the same values as plain classes (`sanna-face`, `sanna-field`, `sanna-tone`, …), because a Lovable project's components have no such attributes. When the kit changes, change the token block and the classes here to match, and keep the two in step: a value that differs between them is a bug in one of the two. The skill's focus outlines are its own; the kit has none yet.

**sanna-ux-writing started as `ux-writing` in the web-app repo.** That copy still exists there and in accountant-skills, with older facts. This one is the source: its `references/facts.md` has a «To confirm» part for the product notes nobody has checked since the operating company launch. Move a fact out of it once it's confirmed.

**sanna-docs-design follows sanna.no's colours, not its look (4.0, 30 Nov 2026).** Its tokens are `flate/theme.ts`'s, but a document is set editorially: paper and hairlines, no pictures, no cards, the logo on page 1 and a quiet one after. When the site changes a colour, change `assets/kit.html`'s `:root`; don't bring its art or cards back.

**sanna-social-media-design and sanna-slides-design follow sanna.no.** Since social 5.0 and slides 7.1 their art is the site's own illustration files (`public/opco/flate/*.webp` in sannagroup/landing-page, copied as is into `assets/art/`) and their tokens and lit cards match `theme.ts` and `opco.css`. When the site changes its art, colours or cards, copy the files and values over.

**No serif, anywhere (3 Dec 2026).** Slides, social and docs set titles and quotes in Geist 500 with tight tracking, like everything else. They used Geist Serif Square from 25 November until slides 7.2, social 7.2 and docs 4.1. The design owner is moving sanna.no off it separately, so if the site still shows a serif, don't copy it back. Files made before the change carry the font inside them and keep it until someone asks for the new look.

Fonts: `shared/fonts/` is the canonical copy of Geist and Geist Mono. Each skill keeps its own copy in `assets/fonts/`, because a skill zip must work on its own. (sanna-docs-design keeps Geist Mono only to embed fonts in older documents.)

Facts (customers, team, prices, approved lines, quotes) live in each skill's `references/facts.md`. When a fact changes, change it in every skill that has it: `grep -rn "2 100" plugins/sanna-design-skills/skills`.

## What goes in a skill, and what doesn't

The skills teach a system and leave the composition to Claude. When someone reports output that is off-brand, fix it in this order:

1. **A check** in the render script, if a script can detect it (orange count, text size, zones, overflow).
2. **A rule** in SKILL.md: one sentence with its why, said once.
3. **An example**, only if the craft can't be said in words. Each skill keeps at most about eight.

Don't add templates back to fill in. A catalogue of finished layouts makes every deck look the same.

**sanna-social-media-design is the exception, on purpose (7.0, 26 Nov 2026).** Ten free-form directions per post gave surprising sets but uneven quality, and every round added rules. Social now has one fixed system: Paper, a logo row and a two-line headline over one window, six window types (photo, card on the hills, tiles, people, number, logo; logo added in 7.1, when the top-right label was taken out), and three layouts: the stack, Trappa and Småstein (7.1). A layout is one `data-layout` on the article, laid out by the kit in every format; `build.py` accepts only the layouts in its `LAYOUTS` list. The kit lays out every format from the same markup, and `build.py` rejects inline styles and unknown classes. Keep it that way: a new need is a new card body or window type in the kit, decided by the design owner, not a free composition. Fewer, better windows beat more of them.

## Releasing an update

1. Make the change and run the skill's checks (see the table above), then `python3 scripts/check.py`: the plugin version, SKILL.md under 500 lines, valid front matter, every path it mentions exists, no local paths. The release action runs `check.py` too and won't publish zips while it fails.
2. Bump the plugin's `version` in `plugin.json`, and the skill's version line in its SKILL.md (slides: also add a line to `shared/slides-changelog.md`). A pull request that changes `plugins/` without a higher plugin version fails its check, because nobody would get the update.
3. Open a PR and merge it:
   ```sh
   git checkout -b slides-5.1 && git add -A && git commit -m "sanna-slides-design 5.1: …"
   git push -u origin slides-5.1 && gh pr create --fill
   ```
   Merging into `main` is the release. Every merge ships to everyone, so the PR is the quality gate.
4. What happens next, by itself:
   - **Claude Code plugin users** with auto-update get it on their next start; others run `/plugin marketplace update sanna-design-skills`.
   - **`npx skills` users** run `npx skills update`.
   - **Claude app users:** the *Release skill zips* GitHub Action zips every skill and publishes them as the latest release whenever a merge changes `plugins/`. Tell the team which skill changed; they delete the old skill and upload the new zip from Releases.
   - **The public repo:** the *Mirror main to the public repo* GitHub Action pushes `main` to [sannagroup/design-skills](https://github.com/sannagroup/design-skills). Only `main` goes out, so other branches stay private. Never commit in the public repo directly: the mirror does not force-push, so such a commit stops it until someone removes the commit.

   To publish zips by hand (e.g. after a README-only change), run the action from the Actions tab, or `scripts/package.sh --release` locally.

## Testing a change

The best test is a fresh agent that has only the skill folder. Give it a realistic request (in Norwegian), let it follow SKILL.md, and ask for a report of every guess, every failed command and every file it read. Run it on a smaller model too, because unclear instructions show up there first. Give two agents the same brief: if their results look alike, the skill is still steering composition too hard.
