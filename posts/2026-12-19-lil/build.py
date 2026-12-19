# Night reel + story 2026-12-19: «لبسة وحدة للشتا كامل… أنهي رقم؟» (25–35, interactive numbers).
# Story: funny home-clothes question (not product). Reuses helpers from 2026-12-18-lil/build.py.
import sys, importlib.util
from PIL import Image, ImageDraw, ImageFilter
spec = importlib.util.spec_from_file_location('b', '/home/claude/lap-rla/posts/2026-12-18-lil/build.py')
b = importlib.util.module_from_spec(spec); spec.loader.exec_module(b)
W, H, GOLD = b.W, b.H, b.GOLD
L = '/home/claude/lap-rla/library/'
SCR = sys.argv[2] if len(sys.argv) > 2 else '/home/claude/lap-rla/posts/2026-12-19-lil'
SRC = {
    1: L + 'caftan/white-full-arch.jpg',
    2: L + 'caftan/black-full-door.jpg',
    3: L + 'jean/hair-full.jpg',
    4: SCR + '/set-jean.jpg',
}
CLOSE = {1: L + 'caftan/white-half-door.jpg', 2: L + 'caftan/black-half-door.jpg',
         3: L + 'jean/hair-closeup-bag.jpg'}
_c = {}
def im(p):
    if p not in _c: _c[p] = Image.open(p).convert('RGB')
    return _c[p]

def cover(p, zoom=1.0, fx=0.5, fy=0.5, w=W, h=H):
    src = im(p); sw, sh = src.size
    base = min(sw / w, sh / h); cw, ch = w * base / zoom, h * base / zoom
    cx = min(max(fx * sw, cw / 2), sw - cw / 2); cy = min(max(fy * sh, ch / 2), sh - ch / 2)
    return src.resize((w, h), Image.LANCZOS, box=(cx - cw / 2, cy - ch / 2, cx + cw / 2, cy + ch / 2))

def mannequin(t, z=1.0):
    """set-jean is a small packshot on white: blurred dark bg + sharp centred product."""
    bg = cover(SRC[4], 1.3).filter(ImageFilter.GaussianBlur(30))
    bg = Image.blend(bg, Image.new('RGB', (W, H), (10, 10, 14)), 0.55)
    p = im(SRC[4]); s = 1.75 * z
    pw, ph = int(p.size[0] * s), int(p.size[1] * s)
    pr = p.resize((pw, ph), Image.LANCZOS)
    x, y = (W - pw) // 2, 230 + int(20 * (1 - t))
    d = ImageDraw.Draw(bg)
    d.rectangle((x - 8, y - 8, x + pw + 8, y + ph + 8), outline=GOLD, width=5)
    bg.paste(pr, (x, y))
    return bg

def badge(fr, n, x, y, r=78):
    d = ImageDraw.Draw(fr, 'RGBA')
    d.ellipse((x - r, y - r, x + r, y + r), fill=(0, 0, 0, 215), outline=GOLD + (255,), width=6)
    d.text((x, y + 2), str(n), font=b.font(int(r * 1.2)), fill=GOLD + (255,), anchor='mm')

def grid(t, lines=None, y=None, pulse=True):
    fr = Image.new('RGB', (W, H), (0, 0, 0))
    cw, ch = W // 2, 760
    top = 330
    for k, n in enumerate((1, 2, 3, 4)):
        x0, y0 = (k % 2) * cw, top + (k // 2) * ch
        z = 1.0 + 0.06 * t
        if n == 4:
            tile = mannequin(t).resize((W, H)).crop((0, 0, W, H))
            tile = tile.resize((cw, int(H * cw / W)))
            tile = tile.crop((0, (tile.size[1] - ch) // 2 - 40, cw, (tile.size[1] - ch) // 2 - 40 + ch))
        else:
            tile = cover(SRC[n], z, 0.5, 0.42, cw, ch)
        fr.paste(tile, (x0, y0))
    d = ImageDraw.Draw(fr)
    d.line((W // 2, top, W // 2, top + 2 * ch), fill=GOLD, width=6)
    d.line((0, top + ch, W, top + ch), fill=GOLD, width=6)
    for k, n in enumerate((1, 2, 3, 4)):
        x0, y0 = (k % 2) * cw, top + (k // 2) * ch
        badge(fr, n, x0 + cw - 90, (y0 + 95) if k < 2 else (y0 + ch - 95), 62)
    if lines:
        b.text_block(fr, lines, y, gold_first=True)
    return fr

def hook(t):
    fr = grid(t)
    # punch-in zoom from frame 0
    z = 1 + 0.16 * max(0, 1 - t * 3)
    if z > 1.001:
        cw, ch = W / z, H / z
        fr = fr.resize((W, H), Image.LANCZOS, box=((W - cw) / 2, (H - ch) / 2, (W + cw) / 2, (H + ch) / 2))
    b.text_block(fr, [('لبسة وحدة برك', 92), ('للشتا كامل… أنهي تختاري؟', 58)], 1030, gold_first=True)
    return fr

def piece(n, z0, z1, fy, l1, l2, close=False, fx=0.5):
    def draw(t):
        e = b.ease(t)
        if n == 4:
            fr = mannequin(t, 1.0 + 0.06 * e)
        else:
            fr = cover(CLOSE[n] if close else SRC[n], z0 + (z1 - z0) * e, fx, fy)
        b.text_block(fr, [(l1, 62), (l2, 50)], 1450, gold_first=True)
        badge(fr, n, W - 150, 300, 95)
        return fr
    return draw

reel = [
    dict(dur=2.3, draw=hook),
    dict(dur=1.4, draw=piece(1, 1.05, 1.25, 0.40, 'رقم 1: القفطان الأبيض', 'للعرس، ينّاير والقعدات')),
    dict(dur=1.1, draw=piece(1, 1.3, 1.6, 0.45, 'رقم 1: القفطان الأبيض', 'طرز قبائلي من قريب', close=True)),
    dict(dur=1.4, draw=piece(2, 1.05, 1.25, 0.40, 'رقم 2: القفطان الأسود', 'فخامة بلا هدرة')),
    dict(dur=1.1, draw=piece(2, 1.3, 1.6, 0.45, 'رقم 2: القفطان الأسود', 'الحزام يكمّل الطلة', close=True)),
    dict(dur=1.4, draw=piece(3, 1.05, 1.25, 0.42, 'رقم 3: فستان الجين', 'للخدمة، القراية والقهوة')),
    dict(dur=1.1, draw=piece(3, 1.8, 2.2, 0.25, 'رقم 3: فستان الجين', 'الكول المخطّط والأزرار', close=True, fx=0.47)),
    dict(dur=1.8, draw=piece(4, 1, 1, 0.5, 'رقم 4: طقم الجين أوفر سايز', 'راحة وستايل في نفس الوقت')),
    dict(dur=3.4, draw=lambda t: grid(t, [('واش اخترتي؟', 84), ('كتبي الرقم في الكومنتار', 56), ('وشوفي واش اختارت صاحبتك', 46)], 1010)),
]

# ---------------- STORY: funny question, not product ----------------
def story_bg(t):
    bg = cover(L + 'caftan/black-half-door.jpg', 1.15 + 0.05 * t, 0.5, 0.45).filter(ImageFilter.GaussianBlur(22))
    return Image.blend(bg, Image.new('RGB', (W, H), (8, 8, 10)), 0.6)

OPTS = [('1', 'بيجامة عندها 7 سنين'), ('2', 'جلابة يماك'), ('3', 'تيشورت تاع راجلك')]
def story_q(t):
    fr = story_bg(t)
    b.text_block(fr, [('بالصح…', 70), ('واش تلبسي في الدار؟', 76)], 330, gold_first=True)
    n = min(3, int(t * 4.2) + 1)  # options appear one by one
    for i, (k, s) in enumerate(OPTS[:n]):
        y = 820 + i * 230
        d = ImageDraw.Draw(fr, 'RGBA')
        d.rounded_rectangle((110, y - 80, W - 110, y + 80), 30, fill=(0, 0, 0, 200), outline=GOLD + (255,), width=4)
        d.text((W - 190, y), k, font=b.font(80), fill=GOLD + (255,), anchor='mm')
        d.text((W / 2 - 40, y), s, font=b.font(58), fill=(255, 255, 255, 255), anchor='mm')
    if t > 0.8:
        b.text_block(fr, [('ولا… الحاجة اللي ما تخرجيش بيها؟', 46)], 1560, gold_first=False)
    return fr

def story_end(t):
    fr = story_bg(1.0)
    b.text_block(fr, [('جاوبينا بالرقم', 80), ('في الرسائل', 70), ('الصراحة راحة', 52)], 560, gold_first=True)
    return fr

story = [
    dict(dur=6.0, draw=story_q),
    dict(dur=3.0, draw=story_end),
]

if __name__ == '__main__':
    out = sys.argv[1]
    b.render(reel, f'{out}/reel_silent.mp4', xfade=4)
    b.render(story, f'{out}/story_silent.mp4', xfade=6)
