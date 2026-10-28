# Writing: document types, voice and English

## Document types

| Type | Structure | Template |
|---|---|---|
| **Agreement** (oppdragsavtale, samarbeidsavtale) | Cover → Partene (with key figures) → numbered clauses (oppdraget, ansvar, pris og betaling, varighet og oppsigelse, taushetsplikt, endringer) → signatures → vedlegg | `templates/oppdragsavtale.html` |
| **Contract or legal annex** (databehandleravtale, NDA) | A cover in a different variant → parties → definitions as a definition list → numbered clauses → signatures → vedlegg tables | `templates/databehandleravtale.html` |
| **Proposal** (tilbud) | Cover with a line drawing → a short personal intro → what you get → how switching works → price → your accountant → a quote → next step and acceptance | `templates/tilbud.html` |
| **Letter** (brev) | Letterhead (recipient in the envelope window, Vår ref./Deres ref./Dato) → subject → body → sign-off → colophon. No cover. | `templates/brev.html` |
| **Report** (månedsrapport, statusrapport) | Cover → key figures → plain-language summary → one chart → what we did → what we need from you → worth knowing → sign-off | `templates/manedsrapport.html` |
| **Anything else** (policy, one-pager, guide) | Build from the same components and hold the grid | `templates/komponenter.html` shows every part |

## Writing documents

- **Norwegian bokmål**, plain and precise, in sanna.no's voice. Legal text can be formal, but keep it clear: one obligation per sentence, active voice ("Sanna bokfører…"), defined terms in «guillemets» the first time.
- **Titles are a pair:** an ink line plus a grey line ("Oppdragsavtale / om regnskapstjenester").
- **Numbering:** clauses 1, 2, 3 and items 1.1, 1.2. Cross-references use `data-ref`, never typed numbers.
- **Money:** a space as the thousands separator (9 900 kr). Say whether amounts are with or without mva. Tables add up.
- **Dates:** «1. november 2026». Example parties are the ones in the facts (Fjordlys Rådgivning AS, Kari Lunde, Ingrid Hansen). Never put a real person's name or photo under an invented role.
- **Address a company as «dere»,** a named person as «du» only in a personal note, and never mix them in one text. A printed letter never says «svar på denne e-posten»: give hei@sanna.co or the app.
- **Write «mva» in lower case** (mva-melding, eksklusive mva). Capitalise only at the start of a sentence or a term: «Mva-meldingen».
- **Grey title lines continue the ink line** in lower case: «Oktober i korte trekk / en roligere måned, som ventet.» A proper noun keeps its capital.
- **A letter to many recipients** (all customers, every customer with payroll): don't fake an envelope address. Put the group in `.lh-to` («Til» / «Alle kunder med driftsselskap»), leave out «Deres ref.», and open with «Hei,». If a mail merge fills in each recipient, use the merge fields in the window and say so in the brief.

## English documents

Put `lang="en"` on `<main class="doc">`; `scripts/assemble.py` then sets `<html lang="en">` too. That switches the footer ("Page 2 of 5", "Example"), the draft marker ("Draft – not legally reviewed"), the overflow label and hyphenation to English. Translate every label you write yourself: «Til» → To, «Fra» → From, «Dato» → Date, «Vår ref.» → Our ref., «Deres ref.» → Your ref., «Kopi» → Copy, «Vedlegg» → Enclosure (or Appendix A in an agreement), «Gjelder fra» → Effective from, «Sted og dato» → Place and date, «Signatur» → Signature, «Navn med blokkbokstaver» → Name in block capitals. Dates: "1 November 2026". Money: "NOK 9 900", with the same space as the thousands separator. Quotes: “…”. Write plain British English; keep Norwegian legal terms in brackets the first time («a-melding» (the monthly employer report)).
