"""Busca destellos en un MP4: cuadros que no se parecen a ninguno de sus dos vecinos, mientras los vecinos sí se parecen entre sí
(un cuadro corrupto del render, o un plano de un solo cuadro). Y lista los planos más cortos que `--minimo` segundos.

  python3 scripts/cuadros_raros.py out/sh03-partido/sh03_parte2.mp4 [--minimo 1.0]

Ronda 8 de sh03 (2026-12-17): encontró los cuadros 335–337 corruptos del render de la ronda 7 (no salían en los cuadros sueltos).
"""
import subprocess, sys
import numpy as np

f = sys.argv[1]
minimo = float(sys.argv[sys.argv.index('--minimo') + 1]) if '--minimo' in sys.argv else 1.0
W, H = 90, 160
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-vf', f'scale={W}:{H},format=gray', '-f', 'rawvideo', '-'], capture_output=True).stdout
v = np.frombuffer(raw, np.uint8).reshape(-1, H, W).astype(float)
d = lambda a, b: np.abs(v[a] - v[b]).mean()
fps = 30
print('cuadros sueltos (cuadro, s, dif. con el anterior, con el siguiente, entre vecinos):')
for i in range(1, len(v) - 1):
    a, b, c = d(i - 1, i), d(i, i + 1), d(i - 1, i + 1)
    if a > 4 and b > 4 and c < a * 0.5:
        print(' ', i, round(i / fps, 2), round(a, 1), round(b, 1), round(c, 1))
out = subprocess.run(['ffmpeg', '-nostats', '-i', f, '-vf', "select='gt(scene,0.12)',showinfo", '-f', 'null', '-'], capture_output=True, text=True).stderr
cortes = [0.0] + [float(x.split(':')[1]) for x in out.split() if x.startswith('pts_time:')] + [len(v) / fps]
print(f'{len(cortes) - 2} cambios de plano; los de menos de {minimo} s (revisar a ojo: un rótulo que entra también cuenta):')
for a, b in zip(cortes, cortes[1:]):
    if b - a < minimo:
        print(f'  {a:6.2f}–{b:6.2f}  {b - a:4.2f} s')
