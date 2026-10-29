/**
 * Sanna email starter — Horizon (house style since October 2026).
 * Copy to emails/<name>.tsx, rename the component, write the copy.
 * The layout (logo, card, buttons, sign-off, glyph strip, footer, wordmark) comes
 * from components/horizon.tsx — only copy belongs here. Rules: the sanna-email skill,
 * references/house-style.md.
 */
import { HorizonEmail, P, Strong, nb } from '../components/horizon';

interface StarterEmailProps {
  firstName: string;
  companyName: string;
  organizationNumber: string;
}

export default function StarterEmail({ firstName, companyName, organizationNumber }: StarterEmailProps) {
  return (
    <HorizonEmail
      preview="Én setning som legger noe til emnefeltet."
      title="Hva som har skjedd."
      titleGrey="Hva det betyr for deg."
      firstName={firstName}
      cta={{ label: 'Verb og objekt', href: `https://app.sanna.co/NO_${organizationNumber}` }}
    >
      <P>
        Første avsnitt om <Strong>{nb(companyName)}</Strong>. Hold det kort.
      </P>
      <P>Andre avsnitt, hvis det trengs.</P>
    </HorizonEmail>
  );
}

// Mustache-plassholdere lever KUN her (og i publish-registry) — aldri i JSX over.
StarterEmail.PreviewProps = {
  firstName: '{{{first_name}}}',
  companyName: '{{{company_name}}}',
  organizationNumber: '{{{organization_number}}}',
} satisfies StarterEmailProps;
