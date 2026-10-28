import { HorizonEmail, P, Strong, nb } from '../components/horizon';

interface OneYearAnniversaryProps {
  firstName: string;
  companyName: string;
  organizationNumber: string;
}

export default function OneYearAnniversary({ firstName, companyName, organizationNumber }: OneYearAnniversaryProps) {
  return (
    <HorizonEmail
      preview="I dag er det ett år siden dere ble med i Sanna. Takk for tilliten."
      title="Gratulerer med ett år i Sanna."
      titleGrey="Takk for at vi får føre regnskapet deres."
      firstName={firstName}
      cta={{ label: 'Se regnskapet', href: `https://app.sanna.co/NO_${organizationNumber}` }}
    >
      <P>
        I dag er det ett år siden <Strong>{nb(companyName)}</Strong> ble med i Sanna. Siden da har vi holdt
        orden på bilag, bank og frister, så du kan bruke tiden på det du faktisk driver med.
      </P>
      <P>Vi gleder oss til år nummer to sammen med dere.</P>
    </HorizonEmail>
  );
}

// Mustache-plassholdere lever KUN her (og i publish-registry) — aldri i JSX over.
OneYearAnniversary.PreviewProps = {
  firstName: '{{{first_name}}}',
  companyName: '{{{company_name}}}',
  organizationNumber: '{{{organization_number}}}',
} satisfies OneYearAnniversaryProps;
