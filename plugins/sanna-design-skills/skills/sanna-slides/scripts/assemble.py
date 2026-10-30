#!/usr/bin/env python3
"""Build a Sanna deck from the kit and slides you wrote. Python 3 standard library only.

  python3 scripts/assemble.py deck.html --slides slides.html [more.html …]    a new deck: the kit + your slides, in order
        [--lang en]            English deck (default nb: Norwegian)
        [--title "Salgsmøte"]  the browser tab title (default: the file name)
  python3 scripts/assemble.py --add deck.html --after 4 --slides new.html     insert slides into an existing deck
        [--out deck-v2.html]   write a copy instead of changing deck.html
  python3 scripts/assemble.py study.html --examples [01 48 …]                 a deck of the examples (all, or those named)
  python3 scripts/assemble.py --list                                          the examples and the drawings, one line each

A slides file is a fragment: one or more <section class="slide s-…" data-surface="…"> with their own <style> and
<script> blocks, nothing else. In it, a placeholder such as
  <svg data-drawing="tray-waiting" style="left:972px; top:184px; width:828px; --d:300ms"></svg>
is replaced by that drawing from assets/drawings/ (height, stroke width and accent timing are worked out for you).
data-drawing="fire-lag.svg" takes your own drawing file instead, relative to the slides file.
A new deck gets Geist embedded from assets/fonts/ (no Google Fonts), so it renders the same offline and in a sandbox.
"""
import base64, json, pathlib, re, sys

SKILL = pathlib.Path(__file__).resolve().parent.parent
KIT = SKILL / "assets" / "kit.html"
FONTS = SKILL / "assets" / "fonts"
DRAWINGS = SKILL / "assets" / "drawings"
EXAMPLES = SKILL / "examples"

PLACEHOLDER = "  <!-- slides go here -->\n"
HTML_TAG = '<html lang="nb">   <!-- "en" for an English deck -->'
TITLE_TAG = "<title>Sanna – Deck title</title>"
GOOGLE_FONTS = ('<link rel="preconnect" href="https://fonts.googleapis.com">\n'
                '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n'
                '<link href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500&family=Geist+Mono:wght@400&display=swap" rel="stylesheet">\n')
# the same subsets and ranges Google Fonts serves (latin, latin-ext); Geist is a variable font, so one face covers 400 and 500
RANGES = {
    "latin": "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, "
             "U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
    "latin-ext": "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, "
                 "U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF",
}
FACES = [("Geist", "Geist", "400 500"), ("Geist Mono", "GeistMono", "400")]
SECTION = re.compile(r'<section\b[^>]*\sclass="slide[\s"][^>]*>')
ATTR = re.compile(r'([\w:-]+)(?:="([^"]*)")?')
PLACE = re.compile(r'<(svg|div|figure|span)\b([^>]*\sdata-drawing="[^"]*"[^>]*?)\s*(/?)>(?:\s*</\1>)?')


def die(msg):
    print("✗ " + msg, file=sys.stderr)
    sys.exit(1)


def font_block():
    css = []
    for family, stem, weight in FACES:
        for subset in ("latin-ext", "latin"):          # Google's order: the later face wins where ranges overlap
            f = FONTS / f"{stem}-{subset}.woff2"
            if not f.exists():
                die(f"{f.relative_to(SKILL)} is missing: the skill folder is incomplete.")
            data = base64.b64encode(f.read_bytes()).decode()
            css.append(f"@font-face {{ font-family: '{family}'; font-style: normal; font-weight: {weight}; font-display: swap;\n"
                       f"  src: url(data:font/woff2;base64,{data}) format('woff2');\n  unicode-range: {RANGES[subset]}; }}")
    return ("<style>\n/* Geist and Geist Mono (SIL Open Font License 1.1), embedded by the sanna-slides skill: no Google Fonts needed. */\n"
            + "\n".join(css) + "\n</style>\n")


# ── drawings ──────────────────────────────────────────────────────────────────

def drawing(name, base=pathlib.Path(".")):
    """A drawing by name from assets/drawings/, or your own by path (fire-lag.svg, relative to the slides file)."""
    f = base / name if name.endswith(".svg") else DRAWINGS / f"{name}.svg"
    if name.endswith(".svg") and not f.exists():
        die(f"There is no drawing file {f}.")
    if not f.exists():
        names = ", ".join(p.stem for p in sorted(DRAWINGS.glob("*.svg")))
        die(f"There is no drawing called «{name}». The drawings are: {names}.")
    t = f.read_text(encoding="utf-8")
    m = re.match(r"\s*<!--\s*@drawing\s*(\{.*?\})\s*-->\s*", t, re.S)
    meta = json.loads(m.group(1)) if m else {}
    svg = t[m.end() if m else 0:].strip()
    end = svg.index(">")
    return meta, svg[:end + 1], svg[end + 1:]


def parse_style(s):
    out = {}
    for part in (s or "").split(";"):
        if ":" in part:
            k, v = part.split(":", 1)
            out[k.strip()] = v.strip()
    return out


def px(v):
    m = re.fullmatch(r"(-?[\d.]+)px", v or "")
    return float(m.group(1)) if m else None


def fmt(n):
    return f"{n:.3f}".rstrip("0").rstrip(".")


def expand(html, base):
    """Replace every data-drawing placeholder with the drawing itself."""
    used = []

    def one(m):
        attrs = dict((k, v if v is not None else "") for k, v in ATTR.findall(m.group(2)))
        name = attrs.pop("data-drawing")
        meta, open_tag, body = drawing(name, base)
        used.append(name)
        own = dict((k, v if v is not None else "") for k, v in ATTR.findall(open_tag[4:-1]))
        vb = [float(x) for x in own["viewBox"].split()]
        box = parse_style(meta.get("box", ""))
        given = parse_style(attrs.pop("style", ""))
        style = {**parse_style(own.get("style", "")), **given}
        w, h = px(given.get("width")), px(given.get("height"))
        if w and not h:
            h = w * vb[3] / vb[2]
        elif h and not w:
            w = h * vb[2] / vb[3]
        elif not w:
            w, h = px(box.get("width")), px(box.get("height"))
        if not w or not h:
            die(f"The drawing «{name}» needs a place: give the placeholder a style with left, top and width (in px).")
        style["width"], style["height"] = f"{fmt(w)}px", f"{fmt(h)}px"
        for k in ("left", "top"):
            if k not in style and "right" not in style and "bottom" not in style:
                style[k] = box.get(k, "0px")
        style.setdefault("--d", "300ms")
        if "hfig" in own.get("class", "").split():
            style.setdefault("--hl-sw", fmt(1.5 * vb[2] / w))     # 1.5 px on the slide, in viewBox units
            style.setdefault("--da", f"{len(re.findall(r'--i:', body)) * 35 + 450}ms")   # the accent lands after the parts
        order = [k for k in ("left", "top", "right", "bottom", "width", "height") if k in style]
        css = "; ".join(f"{k}:{style[k]}" for k in order + [k for k in style if k not in order])
        cls = (own.get("class", "") + " " + attrs.pop("class", "")).strip()
        if "aria-label" in attrs:
            own.pop("aria-labelledby", None)
        out = {**{k: v for k, v in own.items() if k not in ("class", "style")}, **attrs}
        rest = "".join(f' {k}="{v}"' if v != "" else f" {k}" for k, v in out.items())
        return f'<svg class="{cls}"{rest} data-drawn="{pathlib.Path(name).stem}" style="{css}">{body}'

    html = PLACE.sub(one, html)
    return html, used


# ── slides ────────────────────────────────────────────────────────────────────

def strip_svg(t):
    return re.sub(r"<svg\b.*?</svg>", "", t, flags=re.S)


def css_warnings(t, where):
    """Selectors in a fragment's own <style> that carry no slide scope class (s-…) would style every slide."""
    out = []
    for block in re.findall(r"<style\b[^>]*>(.*?)</style>", strip_svg(t), re.S):
        css = re.sub(r"/\*.*?\*/", "", block, flags=re.S)
        css = re.sub(r"@keyframes[^{]*\{(?:[^{}]*\{[^{}]*\})*[^{}]*\}", "", css)
        css = re.sub(r"@(media|supports)[^{]*\{", "", css)
        for sel in re.findall(r"([^{}]+)\{[^{}]*\}", css):
            for s in sel.split(","):
                s = s.strip()
                if s and not re.search(r"\.s-[\w-]+", s) and not s.startswith("@"):
                    out.append(f"{where}: «{s}» has no slide scope class (.s-…), so it styles every slide. Prefix it.")
                for c in set(re.findall(r"\.([a-zA-Z][\w-]*)", s)) & kit_internal():
                    out.append(f"{where}: «.{c}» is a class the kit already uses inside its parts, so the kit's rules apply to it too. Name yours something else.")
    return out


_internal = None
def kit_internal():
    """Class names the kit styles but the docs don't offer as parts: an author who picks one by chance inherits its rules."""
    global _internal
    if _internal is None:
        kit = "".join(re.findall(r"<style\b[^>]*>(.*?)</style>", KIT.read_text(encoding="utf-8"), re.S))
        kit = re.sub(r"/\*.*?\*/", "", kit, flags=re.S)
        used = set(re.findall(r"\.([a-zA-Z][\w-]*)", re.sub(r"\{[^{}]*\}", "", kit)))
        docs = (KIT.parent.parent / "SKILL.md").read_text(encoding="utf-8") + "".join(
            f.read_text(encoding="utf-8") for f in (KIT.parent.parent / "references").glob("*.md"))
        offered = set(re.findall(r"\.([a-zA-Z][\w-]*)", docs))
        for attr in re.findall(r'class="([^"]*)"', docs + "".join(f.read_text(encoding="utf-8") for f in (KIT.parent.parent / "examples").glob("*.html"))):
            offered.update(attr.split())
        _internal = used - offered
    return _internal


def fragment(path):
    p = pathlib.Path(path)
    if not p.exists():
        die(f"There is no file called {p}.")
    t = p.read_text(encoding="utf-8").strip()
    t = re.sub(r"^<!doctype[^>]*>|</?(html|head|body)\b[^>]*>", "", t, flags=re.I).strip()
    n = len(SECTION.findall(t))
    if not n:
        die(f"{p} holds no slides: write each one as <section class=\"slide s-name\" data-surface=\"paper|night\" …>.")
    warnings = css_warnings(t, p.name)
    for attr, v in re.findall(r'data-(tint|mosaic)="([^"]*)"', strip_svg(t)):
        if v not in ("sand", "peach", "green"):
            warnings.append(f"{p.name}: data-{attr}=\"{v}\" is not a mosaic tint: sand (calm), peach (people, the one thing that needs you) or green (done, verified).")
    t, used = expand(t, p.parent)
    return f"\n<!-- ═══ {p.name} ═══ -->\n{t}\n", warnings, used


def examples():
    return sorted(EXAMPLES.glob("*.html"))


def example(name):
    hits = [p for p in examples() if p.stem == name or p.stem.startswith(name)]
    if len(hits) == 1:
        return hits[0]
    die(f"«{name}» matches {len(hits)} examples." + " Run --list to see them.")


def meta_line(path):
    m = re.search(r"<!--\s*@meta\s*(\{.*?\})\s*-->", path.read_text(encoding="utf-8"), re.S)
    return json.loads(m.group(1)) if m else {}


def slide_rows(html):
    rows = []
    for m in SECTION.finditer(html):
        tag = m.group(0)
        cls = re.search(r'\sclass="slide ([^"]*)"', tag)
        scope = [c for c in (cls.group(1).split() if cls else []) if c.startswith("s-")]
        surface = re.search(r'data-surface="(\w+)"', tag)
        section = re.search(r'data-section="([^"]*)"', tag)
        rows.append({"scope": scope, "surface": surface.group(1) if surface else None,
                     "section": section.group(1) if section else "", "example": " data-example" in tag})
    return rows


def summary(html, path, extra=()):
    rows = slide_rows(html)
    lang = re.search(r'<html lang="([^"]+)"', html)
    print(f"✓ {path}: {len(rows)} slides, {len(html.encode()) // 1024} KB, lang {lang.group(1) if lang else '?'}")
    for i, r in enumerate(rows, 1):
        print(f"  {i:>2}  {(' '.join(r['scope']) or '(no scope class)'):<22} {r['surface'] or '?':<6} {r['section']:<14} {'«Eksempel»' if r['example'] else ''}")
    warn = list(extra)
    counts = {}
    for i, r in enumerate(rows, 1):
        if not r["scope"]:
            warn.append(f"slide {i} has no scope class: add one (class=\"slide s-name\") and prefix its CSS with it")
        if r["surface"] not in ("paper", "night"):
            warn.append(f"slide {i} needs data-surface=\"paper\" or \"night\"")
        for c in r["scope"]:
            counts[c] = counts.get(c, 0) + 1
    warn += [f"scope class .{c} is used by {k} slides: rename it in one copy's <style> and <section>" for c, k in counts.items() if k > 1]
    hints, run = [], 1
    for i in range(1, len(rows)):
        run = run + 1 if rows[i]["surface"] == rows[i - 1]["surface"] else 1
        if run == 4:
            hints.append(f"slides {i - 2}–{i + 1} are all on {rows[i]['surface']}: a change of surface may help the rhythm")
    flagged = [str(i) for i, r in enumerate(rows, 1) if r["example"]]
    if flagged:
        print(f"  «Eksempel» on slide {', '.join(flagged)}: confirm those facts or cut them before the deck is shown outside Sanna.")
    for w in warn:
        print("  ⚠ " + w)
    for h in hints:
        print("  · consider: " + h)
    print(f"  {len(warn)} warning{'' if len(warn) == 1 else 's'}")


def opt(args, name, default=None):
    if name in args:
        i = args.index(name)
        if i + 1 >= len(args):
            die(f"{name} needs a value.")
        v = args[i + 1]
        del args[i:i + 2]
        return v
    return default


def files_after(args, flag):
    """--slides a.html b.html …: every value up to the next flag."""
    if flag not in args:
        return None
    i = args.index(flag)
    j = i + 1
    while j < len(args) and not args[j].startswith("--"):
        j += 1
    vals = args[i + 1:j]
    del args[i:j]
    return vals


def build_kit(lang, title):
    kit = KIT.read_text(encoding="utf-8")
    for s in (PLACEHOLDER, HTML_TAG, TITLE_TAG, GOOGLE_FONTS):
        if kit.count(s) != 1:
            die(f"assets/kit.html is not the kit this script expects (missing: {s.strip()[:50]}…).")
    html = kit.replace(HTML_TAG, f'<html lang="{lang}">')
    html = html.replace(TITLE_TAG, f"<title>Sanna – {title.replace('<', '&lt;')}</title>")
    return html.replace(GOOGLE_FONTS, font_block())


def main():
    args = sys.argv[1:]
    if not args or args[0] in ("-h", "--help"):
        print(__doc__.strip())
        return
    if not KIT.exists():
        die("The skill folder is incomplete: assets/kit.html is missing.")

    if args[0] == "--list":
        print("Examples (study how they solve it, then compose your own):")
        for p in examples():
            m = meta_line(p)
            print(f"  {p.stem:<24} {m.get('shows', '')}")
        print("\nDrawings (drop in with <svg data-drawing=\"name\" style=\"left:…; top:…; width:…\"></svg>):")
        for p in sorted(DRAWINGS.glob("*.svg")):
            m, _, _ = drawing(p.stem)
            print(f"  {p.stem:<18} {m.get('drawn on', ''):<6} {m.get('shows', '')}")
        return

    if args[0] == "--add":
        args = args[1:]
        out, after = opt(args, "--out"), opt(args, "--after")
        frags = files_after(args, "--slides") or []
        if not args:
            die("--add needs the deck: --add deck.html --after N --slides new.html")
        deck = pathlib.Path(args.pop(0))
        frags += [a for a in args if a.endswith((".html", ".htm"))]
        if not deck.exists():
            die(f"There is no file called {deck}.")
        if after is None or not after.isdigit():
            die("--add needs --after N: the slide number to insert after (0 puts the new slides first).")
        if not frags:
            die("--add needs --slides new.html: the file with the slides to insert.")
        html = deck.read_text(encoding="utf-8")
        found = list(SECTION.finditer(html))
        if not found:
            die(f"{deck} holds no slides (<section class=\"slide …\">): is it a Sanna deck?")
        n = int(after)
        if n > len(found):
            die(f"{deck} has {len(found)} slides; --after can be 0 to {len(found)}.")
        if n == 0:
            stage = re.search(r'<div class="stage"[^>]*>\n?', html)
            at = stage.end() if stage else found[0].start()
            # a slide's own <style> blocks sit right before its <section>: insert before them
        else:
            at = html.index("</section>", found[n - 1].start()) + len("</section>")
            while True:                                  # the slide's own <script> blocks travel with it
                m = re.match(r"\s*<script\b.*?</script>", html[at:], re.S)
                if not m:
                    break
                at += m.end()
        parts = [fragment(f) for f in frags]
        html = html[:at] + "".join(p[0] for p in parts) + html[at:]
        dst = pathlib.Path(out) if out else deck
        dst.write_text(html, encoding="utf-8")
        added = sum(len(SECTION.findall(p[0])) for p in parts)
        print(f"✓ inserted {added} slide{'' if added == 1 else 's'} after slide {n}; nothing else changed")
        summary(html, dst, [w for p in parts for w in p[1]])
        return

    lang = opt(args, "--lang", "nb")
    title = opt(args, "--title")
    names = files_after(args, "--examples")
    frags = files_after(args, "--slides") or []
    if not args or not args[0].endswith((".html", ".htm")):
        die("Start with the deck's file name: python3 scripts/assemble.py deck.html --slides slides.html")
    dst = pathlib.Path(args.pop(0))
    frags += [a for a in args if a.endswith((".html", ".htm"))]
    if names is not None:
        frags = [str(example(n)) for n in names] if names else [str(p) for p in examples()]
    if not frags:
        die("Name the slides: python3 scripts/assemble.py deck.html --slides slides.html")
    parts = [fragment(f) for f in frags]
    html = build_kit(lang, title or dst.stem.replace("-", " ").replace("_", " "))
    html = html.replace(PLACEHOLDER, "".join(p[0] for p in parts))
    dst.write_text(html, encoding="utf-8")
    summary(html, dst, [w for p in parts for w in p[1]])
    used = sorted({u for p in parts for u in p[2]})
    if used:
        print(f"  drawings: {', '.join(used)}")
    print(f"  Next: node scripts/render.mjs {dst}  (renders every slide and checks it)")


if __name__ == "__main__":
    main()
