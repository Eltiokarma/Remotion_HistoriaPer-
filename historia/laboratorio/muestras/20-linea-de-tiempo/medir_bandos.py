"""Muestra 20 · los dos bandos: contraste (WCAG 2.x), distancia OKLab y simulación de deficiencias cromáticas (Machado 2009).

Desde historia/:  python3 laboratorio/muestras/20-linea-de-tiempo/medir_bandos.py
Las funciones son las de la skill teoria-del-color («Cálculo»). Escribe bandos.json junto a este archivo.
"""
import json
import math
from pathlib import Path

def dec(c): return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
def enc(c):
    c = max(0, min(1, c)); return 12.92 * c if c <= 0.0031308 else 1.055 * c ** (1 / 2.4) - 0.055
def lin(h): h = h.lstrip('#'); return [dec(int(h[i:i + 2], 16) / 255) for i in (0, 2, 4)]
def hexl(l): return '#' + ''.join('%02X' % round(enc(c) * 255) for c in l)
def Y(h): r, g, b = lin(h); return 0.2126 * r + 0.7152 * g + 0.0722 * b
def contraste(a, b): a, b = sorted((Y(a), Y(b))); return (b + 0.05) / (a + 0.05)
def gris(h): return hexl([Y(h)] * 3)
def oklab(l):
    r, g, b = l
    L = 0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b
    M = 0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b
    S = 0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b
    L, M, S = (math.copysign(abs(x) ** (1 / 3), x) for x in (L, M, S))
    return [0.2104542553 * L + 0.7936177850 * M - 0.0040720468 * S, 1.9779984951 * L - 2.4285922050 * M + 0.4505937099 * S, 0.0259040371 * L + 0.7827717662 * M - 0.8086757660 * S]
def dist(a, b): return math.dist(oklab(lin(a)), oklab(lin(b)))
CVD = {
    'protan': [[0.152286, 1.052583, -0.204868], [0.114503, 0.786281, 0.099216], [-0.003882, -0.048116, 1.051998]],
    'deutan': [[0.367322, 0.860646, -0.227968], [0.280085, 0.672501, 0.047413], [-0.011820, 0.042940, 0.968881]],
    'tritan': [[1.255528, -0.076749, -0.178779], [-0.078411, 0.930809, 0.147602], [0.004733, 0.691367, 0.303900]]}
def simular(h, tipo):
    l = lin(h); return hexl([sum(m * c for m, c in zip(fila, l)) for fila in CVD[tipo]])

ALMAGRE, ANIL = '#7B2D18', '#3E5C9E'
OTROS = {
    'papel de la foto': '#f3eee3', 'corcho del mosaico (medio)': '#99673f', 'letra de la pestaña (papel)': '#f6f0e2',
    'rojo del corrector y del dinero': '#b3261e', 'ultramar del gato': '#1b2a8a', 'azul de Prusia (flecha de cargo)': '#2c4a73',
    'vino (flecha de despojo)': '#5a1f38', 'siena (flecha de parentesco)': '#7a4a1c', 'marrón de las piezas (chinche, lacre)': '#6e3b22',
}
r = {'almagre': ALMAGRE, 'anil': ANIL, 'gris': {'almagre': gris(ALMAGRE), 'anil': gris(ANIL)},
     'entre_bandos': {'contraste': round(contraste(ALMAGRE, ANIL), 2), 'oklab': round(dist(ALMAGRE, ANIL), 3)}, 'cvd': {}, 'contra': {}}
for t in CVD:
    a, b = simular(ALMAGRE, t), simular(ANIL, t)
    r['cvd'][t] = {'almagre': a, 'anil': b, 'oklab': round(dist(a, b), 3), 'contraste': round(contraste(a, b), 2)}
for n, c in OTROS.items():
    r['contra'][n] = {'hex': c, 'almagre': {'contraste': round(contraste(ALMAGRE, c), 2), 'oklab': round(dist(ALMAGRE, c), 3)},
                      'anil': {'contraste': round(contraste(ANIL, c), 2), 'oklab': round(dist(ANIL, c), 3)}}
(Path(__file__).parent / 'bandos.json').write_text(json.dumps(r, indent=1, ensure_ascii=False) + '\n')
print(json.dumps(r, indent=1, ensure_ascii=False))
