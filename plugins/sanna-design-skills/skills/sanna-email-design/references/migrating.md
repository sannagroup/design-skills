# Moving an old Sanna template to Horizon

Before October 2026 Sanna's emails used a cream card with an autumn hero. When you
touch one, move it to Horizon. Keep the author's words; change the look.

## Recognise an old template

Any of these means it predates Horizon:

- A white page with one cream `#FBF8F0` card, 600px, radius 8, and a full-width
  **autumn illustration** at the top (two workstations among autumn trees, the
  Sanna logo in the middle; src `https://resend-attachments.s3.amazonaws.com/5Stm86FnQ5YtboK`).
- System font stack, 15px ink `#1B0C01` body, a 20px semibold «Hei …,» heading.
- **Orange** `#FF692E` bold underlined links or prices.
- A contact line in the body: «Hvis du har noen spørsmål kan du alltid kontakte
  oss på hei@sanna.co eller ved å svare på denne e-posten.»
- In React source: `Tailwind` with `cream` / `ink` / `accent` colours and no
  import from `components/horizon`.
- A minimalist variant (no card, 540px column, small centred logo, «Sanna AS ·
  Oslo, Norge» footer) is old too.

Horizon has a paper page, a `#F3EEE4` card with one plain title,
espresso buttons and a faded SANNA wordmark, with no glyph strip and no footer.

## Find out how it was made

Read the live template first (Resend MCP `get-template`, or the API
`GET /templates/{id}`): subject, from, reply-to, variables, HTML, text.

- HTML with `data-id="__react-email-column"` cells → made in Resend's **visual
  editor** (TipTap). **Never PATCH it**: that breaks its editor view for good.
- Otherwise it is a code template (pricing-update, invoicing, welcome and
  variants, referral and bank-reconsent were made in code). Their old source is
  with the email owner, not in this skill; the live HTML is enough to migrate.

## Map the copy

1. Opening sentence → `title` (what happened / what to do), one short sentence
   without a full stop. Effort, consequence or reassurance stays in the body.
2. Remaining sentences → `<P>` paragraphs. Split long paragraphs; fix only clear
   typos; say what you changed.
3. The button → `cta`, with a sharper label (verb + object). No button in the
   original (an FYI email): omit `cta`, and «Kontakt oss» becomes the one button.
4. **Drop the autumn hero** and any other picture above the card. Horizon has no
   hero; never carry the old image over.
5. Drop the «Hvis du har noen spørsmål…» line; the ghost «Kontakt oss» covers it.
   Drop info boxes, badges, extra buttons and paste-this-link fallbacks.
6. Keep every `{{{variable}}}` and every URL. Company names and amounts go
   through `nb()`; emphasis is `<Strong>`, never orange.
7. Subject stays as it was unless the person asks.

Then follow `references/workflow.md`: write it from the starter, render, preview,
register.

## Update in place or replace

- **Code template** → register it with its existing `id` and `--update` (or the
  MCP `update-template`).
- **Visual-editor template** → `--create` a new code template with the same
  subject and variables. Then the sender (the app or automation that uses the old
  id or alias) must switch to the new one, and the old one is archived. Tell the
  person which sender needs the switch.
- Send a test to the person and check Gmail, Apple Mail and Outlook, also on a phone in
  dark mode: Gmail and Apple Mail should stay light.

## Prices

The old pricing-update email had a tier table with orange prices. Horizon has no
table component yet, and orange is never used for text. Write prices in the body
(`<Strong>{nb('3 990 kr')}</Strong>`, eks. MVA) and ask the email owner before
adding a table to the layout. Packages as of June 2026 (check they are current):
Litt aktiv ≤ 10 banktransaksjoner/år 3 990 kr · Ganske aktiv ≤ 30, 6 490 kr ·
Veldig aktiv ≤ 75, 9 990 kr · above 75, we reach out with a price.
