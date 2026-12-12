"""Huecos sin evento mientras habla la voz (corrige huecos2.py). Correr desde historia/videos/002-saqueo-patriota.
Cambios: (1) la voz pasa a tiempo de escena (voz_retraso_s + voz_respiros, como src/direction/voz.ts) y los respiros de
montaje parten el tramo si duran >= 1,5 s; (2) entran capas que antes se saltaban: `encima` (capas, mueve), `rielCuadro`
(rótulo de abajo `en`, rótulo del año `desde`), `memoria.marcas`; (3) movimientos lentos de ambiente no tapan huecos:
`mesa.camara` (empuje 1,02 'natural' dentro de la ventana) y todo `mueve` de más de 6 s con peso 'natural' (aves que
cruzan, cruce del cierre) cuentan solo 0,4 s al arrancar. Modo C: además cuenta cada salida (`sale`) como evento de 0,4 s."""
import json, sys
e = json.load(open('escenas.json')); V = json.load(open('voz_palabras.json'))
MODO = sys.argv[1] if len(sys.argv) > 1 else 'B'
SKIP = {'sfx', 'derivaFase', 'linea', 'inicio', 'franja', 'grado', 'fondo'}
def ens(o, out, path=''):
    if isinstance(o, dict):
        en = o.get('en')
        if not isinstance(en, (int, float)) and path.endswith('rotulos') and isinstance(o.get('desde'), (int, float)):
            en = o['desde']
        if isinstance(en, (int, float)) and en >= 0:
            d = o.get('dura'); d = float(d) if isinstance(d, (int, float)) and d > 0 else 0.4
            if path.endswith('mesa.camara') or (d > 6 and o.get('peso') == 'natural'):
                d = 0.4
            out.append((float(en), float(en) + d, path))
        if MODO == 'C' and isinstance(o.get('sale'), (int, float)) and o['sale'] >= 0:
            out.append((float(o['sale']), float(o['sale']) + 0.4, path + '.sale'))
        for k, v in o.items():
            if k in SKIP: continue
            ens(v, out, path + '.' + k)
    elif isinstance(o, list):
        for x in o: ens(x, out, path)
def a_escena(s, t):
    return (s.get('voz_retraso_s') or 0) + t + sum(r['dura'] for r in (s.get('voz_respiros') or []) if r['en'] <= t)
T = [0, 0, 0, 0]; detalle = {}
print("esc huecos>3s >6s mayor suma voz  [>6s]")
for s in e['escenas']:
    sid = s['id']; ev = []; ens(s['props'], ev)
    w = [(a_escena(s, x['d']), a_escena(s, x['h'])) for x in V.get(sid, [])]
    tramos = []; a, b = w[0]
    for d, h in w[1:]:
        if d - b >= 1.5: tramos.append((a, b)); a = d
        b = h
    tramos.append((a, b))
    gaps = []
    for a, b in tramos:
        cur = a
        for x0, x1, _ in sorted(ev):
            if x1 <= cur: continue
            if x0 >= b: break
            if x0 - cur > 3: gaps.append((round(cur, 1), round(x0, 1)))
            cur = max(cur, x1)
        if b - cur > 3: gaps.append((round(cur, 1), round(b, 1)))
    L = [g[1] - g[0] for g in gaps]; dur = sum(b - a for a, b in tramos)
    detalle[sid] = gaps
    print(sid, len(L), sum(1 for l in L if l > 6), round(max(L, default=0), 1), round(sum(L), 1), round(dur, 1), [g for g in gaps if g[1] - g[0] > 6])
    T[0] += len(L); T[1] += sum(1 for l in L if l > 6); T[2] += sum(L); T[3] += dur
print("TOTAL", T[0], T[1], round(T[2], 1), round(T[3], 1))
json.dump(detalle, open('/tmp/claude-0/s/194956515770/scratchpad/huecos3_' + MODO + '.json', 'w'))
