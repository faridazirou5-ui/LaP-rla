# Corrected night reel (owner feedback 19/12): the caftan is for occasions only (weddings, parties, feasts),
# never everyday wear. New idea: «كل مناسبة ولبستها» — each piece matched to its real occasion.
import sys, importlib.util
spec = importlib.util.spec_from_file_location('v1', '/home/claude/lap-rla/posts/2026-12-19-lil/build.py')
v1 = importlib.util.module_from_spec(spec); spec.loader.exec_module(v1)
b, W, H, piece, grid = v1.b, v1.W, v1.H, v1.piece, v1.grid
from PIL import Image

def hook(t):
    fr = grid(t)
    z = 1 + 0.16 * max(0, 1 - t * 3)
    if z > 1.001:
        cw, ch = W / z, H / z
        fr = fr.resize((W, H), Image.LANCZOS, box=((W - cw) / 2, (H - ch) / 2, (W + cw) / 2, (H + ch) / 2))
    b.text_block(fr, [('كل مناسبة ولبستها', 84), ('عرس، ينّاير ولا قهوة… أنهي رقم؟', 52)], 1030, gold_first=True)
    return fr

reel = [
    dict(dur=2.3, draw=hook),
    dict(dur=1.4, draw=piece(1, 1.05, 1.25, 0.40, 'رقم 1: القفطان الأبيض', 'للعرس والخطبة')),
    dict(dur=1.1, draw=piece(1, 1.3, 1.6, 0.45, 'رقم 1: القفطان الأبيض', 'طرز قبائلي من قريب', close=True)),
    dict(dur=1.4, draw=piece(2, 1.05, 1.25, 0.40, 'رقم 2: القفطان الأسود', 'لينّاير والأعياد')),
    dict(dur=1.1, draw=piece(2, 1.3, 1.6, 0.45, 'رقم 2: القفطان الأسود', 'الحزام يكمّل الطلة', close=True)),
    dict(dur=1.4, draw=piece(3, 1.05, 1.25, 0.42, 'رقم 3: فستان الجين', 'للخدمة، القراية والقهوة')),
    dict(dur=1.1, draw=piece(3, 1.8, 2.2, 0.25, 'رقم 3: فستان الجين', 'الكول المخطّط والأزرار', close=True, fx=0.47)),
    dict(dur=1.8, draw=piece(4, 1, 1, 0.5, 'رقم 4: طقم الجين أوفر سايز', 'للخرجات والراحة')),
    dict(dur=3.4, draw=lambda t: grid(t, [('المناسبة الجاية عندك…', 64), ('أنهي رقم تختاري؟', 70), ('كتبيه في الكومنتار', 50)], 1010)),
]

if __name__ == '__main__':
    b.render(reel, f'{sys.argv[1]}/reel_v2_silent.mp4', xfade=4)
