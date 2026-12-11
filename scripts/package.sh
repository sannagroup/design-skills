#!/usr/bin/env bash
# Zip each skill of the sanna plugin for upload in the Claude app → dist/<skill>.zip (the skill folder at the zip root).
#   scripts/package.sh                 all skills
#   scripts/package.sh sanna-slides-design    one skill
#   scripts/package.sh --release       all skills, then publish them as a GitHub release (needs gh)
set -euo pipefail
root="$(cd "$(dirname "$0")/.." && pwd)"
cd "$root"
release=0; skills=()
for a in "$@"; do [[ $a == --release ]] && release=1 || skills+=("$a"); done
skills_dir="plugins/sanna-design-skills/skills"
[[ ${#skills[@]} -eq 0 ]] && skills=($(ls "$skills_dir"))

mkdir -p dist
for s in "${skills[@]}"; do
  dir="$skills_dir/$s"
  [[ -f $dir/SKILL.md ]] || { echo "no skill at $dir" >&2; exit 1; }
  rm -f "dist/$s.zip"
  (cd "$skills_dir" && zip -qr "$root/dist/$s.zip" "$s" -x '*.DS_Store' '*/__pycache__/*' '*.pyc' '*/node_modules/*')
  printf '%-14s %s\n' "$s" "$(du -h "dist/$s.zip" | cut -f1)"
done

if [[ $release == 1 ]]; then
  tag="v$(date +%Y.%m.%d-%H%M)"
  gh release create "$tag" dist/*.zip --title "Sanna design skills $tag" \
    --notes "Download the zip for each skill you use and upload it in the Claude app (Customize → Skills → + → Upload a skill). Remove the old version first."
  echo "released $tag"
fi
