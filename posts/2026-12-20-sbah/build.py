# Morning cycle 2026-12-20.
# REEL «قرّبنا بزاف… خمّني واش هذا؟» — curiosity macro reveal of the caftan (35–45, angles 1 curiosity + 4 quality).
# STORY: trust (real packaging + COD).  CAROUSEL 4:5: jean dress «بالحجاب ولا بلا حجاب؟».
import sys, subprocess, importlib.util
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
spec = importlib.util.spec_from_file_location('b', '/home/claude/lap-rla/posts/2026-12-18-lil/build.py')
b = importlib.util.module_from_spec(spec); spec.loader.exec_module(b)
W, H, GOLD = b.W, b.H, b.GOLD
L = '/home/claude/lap-rla/library/'
RAW = L + 'videos/caftan-raw-white-black-10s.mp4'
DUO = L + 'videos/caftan-duo-white-black-6s.mp4'
_c = {}

def im(p):
    if p not in _c: _c[p] = Image.open(p).convert('RGB')
    return _c[p]

def cover(src, zoom=1.0, fx=0.5, fy=0.5, w=W, h=H):
    if isinstance(src, str): src = im(src)
    sw, sh = src.size
    base = min(sw / w, sh / h); cw, ch = w * base / zoom, h * base / zoom
    cx = min(max(fx * sw, cw / 2), sw - cw / 2); cy = min(max(fy * sh, ch / 2), sh - ch / 2)
    x0, y0 = max(0, cx - cw / 2), max(0, cy - ch / 2)
    return src.resize((w, h), Image.LANCZOS, box=(x0, y0, min(sw, x0 + cw), min(sh, y0 + ch)))

def clip(path, ss, dur, w, h):
    key = (path, ss, dur)
    if key not in _c:
        out = subprocess.run(['ffmpeg', '-v', 'error', '-ss', str(ss), '-t', str(dur), '-i', path,
                              '-vf', f'scale={w}:{h}', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'],
                             capture_output=True, check=True).stdout
        n = len(out) // (w * h * 3)
        arr = np.frombuffer(out[:n * w * h * 3], np.uint8).reshape(n, h, w, 3)
        _c[key] = [Image.fromarray(a) for a in arr]
    return _c[key]

def vid(path, ss, dur, sw, sh, z0=1.0, z1=1.0, fx=0.5, fy=0.5, lines=None, y=1380, punch=False):
    def draw(t):
        fr = clip(path, ss, dur, sw, sh)
        f = fr[min(len(fr) - 1, int(t * (len(fr) - 1)))]
        z = z0 + (z1 - z0) * b.ease(t)
        if punch: z *= 1 + 0.2 * max(0, 1 - t * 4)
        o = cover(f, z, fx, fy)
        if lines: b.text_block(o, lines, y, gold_first=True)
        return o
    return draw

def still(p, z0, z1, fx, fy, fx1=None, fy1=None, lines=None, y=1380):
    def draw(t):
        e = b.ease(t)
        o = cover(p, z0 + (z1 - z0) * e, fx if fx1 is None else fx + (fx1 - fx) * e,
                  fy if fy1 is None else fy + (fy1 - fy) * e)
        if lines: b.text_block(o, lines, y, gold_first=True)
        return o
    return draw

# ---------------- REEL ----------------
reel = [
    dict(dur=2.1, draw=vid(RAW, 6.2, 0.8, 720, 1280, 1.5, 1.75, 0.5, 0.25, punch=True,
         lines=[('قرّبنا بزاف…', 92), ('خمّني واش هذا؟', 74)], y=1240)),
    dict(dur=1.4, draw=vid(RAW, 6.4, 0.6, 720, 1280, 1.1, 1.3, 0.5, 0.75,
         lines=[('حزام بالألوان', 66), ('يكمّل الطلة', 52)], y=1380)),
    dict(dur=1.3, draw=vid(RAW, 7.2, 0.75, 720, 1280, 1.1, 1.3, 0.45, 0.5,
         lines=[('أكمام واسعين', 66), ('ألوان التراث', 52)], y=1380)),
    dict(dur=2.2, draw=still(L + 'caftan/white-full-arch.jpg', 2.6, 1.0, 0.5, 0.33, fy1=0.5,
         lines=[('هذا هو', 60), ('قفطان الأصالة والفخامة', 66)], y=1450)),
    dict(dur=1.6, draw=still(L + 'caftan/black-half-painting.jpg', 1.05, 1.2, 0.5, 0.45,
         lines=[('وكاين بالأسود', 70)], y=1480)),
    dict(dur=1.9, draw=vid(RAW, 0.6, 2.0, 720, 1280, 1.0, 1.12, 0.5, 0.45,
         lines=[('للعرس، الخطبة وينّاير', 60)], y=1480)),
    dict(dur=1.8, draw=still(L + 'caftan/white-half-door.jpg', 1.5, 1.85, 0.5, 0.62, fy1=0.55,
         lines=[('الطرز يتشاف من قريب', 62), ('ماشي من بعيد', 52)], y=1380)),
    dict(dur=3.4, draw=vid(DUO, 1.0, 3.4, 1080, 1920, 1.0, 1.06, 0.5, 0.45,
         lines=[('عاودي شوفي البداية', 60), ('الأبيض ولا الأسود؟', 74), ('قوليلنا في الكومنتار', 50)], y=1180)),
]

# ---------------- STORY (trust) ----------------
PK = L + 'jean/packaging-real.png'
def pk(z0, z1, fx, fy, lines, y):
    def draw(t):
        bg = cover(PK, 1.6).filter(ImageFilter.GaussianBlur(26))
        bg = Image.blend(bg, Image.new('RGB', (W, H), (10, 8, 8)), 0.5)
        e = b.ease(t); z = z0 + (z1 - z0) * e
        card = cover(PK, z, fx, fy, 900, 1200)
        d = ImageDraw.Draw(bg)
        x, yy = 90, 300
        d.rectangle((x - 7, yy - 7, x + 907, yy + 1207), outline=GOLD, width=6)
        bg.paste(card, (x, yy))
        b.text_block(bg, lines, y, gold_first=True)
        return bg
    return draw

story = [
    dict(dur=3.0, draw=pk(1.25, 1.0, 0.5, 0.45, [('كيفاش توصلك', 78), ('طلبيتك من La Pérla؟', 66)], 1230)),
    dict(dur=3.0, draw=pk(1.0, 1.4, 0.4, 0.75, [('مغلّفة بالمحبة', 70), ('مع بطاقة شكر', 54)], 1300)),
    dict(dur=3.5, draw=pk(1.4, 1.15, 0.5, 0.3, [('يوصلك لباب الدار', 70), ('والخلاص كي تستلمي', 62), ('الرابط في البيو', 48)], 1230)),
]

# ---------------- CAROUSEL 1080x1350 ----------------
CW, CH = 1080, 1350
def slide_frame(o):
    d = ImageDraw.Draw(o, 'RGBA')
    d.rectangle((14, 14, CW - 15, CH - 15), outline=GOLD + (220,), width=6)
    f = b.font(40); t = 'La Pérla Élégance'; tw = d.textlength(t, font=f)
    d.text((CW / 2, 70), t, font=f, fill=(255, 255, 255, 220), anchor='mm', stroke_width=2, stroke_fill=(0, 0, 0, 140))
    for s in (-1, 1):
        d.text((CW / 2 + s * (tw / 2 + 30), 70), '✦', font=b.font(36), fill=GOLD + (255,), anchor='mm')
    lay = Image.new('RGBA', (CW, CH), (0, 0, 0, 0))
    ImageDraw.Draw(lay).text((CW / 2, CH / 2 - 120), 'La Pérla Élégance', font=b.font(78), fill=(255, 255, 255, 55), anchor='mm')
    o.paste(lay, (0, 0), lay)
    return o

def band(o, lines, y):
    # text_block uses global W for centring; draw on a W-wide canvas then crop
    tmp = Image.new('RGB', (W, CH)); tmp.paste(o, (0, 0))
    b.text_block(tmp, lines, y, gold_first=True)
    return tmp.crop((0, 0, CW, CH))

def car():
    J = L + 'jean/'
    s = []
    # 1 hook: split
    o = Image.new('RGB', (CW, CH))
    o.paste(cover(J + 'hair-full.jpg', 1.15, 0.5, 0.42, CW // 2, CH), (0, 0))
    o.paste(cover(J + 'hijab-full.jpg', 1.15, 0.5, 0.42, CW // 2, CH), (CW // 2, 0))
    ImageDraw.Draw(o).line((CW // 2, 0, CW // 2, CH), fill=GOLD, width=8)
    d = ImageDraw.Draw(o, 'RGBA')
    for x, n in ((CW - 100, '1'), (100, '2')):
        d.ellipse((x - 60, 760, x + 60, 880), fill=(0, 0, 0, 215), outline=GOLD + (255,), width=5)
        d.text((x, 822), n, font=b.font(72), fill=GOLD + (255,), anchor='mm')
    s.append(band(o, [('بالحجاب ولا بلا حجاب؟', 66), ('نفس الفستان… زوج طلات', 50)], 1040))
    s.append(band(cover(J + 'hijab-full.jpg', 1.1, 0.5, 0.4, CW, CH), [('1: بالحجاب', 66), ('طويل ومستور حتى للرجلين', 48)], 1070))
    s.append(band(cover(J + 'hair-full.jpg', 1.1, 0.5, 0.4, CW, CH), [('2: بلا حجاب', 66), ('بالحزام يرسم الطلة', 48)], 1070))
    s.append(band(cover(J + 'hair-closeup-bag.jpg', 1.6, 0.47, 0.3, CW, CH), [('من قريب', 66), ('الكول المخطّط والأزرار', 48)], 1070))
    o = cover(J + 'hair-bag-belt.jpg', 1.05, 0.5, 0.45, CW, CH)
    s.append(band(o, [('وأنتِ؟', 76), ('كيفاش تلبسيه: 1 ولا 2؟', 56), ('قوليلنا في الكومنتار', 46)], 960))
    return [slide_frame(x) for x in s]

if __name__ == '__main__':
    out = sys.argv[1]
    what = sys.argv[2] if len(sys.argv) > 2 else 'all'
    if what in ('all', 'reel'): b.render(reel, f'{out}/reel_silent.mp4', xfade=4)
    if what in ('all', 'story'): b.render(story, f'{out}/story_silent.mp4', xfade=6)
    if what in ('all', 'car'):
        for i, x in enumerate(car(), 1): x.save(f'{out}/car-{i}.jpg', quality=92)
