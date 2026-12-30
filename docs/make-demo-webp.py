"""Turn the repo demo GIFs into smaller animated WebP files for the README.

Usage: python docs/make-demo-webp.py
Reads assets/screenshots/promo-zh.gif and promo-en.gif, writes
docs/site/assets/demo-zh.webp and demo-en.webp (width 800, every 2nd frame).
"""
import os
from PIL import Image, ImageSequence

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TARGET_W = 800

for lang in ("zh", "en"):
    src = os.path.join(ROOT, "assets", "screenshots", f"promo-{lang}.gif")
    dst = os.path.join(ROOT, "docs", "site", "assets", f"demo-{lang}.webp")
    im = Image.open(src)
    frames, durations = [], []
    for i, frame in enumerate(ImageSequence.Iterator(im)):
        durations.append(frame.info.get("duration", im.info.get("duration", 100)))
        frames.append(frame.convert("RGBA").copy())
    keep = frames[::2]
    keep_dur = [max(40, sum(durations[i:i + 2])) for i in range(0, len(durations), 2)]
    h = round(frames[0].height * TARGET_W / frames[0].width)
    resized = [f.resize((TARGET_W, h), Image.LANCZOS) for f in keep]
    resized[0].save(
        dst,
        save_all=True,
        append_images=resized[1:],
        duration=keep_dur[: len(resized)],
        loop=0,
        quality=68,
        method=5,
    )
    print(f"{os.path.basename(dst)}: {len(resized)} frames, {os.path.getsize(dst) / 1024:.0f} KB")
