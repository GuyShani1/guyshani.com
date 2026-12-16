"""
Make small WebP thumbnails for the homepage (row images + images inside titles).

  pip install pillow
  python3 tools/make_thumbs.py

For every image in images/<project>/ it writes images/<project>/thumbs/<name>.webp
(400px on the long side, ~10-30 KB). Run it again whenever you add images.
"""
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent / "images"
EXTS = {".jpg", ".jpeg", ".png", ".webp", ".gif"}
SIZE = 400

for img_path in sorted(ROOT.glob("*/*")):
    if img_path.suffix.lower() not in EXTS or img_path.parent.name == "thumbs":
        continue
    out = img_path.parent / "thumbs" / (img_path.stem + ".webp")
    if out.exists() and out.stat().st_mtime > img_path.stat().st_mtime:
        continue
    out.parent.mkdir(exist_ok=True)
    with Image.open(img_path) as im:
        im = im.convert("RGBA" if im.mode in ("RGBA", "LA", "P") else "RGB")
        im.thumbnail((SIZE, SIZE))
        im.save(out, "WEBP", quality=78, method=6)
    print(f"{img_path.relative_to(ROOT)} -> {out.relative_to(ROOT)} ({out.stat().st_size // 1024} KB)")
print("done")
