"""Generate the 1280x640 Open Graph image with the Rastor mark.

Run: python tools/og.py
"""

from PIL import Image, ImageDraw, ImageFont, ImageFilter

W, H = 1280, 640
BG = (0, 0, 0)
TEXT = (244, 244, 244)
MUTED = (154, 154, 154)
DIM = (107, 107, 107)
LINE = (27, 27, 27)
GLOW = (70, 12, 78)
PINK = (90, 18, 70)


def font(name, size):
    try:
        return ImageFont.truetype("C:/Windows/Fonts/" + name, size)
    except OSError:
        return ImageFont.load_default(size)


# Magenta glow on the right, like the hero.
glow = Image.new("RGB", (W, H), BG)
gd = ImageDraw.Draw(glow)
gd.ellipse([620, -220, 1380, 560], fill=GLOW)
gd.ellipse([820, 60, 1320, 620], fill=PINK)
glow = glow.filter(ImageFilter.GaussianBlur(120))
img = Image.blend(Image.new("RGB", (W, H), BG), glow, 0.9)
d = ImageDraw.Draw(img)

# Mark from the supplied logo (white glyph on black).
mark = Image.open("assets/logo-mark.png").convert("RGB").resize((64, 64), Image.LANCZOS)
img.paste(mark, (64, 40))

# Header
d.text((146, 42), "rastor", font=font("segoeuib.ttf", 30), fill=TEXT)
d.text((146, 86), "OPEN SOURCE  ·  MIT  ·  V0.4.0", font=font("consola.ttf", 14), fill=DIM)

# Headline in a light weight
d.text((64, 190), "Your supply chain's", font=font("segoeuil.ttf", 64), fill=TEXT)
d.text((64, 266), "risk layer.", font=font("segoeuil.ttf", 64), fill=TEXT)

# Subline
d.text((66, 380), "Reachability evidence · EPSS/KEV · CI gates",
       font=font("segoeui.ttf", 21), fill=MUTED)

# Bottom
d.line([64, 520, 620, 520], fill=LINE, width=1)
d.text((64, 546), "github.com/rastor-sec/engine", font=font("consola.ttf", 14), fill=DIM)
d.text((W - 64 - 24, 546), "MIT", font=font("consola.ttf", 14), fill=DIM)

img.save("assets/social-preview.png", optimize=True)
print("saved assets/social-preview.png")
