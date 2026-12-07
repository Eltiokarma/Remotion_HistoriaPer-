"""Comprobador de composición en pantalla: AVISOS, nunca errores (videos/COMPOSICION_PANTALLA.md; Gerson, 2026-12-05).

Mira lo que el manual manda y el motor (riel_comprueba, §22) no mide:
  (i)  más de MAX_ACTIVAS piezas con texto encendidas a la vez, o más de MAX_VISIBLES con texto visibles (activas + atenuadas);
  (ii) piezas con texto que no tocan ninguna línea de alineación (tercios, centro, márgenes) dentro de la tolerancia, y bordes o
       centros de piezas vistas a la vez que «casi» se alinean (entre 8 y 48 px de diferencia): o iguales o claramente distintos.

Proyecta a PANTALLA (1920 × 1080): en el corcho, con la cámara asentada (no mide los cuadros en que la cámara se mueve ni las tomas de mapa,
escala < 0,7); dentro de una foto-ventana, con las capas de texto que están a la vista. Los números salen de COMPOSICION_PANTALLA.md §1–§2.

Uso desde un constructor (opt-out con --sin-composicion):
    import composicion_comprueba
    avisos, medidas = composicion_comprueba.comprobar_episodio([(S.s, props, S.fin) for S, props in ESC], t0_por_escena)
Uso suelto, sobre un episodio ya construido:
    python3 scripts/composicion_comprueba.py videos/005-la-plata-y-el-mercurio/escenas.json [--solo s03] [--todo] [--json salida.json]
"""
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import riel_compone as C  # noqa: E402

W, H = 1920, 1080
MARCO = {"lado": 14, "pie": 46}                 # el de riel_motor.MARCO (la ventana de una foto)

# ── los números del manual (COMPOSICION_PANTALLA.md) ──
LINEAS_X = {"tercio izq": (640, 64), "centro": (960, 64), "tercio der": (1280, 64), "margen izq": (96, 24), "margen der": (W - 96, 24)}
LINEAS_Y = {"tercio sup": (360, 36), "centro": (540, 36), "tercio inf": (720, 36), "margen sup": (140, 24), "margen inf": (H - 96, 24)}
MAX_ACTIVAS, MAX_VISIBLES = 4, 6
EXACTO, CASI_MAX = 6, 48                         # px: ≤ 6 es la misma línea; de 8 a 48 es «casi»; desde 64 (el 10 % de un tercio) es otra línea a propósito
ESCALA_MAPA = 0.7
ESCALA_VENTANA = 2.2                             # con la cámara así de cerca y dentro de una foto-ventana, lo que se ve son sus capas
PASO = 0.5
DURO = (70, 1850, 1040)                          # margen lateral duro (§22.2) y borde de abajo de la zona de datos; arriba, el riel (104) y TOPE 140 en ventanas
CON_TEXTO = ("ficha", "tira", "foto", "imagen", "ventana")


def _lineas(x):
    return x if isinstance(x, list) else [x or ""]


def _tiene_texto(p):
    if p["tipo"] in ("ficha", "tira"):
        return True
    return p["tipo"] in CON_TEXTO and bool(p.get("pie"))


def _camara(props, t):
    """La cámara asentada en `t` y si se está moviendo (igual que riel_comprueba._estado_camara)."""
    cam, mueve = dict(props["inicio"]), False
    for tm in sorted(props["tomas"], key=lambda x: x["en"]):
        if tm["en"] <= t:
            if tm["en"] + tm["dura"] <= t:
                cam.update({k: tm[k] for k in ("x", "y", "escala") if k in tm})
            else:
                mueve = True
                break
    return cam, mueve


def _atenuada(p, t):
    return any(a0 <= t < a1 for a0, a1 in p.get("atenua", []))


def _caja_capa(c):
    """Caja en pantalla de una capa de ventana con texto (o una imagen con etiqueta); None si no lleva texto."""
    if c["tipo"] == "texto":
        if c.get("toponimo"):      # nombre de lugar sobre un mapa: es parte del mapa, no un rótulo (Gerson, 2026-12-05)
            return None
        if len(" ".join(_lineas(c.get("texto")))) <= 3:
            return None
        return C.caja_capa_texto(c)
    if c["tipo"] == "imagen" and c.get("etiqueta"):
        try:
            return C.caja_etiqueta(c)
        except Exception:      # imagen que no se puede medir: se usa la caja de la capa
            return None
    return None


def _en_ventana(props, p, cam):
    e = cam["escala"]
    if e < ESCALA_VENTANA or "mesa" not in p:
        return False
    b = C.caja_pieza(p, MARCO)
    return b[0] <= cam["x"] <= b[2] and b[1] <= cam["y"] <= b[3]


def piezas_a_la_vista(props, t):
    """[{id, caja (x0,y0,x1,y1) en pantalla, activa, donde}] de las piezas con texto a la vista en `t`, o None si la cámara se mueve o es toma de mapa."""
    cam, mueve = _camara(props, t)
    if mueve:
        return None
    e = cam["escala"]
    out = []
    if e >= ESCALA_VENTANA:
        for p in props["piezas"]:
            if _en_ventana(props, p, cam):
                for i, c in enumerate(p["mesa"]["capas"]):
                    if c.get("id") == "fondo" or c.get("mueve"):
                        continue
                    if c.get("en", 0) > t or c.get("sale", 9e9) <= t:
                        continue
                    b = _caja_capa(c)
                    if b:
                        nombre = " ".join(_lineas(c.get("texto") if c["tipo"] == "texto" else c["etiqueta"].get("texto")))[:30]
                        out.append({"id": f"{p['id']}/{nombre}", "caja": b, "activa": True, "donde": "ventana"})
                return out
        return out
    if e < ESCALA_MAPA:
        return None
    vx0, vx1, vy0, vy1 = cam["x"] - 960 / e, cam["x"] + 960 / e, cam["y"] - 540 / e, cam["y"] + 540 / e
    for p in props["piezas"]:
        if not _tiene_texto(p) or p.get("sale", 9e9) <= t or p.get("en", -1) > t:
            continue
        x0, y0, x1, y1 = C.caja_pieza(p, MARCO)
        cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
        if not (vx0 <= cx <= vx1 and vy0 <= cy <= vy1):
            continue
        b = tuple(round(v, 1) for v in ((x0 - cam["x"]) * e + 960, (y0 - cam["y"]) * e + 540, (x1 - cam["x"]) * e + 960, (y1 - cam["y"]) * e + 540))
        out.append({"id": p["id"], "caja": b, "activa": not _atenuada(p, t), "donde": "corcho"})
    return out


def _banda(v, lineas):
    return [n for n, (c, tol) in lineas.items() if abs(v - c) <= tol]


def huerfana(caja):
    """True si ni un borde ni el centro de la caja tocan alguna línea de alineación (en x ni en y)."""
    x0, y0, x1, y1 = caja
    xs = [x0, (x0 + x1) / 2, x1]
    ys = [y0, (y0 + y1) / 2, y1]
    return not any(_banda(v, LINEAS_X) for v in xs) and not any(_banda(v, LINEAS_Y) for v in ys)


def _ya_alineadas(items, eje):
    """{(id, id)} de los pares que ya comparten un borde o el centro en ese eje (≤ EXACTO): ahí, que los otros bordes difieran es
    consecuencia de sus tamaños distintos, no un descuido (alineacion-visual: se alinea un borde y el resto sigue)."""
    k = (0, 2) if eje == "x" else (1, 3)
    par = set()
    for i, a in enumerate(items):
        for b in items[i + 1:]:
            A, B = a["caja"], b["caja"]
            if min(abs(A[k[0]] - B[k[0]]), abs(A[k[1]] - B[k[1]]), abs((A[k[0]] + A[k[1]]) / 2 - (B[k[0]] + B[k[1]]) / 2)) <= EXACTO:
                par |= {(a["id"], b["id"]), (b["id"], a["id"])}
    return par


def casi_alineadas(items):
    """[(eje, borde, [ids], [valores])]: grupos de 2 o más piezas cuyo mismo borde (o centro) difiere entre EXACTO y CASI_MAX px.
    Un grupo en que cada par ya comparte otro borde del mismo eje no cuenta (es consecuencia, no descuido)."""
    res = []
    for eje, idx_borde in (("x", (("izq", 0), ("centro", None), ("der", 2))), ("y", (("arriba", 1), ("centro", None), ("abajo", 3)))):
        for nombre, k in idx_borde:
            vals = []
            for it in items:
                b = it["caja"]
                v = ((b[0] + b[2]) / 2 if eje == "x" else (b[1] + b[3]) / 2) if k is None else b[k]
                vals.append((v, it["id"]))
            vals.sort()
            grupo = [vals[0]] if vals else []
            for v, i in vals[1:]:
                if v - grupo[-1][0] <= CASI_MAX:
                    grupo.append((v, i))
                else:
                    _cierra(res, eje, nombre, grupo)
                    grupo = [(v, i)]
            _cierra(res, eje, nombre, grupo)
    ya = {e: _ya_alineadas(items, e) for e in ("x", "y")}
    return [g for g in res if not all((i, j) in ya[g[0]] for n, i in enumerate(g[2]) for j in g[2][n + 1:])]


def _cierra(res, eje, nombre, grupo):
    if len(grupo) < 2:
        return
    d = grupo[-1][0] - grupo[0][0]
    if EXACTO < d <= CASI_MAX and len({round(v / EXACTO) for v, _ in grupo}) > 1:
        res.append((eje, nombre, [i for _, i in grupo], [round(v) for v, _ in grupo]))


def comprobar_escena(sid, props, fin, t0=0.0):
    """(corridas, medidas) de una escena. Una corrida junta cuadros seguidos con el mismo problema."""
    corr = {"activas": [], "visibles": [], "huerfanas": [], "casi": [], "margen": []}
    abiertas = {}
    med = {"activas_max": (0, 0.0), "visibles_max": (0, 0.0)}
    t = 0.0
    while t < fin:
        v = piezas_a_la_vista(props, t)
        vistas = {}
        if v:
            act = [x for x in v if x["activa"]]
            if len(act) > MAX_ACTIVAS:
                vistas["activas"] = (len(act), [x["id"] for x in act])
            if len(v) > MAX_VISIBLES:
                vistas["visibles"] = (len(v), [x["id"] for x in v])
            if len(act) > med["activas_max"][0]:
                med["activas_max"] = (len(act), round(t0 + t, 1))
            if len(v) > med["visibles_max"][0]:
                med["visibles_max"] = (len(v), round(t0 + t, 1))
            hu = [x["id"] for x in act if huerfana(x["caja"])]
            if hu:
                vistas["huerfanas"] = (len(hu), hu)
            fu = [x["id"] for x in v if x["caja"][0] < DURO[0] or x["caja"][2] > DURO[1] or x["caja"][3] > DURO[2] or (x["donde"] == "ventana" and x["caja"][1] < 140)]
            if fu:
                vistas["margen"] = (len(fu), fu)
            ca = casi_alineadas(act)
            if ca:
                vistas["casi"] = (len(ca), ca)
        for k in corr:
            if k in vistas:
                if k not in abiertas:
                    abiertas[k] = [t, t, vistas[k]]
                else:
                    abiertas[k][1] = t
                    if vistas[k][0] > abiertas[k][2][0]:
                        abiertas[k][2] = vistas[k]
            elif k in abiertas:
                a = abiertas.pop(k)
                corr[k].append((sid, round(t0 + a[0], 1), round(t0 + a[1] + PASO, 1), a[2], t0))
        t += PASO
    for k, a in abiertas.items():
        corr[k].append((sid, round(t0 + a[0], 1), round(t0 + a[1] + PASO, 1), a[2], t0))
    return corr, med


def comprobar_episodio(escenas, solo=None, minimo_s=1.0):
    """`escenas`: [(id, props, duración_s)]. Devuelve (avisos, medidas); los segundos son del episodio. Solo AVISOS."""
    av, medidas = [], {"escenas": {}}
    todo = {"activas": [], "visibles": [], "huerfanas": [], "casi": [], "margen": []}
    t0 = 0.0
    for sid, props, fin in escenas:
        if "piezas" in props and "tomas" in props and (not solo or sid in solo):
            c, m = comprobar_escena(sid, props, fin, t0)
            for k in todo:
                todo[k] += c[k]
            medidas["escenas"][sid] = {k: v for k, v in m.items()}
        t0 += fin
    for sid, a, b, (n, ids), z in todo["activas"]:
        if b - a >= minimo_s:
            av.append(f"composición · {sid} {a - z:.0f}–{b - z:.0f} s (ep. {a:.0f}–{b:.0f}): hasta {n} piezas con texto encendidas a la vez (máximo {MAX_ACTIVAS}): {', '.join(ids[:8])}{'…' if len(ids) > 8 else ''}")
    for sid, a, b, (n, ids), z in todo["visibles"]:
        if b - a >= minimo_s:
            av.append(f"composición · {sid} {a - z:.0f}–{b - z:.0f} s (ep. {a:.0f}–{b:.0f}): hasta {n} piezas con texto a la vista, encendidas y atenuadas (máximo {MAX_VISIBLES}): {', '.join(ids[:8])}{'…' if len(ids) > 8 else ''}")
    for sid, a, b, (n, ids), z in todo["huerfanas"]:
        if b - a >= minimo_s:
            av.append(f"composición · {sid} {a - z:.0f}–{b - z:.0f} s (ep. {a:.0f}–{b:.0f}): {n} pieza(s) sin ninguna línea de alineación (ni borde ni centro en tercios, centro o márgenes ±10 %): {', '.join(ids[:6])}")
    for sid, a, b, (n, ids), z in todo["margen"]:
        if b - a >= minimo_s:
            av.append(f"composición · {sid} {a - z:.0f}–{b - z:.0f} s (ep. {a:.0f}–{b:.0f}): {n} pieza(s) con texto fuera de la zona segura (x < {DURO[0]}, x > {DURO[1]}, y > {DURO[2]}; en ventana, y < 140): {', '.join(ids[:6])}")
    for sid, a, b, (n, grupos), z in todo["casi"]:
        if b - a >= minimo_s:
            g = "; ".join(f"{e} {nom} de {' / '.join(i for i in ids[:4])} = {vals[:4]}" for e, nom, ids, vals in grupos[:3])
            av.append(f"composición · {sid} {a - z:.0f}–{b - z:.0f} s (ep. {a:.0f}–{b:.0f}): casi alineadas ({n} grupos): {g}")
    medidas["conteo"] = {k: len([x for x in v if x[2] - x[1] >= minimo_s]) for k, v in todo.items()}
    medidas["corridas"] = todo
    return av, medidas


def _cli():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    solo = sys.argv[sys.argv.index("--solo") + 1].split(",") if "--solo" in sys.argv else None
    if "--solo" in sys.argv:
        args = [a for a in args if a != ",".join(solo)]
    if not args:
        sys.exit(__doc__)
    v = json.loads(Path(args[0]).read_text(encoding="utf-8"))
    esc = [(e["id"], e["props"], e["duracion_s"] + sum(r["dura"] for r in e.get("voz_respiros", [])) + e.get("cola_s", 0)) for e in v["escenas"] if e.get("componente") == "Riel"]
    av, med = comprobar_episodio(esc, solo)
    for a in av[: (None if "--todo" in sys.argv else 40)]:
        print("AVISO ·", a)
    if not "--todo" in sys.argv and len(av) > 40:
        print(f"… y {len(av) - 40} avisos más (--todo)")
    print("conteo de corridas (≥ 1 s):", med["conteo"])
    if "--json" in sys.argv:
        out = sys.argv[sys.argv.index("--json") + 1]
        Path(out).write_text(json.dumps({"avisos": av, "medidas": {k: v for k, v in med.items() if k != "corridas"}}, ensure_ascii=False, indent=1), encoding="utf-8")


if __name__ == "__main__":
    _cli()
