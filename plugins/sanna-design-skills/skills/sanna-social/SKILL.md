---
name: sanna-social
description: "Makes on-brand Sanna posts for LinkedIn and Instagram (innlegg, SoMe-poster, feed posts, karuseller and carousels, stories, social video, link images, page banners), or updates an existing Sanna post. Use whenever anyone at Sanna asks for a post, an innlegg, a LinkedIn or Instagram image, a carousel, a story or a social video: announcements, funding, partners, new customers, customer stories and quotes, launches, new colleagues, job openings, team and culture, deadlines, tips, events and invitations, milestones, holidays and seasonal greetings, in Norwegian or English. Composes every post fresh on the Sanna brand system (Geist, Paper and Night, one orange, the 12-column grid, the kit's motion and parts) and delivers one HTML page with five distinct options and download buttons for PNG, MP4 and PDF, with the captions and the alt text in the reply. Works with the person's own photos, in Claude, Claude Code, Lovable, Cursor or similar. Needs no other skill."
---

# Sanna social posts

Version 3.0 · 30 October 2026. Company-wide. The sister of the Sanna slides skill: the same brand, re-scaled for a phone held at arm's length.

All paths in this skill are relative to its folder. Run the scripts from the folder where the post should go, giving each script's full path. Never write posts into the skill's folder.

The skill has three layers. **The essence** is fixed: break it and it isn't Sanna. **The techniques** are the toolbox, with the values that make each one look right. **The composition** is yours: which techniques, where, and how the post arrives. Two people given the same brief should make clearly different posts that are both unmistakably Sanna.

## What you deliver

- **One HTML page** per format (a feed post and its story are two files). In Chrome or Edge it has an options bar (keys 1–5), plays each option once, and has download buttons for **PNG**, **MP4** and, for a carousel, **PDF**.
- **Five options**, each a different answer to the brief (see [The five options](#the-five-options)).
- **A caption** for each option, **the alt text**, and **the list to confirm**, in your reply (the page has no place for them). When the reply can't hold them, as in a tool that only shows files, write them to a `.txt` next to the HTML file.

## 1 · Essence: never broken

- **Geist and Geist Mono, 400 and 500.** No other font, no italics, no caps, nothing heavier: size and grey carry the hierarchy, so the voice stays calm.
- **Colour only through the kit's tokens:** Paper and Night surfaces, ink or milk type with grey for the second voice, the mosaic tints, green for done (never text). A colour of your own is no longer Sanna's.
- **Orange is optional: none, or one mark at most,** on the thing to remember, landing last: a word, a dot, a thin line, a drawing's accent, under 1.5 % of the canvas. Two orange things mark nothing. Lit words are one way among several, not the default; many good posts have no orange at all.
- **One Sanna logo, the kit's.** Customer and partner logos only as content, in ink. `data-logo="off"` when the post shows the logo as content.
- **Real facts, real people, real words.** Numbers, dates and names from `references/facts.md` or the brief, else on the confirm list. Real photos only under real names; quotes verbatim, with no orange, highlight or cut inside them.
- **Real pictures only:** our photos, our product redrawn, hairline drawings, glyphs, or type. No stock, no AI imagery, no emoji, no icon packs, no invented logos, because they read as anyone's.
- **No URLs on the artwork:** no «sanna.no», QR codes or hashtags; the link goes in the caption. Contact is `hei@sanna.co` as plain text.
- **Nothing under 22 px,** including inside drawn UI, because a phone shows the post at a third of its size. **Text never on a busy pattern or a face:** on Paper, Night, the scrim or inside a white card.
- **The frame:** the canvases are fixed (portrait 1080 × 1350, square 1080 × 1080, story 1080 × 1920, landscape 1200 × 627, banner 1584 × 396) and text stays inside the 72 px margins (60 on landscape; a story's text in y 250–1580, under Instagram's bars). Pictures, panes, fields and drawings may bleed off the canvas edge.
- **The kit's chrome stays:** the logo, the options bar, the downloads, `?still` and reduced motion. Never retype or edit `assets/kit.html`; the script copies it.
- **Motion explains, then rests:** one ease-out curve, no bounce, nothing loops, everything landed by 2.5 s. t=0 is the thumbnail, so the first frame is already a post: when type is the picture, the main statement or title is there at t=0 (no `data-words`, no `data-in`), and only the smaller parts arrive.

**Not Sanna:** gradients beyond the scrim and the kit's own top light, glass, neon, confetti, clip-art; fake phones, tweets or newspapers; flags, nisser and seasonal props; washed-out orange; «link in bio» banners; walls of text.

## 2 · Techniques: the toolbox

**Read [references/techniques.md](references/techniques.md).** It describes each technique as craft: what it is, when it shines, the values that matter and the markup. In short:

- **Type as the image:** statements, title pairs (ink and grey), big numbers in type, the date lockup, lit words.
- **Hairline drawings and teardowns:** isometric figures from `assets/drawings/` or drawn new with `scripts/sanna-iso.js`, glyph-textured, their accent as the orange.
- **Glyphs:** texture on drawings, glyph fields as a surface or a band, a photo resolving out of glyphs, glyph cells counting real things.
- **Mosaic fields** in sand (calm), peach (people) and green (done).
- **Photography:** full bleed with the scrim, on the grid, in a construction frame, duotones.
- **Cards:** the app card on a Flate tile, the status card, the team card.
- **Surfaces and splits:** Paper, Night, panes at any proportion.
- **Quotes, two ways:** the duotone as the field, or the portrait resolving in a construction frame.
- **Charts and lists:** bars, meters, counters, steps, facts grouped by space.
- **Motion:** rise, lift, fade, words, counters, drawings assembling, glyph resolve, lit words.

**The grid** is the tool that holds them: 12 columns, 72 px margins, 24 px gutters. Column *n* starts at x = 72 + (n − 1) × 80, *k* columns are 80k − 24 wide. The logo sits at (72, 72).

## 3 · Composition: your job

- **Find the idea before the layout.** What should the reader remember after 1.5 seconds at a third of the size? That decides the rest.
- **One idea, one bold move:** a huge number, a drawing bled off the edge, a photo across two thirds, a glyph band, an unexpected crop. Keep everything else quiet. **Take one thing away** before you call it done.
- **Align to the grid; break it with intent.** Tops align, groups hold together, air does the work a line would. Leave at least 40 % of the post empty.
- **Combine techniques freely:** a drawing over a glyph band, a big number beside a team card, a status card on a green mosaic, a photo with a statement on a Night pane. The essence is the only limit.
- **Compose the feed, not the post:** vary scale, surface and technique from post to post; alternate Paper and Night; an emotional turn gets the photo.
- **Editorial, not SaaS:** generous air, big confident type, small mono details, cinematic photos. No feature grids or icon rows.
- **Stage the arrival:** the first frame is a poster, the motion shows the reading order, then the post rests.
- **Let real things carry it:** a real photo beats a drawing, a drawing beats invented UI, and type alone beats all of them when the sentence is strong.

**Story shapes to think with:** hiring shows the work and the people, not «Vi ansetter» (only when the brief says Sanna is hiring). New colleagues and customers: their name, photo or words carry the post. Events: what, when, where as facts. Seasons: one object, drawn, and one warm line. Deadlines and tips: the date or the rule is the hero. Milestones: the number in type with a source. A LinkedIn banner stays up for months: no dates. A carousel is 2–5 frames: frame 1 hooks, the inner frames share a rhythm, the last one closes.

## The five options

The options are where the creativity shows. Each is a composition you design, not a variation of one layout.
- **Ideas before layout.** Before you design anything, write 8–10 rough ideas in a line each: a metaphor, an object, a crop, a number, a person, a sentence. Drop the first, most obvious one, then pick the five that differ most from each other. Two people with the same brief should get different posts, and the obvious idea is the one everybody gets.
- **At least one option uses something the library doesn't hand you:** a newly drawn object (`scripts/sanna-iso.js`), a new glyph pattern, an unexpected crop of a photo. The library drawings, the approved lines and the study examples are a resource, not the default answer.
- **Build each from a different technique** (type alone, a drawing, a glyph field, a photo, the product, a quote, a counted quantity) or a different angle (the number, the people, the object, the feeling). If two options use the same technique, redesign one.
- **Never make an option by changing colours, sizes or the grid.** Every option obeys the essence.
- **Name each by what it is:** «Tallet først», «Kundens ord», «Lyset». Never «A» or «Variant 2».
- **Recommend one:** put it first and say why in one line. Make one option only when the person asks for exactly one, or when you change an existing post.

## Making a post

1. **Read** `references/techniques.md` and `references/facts.md`. Read `references/brand.md` for tokens and formats, `references/parts.md` for photos, people, logos and the product, `references/drawings.md` for a drawing, `references/motion.md` before you change a timing.
2. **Ask for missing facts first, in one message:** the number, the date, the format, which photo, names and titles, and permission from the people shown. If nobody can answer, assume, build, and put every assumption on the confirm list.
3. **Write 8–10 rough ideas, then the sentences.** Drop the obvious first idea and keep the five that differ most (see [The five options](#the-five-options)). Write each option's sentence first, then its caption.
4. **Design the five options,** each as a fragment file: a `<style>` with every rule prefixed by the post's scope class (`.p-…`, unique in the file), and one `<article class="post p-…" data-surface="…" aria-label="…">` per frame. Prefix your own classes too (`.p-pris .p-pris-bar`): the kit uses short names such as `.bar` and `.frame`.
5. **Build the file:**
   ```sh
   python3 scripts/new_post.py fjordbank.html \
     --option "Banken i appen=banken.html" --option "Avstemt før du våkner=avstemt.html" \
     --option "To lag=lag.html" --option "Tallet=tallet.html" --option "Klokka sju=morgen.html"
   ```
   It writes the kit, Geist and the drawings in place, and prints the checks for each option. `--post one.html` makes a single post. If you can't run code, copy `assets/kit.html` whole and paste each fragment, inside `<section class="variant" data-name="…">`, where it says `<!-- posts go here -->`.
6. **Add the person's photo last:** `python3 scripts/new_post.py --edit fjordbank.html --photo team.jpg` (or `--photo dsc04478=team.jpg`). The file then holds a long `data:` line: make targeted edits and never print it whole.
7. **Check it:** `node scripts/sanna-shoot.mjs fjordbank.html --frames 0,300,900,1600 --check`. Look at every PNG at full size, t=0 included, and critique each option as a design lead who wants to reject it. After any edit, run `--edit` again. With no browser, see `references/export.md`.
8. **Deliver:** the file, and in your reply a caption for each option, the alt text and the confirm list (or a `.txt` next to the file when the reply can't hold them). Ask which option to keep.
9. **When they pick one,** make their changes in the same file and delete the other `<section>`s. Export files (`--video`, `--pdf`) only when they ask.

**What the checks print.** `✗` is the essence broken: fix it. That is two orange things or an orange field, text under 22 px, text outside the frame, text on a mosaic field, a font, weight or colour outside the kit, a shadow, a URL, a wrong weekday. `consider` is a layout hint (an empty band, a hairline, a box ending in the margin, a glyph pattern, two fields): weigh it, and keep what you did on purpose. `numbers not in facts.md` goes on the confirm list.

## Writing the post, the caption and the alt text

- **Claims, not labels:** «Regnskapsførerne våre jobber fire dager i uka.», not «Nyhet: firedagersuke». An invitation may use the event's name; a greeting may simply greet.
- **The image carries the news, the caption the detail:** who, why, the link and the thanks.
- **The voice:** short, concrete and warm, like sanna.no. Sentence case, «guillemets», an en dash for ranges, no exclamation marks, Norwegian bokmål by default. English is rewritten, not translated, with dates as «5 November».
- **No placeholders ship.** Advice beyond the brief goes to an accountant to approve.
- **LinkedIn caption:** the first line works alone (it shows before «…se mer»); then 2–4 short paragraphs and the link on its own line. Tag real people and companies by name and ask for handles. Three hashtags at most, at the end.
- **Instagram caption:** shorter; the first sentence hooks. «Lenke i bio» only if the link matters. Five hashtags at most.
- **Alt text:** written fresh, describing the picture and including every word on the post.
- **The confirm list:** every assumption, every piece of example data, people's titles and handles, numbers the build flagged, permission from everyone shown.

## Changing an existing post

Edit the file in place. Look first, change only what was asked, and keep the kit. A new photo goes in with `--edit --photo`. Add no new options unless asked. Say in one line what changed. Start again only for a different post, a change that touches nearly everything, or a file not made with this skill, and say so in one sentence.

| They ask | Offer instead |
|---|---|
| «Make the logo bigger» | One logo at the kit's size, or a post where the logo *is* the content |
| «Add our URL» or «a QR code» | The link in the caption, a call to action in the grey line |
| «Make the text smaller so it fits» | Shorter copy, or a carousel |
| «Use this stock photo» or «an AI image» | Our photo library, a hairline drawing, or type alone |
| «Put the price, both logos and five points in it» | One idea per post, or a carousel |

## Study examples

`examples/` holds nine finished posts. Each is **one way it was done**, never a template or a catalogue: study them for craft, then make your five options look unlike them. Everything specific in them is example data. `python3 scripts/new_post.py --list` lists them.

| Example | The craft to take from it |
|---|---|
| `bookend-drawing` | A textured drawing bled decisively off the edge, its accent as the one orange |
| `bookend-split` | Two surfaces: the words on Paper, one drawing centred in a Night pane; a greeting with no props |
| `photo-bleed` | Words over a photo: the scrim, the milk logo, a slow drift |
| `app-card` | The product without a screenshot: equal margins, the tile as the poster |
| `quote-field` | The duotone as the field, the verbatim quote on Paper with a hanging « |
| `quote-frame` | The portrait resolving out of glyphs in a construction frame, a face at t=0 |
| `number-hero` | A number that is the post, in type, still in the thumbnail |
| `carousel-launch` | Rhythm across frames; a teardown with labels; a done card on a green mosaic |
| `story-invite` | The story's safe zone and an invitation's facts grouped by space |

## Files

| File | What it is |
|---|---|
| `references/techniques.md` | The toolbox: every technique as craft, with values and markup. Read it. |
| `references/facts.md` | Facts, deadlines, approved lines, verbatim customer quotes. Read it. |
| `references/brand.md` | Colour tokens, type scale, canvases, zones, panes, carousels and stories |
| `references/parts.md` | Photos, portraits, duotones, logos, the person's photos, and the kit's components with markup |
| `references/drawings.md` | The drawing library, labelling a teardown, drawing a new one |
| `references/motion.md` | The timing table and every motion attribute |
| `references/export.md` | Viewing, the download buttons, the export script, posting, no browser |
| `examples/` | Nine study posts (fragments) |
| `assets/kit.html` | The kit: CSS, motion engine, viewer, options bar, downloads. Never read or retype it. |
| `assets/drawings/`, `assets/fonts/` | The hairline drawings; Geist and Geist Mono (SIL Open Font License) |
| `scripts/new_post.py` | Builds the post file, places drawings, embeds fonts and photos, prints the checks (Python 3) |
| `scripts/sanna-shoot.mjs` | Renders PNG, motion frames, the check, MP4 and PDF (Node 22+, a Chromium browser, ffmpeg for video) |
| `scripts/sanna-iso.js` | The isometric helper for drawing a new figure |
