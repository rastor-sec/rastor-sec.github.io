"""Generate the Open Graph image for the black editorial design.

Run: python tools/og.py
"""

from PIL import Image, ImageDraw, ImageFont, ImageFilter

W, H = 1280, 640
BG = (0, 0, 0)
TEXT = (244, 244, 244)
MUTED = (154, 154, 154)
DIM = (107, 107, 107)
LINE = (27, 27, 27)
MAGENTA = (217, 70, 239)
PINK = (236, 72, 153)


def font(name, size):
    try:
        return ImageFont.truetype("C:/Windows/Fonts/" + name, size)
    except OSError:
        return ImageFont.load_default(size)


# Magenta glow on the right, like the hero.
glow = Image.new("RGB", (W, H), BG)
gd = ImageDraw.Draw(glow)
gd.ellipse([620, -220, 1380, 560], fill=(70, 12, 78))
gd.ellipse([820, 60, 1320, 620], fill=(90, 18, 70))
glow = glow.filter(ImageFilter.GaussianBlur(120))
img = Image.blend(Image.new("RGB", (W, H), BG), glow, 0.9)
d = ImageDraw.Draw(img)

# Trail mark
def quadratic(p0, p1, p2, steps=48):
    points = []
    for i in range(steps + 1):
        t = i / steps
        x = (1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * p1[0] + t * t * p2[0]
        y = (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * p1[1] + t * t * p2[1]
        points.append((x, y))
    return points


trail = quadratic((42, 62), (42, 26), (74, 28))
d.line(trail, fill=TEXT, width=4, joint="curve")
d.ellipse([69, 23, 79, 33], fill=TEXT)

# Header
d.text((90, 42), "rastor", font=font("segoeuib.ttf", 30), fill=TEXT)
d.text((90, 86), "OPEN SOURCE  ·  MIT  ·  V0.2.1", font=font("consola.ttf", 14), fill=DIM)

# Headline in a light weight
d.text((64, 190), "Your supply chain's", font=font("segoeuil.ttf", 64), fill=TEXT)
d.text((64, 266), "risk layer.", font=font("segoeuil.ttf", 64), fill=TEXT)

# Subline
d.text((66, 380), "Symbol-level reachability · EPSS/KEV · CI gates",
       font=font("segoeui.ttf", 21), fill=MUTED)

# Bottom
d.line([64, 520, 620, 520], fill=LINE, width=1)
d.text((64, 546), "github.com/rastor-sec/engine", font=font("consola.ttf", 14), fill=DIM)
d.text((W - 64 - 24, 546), "MIT", font=font("consola.ttf", 14), fill=DIM)

img.save("assets/social-preview.png", optimize=True)
print("saved assets/social-preview.png")
