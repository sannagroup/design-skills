---
name: sanna-social
description: "Make on-brand Sanna posts for LinkedIn and Instagram (feed posts, carousels, stories, social video, «innlegg»), or update an existing Sanna post. For announcements, funding, partners, new customers, customer quotes, launches, new colleagues, job openings, deadlines and tips, events, milestones and seasonal greetings. Delivers one HTML page with five options to pick from, download buttons for PNG, MP4 and (carousels) PDF, the caption and the alt text. Use whenever anyone at Sanna asks for a post, an innlegg, a LinkedIn or Instagram image, a carousel, a story or a social video, in Claude, Claude Code, Lovable, Cursor or similar. Works with the person's own photos. Needs no other skill."
---

# Sanna social posts

**Version 1.2 · 28 October 2026.** Company-wide. The sister of the Sanna slides skill: same surfaces, same parts and the same motion, re-scaled for a phone held at arm's length.

**All paths in this skill are relative to the skill's folder** (the folder that holds this SKILL.md). Run the scripts from the folder where the post should go (the person's project, or your output folder), giving each script's full path; post files named in a command are relative to where you run it. Never write posts into the skill's folder.

**Why it is this strict.** People will keep making posts whatever we say, so this skill gives them clean supplies. Every choice that usually goes wrong is already made: the canvas, the grid, the type sizes, the colours, the motion, the pictures and the words. Change the words and the picture. Don't change the geometry.

## What you deliver

- **One HTML page** (one per format: the feed post and the story of the same news are two files). Opened in Chrome or Edge:
  - a bar at the top switches between **five options** (keys 1–5);
  - each option plays its motion once; a click replays it;
  - **download buttons** at the bottom: **PNG**, **MP4** and, for a carousel, **PDF** (a LinkedIn document).
- **The caption** as plain text, for each option.
- **The alt text**, written fresh: it describes the picture and includes every word on the post.
- **A short list of what the person must confirm:** every assumption you made, examples you kept, invented details, people's titles and handles, facts not in `references/facts.md`.

## How a person asks

With this skill installed (or attached), they write one paragraph:

> Using the sanna-social skill, make a **LinkedIn/Instagram** post about **[the news, in one sentence]**. Facts: **[numbers, names, date]**. Picture: **[a photo, a person on the team, a customer logo, or nothing]**. I want **[a still / a video / a carousel]** and the caption.

They open the page, say which option they want and what to change, and press **PNG**, **MP4** or **PDF** when it is right.

## How to make a post (for the AI)

Do this in order.

1. **Read before you write.** Read `references/brand.md` and `references/facts.md` in full, and this file. Read `references/parts.md` when the post uses a photo, a person, a logo or the product; `references/motion.md` before you add or move anything that animates.
2. **Ask for missing facts first, in one message.** If the post needs facts the brief doesn't give (the exact number, a date, the format or platform, which photo, names and titles, permission from the people shown), ask for all of them in **one** message before you build. If the person can't answer, or you are running without anyone to ask, assume, build, and list every assumption in the confirm list when you deliver.
3. **Write the message first:** the **one sentence** the post says, and the caption (rules below). If the brief is vague, show the sentence to the person and ask.
4. **Pick five options.** Start from the router below, then read `references/catalogue.md` (one row per template: when to use it, what to swap, the copy budget, what to use instead). Then read **only the template files you pick** in `templates/`. Pick by what the news *is*, not by how it looks: a template is a decision someone already made well.
   - The five differ **on purpose**: each is a different answer to the brief. Use a different template where several fit.
   - **When only one or two templates truly fit the news**, make the remaining options from those same templates with a different sentence, angle (the number, the customer, the product, the people) or picture. Never paste the news into an unrelated template (a number grafted onto a customer portrait or a product drawing) just to reach five. Say so on delivery: «Only 70 and 26 fit a milestone, so options 3–5 are 70 with other sentences.»
   - Name each by what it is: «Tallet først», «Kundens ord», «Produktet i bruk». Never «A» or «Variant 2».
   - **Every option obeys every rule.** Never make an option by changing colours, type sizes, the grid or the motion.
   - Put the option you would choose first, and say why in one line when you deliver.
   - **One option only** when the person asks for exactly one thing («use template 14», «just this text»), or when you are changing an existing post.
5. **Build the file with the script. Never retype the kit.**

   ```sh
   python3 scripts/new_post.py fjordbank.html \
     --option "Banken i appen=14-partner-bankflis" --option "To selskaper, ett lag=13-partner-lag" \
     --option "Avstemt før du våkner=30-lansering-flis" --option "Bankfeed, ingen CSV=14" --option "Fra lansering til drift=18"
   ```

   It writes one file: the kit (`assets/kit.html`), then one `<section class="variant" data-name="…">` per option holding its template whole, with Geist inside the file (it renders the same offline and in the Claude app). `--template 14` makes one post without the options bar; `--list` lists the templates. If you can't run code, copy `assets/kit.html` whole and paste each template whole where it says `<!-- posts go here -->`, inside its `<section>`.
6. **Change the words, in place.** Edit the file you just made; don't rewrite it.
   - Change only the **slots** the catalogue names under «swap»: words, numbers, pictures, the file name on a construction frame. Keep positions, sizes and timings.
   - **Everything in a template is an example** except the drawing and the layout: places («Kontoret vårt i Oslo»), links («Via lenken under»), dates, names, numbers and the `aria-label`s. Replace each one, or ask.
   - Stay inside the copy budget (below). If the copy doesn't fit, use the template named under «instead». Never shrink the type.
   - Use only facts from `references/facts.md` and the brief. In knowledge posts, every sentence of advice beyond the brief goes to the accountant to approve.
7. **Put the person's photo in last, with the script.** It goes into the file as a JPEG `data:` URL (at most 2160 px on the long side), so the page and its downloads work wherever the file is opened. Never type or paste base64 yourself.

   ```sh
   python3 scripts/new_post.py --edit fjordbank.html --photo team.jpg              # the office/team photo in every option
   python3 scripts/new_post.py --edit fjordbank.html --photo dsc04478=team.jpg     # a named picture only
   ```

   After that the file holds a very long `data:` line: change words with targeted edits or search, and don't print or read the whole file. Pictures from www.sanna.no stay as links. No photo from the person? See «The person's own photos» in `references/parts.md`.
8. **Check it.**
   - **If you can run code:** `node scripts/sanna-shoot.mjs fjordbank.html --frames 0,300,900,1600 --check`. It renders every post in the file in order (`fjordbank-1.png`, `fjordbank-2.png` … across all options), the four moments of the motion and a check overlay, and prints a summary: the orange count, text under 22 px, anything outside the zones, and the line count of every title, statement and quote. Look at each PNG at full size. Critique it as a design lead who will reject it. Make one full critique-fix-render pass over every option, then a second pass over everything you changed. Details and every option of the script: `references/export.md`.
   - **If you can't run code** (or no browser is found): count the characters in every slot against the budget, check every fact, read the copy aloud for doubled words, check the weekday of every date, and ask the person to open the file, press **S** for the still and send you a screenshot.
9. **Deliver:** the HTML file, the caption for each option, the alt text, the list to confirm (with every assumption), and ask which option to keep. The downloads come from the page itself, so don't render video for all five.
10. **When they pick one:** make their changes in the same file, delete the other sections (keep the chosen `<section class="variant">`: it names the download files) and deliver the file again. If they asked you for the files and you can run code, export them with the script (`--video`, `--pdf`; see `references/export.md`).

## Rules that are never broken

1. **The canvas is fixed:** portrait 1080 × 1350 (the default), square 1080 × 1080, story 1080 × 1920, landscape 1200 × 627 (a LinkedIn link image), banner 1584 × 396 (the LinkedIn page cover). Nothing reflows. No template is landscape or banner: build those from the parts on the grid in `references/brand.md`.
2. **Geist and Geist Mono only.** Weights 400 and 500. No italics, no caps.
3. **Only the colours in `references/brand.md`,** through the kit's tokens. Surfaces are Paper, Night or a full-bleed photo with a Night scrim.
4. **At most one orange element per post**, at full strength, landing last. Count them in the still. None is fine.
5. **No URLs on the image.** Never write «sanna.no», never an underlined link. The link goes in the caption. Contact is `hei@sanna.co` as plain text.
6. **One Sanna logo per frame,** the kit's, top-left. Customer and partner logos may appear as content (a logo wall, the customer's mark under their quote), in ink and optically sized. If the post shows the Sanna logo itself as content, set `data-logo="off"`.
7. **Nothing under 22 px,** including inside drawn product UI.
8. **The grid is law.** Titles at y 200. Statements anchored at bottom 120, or at y 200 when the content below needs the room. Nothing below H − 120 except a full-bleed picture.
9. **Markers never hang left of the grid.** A check sits *above* its item, on the column edge (`.mk`). When every item would get the same check, use no marker.
10. **No eyebrows.** Nothing small above a title, except the `.event` line above a bookend statement. `.event` is also the style for a short standfirst under a statement and for contact lines.
11. **Product is a Flate tile:** a white app card on a glyph inset, equal margins on all four sides (`data-fit`), one moment, 3–5 rows. Never a screenshot.
12. **Real people only under their real names.** Never a real photo under an invented name. Quotes are verbatim.
13. **Every number comes from `references/facts.md` or the brief.** Anything else is flagged to the person before posting.
14. **Animated and still.** Motion by default; `?still` gives the final frame. The kit does both. Don't break it.
15. **Every post has its own scope class** (`p-…`), and all its CSS is prefixed with it.

**What a Sanna post is not:** gradients, glassy cards, drop shadows, neon, emoji, confetti, clip-art; stock photos, AI images, icon packs, invented logos; fake newspapers, phones, browser windows or tweets; glyph pictures (suns, landscapes, objects drawn as glyph fields); peach or tinted backgrounds, washed-out orange; URLs, «link in bio» banners or hashtags on the image; text under 22 px, walls of text, more than one orange thing.

## What is the news? → template

| The news is… | First choice | Or, when… |
|---|---|---|
| **New funding** | `11-kapital-tall` (the amount is the news) | `12-kapital-pulter`: show what the money is for |
| **A partner** | `13-partner-lag` (the two of us as layers: what flows between) | `14-partner-bankflis`: the integration works and can be shown in the app |
| **A new office, or the whole team in one place** | `17-kontor-foto` | |
| **A new service** | `18-lansering-drift` (carousel: what, what's included, how to switch) | `30-lansering-flis`: one feature in the app |
| **A new customer** | `20-ny-kunde-foto` (they have a team photo and said yes) | No photo (logo file or not): `70-kunder-rutenett` with their name in the title and on the orange row (`references/parts.md`). Not `26-logovegg`: it buries the newcomer among eight others |
| **A customer quote** | `22-sitat-portrett` | `27-kundeportrett`: one customer in depth |
| **A customer story** | `24-kundehistorie` (carousel) | |
| **"Who uses Sanna?"** | `26-logovegg` | `70-kunder-rutenett`: the number is the point |
| **A feature in the app** | `30-lansering-flis` | `32-produkt-helt`: the product itself is the news |
| **A feeling about the product** (order, calm, time back) | `31-hairline-bilag` | |
| **How Sanna works** | `33-sprengskisse-lag` | |
| **Price** | `38-pris-femtedel` | |
| **A new colleague** | `40-ny-kollega-portrett` | `45-mot-teamet-karusell`: several at once |
| **Recruiting and culture** | `41-en-dag-i-sanna` (carousel) | `43-firedagersuke-hairline`: the four-day week |
| **A job opening** (confirm we are hiring) | `42-stilling-regnskapsforer` | |
| **Meet the team** | `45-mot-teamet-karusell` | |
| **A deadline** | `50-frist-dato` | `51-frister-maned`: the whole month |
| **Tips** | `53-tips-bilag` (carousel) | |
| **A misunderstanding** | `54-myte-fakta` | |
| **An event invitation** | `60-invitasjon-linjert` (feed) | `61-invitasjon-story`: Instagram story |
| **A speaker** | `64-foredragsholder` | |
| **After an event** | `67-takk-for-sist` | |
| **A milestone number** | `70-kunder-rutenett` (the number felt as cells) | `26-logovegg`: show who, not how many |
| **Christmas** | `75-jul-hairline` | |
| **Opening hours over a holiday** | `77-vi-tar-fri` (also Easter and summer) | |

No template counts a number up (`data-count`): in `70` the number stands still in the title while the cells fill. If nothing fits, build from the same parts (`references/parts.md`) on the same grid (`references/brand.md`), and copy the closest template's structure.

**A worked example.** The person writes: *«kan du lage en post om at Fjordbank-integrasjonen er live? bankfeed rett inn, ingen csv lenger. gjerne med noe animasjon»*.
1. **The sentence:** «Fjordbank er koblet til Sanna. Avstemt før du våkner.»
2. **The template:** a partnership that shows the product, so `14-partner-bankflis`: a square, two-frame carousel. The bank feed comes in, then one minute later it is reconciled. `13-partner-lag` (the two companies as layers) would be first if the point were the partnership, not the screen.
3. **Swap:** the title pair, the bank's name in the app bar, the three transactions (example data). Nothing else.
4. **The caption:** «Fjordbank-kunder: regnskapet ditt er nå koblet rett til banken.» A short paragraph on what that means (no more CSV exports), then the link.
5. **The five options:** «Banken i appen» (`14`, recommended), «To selskaper, ett lag» (`13`), «Avstemt før du våkner» (`30`, the sentence as the statement), «Bankfeed, ingen CSV» (`14` with the CSV angle in the title pair), «Fra lansering til drift» (`18`). Built with the `new_post.py` command in step 5 above.
6. **Deliver:** `fjordbank.html` with the five options, a caption for each, the alt text, and «The transactions in the card are example data.» The person picks «Banken i appen», asks for «07.00» to become «06.30», and presses **MP4**.

## Type budget essentials

- **Fit before you shrink.** Budget about **20 characters per line** for `.statement` (936 px wide) and about **30** for `.title` (856 px). Titles and statements run 2–3 lines, never 4.
- **The render decides.** The catalogue's budget is a guide. If a title or statement runs to more lines than the template's example, shorten it until it doesn't. A balanced break can still split a phrase («Lær / MVA»): read every line break.
- **A customer quote is verbatim** and can't be cut, so it follows its template's budget (up to 5 lines in `22` and `24`, 8 in the narrow column of `27`). A longer quote goes to a template with more room.
- **Every title is a pair:** `Ink sentence. <span class="grey line">Grey sentence.</span>` The grey sentence finishes or qualifies the ink one.
- **Numbers** use a space as the thousands separator (`2&nbsp;100`, `4&nbsp;490 kr`). Count-ups never on years, percentages or single digits.
- **Copy** is short, concrete and warm, like sanna.no. Titles are claims, not labels (an invitation's title may be the event's name). Sentence case, «guillemets», an en dash for ranges, no exclamation marks.
- If a line breaks badly, shorten the copy. Never make the type smaller.

## Writing the post and the caption

1. **The sentence first.** If it doesn't fit in a `.statement` or a `.title` pair, it is too long. Cut it.
2. **Claims, not labels.** «Lønn er nå en del av Sanna.», not «Nyhet: lønn».
3. **The image carries the news; the caption carries the detail.** Who, why, the link and the thanks go in the caption, not on the image.
4. **Caption, LinkedIn:**
   - The first line works alone: it shows before «…se mer». No «Vi er glade for å kunne meddele».
   - Then 2–4 short paragraphs.
   - The link on its own line, if there is one.
   - Tag real people and companies by name. Tagging: without the @handles, write names in plain text and ask for the handles in the confirm list.
   - No more than three hashtags, at the end, or none.
   - No emoji walls. At most one, and only if the person asks for it.
5. **Caption, Instagram:** shorter. The first sentence is the hook. Write «lenke i bio» only if the link matters. Hashtags at the end, five at most.
6. **Language:** Norwegian bokmål by default. In English, rewrite to fit: never shrink the type.
7. **No placeholders ship.** No «XX», no «Lorem», no real person under an invented name, no invented quote.

## Changing an existing post

When the person gives you a post made with this skill (the HTML file, or a file name in their project) and asks for a change, **edit that file in place**. Don't start again.
- Look first: the options in it, the templates, the words, the pictures. If it holds an embedded photo (a long `data:` line), search for what you need instead of reading it whole.
- Change only what was asked. Keep everything else exactly as it is: the words, the picture, the timings, the kit.
- A new photo goes in with `python3 scripts/new_post.py --edit post.html --photo NAME=photo.jpg`.
- Don't swap or «upgrade» the kit unless the change needs something the old kit lacks. If it does, say so and ask first.
- No new options unless they ask for alternatives.
- Tell them in one line what changed.

Start again only when one of these is true, and say so in one sentence:
- they ask for a different post;
- the change touches almost everything (the news, the format, the template);
- the file wasn't made with this skill (a PNG, a Canva file). Rebuild it with a template, keeping their words and picture where they still fit.

## What we say no to, and what to offer instead

| They ask | We say | Offer instead |
|---|---|---|
| «Make the logo bigger» | One logo, at the kit's size | A post where the logo *is* the content (`data-logo="off"`) |
| «Add our URL» / «add a QR code» | The link goes in the caption | A clear call to action in the grey line |
| «Make the text smaller so it fits» | The type sizes are fixed | Shorter copy, or a carousel |
| «Can it bounce / spin / sparkle?» | One calm curve | The arrival is the motion |
| «Use this stock photo / an AI image» | Real pictures only | Our photo library (`references/parts.md`), a hairline drawing, or type only |
| «Add emojis / hashtags to the image» | Never on the image | In the caption, sparingly |
| «Put the price / both logos / five points in it» | One idea per post | A carousel |

## QA checklist

Render it and look at it at full size. One full critique-fix-render pass over every option, then a second pass over everything you changed.
- [ ] One idea. Readable at a third of the size in 1.5 s.
- [ ] The title or statement is a pair, 2–3 lines, with no orphan word. Nothing under 22 px.
- [ ] Every edge on the grid: titles at y 200, statements anchored at bottom 120 (or top y 200 where the template puts them there), nothing below H − 120. Stories: everything inside y 250–1580.
- [ ] One orange element, at full strength, landing last. No peach surfaces.
- [ ] No URL, no eyebrow, no invented logo, no mock artefact, no glyph picture.
- [ ] One Sanna logo. Customer and partner logos only as content.
- [ ] App card: equal margins, one moment, 3–5 rows, no accidental wraps.
- [ ] Every fact from `references/facts.md` or the brief; quotes verbatim; real people under their real names.
- [ ] Every example in the template replaced or flagged (places, links, dates, names, `aria-label`s).
- [ ] Motion: t=0 at a third of the size is already a post; at 0.3 s, 0.9 s and 1.6 s every frame looks intentional; nothing half-transparent over texture; landed by 2.5 s.
- [ ] Faces clear of the text and the crop.
- [ ] Caption and alt text written; the list to confirm is in your message.

## Files in this skill

| File | What it is | Read it |
|---|---|---|
| `references/catalogue.md` | Every template, one row each: when to use, swap, budget, instead, format, frames, surface, picture, permission | Always, before you pick the five |
| `templates/NN-slug.html` | 32 finished templates in 7 families, each with its `@meta` comment (the export script reads the budget from it) | Only the ones you pick |
| `references/brand.md` | The idea, surfaces and colour, type sizes, canvas, grid and zones, carousels | Always, in full |
| `references/facts.md` | Facts, approved lines, customer quotes, Norwegian deadlines | Always, in full |
| `references/parts.md` | Photo library, team portraits, customer duotones and logos, the person's own photos, construction frame, Flate tile, drawings, charts, article attributes | When the post uses a picture, a person, a logo or the product |
| `references/motion.md` | The timing table and the motion attributes | Before you add or move anything that animates |
| `references/export.md` | Viewing the page, the download buttons, the export script, posting, cover and alt text, the Claude app | When you check, export or tell the person how to post |
| `references/drawings.md` | The isometric helper `scripts/sanna-iso.js` and how to draw a new hairline figure | Only when no template's drawing fits |
| `assets/kit.html` | The kit: CSS, motion engine, viewer, options bar, download buttons | Never read or retype it; `scripts/new_post.py` copies it |
| `assets/fonts/` | Geist and Geist Mono (woff2, SIL Open Font License) | Never; `scripts/new_post.py` embeds them |
| `scripts/new_post.py` | Builds the post file (kit + templates + fonts) and embeds photos | Run it (Python 3, standard library) |
| `scripts/sanna-shoot.mjs` | Renders PNG, motion frames, the check, MP4 and PDF | Run it (Node 22+, a Chromium browser, ffmpeg for video) |
| `scripts/sanna-iso.js` | Isometric drawing helper | Run it via Node, as `references/drawings.md` shows |
