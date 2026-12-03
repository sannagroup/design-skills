# The parts

A slide is a poster: every direct child of a `<section>` is placed by its own `left`, `top` (or `bottom`), `width` and `height`. Inside a placed block things flow, so place one block per group rather than each line. Blocks arrive in the order you write them, words one by one, the orange last: **write no timings.**

```html
<style>.s-proof .rows { display: grid; row-gap: 36px; }</style>
<section class="slide s-proof" data-section="Kundene" aria-label="The sentence the slide says">
  <h2 class="title" style="left:96px; top:192px; width:998px">Ink sentence. <span class="lit line">Orange sentence.</span></h2>
  <div class="rows" style="left:96px; top:420px; width:560px">…</div>
</section>
```

A scope class (`s-proof`) unique in the deck prefixes the slide's own CSS. Use the tokens. On a section: `data-section="Kundene"` names it in the footer, `data-logo="off"` and `data-foot="off"` turn those off, `data-example` adds the «Eksempel» flag, `lang="en"`.

## The opening and the closing

```html
<section class="slide s-cover" data-foot="off" aria-label="…">
  <div style="left:96px; bottom:96px; width:852px; display:flex; flex-direction:column; gap:32px">
    <p class="eyebrow">Salgsmøte · november 2026</p>
    <h1 class="statement">Effektivt regnskap og personlig oppfølging, <span class="lit line">til fastpris</span></h1>
  </div>
  <div class="art" data-art="frame-0" data-pos="50% 70%" style="left:960px; top:0; width:960px; height:1080px"></div>
</section>
```

For a closing, the same block at `bottom:96px` holds the next step as a sentence and, under it, the contact as `.meta` labels over `.feature` values (see `examples/08-closing.html`). For a photo edge to edge, here or anywhere: `<div class="pic bleed" style="…"><img …></div>`.

## Pictures

```html
<div class="art" data-art="panel-green" style="left:…; top:…; width:…; height:…"></div>   <!-- art, always with a size -->
<div class="pic" style="left:…; top:…; width:…; height:…"><img src="https://www.sanna.no/opco/foto/dsc04348-level.webp" alt="…" style="object-position:50% 58%"></div>
```

- Art covers its box and crops to it; `data-pos="50% 70%"` says which part shows (`70%` keeps the grass, `20%` the peaks and sky), `data-zoom="1.3"` crops tighter. `data-edge="top"` (any of top, left, bottom, right) dissolves an edge into the surface. `data-whole` fits a picture inside its box instead (`horizon`).
- Every picture gets the thin inner ring by itself.
- A portrait in Sanna's sepia, as the quote portraits: `<div class="art" data-src="https://www.sanna.no/opco/team/truls.webp" data-tone="sepia" style="…"></div>`. Only for a person.

## The product: tile, inset, white card

```html
<div class="tile" style="left:826px; top:96px; width:998px; height:888px">
  <div class="inset"><div class="art" data-art="panel-meadow" data-pos="50% 70%"></div>
    <div class="app" style="width:640px">
      <div class="app-bar"><span class="app-name"><span data-icon="bolt"></span>Status</span><span class="pill">Ferdig</span></div>
      <div class="app-body">
        <p class="ui-title">Regnskapet er oppdatert</p><p class="ui-sub">Alt er levert for oktober</p>
        <div class="ui-sep"></div>
        <div class="ui-row"><span data-icon="dcheck"></span><span class="ui-text">Bank avstemt</span><span class="ui-note">Ferdig</span></div>
      </div>
    </div>
  </div>
  <div class="cap"><p class="feature">Månedlig oppsummering</p><p class="small">Av hva som har endret seg</p></div>
</div>
```

- An `.inset` holds art and centres its card, which you give a width: about 60–80 % of the inset. Three to five rows, one moment. An `.inset` may also stand alone, without its tile.
- `.bento` holds tiles, insets and photos 8 px apart: `<div class="bento" style="left;top;width;height; grid-template-columns:repeat(3, 1fr)">`.
- `.tile.pad` is a plain card for text. A step: `<span class="chip">01</span>`, a `.feature` and a `.small`.

In a card:

```html
<div class="ui-box flag"><span class="ui-icon o" data-icon="receipt"></span><div><p class="ui-text">Last opp kvittering</p><p class="ui-note">Vipps 890 kr, 21. okt</p></div></div>
<div class="ui-fig"><span class="ui-note">Omsetning</span><b>1&nbsp;284&nbsp;000</b><span class="ui-note">+12&nbsp;%</span></div>
<div class="bubble me">Kan vi kjøre bonus med lønn i november?</div>
<div class="bubble">Ja, det fikser vi.</div>
<span class="pill">Ferdig</span> <span class="pill o">Forfaller om 9 dager</span> <span class="mark">a phrase that matters</span>
```

The orange ones (`.pill.o`, `.ui-box.flag`, `.ui-icon.o`, `.mark`) are the slide's orange. Icons, `data-icon`: `bolt`, `dcheck`, `check`, `receipt`, `calendar`. `.ui-icon.ink` is the dark tile.

## People

```html
<div class="bento" style="left:96px; top:236px; width:1728px; grid-template-columns:repeat(3, 1fr)">
  <figure class="tcard" data-frame="2"><div class="tc-card"><div class="tc-photo"><img src="https://www.sanna.no/opco/team/hege.webp" alt="Hege, statsautorisert regnskapsfører i Sanna"></div>
    <figcaption class="tc-name"><div><p>Hege</p><p>Regnskap</p></div><span class="pill">Statsautorisert</span></figcaption></div></figure>
</div>
```

`data-frame`: `0`, `1`, `2`, `3` (the upright hills), so neighbours differ. Three or fewer in a row. A card is about its width + 90 px tall (the photo is square).

## A quote

A warm `.tile` with `flex-direction:row`: the customer's sepia portrait (`<div class="art" data-art="qs-engevik" style="width:688px; height:860px">`), then their logo, a `.quote` and their name. First sentence in ink, the rest in `.grey`. Hang the opening mark with `<span class="hang">«</span>`.

## Lit words and small things

- `<span class="lit">til fastpris</span>` turns orange last, in a heading or a sentence. Not in a quote or a grey line.
- `<p class="eyebrow" style="…">Jobb i Sanna</p>` gets the dotted bullet.
- `.logos`: `<div class="logos" style="left;top;width; justify-content:center; --logo-h:46px"><img src="…" alt="…"></div>`, in grey.
- `.chart`: `<div class="chart" style="left;top;width;height:300px"><i style="height:40%"></i><i class="ink" style="height:62%"></i><i class="now" style="height:90%"></i></div>`, flat bars, for when the shape is the point. Write your own labels.

## The receipt

An itemised price, once a deck. It prints up from the slide's bottom edge; let it run off.

```html
<div class="receipt" style="left:1072px; top:96px; width:752px; bottom:-40px">
  <p class="rc-c" style="font-size:28px; letter-spacing:.1em">KVITTERING</p>
  <div class="rc-cut"></div>
  <div class="rc-row"><span>Løpende bokføring</span><i></i><span>inkl.</span></div>
  <div class="rc-cut"></div>
  <div class="rc-row rc-total"><span>TOTALT</span><i></i><span>FASTPRIS</span></div>
  <div class="rc-end"></div>
  <p class="rc-c">Ingen overraskelser.</p>
</div>
```

## Catch yourself

| You reach for | Do this instead |
|---|---|
| A big bare number | The number in a sentence or a white card |
| Text on a picture, or a box of text on a photo | Move the words beside it |
| A button or «Les mer» | A sentence saying the next step |
| A logo and footer on a slide that is one sentence | `data-logo="off" data-foot="off"` |
| A smaller font so it fits | Fewer words |
| A dark or tinted slide for contrast | An open slide, a photo, or a warm card on Paper |
| A timing, `data-in` or an animation | Reorder the blocks: order is the choreography |
