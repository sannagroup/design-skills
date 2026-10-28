# Maintaining the skills

How a skill must be built (folder layout, rules, checks): [shared/skill-spec.md](shared/skill-spec.md).

## Where each skill comes from

| Skill | Source you edit | Rebuild (writes straight into this repo) |
|---|---|---|
| sanna-slides | `~/Desktop/Prototypes/2026-10-28-sanna-slide-library/`: `slides/*.html`, `tools/guide/` (SKILL.md, facts.md, references), `tools/make_kit.py` sources, `tools/scripts/` | `python3 tools/make_guide.py` (`--no-render` offline) |
| sanna-social | `~/Desktop/Prototypes/2026-10-28-sanna-social-skill/`: `posts/*.html`, `tools/guide/`, kit sources in `tools/` | `python3 tools/make_skill.py` |
| sanna-docs | `~/Desktop/Prototypes/2026-10-28-sanna-docs/`: `src/*.html`, `kit/kit.src.html`, `tools/skill/` | `python3 build.py && python3 tools/make_skill.py` |
| sanna-email | this repo: `plugins/sanna-email/skills/sanna-email/` (hand-written) | nothing to build; render one email from `project/` to check |

The generated folders (`plugins/sanna-slides|social|docs/skills/…`) are overwritten on every build. Never edit them by hand.

The facts (customers, team, prices, approved lines) have one source: `tools/guide/facts.md` in the slide library. sanna-docs reads it from there at build time.

Fonts: `shared/fonts/` is the canonical copy of Geist and Geist Mono; the builds copy it into each skill.

## Releasing an update

1. Rebuild the skill. Every build runs its checks (SKILL.md under 500 lines, valid front matter, every referenced file exists, no local paths, templates round-trip, renders). Don't ship a build with a failing check.
2. Bump the version line in the skill (slides: the top entry of `tools/guide/references/changelog.md`).
3. Open a PR and merge it:
   ```sh
   cd ~/sanna-design-skills && git checkout -b slides-4.4 && git add -A && git commit -m "sanna-slides 4.4: …"
   git push -u origin slides-4.4 && gh pr create --fill
   ```
   Merging into `main` is the release. Every merge ships to everyone, so the PR is the quality gate.
4. What happens next, by itself:
   - **Claude Code plugin users** with auto-update get it on their next start; others run `/plugin marketplace update sanna-design-skills`.
   - **`npx skills` users** run `npx skills update`.
   - **Claude app users:** the *Release skill zips* GitHub Action zips all four skills and publishes them as the latest release whenever a merge changes `plugins/`. Tell the team which skill changed; they delete the old skill and upload the new zip from Releases.

   To publish zips by hand (e.g. after a README-only change), run the action from the Actions tab, or `scripts/package.sh --release` locally.

## Testing a change

The best test is a fresh agent that has only the skill folder: give it a realistic request (in Norwegian), let it follow SKILL.md, and ask for a report of every guess, failed command and file it read. Run it on a smaller model too; unclear instructions show up there first.
