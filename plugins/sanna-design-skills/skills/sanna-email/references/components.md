# Sanna email — Horizon components

Everything is exported from `components/horizon.tsx` in the working folder (the
skill ships it as `project/components/horizon.tsx`).

```tsx
import { HorizonEmail, P, Strong, A, nb } from '../components/horizon';
```

## `<HorizonEmail>`

| Prop | Type | Notes |
|---|---|---|
| `preview` | string | Inbox preview line |
| `title` | string | The one title line: a plain sentence, no full stop |
| `firstName` | string | Greeting «Hei {firstName},» |
| `cta` | `{ label, href }` | Primary button. Omit for FYI emails — «Kontakt oss» then becomes the one button |
| `secondary` | `{ label, href } \| false` | Defaults to «Kontakt oss» → `mailto:hei@sanna.co`; `false` hides it |
| `kind` | `'transactional' \| 'marketing'` | Defaults to `transactional`: no glyph strip, no footer. `marketing` adds both, for news, campaigns and greetings only (`references/house-style.md` → Transactional and marketing) |
| `children` | `<P>` paragraphs | The body |

The layout adds the logo, card, buttons, sign-off and wordmark, and for
`kind="marketing"` the glyph strip and footer. Don't add those in an email.

## Helpers

- `<P>` — a body paragraph (16/26, body colour, 16px below). Use `style` only for
  rare spacing tweaks.
- `<Strong>` — emphasis: weight 500, ink.
- `<A href>` — an inline link inside a paragraph (ink, underlined). Prefer the
  `cta` button; use `<A>` only for a secondary reference such as Altinn.
- `nb(text)` — swaps spaces for non-breaking spaces. Use it on company names and
  amounts («3 990 kr»).

## Known links

Only these are in use in Sanna's emails. Build app links with the organisation
number prop (`organizationNumber`, Resend variable `{{{organization_number}}}`).
**Ask the email owner for any other deep link**; never guess a path.

| Destination | URL | Used in |
|---|---|---|
| The company in the app (default `cta`) | `` `https://app.sanna.co/NO_${organizationNumber}` `` | one-year-anniversary |
| Connect the bank (onboarding) | `` `https://app.sanna.co/onboarding/NO_${organizationNumber}/integrations/bank?origin=dashboard` `` | horizon-bank-reminder |
| The app, logged-in start (no company) | `https://app.sanna.co` | welcome (pre-Horizon) |
| Become a customer (sign-up) | `https://sanna.co/bli-kunde` | referral (pre-Horizon) |
| Tax return report | `` `https://app.sanna.co/NO_${organizationNumber}/reports/annual/tax-return` `` | only the example below; confirm with the email owner before sending |
| Contact | `mailto:hei@sanna.co` | added by the layout («Kontakt oss») |

The footer links (privacy policy, terms) come from the layout, in marketing
email only.

## Example (complete email file)

```tsx
import { HorizonEmail, P, Strong, nb } from '../components/horizon';

interface Props { firstName: string; companyName: string; organizationNumber: string }

export default function TaxReturnFiled({ firstName, companyName, organizationNumber }: Props) {
  return (
    <HorizonEmail
      preview="Skattemeldingen for 2025 er ferdigstilt og levert. Du finner den i Sanna."
      title="Skattemeldingen er levert"
      firstName={firstName}
      cta={{ label: 'Se skattemeldingen', href: `https://app.sanna.co/NO_${organizationNumber}/reports/annual/tax-return` }}
    >
      <P>Vi har ferdigstilt og levert skattemeldingen for 2025 for <Strong>{nb(companyName)}</Strong>.</P>
      <P>Du trenger ikke gjøre noe. En kopi ligger i Sanna, sammen med resten av regnskapet.</P>
    </HorizonEmail>
  );
}

TaxReturnFiled.PreviewProps = {
  firstName: '{{{first_name}}}',
  companyName: '{{{company_name}}}',
  organizationNumber: '{{{organization_number}}}',
} satisfies Props;
```

Always set `PreviewProps`: `scripts/render.tsx` reads its keys to fill in example
data, and `scripts/publish.tsx` renders the email with it, so the `{{{var}}}`
placeholders reach Resend.

## Changing the layout itself

The layout is shared by every Sanna email, so a change to it is a change for the
email owner, not for one email. Propose it with a rendered before/after; don't ship
an email that needs its own copy of `horizon.tsx`.

When the owner agrees to a layout change: edit `components/horizon.tsx` only.
Every coloured element needs an `hz-*` class with a value in `darkCss`, and every
image a `-dark` twin (`references/house-style.md` → Dark mode). Render two or three
emails with `--dark`, shoot them at 600 and 375 px (`references/workflow.md` →
Preview), and republish every Horizon template in the registry so they stay
identical.
