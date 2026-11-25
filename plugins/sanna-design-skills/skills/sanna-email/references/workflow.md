# Sanna email — build, preview and publish

Works the same in the Claude app sandbox, Claude Code, macOS, Linux and Windows.
Needs Node 22+ and npm. Run every command **from the working folder** (the
TypeScript settings in `tsconfig.json` are found from there; elsewhere rendering
fails with «React is not defined»).

## Contents

1. Set up a working folder
2. Write the email
3. Render
4. Preview (light, dark, 600 and 375 px)
5. Deliver
6. Register in the registry
7. Publish to Resend (only with permission)
8. Gotchas
9. The emails in the project

## 1. Set up a working folder

First ask whether the person already has a Sanna email project. If they do, work
in theirs and keep their `components/horizon.tsx` (if it differs from the
skill's, say so; don't overwrite it). If not, copy `project/` from this skill's
folder (the folder that holds SKILL.md; in the Claude app usually under
`/mnt/skills/…`, possibly read-only) to a new folder:

```bash
cp -R <skill folder>/project sanna-emails      # a NEW folder; any name
cd sanna-emails
npm install                                     # exact versions, from package-lock.json; ~10 s
```

| Path | What |
|---|---|
| `components/horizon.tsx` | The Horizon layout + helpers (`HorizonEmail`, `P`, `Strong`, `A`, `nb`) |
| `emails/<name>.tsx` | One file per email — copy only. `starter-email.tsx` is the template |
| `scripts/render.tsx` | Renders one email to HTML with example data (`--dark` adds the forced-dark copy) |
| `scripts/shoot.mjs` | Screenshots a rendered email, light and dark, at 600 and 375 px |
| `scripts/registry.ts` | The Resend templates: id, subject, sender, variables |
| `scripts/publish.tsx` | Dry run by default; creates or updates Resend templates only with flags |

## 2. Write the email

Missing facts → ask first. If the brief doesn't give a fact the email needs (a
date or deadline, the year when it crosses a year-end, which app page the button
opens), ask for all of them in one message before writing. Known app links:
`references/components.md` → Known links.

```bash
cp emails/starter-email.tsx emails/<name>.tsx
```

Rename the component and its props interface, then write the copy
(`references/house-style.md` → Copy). `{{{var}}}` placeholders go only in
`PreviewProps` (and the registry). Use lowercase variable keys (`first_name`).

## 3. Render

```bash
npx tsx scripts/render.tsx emails/<name>.tsx --dark
# ✓ wrote out/<name>.html
# ✓ wrote out/<name>-dark.html (dark design forced on, 2 media rules)
```

Example data: Kari, «Fjordlys Rådgivning AS», 912345678. Any other prop shows its
`PreviewProps` value, such as `{{{invoice_due_date}}}`. The forced-dark copy turns
the `prefers-color-scheme: dark` rules into `@media all`, so any browser shows the
dark design (what Apple Mail shows on a dark device) without switching the
computer to dark mode. Images load from `https://www.sanna.no/email/horizon/`.

## 4. Preview

```bash
node scripts/shoot.mjs out/<name>.html
# ✓ out/<name>-600.png  ✓ out/<name>-375.png  ✓ out/<name>-dark-600.png  ✓ out/<name>-dark-375.png
```

`--light` or `--dark` shoots one mode; `--widths 600,375,320` picks widths. The
script finds a Chromium in this order: `$CHROME`, `/opt/pw-browsers` (the Claude
app sandbox), Playwright's cache, then Google Chrome, Edge, Brave or Chromium. It
closes the browser when done. No browser (exit code 2): skip the screenshots,
deliver the HTML and ask the person to open `out/<name>.html` and
`out/<name>-dark.html` in a browser, wide and narrow.

Images that can't load (the Claude app sandbox may not reach www.sanna.no) are a
warning, not an error: the reader's mail app loads them. Without network Geist
falls back to the system font; that is expected too.

The script prints the title's line count for each shot and warns when it runs
over one line at 600 px: shorten `title` to about 35 characters
(`references/house-style.md` → Copy).

Look at every PNG. Check:
- the title is one line at 600 px, with no full stop; on 375 px no title line
  ends on one word;
- no company name or amount split over lines, and no hyphenated compound broken
  at its hyphen on 375 px («MVA-/meldingen»: reword);
- one primary button, plus «Kontakt oss»; on 375 px they stack full width;
- no glyph strip and no footer, unless the email is `kind="marketing"` (then
  exactly one strip in dark too); a visible logo and wordmark in dark;
- copy follows `references/house-style.md` → Copy.

## 5. Deliver

Give the person:
- `emails/<name>.tsx` (the source; this is what gets published),
- `out/<name>.html` and `out/<name>-dark.html`,
- the screenshots,
- the subject, preview line and the variables it uses.

In the Claude app, copy them to the outputs folder (`/mnt/user-data/outputs`) so
they can be downloaded. In Claude Code, give the paths.

Someone without publishing rights hands these to the email owner (the person who
manages Sanna's Resend account), with the registry entry from step 6.

## 6. Register in the registry

Add an entry to `scripts/registry.ts` (import the component at the top):

```ts
'<name>': {
  // no id yet: --create prints one to paste here
  email: MyEmail,
  meta: {
    ...sender,
    name: 'My Email (Horizon)',
    alias: 'my-email-horizon',
    subject: '…',
    variables: [
      { key: 'first_name', type: 'string', fallbackValue: 'hei' },
      { key: 'company_name', type: 'string', fallbackValue: 'selskapet ditt' },
      { key: 'organization_number', type: 'string' },
    ],
  },
},
```

The email is rendered with its own `PreviewProps`, which is how `{{{var}}}`
reaches Resend. `variables` declares them with fallbacks; the dry run warns about
a placeholder that isn't declared. Mind the greeting: fallback `hei` gives
«Hei hei,», so the sender should always pass a name.

## 7. Publish to Resend (only with permission)

Publishing changes Sanna's live account. Do it only when the person asks, has
their own access, and confirms. Never ask for an API key in the chat.

**Dry run (the default, never contacts Resend).** It works for any
`emails/<name>.tsx`, registered or not; an unregistered email gets a warning and a
list of the placeholders it uses. `--create` and `--update` need the registry
entry (step 6).

```bash
npx tsx scripts/publish.tsx <name>
# ✓ Dry run, nothing sent. Wrote out/resend/<name>.html, .txt and ASCII copies .mcp.html/.mcp.txt
```

Every mode refuses HTML whose images are not on `https://` (for example after
rendering with `HORIZON_ASSETS=horizon`).

**A. Resend MCP** (the person's own Resend sign-in). Pass `out/resend/<name>.mcp.html` as
`html` (non-ASCII written as `&#NNN;`, preview padding shortened, so it survives a
tool call) and `out/resend/<name>.mcp.txt` as `text` to `create-template` (new) or
`update-template` (an existing *code* template), with the subject, sender,
reply-to and variables from the registry. Then `get-template` to verify, and
`publish-template` only when the person wants it live. Put a new id in the registry.

**B. The person's own API key**, exported in their shell (never pasted into a chat):

```bash
npx tsx scripts/publish.tsx <name> --create             # a new template, as a draft; prints the id → registry
npx tsx scripts/publish.tsx <name> --update             # PATCH html + text of the registry id, as a draft
npx tsx scripts/publish.tsx <name> --update --publish   # … and make it live
```

`--create` refuses an entry that already has an id. If auth fails, the person
needs a current key; they export it themselves or use the MCP sign-in.

No access: stop after the dry run and hand the files to the email owner (step 5).

## 8. Gotchas

1. **Never PATCH HTML into a template made in Resend's visual editor (TipTap).**
   It permanently degrades the dashboard view (this happened with `invoicing-1`).
   Tell-tale: `data-id="__react-email-column"` cells in its HTML. Create a new code
   template instead (`references/migrating.md`).
2. **Plain-text lowercase fix.** The plain-text render uppercases headings, which
   turns `{{{first_name}}}` into `{{{FIRST_NAME}}}`, a Resend *reserved* variable.
   `publish.tsx` lowercases `{{{[A-Z_]+}}}` back. Keep it.
3. **`{{{var}}}` triple braces** are Resend's syntax. Placeholders live only in
   `PreviewProps` and the registry.
4. **Templates hold no attachments.** The sender attaches files per send.
5. **Art URLs are permanent.** Sent emails point at
   `https://www.sanna.no/email/horizon/<file>`; never rename or move them.
6. `npx react-email dev` (a live preview server) is optional and downloads extra
   packages; `render.tsx` + `shoot.mjs` are enough.

## 9. The emails in the project

| Email | Status |
|---|---|
| `starter-email` | The template to copy; not registered |
| `reelle-rettighetshavere` | Code template `080678c9…` (a draft in Resend). Replaces the visual-editor template `bee47d64`, which must not be PATCHed |
| `horizon-bank-reminder` | Draft, not in Resend yet; subject not agreed |
| `one-year-anniversary` | Draft, not in Resend yet; subject not agreed |

Older Sanna templates (cream card: pricing-update, invoicing, welcome and its
variants, referral, bank-reconsent) are not in this project; see
`references/migrating.md`. Resend ids change over time: the registry and Resend
itself are the source of truth.
