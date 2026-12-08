# Senaryo kaydından Reels videosu: python3 compose2.py <kayıt klasörü> <ortak varlıklar> <çıkış.mp4> [seed] [bpm]
import json, os, subprocess, sys
REC, A, OUT = sys.argv[1:4]; SEED = int(sys.argv[4]) if len(sys.argv) > 4 else 7; BPM = float(sys.argv[5]) if len(sys.argv) > 5 else 80
HERE = os.path.dirname(os.path.abspath(__file__))
sp = json.load(open(f'{REC}/spec.json')); fr = sp['frames']; segs = sp['segs']
run = lambda *a: subprocess.run(list(a), check=True)
with open(f'{REC}/list.txt', 'w') as f:
    for i, x in enumerate(fr):
        d = (fr[i + 1]['t'] - x['t']) if i + 1 < len(fr) else 0.1
        f.write(f"file 'frames/{x['name']}'\nduration {d:.4f}\n")
    f.write(f"file 'frames/{fr[-1]['name']}'\n")
full = f'{REC}/full.mp4'
run('ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', f'{REC}/list.txt', '-vf', 'fps=30,scale=1080:1920,format=yuv420p', '-c:v', 'libx264', '-crf', '15', '-preset', 'fast', full)
caps = []
for s in segs:
    if s['cap'] not in caps: caps.append(s['cap'])
run('node', f'{HERE}/caps.mjs', f'{REC}/caps', json.dumps(caps))
os.makedirs(f'{REC}/seg', exist_ok=True)
parts, prev, out_t, cuts, evs = [], None, 0.0, [], []
for i, s in enumerate(segs):
    ss, d = s['s'] + 0.03, max(0.3, s['e'] - s['s'] - 0.03)
    ci = caps.index(s['cap']); newcap = s['cap'] != prev; prev = s['cap']
    shake = "+if(lt(t\\,0.9)\\,9*sin(t*70)\\,0)" if any(e['type'] == 'vibrate' and s['s'] - 0.1 <= e['t'] <= s['s'] + 0.3 for e in sp['events']) else ""
    capf = "[4:v]format=rgba,fade=in:st=0:d=0.25:alpha=1[c];[b][c]overlay=0:'40-30*max(0\\,1-t/0.25)'[v]" if newcap else "[4:v]format=rgba[c];[b][c]overlay=0:40[v]"
    fc = (f"[0:v]trim=start={ss:.3f}:duration={d:.3f},setpts=PTS-STARTPTS,scale=760:1351,format=rgba[g];[2:v]format=gray[m];[g][m]alphamerge[gm];"
          f"[1:v][gm]overlay=x='160{shake}':y=468[a];[a][3:v]overlay=0:0[b];" + capf)
    o = f'{REC}/seg/s{i:02d}.mp4'
    run('ffmpeg', '-y', '-loglevel', 'error', '-i', full, '-loop', '1', '-t', f'{d:.3f}', '-i', f'{A}/bg.png', '-loop', '1', '-t', f'{d:.3f}', '-i', f'{A}/mask.png',
        '-loop', '1', '-t', f'{d:.3f}', '-i', f'{A}/frame.png', '-loop', '1', '-t', f'{d:.3f}', '-i', f'{REC}/caps/cap{ci}.png',
        '-filter_complex', fc, '-map', '[v]', '-r', '30', '-t', f'{d:.3f}', '-c:v', 'libx264', '-crf', '16', '-preset', 'fast', '-pix_fmt', 'yuv420p', o)
    real = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', o], capture_output=True, text=True).stdout)
    if i and newcap: cuts.append(out_t)
    if s.get('hit'): evs.append({'t': out_t, 'type': 'hit'})
    for e in sp['events']:
        if ss <= e['t'] < ss + d: evs.append({'t': out_t + e['t'] - ss, 'type': e['type']})
    parts.append(o); out_t += real
end_t = out_t
e = f'{A}/end.mp4'
if not os.path.exists(e):
    run('ffmpeg', '-y', '-loglevel', 'error', '-framerate', '30', '-i', f'{A}/end/%04d.png', '-c:v', 'libx264', '-crf', '16', '-preset', 'fast', '-pix_fmt', 'yuv420p', e)
parts.append(e)
total = end_t + 3.5
plan = {'dur': total + 0.1, 'cuts': cuts, 'end': end_t, 'events': evs, 'seed': SEED, 'bpm': BPM}
json.dump(plan, open(f'{REC}/sound.json', 'w'))
run('python3', f'{HERE}/sound2.py', f'{REC}/sound.json', f'{REC}/raw.wav')
run('ffmpeg', '-y', '-loglevel', 'error', '-i', f'{REC}/raw.wav', '-af', 'loudnorm=I=-14:TP=-1.2:LRA=9', '-ar', '44100', f'{REC}/aud.wav')
with open(f'{REC}/seg/list.txt', 'w') as f:
    for x in parts: f.write(f"file '{os.path.abspath(x)}'\n")
run('ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', f'{REC}/seg/list.txt', '-i', f'{REC}/aud.wav', '-map', '0:v', '-map', '1:a',
    '-c:v', 'libx264', '-crf', '18', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', OUT)
print(OUT, round(total, 1), 'sn')
