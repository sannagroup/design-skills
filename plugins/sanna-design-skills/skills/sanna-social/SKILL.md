---
name: sanna-social
description: "Makes and updates Sanna's social posts in sanna.no's look. LinkedIn by default: LinkedIn-innlegg, feed images, document carousels (karuseller) and link images; Instagram, stories, reels, TikTok, X or Facebook when asked. Stills by default, animated video (MP4) when asked. Use whenever someone asks for a Sanna post, innlegg or SoMe image, in Norwegian or English: news, funding, customers, partners, quotes, launches, colleagues, jobs, culture, deadlines, tips, events, milestones, greetings. Builds one board with ten truly different options in 4:5, 1:1 and 16:9, critiqued and rebuilt once, and writes captions and alt text. Geist Serif titles with an orange second line, warm Paper, sanna.no's green hills, the lit white product card and real photos of real people. Balanced proportions, stacked layouts, nothing squeezed. Claude composes each post itself, a check judges every post, and sanna-ux-writing checks the words."
---

# Sanna on social

**Version 6.0 · 26 November 2026.** Paths are relative to this folder. Write posts to your own working folder. Three defaults: a post is for **LinkedIn**, it is a **still**, and every option comes in **three formats**: 4:5 (1080 × 1350), 1:1 (1080 × 1080) and 16:9 (1920 × 1080), each composed for its shape, with a switch on the board. Do something else only when asked: see «Platforms» and «Motion».

A post should look as if it came from sanna.no and work as a picture in a feed: a big image, few words, calm type, room to breathe. The kit holds the look and all the motion: sanna.no's colours, Geist Serif titles, the green hills, the lit product card. You find the idea, write the words and decide what goes where. There are no layouts to fill in: the principles below make the result Sanna's, and inside them every post is composed fresh.

## Basics first

What makes Sanna's posts feel like one great brand is not the clever idea: it is the basics, held the same in every option and done well. Fonts, sizes, colours, layout and the brand's own items. Get these right first; every experiment rides on them.

- **One type scale** for the whole set: Geist Serif titles at 56, 60, 64 or 84 (a 2–4 word `.big` hero up to 140; type filled with the art as big as the post needs), text at 36, names at 34, labels at 30. Nothing in between (the check fails sizes off the scale).
- **One logo, one size, one place:** the logo row opens every post, top left (or centred on a centred poster), 40 px high, above the headline. Never between the hero and the details.
- **One frame:** 64 at the top and sides, 96 at the foot (88 on 1:1, 80 on 16:9), on every option.
- **The palette as written:** Paper, warm grey, ink, one orange moment. Text on orange is ink. Logos and pictures stand on Paper or white.
- **The brand's items, used with restraint:** the glyph is the logo, and at most once more as a window onto the art. Never a pattern of glyphs or logos: a repeated mark reads cheap and noisy.
- **The kit's parts, not your own effects:** masks, clips and text fills come from the kit (`.icon-art`, `.art-text`). Hand-made ones can render empty in a browser.

## Go further

Konstantin wants every set to surprise him: bold, inventive, and still unmistakably Sanna. The rules below are a floor, not a fence. Go beyond them without breaking them.

- **Understand what the post is about before choosing a shape.** Take the object from the occasion's own world, not a UI: an event is a **ticket** (`.ticket`), a printed thing (a calendar page, an invitation, a programme) **lit paper** (`.paper`), a launch the product card, a milestone the number itself, a welcome a door opening, a deadline a calendar page. A shape people know reads in a glance.
- **A balanced set:** about four experiments (a shape from the occasion's world, type filled with the art, Sanna's glyph as a window, a centred poster, a subtly tilted object, an extreme crop, scale nobody expects), about three simple editorial options (a framed photo and a calm headline; big serif type on Paper; a portrait with a name), and the rest from the classic families. Editorial and simple is not dull: it is where the basics shine. Each experiment still holds the brand: Paper, Geist Serif, one orange moment, good news, nothing squeezed.
- **Less text is always better.** The hero and, at most, one line. Everything else goes in the caption. The check fails a post with more than 24 words.
- **The brand's mask goes everywhere:** icons, the glyph, a big word or a number can each be a window onto the art. Use it where it makes the post feel like Sanna, not as decoration.
- **Centred is welcome** when the post is a poster: the logos at the top on the axis, then one object or one big word, the words under it centred too.
- **Tilts are subtle:** 1–3°, one tilted object per post. More reads as a gimmick.

## Craft: what makes a post look designed

Konstantin's reference posts (Cloudflare, Alta, hone, ElevenLabs, Base44, Zapier) share a few habits. `references/craft.md` has them measured; these are the ones to hold on every post:

- **One hero.** One thing is at least 4× the size of anything else, measured by area (in a `.big` family the set type is the hero, and the picture under it is its stage): a headline, a number, one product object, one lockup or one photo. A card or a photo counts as its whole box, so on a card post the card is the hero and the headline stays calm. Name the hero before you build («hero: the role»). If two things compete, one goes. A lockup alone has no headline: its claim is the caption's first line, and that is what the Text score judges.
- **Corners make the frame.** One fact lives in one place: when the date is in a cell or the headline, it is not in a corner too, and the same corner label is on three options at most. When a post has a label, the logo goes top left and a one- or two-word label top right («Vi ansetter», «Ny kunde», «Oslo», a date), on the logo's line: `.corners`. Bottom corners only for a second fact. Without a label, the logo keeps its usual place (split across the top, or above the words).
- **One edge or one axis.** Logo, label, headline, text and the picture's edge start on the 64 px margin, or everything sits on the centre line of a centred poster. Never a mix.
- **No near-misses.** An element sits inside a picture, straddles its edge by a third or more on each side, or clears it by 48 px or more; its sides line up with the picture's or stand well clear. A card that just catches an edge looks like a mistake (the check fails it).
- **Thirds and one seam.** About 70 / 30, one straight line across the post.
- **Count before you call it done:** at most five elements, three type sizes (hero, text, label), one orange moment, one kind of picture.
- **Facts of one kind go in cells** under a hairline that runs edge to edge: a label over a thing (`.facts`).
- **Icons are windows onto the art,** as in sanna.no's «Alt som er inkludert»: a Phosphor icon's shape with a softly blurred picture showing through it, under a light espresso tint (`.icon-art`). They live in their white tiles (`.icon-tiles`, two to four, the icon 80–160 px), never alone and never as the hero: alone and big an icon is a drawing. A different picture in each, so neighbours never match. On a post about another company an icon is a gesture (`hand-waving`, `handshake`, `sparkle`, `users`, `calendar`), never their field and never Sanna's services.
- **Surfaces, as sanna.no builds them** (and as the emil-surfaces rules say): three levels at most. Paper; on it a warm-grey card (`.tile`, `.icon-tiles`) or a picture; in that a white tile or a lit card. Inner corners are derived, outer minus padding, never copied: use the kit's tokens, not your own radius. A picture's edge is the 10 % black ring the kit draws over it, never a border. A lit card (the product card, the lockup card, a person card) stands on a picture; on Paper use a `.tile` or the receipt. No shadow, border or radius of your own.
- **Never a near-empty post.** A lockup or one small object alone on bare Paper has failed in every round: give it a surface (the hills in a framed inset, a warm tile) or a picture beside it. Big type filled with the art is the exception: there the type is the picture.
- **One object on Paper fills its frame.** A receipt or a product card alone on Paper runs 70–80 % of the width (a lockup never: logos stay at a logo's size, 45–60 % of the width, with the hills under them), centred a little above the middle, or stands on a surface that fills the frame. A small thing in a big field of Paper reads empty, not calm.

## How a post is composed

These are what a great designer would check: layout, pacing, sizes, proportions. Most weak posts fail here, so go through them one by one.

**Tall and square posts stack; only a wide post goes side by side.** Words beside a picture (a Paper column next to a photo) is a horizontal layout: use it only when the person asks for one, or on a wide canvas (a link image, X). On a tall or square post the Paper sits above or below the picture, or the picture is framed under the words.

**Paper and a framed picture, as on sanna.no.** A post is Paper and one picture, and the picture sits on the Paper the way sanna.no places its photos and art: inside the 64 px frame, with rounded corners (`.pic`, `.art.round`) and the thin ring as its edge, a 10 % black line inside the picture, never a tinted border or a shadow of your own. Either straight on the Paper, or on a warm-grey surface (`.tile`: 12 px of `--card` around it, corners following the tile's). A picture running to the post's edges is the exception, in at most two of the ten: a strip of hills across a post with a card on it is the look this replaced. Put the Paper on top when the sentence should be read first, and below when a person or a moment should be seen first.

**The Paper holds the logo and the words.** On a post about a partner, both logos can be the post's logo: `.lockup-row.small` (SANNA × theirs at the logo's size) where the `.mark` would go, or their logo alone in the top-right corner. It hugs them, with the frame round it: 64 on top and at the sides, 96 at the foot, and the picture takes whatever is left. The logo stays off the picture.

**One logo size.** The logo is 40 px high on every post, unless someone asks otherwise. In a block on top, the glyph goes in the left corner and SANNA in the right. In a block below, and in a column, glyph and word stay together above the words. Never the glyph or the word alone, and never beside a headline.

**A serif headline, as on sanna.no.** Titles are Geist Serif, 400. The first line is ink, and a second line in orange finishes the thought: that line is the post's one orange moment. If something else on the post is orange, the second line goes grey. Keep titles calm, as the site does: 56 px in a block, 60 for a headline in a column, 84 at most for a headline set big over a framed picture. The one exception is a short hero, two to four words (a role, a number, a name): `.big`, up to 140 px, and then nothing else on the post is big. A sentence set big reads as shouting on a phone. Then a step down to text at 36. A quote is 46, ink then grey, never orange.

**A picture plane can be many things.** A photo, the hills with one lit white card or receipt on them, a framed photo on Paper, or a grid of pictures. A grid is still one plane: it runs to the edges with thin seams, no margins and no corners.

**Colour comes from pictures.** Whatever needs a background stands on the hills, edge to edge: a product card, a receipt, a logo. No flat tile behind a logo. Up to four logos get a cell of hills each, and more than four share one picture. Either way they sit on white chips of one size, weighed by eye until they match.

**Be bold with the layout.** Every option should look like a different poster, not the same post with a new picture. Reach for: a photo that fills two thirds and the words under it; two companies as one lockup («Sanna × Heist») on a lit card on the hills; a framed photo on Paper with the headline set big above it; a white card straddling the seam between Paper and picture; a mosaic of two teams' faces; a wide picture across a tall post with the headline cutting in under it; a receipt running off the bottom edge. Asymmetry, scale contrast and one decisive crop make a post feel designed. The rules hold everywhere: Paper behind words, one orange moment, nothing squeezed.

**Proportions decide whether a post looks designed.** Balance is the most common failure, so measure it, don't guess:
- **Split by thirds, never halves.** Picture and Paper take about two thirds and one third of the post (or the other way around), never 50/50 and never a sliver. A block on top or below is 28–42 % of the height; under that it looks squeezed, over that the picture loses. A block hugs its words, so when it comes out under 28 %, don't pad it: the picture is too big, so frame it, or let the headline grow to 64 px.
- **One open area, on purpose.** Empty Paper gathers in one place, next to the words it frees, and is never bigger than the words' block twice over. Several medium gaps read as unfinished. The check fails a post with a stretch of empty Paper over a quarter of its height. On a wide post, the photo is at least 55 % of the width; the column holds the logo at its top and the words right under it (72 px), or the logo at the top and the words centred against the picture: never 600 px of empty Paper between them.
- **A card or chip sits on the picture's optical centre:** centred across, a little above the middle. A card is 65–80 % of the picture's width; a logo chip about a third. A small card on a big picture looks lost; scale it up or crop the picture tighter.
- **The headline fills its measure.** In a block it runs across 70–90 % of the width in two or three lines; one long line or a narrow stack of four looks off. Balance the lines (`text-wrap: balance` is on), and check where each breaks.
- **Weights balance across the post.** A heavy photo wants a calm, large block of type; a light picture of hills can take a smaller one. A face or the strongest shape sits on a third, not dead centre, unless the post is symmetrical on purpose.
- **Look at the phone picture and squint.** If one corner is heavy and the opposite empty, or the eye doesn't know where to start, move the seam, resize the card or crop again before anything else.

**Be generous, and don't be afraid.** A cramped post is a more common failure than an empty one. Inside a group, 20–32 px. Between groups, 64 px or more. If two groups feel close, they are too close.

**Nothing shrinks to make room.** If several things compete, show fewer, each at its natural size. The picture gives way before the type does. When the picture is under about a third of the post, cut words or make a carousel.

**A real picture of a real person beats everything.** A named person, a team, the office, the product on the hills. **The people in the picture are the people the words name:** under a sentence about them, show them; Sanna's team only with words that say it's us («Hilsen hele gjengen», «Regnskapsførerne dine»). Look at every crop: no reflections across a face, no half-faces at an edge, the whole face clear of the block, and a face on a job post mustn't look like the role is filled.

**One level of box.** A tile holding a picture holding a card holding a panel is boxes in boxes. If you can drop one, drop it.

## Inspiration

Start with `references/craft.md`: the rules drawn from the posts Konstantin likes, with sizes. posts.design collects strong launch, partnership, hiring, milestone, funding and poster posts from tech companies, sorted by category: https://posts.design/categories (the category pages also come as Markdown, e.g. https://posts.design/categories/partnership.md). Look there for the shape of an idea, then make it in Sanna's parts. What translates:

| Their category | Sanna's way |
|---|---|
| Partnership, integration, a new customer | Their team or founders and their logo first: their photo as the main picture, «A × B» on a lit lockup card, their founders in person cards. The sentence on Paper |
| Launch, feature, product update | The product's lit card on the hills, or across the seam |
| Hiring | The role as a `.big` hero with «Vi ansetter» and the place in the corners, on Paper or one orange plane, the details in cells; or a serif headline over a real team photo |
| Milestone, funding | The number as the `.big` hero on Paper, the hills below, «Ledet av» / «Med» in cells; or a team photo |
| Poster | One decisive photo crop, big, with a short serif line on Paper |

Never copy a post: no other company's art, type or look. Their dark backgrounds and gradients stay theirs.

## What we don't make

Konstantin took these out on 26 November 2026: don't offer them, even as one of the ten.

- **A pattern of the logo or the glyph** as a ground or decoration.
- **Name badges** (`.badge`): they looked fake in every round. Show people as framed photos instead.
- **Dither:** the horizon picture and dissolving dot edges (`data-edge`), unless someone asks for them (then `data-dither` on the article).
- **Words alone on Paper,** with no picture. Not the same thing: a lockup alone, a `.big` hero with corner labels and cells, and the orange plane. There the set type, the lockup or the plane is the picture.
- **Drawn objects:** dotted drawings, icons drawn as pictures. The one icon a post may use is the masked icon below: an icon's shape with the blurred art showing through.
- **One-colour art:** sepia, sand, green or peach washes of the hills behind a logo. The hills are always in full colour; only a customer's portrait is sepia.
- **A lone icon as the hero,** and any symbol of threat or scrutiny (locks, keys, bugs, alarms).
- **Puns on the dark side of a name or a field:** a security company's «innbrudd», a debt collector's «jakt». Their field goes in the caption, in their own plain, positive words.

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

**A post about another company** (a new customer, a partner, an investor) **is about them, not us.** Every option shows their logo. A photo shows their team or founders, or Sanna's team with words that say it's us; Sanna is otherwise the logo in the corner and the second line of the headline. So: ask for a link to their website or LinkedIn page if you don't have one, fetch their logo and look for a team or founder photo there, and use the largest one. A website avatar (about 160 px) only works small, in a person card, a fact cell or a byline, and in at most three of the ten options: a byline on every option makes them all look alike. If that is all there is, build with it and ask in the same message for a larger team photo, which the person can drop onto the post («Dra et bilde inn på et foto»). Every real person on a post needs their permission.

## Platforms

LinkedIn unless the person names another. The brand and the rules stay the same everywhere; the canvas and the caption change. Recompose for each format, and never stretch or crop a finished post into another.

| Where | Canvas | Markup on the `article` |
|---|---|---|
| LinkedIn feed (default), Instagram or Facebook feed | 1080 × 1350 | nothing |
| Any feed, square | 1080 × 1080 | `data-format="square"` |
| Feed 16:9, a video frame, YouTube, a screen | 1920 × 1080 | `data-format="wide"` |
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
- **Use ten layout families, one each.** Pick from: a `.big` hero with corner labels, a picture under it (Alta, hone with a photo) and fact cells · icon tiles (two to four white tiles in a warm-grey card, a masked icon in each) · one orange plane with ink on it (at most one of the ten) · the lockup poster (the two logos at a logo's size on Paper, the date under them, the hills filling the lower third), at most one of the ten · the product as one object on Paper, 75–85 % wide · people in one treatment, names beside · a framed photo on Paper under a big headline · Paper on top, photo below · photo on top, Paper below · a lit product card on the hills · a card across the seam · a two-company lockup on the hills · a person card · a seam-only grid of faces · a customer's sepia portrait with their words · a receipt running off the bottom · rows or dates on Paper under a picture · lit bars on Paper · a ticket (an event) · lit paper (a calendar page, an invitation, a programme) · type filled with the art · Sanna's glyph as a window onto the art. **The hills in at most three of the ten.** Paper, a strip of hills and a white card is the habit to break: in a test, eight of ten options came out that way and looked alike. **Each photo in one option only:** the same picture in three options makes ten look like three. **Real people in at least two of the ten:** the founders or team of the company the post is about, or Sanna's own team with words that say it's us (`references/assets.md`), framed as above. More when there are good photos of them.
- **On a post about another company** (a customer, a partner, a co-host, an investor), the families that can only show Sanna's offer are out: no price, no receipt of what's included, no tiles of Sanna's services. Their logo, their people and their moment instead. Without photos of them, ten still fit: their name or a short welcome as a `.big` hero over a framed crop, the lockup alone, the lockup on the hills, their logo on a chip over one framed crop, the orange plane, a person card with their founder's avatar, a card across the seam carrying their moment (a message, an invitation), rows of shared dates for an event, and icon tiles of gestures (what the two bring).
- **Then wait for the pick.** Polish, extra formats, carousel frames and motion come after the person chooses a direction. When someone asks for more options, keep the ones they name and make the rest new directions. Skip the ten when changing an existing post or when the direction is already chosen.
- **The board.** The options sit five across and two down, the first picked from the start. Clicking one picks it, and a «Last ned PNG» button floats at the bottom. It opens a beta notice («Sjekk med Konstantin før du poster») before the download: nothing is posted before Konstantin has confirmed the words and the picture.
- **In your reply:** the recommended option and why, a caption for each option, written for its platform (or the person's own text, if they gave one), a short first-person version for whoever shares it, the alt text, and the list of what to confirm.

## Make a post

1. Read `references/craft.md`, `references/parts.md`, `references/facts.md` and `references/assets.md`, and look at `examples/`.
2. Ask for missing facts in one message: for a post about another company, its link (see «Photos»). If nobody can answer, assume, build, and list every assumption.
3. Write 14–16 ideas in a line each, drop the obvious ones, and keep the ten that differ most in idea, words, picture and layout family. For each, name its hero. Find each idea in the occasion and the people (who they are, what they build, what starts now), never in a play on their trade: every idea is good news for the people in it (`references/craft.md` «Tone»). The idea stops the thumb, not the styling: a named person, a customer's words, the product saying «Ferdig». If a competitor could sign the sentence, write another.
4. **Round one.** Write one fragment per option, one `<article class="post p-name" aria-label="…">` per frame and per format: the 4:5 post, then the same option as `data-format="square"` and as `data-format="wide"`. Recompose each: the same idea and words, its own layout (a 16:9 puts words and object side by side; a square tightens). Build and render:
   ```
   python3 scripts/assemble.py bytte.html --title "Fire dagers uke" --option "Name=a.html" --option "Name=b.html" --option "Name=c.html"
   node scripts/render.mjs bytte.html
   ```
   One `--option` per option, ten by default. `--force` overwrites when you rebuild from fragments. For each post the render writes `-phone.jpg` (as a phone shows it) and `.png`. It starts its own browser: if the person would rather you didn't, open the page in their browser and look there.
5. **Critique, as a design lead who wants to reject it.** **First the set:** open `NAME-sheet.jpg` (the render writes it: the board, five across) and answer in a line each. Is every option good news? Is any option mostly empty Paper, or tight at the foot? Are the basics the same in every option: the logo row's size and place, the type scale, the frame? Is there a mix of experiments and calm editorial options? Does every option about another company show their logo in colour, and do at least two show real people? Does each option stand on a different layout family? Then look at every phone picture, then the full size, and score each option 1–5 on four things, one line each:
   - **Text:** check every headline, label, caption and alt text with the **sanna-ux-writing** skill (it ships in this plugin: load it and review the words against its tone, language conventions and product facts), and fix what it flags before you score. Here you apply its fixes directly, without asking first: the person approves the words with the post (sanna-ux-writing's «ask before changing copy» is for copy in a product). Where its facts, spelling or tone differ from this skill's (mva in lower case, for one), sanna-ux-writing wins; its loss framing («Ikke gå glipp av») is for product moments, and a post uses gain. Then: a claim, not a label; the hero 2–8 words; every fact from the brief or `facts.md`; the caption's first line works alone. If sanna-ux-writing isn't installed, say so in the reply.
   - **Visuals:** one hero, 4× the rest; the picture is the right one and cropped well (faces whole, nothing soft or lost); one orange moment.
   - **Layout:** one left edge, corners lined up, thirds, nothing squeezed, the foot at 96, the counts in «Craft» held, the surfaces as «Craft» says; and «Proportions» below, one by one.
   - **Tone:** read it as their founder: would they repost it with pride? Does anything read as danger, a price tag or a pitch? Score 1 whenever the check prints a tone or icon ✗.
   - **What can go:** point at each element and ask whether the post loses anything without it. A label that repeats the caption, a second corner fact, a byline, a sub-line, a pill: cut it. A lockup alone takes at most one word with it («Ny kunde»), centred under the lockup. What another company does goes in the caption, in plain positive words: never a technical term, a label or a fact cell naming their field on the image.
   Every ✗ the render printed is a standing rule: fix it, don't argue with it.
6. **Art director, then round two.** If you can start a subagent, give a fresh one the sheet and the renders and ask it to judge the set as Konstantin would: keep, rework (precise: what moves where, which words change) or replace each option. Otherwise be that art director yourself, as hard as you can. Then rebuild every option that scored under 4 on anything or that the art director sent back; replace an option that can't reach 4 with a new direction. Note what changed, render again and look again. Show only round two. Don't say it is done if you did not look.
7. A photo you were given goes next to the fragments, named in `src="team.jpg"`: assemble puts it into the board on every build. To swap a sanna.no photo in a built board for one the person sends later: `python3 scripts/assemble.py --edit bytte.html --photo dsc04478=team.jpg`. Deliver all ten, ask which direction to keep, and wait before polishing.

## The brand

- **Every post is good news.** It celebrates someone or gives something: a welcome, people working together, something learned, something done, growth. No fear, threat, fault, scrutiny or pressure, in words, symbols or pictures, and no pun on a dark meaning of a name or a field. Pain appears only as accounting pain going away («Slutt på e-postkaos»), and never on a post about someone else. Serious news stays calm and respectful, never alarming. The check fails threat words on the post.
- **Warm Paper, tokens only.** No dark posts, glow, scrims or shadows of your own. The pictures bring the colour; the kit's lit cards carry their own soft light, and nothing else has a gradient.
- **No words or logos on a picture.** Words and Sanna's logo go on the Paper (type filled with the art is not words on a picture: it is the picture). Other companies' logos go on a white chip on a picture, or straight on Paper in a lockup or a fact cell. A white card on the hills may hold words.
- **Every logo in its own colours,** as the company uses it: Heist's glyph stays blue. The files on sanna.no keep their colours, and the kit never greys a logo out. If all you have is a black or white copy, fetch the colour version from the company's own website, and list it to confirm if you can't find one.
- **The hills are full colour and full resolution.** Crop tight with `data-pos` and `data-zoom`: a whole wide scene turns small on a phone. Use only the art and photos in `references/assets.md` and the company's own pictures. No stock, no new AI images, no emoji, no drawings, and no icons but the kit's masked ones.
- **At most one orange moment, landing last.** Usually the headline's second line; otherwise a pill, a flagged row or one bar. Or one `.plane-orange` with ink on it, for at most one option in ten: then nothing else is orange. The plane carries words only, in ink; the logos sit on Paper above it and the details on Paper below it, so colour logos never stand on orange. A quote never has one.
- **The news goes in ink.** The orange or grey line finishes or qualifies it. Small text is `--body` or `--fine`.
- **Numbers live in a sentence or a product card.** The exception is funding or a milestone, when the number is the news: then it is the `.big` hero, on Paper, never on a picture.
- **A post is a picture.** No buttons, links, arrows, URLs, QR codes or hashtags on it.
- **A tick means done.** For steps or anything still ahead, use a number or a date.
- **Geist Serif for titles and quotes, Geist 400 and 500 for the rest.** No italics; sentence case except a receipt's printed words. Geist Mono only on the receipt.
- **Real facts, real people, verbatim quotes.** Every figure from `references/facts.md` or the brief, else listed to confirm. Don't claim more than the facts say. Real photos only under real names, with permission. A quote is whole and verbatim.

## Tokens and canvases

`--ground` #FCFAF4 the post · `--paper` #FCFAF4 · `--card` #F2EDE3 · `--inset` #E8E0D2 · `--line` #E4DCCD · `--ink` #2F1602 never black · `--body` #5E4F44 · `--grey` #9C8F84 · `--fine` #76675C · `--orange` #FF5A00 «Ember» · `--orange-deep` #AD3809 (orange text on a tint) · `--green` #9EAB29 · `--olive` #5D6611.

Frame 64 on top and at the sides and 96 at the foot (88 on a 1:1 post, 80 on a 16:9; 44 and 56 on a link image): a headline, tile or card 64 px from the bottom edge reads cramped. Only a ground band, the fact cells and a planned bleed reach the edge. A carousel has 2–5 frames. «Platforms» has the canvases.

## Writing

Claims, not labels: «Regnskapsførerne våre jobber fire dager i uka.», not «Nyhet: firedagersuke». Short, concrete and warm, like sanna.no: dates as «torsdag 10. desember», times as «kl. 17.00–19.00», sentence case, «guillemets», no exclamation marks, bokmål by default; English is rewritten, not translated. The image carries the news, the caption the detail. A caption has a first line that works alone, before «…se mer», then 2–4 short paragraphs and the link on its own line, with real people and companies tagged and three hashtags at most. When the person gives their own caption, use it as it is and only suggest changes. Alt text is written fresh and includes every word on the post. Advice beyond the brief goes to an accountant to approve.

## Changing a post

Edit the file in place, change only what was asked, and run `python3 scripts/assemble.py --edit post.html` if you named new art. If someone asks for a bigger logo, a sentence on a photo, a dark post or smaller text so it fits, offer what the brand does instead. A post from an older version has the old look (dotted art, Geist titles): rebuild it, keeping its copy and facts.

## Viewing and posting

Open the file in Chrome, Edge, Safari or Dia. Click an option or use ← →, then «Last ned PNG» (Enter). PNG for an image; PDF for a LinkedIn carousel; MP4 for an animated post. Paste the alt text into LinkedIn's alt text field. `render.mjs` needs Node 22 and an installed Chrome, Edge, Brave or Chromium (`$CHROME` chooses one); with no browser, ask for a screenshot.

## Files

`references/parts.md` the markup · `references/craft.md` what makes a post look designed, measured · `references/facts.md` facts and copy · `references/assets.md` pictures · `examples/` the bar (`assemble.py --list`) · `assets/` kit, art, fonts · `scripts/` `assemble.py`, `render.mjs`, `post-check.js`. Run scripts, don't read them.
