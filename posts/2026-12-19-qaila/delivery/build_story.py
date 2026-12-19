# Story from the real courier-office photo: «طلبياتكم في الطريق» (trust). 8s.
import importlib.util
spec = importlib.util.spec_from_file_location('b', '/home/claude/lap-rla/posts/2026-12-18-lil/build.py')
b = importlib.util.module_from_spec(spec); spec.loader.exec_module(b)
b.ROOT = '/home/claude/lap-rla/'
kb = b.kb
story = [
    dict(dur=2.6, draw=kb('posts/2026-12-19-qaila/delivery/story-base.jpg', 1.35, 1.12, 0.5, 0.18, fy1=0.25, punch=True,
         lines=[('طلبياتكم في الطريق', 76), ('من مكتب التوصيل لباب داركم', 50)], y=1250)),
    dict(dur=2.4, draw=kb('library/jean/packaging-real.png', 1.15, 1.35, 0.5, 0.35,
         lines=[('كل باكية فيها زبونة', 64), ('وثقت في La Pérla', 60)], y=1250, gold=False)),
    dict(dur=3.0, draw=kb('posts/2026-12-19-qaila/delivery/story-base.jpg', 1.0, 1.1, 0.5, 0.3,
         lines=[('شكراً على ثقتكم', 74), ('والخلاص كي تستلمي', 60), ('الرابط في البيو', 50)], y=1150)),
]
b.render(story, '/home/claude/lap-rla/posts/2026-12-19-qaila/delivery/story_silent.mp4', xfade=7)
