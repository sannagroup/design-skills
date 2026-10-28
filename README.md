# Sanna design skills

Skills that make Claude produce on-brand Sanna work without anyone from design in the loop.

| Skill | What you get |
|---|---|
| **sanna-slides** | Decks, single slides, event and TV screens. One HTML file you present in the browser, with a «Last ned PDF» button. |
| **sanna-social** | LinkedIn and Instagram posts: feed posts, carousels, stories. One page with five options and PNG, MP4 and PDF buttons, plus the caption. |
| **sanna-docs** | A4 documents: agreements, proposals, letters, reports. HTML that prints to a perfect PDF. |
| **sanna-email** | Transactional emails in the Horizon house style (React Email, Resend). |

Install only the ones you need. Once a skill is installed you just ask, for example: *«Lag en LinkedIn-post om at vi har fått 50 nye kunder i oktober»* or *«Make a 10-slide deck for the partner meeting on Thursday»*. Claude picks the skill by itself.

## Install in the Claude app (claude.ai or desktop)

Do this once per skill.

1. Turn on **Settings → Capabilities → Code execution and file creation**.
2. Download the skill's zip from the [latest release](../../releases/latest) (for example `sanna-slides.zip`).
3. Go to **Customize → Skills**, click **+**, then **Upload a skill**, and choose the zip. Don't unzip it.
4. Make sure the skill's toggle is on.

Skills you upload in the app also appear in Claude Code automatically when you're signed in with the same account. You don't need the terminal steps below too.

**Updating.** When a new release is announced, delete the old skill in **Customize → Skills** and upload the new zip.

## Install in Claude Code (terminal)

Use this instead of the app upload if you mostly work in the terminal. Updates then arrive by themselves.

You need access to this repository on GitHub. Once, in your shell:

```sh
gh auth login        # if you haven't already
gh auth setup-git    # lets Claude Code clone this private repo
```

Then, in Claude Code:

```text
/plugin marketplace add sannagroup/sanna-design-skills
/plugin install sanna-slides@sanna-design-skills
/plugin install sanna-social@sanna-design-skills
/plugin install sanna-docs@sanna-design-skills
/plugin install sanna-email@sanna-design-skills
```

Install only the lines you need, then restart Claude Code.

**Turn on automatic updates** once: run `/plugin`, open **Marketplaces**, select **sanna-design-skills** and choose **Enable auto-update**. To update by hand at any time: `/plugin marketplace update sanna-design-skills`.

**Use one route, not both.** If you uploaded a skill in the app *and* installed it here, Claude sees two copies. Remove one.

## Problems

- *Claude doesn't use the skill:* say its name, e.g. «bruk sanna-slides».
- *Something is off-brand or a rule is wrong:* tell the design owner. Please don't edit your installed copy; the next update replaces it.
- *Downloads don't work in the preview:* download the HTML file and open it in Chrome or Edge.

Maintainers: see [MAINTAINING.md](MAINTAINING.md).
