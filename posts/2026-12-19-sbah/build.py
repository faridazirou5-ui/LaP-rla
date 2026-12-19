# Morning reel + story 2026-12-19: emotional "كلام يما" (45+), cinematic. Reuses helpers from 2026-12-18-lil/build.py.
import sys, subprocess, importlib.util
from PIL import Image
spec = importlib.util.spec_from_file_location('b', '/home/claude/lap-rla/posts/2026-12-18-lil/build.py')
b = importlib.util.module_from_spec(spec); spec.loader.exec_module(b)
b.ROOT = '/home/claude/lap-rla/library/caftan/'
W, H, FPS = b.W, b.H, b.FPS
VID = '/home/claude/lap-rla/library/videos/'

def clip_frames(name, start, dur):
    cmd = ['ffmpeg', '-v', 'error', '-ss', str(start), '-t', str(dur), '-i', VID + name,
           '-vf', f'fps={FPS},scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H}',
           '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-']
    raw = subprocess.run(cmd, capture_output=True, check=True).stdout
    n = len(raw) // (W * H * 3)
    return [Image.frombytes('RGB', (W, H), raw[i*W*H*3:(i+1)*W*H*3]) for i in range(n)]

def vid(name, start, dur, lines=None, y=1300, z0=1.0, z1=1.08, punch=False, gold=True):
    fr = clip_frames(name, start, dur + 0.2)
    def draw(t):
        im = fr[min(int(t * (len(fr) - 1)), len(fr) - 1)]
        z = z0 + (z1 - z0) * b.ease(t)
        if punch: z *= 1 + 0.18 * max(0, 1 - t * 4)
        im = b.cover(im, z, 0.5, 0.5)
        if lines: b.text_block(im, lines, y, gold_first=gold)
        return im
    return draw

kb = b.kb
reel = [
    dict(dur=2.3, draw=vid('caftan-raw-white-black-10s.mp4', 5.8, 2.3, punch=True, z0=1.05, z1=1.15,
         lines=[('يما ما قراتش الموضة…', 84), ('بصح علّمتني كلش', 72)], y=1250)),
    dict(dur=2.1, draw=kb('white-half-door.jpg', 1.5, 1.9, 0.5, 0.42,
         lines=[('يما كانت تقول:', 50), ('«الطرز يتشاف من قريب»', 64)], y=1330, gold=True)),
    dict(dur=2.1, draw=vid('caftan-raw-white-black-10s.mp4', 0.4, 2.1, z0=1.0, z1=1.12,
         lines=[('«الحزام هو اللي', 64), ('يكمّل الطلة»', 64)], y=1330, gold=False)),
    dict(dur=2.2, draw=kb('white-full-arch.jpg', 1.15, 1.0, 0.5, 0.35, fy1=0.5,
         lines=[('«اللبسة الملاحة ما تتخباش', 56), ('البسيها… اليوم هو المناسبة»', 56)], y=1320, gold=False)),
    dict(dur=2.1, draw=kb('black-full-door.jpg', 1.0, 1.18, 0.5, 0.4,
         lines=[('«البسي مليح…', 64), ('الناس تشوف بنت شكون»', 60)], y=1330, gold=False)),
    dict(dur=2.3, draw=vid('caftan-duo-white-black-6s.mp4', 0.3, 2.3, z0=1.0, z1=1.06,
         lines=[('وضرك…', 70), ('أنا اللي نقولها لبنتي', 62)], y=1250)),
    dict(dur=3.4, draw=kb('white-half-painting.jpg', 1.0, 1.12, 0.5, 0.45,
         lines=[('واش هي الكلمة', 76), ('اللي ديما تقولهالك يماك؟', 64), ('كتبيها في الكومنتار', 54), ('وابعثيه ليها', 54)], y=1180)),
]
story = [
    dict(dur=2.4, draw=kb('black-half-painting.jpg', 1.3, 1.05, 0.5, 0.4, punch=True,
         lines=[('ريل جديد في الصفحة', 76), ('على يما… وعلى كلامها', 58)], y=1300)),
    dict(dur=2.6, draw=vid('caftan-raw-white-black-10s.mp4', 6.3, 2.6, z0=1.0, z1=1.1,
         lines=[('كلمة وحدة منها', 66), ('تبقى معاك طول العمر', 62)], y=1300, gold=False)),
    dict(dur=3.0, draw=kb('white-half-door.jpg', 1.0, 1.15, 0.5, 0.4,
         lines=[('شوفيه… وابعثيه ليماك', 66), ('La Pérla', 60)], y=1300)),
]
if __name__ == '__main__':
    out = sys.argv[1]
    b.render(reel, f'{out}/reel.mp4', xfade=8)
    b.render(story, f'{out}/story.mp4', xfade=8)
