"""One-off image prep: copy images from the US repo, resize, save as WebP.
Usage: python3 scripts/prepare-images.py <path-to-us-repo>
"""
import sys, os
from PIL import Image, ImageDraw

src = sys.argv[1]
dst = os.path.join(os.path.dirname(__file__), "..", "public")

def webp(rel_in, rel_out, max_w, q=78):
    im = Image.open(os.path.join(src, "public", rel_in)).convert("RGB")
    if im.width > max_w:
        im = im.resize((max_w, round(im.height * max_w / im.width)), Image.LANCZOS)
    out = os.path.join(dst, rel_out)
    os.makedirs(os.path.dirname(out), exist_ok=True)
    im.save(out, "WEBP", quality=q, method=6)
    print(rel_out, im.size, os.path.getsize(out) // 1024, "KB")

products = ["ahu", "air-washer", "dehumidifier", "evaporative", "fresh-air", "fcu", "scrubber",
            "cleanroom", "ventilation", "exhaust-unit", "biogas-dehumidifier-refrigerated",
            "biogas-dryer-heatless", "biogas-dryer-externally-heated"]
for p in products:
    webp(f"images/products/{p}.jpg", f"images/products/{p}.webp", 1000)
for i in ["pharma", "food", "chemical", "textile", "datacenter", "commercial", "hotels"]:
    webp(f"images/industries/{i}.jpg", f"images/industries/{i}.webp", 800)
for c in ["benches", "planters-bins", "dustbins", "bollards-lights", "shelters", "car-sheds",
          "pergola-canteen", "canteen-tables", "metal-wood", "street-lights", "urban-furniture"]:
    webp(f"images/clinox/clinox-{c}.jpg", f"images/clinox/clinox-{c}.webp", 1000)
webp("images/hero-hvac.jpg", "images/hero-hvac.webp", 1024, 80)
webp("images/about-hvac.jpg", "images/about-hvac.webp", 1000)
webp("images/sustainability.jpg", "images/sustainability.webp", 1000)

# Logo: the source PNG is a screenshot with stray text around the badge.
# Crop to the circle and make everything outside it transparent.
logo = Image.open(os.path.join(src, "public/images/climora-logo.png")).convert("RGBA")
cx, cy, r = 546, 459, 432
box = (cx - r, cy - r, cx + r, cy + r)
crop = logo.crop(box)
mask = Image.new("L", (4 * 2 * r, 4 * 2 * r), 0)
ImageDraw.Draw(mask).ellipse((0, 0, 4 * 2 * r - 1, 4 * 2 * r - 1), fill=255)
mask = mask.resize(crop.size, Image.LANCZOS)
crop.putalpha(mask)
for size, name in [(256, "images/climora-logo.png"), (512, "icon-512.png"), (180, "apple-icon.png"), (48, "favicon-48.png")]:
    crop.resize((size, size), Image.LANCZOS).save(os.path.join(dst, name), optimize=True)
crop.resize((32, 32), Image.LANCZOS).save(os.path.join(dst, "favicon.ico"), sizes=[(32, 32)])

# Open Graph image 1200x630: logo on white with brand text.
og = Image.new("RGB", (1200, 630), "white")
lg = crop.resize((420, 420), Image.LANCZOS)
og.paste(lg, (90, 105), lg)
d = ImageDraw.Draw(og)
d.rectangle((0, 600, 1200, 630), fill=(17, 122, 90))
og.save(os.path.join(dst, "og-image.png"), optimize=True)
print("logo + icons done")
