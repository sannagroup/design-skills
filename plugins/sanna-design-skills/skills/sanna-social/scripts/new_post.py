#!/usr/bin/env python3
"""Build a Sanna post file: the kit + the posts you wrote, one option each, with Geist, the drawings and photos inside.

  python3 scripts/new_post.py post.html --option "Tallet først=tallet.html" --option "Kundens ord=sitat.html" …
  python3 scripts/new_post.py post.html --post frost.html                         one post, no options bar
  python3 scripts/new_post.py post.html --option "Velkommen=velkommen.html" --photo team.jpg
  python3 scripts/new_post.py --edit post.html                                    after you edit: drawings, fonts, checks
  python3 scripts/new_post.py --edit post.html --photo dsc04478=team.jpg          put a photo into a post file that exists
  python3 scripts/new_post.py --list                                              the study examples
  python3 scripts/new_post.py --drawings                                          the hairline drawings

A fragment is a file you write: an optional <style> (every rule prefixed with the post's scope class .p-…), one
<article class="post p-…"> per frame (several = a carousel) and, rarely, a <script>. No <html>, no kit.
--option "Name=fragment.html": the name is what the options bar shows and what the downloads are called.
  The fragment may also be a study example's id ("app-card"), to render it for study; design your own options fresh.
--post fragment.html: one post without the bar. A fragment that already holds <section class="variant" data-name="…">
  blocks goes in as it is, so one file can carry all five options.
A drawing: write <svg data-drawing="receipt-stack" style="left:72px; top:488px; width:936px; --d:300ms"></svg> and the
  script puts the drawing from assets/drawings/ in its place, with its height and line weight worked out (--drawings).
--photo PATH: replaces the first photo of the office or the team (www.sanna.no/opco/foto/…, /opco/team/…) in every option.
--photo NAME=PATH: replaces every picture whose file name is NAME (dsc04478, qs-kjetil, hege …).
  The photo goes in as a JPEG data: URL, at most 2160 px on the long side, so the page and its downloads work anywhere.
Every build and every --edit prints the checks. Errors (✗): scope classes, the kit's own class names, raw colours, shadows
and gradients, two orange things, lit words in a quote, italics, caps and heavy weights, fonts, text under 22 px, an empty
data-type, URLs and emoji on the post, weekdays that don't match their date. Hints («consider»): layout, never errors.
Numbers that are not in references/facts.md print as a list to confirm.
Run it from the folder where the post should go. Standard library only; Pillow or macOS sips resize photos when present.
"""
import argparse, base64, datetime, html, io, json, pathlib, re, shutil, subprocess, sys, tempfile

HERE = pathlib.Path(__file__).resolve().parent
SKILL = HERE.parent
KIT, EXAMPLES, DRAWINGS, FONTS = SKILL / "assets/kit.html", SKILL / "examples", SKILL / "assets/drawings", SKILL / "assets/fonts"
FACTS = SKILL / "references/facts.md"
MARK = '<!-- posts go here: one <style> + <article class="post"> per post, several articles = a carousel -->'
GOOGLE = re.compile(r'(?:<link\b[^>]*fonts\.(?:googleapis|gstatic)\.com[^>]*>[ \t]*\n?)+')
LONG = 2160
LATIN = "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD"
LATIN_EXT = "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF"
FACES = [("Geist", "Geist-latin-ext.woff2", "400 500", LATIN_EXT), ("Geist", "Geist-latin.woff2", "400 500", LATIN),
         ("Geist Mono", "GeistMono-latin-ext.woff2", "400", LATIN_EXT), ("Geist Mono", "GeistMono-latin.woff2", "400", LATIN)]
PHOTO = re.compile(r'https?://(?:www\.)?sanna\.no/opco/(?:foto|team)/[^"\'\s)]+|data:image/(?:jpeg|png|webp);base64,[^"\'\s)]+')
FORMATS = ("portrait", "square", "story", "landscape", "banner")


def fail(msg):
    print("✗ " + msg, file=sys.stderr)
    sys.exit(1)


# ── fonts ────────────────────────────────────────────────────────────────────────────────────────────────────────
def font_block():
    faces = []
    for fam, f, weight, rng in FACES:
        p = FONTS / f
        if not p.exists():
            fail(f"The font {p.name} is missing from assets/fonts/. Is the skill folder complete?")
        b64 = base64.b64encode(p.read_bytes()).decode()
        faces.append(f"@font-face {{ font-family: '{fam}'; font-style: normal; font-weight: {weight}; font-display: block; "
                     f"src: url(data:font/woff2;base64,{b64}) format('woff2'); unicode-range: {rng}; }}")
    return '<style id="sanna-fonts">/* Geist and Geist Mono (SIL Open Font License), inside the file so it looks the same offline */\n' + "\n".join(faces) + "\n</style>\n"


def embed_fonts(page):
    if 'id="sanna-fonts"' in page or not GOOGLE.search(page):
        return page, False
    return GOOGLE.sub(lambda m: font_block(), page, count=1), True


# ── examples and fragments ───────────────────────────────────────────────────────────────────────────────────────
def meta(text):
    m = re.search(r"<!--\s*@meta\s*(\{.*?\})\s*-->", text, re.S)
    try:
        return json.loads(m.group(1)) if m else {}
    except json.JSONDecodeError:
        return {}


def articles(text):
    return [m.group(0) for m in re.finditer(r'<article\b[^>]*>', text) if re.search(r'class="[^"]*\bpost\b', m.group(0))]


def fmt_of(tag):
    m = re.search(r'data-format="(\w+)"', tag)
    return m.group(1) if m else "portrait"


def examples():
    return {f.stem: f for f in sorted(EXAMPLES.glob("*.html"))} if EXAMPLES.is_dir() else {}


def find_fragment(key):
    p = pathlib.Path(key.strip()).expanduser()
    if p.is_file():
        return p
    ex = examples()
    k = p.name.removesuffix(".html")
    hits = [s for s in ex if s == k] or [s for s in ex if s.startswith(k)]
    if len(hits) == 1:
        return ex[hits[0]]
    fail(f"There is no file called {key} here" + (f", and no single example starts with «{k}» ({', '.join(hits)})" if hits else "")
         + ". Write the fragment first (paths are relative to where you run this), or run --list for the examples.")


# ── drawings ─────────────────────────────────────────────────────────────────────────────────────────────────────
PLACEHOLDER = re.compile(r'<svg\b(?=[^>]*\bdata-drawing="([^"]+)")([^>]*?)(?:/>|>\s*</svg>)')


def attrs_of(tag):
    return {m.group(1): (m.group(2) if m.group(2) is not None else m.group(3) if m.group(3) is not None else "")
            for m in re.finditer(r'([\w:-]+)(?:\s*=\s*(?:"([^"]*)"|\'([^\']*)\'))?', tag)}


def style_dict(s):
    out = {}
    for part in (s or "").split(";"):
        if ":" in part:
            k, v = part.split(":", 1)
            out[k.strip()] = v.strip()
    return out


def expand_drawings(page):
    """Each empty <svg data-drawing="name" style="left; top; width; …"></svg> becomes that drawing, sized and weighted."""
    n, missing = 0, set()

    def one(m):
        nonlocal n
        name, own = m.group(1), attrs_of(m.group(2))
        # a library name, or your own drawing by path (kaffemaskin.svg, relative to where you run the script)
        f = pathlib.Path(name).expanduser() if name.endswith(".svg") else DRAWINGS / f"{name}.svg"
        if not f.exists():
            missing.add(name)
            return m.group(0)
        src = re.sub(r"^\s*<!--.*?-->\s*", "", f.read_text(), flags=re.S).strip()
        head = src[:src.index(">") + 1]
        body = src[len(head):-len("</svg>")]
        base = attrs_of(head[4:-1])
        vb = [float(x) for x in base["viewBox"].split()]
        st = style_dict(base.get("style"))
        st.update(style_dict(own.get("style")))
        if "width" not in st:
            fail(f'The drawing «{name}» needs a width in its style (style="left:…; top:…; width:…px").')
        w = float(st["width"].removesuffix("px"))
        if "height" not in st:
            st["height"] = f"{w * vb[3] / vb[2]:.0f}px"
        if "--hl-sw" not in st:
            st["--hl-sw"] = f"{float(base.get('data-stroke', 1.5)) * vb[2] / w:.3f}"
        if "--da" not in st:
            st["--da"] = f"{len(re.findall(r'--i:', src)) * 35 + 450}ms"   # the accent lands after the parts
        order = ["left", "right", "top", "bottom", "width", "height"]
        style = "; ".join(f"{k}:{st[k]}" for k in order if k in st) + "".join(f"; {k}:{v}" for k, v in st.items() if k not in order)
        cls = " ".join(dict.fromkeys((base.get("class", "") + " " + own.get("class", "")).split()))
        keep = {k: v for k, v in base.items() if k in ("data-explode", "data-poster")}
        keep.update({k: v for k, v in own.items() if k not in ("class", "style", "data-drawing")})
        keep.setdefault("role", "img")
        keep.setdefault("aria-label", base.get("aria-label", ""))
        extra = "".join(f' {k}' if v == "" and k.startswith("data-") else f' {k}="{html.escape(v, quote=True)}"' for k, v in keep.items())
        n += 1
        return f'<svg class="{cls}" data-drawing="{html.escape(name, quote=True)}" viewBox="{base["viewBox"]}"{extra} style="{style}">{body}</svg>'

    page = PLACEHOLDER.sub(one, page)
    if missing:
        have = ", ".join(sorted(f.stem for f in DRAWINGS.glob("*.svg")))
        fail(f"No drawing called {', '.join(sorted(missing))}. The drawings are: {have}.")
    return page, n


# ── checks: guard rails by checking, not by templating ──────────────────────────────────────────────────────────
WEEKDAYS = ["mandag", "tirsdag", "onsdag", "torsdag", "fredag", "lørdag", "søndag"]
MONTHS = ["januar", "februar", "mars", "april", "mai", "juni", "juli", "august", "september", "oktober", "november", "desember"]
EMOJI = re.compile("[\U0001F300-\U0001FAFF☀-➿⭐⬆↔-⇿]")


def visible_text(fr):
    t = re.sub(r"<style[\s\S]*?</style>|<script[\s\S]*?</script>|<!--[\s\S]*?-->|<svg[\s\S]*?</svg>", " ", fr)
    t = re.sub(r"<[^>]+>", " ", t)
    return re.sub(r"\s+", " ", html.unescape(t)).strip()


def facts_numbers():
    if not FACTS.exists():
        return set()
    t = FACTS.read_text().replace("\u00a0", " ")
    return {re.sub(r"\s", "", n) for n in re.findall(r"\d[\d \u202f]*\d|\d", t)}


def shadows_with_blur(css):
    hits = []
    for m in re.finditer(r"box-shadow\s*:\s*([^;}]+)", css):
        for sh in re.split(r",(?![^(]*\))", m.group(1)):
            if "inset" in sh or "none" in sh:
                continue
            lens = re.findall(r"(-?\d*\.?\d+)(?:px)?(?=\s|$)", re.sub(r"\([^)]*\)", "", sh))
            if len(lens) >= 3 and float(lens[2]) != 0:
                hits.append(sh.strip())
    return hits


# The kit's own class names: every class a kit rule styles on its own (outside the page chrome's context) and every class
# the kit's script gives an element. The post's parts are meant to be used; the rest belong to the page and the engine,
# and a fragment that reuses one of those names (.bar, .frame, .w …) gets the kit's styles too.
PARTS = set("ab abs app app-bar app-body av bars body btn cap cframe crow dcheck display drift event facts field grey h2 h3 "
            "hang hfig idx inset is-on itile kpi kpi-s krow lead lead-rule line lit lmark meta mini mk mosaic num numcol o-bar pane photo "
            "post qb quote r rule s scrim-b scrim-t sep spill statement t1 t2 tag tag-o tc-card tc-name tc-photo tcard tickbox tile "
            "title track unit who wrow xs".split())
TINTS = ("sand", "peach", "green")
_KIT_CLASSES = None


def kit_classes():
    global _KIT_CLASSES
    if _KIT_CLASSES is None:
        k = KIT.read_text() if KIT.exists() else ""
        css = re.sub(r"/\*[\s\S]*?\*/", "", "\n".join(re.findall(r"<style[^>]*>([\s\S]*?)</style>", k)))
        css = re.sub(r"@(?:media|supports)[^{]*\{", "", re.sub(r"@keyframes[^{]*\{(?:[^{}]*\{[^{}]*\})*[^{}]*\}", "", css))
        ctx = re.compile(r"(?:html|body|\.post|\.is-on|\.still|\.reduced|\[[^\]]*\]|:root|\*)*")
        out = set()
        for sel in re.findall(r"([^{}]+)\{[^{}]*\}", css):
            for s in re.split(r",(?![^(]*\))", sel):
                parts = re.split(r"\s*[ >+~]\s*", re.sub(r"::?[\w-]+(?:\([^)]*\))?", "", re.sub(r"\[[^\]]*\]", "[a]", s.strip())))
                m = re.fullmatch(r"\w*\.([\w-]+)(?:\[a\])*", parts[-1]) if parts else None
                if m and all(ctx.fullmatch(p) for p in parts[:-1]):
                    out.add(m.group(1))
        out.update(c for v in re.findall(r'className\s*=\s*"([^"]+)"|classList\.add\("([^"]+)"', k) for x in v for c in x.split())
        _KIT_CLASSES = out - {"on"}
    return _KIT_CLASSES


def check(fr, label, scopes_seen, today=None):
    """Print what this option breaks (errors) and what to consider (layout hints); return the number of errors."""
    warn, hint = [], []
    arts = articles(fr)
    own = re.sub(r"<svg\b[^>]*data-drawing[\s\S]*?</svg>", "", fr)   # placed drawings bring their own scoped CSS
    styles = "\n".join(re.findall(r"<style[^>]*>([\s\S]*?)</style>", own))
    inline = " ".join(re.findall(r'style="([^"]*)"', own))
    css = re.sub(r"/\*[\s\S]*?\*/", "", styles)
    scopes = set()
    for a in arts:
        sc = re.findall(r"\bp-[\w-]+", re.search(r'class="([^"]*)"', a).group(1))
        if not sc:
            warn.append(f'an <article> has no scope class: add one, class="post p-…", and prefix its CSS with it')
        scopes.update(sc)
        if not re.search(r'aria-label="[^"]+"', a):
            warn.append(f'an <article> has no aria-label (a short title of what the post says)')
        f = fmt_of(a)
        if f not in FORMATS:
            warn.append(f'data-format="{f}" is not a canvas: use {", ".join(FORMATS)}')
    if len({fmt_of(a) for a in arts}) > 1:
        warn.append("the frames of one carousel have different formats: a carousel keeps one format")
    if len(arts) > 5:
        hint.append(f"{len(arts)} frames: a carousel reads best at 2–5")
    # every rule scoped: outside @keyframes, each selector names one of this option's scope classes
    flat = re.sub(r"@keyframes[^{]*\{(?:[^{}]*\{[^{}]*\})*[^{}]*\}", "", css)
    for sel in re.findall(r"([^{}@]+)\{[^{}]*\}", re.sub(r"@media[^{]*\{", "", flat)):
        for s in re.split(r",(?![^(]*\))", sel):
            s = s.strip()
            if s and not any(re.search(r"\." + re.escape(c) + r"(?![\w-])", s) for c in scopes):
                warn.append(f"unscoped CSS «{s[:60]}»: prefix it with the post's scope class")
    # the fragment's own class names must not be the kit's page or engine classes
    sels = " ".join(re.findall(r"([^{}@]+)\{", flat))
    mine = set(re.findall(r"\.([a-zA-Z][\w-]*)", re.sub(r"\[[^\]]*\]", "", sels)))
    mine |= {c for a in re.findall(r'class="([^"]*)"', re.sub(r"<svg\b[\s\S]*?</svg>|<script[\s\S]*?</script>", "", own)) for c in a.split()}
    for c in sorted((mine & kit_classes()) - PARTS):
        warn.append(f"the class .{c} is the kit's own (the page or the engine uses it), so the kit's CSS hits it too: "
                    f"name your own classes inside the post's scope, e.g. .{next(iter(sorted(scopes)), 'p-name')}-{c}")
    if re.search(r'\sdata-type(?:\s*=\s*(?:""|\'\'))?(?=[\s>/])', own):
        warn.append('data-type with no text: it holds the words to type, data-type="Ja, alt er avstemt."')
    for c in sorted(scopes & set(scopes_seen)):
        warn.append(f"the scope class .{c} is also used by {scopes_seen[c]}: their CSS will mix; rename one")
    for c in scopes:
        scopes_seen.setdefault(c, label)
    both = css + " " + inline
    raw = sorted({h for h in re.findall(r"#[0-9a-fA-F]{3,8}\b", both) if h.lower() not in ("#fff", "#ffffff")})
    if raw or re.search(r"\b(?:rgba?|hsla?|oklch)\(", both):
        warn.append(f"raw colour {' '.join(raw) or 'rgb()/hsl()'}: use the kit's tokens (var(--orange), var(--fg), var(--grey) …)")
    if re.search(r"(?:linear|radial|conic)-gradient", both):
        warn.append("a gradient: a post adds only the kit's photo scrim (.scrim-b, .scrim-t); the surfaces' barely-there top light is the kit's own")
    if shadows_with_blur(both) or "drop-shadow" in both:
        warn.append("a drop shadow: no shadows; a card is a fill and a 1 px hairline (a white card standing on a mosaic gets the kit's soft shadow by itself)")
    if "--shadow-mosaic" in both:
        warn.append("--shadow-mosaic in your CSS: the kit puts the soft shadow under a white card on a mosaic by itself; nowhere else")
    # mosaic fields: a pane, a band (.mosaic or a tinted inset), a team card's frame. One field per post; tint by meaning.
    for i, body in enumerate(re.findall(r"<article\b[\s\S]*?</article>", own), 1):
        where = f"frame {i}: " if len(arts) > 1 else ""
        fields = 0
        for tag in re.findall(r"<[a-zA-Z][\w-]*\b[^>]*>", body):
            at = attrs_of(tag)
            cls = (at.get("class") or "").split()
            tint = at.get("data-mosaic") if "data-mosaic" in at else at.get("data-tint")
            if ("mosaic" in cls or ("pane" in cls and "data-mosaic" in at) or ("inset" in cls and "data-tint" in at)):
                fields += 1
            if tint is not None and ("data-mosaic" in at or {"mosaic", "inset", "tcard"} & set(cls)) and tint not in TINTS:
                warn.append(f'{where}data-{"mosaic" if "data-mosaic" in at else "tint"}="{tint}": a mosaic is sand, peach or green (by meaning: calm, people, done)')
        if fields > 1:
            hint.append(f"{where}{fields} mosaic fields: one usually reads stronger")
        if re.search(r'class="[^"]*\blit\b', body) and re.search(r"<em\b", body):
            warn.append(f"{where}a lit word and an <em>: two orange things; keep one")
        if re.search(r'<blockquote\b(?:(?!</blockquote>)[\s\S])*class="[^"]*\blit\b', body) or \
           re.search(r'class="[^"]*\b(?:grey|quote)\b[^"]*"[^>]*>(?:(?!</(?:span|p|h\d|blockquote)>)[\s\S])*class="[^"]*\blit\b', body):
            warn.append(f"{where}a lit word inside a quote or the grey line: lit words close a statement or a title's ink line")
    if re.search(r"font-style\s*:\s*(?:italic|oblique)|<i>[^<]|text-transform\s*:\s*uppercase|font-variant(?:-caps)?\s*:\s*[^;]*caps", both + own):
        warn.append("italics or caps: Geist roman only, sentence case")
    if re.search(r"font-weight\s*:\s*(?:[6-9]00|bold)", both):
        warn.append("a weight above 500: Geist 400 and 500 only")
    fam = [f for f in re.findall(r"font-family\s*:\s*([^;}]+)", both) if "Geist" not in f and "inherit" not in f]
    if fam:
        warn.append(f"font-family {fam[0].strip()}: Geist and Geist Mono only")
    m = re.findall(r"font-size\s*:\s*(\d+(?:\.\d+)?)px", both)
    if any(float(x) < 22 for x in m):
        warn.append(f"font-size {min(float(x) for x in m):g} px: nothing under 22 px")
    text = visible_text(fr)
    url = re.search(r"https?://\S+|www\.\S+|\b[\w-]+\.(?:no|com|io|net)\b", text)
    if url:
        warn.append(f"«{url.group(0)}» on the post: no URLs on the artwork; the link goes in the caption")
    if re.search(r"(?:^|\s)#\w", text):
        warn.append("a hashtag on the post: hashtags go in the caption, if anywhere")
    if EMOJI.search(text):
        warn.append("an emoji on the post: never on the image")
    if re.search(r"\b(?:XX+|Lorem|TODO|TBD)\b", text):
        warn.append("a placeholder (XX, Lorem, TODO) on the post")
    if "!" in text:
        warn.append("an exclamation mark: Sanna doesn't shout")
    # weekdays: «torsdag 5. november [2026]» must be that weekday, this year or next
    today = today or datetime.date.today()
    for wd, d, mo, y in re.findall(r"(?i)\b(" + "|".join(WEEKDAYS) + r")\s+(\d{1,2})\.\s*(" + "|".join(MONTHS) + r")(?:\s+(\d{4}))?", text):
        years = [int(y)] if y else [today.year, today.year + 1]
        ok = []
        for yr in years:
            try:
                if datetime.date(yr, MONTHS.index(mo.lower()) + 1, int(d)).weekday() == WEEKDAYS.index(wd.lower()):
                    ok.append(yr)
            except ValueError:
                pass
        if not ok:
            warn.append(f"«{wd} {d}. {mo}{' ' + y if y else ''}» is not a {wd.lower()} in {' or '.join(map(str, years))}: work the weekday out")
    plain = re.sub(r"\b\d{1,2}[.:]\d{2}\b|\b\d{1,2}\.\s*(?=(?:" + "|".join(MONTHS) + r")\b)|\b20[2-3]\d\b", " ",
                   text.replace("\u00a0", " "), flags=re.I)   # times, days of the month and years are checked elsewhere
    nums = {re.sub(r"\s", "", n) for n in re.findall(r"\d[\d \u202f]*\d", plain)}
    new = sorted(n for n in nums if len(n) >= 2 and n not in facts_numbers())
    lines = [f"  {label}: {len(arts)} frame{'s' if len(arts) != 1 else ''}, {fmt_of(arts[0]) if arts else '?'}"
             + (f", .{' .'.join(sorted(scopes))}" if scopes else "")]
    lines += [f"    ✗ {w}" for w in dict.fromkeys(warn)]
    lines += [f"    · consider: {h}" for h in dict.fromkeys(hint)]
    if new:
        lines.append(f"    ? numbers not in facts.md: {', '.join(new[:12])}{' …' if len(new) > 12 else ''} (from the brief, or on the confirm list)")
    print("\n".join(lines))
    return len(warn)


def options_in(page):
    main = re.search(r'<main class="posts">([\s\S]*)</main>', page)
    body = main.group(1) if main else page
    secs = list(re.finditer(r'<section class="variant"[^>]*data-name="([^"]*)"[^>]*>([\s\S]*?)</section>', body))
    return [(html.unescape(m.group(1)), m.group(2)) for m in secs] or [("the post", body)]


def check_all(page):
    seen, broken = {}, 0
    for name, fr in options_in(page):
        broken += check(fr, f"«{name}»" if name != "the post" else name, seen)
    return broken


# ── photos ───────────────────────────────────────────────────────────────────────────────────────────────────────
def jpeg(path):
    """The picture as (bytes, mime, how): a JPEG at most LONG px on the long side when Pillow or sips can make one."""
    try:
        from PIL import Image, ImageOps
        with Image.open(path) as im:
            im = ImageOps.exif_transpose(im)
            if max(im.size) > LONG:
                im.thumbnail((LONG, LONG), Image.LANCZOS)
            if im.mode != "RGB":
                bg = Image.new("RGB", im.size, (251, 248, 240))
                im = im.convert("RGBA")
                bg.paste(im, mask=im.split()[-1])
                im = bg
            buf = io.BytesIO()
            im.save(buf, "JPEG", quality=85, optimize=True, progressive=True)
            return buf.getvalue(), "image/jpeg", f"Pillow, {im.size[0]} × {im.size[1]}"
    except ImportError:
        pass
    except Exception as e:  # Pillow can't read it (HEIC …): try sips
        print(f"  ! Pillow could not read {path.name} ({e}); trying sips.")
    if shutil.which("sips"):
        r = subprocess.run(["sips", "-g", "pixelWidth", "-g", "pixelHeight", str(path)], capture_output=True, text=True)
        dims = [int(x) for x in re.findall(r"pixel(?:Width|Height):\s*(\d+)", r.stdout)]
        if len(dims) == 2:
            with tempfile.TemporaryDirectory() as d:
                out = pathlib.Path(d) / "photo.jpg"
                cmd = ["sips", "-s", "format", "jpeg", "-s", "formatOptions", "85"] + (["-Z", str(LONG)] if max(dims) > LONG else []) + [str(path), "--out", str(out)]
                if subprocess.run(cmd, capture_output=True).returncode == 0 and out.exists():
                    s = min(1, LONG / max(dims))
                    return out.read_bytes(), "image/jpeg", f"sips, {round(dims[0] * s)} × {round(dims[1] * s)}"
    mime = {".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".gif": "image/gif", ".avif": "image/avif"}.get(path.suffix.lower())
    if not mime:
        fail(f"{path.name}: can't convert it here (no Pillow, no sips), and browsers can't show {path.suffix} files. Ask for a JPEG.")
    print(f"  ! Neither Pillow nor sips is here, so {path.name} goes in as it is ({path.stat().st_size // 1024} KB, not resized). "
          f"Ask for a JPEG under {LONG} px on the long side if the file gets heavy.")
    return path.read_bytes(), mime, "as it is"


def data_url(path):
    p = pathlib.Path(path).expanduser()
    if not p.is_file():
        fail(f"There is no picture at {path}.")
    data, mime, how = jpeg(p)
    print(f"  photo {p.name}: {how}, {len(data) // 1024} KB")
    return f"data:{mime};base64,{base64.b64encode(data).decode()}"


def put_photos(page, photos):
    """Each photo: (name or None, path). Replaces pictures inside the posts only (each option, or the one post)."""
    main = re.search(r'<main class="posts">[\s\S]*</main>', page)   # the posts only: the kit's CSS and JS mention <section> too
    m0, m1 = (main.start(), main.end()) if main else (0, len(page))
    spans = [(m0 + m.start(), m0 + m.end(), re.search(r'data-name="([^"]*)"', m.group(0)).group(1))
             for m in re.finditer(r'<section class="variant"[^>]*>[\s\S]*?</section>', page[m0:m1])]
    if not spans:
        spans = [(m0, m1, "the post")]
    for name, path in photos:
        url, done = None, []
        for k in range(len(spans)):
            s, e, label = spans[k]   # offsets move as earlier options grow
            body = page[s:e]
            plain = re.sub(r"<style[\s\S]*?</style>|<script[\s\S]*?</script>|<!--[\s\S]*?-->", "", body)
            if name:
                pat = re.compile(r'https?://[^"\'\s)]*/' + re.escape(name) + r'(?:\.\w+)?(?=["\'\s)])')
                hits = sorted(set(pat.findall(plain)))
            else:
                m = PHOTO.search(plain)
                hits = [m.group(0)] if m else []
            if not hits:
                continue
            url = url or data_url(path)
            for h in hits:
                body = body.replace(h, url)
            page = page[:s] + body + page[e:]
            shift = len(body) - (e - s)
            spans = spans[:k] + [(s, s + len(body), label)] + [(a + shift, b + shift, l) for a, b, l in spans[k + 1:]]
            done.append(label)
        if not done:
            print(f"  ! {pathlib.Path(path).name}: no picture {'called ' + name if name else 'of the office or the team'} to replace"
                  f"{'' if name else ' (customer duotones and logos are only replaced by name: --photo qs-kjetil=…)'}.")
        else:
            print(f"  ✓ {pathlib.Path(path).name} → {', '.join(done)}")
    return page


def parse_photo(v):
    if "=" in v and not pathlib.Path(v).exists():
        n, p = v.split("=", 1)
        return n.strip().removesuffix(".webp").removesuffix(".png").removesuffix(".svg").removesuffix(".jpg") or None, p.strip()
    return None, v


# ── main ─────────────────────────────────────────────────────────────────────────────────────────────────────────
def main():
    ap = argparse.ArgumentParser(description="Build a Sanna post file from the kit and the posts you wrote.",
                                 formatter_class=argparse.RawDescriptionHelpFormatter, epilog=__doc__)
    ap.add_argument("out", nargs="?", help="the post file to write, e.g. fjordbank.html")
    ap.add_argument("--option", action="append", default=[], metavar='"Name=fragment.html"', help="one option of the options bar (repeat, usually five)")
    ap.add_argument("--post", metavar="FRAGMENT", help="one post without an options bar (or a file of <section class=\"variant\"> blocks)")
    ap.add_argument("--photo", action="append", default=[], metavar="[NAME=]PATH", help="put a photo into the file (repeatable)")
    ap.add_argument("--edit", metavar="FILE", help="an existing post file: expand new drawings, embed Geist and --photo, then check it")
    ap.add_argument("--title", help="the page title (the download names fall back to it in previews)")
    ap.add_argument("--list", action="store_true", help="list the study examples")
    ap.add_argument("--drawings", action="store_true", help="list the hairline drawings")
    ap.add_argument("--force", action="store_true", help="overwrite the output file if it exists")
    a = ap.parse_args()

    if a.list:
        for s, f in examples().items():
            t = f.read_text()
            arts = articles(t)
            print(f"{s:18} {fmt_of(arts[0]) if arts else '?':9} {len(arts)} frame{'s' if len(arts) > 1 else ' '}  {meta(t).get('shows', '')}")
        return
    if a.drawings:
        for f in sorted(DRAWINGS.glob("*.svg")):
            head = f.read_text()[:600]
            at = attrs_of(head[head.index("<svg") + 4:head.index(">")])
            vb = [float(x) for x in at["viewBox"].split()]
            print(f"{f.stem:16} {vb[2] / vb[3]:.2f}:1  {at.get('data-stroke', '1.5')} px  {'explode ' if 'data-explode' in at else ''}{at.get('aria-label', '')}")
        print("Place one with <svg data-drawing=\"NAME\" style=\"left:…; top:…; width:…px; --d:300ms\"></svg>; see references/drawings.md.")
        return

    if a.edit:
        f = pathlib.Path(a.edit)
        if not f.is_file():
            fail(f"There is no file called {a.edit}.")
        page = f.read_text()
        if 'class="post' not in page:
            fail(f"{a.edit} has no <article class=\"post\">: is it a Sanna post file?")
        page, n = expand_drawings(page)
        if n:
            print(f"  ✓ {n} drawing{'s' if n > 1 else ''} put in")
        page, did = embed_fonts(page)
        if did:
            print("  ✓ Geist is now inside the file")
        page = put_photos(page, [parse_photo(p) for p in a.photo])
        f.write_text(page)
        check_all(page)
        print(f"✓ {f} ({f.stat().st_size // 1024} KB)")
        return

    if not a.out:
        ap.error("name the post file to write, e.g. fjordbank.html")
    if bool(a.option) == bool(a.post):
        ap.error('give either --option "Name=fragment.html" (one per option) or --post fragment.html (one post)')
    out = pathlib.Path(a.out)
    if out.suffix.lower() not in (".html", ".htm"):
        fail(f"{a.out}: the post file must end in .html.")
    if out.exists() and not a.force:
        fail(f"{a.out} exists. To change that post, edit it and run --edit; to start again, add --force.")
    if not KIT.exists():
        fail(f"The kit is missing ({KIT}). Is the skill folder complete?")
    kit = KIT.read_text()
    if MARK not in kit:
        fail("The kit has no «posts go here» marker: assets/kit.html has been changed. Restore it from the skill.")

    blocks, names, fmts = [], [], set()
    for o in a.option:
        if "=" not in o:
            fail(f'--option "{o}": write it as "Name=fragment.html", e.g. "Tallet først=tallet.html".')
        name, key = (x.strip() for x in o.split("=", 1))
        if not name:
            fail(f'--option "{o}": the option needs a name, e.g. "Tallet først".')
        if re.fullmatch(r"(?i)(option|variant|forslag|alternativ)?\s*[a-e1-9]", name):
            print(f"  ! «{name}» says nothing: name the option by what it is («Tallet først», «Kundens ord»).")
        src = find_fragment(key)
        if src.resolve() == out.resolve():
            fail(f"{a.out} is both the post file and a fragment: give the post file another name.")
        t = src.read_text().strip()
        if not articles(t):
            fail(f"{key} has no <article class=\"post p-…\">.")
        if '<section class="variant"' in t:
            fail(f"{key} already holds options (<section class=\"variant\">): pass it with --post instead.")
        fmts.update(fmt_of(x) for x in articles(t))
        names.append(name)
        blocks.append(f'<section class="variant" data-name="{html.escape(name, quote=True)}">\n{t}\n</section>')
    if a.post:
        src = find_fragment(a.post)
        if src.resolve() == out.resolve():
            fail(f"{a.out} is both the post file and the fragment: give the post file another name.")
        t = src.read_text().strip()
        if not articles(t):
            fail(f"{a.post} has no <article class=\"post p-…\">.")
        fmts.update(fmt_of(x) for x in articles(t))
        names += [html.unescape(n) for n in re.findall(r'<section class="variant"[^>]*data-name="([^"]*)"', t)]
        blocks.append(t)
    if len(set(names)) != len(names):
        fail("Two options have the same name. Give each its own.")
    if len(names) > 9:
        print(f"  ! {len(names)} options: the bar's keys only reach 9. Five is the rule.")
    if "story" in fmts and fmts - {"story"}:
        print("  ! Story and feed formats in one file: make one file per format (the feed post and the story are two files).")

    page = kit.replace(MARK, "\n\n".join(blocks))
    page, nd = expand_drawings(page)
    page, _ = embed_fonts(page)
    if a.title:
        page = re.sub(r"<title>.*?</title>", f"<title>{html.escape(a.title)}</title>", page, count=1)
    if a.photo:
        page = put_photos(page, [parse_photo(p) for p in a.photo])
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(page)
    check_all(page)
    print(f"✓ {out} ({out.stat().st_size // 1024} KB, {len(names) or 1} {'options' if names else 'post'}"
          f"{f', {nd} drawing' + ('s' if nd > 1 else '') if nd else ''}, Geist inside)")
    print(f"  Next: look at it: node \"{HERE / 'sanna-shoot.mjs'}\" {a.out} --frames 0,300,900,1600 --check")


if __name__ == "__main__":
    main()
