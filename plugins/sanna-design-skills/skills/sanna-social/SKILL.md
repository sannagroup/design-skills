---
name: sanna-social
description: "Makes and updates Sanna's social posts in sanna.no's look. LinkedIn by default: LinkedIn-innlegg, feed images, document carousels (karuseller) and link images. When asked, also Instagram, stories, reels, TikTok, X, Facebook or any other platform's format. Stills by default, and animated video (MP4) when asked. Use whenever someone asks for a Sanna post, innlegg or SoMe image, in Norwegian or English: news, funding, customers, quotes, launches, colleagues, jobs, culture, deadlines, tips, events, milestones, greetings. Builds one HTML canvas with ten options in ten truly different directions, with download buttons, and writes captions and alt text. Uses Geist Serif titles with an orange second line, warm Paper, sanna.no's green hills, the lit white product card and real photos of real people. Principles rather than templates: the logo and the words on Paper, pictures that run to the edge or sit framed, generous pacing, nothing squeezed. Claude composes each post itself, and a check judges every post. Needs no other skill."
---

# Sanna on social

**Version 5.0 · 26 November 2026.** Paths are relative to this folder. Write posts to your own working folder. Two defaults: a post is for **LinkedIn** and it is a **still**. Do something else only when asked: see «Platforms» and «Motion».

A post should look as if it came from sanna.no and work as a picture in a feed: a big image, few words, calm type, room to breathe. The kit holds the look and all the motion: sanna.no's colours, Geist Serif titles, the green hills, the lit product card. You find the idea, write the words and decide what goes where. There are no layouts to fill in: the principles below make the result Sanna's, and inside them every post is composed fresh.

## How a post is composed

These are what a great designer would check: layout, pacing, sizes, proportions. Most weak posts fail here, so go through them one by one.

**Tall and square posts stack; only a wide post goes side by side.** Words beside a picture (a Paper column next to a photo) is a horizontal layout: use it only when the person asks for one, or on a wide canvas (a link image, X). On a tall or square post the Paper sits above or below the picture, or the picture is framed under the words.

**Paper and a picture.** A post is Paper and one picture plane. The plane either runs to the edges and meets the Paper in one clean straight line, or sits framed on the Paper in a warm tile, as sanna.no frames its cards. Put the Paper on top when the sentence should be read first, and below when a person or a moment should be seen first.

**The Paper holds the logo and the words.** It hugs them, with the full 64 px frame on every side, and the picture takes whatever is left. The logo stays off the picture.

**One logo size.** The logo is 40 px high on every post, unless someone asks otherwise. In a block on top, the glyph goes in the left corner and SANNA in the right. In a block below, and in a column, glyph and word stay together above the words. Never the glyph or the word alone, and never beside a headline.

**A serif headline, as on sanna.no.** Titles are Geist Serif, 400. The first line is ink, and a second line in orange finishes the thought: that line is the post's one orange moment. If something else on the post is orange, the second line goes grey. Keep titles calm, as the site does: 56 px in a block, 60 for a headline in a column, 84 at most for a headline set big over a framed picture. Bigger reads as shouting on a phone. Then a step down to text at 36. A quote is 46, ink then grey, never orange.

**A picture plane can be many things.** A photo, the hills with one lit white card or receipt on them, a framed photo on Paper, or a grid of pictures. A grid is still one plane: it runs to the edges with thin seams, no margins and no corners.

**Colour comes from pictures.** Whatever needs a background stands on the hills, edge to edge: a product card, a receipt, a logo. No flat tile behind a logo. Up to four logos get a cell of hills each, and more than four share one picture. Either way they sit on white chips of one size, weighed by eye until they match.

**Be bold with the layout.** Every option should look like a different poster, not the same post with a new picture. Reach for: a photo that fills two thirds and the words under it; two companies as one lockup («Sanna × Heist») on a lit card on the hills; a framed photo on Paper with the headline set big above it; a white card straddling the seam between Paper and picture; a mosaic of two teams' faces; a wide picture across a tall post with the headline cutting in under it; a receipt running off the bottom edge. Asymmetry, scale contrast and one decisive crop make a post feel designed. The rules hold everywhere: Paper behind words, one orange moment, nothing squeezed.

**Proportions decide whether a post looks designed.** Balance is the most common failure, so measure it, don't guess:
- **Split by thirds, never halves.** Picture and Paper take about two thirds and one third of the post (or the other way around), never 50/50 and never a sliver. A block on top or below is 28–42 % of the height; under that it looks squeezed, over that the picture loses.
- **One open area, on purpose.** Empty Paper gathers in one place, next to the words it frees, and is never bigger than the words' block twice over. Several medium gaps read as unfinished. On a wide post, the photo is at least 55 % of the width, the column holds the logo at its top and the words at its foot.
- **A card or chip sits on the picture's optical centre:** centred across, a little above the middle. A card is 65–80 % of the picture's width; a logo chip about a third. A small card on a big picture looks lost; scale it up or crop the picture tighter.
- **The headline fills its measure.** In a block it runs across 70–90 % of the width in two or three lines; one long line or a narrow stack of four looks off. Balance the lines (`text-wrap: balance` is on), and check where each breaks.
- **Weights balance across the post.** A heavy photo wants a calm, large block of type; a light picture of hills can take a smaller one. A face or the strongest shape sits on a third, not dead centre, unless the post is symmetrical on purpose.
- **Look at the phone picture and squint.** If one corner is heavy and the opposite empty, or the eye doesn't know where to start, move the seam, resize the card or crop again before anything else.

**Be generous, and don't be afraid.** A cramped post is a more common failure than an empty one. Inside a group, 20–32 px. Between groups, 64 px or more. If two groups feel close, they are too close.

**Nothing shrinks to make room.** If several things compete, show fewer, each at its natural size. The picture gives way before the type does. When the picture is under about a third of the post, cut words or make a carousel.

**A real picture of a real person beats everything.** A named person, a team, the office, the product on the hills. Look at every crop: no reflections across a face, no half-faces at an edge, the whole face clear of the block, and a face on a job post mustn't look like the role is filled.

**One level of box.** A tile holding a picture holding a card holding a panel is boxes in boxes. If you can drop one, drop it.

## Inspiration

posts.design collects strong launch, partnership, hiring, milestone, funding and poster posts from tech companies, sorted by category: https://posts.design/categories (the category pages also come as Markdown, e.g. https://posts.design/categories/partnership.md). Look there for the shape of an idea, then make it in Sanna's parts. What translates:

| Their category | Sanna's way |
|---|---|
| Partnership, integration, a new customer | Their team or founders and their logo first: their photo as the main picture, «A × B» on a lit lockup card, their founders in person cards. The sentence on Paper |
| Launch, feature, product update | The product's lit card on the hills, or across the seam |
| Hiring | A serif headline and the roles as rows on Paper, beside a real photo of the team |
| Milestone, funding | The number in a sentence or a card, never a giant figure; a team photo |
| Poster | One decisive photo crop, big, with a short serif line on Paper |

Never copy a post: no other company's art, type or look. Their dark backgrounds, gradients and giant numbers stay theirs.

## What we don't make

Konstantin took these out on 26 November 2026: don't offer them, even as one of the ten.

- **Words alone on Paper,** with no picture.
- **Drawn objects:** dotted drawings, icons made into pictures.
- **One-colour art:** sepia, sand, green or peach washes of the hills behind a logo. The hills are always in full colour; only a customer's portrait is sepia.

## When a post is awkward

The same rules hold. Don't invent a layout for the odd case, find where it fits:

- **A long quote or headline:** the block grows and the picture shrinks.
- **Many faces:** one seam-only grid, up to twelve. A spare cell gets the hills, never a stretched photo. Past twelve, use a team photo.
- **People who need naming:** in the words, not on the pictures.
- **A table or a list of dates:** rows on Paper, pinned to the bottom, headline on top, and a picture plane above or beside it. Hairlines are allowed here because columns need them.
- **A chart:** lit bars on Paper, without axes or grids, and only if the shape is the point. Otherwise say the number in a sentence.
- **Serious news:** a calm photo of the team, no orange.
- **A partner with no logo file:** their name in Geist 500 beside the logo, with a thin line between them.
- **A small photo** (an avatar off a website): only small, in a card or a chip, never stretched to fill a plane. Ask for a larger one.
- **A carousel:** one layout repeated. Either a new photo per frame, or one wide picture walking across the frames.

## What's in the box

sanna.no's green hills at full resolution, cropped per post · real photos of the team and the office · a customer's sepia portrait and verbatim words · the product's lit white card on the hills · a framed photo in a warm tile · logos on white chips on the hills · a seam-only grid of pictures · rows and lit bars on Paper · a carousel where one picture runs across the frames · the receipt. `references/parts.md` has the markup. `examples/` shows the bar: match the quality and proportions.

## Photos

**Sanna's own photos:** pick any from the shoot, on Frame.io (https://next.frame.io/share/692403b2-5509-4e75-9552-b0f235c71390/1d967042-1e36-4f04-bce5-41b9450c2ccc) or Google Drive (https://drive.google.com/drive/folders/16S8Adx7aZzWxNMHAucMIjFNHX5Z45y0k). The web copies most posts need are on sanna.no under the same file names (`references/assets.md`). Not sure which person fits, or whether someone may be shown? Ask the person to pick a human, and show them two or three candidates.

**A post about another company** (a new customer, a partner, an investor) **is about them, not us.** Every option shows their logo and a real photo of their team or founders; Sanna is the logo in the corner and the second line of the headline. So: ask for a link to their website or LinkedIn page if you don't have one, fetch their logo and look for a team or founder photo there, and use the largest one. A website avatar (about 160 px) only works small, in a person card: if that is all there is, build with it and ask in the same message for a larger team photo, which the person can drop onto the post («Dra et bilde inn på et foto»). Every real person on a post needs their permission. Sanna's own team photos and the hills are supporting cast here, never the main picture.

## Platforms

LinkedIn unless the person names another. The brand and the rules stay the same everywhere; the canvas and the caption change. Recompose for each format, and never stretch or crop a finished post into another.

| Where | Canvas | Markup on the `article` |
|---|---|---|
| LinkedIn feed (default), Instagram or Facebook feed | 1080 × 1350 | nothing |
| Any feed, square | 1080 × 1080 | `data-format="square"` |
| LinkedIn link image | 1200 × 627 | `data-format="landscape"` |
| Instagram or Facebook story, reel, TikTok, YouTube Shorts | 1080 × 1920 | `data-format="story"` |
| Facebook link image | 1200 × 630 | `data-format="landscape" data-size="1200x630"` |
| X | 1600 × 900 | `data-format="landscape" data-size="1600x900"` |
| YouTube thumbnail | 1280 × 720 | `data-format="landscape" data-size="1280x720"` |
| Anything else | as the platform asks | the nearest format plus `data-size="WxH"` |

Platforms change their sizes, so check the current one when it matters, and ask if the placement is unclear.

- **Story or reel:** the app covers the top and bottom, so the kit keeps the words 250 px from the top and 340 px from the bottom, and the picture still runs to the edges. A reel or TikTok also covers the right side, so keep words about 120 px clear of it.
- **Carousel:** a LinkedIn carousel is uploaded as the PDF. On Instagram it is a PNG per frame.
- **Caption:** Instagram has no links in captions, so write «lenke i bio». Write for the platform, and use the accounts in `references/facts.md`.

## Motion

A still, unless the person asks for animation, video or motion. Then put `data-motion` on the `article`. The post plays when it comes into view, and the canvas adds «Spill av» and MP4 buttons.

The kit holds all the motion, so don't write your own: the hills and photos settle into place, ticks land, an answer arrives in a card, bars grow, a receipt prints, words warm from brown to ink, and the orange line lands last. Choose a post with something to move, as a photo and words alone barely change.

The MP4 is H.264 at 30 fps with no sound, and lasts at least 6 seconds, holding the end. A carousel plays its frames in turn. The headline stands from the first frame and the last frame is the finished post, because a feed shows both without sound. Look at the moments in between as well: `node scripts/render.mjs post.html --frames 400,900,1600`.

## What you deliver

- **One HTML canvas with ten options,** each with its name and its own download buttons. **Ten truly different directions,** unless someone asks for another number: each a different idea, with its own words, its own picture and its own layout. Not ten crops of one post: if two options could swap headlines, or share a layout family below, one of them is not a direction. Put the one you recommend first and say why in a line.
- **Use ten layout families, one each.** Pick from: a framed photo on Paper under a big headline · Paper on top, photo below · photo on top, Paper below · a lit product card on the hills · a card across the seam · a two-company lockup on the hills · a person card · a seam-only grid of faces · a customer's sepia portrait with their words · a receipt running off the bottom · rows or dates on Paper under a picture · the horizon picture whole on Paper · lit bars on Paper. Mix the picture too: real photos in at least four, the hills in at least three.
- **Then wait for the pick.** Polish, extra formats, carousel frames and motion come after the person chooses a direction. When someone asks for more options, keep the ones they name and make the rest new directions. Skip the ten when changing an existing post or when the direction is already chosen.
- **In your reply:** a caption for each option, written for its platform (or the person's own text, if they gave one), a short first-person version for whoever shares it, the alt text, and a list of what to confirm.

## Make a post

1. Read `references/parts.md` and `references/facts.md`, and look at `examples/`.
2. Ask for missing facts in one message: for a post about another company, its link (see «Photos»). If nobody can answer, assume, build, and list every assumption.
3. Write 14–16 ideas in a line each, drop the obvious ones, and keep the ten that differ most in idea, words, picture and layout family. The idea stops the thumb, not the styling: a named person, a customer's words, the product saying «Ferdig». If a competitor could sign the sentence, write another.
4. Write one fragment per option, one `<article class="post p-name" aria-label="…">` per frame. Build and render:
   ```
   python3 scripts/assemble.py bytte.html --option "Name=a.html" --option "Name=b.html" --option "Name=c.html"
   node scripts/render.mjs bytte.html
   ```
   One `--option` per option, ten by default. `--force` overwrites when you rebuild from fragments. For each post the render writes `-phone.jpg` (as a phone shows it) and `.png`. It starts its own browser: if the person would rather you didn't, open the page in their browser and look there.
5. **Look at the phone picture first,** then the full size, as a design lead who wants to reject it. Go through «How a post is composed» one by one. Is anything squeezed? Is everything on the frame? Go through «Proportions» on each post. Do two options look alike? Fix every ✗, weigh every «consider», render again. Don't say it is done if you did not look.
6. Add a photo you were given last: `python3 scripts/assemble.py --edit bytte.html --photo dsc04478=team.jpg`. Deliver all ten, ask which direction to keep, and wait before polishing.

## The brand

- **Warm Paper, tokens only.** No dark posts, glow, scrims or shadows of your own. The pictures bring the colour; the kit's lit cards carry their own soft light, and nothing else has a gradient.
- **No words or logos on a picture.** Words and Sanna's logo go on the Paper, and other companies' logos on a white chip. A white card on the hills may hold words.
- **The hills are full colour and full resolution.** Crop tight with `data-pos` and `data-zoom`: a whole wide scene turns small on a phone. Use only the art and photos in `references/assets.md` and the company's own pictures. No stock, no new AI images, no emoji, no icon packs, no drawings.
- **At most one orange moment, landing last.** Usually the headline's second line; otherwise a pill, a flagged row or one bar. A quote never has one.
- **The news goes in ink.** The orange or grey line finishes or qualifies it. Small text is `--body` or `--fine`.
- **Numbers live in a sentence or a product card,** never as a giant figure.
- **A post is a picture.** No buttons, links, arrows, URLs, QR codes or hashtags on it.
- **A tick means done.** For steps or anything still ahead, use a number or a date.
- **Geist Serif for titles and quotes, Geist 400 and 500 for the rest.** No italics; sentence case except a receipt's printed words. Geist Mono only on the receipt.
- **Real facts, real people, verbatim quotes.** Every figure from `references/facts.md` or the brief, else listed to confirm. Don't claim more than the facts say. Real photos only under real names, with permission. A quote is whole and verbatim.

## Tokens and canvases

`--ground` #FCFAF4 the post · `--paper` #FCFAF4 · `--card` #F2EDE3 · `--inset` #E8E0D2 · `--line` #E4DCCD · `--ink` #2F1602 never black · `--body` #5E4F44 · `--grey` #9C8F84 · `--fine` #76675C · `--orange` #FF5A00 «Ember» · `--orange-deep` #AD3809 (orange text on a tint) · `--green` #9EAB29 · `--olive` #5D6611.

Frame 64, and 44 on a wide post. A carousel has 2–5 frames. «Platforms» has the canvases.

## Writing

Claims, not labels: «Regnskapsførerne våre jobber fire dager i uka.», not «Nyhet: firedagersuke». Short, concrete and warm, like sanna.no: sentence case, «guillemets», no exclamation marks, bokmål by default; English is rewritten, not translated. The image carries the news, the caption the detail. A caption has a first line that works alone, before «…se mer», then 2–4 short paragraphs and the link on its own line, with real people and companies tagged and three hashtags at most. When the person gives their own caption, use it as it is and only suggest changes. Alt text is written fresh and includes every word on the post. Advice beyond the brief goes to an accountant to approve.

## Changing a post

Edit the file in place, change only what was asked, and run `python3 scripts/assemble.py --edit post.html` if you named new art. If someone asks for a bigger logo, a sentence on a photo, a dark post or smaller text so it fits, offer what the brand does instead. A post from an older version has the old look (dotted art, Geist titles): rebuild it, keeping its copy and facts.

## Viewing and posting

Open the file in Chrome, Edge, Safari or Dia. M shows phone size, + and − zoom. PNG for an image; PDF for a LinkedIn carousel; MP4 for an animated post. Paste the alt text into LinkedIn's alt text field. `render.mjs` needs Node 22 and an installed Chrome, Edge, Brave or Chromium (`$CHROME` chooses one); with no browser, ask for a screenshot.

## Files

`references/parts.md` the markup · `references/facts.md` facts and copy · `references/assets.md` pictures · `examples/` the bar (`assemble.py --list`) · `assets/` kit, art, fonts · `scripts/` `assemble.py`, `render.mjs`, `post-check.js`. Run scripts, don't read them.
