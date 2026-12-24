# Morning cycle 2026-12-24.
# REEL «ماشي غير لبسة… هذي ذكرى» — emotional heritage / jehaz, 45+, cinematic slow (angles 8 stories + 12 jehaz).
# STORY: funny question (Yennayer outfit: from now or the night before?).  CAROUSEL 4:5: real customer reviews (trust, 25–35).
# Real reviews (avis-*) come from branch main img/caftan-kabyle/ (git show main:img/caftan-kabyle/avis-N.jpg > /tmp/claude-0/main-img/).
import sys, importlib.util
from PIL import Image, ImageDraw, ImageFilter
spec = importlib.util.spec_from_file_location('p', '/home/claude/lap-rla/posts/2026-12-20-sbah/build.py')
p = importlib.util.module_from_spec(spec); spec.loader.exec_module(p)
b = p.b
W, H, GOLD = b.W, b.H, b.GOLD
L = p.L
RAW = p.RAW
DUO = '/tmp/claude-0/duo264.mp4'   # library/videos/caftan-duo-white-black-6s.mp4 (HEVC) -> H.264
AV = '/tmp/claude-0/main-img/'
C = L + 'caftan/'

# ---------------- REEL (45+, slow, big text) ----------------
reel = [
    dict(dur=2.4, draw=p.vid(RAW, 6.2, 0.9, 720, 1280, 1.45, 1.75, 0.5, 0.3, punch=True,
         lines=[('ماشي غير لبسة…', 92), ('هذي ذكرى', 84)], y=1250)),
    dict(dur=2.5, draw=p.still(C + 'white-full-arch.jpg', 1.0, 1.18, 0.5, 0.4,
         lines=[('جدّتك…', 84), ('لبسات القبائلي في عرسها', 64)], y=1360)),
    dict(dur=2.5, draw=p.still(C + 'white-half-painting.jpg', 1.15, 1.45, 0.5, 0.45, fy1=0.55,
         lines=[('يماك…', 84), ('خبّاتو في جهازها', 66)], y=1360)),
    dict(dur=2.5, draw=p.still(C + 'black-half-door.jpg', 1.4, 1.15, 0.5, 0.5,
         lines=[('وأنتِ؟', 88), ('واش تحطي لبنتك؟', 66)], y=1360)),
    dict(dur=2.6, draw=p.vid(RAW, 8.2, 1.6, 720, 1280, 1.0, 1.1, 0.5, 0.45,
         lines=[('الموضة تتبدّل…', 76), ('والطرز القبائلي يبقى', 64)], y=1360)),
    dict(dur=3.8, draw=p.vid(DUO, 1.0, 3.8, 1080, 1920, 1.0, 1.07, 0.5, 0.45,
         lines=[('منشني بنتك ولا يماك', 72), ('وقوليلها: هذا لجهازك', 58), ('قفطان الأصالة والفخامة', 46)], y=1180)),
]

# ---------------- STORY (funny question, not a product pitch) ----------------
BG = C + 'black-full-arch.jpg'
def qs(lines, y, z0, z1):
    def draw(t):
        e = b.ease(t)
        bg = p.cover(BG, z0 + (z1 - z0) * e, 0.5, 0.4).filter(ImageFilter.GaussianBlur(18))
        bg = Image.blend(bg, Image.new('RGB', (W, H), (8, 6, 6)), 0.55)
        b.text_block(bg, lines, y, gold_first=True)
        return bg
    return draw

story = [
    dict(dur=2.4, draw=qs([('سؤال للبنات', 84), ('قولي الصح', 60)], 780, 1.2, 1.3)),
    dict(dur=3.6, draw=qs([('لبسة ينّاير…', 86), ('تحضّريها من ضرك؟', 66), ('ولا الليلة اللي قبل؟', 66)], 700, 1.3, 1.42)),
    dict(dur=3.8, draw=qs([('جاوبينا في الرسائل', 70), ('1 = من ضرك', 60), ('2 = الليلة اللي قبل', 60)], 720, 1.42, 1.5)),
]

# ---------------- CAROUSEL 1080x1350: real reviews ----------------
CW, CH = p.CW, p.CH
def review_slide(path, bgsrc, lines, top=150, maxh=780):
    bg = p.cover(bgsrc, 1.3, 0.5, 0.4, CW, CH).filter(ImageFilter.GaussianBlur(22))
    bg = Image.blend(bg, Image.new('RGB', (CW, CH), (10, 8, 8)), 0.55)
    r = Image.open(path).convert('RGB')
    s = min(880 / r.width, maxh / r.height)
    r = r.resize((int(r.width * s), int(r.height * s)), Image.LANCZOS)
    x = (CW - r.width) // 2
    d = ImageDraw.Draw(bg)
    d.rectangle((x - 8, top - 8, x + r.width + 7, top + r.height + 7), outline=GOLD, width=6)
    bg.paste(r, (x, top))
    return p.band(bg, lines, top + r.height + 60)

def car():
    PK = L + 'jean/packaging-real.png'
    s = []
    o = p.cover(PK, 1.05, 0.5, 0.45, CW, CH)
    s.append(p.band(o, [('«نخاف نطلب أونلاين»', 66), ('شوفي واش قالو البنات', 54), ('اللي طلبو قبلك', 54)], 900))
    s.append(review_slide(AV + 'avis-1.jpg', C + 'white-full-door.jpg', [('«سلعة ماشاء الله»', 62), ('رسالة حقيقية من زبونة', 44)], maxh=760))
    s.append(review_slide(AV + 'avis-3.jpg', C + 'black-full-door.jpg', [('«Un très beau model»', 58), ('رسالة حقيقية من زبونة', 44)]))
    s.append(review_slide(AV + 'avis-5.jpg', C + 'white-full-arch.jpg', [('«وصلتني الغوب»', 62), ('رسالة حقيقية من زبونة', 44)]))
    o = p.cover(PK, 1.7, 0.55, 0.78, CW, CH)
    s.append(p.band(o, [('تشوفيه بعينيك', 66), ('والخلاص كي تستلمي', 56), ('يوصلك لباب الدار', 48)], 950))
    return [p.slide_frame(x) for x in s]

if __name__ == '__main__':
    out = sys.argv[1]
    what = sys.argv[2] if len(sys.argv) > 2 else 'all'
    if what in ('all', 'reel'): b.render(reel, f'{out}/reel_silent.mp4', xfade=8)
    if what in ('all', 'story'): b.render(story, f'{out}/story_silent.mp4', xfade=8)
    if what in ('all', 'car'):
        for i, x in enumerate(car(), 1): x.save(f'{out}/car-{i}.jpg', quality=92)
