"""Put music + sound effects on a La Pérla video, following music/SYSTEM.md.

python3 audio/mix.py plan.json
plan.json:
{
  "video": "posts/<dir>/reel_silent.mp4",       # input video (any audio inside is kept as 'voice' and the music ducks under it)
  "out":   "posts/<dir>/reel.mp4",
  "music": "music/original/luxury-piano-ambient.m4a",
  "music_offset": 0.0,                          # where to start inside the track (s)
  "music_gain_db": -3,                          # base level of the music bed
  "fade_in": 0.15, "fade_out": 1.2,
  "dips":  [{"from": 6.0, "to": 8.0, "db": -6}], # quiet moments (details / text to read)
  "swells":[{"from": 10.5, "to": 12.8, "db": 2}],# lift at a reveal
  "sfx":   [{"t": 2.2, "name": "whoosh", "db": -10}, {"t": 10.6, "name": "soft-impact", "db": -6}]
}
Writes the mixed video (video stream copied, AAC 192k), loudness-normalised to -14 LUFS / -1 dBTP,
and appends the use to music/usage.json.
"""
import json, os, subprocess, sys, wave, datetime
import numpy as np

SR = 44100
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def P(p): return p if os.path.isabs(p) else os.path.join(ROOT, p)

def decode(path, ch=2):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', P(path), '-f', 'f32le', '-ac', str(ch), '-ar', str(SR), '-'],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype='<f4').reshape(-1, ch).T.copy()

def duration(path):
    return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', P(path)],
                                capture_output=True, text=True, check=True).stdout.strip())

def db(x): return 10 ** (x / 20)

def ramp(gain, a, b, g, n, edge=0.25):
    i, j = int(a * SR), int(b * SR); e = int(edge * SR)
    seg = np.full(max(0, j - i), g)
    if len(seg) > 2 * e:
        seg[:e] = np.linspace(1, g, e); seg[-e:] = np.linspace(g, 1, e)
    gain[i:i + len(seg)] *= seg[: max(0, min(len(seg), n - i))]

def main(plan_path):
    plan = json.load(open(plan_path))
    D = duration(plan['video']); n = int(D * SR)
    m = decode(plan['music']); off = int(plan.get('music_offset', 0) * SR)
    m = m[:, off:]
    while m.shape[1] < n: m = np.concatenate([m, m], axis=1)
    m = m[:, :n] * db(plan.get('music_gain_db', -3))
    g = np.ones(n)
    fi, fo = int(plan.get('fade_in', 0.15) * SR), int(plan.get('fade_out', 1.2) * SR)
    g[:fi] *= np.linspace(0, 1, fi); g[-fo:] *= np.linspace(1, 0, fo)
    for d in plan.get('dips', []): ramp(g, d['from'], d['to'], db(d['db']), n)
    for s in plan.get('swells', []): ramp(g, s['from'], s['to'], db(s['db']), n)

    # keep any sound already in the video (speech, ambient) and duck the music under it
    try:
        v = decode(plan['video'])[:, :n]
        v = np.pad(v, ((0, 0), (0, n - v.shape[1])))
    except subprocess.CalledProcessError:
        v = np.zeros((2, n))
    if np.abs(v).max() > 0.01:
        lvl = np.convolve(np.abs(v).mean(0), np.ones(int(0.2 * SR)) / int(0.2 * SR), 'same')
        g *= np.where(lvl > 0.02, db(-10), 1.0)
    mix = m * g + v

    for e in plan.get('sfx', []):
        w = wave.open(P(f"sfx/{e['name']}.wav")); s = np.frombuffer(w.readframes(w.getnframes()), '<i2') / 32768.0
        i = int(e['t'] * SR); s = s[: max(0, n - i)] * db(e.get('db', -8))
        mix[:, i:i + len(s)] += s
    mix /= max(1.0, np.abs(mix).max() / 0.95)

    tmp = P(plan['out']) + '.mix.wav'
    with wave.open(tmp, 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((np.clip(mix.T, -1, 1) * 32767).astype('<i2').tobytes())
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', P(plan['video']), '-i', tmp,
                    '-map', '0:v:0', '-map', '1:a:0', '-c:v', 'copy',
                    '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-ar', '44100', '-c:a', 'aac', '-b:a', '192k',
                    '-shortest', '-movflags', '+faststart', P(plan['out'])], check=True)
    os.remove(tmp)

    up = P('music/usage.json'); log = json.load(open(up)) if os.path.exists(up) else []
    log.append({"date": datetime.date.today().isoformat(), "video": plan['out'], "music": plan['music'],
                "offset": plan.get('music_offset', 0), "sfx": sorted({e['name'] for e in plan.get('sfx', [])})})
    json.dump(log, open(up, 'w'), ensure_ascii=False, indent=1)
    print('mixed ->', plan['out'])

if __name__ == '__main__':
    main(sys.argv[1])
