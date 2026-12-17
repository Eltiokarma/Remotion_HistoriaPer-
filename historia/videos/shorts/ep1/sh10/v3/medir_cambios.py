"""sh10 · mide en el render cuánto tiempo pasa sin un cambio visible (regla 18: un cambio cada 3 s o menos).
Saca cuadros cada 0,2 s con ffmpeg, TAPA la banda del guion (y > 1600/1920) y cuenta como cambio un cuadro que difiere del
anterior en más del 0,3 % de los píxeles (diferencia de gris > 12). Uso: python3 -I medir_cambios.py out/sh10_v3_animatic.mp4
"""
import subprocess, sys, tempfile
from pathlib import Path
from PIL import Image, ImageChops

video = sys.argv[1]
PASO = 0.2
with tempfile.TemporaryDirectory() as d:
    subprocess.run(['ffmpeg', '-v', 'error', '-i', video, '-vf', f'fps={1/PASO},crop=iw:ih*1600/1920:0:0,scale=270:-1,format=gray',
                    f'{d}/c%05d.png'], check=True)
    fs = sorted(Path(d).glob('c*.png'))
    cambios = [0.0]
    prev = Image.open(fs[0])
    for i, f in enumerate(fs[1:], 1):
        im = Image.open(f)
        dif = ImageChops.difference(im, prev).point(lambda v: 255 if v > 12 else 0)
        frac = sum(dif.histogram()[255:]) / (im.width * im.height)
        if frac > 0.003:
            cambios.append(i * PASO)
        prev = im
    fin = len(fs) * PASO
    cambios.append(fin)
    huecos = sorted(((b - a, a, b) for a, b in zip(cambios, cambios[1:])), reverse=True)
    print(f'duración muestreada {fin:.1f} s · cambios {len(cambios) - 2}')
    print('huecos > 3 s:')
    for h, a, b in huecos:
        if h > 3.0:
            print(f'  {h:4.1f} s  de {a:6.1f} a {b:6.1f}')
