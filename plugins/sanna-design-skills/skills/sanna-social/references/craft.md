# Craft: what the strongest posts do

Drawn on 26 November 2026 from posts Konstantin picked: Cloudflare's receipt, Alta's funding, hone's hiring poster, ElevenLabs × Telus, ElevenLabs' panel, Base44 × GitHub, and Zapier's posts and link images on posts.design. Sizes below are measured on those posts and scaled to a 1080 px wide canvas. These are rules for composing, not layouts to copy: no other company's art, type or look.

## 1. One hero, everything else quiet

Every strong post has exactly one thing that is far bigger than the rest: a headline (hone «Design Engineer.»), a number (Alta «$80M»), one product object (Cloudflare's receipt), one lockup (ElevenLabs × Telus) or one photo. Everything else is small, about 26–34 px, and is there to label the hero.

- **The hero is at least 4× the size of the next thing.** A headline of 60 px next to text of 36 px has no hero; it is two things competing.
- **Name the hero before you build.** Write it down per option: «hero: the role», «hero: the receipt». If you can't, the option has no idea yet.
- **Two type sizes and a label.** A hero size, a text size and a label size. A fourth size means something should go.

## 2. Corners make the frame

Small facts sit in the corners, on the 64 px margin, and make the frame visible without a single line: the logo top left, a label top right («Vi ansetter», «Ny kunde», «Oslo», a date), a second fact bottom left or right. hone, Alta, ZapConnect and ElevenLabs all do this.

- **A corner label is one or two words,** Geist 500, 30 px, ink, sentence case. Not a sentence.
- **Top corners first.** Bottom corners only when the post needs a second fact (a date and a place).
- Corners hold their own line: the label's top lines up with the logo's top, to the pixel.

## 3. One left edge, a hard seam, thirds

- **Everything starts on the left margin:** logo, label, headline, text, and the photo's or card's left edge when it isn't edge to edge. Centre only a post that is symmetric on purpose, like a lockup.
- **Planes split about 70 / 30,** never 50 / 50 on a tall post. hone and Alta both put the hero in the big plane and the details in the small one.
- **The seam is one straight line** across the whole post. Nothing straddles it unless straddling is the idea (a card across the seam).

## 4. Construction you can see (optional)

Zapier's link images and Alta's funding post show their grid: hairlines run the full width or height, and the small plane is split into labelled cells («Led by» | «With participation from»).

- **Hairlines run edge to edge,** 2 px (`--hair`), `--line` on Paper. A hairline that stops short looks like a mistake.
- **A cell has a label and a thing:** «Ledet av» over a logo, «Når» over a date. Labels in `--fine`, things in ink.
- Use it when the post has two or three facts of the same kind. One fact doesn't need a grid.

## 5. The product as one object

Cloudflare doesn't show its dashboard, it shows a receipt printing. Zapier shows one pill («Next Gen Zaps · Beta») or three step cards. The product appears as **one object, big, saying one thing**.

- **70–85 % of the post's width,** so it reads on a phone.
- **Two to four rows at most,** with real words in them (a real name, a real amount, «Ferdig»).
- **Text inside it at 34–44 px,** larger than you'd think: it is the hero, not a screenshot.

## 6. A lockup can be the whole post

ElevenLabs × Telus is two logos and a thin ×, centred, on plain Paper. Base44 × GitHub is two logo pills joined by a dark link button. For a partnership, that's enough: the caption carries the sentence.

- **Logos at a logo's size, never a billboard's:** the lockup runs 45–60 % of the width (Sanna's mark about 64 px high), the two logos of equal weight (the kit evens their area) and the × on the post's centre line. Oversized logos look comic. The × is thin, about a third of the logos' height, in `--grey`.
- **Centred on the post's optical centre,** a little above the middle.
- On plain Paper, or on one calm crop of the hills, never both a lockup and a headline competing.
- **At most one word with it,** centred under the lockup («Ny kunde»). Corner labels and what the company does make it busy; the caption says that.
- **Each logo in its own colours.**

## 7. People, all in one treatment

ElevenLabs' panel puts four speakers in the same crop, the same tone and the same background, with the name and company beside each photo, not on it.

- **Same crop for every face:** head and shoulders, eyes on the same line.
- **One tone for all of them** (Sanna: the sepia portrait, or all in full colour), never mixed.
- **Name in ink, company or role in `--fine`, beside or under the photo,** top-aligned with it.

## 8. Words

- **The hero sentence is 2–8 words** and ends with a full stop: «Design Engineer.», «Rethink. Rebuild. Refound.», «Send email on Workers Free.»
- **A second line finishes it in a lighter voice:** hone's «Up to £160k» in a lighter weight, ElevenLabs' «New York» in grey, Sanna's orange second line.
- **A label is a word, not a phrase:** «Vi ansetter», «Oslo», «Ny kunde».
- **Two short lines can do a claim and a benefit:** «AI makes everyone a builder. Governance makes it safe.»

## 9. Restraint you can count

Before calling an option done, count:

| | At most |
|---|---|
| Elements (logo, label, hero, text, picture) | 5 |
| Type sizes | 3 (hero, text, label) |
| Orange moments | 1 |
| Kinds of picture | 1 |
| Alignments | 1 left edge, or centred on purpose |

## 10. Tone: every post is good news

The reference posts all celebrate: a raise, a hire, a partnership, a launch. None names a threat. Find the good news first, then the layout.

| Occasion | The good news to say | Never on the post |
|---|---|---|
| New customer, welcome | They chose Sanna; who they are, their people, what they build | A price, a receipt of what's included, service tiles, the dangers of their field |
| Partnership, integration | What the two make possible together, and for whom | A division of labour («de gjør X, vi gjør Y»), who is bigger |
| Event, talk, meetup | What people will learn or meet, who's on stage, when and where | Fear of missing out, «siste sjanse», a crowd that isn't there yet |
| Hiring | What the person gets and who they'll work with | Urgency, «vi trenger», a face that makes the role look filled |
| Launch | What the customer no longer has to do | Fines, deadlines as threats, fear of getting it wrong |
| Milestone, funding | Who made it happen, what it makes possible next | Bragging about size, competitors |

**A risky field** (security, debt, law, health): say what it makes possible for their customers, or leave the field to the caption and show their people. A security company keeps others safe; it doesn't break in. **The test:** put the post next to the news of a bad day at that company. If it would read wrong, rewrite it.

## 11. Surfaces, as sanna.no builds them

- **Three levels at most:** Paper; a warm-grey card (`--card`, corners 34, 12 px around) or a picture; in it a white tile or a lit card. A fourth level is boxes in boxes.
- **Inner corners are derived:** outer minus padding (34 − 12 = 22). The kit's tokens do it; a radius of your own pinches a corner.
- **A picture's edge** is the 10 % black ring drawn over the image, as sanna.no's MediaRing: never a border, never a tinted line.
- **Depth is the kit's:** a white tile gets a hairline ring and a 2–4 px contact shadow; a lit card casts its soft shadow only onto a picture. On Paper a big shadow is a halo.
- **One weight of rule:** hairlines are 2 px (`--hair`) in `--line`, the same on every post in a set.

## 12. Basics make the brand

A set reads as one brand when the basics repeat exactly: the same logo row in the same place, the same type scale, the same frame, the same palette, and every surface built the same way. The big brands in the references are recognisable from across a room because of this, not because each post is clever. Experiments are welcome on top of the basics, never instead of them.

## How Sanna does it

| Their move | Sanna's version |
|---|---|
| hone's role as a giant headline, labels in the corners | Geist Serif role name as the hero, «Vi ansetter» and «Oslo» in the top corners, a team photo or Paper below |
| Alta's big number over a picture, cells below | The number in Geist Serif as the hero on Paper, the hills in the big plane, «Ledet av» / «Med» cells under a hairline |
| Cloudflare's receipt printing | Sanna's receipt or one lit card, 75–85 % wide, on the hills, with the headline above it on Paper |
| ElevenLabs × Telus | `.duo` lockup centred on Paper or one calm crop of the hills, nothing else on the post |
| ElevenLabs' panel | Portraits in one treatment (one crop, one ground: when their backgrounds differ, put each on the same warm tile), names under each, a two-line serif headline on top |
| Zapier's grid lines | Hairlines edge to edge on Paper, labelled cells for facts |
