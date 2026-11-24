---
name: sanna-social
description: "Makes and updates Sanna's social posts in sanna.no's look. LinkedIn by default: LinkedIn-innlegg, feed images, document carousels (karuseller) and link images. When asked, also Instagram, stories, reels, TikTok, X, Facebook or any other platform's format. Stills by default, and animated video (MP4) when asked. Use whenever someone asks for a Sanna post, innlegg or SoMe image, in Norwegian or English: news, funding, customers, quotes, launches, colleagues, jobs, culture, deadlines, tips, events, milestones, greetings. Builds one HTML canvas showing every option, with download buttons, and writes captions and alt text. Uses Geist, warm Paper, one orange, dithered art, the white product card and real photos. Principles rather than templates: two calm planes, the logo and the words on Paper, pictures edge to edge, generous pacing, nothing squeezed. Claude composes each post itself, and a check judges every post. Needs no other skill."
---

# Sanna on social

**Version 4.1 · 24 November 2026.** Paths are relative to this folder. Write posts to your own working folder. Two defaults: a post is for **LinkedIn** and it is a **still**. Do something else only when asked: see «Platforms» and «Motion».

A post should look as if it came from sanna.no and work as a picture in a feed: a big image, few words, calm type, room to breathe. The kit holds the look and all the motion. You find the idea, write the words and decide what goes where. There are no layouts to fill in: the principles below make the result Sanna's, and inside them every post is composed fresh.

## How a post is composed

These are what a great designer would check: layout, pacing, sizes, proportions. Most weak posts fail here, so go through them one by one.

**Two planes.** Most posts are Paper and one picture, stacked, edge to edge, meeting in one clean straight line. Nothing floats and nothing is rounded on a margin. That is the whole look: calm, with no decoration, and the picture does the talking. Put the Paper on top when the sentence should be read first, and below when a person or a moment should be seen first.

**The Paper block holds the logo and the words.** It hugs them, with the full 64 px frame on every side, and the picture takes whatever is left. The logo stays off the picture.

**One logo size.** The logo is 40 px high on every post, unless someone asks otherwise. In a block on top, the glyph goes in the left corner and SANNA in the right. In a block below, and in a wide post's column, glyph and word stay together above the words. Never the glyph or the word alone, and never beside a headline.

**A calm headline.** 64 px in a block: ink first, then a grey second line that finishes the thought. Going bigger is for words alone. Then a big step down to text at 36. A quote is 50.

**A picture plane can be many things.** A photo, the art with one white card or receipt on it, or a grid of pictures. A grid is still one plane: it runs to the edges with thin seams, no margins and no corners.

**Colour comes from images.** Whatever needs a background stands on the art, edge to edge: a product card, a receipt, a logo. No flat tile behind a logo. Up to four logos get a cell of art each, and more than four share one art. Either way they sit on white chips of one size, weighed by eye until they match.

**Composition follows the canvas.** Tall and square posts stack. Only a wide post goes side by side: a column of words, and the picture running off the top, right and bottom.

**Words alone are a real option.** With no good picture, or with news that shouldn't be dressed up, leave the post as Paper: logo pinned to the top, words pinned to the bottom, and open space between them. One big open area looks intended, several middling gaps look unresolved.

**Be generous, and don't be afraid.** A cramped post is a more common failure than an empty one. Inside a group, 20–32 px. Between groups, 64 px or more. If two groups feel close, they are too close.

**Nothing shrinks to make room.** If several things compete, show fewer, each at its natural size. The picture gives way before the type does. When the picture is under about a third of the post, cut words or make a carousel.

**A real picture beats a drawing.** Reach for a real person, a real place, the product or the art first. A drawn object is for when the object itself is the idea: rare, and never a default. Look at every crop: no reflections across a face, no half-faces at an edge, the whole face clear of the block, and a face on a job post mustn't look like the role is filled.

**One level of box.** A tile holding a picture holding a card holding a panel is boxes in boxes. If you can drop one, drop it.

**Repeat the system, not the post.** Range comes from what's in the planes and where the block sits, not from new layouts: a block on top or below; a photo, art with a card, or a grid; words alone; a wide post. Across the ten options, use every kind of picture plane and both block positions, and never put two options that share both side by side.

## When a post is awkward

The same rules hold. Don't invent a layout for the odd case, find where it fits:

- **A long quote or headline:** the block grows and the picture shrinks.
- **Many faces:** one seam-only grid, up to twelve. A spare cell gets art, never a stretched photo. Past twelve, use a team photo.
- **People who need naming:** in the words, not on the pictures.
- **A table or a list of dates:** rows on Paper, pinned to the bottom, headline on top. Hairlines are allowed here because columns need them.
- **A chart:** flat bars on Paper, without axes or grids, and only if the shape is the point. Otherwise say the number in a sentence.
- **Serious news:** words alone, with no picture and no orange.
- **A partner with no logo file:** their name in Geist 500 beside the logo, with a thin line between them.
- **A greeting:** one big word in the block is enough, over quiet one-colour art.
- **A carousel:** one layout repeated. Either a new photo per frame, or one picture walking across the frames. For a walk, keep every block shorter than the height the art starts at. The hill reaches the desk by the third frame, so a four-step walk passes it.

## What's in the box

Real photos of the team and the office · the painted hill and meadow in hard dots, or rising out of the Paper as a horizon · one Sanna colour at a time (`mono-green`, `mono-peach`, `mono-sand`) · the product's white card on art · a customer's sepia portrait and verbatim words · logos on white chips on art · a seam-only grid of pictures · rows and flat bars on Paper · a carousel where one picture runs across the frames · the receipt · a drawn object. `references/parts.md` has the markup. `examples/` shows the bar: match the quality and proportions.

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

Platforms change their sizes, so check the current one when it matters, and ask if the placement is unclear. A wide canvas goes side by side, with the column's width and the picture's `left` set to suit it.

- **Story or reel:** the app covers the top and bottom, so the kit keeps the words 250 px from the top and 340 px from the bottom, and the picture still runs to the edges. A reel or TikTok also covers the right side, so keep words about 120 px clear of it.
- **Carousel:** a LinkedIn carousel is uploaded as the PDF. On Instagram it is a PNG per frame.
- **Caption:** Instagram has no links in captions, so write «lenke i bio». Write for the platform, and use the accounts in `references/facts.md`.

## Motion

A still, unless the person asks for animation, video or motion. Then put `data-motion` on the `article`. The post plays when it comes into view, and the canvas adds «Spill av» and MP4 buttons. Add it to the frames that should move; nothing else in the post changes.

The kit holds all the motion, so don't write your own: the art develops dot by dot, a photo settles, ticks land, an answer arrives in a card, bars grow, a receipt prints, and words warm from brown to ink. Choose a post with something to move, as a photo and words alone barely change.

The MP4 is H.264 at 30 fps with no sound, and lasts at least 6 seconds, holding the end. A carousel plays its frames in turn. The headline stands from the first frame and the last frame is the finished post, because a feed shows both without sound. Look at the moments in between as well: `node scripts/render.mjs post.html --frames 400,900,1600`.

## What you deliver

- **One HTML canvas with every option on it,** each with its name and its own download buttons, so all of them can be seen at once. **Ten options in ten different directions,** unless someone asks for another number: each a different idea, with its own words and its own picture, not one post in ten layouts. Put the one you recommend first and say why in a line.
- **Then wait for the pick.** Polish, extra formats, carousel frames and motion come after the person chooses a direction. Why: the first idea is rarely the best, and choosing from ten real posts is faster than reworking a finished one. When someone asks for more options, keep the ones they name and make the rest new directions. Skip the ten when changing an existing post or when the direction is already chosen.
- **In your reply:** a caption for each option, written for its platform, a short first-person version for whoever shares it, the alt text, and a list of what to confirm.

## Make a post

1. Read `references/parts.md` and `references/facts.md`, and look at `examples/`.
2. Ask for missing facts in one message. If nobody can answer, assume, build, and list every assumption.
3. Write 14–16 ideas in a line each, drop the first obvious ones, and keep the ten that differ most in idea, words and picture. The idea stops the thumb, not the styling: a named person, a customer's words, the product saying «Ferdig». If a competitor could sign the sentence, write another.
4. Write one fragment per option, one `<article class="post p-name" aria-label="…">` per frame. Build and render:
   ```
   python3 scripts/assemble.py bytte.html --option "Name=a.html" --option "Name=b.html" --option "Name=c.html"
   node scripts/render.mjs bytte.html
   ```
   One `--option` per option, ten by default. `--force` overwrites when you rebuild from fragments. For each post the render writes `-phone.jpg` (as a phone shows it) and `.png`. It starts its own browser: if the person would rather you didn't, open the page in their browser and look there.
5. **Look at the phone picture first,** then the full size, as a design lead who wants to reject it. Go through «How a post is composed» one by one. Is anything squeezed? Is everything on the frame? Do the options look alike? Fix every ✗, weigh every «consider», render again. Don't say it is done if you did not look.
6. Add the person's photo last: `python3 scripts/assemble.py --edit bytte.html --photo dsc04478=team.jpg`. Deliver all ten, ask which direction to keep, and wait before polishing.

## The brand

- **Warm Paper and flat colour, tokens only.** No dark posts, gradients, glow, scrims or shadows of your own. The art and the photos bring the colour.
- **No words or logos on a picture.** Words and Sanna's logo go on the Paper, and other companies' logos on a white chip. A white card on art may hold words.
- **Art never moves or scales.** It develops dot by dot, and the kit keeps every dot hard. Crop tight with `data-pos`: a whole scene turns to mush on a phone. Use only the art and photos in `references/assets.md`. No stock, no new AI images, no emoji, no icon packs.
- **At most one orange moment, landing last.** It marks, it never fills: closing words in a headline, a pill, a flagged row. Many posts have none, and a quote never has one. If a big desk fills the picture it is already the orange.
- **The news goes in ink.** Grey is the second voice: it finishes or qualifies, and only at large sizes. Small text is `--body` or `--fine`.
- **Numbers live in a sentence or a product card,** never as a giant figure.
- **A post is a picture.** No buttons, links, arrows, URLs, QR codes or hashtags on it.
- **A tick means done.** For steps or anything still ahead, use a number or a date.
- **Geist, 400 and 500.** No italics; sentence case except a receipt's printed words. Geist Mono only on the receipt.
- **Real facts, real people, verbatim quotes.** Every figure from `references/facts.md` or the brief, else listed to confirm. Don't claim more than the facts say: «fire dager i uka» doesn't say which day is free. Real photos only under real names, with permission. A quote is whole and verbatim.

## Tokens and canvases

`--ground` #FBF8F0 the post · `--paper` #FBF8F0 · `--card` #F2EDE3 · `--inset` #E8E0D2 · `--line` #E4DCCD · `--ink` #2F1602 never black · `--body` #5E4F44 · `--grey` #9C8F84 · `--fine` #76675C · `--orange` #FF692E · `--orange-deep` #D24F17 · `--green` #9EAB29 · `--olive` #5D6611.

Frame 64, and 44 on a wide post. A carousel has 2–5 frames. «Platforms» has the canvases.

## Writing

Claims, not labels: «Regnskapsførerne våre jobber fire dager i uka.», not «Nyhet: firedagersuke». Short, concrete and warm, like sanna.no: sentence case, «guillemets», no exclamation marks, bokmål by default; English is rewritten, not translated. The image carries the news, the caption the detail. A caption has a first line that works alone, before «…se mer», then 2–4 short paragraphs and the link on its own line, with real people and companies tagged and three hashtags at most. Alt text is written fresh and includes every word on the post. Advice beyond the brief goes to an accountant to approve.

## Changing a post

Edit the file in place, change only what was asked, and run `python3 scripts/assemble.py --edit post.html` if you named new art. If someone asks for a bigger logo, a sentence on a photo, a dark post or smaller text so it fits, offer what the brand does instead. A post from an older version has the old look: rebuild it, keeping its copy and facts.

## Viewing and posting

Open the file in Chrome, Edge, Safari or Dia. M shows phone size, + and − zoom. PNG for an image; PDF for a LinkedIn carousel; MP4 for an animated post. Paste the alt text into LinkedIn's alt text field. `render.mjs` needs Node 22 and an installed Chrome, Edge, Brave or Chromium (`$CHROME` chooses one); with no browser, ask for a screenshot.

## Files

`references/parts.md` the markup · `references/facts.md` facts and copy · `references/assets.md` pictures · `references/drawing.md` drawing an object · `examples/` the bar (`assemble.py --list`) · `assets/` kit, art, drawings, fonts · `scripts/` `assemble.py`, `render.mjs`, `post-check.js`, `sanna-dots.js`. Run scripts, don't read them.
