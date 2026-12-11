# Sanna design skills

Skills that make Claude produce on-brand Sanna work without anyone from design in the loop.

| Skill | What you get |
|---|---|
| **sanna-slides-design** | Decks, single slides, event and TV screens in sanna.no's look (Geist titles, the green hills, lit cards, a strict grid). One HTML file you present in the browser, with a «Last ned PDF» button. |
| **sanna-social-media-design** | Social posts: LinkedIn by default, or Instagram, stories and other platforms when asked. One simple system in sanna.no's look: a logo row and a two-line Geist headline over one framed window (a real photo, the green hills with one lit Sanna card, icon tiles, people, a number or a partner's logo). One page with four options, each in 4:5, 1:1, 16:9 and story, with download buttons, plus the captions and alt text. |
| **sanna-docs-design** | A4 documents: agreements, proposals, letters, reports. HTML that prints to a perfect PDF. |
| **sanna-email-design** | Transactional emails in the Horizon house style (React Email, Resend). |
| **sanna-interface** | App screens and internal tools in Sanna's UI style (React, shadcn/ui). Also a workspace skill in Lovable. |
| **sanna-ux-writing** | Text in Sanna's voice: buttons, error messages, onboarding, emails, landing pages and help articles. Writes new copy and reviews existing copy. |

In Claude Code they come as **one plugin, `sanna-design-skills`**, with all six skills inside. In the Claude app you upload the skills you need, one zip each. Once a skill is installed you just ask, for example: *«Lag en LinkedIn-post om at vi har fått 50 nye kunder i oktober»* or *«Make a 10-slide deck for the partner meeting on Thursday»*. Claude picks the skill by itself.

No GitHub account is needed for any of the ways below.

## The easy way: ask Claude

Paste this into Claude:

> Install the Sanna plugin from https://github.com/sannagroup/sanna-design-skills in Claude Code, and turn on auto-update for that marketplace in my settings.

- **In Claude Code** (terminal), Claude installs the plugin for you and you get every update automatically from then on. Restart Claude Code afterwards.
- **In the Claude app** (claude.ai or desktop), Claude can't install skills into your account itself. It downloads them and gives you a zip per skill; then do the upload steps below.

## Claude app: upload the zip

Do this once per skill.

1. Turn on **Settings → Capabilities → Code execution and file creation**.
2. Download the skill's zip from the [latest release](https://github.com/sannagroup/sanna-design-skills/releases/latest) (for example `sanna-slides-design.zip`), or use the zip Claude gave you.
3. Go to **Customize → Skills**, click **+**, then **Upload a skill**, and choose the zip. Don't unzip it.
4. Make sure the skill's toggle is on.

Skills you upload in the app also appear in Claude Code automatically when you're signed in with the same account.

**Updating:** the [latest release](https://github.com/sannagroup/sanna-design-skills/releases/latest) always has the current zips. When a new version is announced, delete the old skill in **Customize → Skills** and upload the new zip.

## Claude Code: one command

Either the skills CLI (like other public skill repos):

```sh
npx skills add sannagroup/sanna-design-skills
```

or Claude Code's plugin system, which can update by itself:

```text
/plugin marketplace add sannagroup/sanna-design-skills
/plugin install sanna-design-skills@sanna-design-skills
```

That one plugin holds all six skills. Restart Claude Code afterwards.

**Four skills changed name in 9.0.0 (10 December 2026).** `sanna-slides` is now `sanna-slides-design`, `sanna-social` is `sanna-social-media-design`, `sanna-docs` is `sanna-docs-design` and `sanna-email` is `sanna-email-design`. They do the same as before.

- *Claude Code plugin:* nothing to do; the update renames them.
- *Claude app:* delete the four old skills in **Customize → Skills** and upload the new zips, or Claude sees each of them twice.
- *`npx skills`:* remove the old ones (`npx skills remove sanna-slides`, and the same for the other three), then run `npx skills add sannagroup/sanna-design-skills` again.

**Had the four separate plugins before?** Remove them first, or Claude sees every skill twice:

```text
/plugin uninstall sanna-slides@sanna-design-skills
/plugin uninstall sanna-social@sanna-design-skills
/plugin uninstall sanna-docs@sanna-design-skills
/plugin uninstall sanna-email@sanna-design-skills
```

**Turn on auto-update once**, or you won't get new versions: Claude Code switches it off by default for marketplaces that aren't Anthropic's. Run `/plugin`, open **Marketplaces**, select **sanna-design-skills**, choose **Enable auto-update**. From then on every update arrives by itself when Claude Code starts. To check which version you have, open `/plugin`, then **Installed** (the current one is 9.0.0); to update right away, choose **Update marketplace** in the **Marketplaces** tab.

`npx skills` installs never update by themselves: run `npx skills update` now and then.

**Use one route, not both.** If a skill is installed twice (app upload and plugin, or CLI and plugin), Claude sees two copies. Remove one.

## Problems

- *Claude doesn't use the skill:* say its name, e.g. «bruk sanna-slides-design».
- *Something is off-brand or a rule is wrong:* tell the design owner. Please don't edit your installed copy; the next update replaces it.
- *Downloads don't work in the preview:* download the HTML file and open it in Chrome or Edge.

Maintainers: see [MAINTAINING.md](MAINTAINING.md).
