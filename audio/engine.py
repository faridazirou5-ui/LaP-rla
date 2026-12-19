"""La Pérla audio engine: original music + sound effects, generated from scratch (no samples, no third-party audio).
Everything produced here is an original work owned by La Pérla, so it carries no Content ID or licence risk.

Usage:  python3 audio/engine.py            -> (re)builds music/original/*.m4a and sfx/*.wav
"""
import json, os, subprocess, sys
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve

SR = 44100
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
rng = np.random.default_rng(7)

def t_(d): return np.arange(int(d * SR)) / SR
def midi(n): return 440.0 * 2 ** ((n - 69) / 12)
def lp(x, f, o=4): return sosfilt(butter(o, f, 'low', fs=SR, output='sos'), x)
def hp(x, f, o=4): return sosfilt(butter(o, f, 'high', fs=SR, output='sos'), x)
def bp(x, a, b, o=4): return sosfilt(butter(o, [a, b], 'band', fs=SR, output='sos'), x)

def env(n, a=0.005, r=0.05):
    e = np.ones(n); A = max(1, int(a * SR)); R = max(1, int(r * SR))
    e[:A] = np.linspace(0, 1, A); e[-R:] *= np.linspace(1, 0, R); return e

def reverb_ir(sec=2.2, decay=3.0):
    n = int(sec * SR); t = np.arange(n) / SR
    L = rng.standard_normal(n) * np.exp(-decay * t); R = rng.standard_normal(n) * np.exp(-decay * t)
    L, R = lp(L, 6000), lp(R, 6000)
    return L / np.abs(L).max(), R / np.abs(R).max()

IR = reverb_ir()

def reverb(st, wet=0.25):
    L = fftconvolve(st[0], IR[0])[:st.shape[1]]; R = fftconvolve(st[1], IR[1])[:st.shape[1]]
    w = np.vstack([L, R]); w /= (np.abs(w).max() + 1e-9); w *= np.abs(st).max()
    return st * (1 - wet) + w * wet

def place(buf, sig, t, pan=0.0, gain=1.0):
    i = int(t * SR)
    if i >= buf.shape[1]: return
    s = sig[: buf.shape[1] - i] * gain
    buf[0, i:i + len(s)] += s * np.sqrt(0.5 * (1 - pan)); buf[1, i:i + len(s)] += s * np.sqrt(0.5 * (1 + pan))

# ---------------- instruments ----------------
def piano(note, dur=2.5, vel=0.6):
    f = midi(note); t = t_(dur); s = np.zeros_like(t)
    for k in range(1, 9):
        fk = f * k * (1 + 0.0004 * k * k)
        if fk > SR / 2.2: break
        s += (1 / k ** 1.4) * np.sin(2 * np.pi * fk * t) * np.exp(-t * (0.9 + 0.55 * k))
    s += 0.02 * lp(rng.standard_normal(len(t)), 3000) * np.exp(-t * 60)
    return s * env(len(t), 0.004, 0.25) * vel

def pad(notes, dur, vel=0.18, cutoff=1400):
    t = t_(dur); s = np.zeros_like(t)
    for n in notes:
        for det in (-0.12, 0.0, 0.11):
            f = midi(n) * 2 ** (det / 12)
            for k in range(1, 10):
                if f * k > 6000: break
                s += np.sin(2 * np.pi * f * k * t + rng.random() * 6.28) / k
    s = lp(s, cutoff)
    return s / (np.abs(s).max() + 1e-9) * vel * env(len(t), min(1.2, dur / 3), min(1.2, dur / 3))

def pluck(note, dur=1.2, vel=0.5, bright=0.5):
    """Karplus-Strong plucked string (oud / qanun-like)."""
    f = midi(note); N = int(SR / f); n = int(dur * SR)
    buf = lp(rng.standard_normal(N), 2000 + 6000 * bright, 2) if N > 30 else rng.standard_normal(N)
    out = np.zeros(n); b = buf.copy()
    for i in range(n):
        out[i] = b[i % N]
        b[i % N] = 0.996 * 0.5 * (b[i % N] + b[(i + 1) % N])
    return out / (np.abs(out).max() + 1e-9) * vel * env(n, 0.002, 0.1)

def kick(vel=0.9):
    t = t_(0.45); f = 45 + 80 * np.exp(-t * 30)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 7) * vel

def snare(vel=0.5):
    t = t_(0.25); n = bp(rng.standard_normal(len(t)), 1500, 8000) * np.exp(-t * 22)
    return (0.7 * n / np.abs(n).max() + 0.4 * np.sin(2 * np.pi * 185 * t) * np.exp(-t * 30)) * vel

def hat(vel=0.18):
    t = t_(0.06); n = hp(rng.standard_normal(len(t)), 7000) * np.exp(-t * 80); return n / np.abs(n).max() * vel

def dum(vel=0.8):
    t = t_(0.5); f = 85 + 40 * np.exp(-t * 25)
    return (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 6) + 0.1 * lp(rng.standard_normal(len(t)), 400) * np.exp(-t * 30)) * vel

def tek(vel=0.45):
    t = t_(0.12); n = bp(rng.standard_normal(len(t)), 2500, 7000) * np.exp(-t * 45)
    return (n / np.abs(n).max() + 0.3 * np.sin(2 * np.pi * 520 * t) * np.exp(-t * 60)) * vel

def bass(note, dur, vel=0.35):
    t = t_(dur); f = midi(note); s = sum(np.sin(2 * np.pi * f * k * t) / k for k in range(1, 6))
    return lp(s, 700) * vel * env(len(t), 0.01, 0.05)

def finish(st, name, title, mood, bpm, desc):
    st = st / (np.abs(st).max() + 1e-9) * 0.89
    fade = int(1.5 * SR); st[:, -fade:] *= np.linspace(1, 0, fade)
    d = os.path.join(ROOT, 'music', 'original'); os.makedirs(d, exist_ok=True)
    wav = os.path.join(d, name + '.wav'); m4a = os.path.join(d, name + '.m4a')
    import wave
    with wave.open(wav, 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((np.clip(st.T, -1, 1) * 32767).astype('<i2').tobytes())
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', wav, '-c:a', 'aac', '-b:a', '192k', m4a], check=True)
    os.remove(wav)
    return {"file": f"music/original/{name}.m4a", "title": title, "mood": mood, "bpm": bpm,
            "duration": round(st.shape[1] / SR, 1), "source": "Original La Pérla (generated by audio/engine.py)",
            "url": None, "license": "Original work owned by La Pérla – commercial & ads use OK",
            "content_id_risk": "none", "description": desc}

# ---------------- tracks ----------------
def track_luxury_piano(D=34):
    bpm = 80; beat = 60 / bpm; st = np.zeros((2, int(D * SR)))
    prog = [(57, [57, 60, 64]), (53, [53, 57, 60]), (48, [52, 55, 60]), (55, [55, 59, 62])]  # Am F C G
    bar = 4 * beat; t = 0.0; i = 0
    while t < D - 1:
        root, ch = prog[i % 4]
        place(st, pad([n + 12 for n in ch], bar * 1.05, 0.12), t)
        place(st, piano(root - 12, bar, 0.35), t, -0.2)
        arp = [ch[0] + 12, ch[1] + 12, ch[2] + 12, ch[1] + 12, ch[2] + 12, ch[0] + 24, ch[2] + 12, ch[1] + 12]
        for j, n in enumerate(arp):
            place(st, piano(n, 1.6, 0.22 + 0.06 * (j % 2 == 0)), t + j * beat / 2, 0.25)
        if i % 2 == 1: place(st, piano(ch[2] + 24, 2.5, 0.28), t + 2 * beat, 0.1)
        t += bar; i += 1
    return finish(reverb(st, 0.32), 'luxury-piano-ambient', 'Soft Luxury Piano', 'luxury,elegant,trust', bpm,
                  'بيانو هادي + pad، فخامة وأناقة وثقة. إيقاع متوسط (80 BPM).')

def track_emotional(D=34):
    bpm = 66; beat = 60 / bpm; st = np.zeros((2, int(D * SR)))
    prog = [(50, [50, 53, 57]), (46, [46, 50, 53]), (48, [48, 52, 55]), (45, [45, 49, 52])]  # Dm Bb C A
    bar = 4 * beat; t = 0.0; i = 0
    mel = [69, 67, 65, 64, 65, 62, 64, 61]
    while t < D - 1:
        root, ch = prog[i % 4]
        place(st, pad([n + 12 for n in ch] + [ch[0] + 24], bar * 1.1, 0.16, 1800), t)
        place(st, piano(root - 12, bar, 0.3), t, -0.3)
        for j in range(4): place(st, piano(ch[j % 3] + 12, 2.0, 0.18), t + j * beat, 0.2)
        place(st, piano(mel[(2 * i) % 8] + 12, 2.2, 0.3), t, 0.05); place(st, piano(mel[(2 * i + 1) % 8] + 12, 2.2, 0.27), t + 2 * beat, 0.05)
        t += bar; i += 1
    return finish(reverb(st, 0.4), 'emotional-piano-strings', 'Emotional Piano & Strings', 'emotional,heritage,family', bpm,
                  'بيانو حزين ودافي + وتريات ناعمة. للعايلة، التراث، الذكريات، جهاز العروس (66 BPM).')

def track_oriental(D=34):
    bpm = 96; beat = 60 / bpm; st = np.zeros((2, int(D * SR)))
    pattern = [('D', 0), ('T', 1), ('T', 2.5), ('D', 3), ('T', 4), ('t', 5), ('T', 6), ('t', 7)]  # maqsoum on 8ths
    hijaz = [62, 63, 66, 67, 69, 70, 72, 74]
    phrase = [0, 1, 2, 1, 0, None, 3, 4, 3, 2, 1, None, 2, 3, 4, 5, 4, 3, 2, 1]
    t = 0.0; bar = 4 * beat; step = 0
    while t < D - 1:
        for kind, pos in pattern:
            tt = t + pos * beat / 2
            place(st, dum(0.8) if kind == 'D' else tek(0.45 if kind == 'T' else 0.25), tt, -0.1 if kind == 'D' else 0.2)
        place(st, pad([50, 57, 62], bar, 0.08, 900), t)
        if t > beat * 4:
            for j in range(4):
                idx = phrase[step % len(phrase)]; step += 1
                if idx is not None: place(st, pluck(hijaz[idx], 0.9, 0.42, 0.55), t + j * beat, 0.3)
        t += bar
    return finish(reverb(st, 0.2), 'oriental-darbuka-hijaz', 'Oriental Darbuka (Hijaz)', 'heritage,celebration,caftan,energetic', bpm,
                  'دربوكة مقسوم + وتر مقام حجاز. للقفطان، ينّاير، الأعراس، الفرحة (96 BPM).')

def track_fashion_beat(D=34):
    bpm = 108; beat = 60 / bpm; st = np.zeros((2, int(D * SR)))
    prog = [50, 46, 41, 48]  # Dm Bb F C roots
    chords = {50: [62, 65, 69], 46: [58, 62, 65], 41: [57, 60, 65], 48: [60, 64, 67]}
    t = 0.0; bar = 4 * beat; i = 0
    while t < D - 1:
        r = prog[i % 4]
        for b in range(4):
            place(st, kick(0.9), t + b * beat)
            if b in (1, 3): place(st, snare(0.45), t + b * beat, 0.05)
            for h in range(2): place(st, hat(0.16 if h else 0.1), t + b * beat + h * beat / 2, 0.35)
            for h in range(2): place(st, bass(r - 12, beat / 2 * 0.9, 0.32), t + b * beat + h * beat / 2)
        for k, n in enumerate(chords[r]):
            place(st, pluck(n, 0.5, 0.18, 0.8), t + 0.5 * beat * (2 * k + 1), -0.3 + 0.3 * k)
        t += bar; i += 1
    return finish(reverb(st, 0.12), 'fashion-beat-modern', 'Modern Fashion Beat', 'fashion,promo,energetic,attention', bpm,
                  'إيقاع موضة عصري (كيك، سنير، باس، أوتار). للعروض، جذب الانتباه، 18–25 (108 BPM).')

def track_cinematic(D=30):
    st = np.zeros((2, int(D * SR)))
    place(st, pad([38, 45, 50], D, 0.22, 600), 0)
    for k, (notes, start) in enumerate([([57, 62, 65], 2), ([58, 62, 65], 8), ([60, 64, 67], 14), ([62, 65, 69, 74], 20)]):
        place(st, pad([n + 12 for n in notes], 7, 0.1 + 0.04 * k, 1500 + 800 * k), start)
    for tt in (8, 14, 20, 23, 24.5):
        place(st, kick(0.7), tt); place(st, dum(0.6), tt + 0.02)
    r = SFX['cinematic-rise'](); place(st, r, 23.2 - len(r) / SR + 1.6, 0, 0.8)
    place(st, SFX['soft-impact'](1.0), 24.8)
    return finish(reverb(st, 0.35), 'cinematic-launch', 'Cinematic Launch Build-up', 'cinematic,launch,new-product,luxury', 70,
                  'سينمائي يطلع شوية بشوية وينفجر في 24.8ث. لإطلاق منتج جديد وكشف القطعة.')

# ---------------- sound effects ----------------
def sfx_whoosh(d=0.55):
    t = t_(d); n = rng.standard_normal(len(t)); out = np.zeros_like(t)
    seg = 256
    for i in range(0, len(t), seg):
        f = 400 + 5000 * np.sin(np.pi * i / len(t)) ** 2
        out[i:i + seg] = bp(n[max(0, i - 2048):i + seg], max(100, f * 0.6), min(16000, f * 1.6), 2)[-len(out[i:i + seg]):]
    return out / np.abs(out).max() * np.sin(np.pi * t / d) ** 2 * 0.6

def sfx_soft_impact(v=0.8):
    t = t_(1.2); f = 50 + 60 * np.exp(-t * 18)
    s = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 3.5) + 0.25 * lp(rng.standard_normal(len(t)), 900) * np.exp(-t * 14)
    return s / np.abs(s).max() * v

def sfx_sparkle():
    out = np.zeros(int(1.4 * SR))
    for k, n in enumerate([88, 91, 95, 100, 103]):
        t = t_(1.0); f = midi(n)
        s = (np.sin(2 * np.pi * f * t) + 0.4 * np.sin(2 * np.pi * f * 2.76 * t)) * np.exp(-t * 6)
        i = int(k * 0.06 * SR); out[i:i + len(s)] += s[: len(out) - i] * (0.5 - 0.06 * k)
    return out / np.abs(out).max() * 0.45

def sfx_pop():
    t = t_(0.09); f = 900 - 500 * t / 0.09
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 45) * 0.5

def sfx_rise(d=2.0):
    t = t_(d); n = rng.standard_normal(len(t)); out = np.zeros_like(t)
    seg = 512
    for i in range(0, len(t), seg):
        f = 300 + 6000 * (i / len(t)) ** 2
        out[i:i + seg] = bp(n[max(0, i - 2048):i + seg], f * 0.7, min(18000, f * 1.4), 2)[-len(out[i:i + seg]):]
    tone = np.sin(2 * np.pi * np.cumsum(200 + 600 * (t / d) ** 2) / SR) * 0.3
    s = out / np.abs(out).max() + tone
    return s * (t / d) ** 2 * 0.6

def sfx_fabric():
    t = t_(0.7); n = bp(rng.standard_normal(len(t)), 2000, 9000)
    am = 0.5 + 0.5 * np.abs(np.sin(2 * np.pi * 9 * t)) * rng.uniform(0.6, 1, len(t))
    return n / np.abs(n).max() * am * np.sin(np.pi * t / 0.7) * 0.3

SFX = {'whoosh': sfx_whoosh, 'soft-impact': sfx_soft_impact, 'sparkle': sfx_sparkle, 'pop': sfx_pop,
       'cinematic-rise': sfx_rise, 'fabric': sfx_fabric}

def build_sfx():
    import wave
    d = os.path.join(ROOT, 'sfx'); os.makedirs(d, exist_ok=True)
    for name, fn in SFX.items():
        s = fn(); s = s / (np.abs(s).max() + 1e-9) * 0.9
        with wave.open(os.path.join(d, name + '.wav'), 'wb') as w:
            w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((s * 32767).astype('<i2').tobytes())

if __name__ == '__main__':
    build_sfx()
    cat = [track_luxury_piano(), track_emotional(), track_oriental(), track_fashion_beat(), track_cinematic()]
    p = os.path.join(ROOT, 'music', 'catalog.json')
    old = json.load(open(p)) if os.path.exists(p) else {"tracks": []}
    keep = [x for x in old.get('tracks', []) if not x['file'].startswith('music/original/')]
    json.dump({"tracks": keep + cat}, open(p, 'w'), ensure_ascii=False, indent=2)
    print(json.dumps([c['file'] for c in cat], ensure_ascii=False))
