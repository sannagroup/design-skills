# Layout catalogue

All 74 layouts in `templates/`, in eight families. Pick by what the content *is*, and don't use the same layout twice in a row. The layouts that set the quality bar are the teardown layers, the logo wall, the editorial «Takk.» and the hairline closing.

- **Layout** is the name `scripts/assemble.py` takes (the file is `templates/<layout>.html`).
- **Surface** is the slide's surface, Night or Paper.
- **Eksempel**: *yes* means the layout carries `data-example`, so its footer reads «Eksempel»: some of its figures or claims are examples. «Eksempel» never ships in a customer deck (any deck shown to people outside Sanna: customers, prospects, seminar and event audiences, partners, investors).
- **KB** is the file size. The big ones are drawings: change only their labels, never the `<svg>`.
- **When to use** is the library's note, in Norwegian.

Families: [Åpning](#åpning) · [Struktur](#struktur) · [Utsagn](#utsagn) · [Tall](#tall) · [Produkt](#produkt) · [Tilbud](#tilbud) · [Mennesker](#mennesker) · [Avslutning](#avslutning)

## Åpning

*Opening.*

| Layout | Name | Surface | Eksempel | KB | When to use |
|---|---|---|---|---|---|
| `01-cover-field` | Forside · glyphfigur i ramme | Night |  | 1 | Standardforsiden. Utsagnet nede til venstre med møtelinjen over, og en glyphfigur i en konstruksjonsramme oppe til høyre (kolonne 9–12). Bytt figur etter temaet: person, receipt, stack, bars, calendar, house eller chat. |
| `01b-cover-field` | Forside · glyphfelt (variant) | Night |  | 1 | Variant av standardforsiden. Tittel nede til venstre, en rolig glyphtekstur som stiger opp fra høyre kant. Ingen form, bare tetthet. |
| `02-cover-photo` | Forside · foto i ramme | Night |  | 1 | Forside med teamet: bildet løses ut av glyphs inne i en konstruksjonsramme til høyre, som på sanna.no. Utsagnet nede til venstre, med møtelinjen over. |
| `03-cover-dawn` | Forside · soloppgang | Night |  | 1 | Den store forsiden: et mykt lys stiger opp fra en tynn horisontlinje og blir liggende. Bruk den én gang, når møtet handler om noe nytt. |
| `04-cover-hairline` | Forside · hairline-figur | Night |  | 13 | Forside uten foto: en pen stabel bilag i én tynn strek. Den stiger rolig frem del for del, og det oransje stempelet toner inn sist. |
| `05-cover-editorial` | Forside · redaksjonell | Paper | yes | 1 | Bare typografi på papir: en stille linjert rad øverst med hvem møtet er for, hvem som presenterer og dato, og utsagnet nede til venstre med mye luft over. |
| `06-launch` | Lansering · nyhet | Night |  | 2 | Åpningen på en lansering, et innlegg eller et foredrag om noe nytt. Utsagnet nede til venstre, det som er med som en linjert liste til høyre. Én oransje ting: ordet «Nyhet» i møtelinjen. |

## Struktur

*Structure.*

| Layout | Name | Surface | Eksempel | KB | When to use |
|---|---|---|---|---|---|
| `10-agenda` | Agenda · linjert indeks | Paper |  | 2 | Fem kapitler som en linjert indeks ved siden av tittelen. Vis den igjen før hvert kapittel: kapittelet dere er i står i blekk med en kort linje, resten i grått. |
| `11-divider-contour` | Kapittel · glyphraster | Night |  | 1 | Kapittelskille på Night: felles topp (linje, nummer, tittelpar) og et rastrert felt av sanna.no-glyphs som går ut i høyre og øvre kant og toner ut mot venstre og nederst. Bygges inn én gang og blir stående. |
| `12-divider-number` | Kapittel · stort tall | Paper |  | 1 | Kapittelskille på papir: felles topp (linje, nummer, tittelpar), og kapitteltallet stort i Geist 500 i kolonne 7–12. Tallet er bildet; det er det tillatte unntaket fra tallskalaen. |
| `12b-divider-number-glyph` | Kapittel · tallet i glyphs (variant) | Paper |  | 1 | Kapittelskille på papir: felles topp (linje, nummer, tittelpar), og kapitteltallet tegnet stort i sanna.no-glyphs i kolonne 7–12, som en illustrasjon, ikke som tekst. |
| `13-divider-art` | Kapittel · landskap på papir | Paper |  | 1 | Kapittelskille med sanna.no-landskapet: felles topp (linje, nummer, tittelpar) og skrivebordet på heia, hele bildet, som går ut i høyre kant. Den oransje pulten er sidens ene oransje. |
| `14-divider-photo` | Kapittel · foto i konstruksjonsramme | Night |  | 1 | Kapittelskille på Night: felles topp (linje, nummer, tittelpar) og et foto som løses ut av glyphs i en konstruksjonsramme i kolonne 7–12. Til kapitlet om folkene. |
| `15-program` | Program · tider og talere | Paper | yes | 3 | Programmet for et arrangement på et linjert rutenett: tid, tema og hvem. Pauser og mat står i grått. Innholdet er et eksempel. |
| `16-speaker` | Struktur · foredragsholder | Night | yes | 2 | Presentasjon av den som skal snakke på et arrangement: navn og rolle øverst, hva foredraget handler om nederst, portrett i konstruksjonsramme til høyre. Bytt person, tema og brukernavn; brukernavnet her er et eksempel. |
| `17-demo` | Demo · overgang til produktet | Paper |  | 4 | Rett før en live demo: setningen nede til venstre, og innboksen i et Sanna-vindu på et glyphinnfelt fra tittellinjen ned til setningens grunnlinje. Kortet har lik luft på alle fire sider. |
| `18-pause` | Pause · med tid tilbake | Night | yes | 1 | Pause på Night: «Pause.» og når dere starter igjen nede til venstre, et foto av to kolleger ved vinduet til høyre. Bytt klokkeslettet; det står som eksempel. |

## Utsagn

*Statements and quotes.*

| Layout | Name | Surface | Eksempel | KB | When to use |
|---|---|---|---|---|---|
| `19-two-numbers` | Utsagn · to tall mot hverandre | Night | yes | 3 | Når kontrasten er poenget: to tall side om side, på samme skala. Prisen for et tradisjonelt byrå er et eksempeltall, så sliden er merket. Bytt det ut med et tall dere kan stå for. |
| `20-statement-horizon` | Utsagn · én setning med glyphkant | Night |  | 1 | Når én overbevisning skal stå alene: åpningen på en ny del, eller rett før produktet vises. Et stille glyphraster langs høyre kant, ikke et landskap. |
| `21-photo-statement` | Utsagn · fullbilde med én setning | Night |  | 1 | Den emosjonelle vendingen i en presentasjon, én gang per deck. Fullbildet toner inn med en langsom drift, så kommer setningen. Eier linjen «Folk med navn, ikke en kø.» sammen med fotoforsiden. |
| `22-photo-split` | Utsagn · tekst og bilde til kanten | Paper |  | 2 | Redaksjonell side: tittel og ingress til venstre, et foto som fyller kolonne 7–12 helt ut til kanten og toner inn med en langsom drift. For mennesker, kultur og måten vi jobber på. |
| `23-quote-portrait` | Sitat · kunde med portrett | Night |  | 1 | Ett kundesitat, ordrett, med duotoneportrettet som løses ut av glyphs i en konstruksjonsramme. Etter et produktavsnitt, som bevis. |
| `24-quote-type` | Sitat · bare typografi | Paper |  | 1 | Et kort sitat som tåler å stå stort, uten bilde. Når ordene er beviset og et portrett ville tatt oppmerksomheten. |
| `25-quote-trio` | Sitat · tre kunder side om side | Paper |  | 4 | Tre ordrette kundesitater på rad under en tittel, hver med et lite portrett i samme tone. Når bredden i hvem som velger Sanna er poenget. |
| `26-case-study` | Kundehistorie · før og etter | Paper | yes | 3 | Én kunde: sitatet og hvem som sier det i kolonne 1–6, tre tall før og etter Sanna på en linjert rad nederst, portrettet i konstruksjonsramme til høyre. Sitatet er ordrett fra Kvist Solutions; tallene er eksempler til kunden bekrefter dem, så sliden er merket. |

## Tall

*Numbers.*

| Layout | Name | Surface | Eksempel | KB | When to use |
|---|---|---|---|---|---|
| `30-problem-stats` | Tall · tre fakta om problemet | Paper | yes | 3 | Tallene er eksempler uten kilde, så sliden er merket. Bytt inn egne tall og legg kilden i .meta på top 920; da kan merket fjernes. Tre tall som setter opp problemet, hvert med en tynn måler. Én måler er oransje: den som peker mot det vi løser. |
| `31-number-chart` | Tall · tall og søylediagram | Paper | yes | 2 | Ett tall i tittelen, utviklingen i søyler til høyre. Siste søyle er oransje. Bare oktober 2026 er et faktum, så sliden er merket. |
| `32-number-waffle` | Tall · tall med rutenett | Paper |  | 1 | Én glyphrute per kunde, 2 100 i alt, fylt i leserekkefølge. De åtte nyeste er de siste rutene nede til høyre, i oransje. Bruk når antallet skal føles, ikke bare leses. |
| `33-hero-number` | Tall · ett stort tall | Paper |  | 1 | Når ett tall er hele poenget. Påstanden øverst, tallet stort nede til venstre, kilden på samme grunnlinje. Maks to ganger per presentasjon. |
| `34-kpi-row` | Tall · fire tall på rad | Paper |  | 2 | Fire tall som teller opp på en linjert rad, ingenting annet. Det første tallet leder med en oransje strek. |
| `35-before-after` | Sammenligning · uten og med Sanna | Paper |  | 2 | To kolonner, rad mot rad. Siden vi vil frem er i blekk, den andre er stille grå. Ingen haker: når hver rad ville fått samme hake, sier haken ingenting. |
| `36-matrix` | Posisjon · 2×2-matrise | Paper | yes | 3 | Pris mot personlig oppfølging. Bare vår prikk er oransje. Plasseringene er en illustrasjon, ikke målinger, så sliden er merket. |
| `37-comparison-table` | Sammenligning · tabell | Paper |  | 4 | Sanna mot et system du fører selv og et tradisjonelt byrå, fem rader. Vår kolonne ligger stille på et kort med grønne haker; de andre er grå. Bare påstander vi kan stå for: der byråer er ulike, står det «Varierer». |
| `38-board-kpi` | Tall · styreoppdatering | Paper | yes | 8 | For styret eller investorer: fire nøkkeltall med en liten trendlinje hver, ett diagram som forklarer det viktigste, og et kort notat om hva som endret seg. Bare 2 100 kunder og 105 per person er fakta; resten er eksempeltall, så sliden er merket. |
| `39-glyph-heatmap` | Tall · et år med bilag (glyph-heatmap) | Paper | yes | 6 | Et år som 52 uker × 7 dager, én glyphrute per dag: jo tettere glyph, jo flere bilag bokført. Helgene og juli er stille, MVA-fristene tetner til. Dagen i dag er oransje. Alle tall er eksempler, så sliden er merket. |
| `39b-glyph-bars` | Tall · vekst i glyphsøyler | Paper | yes | 1 | Nye kunder per måned som stabler av glyphruter, én rute per ti selskaper. Rutene stables opp måned for måned; den siste søylen er oransje. Bare totalen 2 100 er et faktum, så sliden er merket. |

## Produkt

*Product.*

| Layout | Name | Surface | Eksempel | KB | When to use |
|---|---|---|---|---|---|
| `40-split-app` | Split · tre grunner og appen | Paper |  | 3 | Når du vil gi tre grunner og vise ett øyeblikk i produktet ved siden av. Grunnene er h3 og brødtekst under en hårlinje, uten markør. Kortet har like stor luft til alle fire kanter av flisen. |
| `41-wide-product` | Bred produktflis · banken avstemmes | Paper |  | 5 | Når én skjerm forklarer hvordan noe fungerer: tittel over, sidenote til høyre, ett bredt app-kort med tre rader der én er markert. Kortet fyller flisen med lik luft på alle sider. |
| `42-conversation` | Samtale · spør regnskapsføreren | Night |  | 2 | Når poenget er at kunden har en person å spørre. Spørsmålet skrives inn, svaret kommer med to tall. Bruk skrivingen én gang per presentasjon. |
| `43-two-tiles` | To fliser · månedsrapport og varsel | Night |  | 5 | Når du viser hva kunden får hver måned: rapporten til venstre, et varsel til høyre, hver med en bildetekst. Varselets prikk er den ene oransje. |
| `44-three-tiles` | Tre fliser · rutine og en person | Paper |  | 4 | Når du har tre ting å vise side om side. To små app-kort og én fersken lederflis med tekst. Lederflisen er fersken uten oransje; sliden trenger ingen oransje. |
| `45-ui-hero` | Produktet som helt · innboksen | Paper |  | 8 | Når produktet er hovedsaken: tittel over, én stor Flate-flis, og innboksen i stor skala som stiger opp av flisens nedre kant. |
| `46-ui-anatomy` | Anatomi · én skjerm, fire deler | Paper |  | 5 | Når du skal forklare hva hver del av skjermen gjør for kunden. Figur 1 i midten, nummererte noter i margkolonnene, og hårlinjer som stopper ved kortets kant. Ingenting ligger oppå appen. |
| `47-ui-moments` | Tre øyeblikk · fra manglende bilag til avstemt | Night |  | 6 | Når du vil vise en flyt: det samme lille app-kortet tre ganger, i samme skala og på samme sted, med en mono bildetekst under hvert. Bare raden i midten endrer seg. Leses fra venstre som én historie. |
| `48-hairline-explainer` | Forklaring · hairline-figur | Paper |  | 18 | Én idé forklart med en strektegning i stedet for et skjermbilde. Brevkurven stiger rolig frem, og det som venter på deg har en oransje fane som toner inn sist. |
| `49-teardown-layers` | Produkt · Sanna i fire lag | Paper |  | 11 | Teknisk illustrasjon: fire lag som plater i en sprengskisse, fra banken i bunn til deg på toppen. Platene skilles ved ankomst. Konsept, ikke en arkitekturtegning. |
| `49b-teardown-app` | Produkt · appen lag for lag | Paper | yes | 13 | Teknisk illustrasjon: appkortet sprengt i grensesnittlag, fra underlaget til det ene du må gjøre. Samlet er lagene appkortet. Konsept, eksempelinnhold. |
| `49c-teardown-receipt` | Produkt · fra kvittering til bokført | Paper |  | 13 | Teknisk illustrasjon: én kvittering gjennom fem stasjoner fra venstre mot høyre. På hver stasjon løftes det steget legger til opp fra kvitteringen. Konsept. |

## Tilbud

*Offer.*

| Layout | Name | Surface | Eksempel | KB | When to use |
|---|---|---|---|---|---|
| `50-price` | Pris · fast månedspris | Paper | yes | 3 | Prisen som stort tall, og et prisbrev som viser samme pris hver måned og hva som er inkludert. 9 900 kr er nettsidens eksempel, så sliden er merket. |
| `50b-teardown-price` | Pris · én blokk | Paper |  | 7 | Teknisk illustrasjon: det som er inkludert, som plater som samles til én blokk med én fast pris. Det motsatte av 49: platene kommer sammen. |
| `51-feature-grid` | Inkludert · seks ting i fastprisen | Paper |  | 2 | Når du lister hva som er med i tilbudet. Seks punkter i et 3 × 2-rutenett, hvert under en hårlinje. Ingen markør: når alle punktene ville fått samme hake, sier haken ingenting. Punktene er det guiden lister som inkludert for driftsselskap: legg ikke til tjenester som ikke står der. |
| `52-packages` | Pris · to pakker | Paper | yes | 4 | Holdingselskap og driftsselskap som to Flate-fliser, hver med sin avtale slik kunden ser den i appen: pris og hva som inngår. Den oransje «Nytt»-pillen er sidens ene oransje. Driftsprisen er nettsidens eksempel, så sliden er merket. |
| `53-steps` | Bytte · tre steg | Paper |  | 2 | Slik bytter du regnskapsfører, i tre steg. Tallene er riktige her fordi innholdet er en rekkefølge. Den siste streken er oransje: da er du ferdig. |
| `54-timeline` | Tidslinje · reisen så langt | Paper | yes | 2 | Fem milepæler på en linje, den siste prikken er «nå». Bare start, 2 100 kunder og driftsselskap er fakta; datoene i midten er oppdiktet, så sliden er merket. |
| `55-faq` | Spørsmål og svar | Paper |  | 2 | Tre vanlige spørsmål fra en bedriftseier, med korte svar på en linjert liste. Svarene bruker bare fakta fra guiden. |
| `56-roadmap` | Veikart · nå, neste, senere | Paper | yes | 4 | Retningen for produktet i tre kolonner, uten datoer. Markøren over hver kolonne viser status: grønn hake for det som er i bruk, tomme ruter for det som kommer. Punktene er plausible, ikke bekreftet, så sliden er merket. |
| `57-onboarding` | Oppstart · de første 30 dagene | Paper | yes | 5 | For en kunde som nettopp har signert: oppstarten uke for uke, vist som kundens egen oversikt i appen. Uke 1 og 2 følger byttestegene på sanna.no; uke 3 og 4 er et eksempel, så sliden er merket. |
| `58-hairline-month` | Månedsavslutning · hairline-figur | Paper |  | 9 | En kalender i strek: dagene trykkes ned når de er gjort, og bare den siste dagen står igjen. Figuren står midt på, tittelen over. |

## Mennesker

*People.*

| Layout | Name | Surface | Eksempel | KB | When to use |
|---|---|---|---|---|---|
| `60-people-customers` | Mennesker · kunder | Paper |  | 6 | De seks kundene vi har ordrette sitater fra, i glyphrammer med fullt navn, alle i samme tone. Som bevis i et salgsdeck eller en introduksjon. Under portrettene en rolig rad med kundelogoer i blekk. |
| `61-team-grid` | Mennesker · teamet | Paper |  | 4 | Seks av oss i glyphrammer, med fornavn og rolle: fire i regnskap, to i teknologi. Når kunden skal se hvem som faktisk gjør jobben. |
| `62-your-accountant` | Mennesker · din egen regnskapsfører | Night |  | 2 | Én regnskapsfører i fokus: stort portrett, navn, rolle og tre nøkterne fakta. Når «din egen regnskapsfører» skal få et ansikt. Skriv bare fakta om personen som står i guiden eller som personen selv har bekreftet. |
| `63-bento-glance` | Bento · Sanna i korte trekk | Night |  | 4 | Hele Sanna på én skjerm: tittel, kunder, tre grunner, team, arbeidsuke og det nyeste. For intro på arrangementer, en skjerm på stand eller en oppsummering. |
| `64-week` | Mennesker · arbeidsplassen i tall | Paper |  | 2 | Arbeidsplassen vi bygger, sagt med tre tall på en linjert indeks: fire dager, full lønn, tjue kolleger. For rekruttering, kultur og allmøter. Tegningen av uka står på hairline-sliden. |
| `65-job` | Mennesker · vi ser etter en regnskapsfører | Paper | yes | 2 | Rekruttering i ånden av jobbkortet på sanna.no: en konstruksjonsramme, «beste-kollega.jpg», med glyphfiguren derfra, og firedagersuken ordrett. Merket som eksempel: at vi ansetter må bekreftes for hvert deck. |
| `66-logo-wall` | Mennesker · logovegg | Paper |  | 3 | Åtte kundelogoer fra sanna.no i blekk, optisk like store, i et lukket rutenett av hårlinjer. Når «hvem bruker dette?» skal besvares på ett blikk. |
| `67-hairline-week` | Firedagersuke · hairline-figur | Paper |  | 10 | Fem pulter i strek, mandag til fredag: fire er i bruk, fredagens står tom. For rekruttering og kultur, eller når noen spør hvordan vi holder på de beste. |

## Avslutning

*Closing.*

| Layout | Name | Surface | Eksempel | KB | When to use |
|---|---|---|---|---|---|
| `89-questions` | Spørsmål | Night |  | 2 | Rett før avslutningen: «Spørsmål?» og fem spørsmål bedriftseiere ofte stiller etter et møte, satt som en stille liste med hårlinjer. Kontakten på samme rad som de andre avslutningene. |
| `90-closing-thanks` | Avslutning · takk | Night |  | 1 | Forsidens speilbilde: møtelinjen under en hårlinje øverst, «Takk.» og en linjert kontaktrad nede til venstre, og lyset som stiger fra horisonten til høyre. |
| `91-closing-next` | Avslutning · neste steg | Night |  | 2 | Etter et salgsmøte: de tre stegene for å bytte, med linjer og nummer på kolonnekanten, og kontaktlinjen under. |
| `92-closing-photo` | Avslutning · foto i ramme | Night |  | 1 | Avslutning med et bilde av teamet i en konstruksjonsramme til høyre. Tekstkolonnen er den samme som på de andre avslutningene: møtelinjen øverst, «Takk.» og kontaktraden på rammens bunnlinje. |
| `93-closing-logo` | Avslutning · logo | Night |  | 1 | Den liggende logoen, stor og midtstilt: lynet til venstre for ordmerket. Hjørnelogoen er av, én logo per side. |
| `94-closing-presenter` | Avslutning · presentatør | Night |  | 2 | Siste side med den som presenterer: portrettet i en konstruksjonsramme til høyre, og avslutningens tekstkolonne til venstre med navnet øverst og personlig kontakt nederst. Bytt navn og foto. Kontakten er Sannas egen (hei@sanna.co, sannaregnskap): bruk personens egen e-post eller LinkedIn bare når personen har gitt deg den. |
| `95-closing-editorial` | Avslutning · redaksjonell | Paper |  | 1 | Speilbildet av den redaksjonelle forsiden: en stor «Takk.» på papir og en stille linjert rad med e-post, LinkedIn og Instagram. |
| `96-closing-hairline` | Avslutning · hairline-figur | Night |  | 18 | Speilbildet av hairline-forsiden: brevkurven der alt er arkivert under ferdig, og ingenting venter på deg. Den siste lappen har den oransje fanen. |
