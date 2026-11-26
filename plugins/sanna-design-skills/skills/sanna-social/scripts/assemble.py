#!/usr/bin/env python3
"""Build a Sanna post file from the kit and the posts you wrote. Python 3 standard library only.

  python3 scripts/assemble.py bytte.html --option "Kvitteringen=a.html" --option "Skrivebordet=b.html"   options, with a bar on top
  python3 scripts/assemble.py bytte.html --post a.html                     one post, no bar
  python3 scripts/assemble.py --edit bytte.html                            after you edited the built file: new art, then the checks
  python3 scripts/assemble.py --edit bytte.html --photo dsc04478=team.jpg  put the person's photo into the file
  python3 scripts/assemble.py --list                                       the study examples

A fragment holds an optional <style> (every rule starts with the post's scope class .p-…) and one <article class="post p-…"
aria-label="…"> per frame; several articles make a carousel. Any data-art="name" pulls that picture from assets/art/ into
the file; data-art="my.jpg" takes your own picture, next to the fragment. Geist and Geist Serif are embedded.
--force overwrites a file that exists; --lang en and --title "…" set the page's language and title.
Every build prints the checks: ✗ breaks the brand, · consider is a hint, ? is a number for the confirm list.
"""
import base64, datetime, html, io, pathlib, re, shutil, subprocess, sys, tempfile

SKILL = pathlib.Path(__file__).resolve().parent.parent
KIT, FONTS, EXAMPLES = SKILL / "assets" / "kit.html", SKILL / "assets" / "fonts", SKILL / "examples"
ART, FACTS = SKILL / "assets" / "art", SKILL / "references" / "facts.md"
MARK = "<!-- posts go here -->"
HTML_TAG = '<html lang="nb">   <!-- "en" for an English post -->'
TITLE_TAG = "<title>Sanna – Post title</title>"
ART_MARK = "/* art goes here */"
GOOGLE_FONTS = re.compile(r'<link rel="preconnect" href="https://fonts\.googleapis\.com">.*?rel="stylesheet">\n', re.S)
RANGES = {
    "latin": "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, "
             "U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
    "latin-ext": "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, "
                 "U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF",
}
FORMATS = ("portrait", "square", "wide", "landscape", "story")
LONG = 2160
ARTICLE = re.compile(r'<article\b[^>]*>')
PHOTO = re.compile(r'https?://(?:www\.)?sanna\.no/opco/(?:foto|team)/[^"\'\s)]+|data:image/(?:jpeg|png|webp);base64,[^"\'\s)]+')
# the kit's own classes that aren't parts of a post: a fragment that reuses one of these names gets the kit's styles too
ENGINE = {"bar", "frame", "w", "m", "m-rest", "pop", "grow", "typing", "settle", "print", "posts", "variant", "picker", "dl", "hint", "status", "lbl", "on", "is-on", "solo", "reduced", "phone", "wordm", "bub-w", "lone"}
WEEKDAYS = ["mandag", "tirsdag", "onsdag", "torsdag", "fredag", "lørdag", "søndag"]
MONTHS = ["januar", "februar", "mars", "april", "mai", "juni", "juli", "august", "september", "oktober", "november", "desember"]
EMOJI = re.compile("[\U0001F300-\U0001FAFF☀-➿⭐⬆↔-⇿]")


def die(msg):
    print("✗ " + msg, file=sys.stderr)
    sys.exit(1)


def font_block():
    css = []
    for family, stem, weight in (("Geist", "Geist", "400 500"), ("Geist Mono", "GeistMono", "400")):
        for subset in ("latin-ext", "latin"):
            data = base64.b64encode((FONTS / f"{stem}-{subset}.woff2").read_bytes()).decode()
            css.append(f"@font-face {{ font-family: '{family}'; font-style: normal; font-weight: {weight}; font-display: block;\n"
                       f"  src: url(data:font/woff2;base64,{data}) format('woff2');\n  unicode-range: {RANGES[subset]}; }}")
    data = base64.b64encode((FONTS / "GeistSerif-Square.woff2").read_bytes()).decode()
    css.append("@font-face { font-family: 'Geist Serif'; font-style: normal; font-weight: 400; font-display: block;\n"
               f"  src: url(data:font/woff2;base64,{data}) format('woff2'); }}")
    return "<style>\n" + "\n".join(css) + "\n</style>\n"


def art_file(name, base):
    if "." in name:
        f = base / name
        if not f.exists():
            die(f"There is no picture file {f}.")
        return f
    f = ART / f"{name}.webp"
    if f.exists():
        return f
    have = ", ".join(sorted(p.stem for p in ART.glob("*.webp")))
    die(f"There is no art called «{name}». The art is: {have}. See references/assets.md.")


def art_used(text, base):
    """Every picture the posts name, and the frame of each team card."""
    used = {n: art_file(n, base) for n in re.findall(r'data-art="([^"]+)"', text)}
    for tag in re.findall(r'<figure\b[^>]*class="tcard[^"]*"[^>]*>', text):
        m = re.search(r'data-frame="(\w+)"', tag)
        name = f"frame-{m.group(1) if m else '0'}"
        used[name] = art_file(name, base)
    return used


def embed(page, used):
    lines = []
    for name, f in used.items():
        if f'SANNA_ART["{name}"]=' not in page:
            mime = {".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg"}.get(f.suffix.lower(), "image/webp")
            lines.append(f'SANNA_ART["{name}"]="data:{mime};base64,{base64.b64encode(f.read_bytes()).decode()}";')
    return page.replace(ART_MARK, "\n".join(lines + [ART_MARK]))


def fragment(key):
    p = pathlib.Path(key).expanduser()
    if not p.is_file():
        hit = EXAMPLES / f"{p.name.removesuffix('.html')}.html"
        if not hit.is_file():
            die(f"There is no file called {key} here. Write the fragment first (paths are relative to where you run this), or run --list for the examples.")
        p = hit
    t = re.sub(r"<!--\s*@meta.*?-->\s*", "", p.read_text(encoding="utf-8"), flags=re.S).strip()
    if not [a for a in ARTICLE.findall(t) if re.search(r'class="[^"]*\bpost\b', a)]:
        die(f'{key} holds no posts: write each frame as <article class="post p-name" aria-label="…">.')
    def local(m):   # src="sondre.jpg" next to the fragment goes into the file, so the board works wherever it is moved
        f = p.parent / m.group(2)
        if m.group(2).startswith(("http", "data:", "/")) or not f.is_file():
            return m.group(0)
        data, mime, _ = jpeg(f)
        return f'{m.group(1)}data:{mime};base64,{base64.b64encode(data).decode()}"'
    t = re.sub(r'(<img\b[^>]*?\bsrc=")([^"]+)"', local, t)
    return t, art_used(t, p.parent)


# ── checks you can make without a browser. scripts/render.mjs checks what only shows on the page. ─────────────────
def visible_text(fr):
    t = re.sub(r"<style[\s\S]*?</style>|<script[\s\S]*?</script>|<template[\s\S]*?</template>|<!--[\s\S]*?-->|<svg[\s\S]*?</svg>", " ", fr)
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", t))).strip()


def facts_numbers():
    if not FACTS.exists():
        return set()
    t = FACTS.read_text(encoding="utf-8").replace(" ", " ")
    return {re.sub(r"\s", "", n) for n in re.findall(r"\d[\d  ]*\d|\d", t)}


def check(fr, label, seen):
    warn, hint = [], []
    arts = [a for a in ARTICLE.findall(fr) if re.search(r'class="[^"]*\bpost\b', a)]
    css = re.sub(r"/\*[\s\S]*?\*/", "", "\n".join(re.findall(r"<style[^>]*>([\s\S]*?)</style>", fr)))
    inline = " ".join(re.findall(r'style="([^"]*)"', re.sub(r"data:[^\"']+", "", fr)))
    both = css + " " + inline
    scopes, fmts = set(), set()
    for a in arts:
        sc = re.findall(r"\bp-[\w-]+", re.search(r'class="([^"]*)"', a).group(1))
        if not sc:
            warn.append('an <article> has no scope class: class="post p-…", and start its CSS rules with it')
        scopes.update(sc)
        if not re.search(r'aria-label="[^"]+"', a):
            warn.append("an <article> has no aria-label (what the post says, for the alt text)")
        m = re.search(r'data-format="(\w+)"', a)
        fmts.add(m.group(1) if m else "portrait")
    for f in fmts - set(FORMATS):
        warn.append(f'data-format="{f}" is not a canvas: use {", ".join(FORMATS)}')
    # an option may come in several formats (4:5, 1:1, 16:9): the board shows one at a time
    if len(arts) > 10:
        hint.append(f"{len(arts)} frames: fewer is stronger")
    for c in sorted(scopes & set(seen)):
        warn.append(f"the scope class .{c} is also used by {seen[c]}: their CSS will mix; rename one")
    for c in scopes:
        seen.setdefault(c, label)
    flat = re.sub(r"@keyframes[^{]*\{(?:[^{}]*\{[^{}]*\})*[^{}]*\}", "", css)
    for sel in re.findall(r"([^{}@]+)\{[^{}]*\}", re.sub(r"@media[^{]*\{", "", flat)):
        for s in re.split(r",(?![^(]*\))", sel):
            s = s.strip()
            if s and not any(re.search(r"\." + re.escape(c) + r"(?![\w-])", s) for c in scopes):
                warn.append(f"unscoped CSS «{s[:60]}»: start it with the post's scope class")
    mine = set(re.findall(r"\.([a-zA-Z][\w-]*)", " ".join(re.findall(r"([^{}@]+)\{", flat))))
    mine |= {c for a in re.findall(r'class="([^"]*)"', fr) for c in a.split()}
    for c in sorted(mine & ENGINE):
        warn.append(f"the class .{c} is the kit's own: name yours inside the post's scope, e.g. .{next(iter(sorted(scopes)), 'p-name')}-{c}")
    raw = sorted({h for h in re.findall(r"#[0-9a-fA-F]{3,8}\b", both) if h.lower() not in ("#fff", "#ffffff")})
    if raw or re.search(r"\b(?:rgba?|hsla?|oklch)\(", both):
        warn.append(f"raw colour {' '.join(raw) or 'rgb()/hsl()'}: use the tokens (var(--ink), var(--grey), var(--card) …)")
    if re.search(r"(?:-webkit-)?mask(?:-image)?\s*:|clip-path\s*:|background-clip\s*:\s*text", css + " " + inline):
        warn.append("a mask, clip or text-fill of your own: use the kit's (.icon-art, .art-text); hand-made ones render empty in some browsers")
    if "glyph-pattern" in fr:
        warn.append("the glyph pattern: a repeated logo reads cheap and noisy. The brand shows in type, colour, layout and craft")
    if re.search(r"(?:linear|radial|conic)-gradient", both):
        warn.append("a gradient: colour is flat; the kit's lit cards bring their own light")
    if re.search(r"box-shadow\s*:\s*(?!none)|drop-shadow|text-shadow\s*:\s*(?!none)", both):
        warn.append("a shadow of your own: only the kit's cards cast one")
    if re.search(r"animation|transition|@keyframes", both):
        warn.append("a timing or animation of your own: reorder the blocks, order is the choreography")
    if re.search(r"font-style\s*:\s*(?:italic|oblique)|text-transform\s*:\s*uppercase|font-variant(?:-caps)?\s*:\s*[^;]*caps", both):
        warn.append("italics or caps: Geist roman only, sentence case")
    if re.search(r"font-weight\s*:\s*(?:[6-9]00|bold)", both):
        warn.append("a weight above 500: Geist 400 and 500 only")
    fam = [f for f in re.findall(r"font-family\s*:\s*([^;}]+)", both) if "Geist" not in f and "inherit" not in f]
    if fam:
        warn.append(f"font-family {fam[0].strip()}: Geist only")
    text = visible_text(fr)
    url = re.search(r"https?://\S+|www\.\S+|\b[\w-]+\.(?:no|com|io|net)\b", text)
    if url:
        warn.append(f"«{url.group(0)}» on the post: no URLs on the artwork; the link goes in the caption")
    if re.search(r"(?:^|\s)#\w", text):
        warn.append("a hashtag on the post: hashtags go in the caption, if anywhere")
    if EMOJI.search(text):
        warn.append("an emoji on the post")
    if re.search(r"\b(?:XX+|Lorem|TODO|TBD)\b", text):
        warn.append("a placeholder (XX, Lorem, TODO) on the post")
    if "!" in text:
        warn.append("an exclamation mark: Sanna doesn't shout")
    today = datetime.date.today()
    for wd, d, mo, y in re.findall(r"(?i)\b(" + "|".join(WEEKDAYS) + r")\s+(\d{1,2})\.\s*(" + "|".join(MONTHS) + r")(?:\s+(\d{4}))?", text):
        years = [int(y)] if y else [today.year, today.year + 1]
        ok = False
        for yr in years:
            try:
                ok = ok or datetime.date(yr, MONTHS.index(mo.lower()) + 1, int(d)).weekday() == WEEKDAYS.index(wd.lower())
            except ValueError:
                pass
        if not ok:
            warn.append(f"«{wd} {d}. {mo}» is not a {wd.lower()} in {' or '.join(map(str, years))}: work the weekday out")
    plain = re.sub(r"\b\d{1,2}[.:]\d{2}\b|\b\d{1,2}\.\s*(?=(?:" + "|".join(MONTHS) + r")\b)|\b20[2-3]\d\b", " ", text.replace(" ", " "), flags=re.I)
    new = sorted(n for n in {re.sub(r"\s", "", n) for n in re.findall(r"\d[\d  ]*\d", plain)} if n not in facts_numbers())
    print(f"  {label}: {len(arts)} frame{'s' if len(arts) != 1 else ''}, {sorted(fmts)[0] if fmts else '?'}")
    for w in dict.fromkeys(warn):
        print(f"    ✗ {w}")
    for h in dict.fromkeys(hint):
        print(f"    · consider: {h}")
    if new:
        print(f"    ? numbers not in facts.md: {', '.join(new[:12])} (from the brief, or on the confirm list)")
    return len(warn)


def check_all(page):
    main = re.search(r'<main class="posts">([\s\S]*)</main>', page)
    body = main.group(1) if main else page
    secs = list(re.finditer(r'<section class="variant"[^>]*data-name="([^"]*)"[^>]*>([\s\S]*?)</section>', body))
    seen, broken = {}, 0
    for name, fr in ([(html.unescape(m.group(1)), m.group(2)) for m in secs] or [("the post", body)]):
        broken += check(fr, f"«{name}»" if secs else name, seen)
    return broken


# ── photos ─────────────────────────────────────────────────────────────────────────────────────────────────────
def jpeg(path):
    try:
        from PIL import Image, ImageOps
        with Image.open(path) as im:
            im = ImageOps.exif_transpose(im)
            if max(im.size) > LONG:
                im.thumbnail((LONG, LONG), Image.LANCZOS)
            if im.mode in ("RGBA", "LA", "P") and (im.mode != "P" or "transparency" in im.info) and im.convert("RGBA").getextrema()[3][0] < 255:
                buf = io.BytesIO()   # a logo or cut-out keeps its transparency: as a JPEG it gets a box behind it
                im.convert("RGBA").save(buf, "PNG", optimize=True)
                return buf.getvalue(), "image/png", f"Pillow, PNG with transparency, {im.size[0]} × {im.size[1]}"
            if im.mode != "RGB":
                bg = Image.new("RGB", im.size, (252, 250, 244))
                im = im.convert("RGBA")
                bg.paste(im, mask=im.split()[-1])
                im = bg
            buf = io.BytesIO()
            im.save(buf, "JPEG", quality=85, optimize=True, progressive=True)
            return buf.getvalue(), "image/jpeg", f"Pillow, {im.size[0]} × {im.size[1]}"
    except ImportError:
        pass
    except Exception as e:
        print(f"  ! Pillow could not read {path.name} ({e}); trying sips.")
    if shutil.which("sips"):
        with tempfile.TemporaryDirectory() as d:
            out = pathlib.Path(d) / "photo.jpg"
            if subprocess.run(["sips", "-s", "format", "jpeg", "-s", "formatOptions", "85", "-Z", str(LONG), str(path), "--out", str(out)], capture_output=True).returncode == 0 and out.exists():
                return out.read_bytes(), "image/jpeg", "sips"
    mime = {".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".webp": "image/webp"}.get(path.suffix.lower())
    if not mime:
        die(f"{path.name}: can't convert it here (no Pillow, no sips), and browsers can't show {path.suffix} files. Ask for a JPEG.")
    return path.read_bytes(), mime, "as it is"


def put_photos(page, photos):
    main = re.search(r'<main class="posts">[\s\S]*</main>', page)
    a, b = main.span() if main else (0, len(page))
    body = page[a:b]
    for name, path in photos:
        p = pathlib.Path(path).expanduser()
        if not p.is_file():
            die(f"There is no picture at {path}.")
        plain = re.sub(r"<style[\s\S]*?</style>|<script[\s\S]*?</script>", "", body)
        if name:
            hits = sorted(set(re.findall(r'https?://[^"\'\s)]*/' + re.escape(name) + r'(?:\.\w+)?(?=["\'\s)])', plain)))
            # a picture named by a local file next to the fragment: src="sondre.jpg"
            hits += sorted(set(re.findall(r'(?<=src=")(?:\./)?' + re.escape(name) + r'(?:\.\w+)?(?=")', plain)))
        else:
            m = PHOTO.search(plain)
            hits = [m.group(0)] if m else []
        if not hits:
            print(f"  ! {p.name}: no picture {'called ' + name if name else 'of the office or the team'} to replace.")
            continue
        data, mime, how = jpeg(p)
        url = f"data:{mime};base64,{base64.b64encode(data).decode()}"
        print(f"  ✓ {p.name} ({how}, {len(data) // 1024} KB) in place of {len(hits)} picture{'s' if len(hits) > 1 else ''}")
        for h in hits:
            body = body.replace(h, url)
    return page[:a] + body + page[b:]


def parse_photo(v):
    if "=" in v and not pathlib.Path(v).exists():
        n, p = v.split("=", 1)
        return re.sub(r"\.(webp|png|jpg)$", "", n.strip()) or None, p.strip()
    return None, v


# ── main ───────────────────────────────────────────────────────────────────────────────────────────────────────
def values(args, flag, many=False):
    out = []
    while flag in args:
        i = args.index(flag)
        if i + 1 >= len(args):
            die(f"{flag} needs a value.")
        out.append(args[i + 1])
        del args[i:i + 2]
    return out


def main():
    args = sys.argv[1:]
    if not args or args[0] in ("-h", "--help"):
        print(__doc__.strip())
        return
    if "--list" in args:
        for f in sorted(EXAMPLES.glob("*.html")):
            m = re.search(r'@meta\s*(.*?)-->', f.read_text(encoding="utf-8"), re.S)
            print(f"{f.stem:22} {(m.group(1).strip() if m else '')}")
        return
    force = "--force" in args
    if force:
        args.remove("--force")
    options, posts, photos = values(args, "--option"), values(args, "--post"), [parse_photo(p) for p in values(args, "--photo")]
    lang, title, edit = values(args, "--lang"), values(args, "--title"), values(args, "--edit")
    if edit:
        f = pathlib.Path(edit[0])
        if not f.is_file():
            die(f"There is no file called {edit[0]}.")
        page = f.read_text(encoding="utf-8")
        if ART_MARK not in page:
            die(f"{f} was not made with this kit (version 4): it has the old look. Rebuild it, keeping its copy and facts.")
        main_part = re.search(r'<main class="posts">[\s\S]*</main>', page).group(0)
        page = embed(page, art_used(main_part, f.parent))
        page = put_photos(page, photos)
        f.write_text(page, encoding="utf-8")
        broken = check_all(page)
        print(f"✓ {f} ({f.stat().st_size // 1024} KB). Next: node scripts/render.mjs {f}")
        sys.exit(1 if broken else 0)
    if not args or not args[0].endswith((".html", ".htm")):
        die("Start with the post file's name: python3 scripts/assemble.py post.html --post fragment.html")
    if bool(options) == bool(posts):
        die('Give either --option "Name=fragment.html" (one per option) or --post fragment.html.')
    dst = pathlib.Path(args[0])
    if dst.exists() and not force:
        die(f"{dst} exists. To change that post, edit it and run --edit; to start again, add --force.")
    blocks, used, names = [], {}, []
    for o in options:
        if "=" not in o:
            die(f'--option "{o}": write it as "Name=fragment.html", named by what the post is: "Kvitteringen=a.html".')
        name, key = (x.strip() for x in o.split("=", 1))
        if re.fullmatch(r"(?i)(option|variant|forslag|alternativ)?\s*[a-e1-9]", name):
            print(f"  ! «{name}» says nothing: name the option by what it is.")
        if name in names:
            die("Two options have the same name. Give each its own.")
        names.append(name)
        t, u = fragment(key)
        used.update(u)
        blocks.append(f'<section class="variant" data-name="{html.escape(name, quote=True)}">\n{t}\n</section>')
    for key in posts:
        t, u = fragment(key)
        used.update(u)
        blocks.append(t)
    kit = KIT.read_text(encoding="utf-8")
    name = (title[0] if title else dst.stem.replace("-", " ")).replace("<", "&lt;")
    page = kit.replace(HTML_TAG, f'<html lang="{lang[0] if lang else "nb"}">').replace(TITLE_TAG, f"<title>Sanna – {name}</title>")
    page = GOOGLE_FONTS.sub(lambda _: font_block(), page).replace(MARK, "\n\n".join(blocks))
    page = embed(page, used)
    page = put_photos(page, photos)
    dst.parent.mkdir(parents=True, exist_ok=True)
    dst.write_text(page, encoding="utf-8")
    broken = check_all(page)
    print(f"✓ {dst} ({dst.stat().st_size // 1024} KB, {len(names) or 1} {'options' if names else 'post'}). Next: node scripts/render.mjs {dst}")
    sys.exit(1 if broken else 0)


if __name__ == "__main__":
    main()
