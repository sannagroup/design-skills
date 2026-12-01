# The parts

A post is one `<article class="post">` with a `<header>` and one `<figure>`, the window. Write only these elements and classes: the kit sets every size, colour and margin, and the build fails on a `style` attribute or a class it doesn't know. The same markup is laid out in every format.

- [The article and the header](#the-article-and-the-header)
- [Photo](#photo)
- [Card on the hills](#card-on-the-hills)
- [Tiles](#tiles)
- [People](#people)
- [Number](#number)
- [Logo](#logo)
- [A quote](#a-quote)
- [A carousel](#a-carousel)
- [Names you can use](#names-you-can-use)

## The article and the header

```html
<article class="post" aria-label="Every word on the post, then what the picture shows. This is the alt text.">
  <header>
    <div class="logos"></div>                        <!-- Sanna's logo. With a partner: data-with="heist" data-alt="Heist" -->
    <h1>The news, in ink. <em>The second line, in orange.</em></h1>
  </header>
  <figure …>…</figure>
</article>
```

- **The logo row** is drawn by the kit. `data-with` adds «×» and the partner's logo (a name from `assets/logos/`, or a file next to the fragment: `data-with="their-logo.svg"`). Use it when the post is about the two of you and the window doesn't show their logo already. The two logos should weigh the same by eye, not by box: a wordmark with a descender or a light weight looks small, a solid mark looks big. `data-size="1.3"` scales theirs (0.6–1.6); look at the post and adjust.
- **Nothing else in the header.** No label or tag top right: the headline says what the post is, and a date or place goes in the card or the caption.
- **The headline** has exactly one `<em>`: its second line.

## Photo

```html
<figure data-photo="group-park" data-pos="50% 40%" data-alt="Teamet samlet i parken"></figure>
<figure class="bleed" data-photo="van-laugh" data-pos="45% 35%"></figure>    <!-- off three edges -->
<figure data-art="panel-meadow" data-pos="50% 85%"></figure>                  <!-- the hills alone -->
```

`data-pos` is the point of the picture that stays in view (x% y%); `data-zoom="1.2"` crops tighter.

## Card on the hills

The hills, and one lit card standing on them. Pick one body.

```html
<figure data-art="panel-meadow" data-pos="50% 85%">
  <div class="card">
    <div class="bar">Arrangement <span class="pill">Gratis</span></div>
    <div class="body">
      <h2>Årsoppgjøret uten stress <small>Frokostseminar</small></h2>
      <ul>
        <li data-icon="calendar">Torsdag 10. desember <span>kl. 08.30</span></li>
        <li data-icon="map-pin">Møllerveien 4, Oslo</li>
        <li data-icon="users">Med Truls og Hege</li>
      </ul>
    </div>
  </div>
</figure>
```

- **The bar** says what the card is, in one or two words («Arrangement», «Stilling ledig», «Nyhet», «Meldinger»). The pill is optional: a status in one or two words («Gratis», «Ny», «Ferdig», «Oslo»).
- **The title** is two tones: the thing, then `<small>` in grey for what kind of thing.
- **Rows:** up to three. `data-icon` is one of the icons below, or `done` for sanna.no's green tick (things that are done or included). A `<span>` at the end of a row sits right, in grey (a time, a count). No rows is fine too: then add a `<p>` with one sentence.

Two logos, for a partner or a new customer:

```html
  <div class="card lockup">
    <div class="bar">Partnerskap <span class="pill">Ny</span></div>
    <div class="body">
      <div class="logos" data-with="tripletex" data-alt="Tripletex"></div>
      <p>Regnskapsfører og system, på samme lag</p>
    </div>
  </div>
```

A message, as in the product (the customer on the right, the accountant on the left):

```html
  <div class="card">
    <div class="bar">Meldinger <span class="pill">Pålogget</span></div>
    <div class="body">
      <div class="who" data-photo="team-truls"><div><b>Truls</b><span>Statsautorisert regnskapsfører</span></div></div>
      <p class="msg me">Kan vi kjøre bonus med lønn i november?</p>
      <p class="msg">Ja, det fikser vi. Send meg beløpene.</p>
    </div>
  </div>
```

A real person's words in a card are an illustration of the product: ask the person before it runs.

## Tiles

Two, three or four. With three, the first runs across the top. The kit fills each icon with a blurred `-soft` copy of the hills; a `data-art` on a tile must name a `-soft` file too.

```html
<figure class="tiles">
  <div class="tile" data-icon="bank"><div><b>Løpende bokføring</b><span>Banken avstemt hver måned</span></div></div>
  <div class="tile" data-icon="users"><div><b>Lønn og a-melding</b><span>Sendt inn hver måned</span></div></div>
</figure>
```

Each icon is filled with a different picture of the hills; `data-art` on a tile picks one. The title is two to four words; the line under it is optional, five words at most. The 1:1 format leaves that line out, so nothing anyone needs may live only there. On a post about another company the icons are gestures (`handshake`, `hand-waving`, `sparkle`, `users`), never their trade.

## People

One person, or two side by side.

```html
<figure class="person">
  <div class="frame" data-photo="park-portrait" data-pos="55% 35%"></div>
  <figcaption><div><b>Hallvard</b><span>Teknologi</span></div><span class="pill">Ny</span></figcaption>
</figure>

<figure class="person">
  <div class="pair">
    <div><div class="frame" data-photo="team-truls" data-pos="50% 30%"></div><figcaption><div><b>Truls</b><span>Regnskap</span></div></figcaption></div>
    <div><div class="frame" data-photo="team-hege" data-pos="50% 30%"></div><figcaption><div><b>Hege</b><span>Regnskap</span></div></figcaption></div>
  </div>
</figure>
```

First names, as on sanna.no; the role in one or two words.

## Number

```html
<figure class="number">
  <strong class="fig">2 100</strong>
  <figcaption>kunder <span>siden høsten 2025</span></figcaption>
</figure>
```

At most five characters («2 100», «3M», «4 d»). The caption: the unit in ink, then a few words in grey. The figure is filled with a blurred copy of the hills (`pillars-1-soft` unless you name another `-soft` file in `data-art`): a picture seen through a mask is always blurred, so the shape reads first and the picture only as colour.

## Logo

```html
<figure class="logo">
  <div class="logos" data-with="tripletex" data-alt="Tripletex"></div>
</figure>
```

A partner's or a new customer's logo alone, big, in the warm tray. The kit draws theirs without Sanna's: Sanna stays alone in the logo row above, so each logo shows once. Every logo fills the same box, so a light wordmark and a solid mark come out the same size; if one still looks heavy, `data-size="0.85"` (0.6–1.6). Their logo in its own colours, from `assets/logos/` or their website, saved next to the fragment (`data-with="their.svg"`). Never draw one.

## A quote

The customer's words are the headline, verbatim, in «guillemets». The `<em>` greys the end, never orange. Their sepia portrait is the window.

```html
<header>
  <div class="logos"></div>
  <h1 class="quote">«Autorisert regnskapsfører til prisen av et regnskapssystem? <em>Jeg trodde ikke det var mulig.»</em></h1>
  <p class="by"><b>Mathias Lia Carlsen</b>Daglig leder i Whitson</p>
</header>
<figure data-art="qs-mathias" data-pos="50% 25%"></figure>
```

Use the shorter quotes in `references/facts.md`: five lines at most.

## A carousel

Two to five `<article class="post">` in one fragment, one after the other: the same window type in each, a new picture or card per frame, the headline's story running on. The first frame works alone.

## Names you can use

**Icons** (Phosphor, fill): bank, bell, book-open-text, briefcase, buildings, calculator, calendar, calendar-check, chart-line-up, chat-circle, chats-circle, check-circle, clock, coffee, coins, confetti, credit-card, envelope, files, gift, globe, hand-waving, handshake, heart, house, laptop, lightning, magnifying-glass, map-pin, money, percent, plant, receipt, rocket, snowflake, sparkle, star, sun, trophy, user-circle, users, users-three, wallet. In a row also `done`.

**Logos** (`assets/logos/`): audun, feelm, heist, kvist, saro, sensorita, stoud, youwell (customers) · tripletex, poweroffice, xledger, finago (systems) · regnskap-norge.

**Photos and art:** `references/photos.md`.
