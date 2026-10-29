---
name: sanna-social
description: "Makes on-brand Sanna posts for LinkedIn and Instagram (innlegg, SoMe-poster, feed posts, karuseller and carousels, stories, social video, link images, page banners), or updates an existing Sanna post. Use whenever anyone at Sanna asks for a post, an innlegg, a LinkedIn or Instagram image, a carousel, a story or a social video: announcements, funding, partners, new customers, customer stories and quotes, launches, new colleagues, job openings, team and culture, deadlines, tips, events and invitations, milestones, holidays and seasonal greetings, in Norwegian or English. Composes every post fresh on the Sanna brand system (Geist, Paper and Night, one orange, the 12-column grid, the kit's motion and parts) and delivers one HTML page with five distinct options, download buttons for PNG, MP4 and PDF, the caption and the alt text. Works with the person's own photos, in Claude, Claude Code, Lovable, Cursor or similar. Needs no other skill."
---

# Sanna social posts

Version 2.1 · 29 October 2026. Company-wide. The sister of the Sanna slides skill: the same surfaces, parts and motion, re-scaled for a phone held at arm's length.

All paths in this skill are relative to its folder. Run the scripts from the folder where the post should go, giving each script's full path. Never write posts into the skill's folder.

You design every post yourself. The work has three tiers, in this order of weight:

1. **Fixed: the brand.** It never varies. Breaking it is a bug, whatever the brief says.
2. **System: the defaults.** The grid, the type scale, the surfaces, the motion and the kit's parts, with exact values. Compose *with* them: they are a vocabulary, not slots to fill. Break a default only with intent.
3. **Free: your job.** The idea, the composition, the picture, where the orange goes and how the post arrives.

Compose freely, then let the checks tell you what broke. `scripts/new_post.py` checks the CSS and the copy as it builds; `scripts/sanna-shoot.mjs --check` renders every post and counts the orange, the sizes, the zones, the hairlines and any glyphs used as a subject.

## What you deliver

- **One HTML page** per format (the feed post and the story of the same news are two files). In Chrome or Edge it has an options bar (keys 1–5), plays each option once (a click replays it), and has download buttons for **PNG**, **MP4** and, for a carousel, **PDF**.
- **Five options**, each a different answer to the brief (see [The five options](#the-five-options)).
- **A caption** for each option, **the alt text**, and **the list to confirm**.

A person asks in one paragraph: what the post is about, the facts, the picture (a photo, a person, a logo or nothing), and a still, a video or a carousel. They open the page, pick an option, ask for changes and press the download button.

## 1 · Fixed: the brand

- **Colour only through the kit's tokens.** The surface is Paper or Night, or a full-bleed photo under the Night scrim. Type is ink, milk or grey. Green means done and is never text.
- **At most one orange element per post, a mark, not a field:** a dot, a ring, a thin line, a word, a small square, a drawing's accent. Full strength, landing last; none is fine. Two orange things mark nothing, and an orange field shouts. The check counts the things and their area (under 1.5 % of the canvas).
- **Geist and Geist Mono, weights 400 and 500.** No italics, no caps. Size and grey carry the hierarchy.
- **The canvases are fixed:** portrait 1080 × 1350 (the default), square 1080 × 1080, story 1080 × 1920, landscape 1200 × 627 (a LinkedIn link image), banner 1584 × 396 (the LinkedIn page cover). Nothing reflows.
- **One Sanna logo,** the kit's, top-left. Customer and partner logos appear only as content, in ink. When the post shows the Sanna logo as content, set `data-logo="off"`.
- **Nothing under 22 px,** including inside drawn UI. A phone shows the post at a third of its size.
- **No URLs on the artwork:** no «sanna.no», no QR codes, no hashtags. The link goes in the caption. Contact is `hei@sanna.co` as plain text.
- **Real facts, or flagged facts.** Every number, date and name comes from `references/facts.md` or the brief. Anything else goes on the confirm list.
- **Real people under their real names, and quotes verbatim.** Never a real photo under an invented name, never an invented quote. A quote is shown as said: no orange, no highlight and no cut inside it.
- **No stock photos, no AI imagery, no icon packs, no invented logos.** Use our photos, our product redrawn, hairline drawings, or type.
- **Glyphs are texture and transition, never the subject.** They live in three places: `data-texture` on a drawing (faint cells in its surfaces, like an engraving's shading), a photo resolving out of glyphs in a construction frame, and the glyph inset under an app card. No glyph background, pattern, figure, chart or numeral: a field of squares is wallpaper, and a picture made of squares reads as clip-art. The check flags them.
- **The kit's chrome stays:** the logo, the options bar, the download buttons, the still frame (`?still`) and the reduced-motion fallback. Never retype or edit `assets/kit.html`; the script copies it.

**What a Sanna post is not:** gradients, glass, shadows, neon, emoji, confetti, clip-art; fake phones, browsers, tweets or newspapers; flags, nisser, balloons or other seasonal props; peach or tinted backgrounds, washed-out orange; «link in bio» banners; walls of text.

## 2 · System: the defaults you compose with

Exact values, stated once. `references/brand.md` has the full tables.

**The grid.** 12 columns, 72 px margins, 24 px gutters. Column *n* starts at x = 72 + (n − 1) × 80, and *k* columns are 80k − 24 wide (936 for all twelve). The logo sits at (72, 72). Titles start at y 200. Content runs from y 488 to H − 120. **Only a hairline drawing, a photo or a pane may bleed,** and only off the canvas edge, never into the margin; text, rules, tiles, cards and frames stay inside the margins and above H − 120. The check measures text, pictures and every visible box, and exempts the sides a picture bleeds off. Tops align; where two blocks end close together, bottoms align too. At least 40 % of the post stays empty.

**Bookends.** An `.event` line, 28 px of air, then a `.statement`, in one wrapper anchored at **bottom 120**. When a picture needs the room below, the statement moves up to y 200 instead. **The split bookend** is the deck's cover in a feed: the post is Paper, and a Night `.pane` covers its last 40 % (the bottom band; on portrait `top:810px`, 540 tall; on landscape the right side). The words sit on Paper, anchored 72 px above the pane; the pane holds one textured drawing or a photo, centred. `references/brand.md` has the pane for every format.

**Other formats.** A **story** keeps everything between y 250 and y 1580, because Instagram's bars cover the rest; the logo moves to y 250. A **landscape** link image has 60 px margins and nothing below H − 60. A **banner** keeps content right of x 420, clear of the profile picture. A **carousel** is 2–5 frames of one format: frame 1 hooks, the inner frames share one layout, the last one closes. Change the surface between frames on purpose, not at random.

**Type.** `.statement` 88 / 1.0 · `.title` 64 / 1.04 · `.quote` 56 · `.h2` 48 · `.h3` 34 · `.lead` 34 · `.body` 28 · `.event` 28 · `.meta` Geist Mono 22. Numbers only at `.display` 300, `.kpi` 120 or `.kpi-s` 72, with `.unit`.
- **Every title is a pair:** `Ink sentence. <span class="grey line">Grey sentence.</span>` The grey half finishes or qualifies the ink half.
- **Fit before you shrink.** Budget about 20 characters a line for a statement and 30 for a title. Two or three lines, never four. If the copy doesn't fit, cut it or make a carousel. Never make the type smaller.
- **Numbers** take a space as the thousands separator (`2&nbsp;100`, `4&nbsp;490 kr`) and tabular figures: the number classes and counters have them already; add `.num` to any other figure and `.numcol` to a column of figures.

**Surfaces.** Night for news, people, photos and statements. Paper for product, data and knowledge. Alternate them from post to post.

**Motion.** One curve and one timing table (`references/motion.md`). The poster layer is there at t=0, the event line arrives at 100 ms, the title at 100–550, the picture at 300, rows at 700 + 75 each, secondary text by 1300 and the orange at 1600. Everything has landed by 2.5 s. **t=0 is the thumbnail:** at a third of the size, the first frame is already a post.

**Parts** (`references/parts.md`, `references/drawings.md`):
- **Hairline drawings:** eleven isometric figures in `assets/drawings/`, each with its own orange accent, in the teardowns' line weights. Place one with `<svg data-drawing="name" data-texture style="left; top; width"></svg>`. The library is a start, not a limit: when the person names an object, or none fits, draw it with `scripts/sanna-iso.js` (`references/drawings.md`) and place it by path (`data-drawing="kaffemaskin.svg"`); the script sizes it.
- **Photos** full bleed under the scrim, on the grid, or resolving out of glyphs in a **construction frame** with a mono file name above it. **Logos** as `.lmark`.
- **Flate tile:** the product as a white app card on a glyph inset, with equal margins (`data-fit`), one moment and 3–5 rows of example data.
- **A number in type:** `.display`, `.kpi` or `.kpi-s`, standing still in the thumbnail.
- **Facts and lists grouped by space;** `.ruled` and rules only for a list the reader scans across.
- **The orange as a mark:** an `<em>` word in a title, `.tag-o`, `.o-bar`, or a drawing's accent.

A post can be one number and four words, a drawing and a statement, a photo and one sentence, or a card and a title. Combine the parts as the idea needs.

## 3 · Free: your job

- **Find the idea before the layout.** Ask what the reader should remember after 1.5 seconds at a third of the size. That one thing decides the rest.
- **One bold move per post:** a huge number, a drawing bled off the edge, a photo across two thirds, one word in orange. Keep everything else quiet.
- **Take one thing away** before you call it done. Restraint is the style.
- **Editorial, not SaaS.** Think of Legora: generous air, big confident type, small mono details, cinematic photos. And Lovable: one thing, big, very little text. Avoid feature grids, icon rows and landing-page layouts.
- **Place the orange on purpose,** on the thing to remember, landing last. Sometimes the strongest post has none.
- **Stage the arrival.** The first frame is a poster. The motion shows the reading order. Then the post rests.
- **Let real things carry it.** A real photo beats a drawing, and a drawing beats invented UI. Type alone beats all of them when the sentence is strong.

### Every kind of post

The system is the same for every subject; only the idea changes. Find the real thing the topic is about and let it carry the post.
- **Hiring:** the work and the people, not «Vi ansetter» in big type: a colleague's photo, the desk that waits, or one line about the job. Role, place and how to apply go in the caption. Only when the brief says Sanna is hiring.
- **Team and culture, new colleagues:** real photos of real people, full names and titles confirmed, permission asked. A newcomer's name can be the statement.
- **Customer stories:** their words verbatim, their photo or logo, their name carrying the post. Numbers about a customer only once they confirm them.
- **Events and invitations:** the title may be the event's name; what, when and where as facts grouped by space; sign-up in the caption.
- **Holidays and seasons** (jul, påske, 17. mai, sommer): one object of the season, drawn, and one warm line. The brand stays: no flags or flag colours, no nisser, snow or confetti. The object's accent is the orange. Closing days are facts to confirm.
- **Deadlines and tips:** the date or the rule is the hero, in type. One tip per post, or one per carousel frame. Dates from `references/facts.md`, checked against this year's calendar; advice beyond the brief goes to an accountant.
- **Numbers and milestones:** the number in type, still at t=0, with what it counts and a source line.
- **A LinkedIn banner** stays up for months: no dates or campaigns, one line and one picture right of x 420.
- **English:** rewrite, don't translate; same voice, budgets and rules. Dates as «5 November». The build checks Norwegian weekdays only, so work English ones out yourself.

## The five options

The five options are where the creativity shows. Each is a composition you design, not a variation of one layout.
- **Vary the angle:** the number, the people, the object, the product, the feeling. Or keep one angle and vary the form: type alone, a photo, a drawing, the product, a carousel.
- **Never make an option by changing colours, type sizes or the grid.** Every option obeys every rule.
- **Name each by what it is:** «Tallet først», «Kundens ord», «Lyset». Never «A» or «Variant 2».
- **Recommend one:** put it first and say why in one line. **Make one option only** when the person asks for exactly one thing, or when you change an existing post.

## Making a post

1. **Read** `references/brand.md` and `references/facts.md` in full. Read `references/parts.md` when the post uses a photo, a person, a logo or the product, `references/drawings.md` for a drawing, and `references/motion.md` before you change any timing. Study one or two examples for craft, not layout.
2. **Ask for missing facts first, in one message:** the exact number, the date, the format, which photo, names and titles, and permission from the people shown. If nobody can answer, assume, build, and put every assumption on the confirm list.
3. **Write the sentence first,** then the caption.
4. **Design the five options.** Write each as a fragment file: a `<style>` with every rule prefixed by the post's scope class (`.p-…`, unique in the file), and one `<article class="post p-…" data-surface="…" aria-label="…">` per frame. Give your own classes the scope as a prefix (`.p-pris .p-pris-bar`): the kit already uses short names such as `.bar`, `.frame` and `.w`, and the build warns on a clash.
5. **Build the file with the script:**
   ```sh
   python3 scripts/new_post.py fjordbank.html \
     --option "Banken i appen=banken.html" --option "Avstemt før du våkner=avstemt.html" \
     --option "To lag=lag.html" --option "Tallet=tallet.html" --option "Klokka sju=morgen.html"
   ```
   It writes the kit, one option per fragment, Geist inside and the drawings in place, then prints the checks for each option: unscoped CSS, raw colours, shadows, italics, URLs, wrong weekdays and numbers that are not in the facts. Fix what it flags. `--post one.html` makes a single post with no bar. If you can't run code, copy `assets/kit.html` whole and paste each fragment, inside `<section class="variant" data-name="…">`, where it says `<!-- posts go here -->`.
6. **Add the person's photo last, with the script:** `python3 scripts/new_post.py --edit fjordbank.html --photo team.jpg` (or `--photo dsc04478=team.jpg` for one named picture). Then the file holds a long `data:` line, so change words with targeted edits and never print the file whole.
7. **Check it:** `node scripts/sanna-shoot.mjs fjordbank.html --frames 0,300,900,1600 --check`. It renders every post at four moments of the motion with a check overlay, and prints the orange count and area, text under 22 px, anything outside the zones, hairlines that space could replace, glyphs used as a subject, and the line count of every title. Look at every PNG at full size. Critique each option as a design lead who wants to reject it, fix it, render again, then make a second pass over what you changed. After any edit, run `--edit` again: it places new drawings and repeats the checks. With no browser, see `references/export.md`.
8. **Deliver:** the file, a caption for each option, the alt text and the confirm list. Ask which option to keep. The downloads come from the page, so don't render video for all five.
9. **When they pick one,** make their changes in the same file and delete the other `<section>`s. Keep the chosen one, because its name names the downloads. Export files (`--video`, `--pdf`) only when they ask.

## Writing the post, the caption and the alt text

- **The sentence first.** If it doesn't fit a statement or a title pair, it is too long. Cut it.
- **Claims, not labels:** «Regnskapsførerne våre jobber fire dager i uka.», not «Nyhet: firedagersuke». An invitation's title may be the event's name, and a greeting may simply greet.
- **The image carries the news, the caption the detail:** who, why, the link and the thanks.
- **The voice:** short, concrete and warm, like sanna.no. Sentence case, «guillemets», an en dash for ranges, no exclamation marks. The approved lines in `references/facts.md` show the voice. Norwegian bokmål by default.
- **No placeholders ship:** no «XX», no «Lorem». In knowledge posts, every sentence of advice beyond the brief goes to an accountant to approve.

**Caption, LinkedIn.** The first line works alone, because it shows before «…se mer»; never «Vi er glade for å kunne meddele». Then 2–4 short paragraphs, and the link on its own line. Tag real people and companies by name; without their handles, write the names and ask for the handles. No more than three hashtags, at the end, or none. At most one emoji, and only if the person asks.

**Caption, Instagram.** Shorter. The first sentence is the hook. Write «lenke i bio» only if the link matters. At most five hashtags, at the end.

**Alt text.** Write it fresh. Describe the picture and include every word on the post. The article's `aria-label` is only a short title.

**The confirm list.** Every assumption; every piece of example data (an address, a date, app rows, a library photo standing in); people's titles and handles; numbers the build flagged as not in the facts; permission from everyone shown.

## Changing an existing post

Edit the file in place; don't start again. Look first: the options, the words, the pictures. Search for what you need rather than printing an embedded photo. Change only what was asked, and keep everything else, including the kit. A new photo goes in with `--edit --photo`. Add no new options unless they ask. Tell them in one line what changed.

Start again only when they ask for a different post, when the change touches nearly everything, or when the file wasn't made with this skill (a PNG, a Canva file). Say so in one sentence, and keep their words and picture where they still fit.

## What we say no to

| They ask | Offer instead |
|---|---|
| «Make the logo bigger» | One logo at the kit's size, or a post where the logo *is* the content |
| «Add our URL» or «a QR code» | The link in the caption, and a clear call to action in the grey line |
| «Make the text smaller so it fits» | Shorter copy, or a carousel |
| «Can it bounce, spin or sparkle?» | One calm curve: the arrival is the motion |
| «Use this stock photo» or «an AI image» | Our photo library, a hairline drawing, or type alone |
| «Add emojis, hashtags or a flag» | Emoji and hashtags in the caption, sparingly; the season as one drawn object |
| «Put the price, both logos and five points in it» | One idea per post, or a carousel |

## Study examples

`examples/` holds eight finished posts, each the answer to a brief that isn't yours. Study them for craft: how each solved a problem the rules can't show. Don't start from one, and don't let your five options look like them. Everything specific in them (addresses, dates, names, numbers, app rows) is example data. `python3 scripts/new_post.py --list` lists them.

| Example | The craft to take from it |
|---|---|
| `bookend-drawing` | Bleeding a drawing decisively off the edge, its accent as the one orange; the event line and statement anchored at bottom 120 |
| `bookend-split` | Two surfaces in one post: the words on Paper, one textured drawing centred in a Night pane, whole at t=0 with only its accent arriving; a seasonal greeting with no props |
| `photo-bleed` | Words over a photo: the scrim, the milk logo, a slow drift, the statement arriving after the picture |
| `app-card` | The product without a screenshot: equal margins on the tile, the tile as the poster, rows on the timing table |
| `quote-frame` | A long verbatim quote kept whole, a portrait resolving in a construction frame, bottoms aligned |
| `number-hero` | A number that is the post: in type, still in the thumbnail, the orange as a small bar above it |
| `carousel-launch` | Rhythm across frames; a textured teardown with leaders and labels on the grid; steps grouped by space, no rules |
| `story-invite` | The story's safe zone, y 250–1580, and an invitation's facts grouped by space |

## Before you finish

| What you see | What to change |
|---|---|
| Two orange things, a pale orange, or an orange field | Keep one mark, on the thing to remember |
| A title or statement on four lines, or a word alone on a line | Cut the copy; never the type size |
| Text under 22 px, or an edge a few px off a column or the 200 line | Make it bigger or cut it; snap it to the grid |
| Something below H − 120, or outside a story's y 250–1580 | Move it up or take it out |
| An empty first frame at a third of the size, or a hero number that reads 0 at t=0 | Make the picture the poster layer, there at t=0; set the hero number in type, with no counter |
| A band between the title and the content taller than the content itself | Move the content up to the title, scale it up, or anchor the title pair at the bottom with the content above it |
| Something half-transparent over a photo or texture mid-motion | Use `plate`, not `rise` |
| Still moving at 2.5 s | Pull the timings in |
| `glyph: … is the subject or the background` | A photo, a drawing, the product or the number in type; glyphs only as texture |
| `separators: … hairlines` that space already groups | Take the lines out; a rule only where the reader scans across |
| A topic dressed in props (a flag, a nisse, «Vi ansetter!» in huge type) | One real object, person or sentence |
| Five options that read as one layout | Redesign two around a different angle |
| Everything centred, evenly spaced and the same weight | One bold move, more air, take one thing away |
| A face under the text or cut by the crop | Re-crop the photo |
| An app card with uneven margins or six rows | `data-fit`, and 3–5 rows |
| A number, name or date that is not in the facts or the brief | Put it on the confirm list |
| An `aria-label` that no longer matches the post | Update it |

## Files

| File | What it is |
|---|---|
| `references/brand.md` | The idea, colour tokens, type, canvas, grid, zones, the pane, carousels and stories. Read it in full. |
| `references/facts.md` | Facts, deadlines, the approved lines, verbatim customer quotes. Read it in full. |
| `references/parts.md` | Photos, portraits, duotones, logos, the person's photos, and the kit's components with markup |
| `references/drawings.md` | The drawing library, how to place a drawing and label a teardown, and how to draw a new one |
| `references/motion.md` | The timing table and every motion attribute |
| `references/export.md` | Viewing, the download buttons, the export script, posting, and working with no browser |
| `examples/` | Eight study posts (fragments), for craft |
| `assets/kit.html` | The kit: CSS, motion engine, viewer, options bar, download buttons. Never read or retype it. |
| `assets/drawings/` | The hairline drawings, one SVG each, placed by the script |
| `assets/fonts/` | Geist and Geist Mono (SIL Open Font License), embedded by the script |
| `scripts/new_post.py` | Builds the post file, places drawings, embeds fonts and photos, prints the checks (Python 3, standard library) |
| `scripts/sanna-shoot.mjs` | Renders PNG, motion frames, the check, MP4 and PDF (Node 22+, a Chromium browser, ffmpeg for video) |
| `scripts/sanna-iso.js` | The isometric helper for drawing a new hairline figure |
