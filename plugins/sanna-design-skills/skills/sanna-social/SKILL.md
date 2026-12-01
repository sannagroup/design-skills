---
name: sanna-social
description: "Makes Sanna's social posts in sanna.no's look: LinkedIn by default (LinkedIn-innlegg, feed images, carousels), and Instagram, stories, X or Facebook when asked. Use whenever someone asks for a Sanna post, innlegg or SoMe image, in Norwegian or English: events, partnerships, new customers, hiring, launches, milestones, customer quotes, team and culture, tips, deadlines, greetings. One simple system: Paper, a logo row, a two-line Geist Serif headline (ink, then orange) and one framed window, in three layouts: the headline over the window; Trappa, where the window steps round a headline set at the foot; and Småstein, a big headline with pebbles of the hills in it. The window holds a real photo, sanna.no's green hills with one lit Sanna card on them, icon tiles filled with the art, people with their names, a number filled with the hills, or a partner's logo. Builds a board of four options, each in 4:5, 1:1, 16:9 and story, with PNG downloads, and writes captions and alt text. Needs no other skill."
---

# Sanna on social

**Version 7.1 · 1 December 2026.** Paths are relative to this folder. Write your files in your own working folder.

One system, held the same in every post. That is what makes a feed look like one brand: not a new idea every time, but the same frame, the same type, the same few windows and three layouts, used with good words and good pictures. The kit sets every size, colour and margin. You choose the window, write the words and pick the picture.

## The system

**By default, a post is Paper with a header over one window.**

```
┌──────────────────────────────┐
│ ⚡SANNA [× partner]          │  the logo row, 40 px high
│                              │
│ The news, in ink.            │  the headline: Geist Serif 64
│ The second line, in orange.  │
│ ╭──────────────────────────╮ │
│ │                          │ │  the window: a framed picture,
│ │   photo · card on the    │ │  about two thirds of the post
│ │   hills · tiles · people │ │
│ │   · a number · a logo    │ │
│ ╰──────────────────────────╯ │
└──────────────────────────────┘
```

It is sanna.no, made into a post. The site is warm Paper, a two-line serif heading over a framed picture, colour only from the pictures, and the lit white product card standing on the green hills. The post does exactly that, and nothing more.

### Three layouts

The stack above is the default. Two layouts let the words and the picture share one form instead; each is one `data-layout` on the `<article>`, with the same parts and the same rules, and the kit lays it out in every format.

| Layout | What it is | Use it for |
|---|---|---|
| **The stack** (no `data-layout`) | The header over one window | Anything; every window works here |
| **Trappa** (`data-layout="rag"`) | The headline stands in the bottom-left corner; the window comes down beside it and steps once where the thought changes. A frame, not a mask: photos and the logo stay sharp | A photo of people or a place, or a customer's logo: hiring, team, funding, a new customer |
| **Småstein** (`data-layout="pebbles"`) | No window. The headline as big as the post allows, with one or two pebbles of the blurred hills set in it as words, and an optional line of facts at the foot | Words that carry the post on their own: thanks, a milestone, a value, what's included |

Trappa holds a photo, the hills or a logo, never a card, tiles, people or a number. Pick a photo whose faces sit top or right: the headline covers the bottom-left corner. Småstein's pebbles hold the hills only, always `-soft`, never a face. **The four options on a board can mix layouts:** a stack with a card, a Trappa with a photo and a Småstein make a better set than four stacks.

## Why it looks like Sanna

What sanna.no does, and what the post keeps from it:

| On sanna.no | On a post |
|---|---|
| Warm Paper `#FCFAF4`, never white, never dark | The ground of every post |
| Headings in Geist Serif 400, sentence case, tight; the hero's last words in orange | The headline: line one ink, line two orange. The post's only orange |
| Colour comes only from pictures: the hills, the photos | No coloured shapes, no gradients, no dark posts |
| Pictures framed with rounded corners and a 10 % black hairline inside the edge | The window |
| The lit white card on the hills (Rutinearbeid, Meldinger, Fakturaer) | The card: an event, a role, a partner, a message |
| «Alt som er inkludert»: white tiles in a warm tray, each icon a window onto the art | The tiles |
| The team carousel: a photo with the name and role under it | The people |
| «01 02 03»: numbers filled with the hills | The number |

## The grid and the type

The kit draws all of this. Know it so you can judge the result.

| | 4:5 · 1080 × 1350 (default) | 1:1 · 1080 × 1080 | 16:9 · 1920 × 1080 | Story · 1080 × 1920 |
|---|---|---|---|---|
| Layout | header over window | header over a shorter window | header left (40 %), window right | header from 250 px, window below |
| Margin | 64 all round | 64 | 86 | 66; words stay 340 clear of the bottom |

| Role | Font | Size (4:5) | Colour |
|---|---|---|---|
| Headline | Geist Serif 400, −2 % tracking, 1.06 leading | 64 | ink, then orange |
| A quote as headline | Geist Serif 400 | 54 | ink, then grey |
| Card or tile title | Geist 500, −3 % | 40 · 36 | ink, then grey |
| Text in a card | Geist 400 | 30 | ink; times and meta in grey |
| Logo row | the glyph and SANNA | 40 high | ink; a partner's logo in its own colours |

Nothing in between, nothing smaller than 24. Five sizes in all, and a post uses three or four of them. Nothing goes top right: no label or tag, because the headline says what the post is.

**Colours:** Paper `#FCFAF4` · tray `#F2EDE3` · ink `#2F1602` (never black) · body `#5E4F44` · grey `#9C8F84` · orange `#FF5A00` «Ember», once per post · green `#9EAB29` only in a card's status pill.

## The six windows

Pick one per post. `references/markup.md` has the markup for each; `examples/` has one finished post each.

| Window | What it is | Best for |
|---|---|---|
| **Photo** | A real photo, framed. Or `bleed`: off the sides and bottom, for a photo of people that should lead | Team, culture, an event that happened, a welcome, hiring, a quote (the customer's sepia portrait) |
| **Card on the hills** | sanna.no's lit white card on the green hills: a bar (what it is, and a status pill), a title in two tones, up to three rows with icons, or two messages, or two logos | An event (when, where, who), a role, a launch, a partner or new customer (the lockup card), «your own accountant» (a message) |
| **Tiles** | Two to four white tiles in a warm tray, each with an icon filled with the hills and a short title | What's included, what a partnership brings, a programme, three tips |
| **People** | One or two people, photo and name under it, in a warm tray | A new colleague, the speakers, the accountants |
| **Number** | One number filled with the hills, in a warm tray, with a short caption | A milestone, funding, a result |
| **Logo** | A partner's or customer's logo alone, big, in a warm tray. Sanna stays alone in the logo row | A partnership, a new customer |

**One window, one thing in it.** One card on the hills, not two; one photo, not a grid. If a post needs more, it is a caption or a carousel.

### Occasion → window

| The post is about | Do this (four options: start here) |
|---|---|
| **An event** (seminar, meetup, frokost, webinar) | Card: bar «Arrangement», pill «Gratis» or «Påmelding åpen», title, rows for date and time, place, who. · Photo from an earlier event (`event-*`). · People: the speakers. · Tiles: the programme |
| **A partnership** | Logo: theirs, big, in the tray. · Card: lockup, SANNA × theirs. · Logo row with theirs and a photo of the two teams. · Tiles: what it means for customers. · Photo of their team, if they send one |
| **A new customer** | Logo: theirs, big, in the tray. · Trappa with their logo. · Card: lockup, bar «Ny kunde». · Logo row with theirs and their team's photo (ask for it). · A quote from them, if they have given one |
| **Hiring** | Photo of the place or a colleague, the role in the headline so it reads as a job at a glance. · Trappa with that photo. · Card: the role, rows for what you get. · People: who they'll work with |
| **A launch or a feature** | Card: the product, as on sanna.no (a status pill, rows with green ticks). · Tiles: what it does |
| **A milestone or funding** | Number. · Photo of the whole team, or Trappa with it. · Småstein: the thanks, the number in the line of facts. · Card: the number in a sentence |
| **Team and culture** | Photo, often bleed. · Trappa with a photo. · People. · Småstein for a value («Alle ansatte er medeiere») |
| **A customer's words** | Photo of their sepia portrait (`qs-*`), the quote as the headline |
| **Tips, deadlines, knowledge** | Tiles. · Småstein for what's included, the items in the line of facts. · Card: the deadline as a row with a date |
| **A greeting** (jul, sommer) | Photo of the team, or the hills alone with no card: then the headline carries it. · Småstein for a thank-you |

**A post that is two things** (a partnership marked with an event, a launch with a customer) leads with what people should do or know first, usually the event card, and puts the other in the logo row (`data-with`) or the second line. Two windows never share a post.

## Pictures

**Photos** are Sanna's own, from the shoot: `references/photos.md` lists every one in `assets/photos/` with what it shows and how to crop it. The whole shoot is on Frame.io (https://next.frame.io/share/692403b2-5509-4e75-9552-b0f235c71390/1d967042-1e36-4f04-bce5-41b9450c2ccc). A photo someone sends goes next to your fragment and is named with its extension (`data-photo="team.jpg"`).

- **The people in the picture are the people the words name.** Sanna's team only with words that say it's us. A post about another company shows their logo, and their people when they send a photo.
- **Look at every crop:** faces whole and clear, eyes in the upper third, no half-face at an edge. Move it with `data-pos="50% 30%"` (x y) and `data-zoom="1.2"`.
- **Each photo once in a set** of options.
- Every real person on a post needs their permission. Never a real photo under an invented name.

**The hills** are sanna.no's own illustrations, in `assets/art/`. They read greenest low in the picture: `panel-meadow`, `panel-green` and `frame-1` at `data-pos="50% 85%"`. A card stands on the horizon or on the grass, never in empty sky. **A picture inside a mask is always blurred:** the number, the tile icons and Småstein's pebbles are filled with the `-soft` copies, so the shape reads first and the picture only as colour. The build rejects a sharp one there.

**Logos** are in `assets/logos/` in their own colours (Sanna's customers and the accounting systems). For a new partner, fetch the colour logo from their website, save it next to the fragment and use `data-with="their.svg"`; if you can't find it, ask for it. Never draw one.

## Writing

**The headline is two lines of thought.** Line one is the news, in ink, as a claim. Line two, in orange, finishes or warms it. Each a short sentence or a phrase of about 30 characters (one line of a 4:5 post): 60 characters and 12 words in all is right, and three lines on the post is the most it should take. The build counts them.

- «Vi liker å jobbe sammen. *Nå også med Tripletex.*»
- «Frokost om årsoppgjøret. *Velkommen til oss på Vulkan.*»
- «Regnskapsfører i Oslo. *Firedagersuke med full lønn.*»
- «Over 2 000 selskapsbyggere har valgt Sanna. *Takk for tilliten.*»

Not a label («Nyhet: partnerskap»), not a pitch, no exclamation marks. Sentence case, «guillemets», dates as «torsdag 10. desember», times as «kl. 08.30». Bokmål by default; English is rewritten, not translated.

**Everything else goes in the caption.** The card holds only the facts someone needs at a glance (when, where, what), 30 words at most. No links, URLs, hashtags, prices or buttons on the image.

**Every post is good news.** It welcomes, celebrates or gives. No fear, threat or pressure in words or pictures, and no pun on someone's trade.

**Facts** come from the brief or `references/facts.md`. Anything else goes on the list to confirm. Customer quotes are verbatim.

**Captions:** a first line that works alone (before «…se mer»), two or three short paragraphs, the link on its own line, people and companies tagged, three hashtags at most. If the person gave their own caption, use it and only suggest changes. Alt text holds every word on the post, plus what the picture shows (the `aria-label` on the article is the alt text).

## Make a post

1. **Read** `references/markup.md`, `references/facts.md` and `references/photos.md`, and look at `examples/` (`python3 scripts/build.py --list`).
2. **Ask once, in one message,** for what is missing: for an event, the date, time and place; for a partner or customer, a link to their website (for the logo) and a photo of their team. **Check every date's weekday** against the calendar: a brief's «tirsdag 13. januar» is often wrong, and then the post is wrong. If nobody can answer, assume, build, and list every assumption, the date first.
3. **Write four options.** Each uses a different window, a different picture and its own headline, from «Occasion → window»; mix the layouts. Put the one you recommend first. One fragment per option: one `<article class="post">`, or two to five for a carousel.
4. **Build** every option in every format:
   ```
   python3 scripts/build.py frokost.html --title "Frokost om årsoppgjøret" --option "Kortet=a.html" --option "Folkene=b.html" --option "Programmet=c.html" --option "Fra sist=d.html"
   ```
   Add `--formats portrait,square,wide,story` for a story too. Fix every ✗ it prints.
5. **Look**, as a design lead who wants to send it back: `node scripts/render.mjs frokost.html` writes every post as a PNG and the board as a sheet, and prints what the layout check finds. (No browser? Ask the person to open the file and send a screenshot.) Open the sheet first, then each 4:5 post, then the other formats. For each, one line on each of these:
   - **The headline** says the news in a glance, in two lines of thought; it breaks well; nothing reads as a pitch or a label.
   - **The window** is the right picture for these words, cropped well (faces whole), and one thing in it.
   - **The card** (if any) has only what someone needs at a glance; it stands on the horizon or the grass.
   - **The layout** (Trappa or Småstein): no face under the headline's corner; the pebbles read as words, not as holes.
   - **The set:** four different windows, four different pictures, no headline used twice.
   Fix, build and look again. Don't say it is done if you did not look. If nothing can render here, say so plainly in the reply, keep every headline within the build's limits, and ask the person to open the board and check the 16:9 and story formats first: they are the tightest.
6. **Deliver:** the board, which option you recommend and why in one line, a caption for each option, the alt text, and what to confirm (facts, permissions, logos). Then wait for the pick. A picked post may get a carousel, other formats or small changes; the system stays the same.

The board shows the options side by side with a switch for 4:5, 1:1, 16:9 and story. Click one to pick it; «Last ned PNG» downloads it in the format on screen, «Alle formater» in all of them. Nothing is posted before Konstantin has confirmed the words and the picture: the board says so.

## Changing a post

Edit the fragment, build again, look again. If someone asks for a bigger logo, words on a photo, a dark post, a second orange or smaller text so more fits, offer what the system does instead: fewer words, a caption, a carousel. If they still want it, that is a design decision for Konstantin. A post from an older version of this skill: rebuild it in this system, keeping its words and facts.

## Platforms

LinkedIn unless the person names another. 4:5 is the default for every feed (LinkedIn, Instagram, Facebook); 1:1 where a square is asked for; 16:9 for X, YouTube, a link image or a screen; story for Instagram and Facebook stories, reels and TikTok. A LinkedIn carousel is uploaded as a PDF of its frames; on Instagram, a PNG per frame. Instagram captions can't hold links: write «lenke i bio». Accounts are in `references/facts.md`.

## Files

`references/markup.md` the parts · `references/photos.md` the photos and art · `references/facts.md` facts and approved copy · `examples/` one finished post per window and layout · `assets/` the kit (`kit.css`, `kit.js`, `board.html`), photos, art, logos, fonts · `scripts/build.py` builds the board · `scripts/render.mjs` renders and checks it. Run the scripts; you don't need to read them.
