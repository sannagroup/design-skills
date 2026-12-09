# Sanna email — Horizon house style

Adopted October 2026. Built from sanna.no's «Flate» landing page: paper surfaces,
Geist and the landing-page buttons. The implementation is
`project/components/horizon.tsx`; this file explains *why* it looks the way it
does, so changes stay coherent. History: a serif/editorial redesign was rejected
in June 2026; the cream card with the autumn hero preceded Horizon
(`references/migrating.md`).

## Contents

- Anatomy · Tokens · Type and rhythm · Buttons · Art · Copy · Always light

## Anatomy (top to bottom)

1. **Logo** — bolt + SANNA PNG, 103×20, on the paper, aligned with the card's text
   column (48px in; 24px on phones).
2. **Card** — `#F3EEE4`, radius 24, padding 48 on every side (phones 32 / 24 / 32).
3. **Title** — one ink line, Geist 500, 30/36, tracking −1.1px (phones 26/32,
   −0.9px), 28px above the greeting. A headline, a step below the old display
   pair, so the letter starts quickly. The last two words are tied, so no line ends on one word.
4. **Greeting** «Hei {first name},» then body paragraphs.
5. **Buttons** — primary + ghost «Kontakt oss», 32px above. Phones: stacked, full width.
   FYI emails without a destination show «Kontakt oss» alone, as the primary button.
6. **Sign-off** — «Med vennlig hilsen, / **Sanna**», 40px above.
7. **SANNA wordmark** — faded downward and trimmed; the last element, flush with
   the bottom edge, 40px below the card. The paper colour sits on a wrapper, not on `<body>`, so taller
   mail panes never show empty paper below it.

## No strip, no footer

Every Sanna email goes through Resend, but Gmail still sorts it by how it looks.
Decorative images and a newsletter footer (why you get this, privacy and terms
links, a street address) read as bulk mail: a request to review the shareholder
register landed in Promotions in November 2026. The footer's «Du får denne
e-posten fordi du er kunde hos Sanna» was also wrong for anyone who isn't a
customer yet. So since 2.3 no email has the glyph strip or the footer, news and
greetings included: every one ends on the sign-off and the faded SANNA.

## Tokens

| Token | Hex | Use |
|---|---|---|
| paper | `#FBF8F0` | Page around the card |
| card | `#F3EEE4` | The card |
| ink | `#2F1602` | Title, `<Strong>`, «Sanna» in the sign-off, ghost button |
| body | `#3E2D21` | Body copy (darkened Oct 2026 for readability) |

Orange is never used in email: not for text, prices or buttons.

## Type and rhythm

Geist 400/500 (Google Fonts link; Gmail and sandboxes without network fall back
to the system stack, which is fine). Body 16/26, tracking −0.16px, measure ≤ 460px.
Spacing is on a 4px grid: 16 between paragraphs, 28 title→greeting, 32
body→buttons, 40 buttons→sign-off, 40 card→wordmark. Emphasis: `<Strong>` (weight
500, ink). Never 600+, no italics, no all-caps.

## Buttons (from sanna.no `.btn-primary` / `.btn-ghost`)

- **Primary** — 40px tall: a 36px face `linear-gradient(#573c25, #3a210c)` with an
  inset top highlight, sitting on a 4px `#1b0c01` edge, radius 8, white Geist 500
  15px, padding 8 / 16. A step below the old 44px, so the buttons don't outweigh
  the 30px title. Without gradient support it degrades to a flat espresso button
  that keeps its edge.
- **Ghost** — the same 40px box, no face, no edge, ink text centred in the whole
  box, so the hover tint `rgba(47,22,2,.05)` sits evenly around it.
- **Phones** — the buttons stack full width and go back to 44px with a 16px label,
  the comfortable tap height.

## Art

Hosted at `https://www.sanna.no/email/horizon/`: `logo.png` and
`wordmark-600.png`, both @2x, each with a `-dark` twin in milk (`logo-dark.png`,
`wordmark-600-dark.png`) that only Outlook's dark mode shows. The wordmark is
drawn from code (ink 10% → 1.5%, 62% of its height kept). The glyph strips (`strip-*.png`) are still hosted, because
emails sent before 2.3 use them, but no email uses them any more.

The art is maintained by the design team, and the file names must never change,
or sent emails lose their images. Don't redraw, re-host or replace it; ask the
email owner if an email seems to need different art.

There is no hero. The card is the first thing below the logo. The old autumn
illustration (`resend-attachments.s3.amazonaws.com/5Stm86FnQ5YtboK`) slipped into
two Horizon templates in December 2026 by being copied over from old ones; it
must never appear in a Horizon email, and the publish script refuses any image
hosted on `resend-attachments.s3.amazonaws.com`.

## Copy

Norwegian, warm, short, written like sanna.no.

- **Subject** — a plain statement, **no full stop**, about 20–35 characters
  («Faktura for regnskapsåret 2025», «Banken din trenger fornyet samtykke»). A
  question ends with «?» and may run longer («Har du fått tvangsmulkt for reelle
  rettighetshavere?»).
- **Preview** — one or two full sentences **with a full stop** that add something
  the subject doesn't say, about 55–85 characters («Faktura for regnskapsåret 2025,
  med to ukers betalingsfrist.», «Forny banksamtykket så vi kan fortsette å hente
  transaksjonene dine.»).
- **title** — one plain sentence, **no full stop**, saying what happened or what
  to do: «Knytt banken din til Sanna», «Skattemeldingen er levert», «Du har fått
  tilgang til Sanna». A question keeps its «?». Never a second line or a grey
  subtitle (it reads as AI-written): the effort, consequence or reassurance is
  the body's first or last sentence («Det tar rundt fem minutter.», «Du trenger
  ikke passord.»).
- **Title budget**: at 600 px the title line holds about 40 characters; at 375 px
  about 25. Keep `title` to **about 35 characters**, so it takes one line at
  600 px; on phones it may wrap to two, which is fine. If the 600 px screenshot
  shows two lines, shorten (`scripts/shoot.mjs` warns). Put details such as dates in the body, not
  the title: «Fristen er 10. februar.» rather than «Last opp bilag for
  november og desember innen 3. februar.»
- **Hyphenated compounds** — `nb()` doesn't stop a break after a hyphen, so
  «MVA-meldingen» can split as «MVA-/meldingen» on phones. Avoid long hyphenated
  compounds in titles, or check the 375 px screenshot and reword.
- **Body** — 1–3 short paragraphs. Company name as `<Strong>{nb(companyName)}</Strong>`.
  A tip starts with `<Strong>Tips:</Strong>`.
- **cta.label** — verb + object of the destination: «Koble til banken»,
  «Se skattemeldingen», «Se fakturaen». Not «Klikk her», and not «Logg inn» when a
  more specific label is true.
- No contact sentence in the body — «Kontakt oss» covers it.
- Amounts go through `nb()` too, so «3 990 kr» never wraps.

## Always light

Since 2.4 (2 Dec 2026) there is no dark design. The one used from 28 October
worked poorly, and the Gmail apps inverted the colours on top of it. The layout
declares `<meta name="color-scheme" content="light only">`.

| Client, on a device in dark mode | What the reader sees |
|---|---|
| Apple Mail | Light |
| Gmail apps (iOS, Android), Google accounts | Light, in app versions from about September 2026. Older versions, and other accounts added to the Gmail app, may still invert the colours |
| Gmail on the web | Light; it leaves emails alone |
| Outlook.com, Outlook apps | Their own darkening, which can't be turned off. `[data-ogsc]` swaps in the `-dark` art so the logo and wordmark stay visible |
| Others (Yahoo, Samsung) | Some darken by themselves and ignore the tag |

Rules:
- Keep the value exactly `light only`. The Gmail apps honour no other value
  (`light` alone and `light dark` don't work).
- No `prefers-color-scheme` styles, and no background or blend-mode tricks: they
  hold the background while the client still lightens the text, which makes it
  unreadable.
- A new image that is dark on a clear background needs a `-dark` twin, for
  Outlook: `.hz-light` shows by default, `.hz-dark` is hidden inline
  (`display:none; max-height:0; mso-hide:all`).
