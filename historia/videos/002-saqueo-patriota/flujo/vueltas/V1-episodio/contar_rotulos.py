import json, sys
sys.path.insert(0, '/home/user/Remotion_HistoriaPer-/historia/scripts')
import composicion_comprueba as C
B = '/home/user/Remotion_HistoriaPer-/historia/videos/002-saqueo-patriota/'
d = json.load(open(B + 'escenas.json'))
T = json.load(open(B + 'flujo/vueltas/V1-episodio/tiempos_v1.json'))['filas']
esc = {s['id']: s for s in d['escenas']}
t0 = {}
for r in T:
    m = r['motor_v7']; t0.setdefault(r['escena'], round(m['cuadro_s'] - m['cuadro_frame_escena'] / 30, 3))
VENT = 2.0
def lin(x): return x if isinstance(x, list) else [x or '']
def eventos(pr):
    ev = []
    for p in pr['piezas']:
        if p.get('en', -1) >= 0 and C._tiene_texto(p):
            nom = p.get('pie') or ' '.join(lin(p.get('texto'))) or p.get('titulo') or ''
            ev.append((p['en'], 'pieza', p['id'] + ':' + str(nom)[:34]))
        s = p.get('sello')
        if s and s.get('en', -1) >= 0:
            ev.append((s['en'], 'sello', p['id'] + ':' + s['texto']))
        if p['tipo'] == 'ventana' and 'mesa' in p:
            for c in p['mesa'].get('capas', []):
                if c.get('id') == 'fondo' or c.get('mueve'): continue
                if c['tipo'] == 'texto' and not c.get('toponimo') and len(' '.join(lin(c.get('texto')))) > 3:
                    ev.append((c.get('en', 0), 'capa', p['id'] + '/' + ' '.join(lin(c['texto']))[:34]))
                elif c['tipo'] == 'imagen' and c.get('etiqueta'):
                    ev.append((c.get('en', 0), 'capa', p['id'] + '/et:' + ' '.join(lin(c['etiqueta'].get('texto')))[:30]))
    for a in pr.get('actas', []):
        ev.append((a['en'], 'acta', 'ACTA:' + a['campos'][0]['valor'][:30]))
        if a.get('sello'): ev.append((a['sello']['en'], 'sello', 'ACTA:' + a['sello']['texto']))
    for c in (pr.get('encima') or {}).get('capas', []):
        if c.get('tipo') == 'texto' and len(' '.join(lin(c.get('texto')))) > 3:
            ev.append((c['en'], 'encima', 'ENCIMA:' + ' '.join(lin(c['texto']))[:34]))
    for a in pr['rielCuadro'].get('abajo', []):
        ev.append((a['en'], 'riel', 'RIEL:' + str(a['texto'])[:34]))
    return sorted(ev)
def velo(pr, t):
    for c in (pr.get('encima') or {}).get('capas', []):
        if c.get('tipo') == 'velo' and c['en'] <= t < c.get('sale', 9e9) and c.get('opacidad', 1) >= 0.9: return True
    return False
def apagada(p, t): return any(a0 <= t < a1 for a0, a1 in p.get('apaga', []))
def vista(pr, t):
    enc = [c for c in (pr.get('encima') or {}).get('capas', []) if c.get('tipo') == 'texto' and c['en'] <= t < c.get('sale', 9e9) and len(' '.join(lin(c.get('texto'))))>3]
    act = [a for a in pr.get('actas', []) if a['en'] <= t < a.get('hasta', 9e9)]
    if velo(pr, t): return len(enc), len(enc), ['ENC:' + ' '.join(lin(c['texto']))[:20] for c in enc]
    if act: return 1 + len(enc), 1 + len(enc), ['ACTA'] + ['ENC:' + ' '.join(lin(c['texto']))[:20] for c in enc]
    v = C.piezas_a_la_vista(pr, t)
    if v is None: return None
    pid = {p['id']: p for p in pr['piezas']}
    on = [x for x in v if x['activa'] and not (x['id'] in pid and apagada(pid[x['id']], t))]
    n_on = len(on) + len(enc) + len(act); n_vis = len(v) + len(enc) + len(act)
    return n_on, n_vis, [x['id'] for x in on] + ['ENC:' + ' '.join(lin(c['texto']))[:20] for c in enc] + ['ACTA'] * len(act)
out = []
for r in T:
    sid = r['escena']; pr = esc[sid]['props']; z = t0[sid]
    a = r['motor_v7']['inicio_s'] - z; b = r['motor_v7']['siguiente_s'] - z
    ev = eventos(pr)
    evp = [e for e in ev if a <= e[0] < b]
    sinr = [e for e in evp if e[1] != 'riel']
    def maxwin(lst):
        m, w = 0, None
        for t, *_ in lst:
            g = [e for e in lst if t <= e[0] < t + VENT]
            if len(g) > m: m, w = len(g), g
        return m, w
    mn, wn = maxwin(sinr); mnr, wnr = maxwin(evp)
    mo = mv = 0; ids = []; tt = a; at = None; moving = 0; steps = 0
    while tt < b:
        steps += 1
        q = vista(pr, tt)
        if q is None: moving += 1
        else:
            if q[0] > mo: mo, ids, at = q[0], q[2], tt
            mv = max(mv, q[1])
        tt += 0.25
    out.append(dict(id=r['id'], esc=sid, a=round(a, 1), b=round(b, 1), nuevos=len(sinr), riel=len(evp) - len(sinr),
                    max2s=mn, win=[(round(e[0], 1), e[2]) for e in (wn or [])], max2s_riel=mnr,
                    on=mo, on_t=round(at, 1) if at is not None else None, on_ids=ids, vis=mv, mov=round(moving / max(steps, 1), 2)))
json.dump(out, open('/tmp/claude-0/s/194956515770/scratchpad/v1/conteo.json', 'w'), ensure_ascii=False, indent=1)
for o in out:
    f = ('N' if o['max2s'] > 2 else ' ') + ('E' if o['on'] > 4 else ' ') + ('V' if o['vis'] > 6 else ' ')
    print(f"{o['id']:7} {f} {o['a']:6}-{o['b']:6} nuevos {o['nuevos']:2} (+riel {o['riel']}) max2s {o['max2s']} enc {o['on']}@{o['on_t']} vis {o['vis']} mov {o['mov']}")
