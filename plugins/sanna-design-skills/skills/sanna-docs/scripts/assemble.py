#!/usr/bin/env python3
"""Make a Sanna document: the kit (assets/kit.html) + one <main class="doc"> → one HTML file, with Geist and every picture embedded.

  python3 scripts/assemble.py my-doc.html -o Tilbud-Fjordlys.html
      your own fragment (an optional <style> with s- classes, then one <main class="doc">) → a finished document
  python3 scripts/assemble.py my-doc.html -o Tilbud-Fjordlys.html --title "Tilbud til Fjordlys" --lang en
      --title sets <title> (default: the @doc title in the fragment, else data-title on <main>)
      --lang sets <html lang> (default: the lang on <main>, else nb)
  python3 scripts/assemble.py examples/komponenter.html -o komponenter.html
      an example assembles the same way (render it to see the kit on the page)
  python3 scripts/assemble.py --list
      lists the examples and what each one shows
  python3 scripts/assemble.py old-document.html
      a finished document made with an older kit (it links Google Fonts): embeds the fonts in place and changes
      nothing else
  --no-embed keeps the Google Fonts link instead of embedding the fonts (for comparison only).

The font is Geist (SIL Open Font License 1.1, assets/fonts/OFL.txt), embedded as a data URI so the document renders in
Geist anywhere, offline and in sandboxes that block fonts.gstatic.com included. Geist Mono is embedded only for an older
document that still uses it. Pictures go in the same way: <img data-art="horizon"> takes its picture from assets/art/,
and <img src="photo.jpg"> a local file named relative to the fragment. The finished file needs nothing beside it.
Standard library only. Prints one line per file it writes; exits with 1 and a reason when something is wrong.
"""
import argparse, base64, html, json, pathlib, re, sys

SKILL = pathlib.Path(__file__).resolve().parent.parent
KIT = SKILL / "assets" / "kit.html"
FONTS = SKILL / "assets" / "fonts"
ART = SKILL / "assets" / "art"
EXAMPLES = SKILL / "examples"
PLACEHOLDER = "<!-- your document goes here -->"
GOOGLE = re.compile(r'<link rel="preconnect" href="https://fonts\.googleapis\.com">\n'
                    r'<link rel="preconnect" href="https://fonts\.gstatic\.com" crossorigin>\n'
                    r'<link href="https://fonts\.googleapis\.com/css2\?family=Geist[^"]*" rel="stylesheet">')
MIME = {".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".svg": "image/svg+xml", ".gif": "image/gif"}
EMBEDDED = re.compile(r"<style data-fonts>.*?</style>", re.S)
LATIN = ("U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, "
         "U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD")
LATIN_EXT = ("U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, "
             "U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF")
# the same faces and ranges as the Google Fonts link (Geist 400 and 500 from one variable file); Mono only for an older document
FACES = (("Geist", "400 500", "Geist-latin-ext.woff2", LATIN_EXT), ("Geist", "400 500", "Geist-latin.woff2", LATIN))
MONO = (("Geist Mono", "400", "GeistMono-latin-ext.woff2", LATIN_EXT), ("Geist Mono", "400", "GeistMono-latin.woff2", LATIN))


def fail(msg):
    print(f"✗ {msg}", file=sys.stderr)
    sys.exit(1)


def font_block(mono=False):
    rules = []
    for family, weight, file, rng in FACES + (MONO if mono else ()):
        p = FONTS / file
        if not p.exists(): fail(f"{p.relative_to(SKILL)} is missing: the skill folder is incomplete.")
        data = base64.b64encode(p.read_bytes()).decode()
        rules.append(f"@font-face {{ font-family: '{family}'; font-style: normal; font-weight: {weight}; font-display: swap; "
                     f"src: url(data:font/woff2;base64,{data}) format('woff2'); unicode-range: {rng}; }}")
    return ("<style data-fonts>\n/* Geist (SIL Open Font License 1.1), embedded so the document renders offline. */\n"
            + "\n".join(rules) + "\n</style>")


def embed(doc):
    if EMBEDDED.search(doc): return doc, "already embedded"
    if not GOOGLE.search(doc): return doc, "no Google Fonts link found, left as it is"
    mono = "Geist Mono" in EMBEDDED.sub("", doc)
    return GOOGLE.sub(lambda m: font_block(mono), doc, count=1), "embedded"


def uri(path):
    return f"data:{MIME[path.suffix.lower()]};base64,{base64.b64encode(path.read_bytes()).decode()}"


def embed_pictures(body, base):
    """<img data-art="name"> → assets/art/name.webp; <img src="local file"> → the file. Both as data URIs."""
    def art(m):
        tag, name = m.group(0), m.group(1)
        f = ART / f"{name}.webp"
        if not f.exists():
            names = ", ".join(sorted(x.stem for x in ART.glob("*.webp")))
            fail(f"There is no art called «{name}». The art is: {names}.")
        return tag[:-1].rstrip("/ ") + f' src="{uri(f)}">'
    body = re.sub(r'<img\b[^>]*\bdata-art="([^"]+)"[^>]*>', art, body)

    def local(m):
        src = m.group(2)
        if re.match(r"data:|https?:|//", src): return m.group(0)
        f = (base / src).resolve()
        if not f.exists(): fail(f"The picture {src} is missing (looked in {base}).")
        if f.suffix.lower() not in MIME: fail(f"{src}: use WebP, PNG, JPEG or SVG.")
        return f'{m.group(1)}{uri(f)}{m.group(3)}'
    return re.sub(r'(<img\b[^>]*?\bsrc=")([^"]+)("[^>]*>)', local, body)


def checks(body, name):
    """Rules the source shows: one <main class="doc">, no URLs in the text, no id used twice."""
    n = body.count('<main class="doc"')
    if n != 1: fail(f'{name} needs exactly one <main class="doc" …> (found {n}).')
    if "</main>" not in body: fail(f"{name}: <main class=\"doc\"> is not closed.")
    text = re.sub(r"<[^>]+>", " ", re.sub(r"<(style|script)[^>]*>.*?</\1>|<!--.*?-->", " ", body, flags=re.S))
    for bad in ("sanna.no", "http://", "https://", "www."):
        if bad in text: print(f"! {name}: «{bad}» in the text. Sanna documents carry no URLs: use hei@sanna.co.")
    ids = re.findall(r'\sid="([^"]+)"', body)
    for i in sorted({x for x in ids if ids.count(x) > 1}): print(f"! {name}: id «{i}» is used twice.")
    css = " ".join(re.findall(r"<style[^>]*>(.*?)</style>", body, re.S)) + " ".join(re.findall(r'\sstyle="([^"]*)"', body))
    for hex_ in sorted(set(re.findall(r"#[0-9a-fA-F]{3,8}\b", css))): print(f"! {name}: the colour {hex_} is not a token. Use the kit's var(--fg), var(--body), var(--card) …")
    if re.search(r"font-family|linear-gradient|radial-gradient", css): print(f"! {name}: your CSS sets a font or a gradient. Sanna documents use Geist and flat colour only.")
    for cls in sorted(set(re.findall(r"(?:^|[\s,}])\.(?!s-)([a-zA-Z][\w-]*)\s*[,{]", " ".join(re.findall(r"<style[^>]*>(.*?)</style>", body, re.S))))):
        print(f"! {name}: your CSS restyles or adds «.{cls}». Prefix your own classes with s- and never restyle a kit class.")


def read_meta(text, name):
    """The @doc comment at the top of an example: a title, a type and a one-line note. Optional in your own fragment."""
    m = re.search(r"<!--\s*@doc\s*(\{.*?\})\s*-->", text, re.S)
    if not m: return None, {}
    try: return m, json.loads(m.group(1))
    except json.JSONDecodeError as e: fail(f"The @doc comment in {name} is not valid JSON: {e}")


def list_examples():
    for p in sorted(EXAMPLES.glob("*.html")):
        text = p.read_text(encoding="utf-8")
        meta = read_meta(text, p.name)[1]
        pages = len(re.findall(r'<section[^>]*\sclass="page[\s"]', text))
        print(f"examples/{p.name} · {meta.get('type', '')} · {pages} pages\n    {meta.get('note', '')}")


def main():
    ap = argparse.ArgumentParser(description="Kit + <main class=\"doc\"> → one Sanna document with Geist embedded.")
    ap.add_argument("source", nargs="?", help="your own <main class=\"doc\"> fragment, an example, or a finished document")
    ap.add_argument("--list", action="store_true", help="list the examples and what each one shows")
    ap.add_argument("-o", "--out", help="output file (default: <name>.html in the current folder; a finished document is updated in place)")
    ap.add_argument("--title", help="the <title> (default: the @doc title, else data-title on <main>)")
    ap.add_argument("--lang", help="<html lang>, for example nb or en (default: the lang on <main>, else nb)")
    ap.add_argument("--no-embed", action="store_true", help="keep the Google Fonts link (for comparison only)")
    a = ap.parse_args()
    if a.list: return list_examples()
    if not a.source: ap.error("give a fragment to assemble, or --list to see the examples")

    src = pathlib.Path(a.source)
    if not src.exists(): fail(f"There is no file called {src}.")
    text = src.read_text(encoding="utf-8")

    if re.search(r"<html[\s>]", text):                      # a finished document: fonts (and title/lang if asked) only
        doc, how = (text, "kept as a link") if a.no_embed else embed(text)
        if a.title: doc = re.sub(r"<title>.*?</title>", lambda m: f"<title>{html.escape(a.title)}</title>", doc, count=1, flags=re.S)
        if a.lang: doc = re.sub(r'<html lang="[^"]*">', f'<html lang="{a.lang}">', doc, count=1)
        out = pathlib.Path(a.out) if a.out else src
        out.write_text(doc, encoding="utf-8")
        print(f"✓ {out}: finished document, fonts {how}; nothing else changed. {len(doc) // 1024} KB")
        return

    if not KIT.exists(): fail(f"{KIT.relative_to(SKILL)} is missing: the skill folder is incomplete.")
    kit = KIT.read_text(encoding="utf-8")
    if kit.count(PLACEHOLDER) != 1: fail("assets/kit.html has lost its placeholder: restore the skill folder.")

    m, meta = read_meta(text, src.name)
    body = (text[m.end():] if m else text).strip()           # the @doc note describes the example; it is not part of the document
    checks(body, src.name)

    main_tag = re.search(r'<main class="doc"[^>]*>', body).group(0)
    dt = re.search(r'\sdata-title="([^"]*)"', main_tag)
    title = a.title or meta.get("title") or (html.unescape(dt.group(1)) if dt else "Dokument")
    lm = re.search(r'\slang="([^"]+)"', main_tag)
    lang = a.lang or (lm.group(1) if lm else "nb")

    example = bool(re.search(r"\sdata-example(?:[\s=>])", main_tag))
    in_examples = src.resolve().parent == EXAMPLES.resolve()
    if example and not in_examples and meta.get("example") is not True:
        print(f"! data-example is still on <main>, so every footer says «Eksempel». For a real document remove it.")
    if meta.get("example") is True and not in_examples:
        print(f'! The @doc comment still says "example": true. For a real document set it to false, remove data-example '
              f"from <main>, and replace every example name, date, amount and reference.")
    if re.search(r'\sdata-paper="white"', main_tag):        # the hill's ground is exact Paper: on a white sheet use its white twin
        body = body.replace('data-art="horizon"', 'data-art="horizon-white"')
    body = embed_pictures(body, src.resolve().parent)
    doc = kit.replace(PLACEHOLDER, body)
    doc = doc.replace("<title>Sanna – Dokumenttittel</title>", f"<title>{html.escape(title)} · Sanna</title>", 1)
    if lang != "nb": doc = doc.replace('<html lang="nb">', f'<html lang="{lang}">', 1)
    how = "kept as a link" if a.no_embed else "embedded"
    if not a.no_embed: doc, how = embed(doc)

    out = pathlib.Path(a.out) if a.out else pathlib.Path.cwd() / (src.stem + ".html")
    if out.resolve() == src.resolve(): fail("The output would overwrite the fragment: give another name with -o.")
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(doc, encoding="utf-8")
    pages = len(re.findall(r'<section[^>]*\sclass="page[\s"]', body))
    print(f"✓ {out}: {pages} page{'s' if pages != 1 else ''}, title «{title}», lang {lang}, example: {'yes' if example else 'no'}, Geist {how}, {len(doc) // 1024} KB")


if __name__ == "__main__":
    main()
