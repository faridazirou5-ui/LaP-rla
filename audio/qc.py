"""Quality control before publishing (music/SYSTEM.md, section 9). Exit code 1 = do not publish.

python3 audio/qc.py posts/<dir>/reel.mp4 [music/original/xxx.m4a]
Checks: video 9:16 H.264 30fps, AAC audio present, duration match, loudness -16..-12 LUFS,
true peak <= -1 dBTP, no sudden silence in the middle, music listed in music/catalog.json with a licence.
"""
import json, os, re, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def P(p): return p if os.path.isabs(p) else os.path.join(ROOT, p)

def probe(f):
    j = json.loads(subprocess.run(['ffprobe', '-v', 'error', '-show_streams', '-show_format', '-of', 'json', P(f)],
                                  capture_output=True, text=True, check=True).stdout)
    return j

def main(video, music=None):
    res = {"file": video, "checks": {}}; ok = True
    j = probe(video); vs = [s for s in j['streams'] if s['codec_type'] == 'video']; as_ = [s for s in j['streams'] if s['codec_type'] == 'audio']
    c = res['checks']
    c['video_h264_1080x1920_30fps'] = bool(vs) and vs[0]['codec_name'] == 'h264' and (vs[0]['width'], vs[0]['height']) == (1080, 1920) and vs[0]['r_frame_rate'] in ('30/1', '30000/1001')
    c['audio_aac'] = bool(as_) and as_[0]['codec_name'] == 'aac'
    dur = float(j['format']['duration']); c['duration_s'] = round(dur, 2)
    if as_ and vs:
        c['av_duration_match'] = abs(float(as_[0].get('duration', dur)) - float(vs[0].get('duration', dur))) < 0.2
    e = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', P(video), '-af', 'ebur128=peak=true', '-f', 'null', '-'],
                       capture_output=True, text=True).stderr
    summ = e[e.rfind('Summary:'):]
    I = float(re.search(r'I:\s+(-?[\d.]+) LUFS', summ).group(1)); TP = float(re.search(r'Peak:\s+(-?[\d.]+) dBFS', summ).group(1))
    c['loudness_lufs'] = I; c['true_peak_dbtp'] = TP
    c['loudness_ok'] = -16.5 <= I <= -11.5; c['peak_ok'] = TP <= -0.5
    s = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', P(video), '-af', 'silencedetect=n=-45dB:d=0.7', '-f', 'null', '-'],
                       capture_output=True, text=True).stderr
    gaps = [float(x) for x in re.findall(r'silence_start: (-?[\d.]+)', s)]
    mid = [g for g in gaps if 0.5 < g < dur - 1.5]
    c['no_sudden_silence'] = not mid; c['silence_starts'] = gaps
    if music:
        cat = json.load(open(P('music/catalog.json')))['tracks']
        hit = [t for t in cat if t['file'] == music]
        c['music_in_catalog_with_licence'] = bool(hit) and bool(hit[0].get('license')) and hit[0].get('content_id_risk') in ('none', 'low')
        c['music_not_marked_avoid'] = bool(hit) and not str(hit[0].get('use', '')).startswith('avoid')
    for k, v in c.items():
        if isinstance(v, bool) and not v: ok = False
    res['pass'] = ok
    print(json.dumps(res, ensure_ascii=False, indent=1))
    sys.exit(0 if ok else 1)

if __name__ == '__main__':
    main(*sys.argv[1:])
