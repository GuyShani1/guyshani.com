#!/usr/bin/env bash
# Prepare videos for the site: small, silent, fast-starting loops + a poster still.
#
#   brew install ffmpeg        (Mac)    — or: sudo apt install ffmpeg
#   bash tools/make_videos.sh
#
# For every .mov / .mp4 in images/<project>/ and playground/ it writes:
#   <name>.mp4          H.264, max 1080px wide, 30fps, no audio, "faststart" (plays before fully downloaded)
#   <name>.poster.webp  first frame, shown instantly and used for hover previews / thumbnails
# Originals named *.mov are kept; put the .mp4 path in data/*.js.
# Aim for loops under ~10 s and ~1–4 MB each.
set -euo pipefail
cd "$(dirname "$0")/.."
shopt -s nullglob nocaseglob
for f in images/*/*.mov images/*/*.mp4 playground/*.mov playground/*.mp4; do
  case "$f" in *.web.mp4) continue;; esac
  base="${f%.*}"
  out="$base.mp4"; tmp="$base.tmp.mp4"
  if [[ "$f" == *.mp4 && -f "$base.poster.webp" && "$base.poster.webp" -nt "$f" ]]; then continue; fi
  echo "→ $f"
  ffmpeg -loglevel error -y -i "$f" \
    -vf "scale='min(1080,iw)':-2,fps=30" \
    -c:v libx264 -preset slow -crf 26 -pix_fmt yuv420p -profile:v high \
    -an -movflags +faststart "$tmp"
  mv "$tmp" "$out"
  ffmpeg -loglevel error -y -ss 0.1 -i "$out" -frames:v 1 -vf "scale='min(1600,iw)':-2" -c:v libwebp -quality 82 "$base.poster.webp"
  printf "   %s  %s\n" "$(du -h "$out" | cut -f1)" "$out"
done
python3 tools/make_thumbs.py >/dev/null 2>&1 || echo "(run: pip install pillow && python3 tools/make_thumbs.py for poster thumbnails)"
echo done
