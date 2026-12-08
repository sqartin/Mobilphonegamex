# Reels videosunu birleştirir: oynanış parçaları + altyazı + kapanış kartı + ses.
# python3 tools/reel/compose.py <oynanış.mp4> <assets klasörü> <ses.wav> <çıkış.mp4>
import subprocess, sys, os
SRC, A, AUD, OUT = sys.argv[1:5]
TMP = os.path.join(A, 'seg'); os.makedirs(TMP, exist_ok=True)
# (kaynak başlangıç sn, süre sn) — kayıttaki işaretlere göre
SEGS = [(0.6, 2.7), (4.5, 4.6), (11.4, 4.0), (18.4, 3.3), (30.0, 3.6), (44.1, 3.4)]
parts = []
for i, (ss, d) in enumerate(SEGS):
    o = f'{TMP}/s{i}.mp4'
    shake = "+if(lt(t\\,0.9)\\,9*sin(t*70)\\,0)" if i == 0 else ""
    fc = (f"[0:v]trim=start={ss}:duration={d},setpts=PTS-STARTPTS,scale=760:1351,format=rgba[g];"
          f"[2:v]format=gray[m];[g][m]alphamerge[gm];"
          f"[1:v][gm]overlay=x='160{shake}':y=468[a];"
          f"[a][3:v]overlay=0:0[b];"
          f"[4:v]format=rgba,fade=in:st=0:d=0.25:alpha=1[c];"
          f"[b][c]overlay=0:'40-30*max(0\\,1-t/0.25)'[v]")
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', SRC, '-loop', '1', '-t', str(d), '-i', f'{A}/bg.png',
                    '-loop', '1', '-t', str(d), '-i', f'{A}/mask.png', '-loop', '1', '-t', str(d), '-i', f'{A}/frame.png',
                    '-loop', '1', '-t', str(d), '-i', f'{A}/cap{i}.png',
                    '-filter_complex', fc, '-map', '[v]', '-r', '30', '-t', str(d), '-c:v', 'libx264', '-crf', '17', '-preset', 'fast', '-pix_fmt', 'yuv420p', o], check=True)
    parts.append(o)
e = f'{TMP}/end.mp4'
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-framerate', '30', '-i', f'{A}/end/%04d.png', '-c:v', 'libx264', '-crf', '17', '-preset', 'fast', '-pix_fmt', 'yuv420p', e], check=True)
parts.append(e)
with open(f'{TMP}/list.txt', 'w') as f:
    for p in parts: f.write(f"file '{os.path.abspath(p)}'\n")
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', f'{TMP}/list.txt', '-i', AUD,
                '-map', '0:v', '-map', '1:a', '-c:v', 'libx264', '-crf', '18', '-preset', 'medium', '-pix_fmt', 'yuv420p',
                '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', OUT], check=True)
print('cuts', [round(sum(d for _, d in SEGS[:k]), 2) for k in range(len(SEGS) + 1)])
