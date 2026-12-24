# Afternoon cycle 2026-12-24 (القيلولة).
# REEL «7:52… والخدمة في 8» — POV humor, 18–25 fast cuts (angles 9 humor + 7 problem/solution + 13 styling), jean dress.
# STORY: teaser for the reel («ريل جديد في الصفحة»).  FB text post: «ولا هذا ولا هذاك» (no product).
import sys, types
SM = '/home/claude/sm/'
src = open(SM + 'posts/2026-12-20-sbah/build.py').read().replace('/home/claude/lap-rla/', SM)
src = src.split('# ---------------- REEL ----------------')[0]
p = types.ModuleType('p'); exec(compile(src, 'p', 'exec'), p.__dict__)
b = p.b
from PIL import Image, ImageFilter
W, H = b.W, b.H
J = SM + 'library/jean/'
HB, HF, HJ, CB, ST = J + 'hair-closeup-bag.jpg', J + 'hair-full.jpg', J + 'hijab-full.jpg', J + 'hair-bag-belt.jpg', J + 'denim-collection-studio.jpg'

def blurq(path, lines, y, z0=1.15, z1=1.3, fy=0.4):
    def draw(t):
        e = b.ease(t)
        o = p.cover(path, z0 + (z1 - z0) * e, 0.5, fy).filter(ImageFilter.GaussianBlur(14))
        o = Image.blend(o, Image.new('RGB', (W, H), (8, 6, 6)), 0.45)
        b.text_block(o, lines, y, gold_first=True)
        return o
    return draw

def punch(path, z0, z1, fx, fy, lines, y):
    d = p.still(path, z0, z1, fx, fy, lines=lines, y=y)
    def draw(t):
        return d(t)
    return draw

reel = [
    dict(dur=1.7, draw=p.still(HB, 1.55, 1.85, 0.5, 0.22, lines=[('7:52', 150), ('والخدمة في 8!', 80)], y=1150)),
    dict(dur=1.1, draw=blurq(ST, [('الخزانة عامرة…', 84)], 820)),
    dict(dur=1.2, draw=blurq(HF, [('وما عنديش واش نلبس', 74)], 820, 1.3, 1.45)),
    dict(dur=1.1, draw=p.still(CB, 1.0, 1.18, 0.5, 0.42, lines=[('الحل؟', 96), ('لبسة وحدة', 70)], y=1350)),
    dict(dur=1.0, draw=p.still(HB, 2.0, 2.3, 0.52, 0.34, lines=[('الكول المخطّط', 70)], y=1420)),
    dict(dur=1.0, draw=p.still(HB, 2.3, 2.0, 0.5, 0.55, lines=[('الأزرار', 76)], y=1420)),
    dict(dur=1.1, draw=p.still(CB, 1.9, 2.2, 0.5, 0.40, lines=[('الحزام يرسم الطلة', 66)], y=1420)),
    dict(dur=1.2, draw=p.still(HJ, 1.15, 1.0, 0.5, 0.4, lines=[('بالحجاب…', 80)], y=1400)),
    dict(dur=1.2, draw=p.still(HF, 1.0, 1.15, 0.5, 0.45, lines=[('ولا بلا حجاب', 80)], y=1400)),
    dict(dur=1.4, draw=p.still(ST, 1.0, 1.12, 0.5, 0.5, lines=[('7:58', 130), ('واجدة!', 84)], y=1250)),
    dict(dur=3.2, draw=p.still(HB, 1.0, 1.1, 0.5, 0.42,
         lines=[('وأنتِ؟', 92), ('1 = نحضّر اللبسة من الليل', 54), ('2 = نختار الصباح ونجري', 54), ('كتبي 1 ولا 2 في الكومنتار', 46)], y=1120)),
]

story = [
    dict(dur=2.2, draw=p.still(HB, 1.6, 1.9, 0.5, 0.25, lines=[('ريل جديد في الصفحة', 70), ('7:52… والخدمة في 8!', 60)], y=1200)),
    dict(dur=2.4, draw=blurq(CB, [('شوفي كيفاش تفكّت', 74), ('في 6 دقايق', 64)], 760, 1.1, 1.25)),
    dict(dur=3.2, draw=p.still(HF, 1.0, 1.12, 0.5, 0.45, lines=[('روحي للصفحة', 70), ('وقوليلنا: 1 ولا 2؟', 60)], y=1300)),
]

if __name__ == '__main__':
    out = sys.argv[1]
    what = sys.argv[2] if len(sys.argv) > 2 else 'all'
    if what in ('all', 'reel'): b.render(reel, f'{out}/reel_silent.mp4', xfade=3)
    if what in ('all', 'story'): b.render(story, f'{out}/story_silent.mp4', xfade=5)
