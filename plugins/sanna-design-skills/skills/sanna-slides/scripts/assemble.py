#!/usr/bin/env python3
"""Build a Sanna deck from the kit and your slides. Python 3 standard library only.

  python3 scripts/assemble.py deck.html --slides slides.html [more.html …]   a new deck ([--lang en], [--title "Salgsmøte"])
  python3 scripts/assemble.py --add deck.html --after 4 --slides new.html    insert slides into an existing deck
  python3 scripts/assemble.py --sync deck.html                               embed art named by slides you edited by hand

A slides file holds <section class="slide s-…"> blocks and their <style>, nothing else. Any data-art="name" in it pulls that
picture from assets/art/ into the deck; data-art="my.jpg" takes your own picture, next to the slides file.
Geist is embedded, so the deck renders the same offline.
"""
import base64, pathlib, re, sys

SKILL = pathlib.Path(__file__).resolve().parent.parent
KIT, FONTS = SKILL / "assets" / "kit.html", SKILL / "assets" / "fonts"
ART = SKILL / "assets" / "art"
PLACEHOLDER = "  <!-- slides go here -->\n"
HTML_TAG = '<html lang="nb">   <!-- "en" for an English deck -->'
TITLE_TAG = "<title>Sanna – Deck title</title>"
ART_MARK = "/* art goes here */"
GOOGLE_FONTS = re.compile(r'<link rel="preconnect" href="https://fonts\.googleapis\.com">.*?rel="stylesheet">\n', re.S)
RANGES = {
    "latin": "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, "
             "U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
    "latin-ext": "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, "
                 "U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF",
}
SECTION = re.compile(r'<section\b[^>]*\sclass="slide[\s"][^>]*>')


def die(msg):
    print("✗ " + msg, file=sys.stderr)
    sys.exit(1)


def font_block():
    css = []
    for family, stem, weight in (("Geist", "Geist", "400 500"), ("Geist Mono", "GeistMono", "400")):
        for subset in ("latin-ext", "latin"):
            data = base64.b64encode((FONTS / f"{stem}-{subset}.woff2").read_bytes()).decode()
            css.append(f"@font-face {{ font-family: '{family}'; font-style: normal; font-weight: {weight}; font-display: swap;\n"
                       f"  src: url(data:font/woff2;base64,{data}) format('woff2');\n  unicode-range: {RANGES[subset]}; }}")
    data = base64.b64encode((FONTS / "GeistSerif-Square.woff2").read_bytes()).decode()
    css.append("@font-face { font-family: 'Geist Serif'; font-style: normal; font-weight: 400; font-display: swap;\n"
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
    die(f"There is no art called «{name}». The art is: {', '.join(sorted(p.stem for p in ART.glob('*.webp')))}. See references/assets.md.")


def art_used(html, base):
    """Every picture the slides name, and the frame of each team card."""
    used = {n: art_file(n, base) for n in re.findall(r'data-art="([^"]+)"', html)}
    for tag in re.findall(r'<figure\b[^>]*class="tcard[^"]*"[^>]*>', html):
        m = re.search(r'data-frame="(\w+)"', tag)
        name = f"frame-{m.group(1) if m else '0'}"
        used[name] = art_file(name, base)
    return used


def embed(html, used):
    lines = []
    for name, f in used.items():
        if f'SANNA_ART["{name}"]=' not in html:
            mime = {".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg"}.get(f.suffix.lower(), "image/webp")
            lines.append(f'SANNA_ART["{name}"]="data:{mime};base64,{base64.b64encode(f.read_bytes()).decode()}";')
    return html.replace(ART_MARK, "\n".join(lines + [ART_MARK]))


def fragment(path):
    p = pathlib.Path(path)
    if not p.exists():
        die(f"There is no file called {p}.")
    t = re.sub(r"<!--\s*@meta.*?-->\s*", "", p.read_text(encoding="utf-8"), flags=re.S).strip()
    if not SECTION.search(t):
        die(f'{p} holds no slides: write each one as <section class="slide s-name">.')
    return t, art_used(t, p.parent)


def report(html, dst):
    tags = SECTION.findall(html)
    scopes = [c for tag in tags for c in re.findall(r"\bs-[\w-]+", tag)]
    warn = [f".{c} is used by more than one slide: rename it" for c in {c for c in scopes if scopes.count(c) > 1}]
    flagged = [str(i) for i, tag in enumerate(tags, 1) if " data-example" in tag]
    print(f"✓ {dst}: {len(tags)} slides, {len(html.encode()) // 1024} KB")
    if flagged:
        print(f"  «Eksempel» on slide {', '.join(flagged)}: confirm those facts or cut them before the deck is shown outside Sanna.")
    for w in warn:
        print("  ⚠ " + w)
    print(f"  Next: node scripts/render.mjs {dst}")


def values(args, flag):
    if flag not in args:
        return []
    i, j = args.index(flag), args.index(flag) + 1
    while j < len(args) and not args[j].startswith("--"):
        j += 1
    vals = args[i + 1:j]
    del args[i:j]
    return vals


def main():
    args = sys.argv[1:]
    if not args or args[0] in ("-h", "--help"):
        print(__doc__.strip())
        return
    if args[0] == "--sync":
        deck = pathlib.Path(args[1])
        html = deck.read_text(encoding="utf-8")
        if ART_MARK not in html:
            die(f"{deck} was made with an older kit: rebuild it with this one.")
        html = embed(html, art_used(html.split(ART_MARK)[1], deck.parent))
        deck.write_text(html, encoding="utf-8")
        return report(html, deck)
    if args[0] == "--add":
        after = values(args, "--after")
        frags = values(args, "--slides")
        deck = pathlib.Path(args[1]) if len(args) > 1 else None
        if not (deck and deck.exists() and after and after[0].isdigit() and frags):
            die("Use: --add deck.html --after N --slides new.html (0 puts the new slides first).")
        html = deck.read_text(encoding="utf-8")
        if ART_MARK not in html:
            die(f"{deck} was made with an older kit: rebuild it with this one.")
        found, n = list(SECTION.finditer(html)), int(after[0])
        if n > len(found):
            die(f"{deck} has {len(found)} slides; --after can be 0 to {len(found)}.")
        at = html.index("</section>", found[n - 1].start()) + len("</section>") if n else re.search(r'<div class="stage"[^>]*>\n?', html).end()
        parts = [fragment(f) for f in frags]
        html = html[:at] + "\n" + "\n".join(p[0] for p in parts) + "\n" + html[at:]
        html = embed(html, {k: v for p in parts for k, v in p[1].items()})
        deck.write_text(html, encoding="utf-8")
        return report(html, deck)

    frags, lang, title = values(args, "--slides"), values(args, "--lang"), values(args, "--title")
    if not args or not args[0].endswith((".html", ".htm")):
        die("Start with the deck's file name: python3 scripts/assemble.py deck.html --slides slides.html")
    dst = pathlib.Path(args[0])
    if not frags:
        die("Name the slides: python3 scripts/assemble.py deck.html --slides slides.html")
    parts = [fragment(f) for f in frags]
    kit = KIT.read_text(encoding="utf-8")
    name = (title[0] if title else dst.stem.replace("-", " ")).replace("<", "&lt;")
    html = kit.replace(HTML_TAG, f'<html lang="{lang[0] if lang else "nb"}">').replace(TITLE_TAG, f"<title>Sanna – {name}</title>")
    html = GOOGLE_FONTS.sub(lambda _: font_block(), html).replace(PLACEHOLDER, "\n".join(p[0] for p in parts) + "\n")
    html = embed(html, {k: v for p in parts for k, v in p[1].items()})
    dst.write_text(html, encoding="utf-8")
    report(html, dst)


if __name__ == "__main__":
    main()
