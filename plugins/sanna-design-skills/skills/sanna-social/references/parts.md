# The parts

These are ingredients, not layouts.

## Two planes

The common case: a picture edge to edge and a Paper block that holds the logo and the words. `.strip` hugs them at the top, `.band` at the bottom, and `data-fill` makes the picture take all the room they leave, so you do no sums.

```html
<article class="post p-uke" aria-label="The sentence the post says">
  <div class="strip"><span class="mark split"></span><h1 class="head">Ink sentence. <span class="grey line">Grey sentence.</span></h1></div>
  <div class="pic" data-fill style="border-radius:0"><img src="https://www.sanna.no/opco/foto/dsc04291.webp" alt="…" crossorigin="anonymous" style="object-position:30% 40%"></div>
</article>
```

```html
<article class="post p-tid" aria-label="The sentence the post says">
  <div class="pic" data-fill style="border-radius:0"><img src="https://www.sanna.no/opco/foto/dsc05494.webp" alt="…" crossorigin="anonymous" style="object-position:45% 40%"></div>
  <div class="band"><span class="mark"></span><h1 class="head">Ink sentence. <span class="grey line">Grey sentence.</span></h1></div>
</article>
```

`data-fill` works on `.pic`, `.art`, `.inset`, `.tiles` and `.cells`. Between a split logo and the words the kit adds the extra room by itself.

## The frame

`.col` is a column on the post's margin, for posts with no block: words alone, a table, bars, a wide post's words. Its children stack with `--gap` between them (72 px). `.fill` takes the room left, `.push` sends a group to the far edge, `.words` keeps a headline and its text together.

```html
<div class="col"><span class="mark split"></span><h1 class="hero push" style="--hero:92px">…</h1></div>
```

`.col.center` centres everything. Anything can also be placed by hand with `left`, `top` and `width` as a direct child of the post.

A wide post: `<div class="col" style="right:auto; width:520px">` for the words, and a `.pic` with `left:620px; top:0; right:0; bottom:0; border-radius:0`.

A scope class (`p-uke`) unique in the file starts every CSS rule of the post. Use the tokens. On an `article`: `data-format` (`square`, `landscape`, `story`), `data-size="WxH"` for any other canvas, `data-motion` to animate it, `lang="en"`. Several articles make a carousel.

## The logo

`<span class="mark split"></span>` spreads glyph and SANNA to the corners of a block on top. `<span class="mark"></span>` keeps them together, above the words. Both are 40 px high, so don't resize them. Always write one in the Paper block: a post with no `.mark` gets one by itself at the top of the frame, and on a picture that's a mistake. `data-logo="off"` removes it.

A partner with no logo file:

```html
<div class="lockup" style="position:static; justify-content:flex-start; gap:24px"><span style="font-size:37px; line-height:40px">Cardboard</span><i class="sep" style="height:36px"></i><span class="mark"></span></div>
```

## Words

| Class | Size | For |
|---|---|---|
| `.hero` | 96; `--hero` up to 136 | A sentence alone on a post |
| `.head` | 72; 64 in a `.band` or `.strip`; `--head` to change | The headline |
| `.say` | 50 | A customer's words |
| `.text` | 36 | One line with a headline |
| `.name` | 34, medium | A name |
| `.fine` | 30 | A role, a source |

`<span class="grey line">` starts a grey second line. `<span class="lit">` is the closing words, which turn orange last. `&nbsp;` keeps a number and its unit together, and `<span style="white-space:nowrap">e-postkaos</span>` keeps a hyphenated word whole. A link image sets `.head` to 60 and `.text` to 30 by itself. A hyphenated word can break at its hyphen, so read every line.

## Pictures

- `.pic` and `.art.round` have corners; `style="border-radius:0"` on a `.pic`, or `.art` without `.round`, runs edge to edge.
- `data-pos` says which part of the art shows. Crop tight, and look: a face belongs clear of the edges. `data-dot` sets the dot size; leave it out and the kit uses 4, or 3 behind a card, and goes up until the art fills its box. A larger number zooms in.
- `data-edge="top"` dissolves an edge into the Paper, and is the one exception to the straight line between planes. The hill as a horizon, with the desk centred, placed by hand behind a `.col`: `<div class="art" data-art="hill" data-dot="3" data-pos="60% 100%" data-edge="top" style="left:0; right:0; bottom:0; height:800px"></div>`. Give it at least 600 px, or the dissolve eats the desk.
- `transform:scale(2.6); transform-origin:40% 0` on an `<img>` zooms into a calm part of a photo.
- One colour at a time: `mono-green`, `mono-peach`, `mono-sand` behind a card or cells.
- A photo in dots: `<div class="art round" data-src="https://www.sanna.no/opco/team/truls.webp" data-tone="sepia" style="…"></div>` (`sepia`, `sand`, `green`, `peach`).
- Several pictures as one plane: `<div class="tiles" data-fill style="grid-template-columns:1fr 1fr; grid-template-rows:1fr 1fr">`, with a `.pic` per cell. `data-fill` makes the seams thin and takes away the corners and margins.
- **Across a carousel:** the same art in each frame, edge to edge, at one height, with `data-span="3"` and `data-at="1"`, `"2"`, `"3"`. A swipe walks along one picture. `data-pos` picks the start and height; `data-dot` must make the art wide enough. `examples/karusell-tur.html` passes the desk on its third step. With a block in each frame, place the art by hand at one height (`left:0; right:0; bottom:0; height:860px`) so the frames join, and keep every block shorter.

## Logos

Always with a sentence that says why they're there. On white chips of one size, on art. Up to four, a cell of art each:

```html
<div class="cells" data-fill style="grid-template-columns:1fr 1fr">
  <div class="inset"><div class="art" data-art="meadow-5" data-pos="70% 80%"></div><div class="logo-chip"><img src="…" alt="…" crossorigin="anonymous" style="--h:60px"></div></div>
  …
</div>
```

More than four, on one art:

```html
<div class="inset" data-fill style="border-radius:0"><div class="art" data-art="meadow-6"></div>
  <div style="position:relative; z-index:1; display:grid; grid-template-columns:320px 320px; gap:24px"><div class="logo-chip"><img src="…" alt="…" crossorigin="anonymous" style="--h:44px"></div>…</div></div>
```

Set `--h` per logo, by eye, until they weigh the same. A chip is 320 × 136 and turns a logo dark and neutral, so they read as one set.

## The product: a white card on art

```html
<div class="inset" data-fill style="border-radius:0"><div class="art" data-art="meadow-3"></div>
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

**A card is 65–80 % of the post's width, with art around it, and holds one moment in 2–4 rows.** One card; never several small ones. It only shows the product: for an event's date and place, use words. `data-run` on the inset lets a long one run off the bottom.

```html
<div class="ui-box flag"><span class="ui-icon o" data-icon="receipt"></span><div><p class="ui-text">Last opp kvittering</p><p class="ui-note">Vipps 890 kr</p></div></div>
<div class="bubble me">Kan vi kjøre bonus med lønn i november?</div>
<div class="bubble">Ja, det fikser vi.</div>   <!-- give .app-body display:grid and row-gap -->
<div class="ui-row"><span class="chip">1</span><span class="ui-text">Få et tilbud</span></div>   <!-- a step: nothing is done yet -->
<span class="pill">Ferdig</span> <span class="pill o">Forfaller om 9 dager</span>
```

The orange ones (`.pill.o`, `.ui-box.flag`, `.ui-icon.o`) are the post's orange. Icons, `data-icon`: `bolt`, `dcheck`, `check`, `receipt`, `calendar`.

## A surface on colour

A receipt or a team card stands on art the same way as a product card, under or over a block. `.quote-card` holds a quote on art, though the portrait over a block usually says more. Avoid `.tile.pad` and other flat surfaces, and boxes in boxes.

## A quote

A sepia portrait edge to edge, with the logo and the words in the block below.

```html
<div class="art" data-art="qs-engevik" data-fill data-pos="50% 78%"></div>
<div class="band" style="gap:48px"><span class="mark"></span><div class="words" style="row-gap:40px"><blockquote class="say" style="margin:0"><span class="hang">«</span>First sentence in ink. <span class="grey">The rest in grey»</span></blockquote>
  <div class="who"><p class="name">Mathias Berntzen Engevik</p><p class="fine">COO og gründer, Kvist Solutions</p></div></div></div>
```

`.hang` hangs the opening mark into the margin, so every line starts on the frame. Big type already sits on the frame by its letters: the kit trims its line box and pulls back the first letter. Look at the crop: the whole face, chin included, clear of the band. The quote is whole and verbatim, so choose one short enough for the post instead of cutting a long one.

## A person

A photo as the picture plane, or a team card on art:

```html
<div class="inset" data-fill style="border-radius:0"><div class="art" data-art="panel-1"></div>
  <div class="tc-card" style="width:720px"><div class="tc-photo"><img src="https://www.sanna.no/opco/team/aurora.webp" alt="Aurora" crossorigin="anonymous"></div>
    <div class="tc-name"><div><p>Aurora</p><p>Forretningsutvikling</p></div></div></div></div>
```

The «Statsautorisert» pill only for Truls and Hege. For several people, use `.pic` tiles in a `.tiles` plane and name them in the words.

## The receipt

An itemised list, standing on art and printing up from the bottom edge. Cut below the last words: never let the edge slice a row or a total.

```html
<div class="inset" data-fill style="border-radius:0; place-items:end center"><div class="art" data-art="meadow-1"></div>
<div class="receipt" style="position:relative; z-index:1; width:800px; padding:56px 64px 88px; margin-bottom:-24px">
  <p class="rc-c" style="font-size:32px; letter-spacing:.1em">KVITTERING</p>
  <div class="rc-cut"></div>
  <div class="rc-row"><span>Løpende bokføring</span><i></i><span>inkl.</span></div>
  <div class="rc-cut"></div>
  <div class="rc-row rc-total"><span>TOTALT</span><i></i><span>FASTPRIS</span></div>
</div></div>
```

## Rows and bars

A table on Paper, in a `.col`, pushed to the bottom. Numbers line up by themselves:

```html
<div class="rows push"><div><span>1. termin</span><span>10. april</span></div>…</div>
```

Flat bars take the room left in a `.col`. Set each `<i>` a height, and one `.now` makes it the post's orange:

```html
<div class="bars fill"><div><i style="height:82%"></i><span>Mai</span></div>…<div><i class="now" style="height:82%"></i><span>Okt</span></div></div>
```
