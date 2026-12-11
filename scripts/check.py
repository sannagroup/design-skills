#!/usr/bin/env python3
"""Static checks every skill in the plugin must pass before a release (shared/skill-spec.md, «Checks before a release»).

  python3 scripts/check.py            all skills
  python3 scripts/check.py sanna-docs-design one skill

Checks: plugin.json has a semantic version (not repeated in marketplace.json); SKILL.md under 500 lines; front matter (name = folder, description ≤ 1024 chars, allowed keys only);
every skill-relative path named in SKILL.md and references/*.md exists; no banned strings in shipped text files.
Rendering is not checked here: run each skill's own render script (see MAINTAINING.md).
"""
import json, pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
SKILLS = ROOT / "plugins" / "sanna-design-skills" / "skills"
ALLOWED_KEYS = {"name", "description", "license", "metadata"}
BANNED = ["/Users/", "~/Desktop", "Prototypes", "this file is all you need", "cut it out of this file"]
TEXT = {".md", ".html", ".py", ".mjs", ".js", ".ts", ".tsx", ".json", ".svg", ".txt"}
# a path a skill names: starts with one of its top-level folders and has an extension or a trailing slash
PATH = re.compile(r"(?<![\w./-])((?:references|examples|templates|assets|scripts)/[\w./-]*[\w/])")


def front_matter(text):
    m = re.match(r"---\n(.*?)\n---\n", text, re.S)
    if not m:
        return None
    fm = {}
    for line in m.group(1).splitlines():
        if re.match(r"^[a-z]+:", line):
            k, v = line.split(":", 1)
            fm[k.strip()] = v.strip().strip('"')
    return fm


def check(skill):
    errors = []
    md = skill / "SKILL.md"
    text = md.read_text()
    lines = text.count("\n") + 1
    if lines >= 500:
        errors.append(f"SKILL.md has {lines} lines (limit 500)")
    fm = front_matter(text)
    if fm is None:
        errors.append("SKILL.md has no front matter")
    else:
        if fm.get("name") != skill.name:
            errors.append(f"name «{fm.get('name')}» is not the folder name «{skill.name}»")
        if len(fm.get("description", "")) > 1024:
            errors.append(f"description is {len(fm['description'])} chars (limit 1024)")
        extra = set(fm) - ALLOWED_KEYS
        if extra:
            errors.append(f"front matter keys not allowed: {', '.join(sorted(extra))}")
    docs = [md] + sorted((skill / "references").glob("*.md"))
    for doc in docs:
        for ref in sorted(set(PATH.findall(doc.read_text()))):
            target = ref.rstrip("/")
            if any(ch in target for ch in "*…"):
                continue
            # also accept a path relative to a subproject (sanna-email-design names project/scripts/… as scripts/…)
            if not (skill / target).exists() and not list(skill.glob(target + ".*")) and not list(skill.glob("*/" + target)):
                errors.append(f"{doc.relative_to(skill)} names {ref}, which does not exist")
    for f in skill.rglob("*"):
        if f.is_file() and f.suffix in TEXT and "node_modules" not in f.parts:
            body = f.read_text(errors="ignore")
            for b in BANNED:
                if b in body:
                    errors.append(f"{f.relative_to(skill)} contains «{b}»")
    return lines, errors


def check_plugin():
    """plugin.json carries a semantic version (Claude Code updates on it); the marketplace entry must not repeat it."""
    errors = []
    manifest = json.loads((SKILLS.parent / ".claude-plugin" / "plugin.json").read_text())
    if not re.fullmatch(r"\d+\.\d+\.\d+", manifest.get("version", "")):
        errors.append("plugin.json needs a \"version\" like 2.0.0")
    market = json.loads((ROOT / ".claude-plugin" / "marketplace.json").read_text())
    if any("version" in p for p in market.get("plugins", [])):
        errors.append("marketplace.json repeats the version: keep it in plugin.json only")
    print(("✓" if not errors else "✗") + f" plugin: version {manifest.get('version', '?')}")
    for e in errors:
        print("    " + e)
    return bool(errors)


def main():
    names = sys.argv[1:] or sorted(p.name for p in SKILLS.iterdir() if (p / "SKILL.md").exists())
    failed = 0 if sys.argv[1:] else check_plugin()
    for n in names:
        skill = SKILLS / n
        if not (skill / "SKILL.md").exists():
            print(f"✗ {n}: no SKILL.md at {skill.relative_to(ROOT)}")
            failed += 1
            continue
        lines, errors = check(skill)
        print(("✓" if not errors else "✗") + f" {n}: SKILL.md {lines} lines")
        for e in errors:
            print("    " + e)
        failed += bool(errors)
    sys.exit(1 if failed else 0)


if __name__ == "__main__":
    main()
