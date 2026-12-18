# Build the evening reel + story (2026-12-18, night cycle). Frames with PIL -> ffmpeg H.264 + silent AAC.
import subprocess, sys, math
from PIL import Image, ImageDraw, ImageFont, ImageFilter

W, H, FPS = 1080, 1920, 30
ROOT = '/home/claude/lap-rla/library/jean/'
BOLD = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
REG = '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'
GOLD = (212, 175, 55)
_cache = {}

def img(name):
    if name not in _cache:
        _cache[name] = Image.open(ROOT + name).convert('RGB')
    return _cache[name]

def cover(im, zoom=1.0, fx=0.5, fy=0.5):
    """Crop im to 9:16 cover, zoomed by `zoom`, centred at (fx, fy) in source fractions."""
    sw, sh = im.size
    base = min(sw / W, sh / H)
    cw, ch = W * base / zoom, H * base / zoom
    cx = min(max(fx * sw, cw / 2), sw - cw / 2)
    cy = min(max(fy * sh, ch / 2), sh - ch / 2)
    box = (cx - cw / 2, cy - ch / 2, cx + cw / 2, cy + ch / 2)
    return im.resize((W, H), Image.LANCZOS, box=box)

def font(sz, bold=True):
    return ImageFont.truetype(BOLD if bold else REG, sz)

def text_block(frame, lines, y, gold_first=False, band=True):
    """lines: list of (text, size). Draw centred RTL text with a black/gold band."""
    d = ImageDraw.Draw(frame, 'RGBA')
    heights = [s * 1.35 for _, s in lines]
    total = sum(heights)
    widths = [d.textlength(t, font=font(s)) for t, s in lines]
    if band:
        bw = min(W - 60, max(widths) + 90)
        x0, y0 = (W - bw) / 2, y - 30
        d.rounded_rectangle((x0, y0, x0 + bw, y0 + total + 60), 28, fill=(0, 0, 0, 175), outline=GOLD + (255,), width=4)
    cy = y
    for i, (t, s) in enumerate(lines):
        col = GOLD if (gold_first and i == 0) else (255, 255, 255)
        d.text((W / 2, cy + s * 0.675), t, font=font(s), fill=col + (255,), anchor='mm',
               stroke_width=2, stroke_fill=(0, 0, 0, 255))
        cy += s * 1.35

def brand(frame):
    d = ImageDraw.Draw(frame, 'RGBA')
    f = font(46)
    t = 'La Pérla Élégance'
    tw = d.textlength(t, font=f)
    d.text((W / 2, 95), t, font=f, fill=(255, 255, 255, 215), anchor='mm', stroke_width=2, stroke_fill=(0, 0, 0, 120))
    fs = font(40)
    d.text((W / 2 - tw / 2 - 34, 95), '✦', font=fs, fill=GOLD + (255,), anchor='mm')
    d.text((W / 2 + tw / 2 + 34, 95), '✦', font=fs, fill=GOLD + (255,), anchor='mm')
    # faint centre watermark (separate layer so alpha really applies)
    lay = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(lay).text((W / 2, H / 2), 'La Pérla Élégance', font=font(84), fill=(255, 255, 255, 60), anchor='mm')
    frame.paste(lay, (0, 0), lay)

def frame_border(frame):
    d = ImageDraw.Draw(frame, 'RGBA')
    d.rectangle((14, 14, W - 15, H - 15), outline=GOLD + (200,), width=5)

def ease(t):
    return 0.5 - 0.5 * math.cos(math.pi * min(max(t, 0), 1))

def render(scenes, out, xfade=5):
    p = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}',
                          '-r', str(FPS), '-i', '-', '-f', 'lavfi', '-i', 'anullsrc=r=44100:cl=stereo',
                          '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p',
                          '-c:a', 'aac', '-b:a', '128k', '-shortest', '-movflags', '+faststart', out], stdin=subprocess.PIPE)
    prev_last = None
    for sc in scenes:
        n = int(sc['dur'] * FPS)
        for i in range(n):
            t = i / max(n - 1, 1)
            fr = sc['draw'](t)
            if prev_last is not None and i < xfade:
                fr = Image.blend(prev_last, fr, (i + 1) / (xfade + 1))
            brand(fr); frame_border(fr)
            p.stdin.write(fr.tobytes())
            last = fr
        prev_last = sc['draw'](1.0)
    p.stdin.close(); p.wait()

def kb(name, z0, z1, fx=0.5, fy=0.5, fy1=None, lines=None, y=1380, gold=True, punch=False):
    def draw(t):
        e = ease(t)
        z = z0 + (z1 - z0) * e
        if punch:  # fast hit-zoom in first 8 frames
            z = z * (1 + 0.18 * max(0, 1 - t * 4))
        yy = fy if fy1 is None else fy + (fy1 - fy) * e
        fr = cover(img(name), z, fx, yy)
        if lines:
            text_block(fr, lines, y, gold_first=gold)
        return fr
    return draw

# ---------------- REEL (35–45, angle: أخطاء الشرا) ----------------
reel = [
    dict(dur=2.2, draw=kb('hair-full.jpg', 1.05, 1.30, 0.5, 0.42, punch=True,
         lines=[('3 غلطات', 120), ('تديريهم كي تشري فستان للشتا', 54), ('والثالثة هي اللي تكلّف!', 44)], y=1250)),
    dict(dur=1.6, draw=kb('hair-full.jpg', 1.0, 1.1, 0.5, 0.5,
         lines=[('الغلطة 1', 70), ('تشري على تصويرة من بعيد', 52)], y=1350)),
    dict(dur=2.0, draw=kb('hair-closeup-bag.jpg', 1.5, 2.1, 0.47, 0.30,
         lines=[('الصح: شوفي من قريب', 60), ('الكول، الأزرار، الخياطة', 52)], y=1300)),
    dict(dur=1.6, draw=kb('hijab-full.jpg', 1.15, 1.0, 0.5, 0.35, fy1=0.55,
         lines=[('الغلطة 2', 70), ('تنساي الستر والحجاب', 52)], y=1350)),
    dict(dur=2.0, draw=kb('hair-bag-belt.jpg', 1.0, 1.2, 0.5, 0.40,
         lines=[('الصح: فستان طويل', 60), ('يجي بالحجاب ولا بلا حجاب', 52)], y=1300)),
    dict(dur=1.6, draw=kb('denim-collection-studio.jpg', 1.2, 1.35, 0.5, 0.66,
         lines=[('الغلطة 3', 70), ('تخلصي قبل ما تشوفي واش شريتي', 50)], y=1350)),
    dict(dur=2.3, draw=kb('packaging-real.png', 1.0, 1.25, 0.45, 0.55,
         lines=[('الصح: تشوفيه بعينيك', 60), ('والخلاص كي تستلمي', 54)], y=1300)),
    dict(dur=3.0, draw=kb('hair-closeup-bag.jpg', 1.0, 1.12, 0.5, 0.45,
         lines=[('وانتِ؟', 90), ('أنهي غلطة درتيها؟', 58), ('1 ، 2 ولا 3 ؟ قوليلنا في الكومنتار', 46)], y=1200)),
]

# ---------------- STORY (question) ----------------
def story_split(t):
    fr = Image.new('RGB', (W, H), (0, 0, 0))
    a = cover(img('hijab-full.jpg'), 1.0 + 0.08 * t, 0.5, 0.45).resize((W // 2, H // 2 + 0), Image.LANCZOS)
    b = cover(img('hair-full.jpg'), 1.0 + 0.08 * t, 0.5, 0.45).resize((W // 2, H // 2), Image.LANCZOS)
    a = cover(img('hijab-full.jpg'), 1.0 + 0.06 * t, 0.5, 0.42)
    b = cover(img('hair-full.jpg'), 1.0 + 0.06 * t, 0.5, 0.42)
    fr.paste(b.crop((270, 0, 270 + W // 2, H)), (0, 0))      # left: بلا حجاب
    fr.paste(a.crop((270, 0, 270 + W // 2, H)), (W // 2, 0))  # right: بالحجاب
    d = ImageDraw.Draw(fr, 'RGBA')
    d.line((W // 2, 0, W // 2, H), fill=GOLD + (255,), width=6)
    for x, lab in ((W * 3 // 4, 'بالحجاب'), (W // 4, 'بلا حجاب')):
        d.rounded_rectangle((x - 190, 1520, x + 190, 1620), 24, fill=(0, 0, 0, 190), outline=GOLD + (255,), width=4)
        d.text((x, 1570), lab, font=font(52), fill=(255, 255, 255), anchor='mm')
    text_block(fr, [('نفس الفستان… زوج ستايلات', 54), ('واش يجيك خير؟', 66)], 300, gold_first=False)
    if t > 0.45:
        text_block(fr, [('جاوبينا في الرسائل', 56)], 1720, band=True)
    return fr

story = [
    dict(dur=1.6, draw=kb('hijab-full.jpg', 1.25, 1.05, 0.5, 0.4, punch=True,
         lines=[('بالحجاب؟', 110)], y=1350, gold=True)),
    dict(dur=1.6, draw=kb('hair-full.jpg', 1.25, 1.05, 0.5, 0.4,
         lines=[('ولا بلا حجاب؟', 100)], y=1350, gold=True)),
    dict(dur=6.0, draw=story_split),
]

if __name__ == '__main__':
    out = sys.argv[1]
    render(reel, f'{out}/reel.mp4')
    render(story, f'{out}/story.mp4')
