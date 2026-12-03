"""Generate the Open Graph image matching the current design.

Run: python tools/og.py
"""

from PIL import Image, ImageDraw, ImageFont, ImageFilter

W, H = 1280, 640
BG = (7, 11, 22)
SURFACE = (12, 20, 36)
LINE = (29, 42, 66)
TEXT = (232, 238, 251)
MUTED = (154, 169, 196)
DIM = (100, 116, 139)
ACCENT = (122, 162, 255)
ACCENT_STRONG = (59, 107, 255)
GREEN = (52, 211, 153)
RED = (248, 113, 113)
AMBER = (251, 191, 36)


def font(name, size):
    try:
        return ImageFont.truetype("C:/Windows/Fonts/" + name, size)
    except OSError:
        return ImageFont.load_default(size)


img = Image.new("RGB", (W, H), BG)
d = ImageDraw.Draw(img)

# Soft blue glow on the right.
glow = Image.new("RGB", (W, H), BG)
gd = ImageDraw.Draw(glow)
gd.ellipse([760, -260, 1500, 520], fill=(22, 38, 78))
glow = glow.filter(ImageFilter.GaussianBlur(90))
img = Image.blend(img, glow, 0.55)
d = ImageDraw.Draw(img)

# Header
d.text((64, 48), "rastro", font=font("segoeuib.ttf", 34), fill=TEXT)
d.text((64, 96), "OPEN SOURCE  ·  MIT  ·  v0.1.0", font=font("consola.ttf", 15), fill=DIM)

# Headline
d.text((64, 150), "Know which dependencies", font=font("segoeuib.ttf", 54), fill=TEXT)
d.text((64, 214), "can actually hurt you.", font=font("segoeuib.ttf", 54), fill=ACCENT)

# Subline
d.text((66, 300), "Symbol-level reachability · EPSS/KEV prioritization · CI gates",
       font=font("segoeui.ttf", 22), fill=MUTED)

# Mini scan card
x0, y0, x1, y1 = 64, 370, 700, 582
d.rounded_rectangle([x0, y0, x1, y1], radius=14, fill=SURFACE, outline=LINE, width=1)

d.text((88, 392), "rastro scan --path .", font=font("consola.ttf", 15), fill=MUTED)

stats = [("53", "dependencies"), ("15", "findings"), ("3", "reachable")]
sx = 88
for value, label in stats:
    d.text((sx, 424), value, font=font("segoeuib.ttf", 28), fill=TEXT if label != "reachable" else ACCENT)
    d.text((sx, 460), label.upper(), font=font("consola.ttf", 11), fill=DIM)
    sx += 190

rows = [
    ("lodash 4.17.20", "HIGH", RED, "100", ACCENT),
    ("axios 0.21.0", "HIGH", RED, "100", ACCENT),
]
ry = 488
for package, sev, color, score, score_color in rows:
    d.text((88, ry), package, font=font("consola.ttf", 15), fill=TEXT)
    d.rounded_rectangle([250, ry - 2, 250 + 44, ry + 18], radius=4, fill=(40, 22, 28), outline=(90, 46, 52))
    d.text((258, ry), sev, font=font("consola.ttf", 11), fill=color)
    d.text((320, ry), "reachable", font=font("consola.ttf", 13), fill=GREEN)
    d.text((430, ry), score, font=font("consola.ttf", 15), fill=score_color)
    ry += 32

d.text((88, 546), "policy PASSED · exit 0", font=font("consola.ttf", 13), fill=GREEN)

# Footer line
d.text((64, 600), "github.com/rastro-sec/engine", font=font("consola.ttf", 14), fill=DIM)
d.text((W - 64 - 96, 600), "MIT", font=font("consola.ttf", 14), fill=DIM)

img.save("assets/social-preview.png", optimize=True)
print("saved assets/social-preview.png")
