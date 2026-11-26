# The parts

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

## A framed picture on Paper

sanna.no's warm tile: the picture set 12 px in, its corners following the tile's. Big type above, the tile taking the rest of the column.

```html
<div class="col" style="--gap:56px"><span class="mark split"></span><h1 class="hero" style="margin-top:32px">Velkommen, Heist. <span class="lit line">Nå tar vi regnskapet.</span></h1>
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
  <div class="duo"><span class="mark"></span><span class="x">×</span><img src="https://www.sanna.no/opco/flate/logos/customers/heist.svg" alt="Heist" crossorigin="anonymous" style="--h:60px"></div></div>
<div class="band"><h1 class="head">Heist har vokst raskt siden sommeren. <span class="lit line">Nå får de tiden tilbake.</span></h1></div>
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
| `.head` | Geist Serif 60; 56 in a `.band` or `.strip`; `--head` up to 64 | The headline |
| `.say` | Geist Serif 46 | A customer's words |
| `.text` | Geist 36 | One line with a headline |
| `.name` | Geist 34, medium | A name |
| `.fine` | Geist 30 | A role, a source |

`<span class="lit line">` starts the orange second line, which lands last. `<span class="grey line">` is the grey one, when something else carries the orange. `&nbsp;` keeps a number and its unit together, and `<span style="white-space:nowrap">e-postkaos</span>` keeps a hyphenated word whole. A link image sets `.head` to 60 and `.text` to 30 by itself. A hyphenated word can break at its hyphen, so read every line.

## Pictures

- `.pic` and `.art.round` have corners and the thin picture ring; `style="border-radius:0"` on a `.pic`, or `.art` without `.round`, runs edge to edge.
- `.art` covers its box. `data-pos="50% 70%"` says which part shows (x, then y), `data-zoom="1.3"` crops tighter. Look at every crop on the phone picture.
- `data-edge="top"` dissolves an edge into the Paper in small cells, and is the one exception to the straight line between planes. `horizon` already dissolves on every side: give it room on Paper.
- `transform:scale(1.4); transform-origin:40% 30%` on an `<img>` zooms into a photo.
- A photo in Sanna's sepia, as the quote portraits: `<div class="art round" data-src="https://www.sanna.no/opco/team/truls.webp" data-tone="sepia" style="…"></div>`. Only for a portrait.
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

Set `--h` per logo, by eye, until they weigh the same. A chip is 320 × 136 and turns a logo dark and neutral, so they read as one set. Inside a card, `<img class="ui-logo" src="…" style="--h:40px">` does the same.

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

**A card is 65–80 % of the post's width, with the hills around it, and holds one moment in 2–4 rows.** One card; never several small ones. It only shows the product: for an event's date and place, use words. `data-run` on the inset lets a long one run off the bottom.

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

Someone with only a small photo (a website avatar, about 160 px): a slim lit card with a round `.ui-avatar`, their name and their company's logo, never the photo stretched.

```html
<div class="app" style="display:flex; align-items:center; gap:32px; padding:28px 40px 28px 28px; width:760px">
  <span class="ui-avatar" style="--av:136px"><img src="sondre.jpg" alt="Sondre Horn Kvam"></span>
  <div class="who" style="flex:1"><p class="name">Sondre Horn Kvam</p><p class="fine">Heist</p></div>
  <img class="ui-logo" src="https://www.sanna.no/opco/flate/logos/customers/heist.svg" alt="Heist" crossorigin="anonymous" style="--h:40px"></div>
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

An itemised list, standing on the hills and printing up from the bottom edge. Cut below the last words: never let the edge slice a row or a total.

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
