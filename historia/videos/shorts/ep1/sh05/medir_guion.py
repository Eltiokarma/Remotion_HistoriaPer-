#!/usr/bin/env python3
"""sh05 · mide el guion: sílabas por frase y tiempos estimados a 5,8 sílabas/s (FLUJO_SHORTS regla 13).

Lee `guion_voz.txt` (una frase por línea; `[PAUSA n]` y `[SILENCIO n]` al final de la línea; `//` = respiro corto de 0,3 s dentro
de la frase) y escribe `tiempos_estimados.json`, que es el mapa de tiempos del animatic hasta que exista la voz real.

Cómo cuenta: sílabas fonológicas por palabra (núcleos vocálicos; i/u átonas junto a otra vocal hacen diptongo; a/e/o seguidas hacen
hiato), sin sinalefa entre palabras, así que tira a largo: la voz real sale un poco más corta. Entre frases sin pausa escrita
suma 0,25 s (el aire mínimo que dejó la voz de sh03). Uso: python3 medir_guion.py
"""
import json, re, pathlib, unicodedata

AQUI = pathlib.Path(__file__).parent
SPS = 5.8
AIRE = 0.25
RESPIRO = 0.3
FUERTES = set('aeoáéóíú')  # í y ú acentuadas rompen diptongo
VOCALES = set('aeiouáéíóúü')

def silabas(palabra: str) -> int:
    p = palabra.lower()
    p = p.replace('qu', 'q').replace('gue', 'ge').replace('gui', 'gi')
    n, prev = 0, None
    for ch in p:
        if ch in VOCALES:
            if prev is None:
                n += 1
            else:
                # dos vocales seguidas: hiato si las dos son fuertes; si no, diptongo
                if prev in FUERTES and ch in FUERTES:
                    n += 1
            prev = ch
        else:
            prev = None
    return max(n, 1) if re.search('[a-záéíóúü]', p) else 0

def medir():
    filas, t = [], 0.0
    for i, linea in enumerate([l.strip() for l in (AQUI / 'guion_voz.txt').read_text().splitlines()]):
        if not linea or linea.startswith('#'):
            continue
        m = re.match(r'^(F\d+)\s+(.*)$', linea)
        fid, resto = m.group(1), m.group(2)
        pausa = re.search(r'\[(PAUSA|SILENCIO) ([\d.]+)\]\s*$', resto)
        texto = re.sub(r'\[(PAUSA|SILENCIO) [\d.]+\]\s*$', '', resto).strip()
        respiros = texto.count('//')
        limpio = texto.replace('//', '')
        sil = sum(silabas(w) for w in re.findall(r"[A-Za-zÁÉÍÓÚáéíóúÑñü]+", limpio))
        habla = sil / SPS + respiros * RESPIRO
        despues = float(pausa.group(2)) if pausa else AIRE
        filas.append({'id': fid, 'texto': limpio.replace('  ', ' '), 'silabas': sil, 'n_palabras': len(limpio.split()),
                      'entra_s': round(t, 2), 'sale_s': round(t + habla, 2),
                      'pausa_despues_s': despues, 'tipo_pausa': pausa.group(1) if pausa else 'aire'})
        t += habla + despues
    return filas, t

if __name__ == '__main__':
    filas, total = medir()
    cola = 2.5
    salida = {'short': 'sh05', 'origen': 'estimado (sin voz)', 'silabas_por_s': SPS, 'aire_entre_frases_s': AIRE,
              'cola_s': cola, 'voz_s': round(total, 2), 'total_s': round(total + cola, 2), 'frases': filas}
    (AQUI / 'tiempos_estimados.json').write_text(json.dumps(salida, ensure_ascii=False, indent=1) + '\n')
    sil = sum(f['silabas'] for f in filas)
    print(f'{len(filas)} frases · {sil} sílabas · voz {total:.1f} s · con cola {total + cola:.1f} s')
    largo = [f for f in filas if f['n_palabras'] > 25]
    for f in largo:
        print('MÁS DE 25 PALABRAS:', f['id'], f['n_palabras'])
    # tramos sin pausa de 1 s (CLAUDE.md §8: ninguno de más de 25 s)
    desde = 0.0
    for f in filas:
        if f['pausa_despues_s'] >= 1.0:
            if f['sale_s'] - desde > 25:
                print(f'TRAMO SIN PAUSA DE 1 s: {desde:.1f}–{f["sale_s"]:.1f} s')
            desde = f['sale_s'] + f['pausa_despues_s']
