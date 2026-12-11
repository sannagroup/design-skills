---
name: sanna-email-design
description: Makes, updates and migrates Sanna emails and Resend templates (e-post, e-postmal, onboarding, reminders, invoicing, notifications, anything sent from hei@mail.sanna.co) in the Horizon house style, with React Email. Use whenever anyone asks for a Sanna email, an email template, a «mal» in Resend, or to move an old cream-card Sanna email to the new look, in Claude or Claude Code. Ships a ready project (shared layout, starter, render, screenshot and publish scripts); every email uses the shared Horizon layout and supplies only its copy.
---

# Sanna email — Horizon

Version 2.5 · 9 December 2026

All paths in this skill are relative to this skill's folder (the folder that
holds this file).

Sanna is a Norwegian accounting firm. It sends transactional email from
**`Hei <hei@mail.sanna.co>`** (reply-to `hei@sanna.co`) through **Resend
templates**, written in React Email. **House style = Horizon**: one shared layout,
`components/horizon.tsx`, draws everything — logo, card, title,
landing-page buttons, sign-off and faded SANNA. An email file supplies **copy
only**.

## Rules you must not break

1. **Copy-only email files.** Layout, colours, spacing, buttons and art
   come from `HorizonEmail`. No inline styling in emails beyond `<Strong>`/`<A>`,
   no own copy of the layout. Layout changes go to the email owner
   (`references/components.md` → Changing the layout itself).
2. **One plain title, no full stop.** `title` says what happened or what to do,
   in one short sentence («Du har fått tilgang til Sanna»); a question keeps its
   «?». No second line or grey subtitle: a two-part display title reads as
   AI-written, so the effort, consequence or reassurance goes in the body.
3. **One primary action.** `cta` is the destination; the ghost «Kontakt oss» is
   added automatically. No other buttons, no paste-this-link fallback, no
   «didn't expect this email» note, no contact sentence, no info boxes, eyebrows
   or badges.
4. **Norwegian, warm, short**, like sanna.no. Company names and amounts through
   `nb()`. Emphasis is `<Strong>` (weight 500). Orange is never text or a button.
5. **Resend variables** as `{{{var}}}` (lowercase keys) live ONLY in
   `PreviewProps` and `scripts/registry.ts` — never in JSX.
6. **Images are hosted** at `https://www.sanna.no/email/horizon/`. The publish
   script refuses any `<img>` whose src is not `https://`. Never rename, move or
   redraw the art.
7. **Always light.** Emails have no dark design: the layout declares
   `color-scheme: light only`, because dark versions came out badly. Never add
   dark styles or change that tag. Outlook darkens emails anyway and can't be
   stopped (`references/house-style.md` → Always light).
8. **Publishing is opt-in.** The publish script is a dry run unless told
   otherwise. Create or update Resend templates only when the person asks, with
   their own `RESEND_API_KEY` or their Resend MCP sign-in, and after they confirm.
   Never ask for a key in the chat. Never send email.
9. **Never PATCH HTML into a template made in Resend's visual editor (TipTap)** —
   it breaks the dashboard view for good. Create a new code template instead.
10. **No glyph strip and no footer, in any email.** News and greetings too:
    every email ends on the sign-off and the faded SANNA. Decorative art and a
    newsletter footer push an email into Gmail's Promotions tab, where a task
    gets missed, and the old footer's «fordi du er kunde hos Sanna» was wrong
    for anyone who isn't a customer yet. There is no `kind` prop.
11. **No hero image, ever.** The autumn illustration (two workstations among
    autumn trees, the Sanna logo between them;
    `resend-attachments.s3.amazonaws.com/5Stm86FnQ5YtboK`) belongs to the old
    cream-card emails. Never copy it, or any picture above the card, into a
    Horizon email, even when the old template you are moving has one. The
    publish script refuses images on `resend-attachments.s3.amazonaws.com`.

Full style (anatomy, tokens, type, buttons, art, copy, always light):
`references/house-style.md`.

## Workflow: a new email

Details and expected output for every step: `references/workflow.md`. Run every
command from the working folder.

0. **Missing facts → ask first.** If the brief leaves out a fact the email needs
   (a date or deadline, the year when it crosses a year-end, which app page the
   button opens, who receives it), ask for all of them in one message before
   writing. Never guess a date or a link.
1. **Set up a working folder** (once). Ask whether the person already has a Sanna
   email project; if so, work in theirs. If not, copy `project/` to a new folder
   and install (Node 22+, npm; exact versions from the lockfile). «This skill's
   folder» is the folder that holds this SKILL.md (in the Claude app usually
   under `/mnt/skills/…`; it may be read-only, which is why you copy):
   ```bash
   cp -R <this skill's folder>/project sanna-emails   # a NEW folder outside the skill
   cd sanna-emails && npm install
   ```
2. **Write the email.** `cp emails/starter-email.tsx emails/<name>.tsx`, rename
   the component, write the copy (`references/house-style.md` → Copy: subject,
   preview, title budget; props, helpers and the known app links in
   `references/components.md`). Keep `title` to about 35 characters, so it
   stays on one line at 600 px.
3. **Render:**
   ```bash
   npx tsx scripts/render.tsx emails/<name>.tsx
   # → out/<name>.html
   ```
4. **Preview at 600 px and 375 px:**
   ```bash
   node scripts/shoot.mjs out/<name>.html
   # → out/<name>-600.png, -375.png
   ```
   It uses `/opt/pw-browsers` in the Claude app, Chrome/Edge/Brave/Chromium on a
   computer, or `$CHROME`. It prints the title's line count and warns when it
   runs over one line at 600 px: then shorten `title`. Look at
   every PNG: no one-word last title line, no split company name, no long
   hyphenated compound broken at its hyphen on 375 («MVA-/meldingen»; reword),
   buttons stacked on 375, a visible logo and wordmark, and no glyph
   strip or footer. Unloaded images are a sandbox warning, not an
   error. No browser (exit 2): skip this and deliver the HTML for the person to
   open.
5. **Deliver** `emails/<name>.tsx`, `out/<name>.html`, the PNGs, and the subject, preview line and variables. In the Claude app put them
   in `/mnt/user-data/outputs`.
6. **Publish** (only if asked, see rule 8). The dry run works for any
   `emails/<name>.tsx`; creating or updating a template needs an entry in
   `scripts/registry.ts` first (subject, sender, variables; `references/workflow.md`
   → Register), so add it before the dry run:
   ```bash
   npx tsx scripts/publish.tsx <name>     # dry run: out/resend/<name>.* (html, txt, .mcp.html, .mcp.txt), nothing sent
   ```
   Then either the Resend MCP (`create-template` with the `.mcp.html`/`.mcp.txt`
   files) or the person's own key: `--create` (new, draft), `--update` (PATCH the
   registry id, draft), add `--publish` to make it live. Without access, hand the
   files from step 5 and the registry entry to the email owner (the person who
   manages Sanna's Resend account).

## Workflow: change or migrate an existing email

- **A Horizon email in the project** (see `references/workflow.md` → The emails
  in the project): edit its copy, then steps 3–6.
- **A live Resend template:** read it first (Resend MCP `get-template` or
  `GET /templates/{id}`). Map its copy onto Horizon: subject stays, the first
  sentence becomes the title (no full stop), the rest becomes `<P>` paragraphs, the button
  becomes `cta`. Keep every `{{{variable}}}` and URL. Visual-editor templates are
  replaced, never PATCHed.
- **An old cream-card email** (white page, cream card, autumn hero, orange links):
  `references/migrating.md`.

## Files

References (read when needed):
- `references/house-style.md` — Horizon spec: anatomy, tokens, type, rhythm, buttons, art, copy, always light.
- `references/components.md` — `HorizonEmail` props, helpers (`P`, `Strong`, `A`, `nb`), a complete example, changing the layout.
- `references/workflow.md` — set-up, render, preview, deliver, registry, publish, gotchas, the emails in the project.
- `references/migrating.md` — only for old cream-card emails: recognising one and moving it to Horizon.

The project (copy it, don't edit it here):
- `project/components/horizon.tsx` — the shared layout.
- `project/emails/starter-email.tsx` — the starter; `reelle-rettighetshavere.tsx`,
  `horizon-bank-reminder.tsx`, `one-year-anniversary.tsx` — finished examples.
- `project/scripts/render.tsx`, `project/scripts/shoot.mjs`,
  `project/scripts/publish.tsx`, `project/scripts/registry.ts` — run, don't read.
- `project/package.json`, `project/package-lock.json`, `project/tsconfig.json` —
  `tsconfig.json` is required; rendering fails without it.

## When something goes wrong

- «React is not defined» → the command ran outside the working folder.
- `npm install` fails → check `node --version` (22+) and that the npm registry is
  reachable; nothing else needs network.
- «image(s) are not on https://» → `HORIZON_ASSETS` is set; unset it.
- The title wraps at 600 px → shorten `title` to about 35 characters; never
  change the layout's type sizes for one email.
- «… is not in scripts/registry.ts» → only `--create`/`--update` need a registry
  entry; add one (`references/workflow.md` → Register).
- Geist missing in screenshots → no network to Google Fonts; the system font is
  the expected fallback.
