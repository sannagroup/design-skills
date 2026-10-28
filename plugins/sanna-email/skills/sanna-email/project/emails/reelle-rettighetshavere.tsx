import { HorizonEmail, P } from '../components/horizon';

// Migrert fra TipTap-malen «Reelle rettighetshavere (Copy)» (bee47d64). Teksten er beholdt (ett langt avsnitt delt i to, «klager til Brønnøysundregisteret» rettet);
// åpningen er gjort om til tittelparet. Klageteksten legges ved når e-posten sendes.
interface ReelleRettighetshavereProps {
  firstName: string;
}

export default function ReelleRettighetshavere({ firstName }: ReelleRettighetshavereProps) {
  return (
    <HorizonEmail
      preview="Mange har fått tvangsmulkt etter det nye kravet – her er hva du kan gjøre."
      title="Har du fått tvangsmulkt?"
      titleGrey="Det kan være mulig å klage."
      firstName={firstName}
    >
      <P>
        Å registrere reelle rettighetshavere er et nytt krav fra Brønnøysundregistrene, og mange selskaper har
        registrert etter fristen. Flere har derfor fått tvangsmulkt, i noen tilfeller på betydelige beløp.
      </P>
      <P>
        Hvis du har fått et slikt krav og mener beløpet er urimelig, kan det være verdt å klage. Det kan blant annet
        være relevant å vise til at dette er første året med det nye kravet, og at tvangsmulkten kan bli
        uforholdsmessig høy for mindre selskaper og holdingselskaper.
      </P>
      <P>
        Du kan også klage til Skatteetaten for å få utsatt betalingsfristen mens du venter på behandling av klagen
        til Brønnøysundregistrene.
      </P>
      <P>
        Vi har laget et forslag til klagetekst som du kan bruke og tilpasse dersom dette gjelder deg. Denne teksten
        er vedlagt.
      </P>
      <P>
        Hvis du ikke mottok varsler om saken i Altinn eller på e-post før mulkten begynte å løpe, kan det også være
        relevant å nevne i klagen.
      </P>
      <P>Vi følger utviklingen og sier ifra hvis vi har ytterligere nyttig informasjon.</P>
    </HorizonEmail>
  );
}

// Mustache-plassholdere lever KUN her (og i publish-registry) — aldri i JSX over.
ReelleRettighetshavere.PreviewProps = {
  firstName: '{{{first_name}}}',
} satisfies ReelleRettighetshavereProps;
