"""Muestra 20 · constructor: de `plan.json` + `linea.json` + la voz ya grabada del Ep. 1 a `tiempos.json`.

Desde historia/:  python3 laboratorio/muestras/20-linea-de-tiempo/construir.py          (versión A)
                  python3 laboratorio/muestras/20-linea-de-tiempo/construir.py --b      (pasada B: plan-b, linea-b → tiempos-b)
                  python3 laboratorio/muestras/20-linea-de-tiempo/construir.py --probar-falla   (debe fallar: es la prueba)

Aplica la regla «nada entra antes de ser nombrado» (DIRECCION_EXPEDIENTE §17.3) con `scripts/expediente_lib.py`:
cada pieza declara su `ancla_voz` (texto exacto de la narración) y su entrada sale del segundo en que la voz la dice.
Si una pieza trae un `en` puesto a mano que cae antes del ancla, el constructor falla y no escribe nada.

La voz: `public/videos/005…/voz/s04.mp3` y `s06.mp3` (ElevenLabs, las del A3). Tiempos por frase: `narracion_tiempos.json`
del episodio. Tiempos por palabra: `voz_palabras.json`, sacado con faster-whisper (modelo small, CPU) solo de esas dos tomas.
"""
import json
import sys
from pathlib import Path

AQUI = Path(__file__).parent
HISTORIA = AQUI.parents[2]
sys.path.insert(0, str(HISTORIA / 'scripts'))
import expediente_lib as X  # noqa: E402

# pasada B: `--b` lee plan-b.json y linea-b.json y escribe tiempos-b.json
SUF = '-b' if '--b' in sys.argv else ''
plan = json.loads((AQUI / f'plan{SUF}.json').read_text(encoding='utf-8'))
linea = X.leer_linea(AQUI / f'linea{SUF}.json')
frases = json.loads((HISTORIA / 'videos' / plan['video'] / 'narracion_tiempos.json').read_text(encoding='utf-8'))
palabras = json.loads((AQUI / 'voz_palabras.json').read_text(encoding='utf-8'))
clips = {c['id']: c for c in plan['clips']}

if '--probar-falla' in sys.argv:
    # la prueba de la regla: los corregidores puestos a mano medio segundo ANTES de que la voz los nombre (el defecto del A3)
    for p in plan['piezas']:
        if p['id'] == 'corregidores':
            p['en'] = 1.9

piezas, anclas = [], {}
for p in plan['piezas']:
    if p.get('previa'):
        piezas.append({'id': p['id'], 'previa': p['previa']})
        continue
    c = clips[p['clip']]
    t, metodo, frase = X.tiempo_de_ancla(p['ancla_voz'], frases[c['escena']]['frases'], palabras.get(c['escena']))
    if not c['desde'] <= t <= c['hasta']:
        raise X.AnclaError(f"{p['id']}: el ancla «{p['ancla_voz']}» cae en {t} s de {c['escena']}, fuera del clip {c['id']}")
    tv = round(c['en'] + t - c['desde'], 3)
    anclas[p['id']] = {'ancla_voz': p['ancla_voz'], 'escena': c['escena'], 'en_la_toma': t, 'en_el_video': tv, 'metodo': metodo, 'frase': frase}
    piezas.append({**{k: v for k, v in p.items() if k in ('id', 'desfase', 'en', 'tarde_motivo')}, 'ancla': tv})

# los hitos de la línea tienen que estar en el plan (con su ancla o como previos), y sus anclas tienen que coincidir
en_plan = {p['id']: p for p in plan['piezas']}
for h in linea['hitos']:
    if h['id'] not in en_plan:
        raise X.AnclaError(f"hito {h['id']} de linea.json sin entrada en plan.json")
    q = en_plan[h['id']]
    if bool(h.get('previa')) != bool(q.get('previa')) or (not h.get('previa') and h['ancla_voz'] != q['ancla_voz']):
        raise X.AnclaError(f"hito {h['id']}: su ancla en linea.json y en plan.json no coinciden")

try:
    en, avisos = X.resolver_anclas(piezas, None)
except X.AnclaError as e:
    print(f'ERROR · {e}')
    sys.exit(1)

fin_voz = max(c['en'] + c['hasta'] - c['desde'] for c in plan['clips'])
salida = {
    '_generado_por': 'laboratorio/muestras/20-linea-de-tiempo/construir.py (no editar a mano)',
    'clips': plan['clips'], 'fin_voz': round(fin_voz, 3), 'en': en, 'anclas': anclas,
    'por_verificar': [{'id': h['id'], 'motivo': h.get('verificar') or 'sin fuente'} for h in X.hitos_por_verificar(linea)],
}
(AQUI / f'tiempos{SUF}.json').write_text(json.dumps(salida, indent=1, ensure_ascii=False) + '\n', encoding='utf-8')
for pid, a in anclas.items():
    print(f"{pid:26s} «{a['ancla_voz']}» → {a['en_el_video']:6.2f} s ({a['metodo']}) · entra en {en[pid]:6.2f} s")
for a in avisos:
    print('AVISO ·', a)
for v in salida['por_verificar']:
    print(f"[VERIFICAR] {v['id']}: no puede ir a un render final")
print(f"Anclas en orden: {len(anclas)} piezas, ninguna entra antes de ser nombrada. Fin de la voz: {fin_voz:.2f} s")
