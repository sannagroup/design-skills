# Writing: genres, voice and English

## What each genre needs

These are the parts a reader expects, not a fixed order or a layout. Shape each document around what this reader must understand, decide, sign or do, and lead with that. A sentence that only introduces the next one goes.

- **Agreement** (oppdragsavtale, samarbeidsavtale): who the parties are, numbered clauses that each settle one thing, signatures, appendices for detail. Start from the agreed text in `examples/` where it exists.
- **Legal annex** (databehandleravtale, NDA): the same, plus defined terms as a definition list before the clauses, and appendices as tables or definition lists.
- **Proposal** (tilbud): a short personal opening, what they get, how switching works, the price with mva, who their accountant is, how to say yes. One quote at most.
- **Letter** (brev): letterhead, subject, body, sign-off, «Kopi» and «Vedlegg» if needed. No cover.
- **Report** (månedsrapport, statusrapport): the key figures, what changed and why in plain words, one chart at most, what we did, what we need from them, what is worth knowing ahead.
- **Product sheet or one-pager:** one page, no cover. The promise as the page title, what is included, the price or how to ask for it, how to start.
- **Policy or handbook page** (personalhåndbok, rutine): who it applies to and from when, the rule in plain words, what to do and whom to ask. Unnumbered blocks; number the points only when people will cite them.
- **Guide** (onboarding, «kom i gang»): what the reader needs ready, the steps in order (`.steps` or a numbered list), the one deadline that matters.
- **Programme** (event, seminar): date and place first, the running order as a table with the times in the first column, who speaks, practical notes.
- **Price or invoice summary:** a table that adds up, mva stated, the due date and how to pay. Don't call it a faktura unless it is one.
- **Anything else:** the same components and the same grid, with the reader's question first.

## Voice

- **Norwegian bokmål** unless the brief or the reader is English (below), plain and precise, in sanna.no's voice. Legal text may be formal but stays clear: one obligation per sentence, active voice («Sanna bokfører …»), defined terms in «» the first time.
- **Titles are a pair:** an ink line and a grey line that continues it in lower case, as on sanna.no, with no full stop. «Samme pris hver måned / alt inkludert.» A proper noun keeps its capital. Read together, a document's titles should tell its whole argument.
- **Concrete over clever.** Say what happens, who does it and by when. Numbers beat adjectives. No superlatives, no hype. State the honest caveat where the reader would look for it. Simplify the language, never the claim.
- **Sentence case everywhere,** labels and buttons too.
- **Address a company as «dere».** Use «du» only to a named person in a personal note. Never mix them in one text.
- **A printed letter** never says «svar på denne e-posten». Give hei@sanna.co or the app.
- **A letter to many recipients:** don't fake an envelope address. Put the group in `.lh-to` («Alle kunder med driftsselskap»), leave out «Deres ref.» and open with «Hei,».
- **Example parties** are the ones in `facts.md`. Never put a real person's name under an invented role.

## Numbers and typography

- **Money:** a non-breaking space as the thousands separator (`9&nbsp;900&nbsp;kr`). Say whether amounts include mva. Tables add up.
- **mva** in lower case (mva-melding, eksklusive mva), capitalised only at the start of a sentence.
- **Dates:** «1. november 2026». Ranges take an en dash (1.–31. oktober). Negative figures take the minus sign (−13 %).
- **Quotes:** «» in Norwegian.
- **Clause references** use `data-ref`, never typed numbers.
- The kit hyphenates running text in Norwegian (only words of 12+ letters), balances headings and never hyphenates labels or figures. Don't fight it with manual breaks.

## English documents

Put `lang="en"` on `<main class="doc">`. `assemble.py` then sets `<html lang="en">`, and the kit switches the footer ("Page 2 of 5"), the draft marker ("Draft – not legally reviewed"), the overflow label and hyphenation.

Translate every label you write: «Til» To · «Fra» From · «Dato» Date · «Vår ref.» Our ref. · «Deres ref.» Your ref. · «Kopi» Copy · «Vedlegg» Enclosure (Appendix A in an agreement) · «Gjelder fra» Effective from · «Sted og dato» Place and date · «Signatur» Signature · «Navn med blokkbokstaver» Name in block capitals.

Write plain British English. Dates: "1 November 2026". Money: "NOK 9 900". Quotes: “…”. Keep a Norwegian legal term in brackets the first time: a-melding (the monthly employer report).
