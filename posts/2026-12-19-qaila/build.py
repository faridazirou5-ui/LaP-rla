# Midday reel + story 2026-12-19: humour POV «نخرجو غير شوية» (18–25), fast cuts. Story: trust (real packaging).
import sys, importlib.util
spec = importlib.util.spec_from_file_location('b', '/home/claude/lap-rla/posts/2026-12-18-lil/build.py')
b = importlib.util.module_from_spec(spec); spec.loader.exec_module(b)
kb = b.kb
reel = [
    dict(dur=1.8, draw=kb('hair-full.jpg', 1.25, 1.45, 0.5, 0.30, punch=True,
         lines=[('صاحبتك:', 64), ('«نخرجو غير شوية»', 84)], y=1250)),
    dict(dur=1.0, draw=kb('hair-closeup-bag.jpg', 1.3, 1.5, 0.5, 0.75, lines=[('«شوية» = قهوة', 72)], y=1350, gold=False)),
    dict(dur=1.0, draw=kb('denim-collection-studio.jpg', 1.4, 1.6, 0.5, 0.55, lines=[('وصور', 80)], y=1350, gold=False)),
    dict(dur=1.0, draw=kb('hair-bag-belt.jpg', 1.6, 1.8, 0.5, 0.62, lines=[('ودورة في المحلات', 66)], y=1350, gold=False)),
    dict(dur=1.0, draw=kb('hijab-full.jpg', 1.3, 1.5, 0.5, 0.40, lines=[('ونتلاقاو بنات القراية', 60)], y=1350, gold=False)),
    dict(dur=1.6, draw=kb('hair-full.jpg', 1.0, 1.08, 0.5, 0.45, punch=True,
         lines=[('ويرجع نهار كامل', 76)], y=1300)),
    dict(dur=1.7, draw=kb('hair-closeup-bag.jpg', 1.0, 1.15, 0.5, 0.40,
         lines=[('الحل؟', 84), ('لبسة وحدة تمشي مع كلش', 58)], y=1300)),
    dict(dur=1.2, draw=kb('hair-closeup-bag.jpg', 2.2, 2.6, 0.47, 0.22, lines=[('الكول المخطّط', 64)], y=1400, gold=False)),
    dict(dur=1.2, draw=kb('hair-bag-belt.jpg', 2.0, 2.3, 0.5, 0.48, lines=[('الحزام يكمّل الطلة', 62)], y=1400, gold=False)),
    dict(dur=1.4, draw=kb('denim-collection-studio.jpg', 1.0, 1.1, 0.5, 0.55,
         lines=[('للقهوة، للصور، للقراية', 60), ('فستان الجين لابيرلا', 54)], y=1300)),
    dict(dur=3.0, draw=kb('hijab-full.jpg', 1.05, 1.15, 0.5, 0.42,
         lines=[('منشني صاحبتك', 80), ('اللي «شوية» تاعها', 60), ('تدوم نهار كامل', 60)], y=1200)),
]
story = [
    dict(dur=2.5, draw=kb('packaging-real.png', 1.4, 1.15, 0.5, 0.25, punch=True,
         lines=[('هكذا توصلك', 84), ('طلبيتك من La Pérla', 58)], y=1250)),
    dict(dur=2.5, draw=kb('packaging-real.png', 1.6, 1.9, 0.72, 0.78,
         lines=[('مغلّفة بالمحبة', 66), ('وبطاقة شكر معاها', 58)], y=1250, gold=False)),
    dict(dur=3.0, draw=kb('hair-bag-belt.jpg', 1.0, 1.12, 0.5, 0.42,
         lines=[('يوصلك لباب الدار', 70), ('والخلاص كي تستلمي', 62), ('الرابط في البيو', 52)], y=1200)),
]
if __name__ == '__main__':
    out = sys.argv[1]
    b.render(reel, f'{out}/reel_silent.mp4', xfade=3)
    b.render(story, f'{out}/story_silent.mp4', xfade=6)
