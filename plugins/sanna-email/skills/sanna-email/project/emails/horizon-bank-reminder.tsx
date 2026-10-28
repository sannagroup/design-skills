import { HorizonEmail, P, Strong, nb } from '../components/horizon';

interface HorizonBankReminderProps {
  firstName: string;
  companyName: string;
  organizationNumber: string;
}

export default function HorizonBankReminder({ firstName, companyName, organizationNumber }: HorizonBankReminderProps) {
  return (
    <HorizonEmail
      preview={`Det tar rundt fem minutter, så kan vi fullføre regnskapet for ${companyName}.`}
      title="Knytt banken din til Sanna."
      titleGrey="Det tar rundt fem minutter."
      firstName={firstName}
      cta={{
        label: 'Koble til banken',
        href: `https://app.sanna.co/onboarding/NO_${organizationNumber}/integrations/bank?origin=dashboard`,
      }}
    >
      <P>
        For å fullføre regnskapet for <Strong>{nb(companyName)}</Strong> trenger vi at du knytter Sanna til
        bankkontoen din.
      </P>
      <P>Logg inn, så tar vi deg gjennom stegene.</P>
    </HorizonEmail>
  );
}

// Mustache-plassholdere lever KUN her (og i publish-registry) — aldri i JSX over.
HorizonBankReminder.PreviewProps = {
  firstName: '{{{first_name}}}',
  companyName: '{{{company_name}}}',
  organizationNumber: '{{{organization_number}}}',
} satisfies HorizonBankReminderProps;
