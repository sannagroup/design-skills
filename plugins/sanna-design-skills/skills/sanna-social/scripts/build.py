#!/usr/bin/env python3
"""Build a board of Sanna posts from the fragments you wrote. Python 3 standard library only.

  python3 scripts/build.py event.html --title "Frokost med Heist" --option "Kortet=a.html" --option "Folkene=b.html"
  python3 scripts/build.py event.html --option "Kortet=a.html" --formats portrait,square,wide,story
  python3 scripts/build.py --list                      the examples (examples/*.html), one line each

A fragment is one <article class="post"> (several make a carousel), written with the parts in references/markup.md.
Every option is built in each format (default: portrait 4:5, square 1:1 and wide 16:9) from the same markup: the kit
lays it out per format. Pictures, logos and fonts go into the file, so it works anywhere and offline.
Every build prints the checks. ✗ breaks the system: fix it. · is worth a look.
"""
import base64, html, json, mimetypes, pathlib, re, subprocess, sys, tempfile

SKILL = pathlib.Path(__file__).resolve().parent.parent
ASSETS = SKILL / "assets"
FORMATS = ["portrait", "square", "wide", "story"]
RANGES = {
    "latin": "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, "
             "U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
    "latin-ext": "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, "
                 "U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF",
}
SOFT = ["pillars-0-soft", "frame-1-soft", "pillars-2-soft", "inset-2-green-soft", "frame-0-soft", "pillars-1-soft", "frame-2-soft", "inset-0-peach-soft"]
CLASSES = {"post", "logos", "quote", "by", "bleed", "pic", "card", "lockup", "bar", "pill", "body", "msg", "me", "who",
           "tiles", "tile", "person", "frame", "pair", "number", "fig", "logo"}
LAYOUTS = ["rag", "pebbles"]   # Trappa and Småstein; no data-layout is the default stack
THREAT = re.compile(r"\b(innbrudd|angrep|trussel|svindel|frykt|farlig|panikk|krise|bot|straff|risiko|hacker)\w*", re.I)
problems = []


def die(msg):
    print("✗ " + msg, file=sys.stderr)
    sys.exit(1)


def data_url(path, max_side=1800):
    path = pathlib.Path(path)
    mime = mimetypes.guess_type(path.name)[0] or ("image/webp" if path.suffix == ".webp" else "application/octet-stream")
    raw = path.read_bytes()
    if mime in ("image/jpeg", "image/png") and len(raw) > 1_500_000 and mime != "image/svg+xml":
        raw = shrink(path, max_side) or raw
        mime = "image/jpeg" if raw[:2] == b"\xff\xd8" else mime
    return f"data:{mime};base64,{base64.b64encode(raw).decode()}"


def shrink(path, side):
    """A big photo from the person, made web-sized: Pillow if it is there, else macOS sips, else as it is."""
    try:
        from PIL import Image, ImageOps
        import io
        im = ImageOps.exif_transpose(Image.open(path)).convert("RGB")
        im.thumbnail((side, side))
        buf = io.BytesIO(); im.save(buf, "JPEG", quality=86); return buf.getvalue()
    except Exception:
        pass
    try:
        with tempfile.TemporaryDirectory() as t:
            out = pathlib.Path(t) / "p.jpg"
            subprocess.run(["sips", "-Z", str(side), "-s", "format", "jpeg", str(path), "--out", str(out)], check=True, capture_output=True)
            return out.read_bytes()
    except Exception:
        return None


def fonts():
    css = []
    for subset in ("latin-ext", "latin"):
        data = base64.b64encode((ASSETS / "fonts" / f"Geist-{subset}.woff2").read_bytes()).decode()
        css.append(f"@font-face {{ font-family: 'Geist'; font-weight: 300 600; font-display: block; src: url(data:font/woff2;base64,{data}) format('woff2'); unicode-range: {RANGES[subset]}; }}")
    mono = base64.b64encode((ASSETS / "fonts" / "GeistMono-latin.woff2").read_bytes()).decode()
    css.append(f"@font-face {{ font-family: 'Geist Mono'; font-weight: 400; font-display: block; src: url(data:font/woff2;base64,{mono}) format('woff2'); }}")
    serif = base64.b64encode((ASSETS / "fonts" / "GeistSerif-Square.woff2").read_bytes()).decode()
    css.append(f"@font-face {{ font-family: 'Geist Serif'; font-weight: 400; font-display: block; src: url(data:font/woff2;base64,{serif}) format('woff2'); }}")
    return "<style>\n" + "\n".join(css) + "\n</style>"


def find(kind, name, base):
    """A picture or logo by name: the kit's own, or a file next to the fragment."""
    if "." in name and (base / name).exists():
        return base / name
    folder = {"photo": "photos", "art": "art", "logo": "logos"}[kind]
    for ext in (".webp", ".svg", ".png", ".jpg"):
        f = ASSETS / folder / (name + ext)
        if f.exists():
            return f
    have = ", ".join(sorted(p.stem for p in (ASSETS / folder).iterdir() if not p.name.startswith(".")))
    die(f"There is no {kind} called «{name}». The kit has: {have}. Or put the file next to the fragment and name it with its extension.")


def words(s):
    return [w for w in re.split(r"\s+", re.sub(r"<[^>]+>", " ", s)) if re.search(r"\w", w)]


def check(label, art):
    def bad(m): problems.append(f"✗ {label}: {m}")
    def hint(m): problems.append(f"· {label}: {m}")
    if re.search(r"\sstyle=", art): bad("no style attributes: the kit sets every size and colour. Use data-pos / data-zoom for a crop.")
    if re.search(r"<(style|script)\b", art): bad("no <style> or <script> in a post.")
    for cls in re.findall(r'class="([^"]+)"', art):
        for c in cls.split():
            if c not in CLASSES: bad(f"«{c}» is not a kit class (references/markup.md lists them).")
    h1 = re.search(r"<h1\b[^>]*>(.*?)</h1>", art, re.S)
    if not h1: bad("no headline (<h1>)."); return
    head = h1.group(1)
    n = len(words(head))
    if "quote" in h1.group(0):
        if n > 24: bad(f"the quote has {n} words: pick a shorter one (24 at most); a quote is never cut.")
    elif n > 16: bad(f"the headline has {n} words; 12 or fewer reads in a glance, 16 is the limit.")
    elif n > 12: hint(f"the headline has {n} words: can one go?")
    if "quote" not in h1.group(0):
        if head.count("<em>") != 1: bad("the headline has one <em>: its second line, in orange.")
        else:
            one, two = (re.sub(r"<[^>]+>", "", x).strip() for x in head.split("<em>", 1))
            total = len(one) + len(two)
            if total > 76 or max(len(one), len(two)) > 48:
                bad(f"the headline is {total} characters ({len(one)} + {len(two)}): it runs past three lines and squeezes the window. 60 or fewer, each line of thought under 48.")
            elif total > 64:
                hint(f"the headline is {total} characters: about 30 make one line of a 4:5 post, so it may run to four lines. Can it be three?")
    layout = (re.search(r'data-layout="([^"]*)"', art.split(">")[0]) or [None, None])[1]
    if layout is not None and layout not in LAYOUTS: bad(f"«{layout}» is not a layout: {', '.join(LAYOUTS)}, or none for the default stack.")
    if layout == "pebbles":
        if re.search(r'<figure\b', art): bad("Småstein has no window: the pebbles in the headline are the pictures.")
        pebbles = re.findall(r"<i\b[^>]*>", head)
        if not 1 <= len(pebbles) <= 2: bad(f"Småstein: one or two pebbles (<i data-art>) in the headline, not {len(pebbles)}.")
        for tag in pebbles:
            m = re.search(r'data-art="([^"]+)"', tag)
            if not m or "data-photo" in tag: bad("a pebble holds the hills only: <i data-art=\"…-soft\"></i>, never a photo or a face.")
            elif not m.group(1).endswith("-soft") or m.group(1).startswith("qs-") or "." in m.group(1):
                bad(f"«{m.group(1)}» in a pebble: a picture inside a mask is always blurred, and a pebble holds the hills. Use one of {', '.join(SOFT + ['panel-meadow-soft'])}.")
    else:
        if not re.search(r'<figure\b', art): bad("no window (<figure>).")
        if "<i" in head: bad("pebbles (<i>) in a headline belong to Småstein: add data-layout=\"pebbles\" or take them out.")
    if layout == "rag" and re.search(r'<figure\b[^>]*class="(tiles|person|number)', art): bad("Trappa holds a photo, the hills or a logo: tiles, people and a number keep the default stack.")
    if layout == "rag" and "<div class=\"card" in art: bad("Trappa has no card: the headline is the words, the window is the picture.")
    card = re.search(r'<div class="card[^"]*">(.*?)</div>\s*</figure>', art, re.S)
    if card and len(words(card.group(1))) > 30: bad(f"the card has {len(words(card.group(1)))} words: 30 at most, the rest goes in the caption.")
    for tag in re.findall(r'<[^>]*class="(?:fig|tile)"[^>]*>', art):
        m = re.search(r'data-art="([^"]+)"', tag)
        if m and not m.group(1).endswith("-soft"):
            bad(f"«{m.group(1)}» is used as a mask (the number or a tile icon): a picture inside a mask is always blurred. "
                f"Use a -soft copy ({', '.join(SOFT + ['panel-meadow-soft'])}), or leave data-art out and the kit picks one.")
    tiles = len(re.findall(r'class="tile"', art))
    if tiles and not 2 <= tiles <= 4: bad(f"{tiles} tiles: two, three or four.")
    every = re.sub(r"<[^>]+>", " ", art)
    if THREAT.search(every): bad(f"«{THREAT.search(every).group(0)}» on a post: every post is good news.")
    if re.search(r"https?://|www\.|#\w", every): bad("no links, URLs or hashtags on a post: they go in the caption.")
    if "!" in every: hint("an exclamation mark: Sanna's voice doesn't need one.")
    if not re.search(r'aria-label="[^"]{12,}"', art.split(">")[0]): bad("the <article> needs an aria-label with every word on the post (the alt text).")


def option(name, frag, formats, seed):
    base = frag.parent
    text = frag.read_text(encoding="utf-8")
    arts = re.findall(r"<article\b.*?</article>", text, re.S)
    if not arts: die(f"{frag} has no <article>.")
    used = {}
    for kind, attr in (("photo", "data-photo"), ("art", "data-art"), ("logo", "data-with")):
        for n in re.findall(rf'{attr}="([^"]+)"', text):
            used[f"{kind}/{n}"] = find(kind, n, base)
    if 'class="tiles"' in text:
        for n in SOFT: used[f"art/{n}"] = find("art", n, base)
    if 'class="fig"' in text and 'data-art=' not in re.search(r'<[^>]*class="fig"[^>]*>', text).group(0):
        used["art/pillars-1-soft"] = find("art", "pillars-1-soft", base)
    for i, a in enumerate(arts):
        check(f"{name}{f' {i + 1}' if len(arts) > 1 else ''}", a)
    slots = []
    for f in formats:
        tag = f'<article data-format="{f}" data-seed="{seed}"'
        slots.append("".join('<div class="slot">' + re.sub(r"<article\b", tag, a, count=1) + "</div>" for a in arts))
    board = (f'<section class="option" data-name="{html.escape(name)}"><div class="row">{"".join(slots)}</div>'
             f'<div class="cap"><span>{seed + 1:02d}</span><b>{html.escape(name)}</b></div></section>')
    return board, used


def main():
    a = sys.argv[1:]
    if not a or a[0] in ("-h", "--help"): print(__doc__); return
    if a[0] == "--list":
        for f in sorted((SKILL / "examples").glob("*.html")):
            m = re.search(r"<!--\s*(.*?)\s*-->", f.read_text(encoding="utf-8"), re.S)
            print(f"{f.name:28} {m.group(1) if m else ''}")
        return
    out = pathlib.Path(a[0])
    def val(flag, many=False):
        v = [a[i + 1] for i, x in enumerate(a) if x == flag and i + 1 < len(a)]
        return v if many else (v[-1] if v else None)
    opts = val("--option", True) or ([f"Innlegg={p}" for p in val("--post", True)] if val("--post", True) else [])
    if not opts: die("Name at least one --option \"Name=fragment.html\".")
    formats = (val("--formats") or "portrait,square,wide").split(",")
    for f in formats:
        if f not in FORMATS: die(f"«{f}» is not a format: {', '.join(FORMATS)}.")
    title = val("--title") or "Sanna"
    boards, assets = [], {}
    for i, o in enumerate(opts):
        name, _, path = o.partition("=")
        frag = pathlib.Path(path)
        if not frag.exists(): frag = SKILL / "examples" / path
        if not frag.exists(): die(f"There is no fragment {path}.")
        b, used = option(name.strip(), frag, formats, i)
        boards.append(b); assets.update(used)
    page = (ASSETS / "board.html").read_text(encoding="utf-8")
    page = (page.replace("{{LANG}}", val("--lang") or "nb").replace("{{TITLE}}", html.escape(title))
            .replace("{{HEADING}}", f"{html.escape(title)} <span>· {len(opts)} {'valg' if len(opts) != 1 else 'valg'}</span>")
            .replace("{{FONTS}}", fonts()).replace("{{KIT_CSS}}", (ASSETS / "kit.css").read_text(encoding="utf-8"))
            .replace("{{KIT_JS}}", (ASSETS / "kit.js").read_text(encoding="utf-8"))
            .replace("{{ASSETS}}", json.dumps({k: data_url(v) for k, v in assets.items()}))
            .replace("{{BOARD}}", "\n".join(boards)))
    out.write_text(page, encoding="utf-8")
    print(f"Wrote {out} ({out.stat().st_size // 1024} KB): {len(opts)} option(s) × {len(formats)} formats.")
    for p in problems: print(p)
    if not problems: print("✓ No problems found. Now look at every post, in every format.")


if __name__ == "__main__":
    main()
