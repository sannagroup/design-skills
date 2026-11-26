# The parts

Pictures are framed by default, as on sanna.no: rounded, on the 64 px frame, straight on Paper or in a `.tile`. The recipes below with `border-radius:0` run to the post's edges: use them for at most two of the ten options.

These are ingredients, not layouts. Mix them boldly; the rules in SKILL.md keep the result Sanna's.

## Paper and a picture, stacked

A picture edge to edge and a Paper block that holds the logo and the words. `.strip` hugs them at the top, `.band` at the bottom, and `data-fill` makes the picture take all the room they leave, so you do no sums.

```html
<article class="post p-uke" aria-label="The sentence the post says">
  <div class="strip"><span class="mark split"></span><h1 class="head">Ink sentence. <span class="lit line">Orange sentence.</span></h1></div>
  <div class="pic" data-fill style="border-radius:0"><img src="https://www.sanna.no/opco/foto/dsc04291.webp" alt="…" crossorigin="anonymous" style="object-position:30% 40%"></div>
</article>
```

```html
<article class="post p-tid" aria-label="The sentence the post says">
  <div class="pic" data-fill style="border-radius:0"><img src="https://www.sanna.no/opco/foto/dsc05494.webp" alt="…" crossorigin="anonymous" style="object-position:45% 40%"></div>
  <div class="band"><span class="mark"></span><h1 class="head">Ink sentence. <span class="lit line">Orange sentence.</span></h1></div>
</article>
```

`data-fill` works on `.pic`, `.art`, `.inset`, `.tiles` and `.cells`. Between a split logo and the words the kit adds the extra room by itself.

## A big hero, corners and cells

One short hero set big, labels in the corners, facts in cells under a hairline. hone's hiring poster and Alta's funding post, in Sanna's parts (`references/craft.md`).

```html
<article class="post p-jobb" aria-label="Vi ansetter regnskapsfører i Oslo. Fire dagers uke.">
  <style>.p-jobb .p-jobb-plane { left: 0; right: 0; top: 0; height: 960px; } .p-jobb .p-jobb-hero { left: 64px; right: 64px; top: 560px; }</style>
  <div class="plane-orange p-jobb-plane"></div>
  <div class="corners"><span class="mark"></span><span>Oslo</span></div>
  <h1 class="big p-jobb-hero">Regnskapsfører. <span class="line">Fire dagers uke.</span></h1>
  <div class="facts" style="top:960px"><div><p class="fact-label">Vi ansetter</p><p class="fact">Autorisert eller statsautorisert</p></div><div><p class="fact-label">Søk innen</p><p class="fact">15. desember</p></div></div>
</article>
```

- `.big` is Geist Serif at 132 px (`--big` up to 140) for two to four words: a role, a number, a name. Its second `.line` can be `.lit` on Paper; on the orange plane, keep it ink.
- `.corners` puts the logo and a one- or two-word label on the top margin, on one line; `.corners.foot` does the same at the bottom. The logo goes in the corners only here: elsewhere it stays above the words.
- Gaps between headlines measure smaller than you set them, because `.hero`, `.head` and `.big` trim their type to the letters: set about 72 px to get the 56 the check asks for.
- Give `.facts` its `top` on the seam when it fills the space under the plane; when it should hug its cells at the foot, set `top:auto` and let `bottom:0` hold it.
- `.facts` runs a hairline edge to edge and splits the space under it into cells; each cell is a `.fact-label` over a `.fact`. Place its `top` on the seam.
- `.plane-orange` is a flat plane in Sanna orange, the post's one orange moment. At most one option in ten.
- A funding post: `.corners` («Seed»), the number as `.big` on Paper, the hills under it from about 40 % of the height, and «Ledet av» / «Med» in `.facts` with the investors' logos as `.ui-logo`. The number never sits on the picture.

## The lockup poster

Two logos and a thin × at a logo's size, centred in the Paper above, one word or the date under them, and the hills filling the lower 45 % edge to edge (one of the set's two bleeds). The proportions of ElevenLabs × Telus, not a billboard: the lockup 45–60 % of the width.

```html
<article class="post p-duo" aria-label="Sanna × Feelm. 10. desember.">
  <div class="lockup" style="top:0; bottom:600px; flex-direction:column; gap:40px">
    <div class="lockup-row"><span class="mark" style="--m-h:64px"></span><span class="x">×</span><img src="https://www.sanna.no/opco/flate/logos/customers/feelm.svg" alt="Feelm" crossorigin="anonymous"></div>
    <p class="lockup-note">10. desember</p>
  </div>
  <div class="art" data-art="panel-meadow" data-pos="50% 80%" style="left:0; right:0; bottom:0; height:600px"></div>
</article>
```

The row turns on its ×, which sits on the post's centre line, and the kit gives the partner's logo the same weight as SANNA (`data-h` on the `img` keeps a height you set by eye). At most one word goes with it. Nothing about what the company does: that is the caption's job.

## Three formats, one option

Every option comes as three articles in one fragment: 4:5, then `data-format="square"`, then `data-format="wide"` (1920 × 1080). Same idea, same words, each composed for its shape: a 16:9 puts the words beside the object (the one format where side by side is right), a square tightens the gaps. Use one scope class for all three. The board shows one format at a time; the downloads follow the switch.

## Objects from the occasion's world

**A ticket** for an event: real paper (a faint grain, a soft sheen, a warm shadow lying on the ground), a perforated stub, notches at the perforation. Add `.stand` to lay it on the table, seen a little from above (`--tilt` for 1–2° of turn). `.ticket` runs across; `.ticket.tall` puts the stub at the foot. Tilt it 1–3° at most if the post wants life; stand it on Paper or a framed crop.

```html
<div class="ticket tall" style="left:120px; right:120px; top:250px; height:880px; --stub:220px; transform:rotate(-2deg)">
  <div class="tk-main"><p class="tk-label">Sanna × Native</p><p class="tk-title">Slik jobber AI-agenter</p>
    <div class="tk-meta"><div><span>Når</span><b>kl. 17–19</b></div><div><span>Hvor</span><b>Møllergata 6</b></div></div></div>
  <div class="tk-stub"><span class="tk-day">10</span><span class="tk-month">desember</span></div>
</div>
```

`--stub` sets the stub's width (or height, on `.tall`), `--tk-title` the title's size (84 by default). Geist Mono is allowed on the ticket's printed labels, as on the receipt.

## The brand's mask, beyond icons

- **Type filled with the art:** `<h1 class="big art-text" data-art="panel-meadow" style="--big:300px">AI-agenter</h1>`. Only at 96 px and up, a word or two; the art shows through the letters. `--pos` moves the picture (default 50% 80%, the grass, never pale sky), `--fill: 160% auto` zooms it.
- **Sanna's glyph as a window:** `<span class="icon-art" data-shape="glyph" data-art="pillars-0" data-pos="50% 60%" data-zoom="1.2" style="--size:500px"></span>`. The one icon that may stand alone and big: it is the brand. Use the sharp art (not `-soft`) at this size; `data-pos` and `data-zoom` crop it, `data-tint` sets the ink over it (.08 on the glyph). Keep the lower stem in view, or it reads as a boot.
- **Lit paper** (`.paper`): a calendar page, an invitation card, a programme, a place card. It stands on Paper with its own soft shadow; build what's printed on it from the kit's type and tokens. `--paper-r` sets its corners.

## Icons as windows onto the art

sanna.no's «Alt som er inkludert»: a Phosphor icon (fill) whose shape shows a softly blurred picture, zoomed to its greener lower part, under a 30 % espresso tint. No square behind it. Each icon gets its own `*-soft` picture, so neighbours never match.

```html
<div class="icon-tiles" style="left:64px; right:64px; top:440px; bottom:64px; grid-template-columns:1fr 1fr">
  <div><span class="icon-art" data-shape="bank" data-art="pillars-0-soft"></span><div><h3>Løpende bokføring</h3><p>Banken avstemt hver måned.</p></div></div>
  <div><span class="icon-art" data-shape="receipt" data-art="pillars-1-soft"></span><div><h3>Mva-melding</h3><p>Sendt innen fristen.</p></div></div>
  …
</div>
```

- `.icon-tiles` is one warm-grey card holding white tiles, the icon at the top and the title and a line at the foot of each, as on the site. Two to four tiles; set the grid's columns and rows.
- **Shapes by what they say.** An icon is read in a glance, out of context, so it must be good news on its own:
  - **Gestures, for any post, and the only ones on a post about another company:** `hand-waving`, `handshake`, `heart`, `sparkle`, `confetti`, `gift`, `star`, `trophy`, `rocket`, `plant`, `sun`, `snowflake`, `coffee`, `users`, `users-three`, `user-circle`, `chat-circle`, `chats-circle`, `chart-line-up`, `buildings`, `briefcase`, `laptop`, `house`, `globe`, `map-pin`, `envelope`, `calendar`, `calendar-check`, `book-open-text`, `lightning`, `clock`.
  - **Sanna's work, for Sanna's own posts (a launch, a tip, what's included):** `bank`, `receipt`, `files`, `calculator`, `coins`, `wallet`, `money`, `credit-card`, `percent`.
  - **Done only** (they hold a tick): `check-circle`, `shield-check`.
  - **Only with words that make them good news for the reader, never on a post about another company:** `lock-key`, `key`, `bell`, `magnifying-glass`.
- `data-art`: one of the soft pictures, `pillars-0-soft`, `pillars-1-soft`, `pillars-2-soft`, `frame-0-soft`, `frame-1-soft`, `frame-2-soft`, `inset-2-green-soft`, `inset-0-peach-soft`, `panel-meadow-soft`.

## A framed picture on Paper

sanna.no's warm tile: the picture set 12 px in, its corners following the tile's. Big type above, the tile taking the rest of the column.

```html
<div class="col" style="--gap:56px"><span class="mark split"></span><h1 class="hero" style="margin-top:32px">Velkommen, Feelm. <span class="lit line">Nå tar vi regnskapet.</span></h1>
  <div class="tile fill"><div class="pic"><img src="https://www.sanna.no/opco/foto/dsc04478.webp" alt="…" crossorigin="anonymous"></div></div></div>
```

A `.tile` can hold `.pic`, `.art` or an `.inset` with a card on the hills.

## Side by side: wide posts only

A Paper column beside a picture is a horizontal layout. Use it on a wide canvas (link image, X, YouTube), or on a tall post only when the person asks for it:

```html
<div class="col" style="right:auto; width:520px"><span class="mark"></span><h1 class="head push">…</h1></div>
<div class="pic" style="left:620px; top:0; right:0; bottom:0; border-radius:0"><img src="…" alt="…" crossorigin="anonymous"></div>
```

## A card across the seam

The words on Paper at the top, the hills from about the middle down, and one lit card standing across the line between them. Place the three by hand, with a scoped style:

```html
<style>
.p-kort .p-kort-art { left: 0; right: 0; top: 600px; bottom: 0; }
.p-kort .p-kort-app { left: 140px; right: 140px; top: 500px; }
</style>
<div class="col" style="bottom:auto"><span class="mark split"></span><h1 class="head">…</h1></div>
<div class="art p-kort-art" data-art="inset-1" data-pos="50% 60%"></div>
<div class="app p-kort-app">…</div>
```

Keep the card's top well clear of the headline, and look at it: the card should cover about a fifth of its height on the Paper.

## Two companies as one lockup

For a partner, an integration or a new customer: Sanna's logo, a thin ×, their logo, on one lit card on the hills, and the sentence on Paper. The lockup is the post's Sanna logo, so the Paper block holds only the words.

```html
<div class="inset" data-fill style="border-radius:0"><div class="art" data-art="panel-green" data-pos="50% 60%"></div>
  <div class="duo"><span class="mark"></span><span class="x">×</span><img src="https://www.sanna.no/opco/flate/logos/customers/feelm.svg" alt="Feelm" crossorigin="anonymous" style="--h:60px"></div></div>
<div class="band"><h1 class="head">The sentence about them. <span class="lit line">What changes for them.</span></h1></div>
```

Set the partner's `--h` by eye until it weighs the same as SANNA.

## The frame

`.col` is a column on the post's margin. Its children stack with `--gap` between them (72 px). `.fill` takes the room left, `.push` sends a group to the far edge, `.words` keeps a headline and its text together. `.col.center` centres everything. Anything can also be placed by hand with `left`, `top` and `width` as a direct child of the post.

A scope class (`p-uke`) unique in the file starts every CSS rule of the post. Use the tokens. On an `article`: `data-format` (`square`, `landscape`, `story`), `data-size="WxH"` for any other canvas, `data-motion` to animate it, `lang="en"`. Several articles make a carousel.

## The logo

`<span class="mark split"></span>` spreads glyph and SANNA to the corners of a block on top. `<span class="mark"></span>` keeps them together, above the words. Both are 40 px high, so don't resize them. Always write one on the Paper: a post with no `.mark` gets one by itself at the top of the frame, and on a picture that's a mistake. `data-logo="off"` removes it.

A partner with no logo file:

```html
<div class="lockup" style="position:static; justify-content:flex-start; gap:24px"><span style="font-size:37px; line-height:40px">Cardboard</span><i class="sep" style="height:36px"></i><span class="mark"></span></div>
```

## Words

| Class | Size | For |
|---|---|---|
| `.hero` | Geist Serif 84, the most | A headline set big, over a framed picture |
| `.head` | Geist Serif 60; 56 in a `.band` or `.strip`; `--head` up to 64, set on the `h1` itself | The headline |
| `.say` | Geist Serif 46 | A customer's words |
| `.text` | Geist 36 | One line with a headline |
| `.name` | Geist 34, medium | A name |
| `.fine` | Geist 30 | A role, a source |

`<span class="lit line">` starts the orange second line, which lands last. `<span class="grey line">` is the grey one, when something else carries the orange. `&nbsp;` keeps a number and its unit together, and `<span style="white-space:nowrap">e-postkaos</span>` keeps a hyphenated word whole. A link image sets `.head` to 60 and `.text` to 30 by itself. A hyphenated word can break at its hyphen, so read every line.

## Pictures

- `.pic` and `.art.round` have corners and the thin picture ring; `style="border-radius:0"` on a `.pic`, or `.art` without `.round`, runs edge to edge.
- `.art` covers its box. `data-pos="50% 70%"` says which part shows (x, then y), `data-zoom="1.3"` crops tighter. `data-pos` only moves the crop where the picture is longer than its box: on a box of about the art's own shape, zoom first, then move. Several pictures (`panel-meadow`, `pillars-2`, `inset-1`, `inset-2`) show the same kind of dune on a phone: for range, vary the crop (sky, a single ridge, close grass), not just the file. Look at every crop on the phone picture.
- `data-edge="top"` (only when someone asks for the dithered look: add `data-dither` to the article) dissolves an edge into the Paper in small cells, and is the one exception to the straight line between planes. `horizon` already dissolves on every side: give it room on Paper.
- `transform:scale(1.4); transform-origin:40% 30%` on an `<img>` zooms into a photo.
- A photo in Sanna's sepia, as the quote portraits: `<div class="art round" data-src="https://www.sanna.no/opco/team/truls.webp" data-tone="sepia" style="…"></div>`. Only for a portrait.
- Several pictures, framed (the default): a `.tiles` grid inside the frame with `gap:12px` and each `.pic` rounded, or a `.tile` around the grid. Edge to edge with thin seams (`data-fill`) counts as one of the two bleeds.
- Several pictures as one plane: `<div class="tiles" data-fill style="grid-template-columns:1fr 1fr; grid-template-rows:1fr 1fr">`, with a `.pic` per cell. `data-fill` makes the seams thin and takes away the corners and margins.
- **Across a carousel:** the same art in each frame, edge to edge, at one height, with `data-span="3"` and `data-at="1"`, `"2"`, `"3"`. A swipe walks along one picture. Use a wide one (`row-ask`, `row-unsure`, `horizon`). With a block in each frame, place the art by hand at one height (`left:0; right:0; bottom:0; height:860px`) so the frames join, and keep every block shorter.

## Logos

Always with a sentence that says why they're there. On white chips of one size, on the hills. Up to four, a cell each:

```html
<div class="cells" data-fill style="grid-template-columns:1fr 1fr">
  <div class="inset"><div class="art" data-art="panel-green" data-pos="50% 70%"></div><div class="logo-chip"><img src="…" alt="…" crossorigin="anonymous" style="--h:60px"></div></div>
  …
</div>
```

More than four, on one picture:

```html
<div class="inset" data-fill style="border-radius:0"><div class="art" data-art="inset-2"></div>
  <div style="position:relative; z-index:1; display:grid; grid-template-columns:320px 320px; gap:24px"><div class="logo-chip"><img src="…" alt="…" crossorigin="anonymous" style="--h:44px"></div>…</div></div>
```

Set `--h` per logo, by eye, until they weigh the same. A chip is 320 × 136 and keeps each logo in its own colours. Inside a card, `<img class="ui-logo" src="…" style="--h:40px">` does the same.

## The product: a lit white card on the hills

As on sanna.no since 25 November: the card lit from above, its panel set in, rows raised, ticks and pills lit tints.

```html
<div class="inset" data-fill style="border-radius:0"><div class="art" data-art="panel-meadow"></div>
  <div class="app" style="width:780px">
    <div class="app-bar"><span class="app-name"><span data-icon="bolt"></span>Status</span><span class="pill">Ferdig</span></div>
    <div class="app-body">
      <p class="ui-title">Regnskapet er oppdatert</p><p class="ui-sub">Alt er levert for oktober</p>
      <div class="ui-sep"></div>
      <div class="ui-row"><span data-icon="dcheck"></span><span class="ui-text">Bank avstemt</span><span class="ui-note">Ferdig</span></div>
    </div>
  </div>
</div>
```

**A card is 65–80 % of the post's width, with the hills around it, and holds one moment in 2–4 rows.** One card; never several small ones. It shows the product, or an invitation: what, when and where, as the product would show it. `data-run` on the inset lets a long one run off the bottom.

```html
<div class="ui-box flag"><span class="ui-icon o" data-icon="receipt"></span><div><p class="ui-text">Last opp kvittering</p><p class="ui-note">Vipps 890 kr</p></div></div>
<div class="bubble me">Kan vi kjøre bonus med lønn i november?</div>
<div class="bubble">Ja, det fikser vi.</div>   <!-- give .app-body display:grid and row-gap -->
<div class="ui-row"><span class="chip">1</span><span class="ui-text">Få et tilbud</span></div>   <!-- a step: nothing is done yet -->
<span class="pill">Ferdig</span> <span class="pill o">Forfaller om 9 dager</span>
```

The orange ones (`.pill.o`, `.ui-box.flag`, `.ui-icon.o`) are the post's orange: then the headline's second line goes grey. Icons, `data-icon`: `bolt`, `dcheck`, `check`, `receipt`, `calendar`.

## A person

A photo as the picture plane, a photo beside a column, or a card on the hills. A team card:

```html
<div class="inset" data-fill style="border-radius:0"><div class="art" data-art="frame-1" data-pos="50% 70%"></div>
  <div class="tc-card" style="width:720px"><div class="tc-photo"><img src="https://www.sanna.no/opco/team/aurora.webp" alt="Aurora" crossorigin="anonymous"></div>
    <div class="tc-name"><div><p>Aurora</p><p>Forretningsutvikling</p></div></div></div></div>
```

Someone with only a small photo (a website avatar, about 160 px): a slim lit card with a round `.ui-avatar`, their name and their company's logo, never the photo stretched. Name the file by itself (`src="avatar.jpg"`), next to the fragment: assemble puts it into the board, so the board works wherever it is moved.

```html
<div class="app" style="display:flex; align-items:center; gap:32px; padding:28px 40px 28px 28px; width:760px">
  <span class="ui-avatar" style="--av:136px"><img src="avatar.jpg" alt="Their name"></span>
  <div class="who" style="flex:1"><p class="name">Their name</p><p class="fine">Their company</p></div>
  <img class="ui-logo" src="https://www.sanna.no/opco/flate/logos/customers/feelm.svg" alt="Feelm" crossorigin="anonymous" style="--h:40px"></div>
```

The «Statsautorisert» pill only for Truls and Hege. For several people, use `.pic` tiles in a `.tiles` plane and name them in the words.

## A quote

A sepia portrait edge to edge, with the logo and the words in the block below.

```html
<div class="art" data-art="qs-engevik" data-fill data-pos="50% 22%"></div>
<div class="band" style="gap:48px"><span class="mark"></span><div class="words" style="row-gap:40px"><blockquote class="say" style="margin:0"><span class="hang">«</span>First sentence in ink. <span class="grey">The rest in grey»</span></blockquote>
  <div class="who"><p class="name">Mathias Berntzen Engevik</p><p class="fine">COO og gründer, Kvist Solutions</p></div></div></div>
```

`.hang` hangs the opening mark into the margin, so every line starts on the frame. Look at the crop: the whole face, chin included, clear of the band. The quote is whole and verbatim, so choose one short enough for the post instead of cutting a long one.

## The receipt

An itemised list, standing on the hills or straight on Paper, printing up from the bottom edge. Cut below the last words: never let the edge slice a row or a total.

```html
<div class="inset" data-fill style="border-radius:0; place-items:end center"><div class="art" data-art="pillars-2" data-pos="50% 40%"></div>
<div class="receipt" style="position:relative; z-index:1; width:860px; padding:60px 72px 96px; margin-bottom:-28px">
  <p class="rc-c" style="font-size:34px; letter-spacing:.1em">KVITTERING</p>
  <div class="rc-cut"></div>
  <div class="rc-row"><span>Løpende bokføring</span><i></i><span>inkl.</span></div>
  <div class="rc-cut"></div>
  <div class="rc-row rc-total"><span>TOTALT</span><i></i><span>FASTPRIS</span></div>
</div></div>
```

## Rows and bars

A table on Paper, in a `.col`, pushed to the bottom, with a picture plane above or beside it. Numbers line up by themselves:

```html
<div class="rows push"><div><span>1. termin</span><span>10. april</span></div>…</div>
```

Lit bars take the room left in a `.col`. Set each `<i>` a height, and one `.now` makes it the post's orange:

```html
<div class="bars fill"><div><i style="height:82%"></i><span>Mai</span></div>…<div><i class="now" style="height:82%"></i><span>Okt</span></div></div>
```
