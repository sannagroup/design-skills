#!/usr/bin/env python3
"""Build a Sanna post file: the kit + the templates you picked, one option each, with Geist and the person's photo inside.

  python3 scripts/new_post.py post.html --option "Tallet først=11-kapital-tall" --option "Pultene=12"
  python3 scripts/new_post.py post.html --template 14-partner-bankflis                 one post, no options bar
  python3 scripts/new_post.py post.html --option "Velkommen=20" --photo team.jpg       the person's photo in every option's photo slot
  python3 scripts/new_post.py --edit post.html --photo dsc04478=team.jpg               put a photo into a post file that exists
  python3 scripts/new_post.py --list                                                   every template: id, format, frames, name

Run it from the folder where the post should go: post paths are relative to there; the kit, the templates and the fonts
are found next to this script, in the skill's folder.
--option "Name=template": the name is what the options bar shows and what the downloads are called; the template is its
  id or number ("11-kapital-tall", "11"). Several options may use the same template.
--photo PATH: replaces the first photo of the office or the team (www.sanna.no/opco/foto/…, /opco/team/…) in every option.
--photo NAME=PATH: replaces every picture whose file name is NAME (dsc04478, qs-kjetil.webp, hege …).
  The photo goes in as a JPEG data: URL, at most 2160 px on the long side, so the page and its downloads work anywhere.
Standard library only. Uses Pillow or macOS sips to resize when one is there; otherwise embeds the file as it is.
"""
import argparse, base64, html, json, io, pathlib, re, shutil, subprocess, sys, tempfile

HERE = pathlib.Path(__file__).resolve().parent
SKILL = HERE.parent
KIT, TEMPLATES, FONTS = SKILL / "assets/kit.html", SKILL / "templates", SKILL / "assets/fonts"
MARK = '<!-- posts go here: one <style> + <article class="post"> per post, several articles = a carousel -->'
GOOGLE = re.compile(r'(?:<link\b[^>]*fonts\.(?:googleapis|gstatic)\.com[^>]*>[ \t]*\n?)+')
LONG = 2160
LATIN = "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD"
LATIN_EXT = "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF"
FACES = [("Geist", "Geist-latin-ext.woff2", "400 500", LATIN_EXT), ("Geist", "Geist-latin.woff2", "400 500", LATIN),
         ("Geist Mono", "GeistMono-latin-ext.woff2", "400", LATIN_EXT), ("Geist Mono", "GeistMono-latin.woff2", "400", LATIN)]
PHOTO = re.compile(r'https?://(?:www\.)?sanna\.no/opco/(?:foto|team)/[^"\'\s)]+|data:image/(?:jpeg|png|webp);base64,[^"\'\s)]+')


def fail(msg):
    print("✗ " + msg, file=sys.stderr)
    sys.exit(1)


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
    if 'id="sanna-fonts"' in page:
        return page, False
    if not GOOGLE.search(page):
        return page, False
    return GOOGLE.sub(lambda m: font_block(), page, count=1), True


def templates():
    out = {}
    for f in sorted(TEMPLATES.glob("*.html")):
        out[f.stem] = f
    if not out:
        fail(f"No templates in {TEMPLATES}. Is the skill folder complete?")
    return out


def find_template(key, all_):
    k = pathlib.Path(key.strip()).name.removesuffix(".html")
    if k in all_:
        return all_[k]
    hits = [s for s in all_ if s.split("-")[0] == k] or [s for s in all_ if s.startswith(k)]
    if len(hits) == 1:
        return all_[hits[0]]
    near = ", ".join(hits) if hits else ", ".join(s for s in all_ if any(w in s for w in k.split("-") if len(w) > 3)) or "run --list"
    fail(f"No single template called «{key}». Did you mean: {near}?")


def meta(text):
    m = re.search(r"<!--\s*@meta\s*(\{.*?\})\s*-->", text, re.S)
    return json.loads(m.group(1)) if m else {}


def formats(text):
    return [m.group(1) if m.group(1) else "portrait" for m in
            re.finditer(r'<article\b[^>]*class="post\b[^"]*"(?:[^>]*?data-format="(\w+)")?', text)]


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


def main():
    ap = argparse.ArgumentParser(description="Build a Sanna post file from the kit and the templates.", formatter_class=argparse.RawDescriptionHelpFormatter, epilog=__doc__)
    ap.add_argument("out", nargs="?", help="the post file to write, e.g. fjordbank.html")
    ap.add_argument("--option", action="append", default=[], metavar='"Name=template"', help="one option of the options bar (repeat, usually five)")
    ap.add_argument("--template", help="one post without an options bar")
    ap.add_argument("--photo", action="append", default=[], metavar="[NAME=]PATH", help="put a photo into the file (repeatable)")
    ap.add_argument("--edit", metavar="FILE", help="put --photo into an existing post file (and, with --fonts, embed Geist)")
    ap.add_argument("--fonts", action="store_true", help="with --edit: replace a Google Fonts link with Geist inside the file")
    ap.add_argument("--title", help="the page title (the download names fall back to it in previews)")
    ap.add_argument("--list", action="store_true", help="list the templates")
    ap.add_argument("--force", action="store_true", help="overwrite the output file if it exists")
    a = ap.parse_args()
    all_ = templates()

    if a.list:
        for s, f in all_.items():
            t = f.read_text()
            fm = formats(t)
            print(f"{s:28} {fm[0]:9} {len(fm)} frame{'s' if len(fm) > 1 else ' '}  {meta(t).get('name', '')}")
        return

    if a.edit:
        f = pathlib.Path(a.edit)
        if not f.is_file():
            fail(f"There is no file called {a.edit}.")
        page = f.read_text()
        if 'class="post' not in page:
            fail(f"{a.edit} has no <article class=\"post\">: is it a Sanna post file?")
        if not a.photo and not a.fonts:
            fail("--edit needs --photo [NAME=]PATH or --fonts.")
        if a.fonts:
            page, did = embed_fonts(page)
            print("  ✓ Geist is now inside the file" if did else "  Geist was already inside the file (or no Google Fonts link was found)")
        page = put_photos(page, [parse_photo(p) for p in a.photo])
        f.write_text(page)
        print(f"✓ {f} ({f.stat().st_size // 1024} KB)")
        return

    if not a.out:
        ap.error("name the post file to write, e.g. fjordbank.html")
    if bool(a.option) == bool(a.template):
        ap.error("give either --option \"Name=template\" (one per option) or --template ID (one post)")
    out = pathlib.Path(a.out)
    if out.suffix.lower() not in (".html", ".htm"):
        fail(f"{a.out}: the post file must end in .html.")
    if out.exists() and not a.force:
        fail(f"{a.out} exists. To change that post, edit it; to start again, add --force.")
    if not KIT.exists():
        fail(f"The kit is missing ({KIT}). Is the skill folder complete?")
    kit = KIT.read_text()
    if MARK not in kit:
        fail("The kit has no «posts go here» marker: assets/kit.html has been changed. Restore it from the skill.")

    picks = []
    for o in a.option:
        if "=" not in o:
            fail(f'--option "{o}": write it as "Name=template", e.g. "Tallet først=11-kapital-tall".')
        name, key = (x.strip() for x in o.rsplit("=", 1))
        if not name:
            fail(f'--option "{o}": the option needs a name, e.g. "Tallet først".')
        if re.fullmatch(r"(?i)(option|variant|forslag)?\s*[a-e1-9]", name):
            print(f"  ! «{name}» says nothing: name the option by what it is («Tallet først», «Kundens ord»).")
        picks.append((name, find_template(key, all_)))
    if a.template:
        picks.append((None, find_template(a.template, all_)))
    names = [n for n, _ in picks if n]
    if len(set(names)) != len(names):
        fail("Two options have the same name. Give each its own.")
    if len(picks) > 9:
        print(f"  ! {len(picks)} options: the bar's keys only reach 9. Five is the rule.")

    blocks, fmts = [], set()
    for name, f in picks:
        t = f.read_text().strip()
        fm = formats(t)
        if not fm:
            fail(f"{f.name} has no <article class=\"post\">.")
        fmts.update(fm)
        blocks.append(t if name is None else f'<section class="variant" data-name="{html.escape(name, quote=True)}">\n{t}\n</section>')
        print(f"  {name or 'post'}: {f.stem} ({fm[0]}, {len(fm)} frame{'s' if len(fm) > 1 else ''})")
    if "story" in fmts and fmts - {"story"}:
        print("  ! Story and feed formats in one file: make one file per format (the feed post and the story are two files).")

    page = kit.replace(MARK, "\n\n".join(blocks))
    page, _ = embed_fonts(page)
    if a.title:
        page = re.sub(r"<title>.*?</title>", f"<title>{html.escape(a.title)}</title>", page, count=1)
    if a.photo:
        page = put_photos(page, [parse_photo(p) for p in a.photo])
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(page)
    print(f"✓ {out} ({out.stat().st_size // 1024} KB, {len(picks)} {'options' if a.option else 'post'}, Geist inside)")
    print("  Next: change only the slots the catalogue names under «swap» (edit the file in place; never retype the kit),"
          f" then check it with: node \"{HERE / 'sanna-shoot.mjs'}\" {a.out} --check")


if __name__ == "__main__":
    main()
