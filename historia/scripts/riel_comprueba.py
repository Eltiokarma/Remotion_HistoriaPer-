"""Comprobaciones por programa de un animatic sobre la línea de tiempo (DIRECCION_EXPEDIENTE §20; Ep. 1 A5, 3 de diciembre de 2026).

Las llama `riel_motor.Esc.cierra()` con la escena ya armada. Devuelve (errores, avisos, arreglos): los errores hacen fallar al
constructor si el episodio es estricto (`EP.estricto = True`); los avisos se imprimen; los arreglos ya quedaron aplicados en
los datos (y se cuentan en el informe).

Qué mira:
1. **El riel nunca tapa** (§20.2). Dentro de una foto (cámara en una ventana) el riel de cuadro ocupa la franja de arriba
   (`FRANJA_CUADRO`): un texto cuya caja la toca es un ERROR (hay que bajarlo); si la toca una imagen, el riel baja a 75 % en
   ese tramo (arreglo: `rielCuadro.tenue`). En el corcho, una pieza cuya caja sube hasta la etiqueta de un hito visible es un aviso.
2. **Cajas que se solapan** (§20.10): dos textos visibles a la vez dentro de una foto, o un texto sobre una imagen que no es el
   fondo; en el corcho, dos piezas de texto (tira, ficha) que se pisan.
3. **Los rótulos se leen** (§20.10): menos de 2 s en pantalla, o menos de lo que se tarda en leerlo a 17 caracteres por segundo.
4. **Sin doble presentación** (§20.1): el mismo nombre propio visible a la vez en dos sitios (el pie de una foto y un rótulo de
   franja inferior, o dos piezas del mismo cuadro).
6. **La referencia al libro se alcanza a leer** (§24.8): la referencia de una tira o ficha (`ref`) está EXENTA del nivel 3
   (26 px): es decisión de Gerson del 3 de diciembre de 2026 que vaya a la mitad de la letra del cuerpo, en la esquina, para
   que no le quite protagonismo al texto. Su piso propio es REF['pantalla'] px de pantalla con la cámara más cerca que la
   mira mientras está clavada; donde no llega, aviso (no error: la referencia completa está en fuentes.md).
5. **Lo de atrás, atrás** (§20.8): una pieza del corcho tapada en más de un cuarto por otra posterior recibe `atras` en ese tramo
   (20 % menos de opacidad y desenfoque leve): arreglo automático, con aviso.

Desde el A6 del Ep. 1 (§22) las cajas se miden con la fuente real (`riel_compone`) y dos cajas de texto encimadas, o una pieza
sobre una etiqueta del riel, son ERROR (antes, aviso): el motor las coloca solo, y esto comprueba que lo haya logrado. Lo que el
programa no puede medir (un texto dentro de una imagen, lo que tapa una mascota) se sigue mirando en las hojas de cuadros.
"""
import unicodedata

import riel_compone as C

FRANJA_CUADRO = (124, 1796, 104)        # x0, x1 y borde de abajo del riel de cuadro, en px de pantalla
CPS = 17.0
MIN_ROTULO = 2.0
GENERICAS = {"VIRREY", "VIRREYES", "FISCAL", "JUEZ", "JUECES", "GOBERNADOR", "LIMA", "MADRID", "PERÚ", "PERU", "CORONA", "MINA", "PLATA", "CARGO", "CARGOS", "SEGÚN", "SEGUN", "QUIROZ", "MINERO", "MINEROS",
             "PRESOS", "PRESO", "CLÉRIGO", "CLERIGO", "OIDOR", "VISITADOR", "GENERAL", "INTERINO", "LLAMADO", "MEMORIAL", "RESIDENCIA", "PREMIO", "PESOS", "HUANCAVELICA", "LONDRES", "CUZCO", "ACTA"}


def _n(s):
    return "".join(c for c in unicodedata.normalize("NFD", s.upper()) if unicodedata.category(c) != "Mn")


def _lineas(x):
    return x if isinstance(x, list) else [x or ""]


def caja_texto(c):
    """(x0, y0, x1, y1) aproximados de una capa `texto` de la Mesa, centrada en x, y."""
    ls = _lineas(c.get("texto"))
    size = c.get("size", 40)
    f = {"mono": 0.62, "maquina": 0.62, "titulo": 0.5}.get(c.get("fuente", "libro"), 0.56)
    ancho = min(c.get("w", 400), max(len(l) for l in ls) * size * f) + (36 if c.get("respaldo") else 0)
    alto = len(ls) * size * 1.15 + (22 if c.get("respaldo") else 0)
    x, y = c.get("x", 960), c.get("y", 540)
    al = c.get("alinea", "centro")
    x0 = x - ancho / 2 if al == "centro" else x - c.get("w", 400) / 2 if al == "izquierda" else x + c.get("w", 400) / 2 - ancho
    return x0, y - alto / 2, x0 + ancho, y + alto / 2


def _inter(a, b):
    w, h = min(a[2], b[2]) - max(a[0], b[0]), min(a[3], b[3]) - max(a[1], b[1])
    return (w, h) if w > 0 and h > 0 else None


def _area(a):
    return max(1, (a[2] - a[0]) * (a[3] - a[1]))


def _nombres(texto):
    """Palabras que pueden ser un nombre propio: mayúsculas, 5 letras o más, no genéricas."""
    return {w for w in "".join(ch if ch.isalpha() else " " for ch in _n(texto)).split() if len(w) >= 5 and w not in {_n(g) for g in GENERICAS}}


def _texto_pieza(p):
    return " ".join([p.get("pie") or "", p.get("titulo") or "", " ".join(_lineas(p.get("texto")))])


def comprobar(S, props, EP, caja, alto_img=None):
    """`S`: la escena (riel_motor.Esc) ya cerrada; `props`: lo que va a escenas.json; `caja`: riel_motor.caja."""
    err, av, arr = [], [], []
    fin = S.fin
    oculto = [tuple(o) for o in S.oculto] + [(a["en"], a["hasta"]) for a in S.actas] + [(x["en"], x["en"] + x.get("dura", 1.3)) for x in S.sorp]
    riel_visto = lambda a, b: not any(o0 <= a + 0.05 and b - 0.05 <= o1 for o0, o1 in oculto)   # noqa: E731
    piezas = {p["id"]: p for p in props["piezas"]}

    # ── 1–3 dentro de las fotos ──
    tenue = []
    for v in S.vent:
        p = piezas.get(v["id"])
        if not p or "mesa" not in p:
            continue
        a, b = v["a"], v["b"]
        capas = p["mesa"]["capas"]
        paneo = any(abs(m.get("x", 960) - 960) > 300 for m in p["mesa"].get("camara", []))
        cajas = []
        for c in capas:
            if c.get("id") == "fondo" or (paneo and not c.get("fija")):
                continue
            t0, t1 = max(a, c.get("en", 0)), min(b, c.get("sale", 9e9))
            if t1 - t0 <= 0.05:
                continue
            if c["tipo"] == "texto":
                bx = C.caja_capa_texto(c)          # medida con la fuente real (§22.1)
                tx = " ".join(_lineas(c.get("texto")))
                if len(tx) > 1 and not c.get("mueve"):
                    cajas.append((bx, t0, t1, tx, "texto"))
                if bx[1] < FRANJA_CUADRO[2] and bx[2] > FRANJA_CUADRO[0] and bx[0] < FRANJA_CUADRO[1] and riel_visto(t0, t1):
                    err.append(f"{S.s}/{v['id']}: el texto «{tx[:44]}» toca la franja del riel de cuadro (su borde de arriba queda en y = {bx[1]:.0f}; el riel llega a {FRANJA_CUADRO[2]}): bajarlo {FRANJA_CUADRO[2] - bx[1] + 6:.0f} px")
                # se lee desde que la entrada termina (§24.4), no desde que empieza
                dura = c.get("sale", b) - max(c.get("en", 0), a if c.get("en", 0) < a - 0.5 else c.get("en", 0)) - C.entrada_dura(c)
                lee = max(MIN_ROTULO, len(tx) / CPS)
                if len(tx) > 3 and dura < lee - 0.05:
                    (err if dura < MIN_ROTULO - 0.05 else av).append(f"{S.s}/{v['id']}: «{tx[:44]}» está {dura:.1f} s en pantalla y leerlo pide {lee:.1f} s")
            elif c["tipo"] == "imagen" and c.get("src") and alto_img:
                w = c.get("w", 400) * c.get("escala", 1)
                try:
                    h = c.get("h") or alto_img(c["src"], w)
                except OSError:          # una ruta relativa al video (lugares del A3): no se mide
                    continue
                if c.get("mueve"):
                    continue
                bx = (c.get("x", 960) - w / 2, c.get("y", 540) - h / 2, c.get("x", 960) + w / 2, c.get("y", 540) + h / 2)
                if w < 1700:
                    cajas.append((bx, t0, t1, c["src"].split("/")[-1], "imagen"))
                if bx[1] < FRANJA_CUADRO[2] - 14 and w < 1700 and riel_visto(t0, t1):
                    tenue.append([round(t0, 2), round(t1, 2)])
                    arr.append(f"{S.s}/{v['id']}: la imagen {c['src'].split('/')[-1]} llega al riel de cuadro: el riel baja a 75 % de {t0:.1f} a {t1:.1f} s")
        for i, (b1, a0, a1, n1, k1) in enumerate(cajas):
            for b2, c0, c1, n2, k2 in cajas[i + 1:]:
                if min(a1, c1) - max(a0, c0) < 0.4 or (k1 == "imagen" and k2 == "imagen"):
                    continue
                it = _inter(b1, b2)
                if not it:
                    continue
                chico = min(_area(b1), _area(b2)) if k1 == k2 else _area(b1 if k1 == "texto" else b2)
                if it[0] * it[1] > (0.04 if k1 == k2 else 0.3) * chico and it[0] > 14 and it[1] > 8:
                    (err if k1 == k2 else av).append(f"{S.s}/{v['id']}: se solapan {it[0]:.0f} × {it[1]:.0f} px «{n1[:30]}» y «{n2[:30]}» ({max(a0, c0):.1f}–{min(a1, c1):.1f} s)")
    if tenue:
        props["rielCuadro"].setdefault("tenue", [])
        props["rielCuadro"]["tenue"] += tenue

    # ── lo fijo encima del cuadro ──
    for c in (props.get("encima") or {}).get("capas", []):
        if c["tipo"] == "texto" and c.get("fija"):
            bx = caja_texto(c)
            t0, t1 = c.get("en", 0), c.get("sale", fin)
            tx = " ".join(_lineas(c.get("texto")))
            lee = max(MIN_ROTULO, len(tx) / CPS)
            if t1 - t0 < lee - 0.05 and len(tx) > 3:
                (err if t1 - t0 < MIN_ROTULO - 0.05 else av).append(f"{S.s}/encima: «{tx[:44]}» está {t1 - t0:.1f} s en pantalla y leerlo pide {lee:.1f} s")

    # ── el corcho: cámara asentada después de cada toma ──
    cam = dict(props["inicio"])
    tomas = sorted(props["tomas"], key=lambda t: t["en"])
    estados = []          # (desde, hasta, cam)
    t_prev = 0.0
    for i, t in enumerate(tomas):
        if t["en"] > t_prev + 0.3:
            estados.append((t_prev, t["en"], dict(cam)))
        for k in ("x", "y", "escala"):
            if k in t:
                cam[k] = t[k]
        t_prev = t["en"] + t["dura"]
    if fin > t_prev + 0.3:
        estados.append((t_prev, fin, dict(cam)))
    hitos = {h["id"]: h for h in props["linea"]["hitos"]}
    franja = props.get("franja", {"cerca": 262, "lejos": 404})
    vistos_doble, vistos_solape, vistos_riel = set(), set(), set()
    atras = {}
    rot = [r for r in (props.get("rotulos") or []) if isinstance(r, dict)]
    cerca_ref = {}          # id → la escala de cámara más cercana con que se ve su referencia (§24.8)
    cerca_cuerpo = {}       # id → la escala más cercana mientras se lee su cuerpo (piso en pantalla, auditoría tipográfica 2026-12-08)
    for d0, d1, c in estados:
        e = c["escala"]
        if e > 1.6:          # dentro de una foto
            continue
        vx0, vx1, vy0, vy1 = c["x"] - 960 / e, c["x"] + 960 / e, c["y"] - 540 / e, c["y"] + 540 / e
        vis = []
        for p in props["piezas"]:
            if p["tipo"] in ("fuera",):
                continue
            a0, a1 = max(d0, p.get("en", -1)), min(d1, p.get("sale", 9e9))
            if a1 - a0 < 0.4:
                continue
            x, y, w, h = caja(p)
            bx = (x - w / 2, y - h / 2, x + w / 2, y + h / 2)
            if bx[2] < vx0 or bx[0] > vx1 or bx[3] < vy0 or bx[1] > vy1:
                continue
            vis.append((p, bx, a0, a1))
            if p.get("ref") and a1 - a0 >= 1.0:
                cerca_ref[p["id"]] = max(cerca_ref.get(p["id"], 0), e)
            if p.get("en", -1) >= 0 and C.cuerpo_mundo(p):        # mientras se lee: desde que entra, lo que tarda en leerse
                lee = p["en"] + len(_texto_pieza(p)) / 17 + 1.0
                if min(a1, lee) - a0 >= 0.4:
                    cerca_cuerpo[p["id"]] = max(cerca_cuerpo.get(p["id"], 0), e)
        # etiquetas de hitos a la vista
        etq = []
        for hid, st in props["hitos"].items():
            h = hitos.get(hid)
            if not h or not st.get("etiqueta", True) or st.get("en", -1) > d1:
                continue
            from expediente_lib import ano_de, x_de_ano
            x = x_de_ano(props["linea"], ano_de(h["fecha"]))
            if not (vx0 <= x <= vx1):
                continue
            y = franja["cerca"] if h["carril"] == "arriba" else franja["lejos"]
            ancho = max(len(h.get("rotulo") or ""), len("" if h.get("fuente_en") else (h.get("fuente") or "")) * 0.8, 8) * 26 * 0.62 + 34
            etq.append((hid, h, (x - ancho / 2, y - 52, x + ancho / 2, y + 52), max(d0, st.get("en", -1))))
        for p, bx, a0, a1 in vis:
            for hid, h, be, e0 in etq:
                if min(a1, d1) - max(a0, e0) < 0.4:
                    continue
                it = _inter(bx, be)
                if it and it[0] > 12 and it[1] > 10 and (p["id"], hid) not in vistos_riel:
                    vistos_riel.add((p["id"], hid))
                    err.append(f"{S.s}: la pieza {p['id']} toca la etiqueta del riel «{h.get('rotulo') or hid}» ({it[0]:.0f} × {it[1]:.0f} px): bajarla {it[1] + 8:.0f} px")
        # solapes y lo de atrás
        for i, (p1, b1, a0, a1) in enumerate(vis):
            for p2, b2, c0, c1 in vis[i + 1:]:
                t0, t1 = max(a0, c0), min(a1, c1)
                if t1 - t0 < 0.4:
                    continue
                it = _inter(b1, b2)
                if not it:
                    continue
                ar = it[0] * it[1]
                detras, delante = (p1, p2) if (p1.get("z", 26), p1.get("en", -1)) <= (p2.get("z", 26), p2.get("en", -1)) else (p2, p1)
                texto2 = {p1["tipo"], p2["tipo"]} <= {"tira", "ficha"}
                clave = tuple(sorted((p1["id"], p2["id"])))
                if texto2 and ar > 0.02 * min(_area(b1), _area(b2)) and it[0] > 12 and it[1] > 8 and clave not in vistos_solape:
                    vistos_solape.add(clave)
                    err.append(f"{S.s}: se solapan las cajas de texto {p1['id']} y {p2['id']} ({it[0]:.0f} × {it[1]:.0f} px)")
                elif "recorte" not in (p1["tipo"], p2["tipo"]) and delante["tipo"] != "tira" and ar > 0.25 * _area(b1 if detras is p1 else b2) and detras["tipo"] in ("ventana", "imagen", "foto", "ficha"):
                    atras.setdefault(detras["id"], []).append([round(t0, 2), round(min(t1, fin), 2)])
        # doble presentación
        for p, bx, a0, a1 in vis:
            if p["tipo"] != "foto" or not p.get("pie"):
                continue
            nom = _nombres(p["pie"].split("·")[0])
            for q, bq, c0, c1 in vis:
                if q is p or min(a1, c1) - max(a0, c0) < 0.8:
                    continue
                comun = nom & _nombres(_texto_pieza(q).split("·")[0] if q["tipo"] == "foto" else (q.get("titulo") or ""))
                if comun and q["tipo"] in ("foto", "ficha") and (p["id"], q["id"]) not in vistos_doble and (q["id"], p["id"]) not in vistos_doble:
                    vistos_doble.add((p["id"], q["id"]))
                    av.append(f"{S.s}: doble presentación de {'/'.join(sorted(comun))}: en {p['id']} y en {q['id']}, visibles a la vez")
            for r in rot:
                tx = " ".join(_lineas(r.get("texto")))
                if min(a1, r.get("hasta", fin)) - max(a0, r.get("en", 0)) < 0.8:
                    continue
                comun = nom & _nombres(tx)
                if comun and (p["id"], tx) not in vistos_doble:
                    vistos_doble.add((p["id"], tx))
                    av.append(f"{S.s}: doble presentación de {'/'.join(sorted(comun))}: en la foto {p['id']} y en el rótulo de abajo «{tx[:40]}»")
    for pid, e in cerca_ref.items():
        px = C.ref_tam(piezas[pid]) * e
        if px < C.REF["pantalla"] - 0.05:
            av.append(f"{S.s}: la referencia «{piezas[pid]['ref']}» de {pid} mide {px:.1f} px en pantalla con la cámara más cercana (piso {C.REF['pantalla']} px, §24.8)")
    for pid, e in cerca_cuerpo.items():
        px = C.cuerpo_mundo(piezas[pid]) * e
        if px < C.PISO_CUERPO - 0.05:
            av.append(f"{S.s}: el cuerpo de {pid} se lee a {px:.1f} px en pantalla mientras la voz lo nombra (cámara a {e:.2f}; piso {C.PISO_CUERPO} px)")
    for pid, vs in atras.items():
        vs.sort()
        junt = [vs[0]]
        for a, b in vs[1:]:
            if a <= junt[-1][1] + 0.5:
                junt[-1][1] = max(junt[-1][1], b)
            else:
                junt.append([a, b])
        piezas[pid]["atras"] = junt
        arr.append(f"{S.s}: {pid} queda detrás de otra pieza: 20 % menos de opacidad y desenfoque leve en {junt}")

    # ── la letra de las piezas, también atenuada (§24.2): ninguna baja de 4,5:1 ──
    for p in props["piezas"]:
        if not p.get("atenua"):
            continue
        for que, k in C.contraste_pieza(p["tipo"], atenuada=True):
            if k < C.CONTRASTE["chico"] and (p["tipo"], que) not in getattr(EP, "_vistos_contraste", set()):
                EP._vistos_contraste = getattr(EP, "_vistos_contraste", set()) | {(p["tipo"], que)}
                err.append(f"{S.s}: la letra «{que}» de una {p['tipo']} atenuada queda en {k:.2f}:1 (mínimo {C.CONTRASTE['chico']}:1)")

    # la sombra de la luz de foco (§25.2): lo que queda fuera de la luz sigue legible
    if props.get("luz"):
        for tipo in {p["tipo"] for p in props["piezas"]}:
            for modo, kw in (("en sombra", {"sombra": True}), ("en sombra y atenuada", {"sombra": True, "atenuada": True}), ("en foco", {"realce": True})):
                for que, k in C.contraste_pieza(tipo, **kw):
                    if k < C.CONTRASTE["chico"]:
                        err.append(f"{S.s}: con la luz de foco, la letra «{que}» de una {tipo} {modo} queda en {k:.2f}:1 (mínimo {C.CONTRASTE['chico']}:1)")
    # ── rótulos de franja inferior ──
    for r in rot:
        tx = " ".join(_lineas(r.get("texto")))
        if "hasta" in r and r["hasta"] - r.get("en", 0) < MIN_ROTULO - 0.05:
            err.append(f"{S.s}: el rótulo «{tx[:40]}» dura {r['hasta'] - r.get('en', 0):.1f} s (mínimo {MIN_ROTULO:.0f} s)")
    # piezas de texto que salen antes de poder leerse
    for p in props["piezas"]:
        if p["tipo"] in ("tira", "ficha") and "sale" in p and p.get("en", -1) >= 0:
            tx = _texto_pieza(p)
            lee = max(MIN_ROTULO, len(tx) / CPS)
            if p["sale"] - p["en"] < lee - 0.05:
                (err if p["sale"] - p["en"] < MIN_ROTULO - 0.05 else av).append(f"{S.s}: la pieza {p['id']} está {p['sale'] - p['en']:.1f} s en el tablero y leerla pide {lee:.1f} s")
    # mascotas: ninguna aparece ni desaparece de golpe (lo garantiza Mascota.tsx con su fundido); se avisa de las que duran menos de 2 s
    for m in props.get("mascotas", []):
        t0, t1 = m["claves"][0]["en"], m.get("sale", fin)
        if t1 - t0 < 2.0:
            av.append(f"{S.s}: una mascota ({m['especie']}) está solo {t1 - t0:.1f} s: que persista (§20.4)")
    return err, av, arr


# ───────────────────────── comprobaciones del episodio entero (M7, arbitraje visual del Ep. 3) ─────────────────────────
# Rótulos por ventana de 60 s, piezas visibles y encendidas por cuadro de cámara, y tomas «de mapa» o con letra chica. Son AVISOS: no
# bloquean (el árbitro las pidió para medir las muestras con la regla nueva). Las llama el constructor del episodio, una vez, con ESC.
TOPE_ROTULOS = {"media": 8, "ventana": 10, "concepto": 6}     # por minuto: media del episodio; máximo en 60 s; en una ventana que presenta un concepto
TOPE_VISIBLES, TOPE_ENCENDIDAS = 12, 5
ESCALA_MAPA, SEG_MAPA, TAM_AFIRMACION = 0.7, 4.0, 24
CON_TEXTO_VISTO = ("ficha", "tira", "foto", "imagen", "ventana")


def _estado_camara(props, t):
    """La cámara asentada en el segundo `t` de su escena (la de después de la última toma que ya terminó) y si está en movimiento."""
    cam, mueve = dict(props["inicio"]), False
    for tm in sorted(props["tomas"], key=lambda x: x["en"]):
        if tm["en"] <= t:
            if tm["en"] + tm["dura"] <= t:
                for k in ("x", "y", "escala"):
                    if k in tm:
                        cam[k] = tm[k]
            else:
                mueve = True
                break
    return cam, mueve


def rotulos_nuevos(props):
    """[(segundo de la escena, id)] de lo que nace en esta escena y es un rótulo: ficha, tira, pie de foto o de ventana nuevos y actas.
    No cuentan el riel, las referencias, los sellos ni los recortes sin texto."""
    out = []
    for p in props["piezas"]:
        if p.get("en", -1) < 0:
            continue
        if p["tipo"] in ("ficha", "tira") or (p["tipo"] in ("foto", "imagen", "ventana") and p.get("pie")):
            out.append((p["en"], p["id"]))
    out += [(a["en"], "acta") for a in props.get("actas", [])]
    return out


def comprobar_episodio(ESC, caja, ventanas=((0, 120), (236, 356)), paso=0.5):
    """`ESC`: [(escena, props)] ya cerradas. Devuelve (avisos, medidas). `medidas`: rótulos por minuto (media, máximo en 60 s y dónde),
    visibles y encendidas máximas por cuadro y las tomas de mapa, para el informe."""
    av, med = [], {"escenas": {}, "ventanas": {}}
    t0, rot, inicio = 0.0, [], {}
    for S, props in ESC:
        inicio[S.s] = t0
        rot += [(round(t0 + e, 2), i, S.s) for e, i in rotulos_nuevos(props)]
        t0 += S.fin
    total = t0
    rot.sort()
    ts = [r[0] for r in rot]
    media = len(rot) / (total / 60) if total else 0
    peor = max(((sum(1 for u in ts if a <= u < a + 60), a) for a in ts), default=(0, 0))
    med.update({"duracion_s": round(total, 1), "rotulos": len(rot), "rotulos_por_min_media": round(media, 1), "rotulos_max_60s": peor[0], "rotulos_max_60s_desde": peor[1]})
    if media > TOPE_ROTULOS["media"]:
        av.append(f"episodio: {media:.1f} rótulos nuevos por minuto de media (tope {TOPE_ROTULOS['media']})")
    for a in sorted({a for a in ts}):
        n = sum(1 for u in ts if a <= u < a + 60)
        if n > TOPE_ROTULOS["ventana"]:
            av.append(f"episodio: {n} rótulos nuevos entre {a:.0f} y {a + 60:.0f} s (tope {TOPE_ROTULOS['ventana']} en cualquier ventana de 60 s)")
            break
    for a, b in ventanas:
        dentro = [u for u in ts if a <= u < b]
        mx = max(((sum(1 for u in ts if c <= u < c + 60), c) for c in [a] + [u for u in ts if a <= u <= b - 60]), default=(0, a))
        med["ventanas"][f"{a}-{b}"] = {"rotulos": len(dentro), "por_min": round(len(dentro) / ((b - a) / 60), 1), "max_60s": mx[0]}
    # piezas visibles y encendidas por cuadro de cámara; tomas de mapa; letra de afirmación < 24 px
    vmax = emax = (0, "", 0)
    chicas = {}
    for S, props in ESC:
        piezas = props["piezas"]
        mapa_ini = None
        t = 0.0
        while t < S.fin:
            cam, mueve = _estado_camara(props, t)
            e = cam["escala"]
            if not mueve and e <= 1.6:
                vx0, vx1, vy0, vy1 = cam["x"] - 960 / e, cam["x"] + 960 / e, cam["y"] - 540 / e, cam["y"] + 540 / e
                vis, enc = [], []
                for p in piezas:
                    if p["tipo"] not in CON_TEXTO_VISTO or p.get("sale", 9e9) <= t or (p.get("en", -1) > t):
                        continue
                    x, y, w, h = caja(p)
                    if x + w / 2 < vx0 or x - w / 2 > vx1 or y + h / 2 < vy0 or y - h / 2 > vy1:
                        continue
                    vis.append(p["id"])
                    if not any(a0 <= t < a1 for a0, a1 in p.get("atenua", [])):
                        enc.append(p["id"])
                    if p["tipo"] in ("ficha", "tira") and p.get("tam", 28) * e < TAM_AFIRMACION - 0.05 and p.get("en", -1) >= 0 and t - p["en"] > 1.0:
                        chicas.setdefault(S.s, {}).setdefault(p["id"], round(p.get("tam", 28) * e, 1))
                if len(vis) > vmax[0]:
                    vmax = (len(vis), S.s, round(inicio[S.s] + t, 1))
                if len(enc) > emax[0]:
                    emax = (len(enc), S.s, round(inicio[S.s] + t, 1))
                if len(vis) > TOPE_VISIBLES:
                    med.setdefault("_vis", []).append((S.s, round(inicio[S.s] + t, 1), len(vis)))
                if len(enc) > TOPE_ENCENDIDAS:
                    med.setdefault("_enc", []).append((S.s, round(inicio[S.s] + t, 1), len(enc)))
                if e < ESCALA_MAPA:
                    mapa_ini = t if mapa_ini is None else mapa_ini
                    if t - mapa_ini > SEG_MAPA + 0.01 and not any(m[0] == S.s and m[1] == mapa_ini for m in med.setdefault("_mapa", [])):
                        med["_mapa"].append((S.s, mapa_ini, round(inicio[S.s] + mapa_ini, 1), cam["escala"]))
                else:
                    mapa_ini = None
            t += paso
    med["visibles_max"], med["encendidas_max"] = {"n": vmax[0], "escena": vmax[1], "seg": vmax[2]}, {"n": emax[0], "escena": emax[1], "seg": emax[2]}
    for clave, tope, que in (("_vis", TOPE_VISIBLES, "piezas visibles"), ("_enc", TOPE_ENCENDIDAS, "piezas encendidas")):
        lista = med.pop(clave, [])
        if lista:
            peor = max(lista, key=lambda x: x[2])
            av.append(f"{len(lista) * paso:.1f} s con más de {tope} {que} en cuadro; lo peor, {peor[2]} en {peor[0]} hacia el segundo {peor[1]} del episodio")
            med[f"{que.replace(' ', '_')}_exceso_s"] = round(len(lista) * paso, 1)
    for s_, ini, seg, esc in med.pop("_mapa", []):
        av.append(f"{s_}: toma de mapa (escala {esc} < {ESCALA_MAPA}) de más de {SEG_MAPA:.0f} s desde el segundo {seg} del episodio")
    med["tomas_de_mapa_mas_de_4s"] = len([a for a in av if "toma de mapa" in a])
    for s_, d in chicas.items():
        av.append(f"{s_}: {len(d)} piezas con letra de afirmación bajo {TAM_AFIRMACION} px a 1080p ({', '.join(f'{k} {v}' for k, v in list(d.items())[:6])}{'…' if len(d) > 6 else ''})")
    med["piezas_con_letra_menor_24px"] = sum(len(d) for d in chicas.values())
    return av, med
