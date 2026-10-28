#!/usr/bin/env python3
"""Build a Sanna deck from the kit and the layouts in this skill. Python 3 standard library only.

  python3 scripts/assemble.py deck.html 01-cover-field 10-agenda 90-closing-thanks   new deck, layouts in this order
        [--lang en]            English deck (default nb: Norwegian)
        [--title "Salgsmøte"]  the browser tab title (default: the file name)
  python3 scripts/assemble.py --add deck.html --after 4 23-quote-portrait           insert layouts into an existing deck
        [--out deck-v2.html]   write a copy instead of changing deck.html
  python3 scripts/assemble.py --list                                                 every layout: name, family, surface

A layout is named by its file name in templates/ (with or without .html), or by a prefix that matches one layout only.
A new deck gets Geist embedded from assets/fonts/ (no Google Fonts), so it renders the same offline and in a sandbox.
"""
import base64, json, pathlib, re, sys

SKILL = pathlib.Path(__file__).resolve().parent.parent
KIT = SKILL / "assets" / "kit.html"
TEMPLATES = SKILL / "templates"
FONTS = SKILL / "assets" / "fonts"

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
SECTION = re.compile(r'<section[^>]*\sclass="slide[\s"]')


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


def layouts():
    return sorted(TEMPLATES.glob("*.html"))


def meta(path):
    t = path.read_text(encoding="utf-8")
    m = re.search(r"<!--\s*@meta\s*(\{.*?\})\s*-->", t, re.S)
    info = json.loads(m.group(1)) if m else {}
    sec = SECTION.search(t)
    tag = t[sec.start():t.index(">", sec.start())] if sec else ""
    surface = re.search(r'data-surface="(\w+)"', tag)
    info["surface"] = surface.group(1) if surface else "?"
    info["example"] = " data-example" in tag
    return info


def find(name):
    stem = name[:-5] if name.endswith(".html") else name
    exact = TEMPLATES / f"{stem}.html"
    if exact.exists():
        return exact
    hits = [p for p in layouts() if p.stem.startswith(stem)]
    if len(hits) == 1:
        return hits[0]
    if hits:
        die(f"«{name}» matches {len(hits)} layouts: {', '.join(p.stem for p in hits)}. Use the full name.")
    import difflib
    near = difflib.get_close_matches(stem, [p.stem for p in layouts()], n=3, cutoff=.4)
    die(f"There is no layout called «{name}»." + (f" Did you mean {', '.join(near)}?" if near else "") +
        " Run with --list to see them all.")


def block(path):
    t = path.read_text(encoding="utf-8").strip()
    n = len(SECTION.findall(t))
    if n != 1:
        die(f"{path.name} holds {n} slides; a layout holds one.")
    return f"\n<!-- ═══ {path.name} ═══ -->\n{t}\n"


def scope_warnings(html):
    counts = {}
    for m in SECTION.finditer(html):
        tag = html[m.start():html.index(">", m.start())]
        cls = re.search(r'\sclass="slide ([^"]*)"', tag)
        for c in (cls.group(1).split() if cls else []):
            if c.startswith("s-"):
                counts[c] = counts.get(c, 0) + 1
    return [f"scope class .{c} is used by {k} slides: rename it in one copy's <style> and <section> (e.g. .{c}-2)"
            for c, k in counts.items() if k > 1]


def summary(html, path):
    found = list(SECTION.finditer(html))
    lang = re.search(r'<html lang="([^"]+)"', html)
    print(f"✓ {path}: {len(found)} slides, {len(html.encode()) // 1024} KB, lang {lang.group(1) if lang else '?'}")
    prev, flagged = 0, []
    for i, m in enumerate(found, 1):
        tag = html[m.start():html.index(">", m.start())]
        marks = re.findall(r"<!-- ═══ (\S+?)\.html ═══ -->", html[prev:m.start()])
        prev = m.start()
        surface = re.search(r'data-surface="(\w+)"', tag)
        example = " data-example" in tag
        if example:
            flagged.append(str(i))
        print(f"  {i:>2}  {(marks[-1] if marks else '(own slide)'):<28} {(surface.group(1) if surface else '?'):<6} {'«Eksempel»' if example else ''}")
    if flagged:
        print(f"  «Eksempel» on slide {', '.join(flagged)}: confirm those facts or cut them before the deck is shown outside Sanna.")
    warnings = scope_warnings(html)
    for w in warnings:
        print("  ⚠ " + w)
    print(f"  {len(warnings)} duplicate scope class{'' if len(warnings) == 1 else 'es'}")


def opt(args, name, default=None):
    if name in args:
        i = args.index(name)
        if i + 1 >= len(args):
            die(f"{name} needs a value.")
        v = args[i + 1]
        del args[i:i + 2]
        return v
    return default


def main():
    args = sys.argv[1:]
    if not args or args[0] in ("-h", "--help"):
        print(__doc__.strip())
        return
    if not KIT.exists() or not TEMPLATES.is_dir():
        die(f"The skill folder is incomplete: {KIT.relative_to(SKILL)} or templates/ is missing.")

    if args[0] == "--list":
        group = None
        for p in layouts():
            m = meta(p)
            if m.get("group") != group:
                group = m.get("group")
                print(f"\n{group}")
            flag = "  «Eksempel»" if m["example"] else ""
            print(f"  {p.stem:<28} {m['surface']:<6} {m.get('name', '')}{flag}")
        print(f"\n{len(layouts())} layouts. When to use each: references/catalogue.md")
        return

    if args[0] == "--add":
        args = args[1:]
        out = opt(args, "--out")
        after = opt(args, "--after")
        if not args:
            die("--add needs the deck, --after N and at least one layout.")
        deck = pathlib.Path(args.pop(0))
        if not deck.exists():
            die(f"There is no file called {deck}.")
        if after is None or not after.isdigit():
            die("--add needs --after N: the slide number to insert after (0 puts the layouts first).")
        if not args:
            die("Name at least one layout to insert.")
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
        else:
            at = html.index("</section>", found[n - 1].start()) + len("</section>")
            while True:                                  # the slide's own <script> blocks travel with it
                m = re.match(r"\s*<script\b.*?</script>", html[at:], re.S)
                if not m:
                    break
                at += m.end()
        new = "".join(block(find(a)) for a in args)
        html = html[:at] + new + html[at:]
        dst = pathlib.Path(out) if out else deck
        dst.write_text(html, encoding="utf-8")
        print(f"✓ inserted {', '.join(find(a).stem for a in args)} after slide {n}; nothing else changed")
        summary(html, dst)
        return

    lang = opt(args, "--lang", "nb")
    title = opt(args, "--title")
    if not args or not args[0].endswith((".html", ".htm")):
        die("Start with the deck's file name, e.g.: python3 scripts/assemble.py deck.html 01-cover-field 90-closing-thanks")
    dst = pathlib.Path(args.pop(0))
    if not args:
        die("Name at least one layout (python3 scripts/assemble.py --list shows them).")
    files = [find(a) for a in args]

    kit = KIT.read_text(encoding="utf-8")
    for s in (PLACEHOLDER, HTML_TAG, TITLE_TAG, GOOGLE_FONTS):
        if kit.count(s) != 1:
            die(f"assets/kit.html is not the kit this script expects (missing: {s.strip()[:50]}…).")
    html = kit.replace(HTML_TAG, f'<html lang="{lang}">')
    title = title or dst.stem.replace("-", " ").replace("_", " ")
    html = html.replace(TITLE_TAG, f"<title>Sanna – {title.replace('<', '&lt;')}</title>")
    html = html.replace(GOOGLE_FONTS, font_block())
    html = html.replace(PLACEHOLDER, "".join(block(f) for f in files))
    dst.write_text(html, encoding="utf-8")
    summary(html, dst)
    print("  Next: change words, numbers and pictures only; then render with: node scripts/render.mjs " + str(dst))


if __name__ == "__main__":
    main()
