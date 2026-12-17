"""sh10 · mapa de tiempos ESTIMADO (sin voz): sílabas a 5,8 por segundo (FLUJO_SHORTS regla 13) más las pausas escritas.
Lee voz_v3.txt y escribe src/shorts/animatic/sh10/tiempos10.json con el mismo formato que tendrá la voz real (whisper):
frases → {id, texto, ini, fin, palabras: [{p, ini, fin}]}. Cuando llegue la toma, se reemplaza el JSON y el animatic se acomoda solo.
Uso: python3 -I estimar_tiempos.py
"""
import json, re, sys
from pathlib import Path

AQUI = Path(__file__).resolve().parent
SALIDA = AQUI.parents[4] / 'src/shorts/animatic/sh10/tiempos10.json'
SPS = 5.8          # sílabas por segundo, medido en la voz V3 de sh03
ARRANQUE = 0.3     # aire antes de la primera palabra
FUERTES = set('aeoáéíóúAEOÁÉÍÓÚ')
VOCALES = set('aeiouáéíóúüAEIOUÁÉÍÓÚÜ')

def silabas(palabra: str) -> int:
    w = re.sub(r'[^a-záéíóúüñ]', '', palabra.lower())
    if not w:
        return 0
    w = w.replace('qu', 'q').replace('gue', 'ge').replace('gui', 'gi')
    n, prev = 0, None
    for ch in w:
        if ch in VOCALES:
            if prev is None:
                n += 1
            elif ch in FUERTES and prev in FUERTES:
                n += 1  # hiato de dos fuertes (o con tilde)
            prev = ch
        else:
            prev = None
    return max(n, 1)

def leer():
    for linea in (AQUI / 'voz_v3.txt').read_text(encoding='utf-8').splitlines():
        if not linea.strip() or linea.startswith('#'):
            continue
        fid, texto, pausa = [x.strip() for x in linea.split('|')]
        yield fid, texto, float(pausa)

t = ARRANQUE
frases, total_sil, total_voz, total_pausa = [], 0, 0.0, 0.0
for fid, texto, pausa in leer():
    palabras = []
    for p in texto.split():
        s = silabas(p)
        d = s / SPS
        # una coma o dos puntos dentro de la frase: 0,15 s de aire (lo que dejó la voz de sh03)
        coma = 0.15 if re.search(r'[,:;]$', p) else 0.0
        palabras.append({'p': p, 'ini': round(t, 3), 'fin': round(t + d, 3)})
        t += d + coma
        total_sil += s
    ini, fin = palabras[0]['ini'], palabras[-1]['fin']
    total_voz += fin - ini
    frases.append({'id': fid, 'texto': texto, 'ini': ini, 'fin': fin, 'pausa': pausa, 'palabras': palabras})
    t = fin + pausa
    total_pausa += pausa

datos = {
    'origen': 'ESTIMADO · 5,8 sílabas/s + pausas de voz_v3.txt (sin voz, orden de Karma 2026-12-17)',
    'duracion_s': round(t, 2),
    'frases': frases,
}
SALIDA.write_text(json.dumps(datos, ensure_ascii=False, indent=1), encoding='utf-8')

# informe: duración, tramos sin pausa ≥ 1 s, palabras por frase
print(f'sílabas {total_sil} · voz {total_voz:.1f} s · pausas {total_pausa:.1f} s · total {t:.1f} s ({int(t // 60)}:{t % 60:04.1f})')
tramo, desde = 0.0, frases[0]['ini']
largos = []
for f in frases:
    if f['pausa'] >= 1.0:
        largos.append((round(f['fin'] - desde, 1), desde, f['id']))
        desde = f['fin'] + f['pausa']
print('tramo más largo sin pausa ≥ 1 s:', max(largos))
for f in frases:
    n = len(f['texto'].split())
    if n > 22:
        print('frase larga', f['id'], n, 'palabras')
print('→', SALIDA)
