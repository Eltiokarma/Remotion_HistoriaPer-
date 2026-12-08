# Las escenas del A5 (lo ejecuta animatic_construir.py; usa Esc, EP, V, rec, dentro, adentro, PZ…). Texto en pantalla: el del A3
# y el A4 (ya cotejado), los «Rótulos definitivos» y «Piezas y anclas» de guion-v5.md. Cada pieza lleva su ancla: texto EXACTO de
# la voz. Las notas de Gerson al A4 van citadas por número (revision_gerson_A4_2026-12-02.md).
SOLO = [a.split("=")[1] for a in sys.argv if a.startswith("--solo=")]
CAP, MASC, MIN, E_R = P5 + "capas/", EXP + "mascotas/", ESCN + "mineria/", ESCN + "reparto/"
H8 = P5 + "v8/"        # recursos de la v8 (carta de Panamá y cuenta: recursos_v8.md)
DOR, ROJ = "#f3d58a", "#f3a08c"
# el empuje lento de la cámara dentro de una ventana (1,04 por defecto) corre los bordes ~45 px hacia afuera: con 1,02 sobre el centro, un borde en 116 queda en ~99 y uno en 1812, en ~1829 (dentro del margen duro de §22.2)
EMPUJE_SUAVE = (960, 540, 1.02)
YT = 165          # un rótulo dentro de una foto nunca sube de aquí: arriba va el riel de cuadro (nota 25; §20.2)


def L(nombre, w=2640, nivel=0.9):
    """Una locación (planos_v4 §3.1) como fondo quieto de ventana."""
    return fondo_img(rec(LOC + nombre), w=w, z=-0.25, nivel=nivel)


def vivo(nombre, **kw):
    """La misma locación, viva: nubes que derivan, agua que se mece, reflejo (§20.6)."""
    return PZ.fondo_vivo(rec(LOC + nombre), **kw)


def Tx(texto, x, y, t, size=40, **kw):
    return capa_txt(texto, x, y, t, size, **kw)


def Im(src, x, y, w, t, **kw):
    return capa_img(src, x, y, w, t, **kw)


def retoca(capas, cambios):
    """Alineación (2026-12-07): mueve las capas de un lugar del A3 cuyo texto (o el de su etiqueta) empieza con la clave.
    Cada clave tiene que encontrar exactamente una capa, para que un cambio de texto no deje un retoque huérfano."""
    for clave, nuevo in cambios.items():
        hay = [c for c in capas if " / ".join(_ls(c.get("texto") or (c.get("etiqueta") or {}).get("texto"))).startswith(clave)]
        assert len(hay) == 1, f"retoca: «{clave}» encuentra {len(hay)} capas"
        hay[0].update(nuevo)
    return capas


def _ls(t):
    return t if isinstance(t, list) else [t or ""]


def nubes(y=210, h=380, n=6, vel=9, op=0.3, semilla=3):
    return {"tipo": "nubes", "x": 960, "y": y, "w": 2400, "h": h, "n": n, "vel": vel, "semilla": semilla, "opacidad": op, "z": -0.3, "en": 0, "entra": "corte"}


def base(capas):
    """De un lugar del A3, solo el fondo (cielo, aves, la lámina): lo demás se arma de nuevo."""
    return [c for c in capas if c.get("id") == "fondo"]


def cambia(capas, que, **kw):
    """Cambia campos de la capa cuyo `src` o texto contiene `que`."""
    for c in capas:
        if que in json.dumps(c, ensure_ascii=False):
            c.update(kw)
    return capas


def sin(capas, *que):
    return [c for c in capas if not any(q in json.dumps(c, ensure_ascii=False) for q in que)]


def con_fondo(capas, src):
    """Un lugar del A3 que era una mesa, con una locación de fondo."""
    return [L(src)] + [c for c in capas if c.get("id") != "fondo"]


def silueta(S, pid, quien, ano, dx, y, ancla, pie, bando=None, w=190, **kw):
    return S.pz(pid, "foto", ano, dx, y, w, ancla, src=RT + f"medallon-silueta-{quien}.png", pie=pie, bando=bando, **kw)


def sil7(quien, gesto):
    """Una silueta con postura (v7, §25.1) para una capa de ventana; si no existe, el constructor falla."""
    return PZ.expresion(quien, gesto)["src"]


def a_figura(capas, que, accion, y_pies, alto, **kw):
    """La capa cuyo `src` contiene `que` pasa a ser una figura que actúa (ciclo v7, §25.3): conserva su x, su entrada y su etiqueta."""
    out = []
    for c in capas:
        if que in c.get("src", ""):
            f = PZ.figura(accion, kw.pop("x", c["x"]), y_pies, alto, c.get("en", 0), z=c.get("z", 0.2), entra=c.get("entra", "aparece"), **kw)
            out.append({**f, **({"etiqueta": c["etiqueta"]} if c.get("etiqueta") else {})})
        else:
            out.append(c)
    return out


def prop(src):
    a, b = PZ.medida(src)
    return round(b / a, 3)


def toma_lectura(S, en, ids, motivo, escala=1.0, cinta=True, arriba=150, dura=0.95, corre=0):
    """Una toma escrita a mano para que lo nombrado se lea a 24 px o más (auditoría de dirección del piso, 2026-12-08). No pasa por
    `_abre` (que aleja el plano para no cortar piezas del borde). `cinta=True`: el encuadre del motor con la cinta arriba, con
    `escala` como máximo. `cinta=False`: la cinta sale y queda el riel de cuadro; el borde de arriba del grupo cae a `arriba` px de
    pantalla (150 por defecto: debajo del riel de cuadro y de las etiquetas de los hitos, que quedan tras él). `ids[0]` es lo que
    hay que leer: su año es el que marca el cursor del riel. `corre`: px de pantalla que el cuadro se corre a la derecha (negativo: a la
    izquierda), para dejar entera o fuera una pieza que el borde cortaba."""
    cj = [caja(EP.piezas[i][1]) for i in ids]
    if cinta:
        enc = encuadre(cj, escala)
    else:
        x0, x1 = min(c[0] - c[2] / 2 for c in cj), max(c[0] + c[2] / 2 for c in cj)
        y0, y1 = min(c[1] - c[3] / 2 for c in cj), max(c[1] + c[3] / 2 for c in cj)
        m = riel_motor.C.CUADRO      # los márgenes del encuadre del motor (110 a los lados, 80 abajo)
        e = round(min(escala, (1920 - 2 * m["lado"]) / (x1 - x0), (1080 - arriba - m["abajo"]) / (y1 - y0)), 3)
        enc = {"x": round((x0 + x1) / 2), "y": round(y0 + (540 - arriba) / e), "escala": e}
    enc = dict(enc, x=round(enc["x"] - corre / enc["escala"]))
    S.tomas_extra.append({"en": round(en, 2), "dura": dura, **enc, "peso": "pesado", "ano": EP.piezas[ids[0]][3], "_ids": list(ids), "motivo": motivo})
    return enc


def etq(texto, en, lado="abajo", size=26, **kw):
    return {"texto": texto, "en": round(en, 2), "lado": lado, "size": size, **kw}


# La línea de arriba, clara en todo el episodio (pedido de Gerson del 5 dic., tras G5/G9; auditoria_riel_2026-12-05.md): en el riel de cuadro
# el cursor lleva solo su año (o su tramo), y DEBAJO de la línea va el lugar o el hecho de cada fecha con un ícono chico; como mucho 2-3 rótulos a
# la vez, y las pestañas de la memoria que no se explican en la escena salen (`S.olvida`). Los rótulos de abajo se ven solo dentro de las fotos.
I_ULLOA, I_MERC, I_QUITO, I_LIBRO = RT + "medallon-ulloa.png", H1 + "obj-mercurio.png", P5 + "quito-volcan.png", P5 + "libro-manuscrito.png"
I_VEGA, I_CASTELL, I_TUPAC, I_ARECHE = RT + "medallon-silueta-vega.png", RT + "medallon-castelldosrius.png", RT + "medallon-tupac-amaru.png", RT + "medallon-silueta-areche.png"
I_VIRREY, I_INTEND, I_JUEZ_R, I_MITA, I_DERRUMBE = P5 + "medallon-silueta-virrey.png", P5 + "medallon-silueta-intendente.png", P5 + "medallon-silueta-juez-residencia.png", P5 + "fig-mitayos.png", P5 + "derrumbe-3-polvo.png"
I_CORREG, I_CARGOS, I_CORONA, I_AZOGUE, I_PINA = RC + "casa-corregidor.png", RC + "bolsa-monedas-cargo.png", RC + "corona-real.png", RC + "frasco-azogue.png", RC + "plata-pina-cono.png"
I_BARRA, I_CONTRA, I_BOCA, I_NAVIO, I_QUIROZ = RC + "barra-plata.png", RC + "contrabando-barriles.png", RC + "bocamina.png", BARCO + "navio-frances.png", H1 + "medallon-quiroz-b.png"


def abajo_v(S, vid, ano, texto, iconos=(), fila=0, ancla="centro", desde=None):
    """Un rótulo bajo la línea del riel de cuadro mientras la cámara está dentro de la foto `vid` (desde que entra, o desde `desde`)."""
    v = next(x for x in S.vent if x["id"] == vid)
    S.rotulo_abajo(ano, texto, v["a"] if desde is None else desde, v["b"] + 0.3, iconos=list(iconos), fila=fila, ancla=ancla)
    return v


# ══════════ s00 · el mapa, Huancavelica, 1758: se abre el expediente ══════════
S = Esc("s00", "gancho: Huancavelica, 1758; se abre el expediente", 3,
        "de «llega un gobierno nuevo» a «el que llegó a limpiar es el acusado, y se abre un expediente para saber qué le pasó a cada uno»",
        "yuxtaposición: 30 000 pesos del interino junto a los 200 del trabajador libre. El episodio abre en el mapa del virreinato: se ubica Huancavelica, cae el medallón de Ulloa "
        "y la cámara entra una sola vez a la villa (nota 1)")
preg, mar, inte = S.A("Hasta qué nivel"), S.A("Ulloa era marino"), S.A("mandaba un gobernador interino")
gan, lib, resp, abre, anota = S.A("más de treinta mil pesos"), S.A("Con este caso"), S.A("Para responder esa pregunta"), S.A("aquí se abren varios expedientes"), S.A("vamos a anotar")
# nota 1: el mapa; el lugar se enciende con su nombre, el medallón de Ulloa cae a su lado, la pregunta va encima y recién después se entra a la villa
MAPA = P5 + "mapas/mapa-virreinato-peru.jpg"
LUG = [{"nombre": "HUANCAVELICA", "lon": -74.97, "lat": -12.79, "en": 0.4, "principal": True, "lado": "abajo", "sub": "LA MINA DE MERCURIO DEL REY"},
       {"nombre": "LIMA", "lon": -77.04, "lat": -12.05, "en": 1.5, "lado": "izq", "sub": "CAPITAL DEL VIRREINATO"}]          # solo lo que nombra la voz (y Lima, para ubicarse): el mapa no lleva fronteras
t_zoom = round(mar - 0.25, 2)
mapa, cam_mapa, t_mapa = PZ.apertura_mapa(LUG, "HUANCAVELICA", t_zoom, 2.3, encuadre=(-92.0, -25.0, -53.0, 4.25), imagen={"src": rec(MAPA), "tam": [3312, 2480]}, w_mapa=2400, en_pantalla=(1040, 600),
                                         titulo="VIRREINATO DEL PERÚ · 1758", t_medallon=S.A("Antonio de Ulloa") + 0.1,
                                         medallon={"src": RT + "medallon-ulloa.png", "rotulo": ["ANTONIO DE ULLOA", "GOBERNADOR · 1758-1764"], "w": 250, "dx": 430, "dy": -230, "lado": "abajo"},
                                         fuente_mapa=None)   # H3: la atribución (Natural Earth, sin fronteras) va a fuentes.md, no en pantalla
# la pregunta de la v6.2 (H1, 2026-12-05b): «¿Hasta qué nivel había llegado la corrupción durante el virreinato?», en negro total y letra grande (G), con los tiempos de la voz nueva
_p0, _p1 = round(S.A("Hasta qué nivel") - 0.3, 2), round(S.F("durante el virreinato") + 0.85, 2)
FIJAS0 = [c for c in EP.fijas("s00") if "Si los que debían" not in json.dumps(c, ensure_ascii=False) and not (c["tipo"] == "velo" and c.get("opacidad") == 0.85)]
FIJAS0 += [{"tipo": "velo", "color": "#0e0c0a", "w": 2400, "en": _p0, "dura": 0.6, "opacidad": 1, "fija": True, "sale": _p1},
           {"tipo": "texto", "texto": ["¿Hasta qué nivel había llegado la corrupción", "durante el virreinato?"], "x": 960, "y": 540, "w": 1700, "en": round(_p0 + 0.3, 2), "size": 96, "color": "papel",
            "fuente": "libro", "fija": True, "peso": "solemne", "dura": 0.8, "sale": _p1}]
S.encima += mapa + [dict(c, respaldo=True) if c["tipo"] != "velo" else dict(c, opacidad=1) for c in FIJAS0]
S.encima_camara = cam_mapa
S.sfx += [{"en": 0.4, "nombre": "tic", "volumen": 0.35}, {"en": round(S.A("Antonio de Ulloa") + 0.5, 2), "nombre": "golpe", "volumen": 0.35}]
hua = vivo("villa-huancavelica.jpg", w=2520, nivel=0.95, cielo=(0.0, 0.3), opacidad_nubes=0.28, sombras=(0.5, 0.85)) + [c for c in EP.lugar("s00", 0) if "obj-mercurio" in c.get("src", "") or "obj-barras" in c.get("src", "")]
# alineación (2026-12-07; composición B, un escalón de causa a efecto): el frasco en el tercio izquierdo y las barras en el derecho, apoyados en la MISMA
# línea de suelo (borde de abajo en 950; antes 960 y 935, un «casi»). Cada placa va sobre su objeto y en su eje; antes las dos placas se solapaban en x y
# «SIRVE PARA REFINAR LA PLATA» quedaba tan cerca de la placa del mercurio como de sus barras (no se sabía con cuál iba)
# El suelo es el del contorno VISIBLE (alfa > 40), no el de la caja: el PNG del frasco tiene ~68 px de aire transparente abajo y el de las barras ~12.
SUELO = 935


def _pie_visible(c):
    """Del centro de la capa al borde de abajo de lo que se ve, en px de la ventana."""
    from pathlib import Path as _P
    from PIL import Image
    im = Image.open(_P("public") / c["src"]).convert("RGBA")
    abajo = im.getchannel("A").point(lambda v: 255 if v > 40 else 0).getbbox()[3]
    k = c["w"] / im.width
    return (abajo - im.height / 2) * k


for _c in hua:
    if "obj-mercurio" in _c.get("src", ""):
        _c["x"], _c["y"] = 660, round(SUELO - _pie_visible(_c))
    elif "obj-barras" in _c.get("src", ""):
        _c["x"], _c["y"] = 1300, round(SUELO - _pie_visible(_c))
S.ventana("V_HUANCA", 1758, 460, "HUANCAVELICA · 1758", hua, ya=True, hasta=inte - 0.1, rot="1758")
abajo_v(S, "V_HUANCA", 1758, "HUANCAVELICA", [I_ULLOA, I_MERC])
adentro("V_HUANCA")
S.oculto.append([0, round(t_mapa + 0.3, 2)])     # sobre el mapa no hay riel: la cinta se tiende al salir de la villa
S.tiende = round(inte + 0.2, 2)
S.hito("h-ulloa-llega-1758", "mil setecientos cincuenta y ocho", barra=1.8)
cue = EP.lugar("s00", 1)
t_150 = max(c["en"] for c in cue if "150 VECES" in json.dumps(c, ensure_ascii=False))
# G3 (Gerson, 2026-12-05): la silueta del trabajador libre mira a la izquierda, hacia su barra (voltea=True)
# tanda 3 (§25.3): el trabajador libre de la mina, con su cobro (ciclo v7 «cobra», una vez), junto a la barra de sus 200 pesos
cue.append(PZ.figura("trabajador", 1790, 975, 300, S.A("Un trabajador libre"), semilla=2, cps=6, bucle=False, tramo="cobra", z=0.3, voltea=True))
# composición: C (Gerson, 2026-12-05; auditoría §4). El medallón, su placa y el «MÁS DE 150 VECES» comparten un solo eje (x = 410: la placa mide 611 px y así queda a ≥ 96 del borde); las tres cuentas
# no entregadas y las dos barras se corren 40 px a la derecha del eje para que el borde izquierdo de las barras caiga en el tercio 640 y el «150» no las pise.
for _c in cue:
    if "medallon-silueta-vega" in _c.get("src", "") or (_c.get("tipo") == "texto" and "150 VECES" in json.dumps(_c, ensure_ascii=False)):
        _c["x"] = 405
        if _c.get("tipo") == "texto":
            _c["w"], _c["alinea"], _c["x"], _c["respaldo"] = 710, "izquierda", 455, True
            # alineación (2026-12-07): «CÁLCULO NUESTRO: 30 000 ENTRE 200» no cabía en 710 px y el «200» caía solo en una tercera línea; ensanchar la cartela
            # empujaba las barras y su rótulo se salía del cuadro. «CÁLCULO NUESTRO» es la fuente del número: pasa a la referencia de la esquina (§24.8)
            _c["texto"], _c["ref"], _c["refTam"] = ["MÁS DE 150 VECES", "30 000 ENTRE 200"], "CÁLCULO NUESTRO", 17   # el «÷» de la imprenta se lee como guion a tamaño de pantalla      # «MÁS DE 150 VECES / CÁLCULO NUESTRO: 30 000 ÷ 200»: dos líneas, no tres; mismo borde izquierdo que la placa (100); más ancha que ella en ≥ 98 px, para que sus ejes no «casi» coincidan
    elif _c.get("tipo") == "barra":
        _c["x"], _c["w"] = 1290, 900      # borde izquierdo en 840 (≥ 24 px de la cartela del «150»); las dos barras conservan su proporción
    elif "obj-09-folio-sencillo" in _c.get("src", ""):
        _c["x"] += 40
S.ventana("V_CUENTAS", 1755, 520, "LAS CUENTAS DEL INTERINO", cue, "mandaba un gobernador interino", max(lib - 0.5, t_150 + 3.0), empuje=EMPUJE_SUAVE, rot="1755-1758")
abajo_v(S, "V_CUENTAS", 1755, "EL INTERINO", [I_VEGA], ancla="izq")          # Vega, gobernador interino 1755-1758 (Q, pp. 84-85)
abajo_v(S, "V_CUENTAS", 1758, "HUANCAVELICA", [I_ULLOA, I_MERC], ancla="der")
S.hito("h-vega-1755", "mandaba un gobernador interino", barra=1.2)
# mascota 1 (escalón 1): el cuervo llega volando desde la derecha (mirando hacia donde va: nota 2), aterriza, ladea la cabeza y se lleva UNA moneda
cx, cy = dentro("V_CUENTAS", 1560, 800)
S.mascota(1, 1, "el cuervo llega volando al pie de la barra de «más de 30 000 pesos», ladea la cabeza y se lleva una moneda", "cuervo",
          PZ.vuelo(cx + 250, cy - 170, cx, cy, gan + 0.9, 1.1, "ladeado", alto=56) + [{"en": gan + 2.8, "x": cx, "y": cy, "pose": "picotea-moneda"},
          {"en": gan + 3.5, "dura": 1.3, "x": cx + 300, "y": cy - 200, "pose": "vuela-moneda"}], alto=56, z=40, sale=gan + 4.9)
S.sfx += [{"en": round(gan + 2.9, 2), "nombre": "tic", "volumen": 0.3}, {"en": round(gan + 3.5, 2), "nombre": "monedas", "volumen": 0.2, "dura": 0.6}]
# el libro y su autor, en la franja de abajo
S.pz("QUIROZ", "foto", 1755, -640, YP + 10, 180, "Alfonso Quiroz", src=QUIROZ, origen=1024, pie="QUIROZ", rot=1.5)
S.pz("LIBRO", "ficha", 1755, -640, 910, 350, "Historia de la corrupción en el Perú", titulo="«HISTORIA DE LA CORRUPCIÓN EN EL PERÚ»", texto="ALFONSO W. QUIROZ · HISTORIADOR · 2013", tam=26, rot=-1)   # H7 (Gerson, 2026-12-05b): sin «el capítulo 1 empieza en Huancavelica»
# nota 3: cuando la voz dice «para responder esa pregunta», la pregunta está a cuadro, grande y en foco
S.pz("PREG", "ficha", 1758, -330, 880, 500, "Para responder esa pregunta", desfase=0.0, titulo="¿HASTA QUÉ NIVEL HABÍA LLEGADO LA CORRUPCIÓN?", texto="DURANTE EL VIRREINATO", sub="LA PREGUNTA DEL EXPEDIENTE",
     tam=32, filete="#b3261e", rot=-1.5)
S.plano(resp - 0.1, ["PREG"], emax=1.3, dura=0.9, motivo="«para responder esa pregunta»: la pregunta, sola y en foco (nota 3)")
# nota 6: Ulloa todavía no lleva sello; se lo ponen el virrey y el fiscal en la ESC 6
S.pz("ULLOA", "foto", 1758, 60, YP, 210, "aquí se abren varios expedientes", desfase=0.3, src=RT + "medallon-ulloa.png", pie="ULLOA", bando="denuncio", rot=-1.5)
S.pz("VEGA", "foto", 1755, 60, YP, 200, "aquí se abren varios expedientes", desfase=0.45, src=RT + "medallon-silueta-vega.png", pie="VEGA", bando="investigado", segun="SEGÚN ULLOA", rot=2,
     motivo="el interino ya fue nombrado; se clava cuando se abre el expediente")
# H2 (Gerson, 2026-12-05b): «aquí se abren varios expedientes»: se ve que son varios (legajos apilados) y el de Vega va primero
LEG = RC + "legajo-secuestro.png"
S.pz("LEG1", "recorte", 1755, -120, YP + 190, 150, "varios expedientes", desfase=0.0, src=rec(LEG), prop=prop(LEG), rot=-6, desde=[-200, 0],
     motivo="el primero de los varios expedientes: el de Vega")
S.pz("LEG2", "recorte", 1755, -20, YP + 215, 150, "varios expedientes", desfase=0.3, src=rec(LEG), prop=prop(LEG), rot=4, desde=[-200, 0])
S.pz("LEG3", "recorte", 1755, 80, YP + 240, 150, "varios expedientes", desfase=0.6, src=rec(LEG), prop=prop(LEG), rot=-2, desde=[-200, 0], motivo="el tercer legajo cae con la palabra «expedientes», que la voz dice al final de la frase")
S.plano(abre + 0.2, ["PREG", "ULLOA", "VEGA", "LEG1", "LEG2", "LEG3"], emax=0.95, dura=1.4, peso="solemne", motivo="«aquí se abren varios expedientes»: los retratos y los legajos apilados")
# G4 (Gerson, 2026-12-05): las tres preguntas NO van en un acta vacía (guiones sin respuesta = error). Van en pantalla oscura, con letras grandes,
# cuando la voz las dice: cada una entra con su palabra y todas se van juntas poco después de «qué le pasó». Fija en pantalla (encima de todo).
PREGUNTAS_EXPEDIENTE = [("¿Qué hizo?", "qué hizo"), ("¿Cuánto dinero se llevó?", "cuánto dinero se llevó"), ("¿Qué le pasó?", "qué le pasó")]   # una sola lista: si se saca una, se saca de la voz y de aquí
_q0 = S.A(PREGUNTAS_EXPEDIENTE[0][1])
_negro_a, _negro_b = round(_q0 - 0.45, 2), round(max(S.F(PREGUNTAS_EXPEDIENTE[-1][1]) + 0.35, S.A(PREGUNTAS_EXPEDIENTE[-1][1]) + 2.05), 2)   # cada pregunta se lee 2 s como mínimo (regla del constructor)
S.encima += [{"tipo": "velo", "color": "#0b0a09", "x": 960, "y": 540, "en": _negro_a, "sale": _negro_b, "entra": "aparece", "dura": 0.4, "fija": True, "opacidad": 1}]
for _i, (_txt, _anc) in enumerate(PREGUNTAS_EXPEDIENTE):
    S.encima.append({"tipo": "texto", "texto": _txt, "x": 960, "y": 330 + 210 * _i, "w": 1700, "size": 120, "color": "papel", "fuente": "titulo", "fija": True, "en": round(S.A(_anc) - 0.05, 2), "sale": _negro_b,
                     "entra": "crece", "dura": 0.5, "peso": "solemne"})
# lo que se clava en el corcho mientras dura el negro espera a que se vaya
anota = _negro_b
S.fl("ULLOA", "VEGA", "denuncia", "LO DENUNCIA", "El primero es el de Vega", en=round(max(_negro_b + 0.1, S.A("El primero es el de Vega") + 0.05), 2), curva=0.06, lado=1, motivo="espera a que se vaya la pantalla oscura de las tres preguntas (G4)")
S.expresion("ULLOA", "firme"); S.expresion("VEGA", "aferra-papeles")      # §25.1: las caras cambian con la voz
S.expresion("ULLOA", "senala", "Qué hizo: según Ulloa"); S.expresion("VEGA", "se-niega", "Qué hizo: según Ulloa", en=round(S.A("Qué hizo: según Ulloa") + 0.5, 2))
# H2: el acta de Vega se llena campo por campo al ritmo de la voz (frases 15 a 17 de la v6.2): qué hizo (mina; mercurio), cuánto dinero se llevó, qué le pasó (el libro no lo cuenta)
t_ac, t_h1, t_h2 = S.A("El primero es el de Vega"), S.A("Qué hizo: según Ulloa"), S.A("y la venta del mercurio")
t_pj, t_pa = S.A("Cuánto dinero se llevó: más de"), S.A("Qué le pasó: el libro no lo cuenta")
f_pa = S.F("el libro no lo cuenta")
t_ac = max(t_ac + 0.5, _negro_b + 0.15)
S.acta(t_ac, "investigado", "EP. 1 · SEGÚN ULLOA", RT + "medallon-silueta-vega.png", [("NOMBRE", "PABLO DE LA VEGA Y BÁRCENA"), ("CARGO Y AÑOS", "GOBERNADOR INTERINO · 1755-1758"),
       ("QUÉ HIZO · LA MINA", "LA EXPLOTÓ SIN CUIDAR QUE SE DERRUMBARA"), ("QUÉ HIZO · EL MERCURIO", "SU VENTA SE VOLVIÓ UN NEGOCIO PRIVADO"),
       ("CUÁNTO DINERO SE LLEVÓ", "MÁS DE 30 000 PESOS AL AÑO · SEGÚN ULLOA"), ("QUÉ LE PASÓ", "EL LIBRO NO LO CUENTA"), ("FUENTE", "Q, P. 85")], sello=("SIN DATO EN EL LIBRO", "hueco"))
_a = S.actas[-1]
for _c, _t in zip(_a["campos"], [t_ac + 0.2, t_ac + 0.8, t_h1 + 0.1, t_h2 + 0.1, t_pj + 0.1, t_pa + 0.1, t_pa + 0.1]):
    _c["en"] = round(_t, 2)
_a["cps"] = 34
_a["sello"]["en"] = round(t_pa + 1.0, 2)                     # cae con «lo cuenta»
_a["hasta"] = round(f_pa + 0.85, 2)
S.cruces[-1]["en"] = round(_a["hasta"] - 0.5, 2)
S.sfx[-1]["en"] = round(_a["hasta"] - 0.25, 2)
for _x in S.sfx:
    if _x.get("nombre") == "sello":
        _x["en"] = round(_a["sello"]["en"] + 0.3, 2)
# H2: lo que el libro sí cuenta, y responde «hasta qué nivel»: las más altas autoridades recibían barras de plata de regalo. Una ventana: la plata sube de abajo hacia ellas.
t_si, t_alt, t_reg, t_bar, t_san = S.A("Sí cuenta por qué"), S.A("las más altas autoridades"), S.A("de regalo"), S.A("barras de plata"), S.A("el día de su santo")
RG = [c for c in base(EP.lugar("s01", 1))]
# alineación (2026-12-07): el par de autoridades se corre 50 px a la izquierda para que su título (centrado en el eje del par) no pase del margen 1824; el cajón
# llega a x = 940 (antes 1130 pisaba el medallón del virrey) y sus dos rótulos van apilados debajo, en el mismo eje: el de las barras dejaba de estar al pie del
# cajón cuando este se iba y quedaba solo en la esquina, bajo el borde de 1040
X_VIR, X_JUEZ, X_CAJ = 1330, 1640, 940
RG += [capa_img(SIL["virrey"], X_VIR, 470, 250, t_alt, entra="crece", peso="ligero", dura=0.45), capa_img(SIL["juez"], X_JUEZ, 470, 250, t_alt + 0.25, entra="crece", peso="ligero", dura=0.45),
       Tx("LAS MÁS ALTAS AUTORIDADES", (X_VIR + X_JUEZ) / 2, 280, t_alt + 0.1, 40, w=900, respaldoAlfa=0.86),
       {"tipo": "flecha", "puntos": [[500, 800], [700, 710], [900, 630]], "color": "#f3d58a", "grosor": 7, "punta": True, "en": round(t_reg, 2), "dura": 1.0, "peso": "pesado"},
       capa_img(rec(RC + "cajon-barras-plata.png"), 400, 860, 380, t_reg, entra="cae", mueve=[{"en": round(t_bar + 0.4, 2), "dura": 2.8, "x": X_CAJ, "y": 600, "peso": "solemne"}]),
       Tx("REGALO: BARRAS DE PLATA", X_CAJ, 830, t_bar, 36, w=700, respaldoAlfa=0.86),
       Tx("EL DÍA DE SU SANTO", X_CAJ, 895, t_san, 36, w=700, respaldoAlfa=0.86),
       Tx("Q, P. 85", 1700, 1000, t_alt + 0.5, 24, color="ocre", fuente="mono", w=300, respaldo=False)]
S.ventana("V_REGALOS", 1758, -150, "REGALOS A LAS ALTAS AUTORIDADES", RG, "Sí cuenta por qué", round(S.F("el día de su santo") + 1.6, 2), rot="1755-1758")
# (antes «1750 · LOS REGALOS DE PLATA»: el año 1750 no está en el guion ni en fuentes.md para los regalos; Q, p. 85 los cuenta en el gobierno de Vega)
abajo_v(S, "V_REGALOS", 1755, "EL INTERINO", [I_VEGA], ancla="izq")
abajo_v(S, "V_REGALOS", 1758, "HUANCAVELICA", [I_ULLOA, I_MERC], ancla="der")
# mascota 2 (escalón 1): el gato entra caminando, se sienta junto a los legajos de los expedientes y los mira; nadie lo tapa (nota 4) y se queda hasta el final (nota 8)
ca = caja(EP.piezas["LEG1"][1])
gx, gy = ca[0] - ca[2] / 2 - 170, ca[1] + ca[3] / 2 - 30
tg = round(S.F("el día de su santo") + 2.0, 2)
S.mascota(2, 1, "el gato entra caminando, se sienta junto a los legajos de los expedientes y los mira", "gato", [{"en": tg, "x": gx - 330, "y": gy, "pose": "camina", "alto": 240, "opacidad": 0},
          {"en": tg + 0.05, "dura": 2.0, "x": gx, "y": gy, "pose": "camina", "opacidad": 1}, {"en": tg + 2.1, "x": gx, "y": gy, "pose": "sentado"}], alto=240, z=40, sale=S.fin - 0.25)
S.plano(S.fin - 3.0, ["VEGA", "ULLOA", "PREG", "LEG1", "V_REGALOS"], emax=0.9, dura=2.0, peso="solemne", motivo="cierra la escena: los expedientes abiertos y la primera respuesta (los regalos), con su tramo del riel a la vista")
S.rotulos = []
S.cierra()

# ══════════ s01 · el informe secreto ══════════
S = Esc("s01", "el informe secreto", 1, "de «la colonia era un orden» a «dos marinos del rey escribieron que el abuso empezaba en los que debían corregirlo»")
f3 = S.F("Pero llevaban además una orden aparte")
S.plano(0.6, ["ULLOA"], emax=1.3, motivo="«no era la primera vez que Ulloa…»: a su foto, antes de retroceder por el riel")
S.hito("h-mision-1735", "En mil setecientos treinta y cinco")
# G5 (Gerson, 2026-12-05): sin la cuenta «23 AÑOS» en la línea (estorbaba y no se entendía); cada fecha lleva, debajo de la línea, su lugar y un ícono (rotulo_abajo, más abajo)
# nota 7: el rey de 1735 tiene cara y nombre, una vez (Felipe V; guion-v5, «Los reyes»)
qui = cambia(EP.lugar("s01", 0), "medallon-silueta-rey", src=RT + "medallon-felipe-v.png", w=230, etiqueta=etq(["FELIPE V", "REY DE ESPAÑA · 1700-1746"], S.A("el rey Felipe Quinto") + 0.6))
qui.insert(2, nubes(190, 340))


def _c(capas, que):
    return next(c for c in capas if que in json.dumps(c, ensure_ascii=False))


# G6–G8 (Gerson, 2026-12-05): medallones de Felipe V, Ulloa y Juan a la MISMA altura (y = ROW) con sus nombres debajo, a la misma distancia; el fondo, partido en diagonal:
# a la izquierda el mapa del virreinato con Quito señalado, a la derecha la imagen de siempre con sus nubes; todo lo que se explica queda a la derecha, y los dos
# textos, centrados bajo los medallones de Ulloa y Juan. «Medir la forma de la Tierra…» sigue en tinta negra (la cartela oscura); «Orden aparte…» pasa a texto negro sin cartela.
ROW, X_REY, X_ULLOA, X_JUAN = 410, 360, 1205, 1627   # X_REY 360: el borde de su placa queda en ~125 (el empuje de cámara corre los bordes ~20 px hacia afuera)
CX = (X_ULLOA + X_JUAN) / 2
rey, ull, jj, cua, orden = _c(qui, "medallon-felipe-v"), _c(qui, "medallon-ulloa"), _c(qui, "medallon-jorge-juan"), _c(qui, "obj-cuadrante"), _c(qui, "ORDEN APARTE")
rey.update(x=X_REY, y=ROW)
ull.update(x=X_ULLOA, y=ROW)
jj.update(x=X_JUAN, y=ROW)
jj["etiqueta"]["lado"] = "abajo"
t_medir, t_orden = cua["etiqueta"]["en"], orden["en"]
cua.pop("etiqueta")
cua.update(x=985, y=735, w=220)     # H3: sale del mapa (tapaba Lima y Huancavelica)
qui.remove(orden)
qui += [Tx(["Medir la forma de la Tierra", "con científicos franceses"], X_JUAN + 158 - 316, 770, t_medir, 32, w=700, fuente="libro", respaldoAlfa=0.86, sale=round(t_orden - 0.2, 2)),
        Tx(["Orden aparte:", "informar al rey sobre", "los lugares y su gente"], X_JUAN + 158 - 200, 915, t_orden, 32, w=400, alinea="derecha", fuente="libro", respaldoAlfa=0.86)]   # con cartela: sin ella, tinta sobre el paisaje daba 2,2:1 (auditoría tipográfica 2026-12-08)
# el mapa (H3, Gerson 2026-12-05b): el mismo mapa ilustrado, ahora en un encuadre donde caben QUITO, LIMA y HUANCAVELICA para comparar las distancias, y sin el pie de la atribución
# (va a fuentes.md). El cuadro es la hoja entera (3312 × 2480 px, equirrectangular −92…−53° y 4,25…−25°) a K px por px de la hoja.
K = 0.62
MAPA_W, MAPA_H = round(3312 * K), round(2480 * K)
OESTE, NORTE, DLON, DLAT = -92.0, 4.25, 39.0, 29.25


def en_mapa(lon, lat, ox, oy, lon0=-78.51, lat0=-0.19):
    """Dónde cae (lon, lat) en el cuadro si Quito (lon0, lat0) cae en (ox, oy)."""
    return round(ox + (lon - lon0) / DLON * MAPA_W), round(oy + (lat0 - lat) / DLAT * MAPA_H)


QX, QY = 560, 235
LIM = en_mapa(-77.04, -12.05, QX, QY)
HUA = en_mapa(-74.97, -12.79, QX, QY)
mx, my = QX + (0.5 - (-78.51 - OESTE) / DLON) * MAPA_W, QY + (0.5 - (NORTE + 0.19) / DLAT) * MAPA_H
izq0, arr0 = mx - MAPA_W / 2, my - MAPA_H / 2
BORDE = [(1258, -20), (792, 1100)]                            # la diagonal: arriba a la derecha → abajo a la izquierda
poli = [(-60, -20), BORDE[0], BORDE[1], (-60, 1100)]
mapa_q = {"tipo": "imagen", "src": MAPA, "x": round(mx), "y": round(my), "w": MAPA_W, "en": 0, "entra": "corte", "sombra": False, "z": -0.2, "ajuste": {"brillo": 0.96, "contraste": 1.0, "saturacion": 0.95, "tono": 0, "sepia": 0},
          "poligono": [[round((px - izq0) / MAPA_W * 100, 2), round((py - arr0) / MAPA_H * 100, 2)] for px, py in poli]}
i_volcan = qui.index(_c(qui, "quito-volcan"))
qui.insert(i_volcan + 1, mapa_q)
t_rey = rey["en"]
t_lima, t_hua = t_rey + 0.5, t_rey + 1.0
TINTA_MAPA = "#3a2c1e"
# composición: C (masa a la izquierda con el mapa, el par Ulloa–Juan a la derecha). Los topónimos son parte del mapa, no rótulos (toponimo=True; Gerson 2026-12-05), pero igual salen con fundido
# cuando ya están los tres retratos (hoja 2: los tres nombres + lo que se explica); «MEDIR LA FORMA…» sale cuando entra la orden aparte.
t_ull, t_top = ull["en"], round(jj["en"] + 0.8, 2)
qui += [{"tipo": "flecha", "puntos": [list(BORDE[0]), list(BORDE[1])], "color": "#efe6d2", "grosor": 5, "punta": False, "en": 0.05, "dura": 0.01, "entra": "corte"},
        # los tres lugares: punto y rótulo (el punto es un círculo de tinta; Huancavelica, en rojo como en el mapa de la apertura)
        Tx("●", QX, QY, t_rey - 0.1, 44, color=TINTA_MAPA, w=80, respaldo=False, halo="#e9ddb9"), Tx("QUITO", QX + 105, QY, t_rey - 0.1, 26, w=170, respaldoAlfa=0.86, sale=t_top, toponimo=True),
        Tx("●", LIM[0], LIM[1], t_lima, 44, color=TINTA_MAPA, w=80, respaldo=False, halo="#e9ddb9"), Tx("LIMA", LIM[0] - 100, LIM[1] - 4, t_lima, 26, w=130, respaldoAlfa=0.86, sale=t_top, toponimo=True),
        Tx("●", HUA[0], HUA[1], t_hua, 44, color="#b3261e", w=80, respaldo=False, halo="#e9ddb9"), Tx("HUANCAVELICA", HUA[0] - 76, HUA[1] + 58, t_hua, 26, w=300, respaldoAlfa=0.86, sale=t_top, toponimo=True),
        Tx("VIRREINATO DEL PERÚ", 412, 700, t_rey - 0.1, 26, w=420, respaldoAlfa=0.86, sale=round(t_rey + 2.4, 2), toponimo=True)]
S.ventana("V_QUITO", 1735, 420, "QUITO · 1735", qui, "el rey Felipe Quinto", f3 + 0.3, empuje=EMPUJE_SUAVE)
S.pz("JJ", "foto", 1735, -60, YP, 200, "Jorge Juan", src=RT + "medallon-jorge-juan.png", pie="JORGE JUAN", bando="denuncio", rot=-2)
# H4 (Gerson, 2026-12-05b): el regreso de 1744 ya tiene voz (s01, frases 5 a 8; Q, pp. 65-66): barcos separados, Juan llega sin problemas, la marina británica captura el barco de Ulloa y él
# echa al mar los papeles secretos, y en Londres la Royal Society lo hace miembro (vuelve a España en julio de 1746). Cada cosa entra con su frase.
S.hito("h-viaje-1736", "En mil setecientos cuarenta y cuatro", barra=2.6, etiqueta=False)
S.hito("h-papeles-1744", "volvieron a España en barcos separados")
NAVJ, NAVU, PLG = BARCO + "fragata-de-popa.png", BARCO + "navio-frances.png", RC + "pliego-lacrado.png"      # sin bandera: el libro no dice de qué país era el barco de Juan; el de Ulloa era francés (Q, p. 65)
S.pz("OCT44", "tira", 1744, 69, 470, 420, "barcos separados", desfase=0.2, texto="OCTUBRE DE 1744 · BARCOS SEPARADOS", sub="Q, P. 65", tam=26, rot=-1)
S.pz("NAVJ", "recorte", 1744, -150, 650, 170, "barcos separados", desfase=0.4, src=rec(NAVJ, RC + "pluma-tintero.png"), prop=prop(NAVJ), desde=[-260, 0])
S.pz("NAVU", "recorte", 1744, 150, 700, 240, "barcos separados", desfase=0.5, src=rec(NAVU, NAVJ), prop=prop(NAVU), desde=[260, 0])
S.pz("JJ44", "foto", 1744, -140, 960, 150, "Juan llegó sin problemas", desfase=0.1, src=RT + "medallon-jorge-juan.png", pie="JUAN", bando="denuncio", rot=2, cam=False)
S.pz("LLEGO", "tira", 1744, -43, 1180, 380, "Juan llegó sin problemas", desfase=0.3, texto="LLEGÓ SIN PROBLEMAS", tam=26, rot=1, cam=False)
S.pz("CAPT", "tira", 1744, 450, 1100, 520, "La marina británica capturó el barco de Ulloa", desfase=0.2, texto=["Capturado por la Marina británica", "el barco francés de Ulloa"], tam=26, rot=-1, cam=False)
# auditoría de dirección del piso (2026-12-08): la toma automática juntaba a Juan, LLEGO y CAPT con la cinta arriba y no pasaba de 0,76
# (LLEGO a 21 px). Una sola toma sin la cinta, a 0,9 (lo que deja el ancho del grupo), con OCT44 justo bajo el riel de cuadro y las etiquetas de 1735 y 1744 fuera de cuadro: el título del viaje, los dos barcos y sus dos destinos, y la foto de Jorge Juan (su cara cambia a «secreto»)
toma_lectura(S, S.A("Juan llegó sin problemas") - 0.75, ["LLEGO", "CAPT", "JJ44", "NAVJ", "NAVU", "OCT44", "JJ"], cinta=False, arriba=110,
             motivo="«Juan llegó sin problemas»: los dos barcos y sus dos destinos, y Jorge Juan, que guarda el secreto; la cinta sale y queda el riel de cuadro")
S.pz("PAPELES", "recorte", 1744, 90, 780, 110, "echó al mar los papeles secretos", desfase=0.1, src=rec(PLG, RC + "pluma-tintero.png"), prop=prop(PLG), rot=-8, desde=[0, -180])
S.pz("MAR44", "tira", 1744, 210, 1310, 480, "echó al mar los papeles secretos", desfase=0.3, texto="Echó al mar los papeles secretos", tam=26, rot=1)
S.pz("LOND", "tira", 1746, 300, 280, 480, "la Royal Society", desfase=0.2, texto=["Londres · la Royal Society", "lo hace miembro"], tam=26, rot=-1, cam=False)
S.pz("REG46", "tira", 1746, -10, 900, 380, "lo hizo miembro", desfase=0.2, texto="VUELVE A ESPAÑA EN 1746", sub="Q, P. 66", tam=26, rot=1, refTam=17, cam=False)
# auditoría de dirección del piso (2026-12-08): dos tomas automáticas iguales (0,72, la segunda no se movía) dejaban LOND y REG46 a 20 px.
# Una sola, con la cinta, sobre las dos: Londres y la vuelta. Corrida 300 px a la derecha: la etiqueta de Vega (1755, lo que viene) quedaba cortada
# a media palabra en el borde y ahora queda fuera; a la izquierda asoma un borde de la de 1735, junto a la foto de Quito, que ya pasó.
# A los 45 s la cámara ya se va a COAUTORES
toma_lectura(S, S.A("la Royal Society") - 0.75, ["LOND", "REG46"], corre=300, motivo="«la Royal Society… lo hizo miembro»: Londres y la vuelta a España, juntas")
S.hito("h-discurso-1749", "En mil setecientos cuarenta y nueve")
dis = EP.lugar("s01", 1)
# G11 (regla de Gerson, 2026-12-05): la frase importante va una sola vez, a pantalla completa, sobre negro y en grande; ya no se repite en la mesa
cita = [_c(dis, "«Empieza el abuso"), _c(dis, "SEGÚN Q, P. 72")]
for c in cita:
    dis.remove(c)
t_c0 = round(S.A("Empieza el abuso") - 0.15, 2)
t_c1 = round(max(S.F("corregirlo") + 0.35, t_c0 + 3.9), 2)      # I2/H5: al menos 3,9 s para leerla (la voz la dice en ~3,6 s)
S.encima += [{"tipo": "velo", "color": "#0b0a09", "x": 960, "y": 540, "en": t_c0, "sale": t_c1, "entra": "aparece", "dura": 0.3, "fija": True, "opacidad": 1},
             {"tipo": "texto", "texto": ["«Empieza el abuso del Perú", "desde aquellos que debieran corregirlo»"], "x": 960, "y": 470, "w": 1800, "size": 106, "color": "papel", "fuente": "libro", "fija": True, "negrita": True,
              "en": round(t_c0 + 0.2, 2), "sale": t_c1, "clase": "cita"},   # H5: sin subrayado rojo; en negrita y un 10 % más grande (96 → 106 px)
             {"tipo": "texto", "texto": "ULLOA Y JUAN, SEGÚN Q, P. 72", "x": 960, "y": 700, "w": 1200, "size": 34, "color": "ocre", "fuente": "mono", "fija": True, "en": round(t_c0 + 0.9, 2), "sale": t_c1, "clase": "fuente"}]
# G10: la recreación del «Discurso y reflexiones políticas», ordenada: el título CENTRADO dentro de la cartela del libro (a la altura de su centro) y los autores FUERA de la
# cartela, debajo. G12: el medallón del virrey, a la altura del Discurso, con su texto centrado debajo. G13: Quiroz a la derecha, y «texto fundador» más arriba con una flecha al libro.
ROW2 = 560
lib = _c(dis, "libro-manuscrito")
lib.update(x=470, y=ROW2)
for h in lib["hijos"]:
    if isinstance(h["texto"], list):
        h.update(y=190, size=30)
    else:
        h.update(y=296, size=18)
_c(dis, "pluma-tintero").update(x=300, y=300)
dis.remove(_c(dis, "sello-lacre"))     # H6 (Gerson, 2026-12-05b): sin el sello de lacre que flotaba junto al Discurso
vir = _c(dis, "medallon-silueta-virrey")
vir.update(x=1010, y=ROW2)
vir["etiqueta"]["lado"] = "abajo"
qz = _c(dis, "medallon-quiroz-b")
qz.update(x=1580, y=ROW2)
tf = {"en": round(S.A("un texto fundador"), 2)}      # entra cuando la voz lo dice (frase 12) y se queda hasta que sale la ventana
dis += [Tx(["Texto fundador de la tradición anticorrupción", "según Quiroz"], 1450, 335, tf["en"], 30, w=900, fuente="libro", respaldoAlfa=0.86),
        {"tipo": "flecha", "puntos": [[1000, 340], [820, 330], [690, 430]], "color": "#f3d58a", "grosor": 6, "punta": True, "en": round(tf["en"] + 0.3, 2), "dura": 0.8, "peso": "pesado"}]
S.ventana("V_DISCURSO", 1749, -420, "EL INFORME SECRETO · 1749", dis, "un informe secreto", S.A("Para ese abuso") + 0.3)      # I1: la foto se cierra antes de «corruptela»: la cámara sale al riel y viaja a 1729
# G5/G9: la línea de arriba, clara: años arriba (el cursor lleva solo su año) y, DEBAJO de la línea, el lugar o el hecho de cada fecha con un ícono chico
_fin_rotulos = round(S.F("Antes de volver a Huancavelica") + 4.0, 2)
S.rotulo_abajo(1758, "HUANCAVELICA", S.A("Antonio de Ulloa") if False else 5.6, _fin_rotulos, iconos=[I_ULLOA, I_MERC], fila=0, ancla="der")
S.rotulo_abajo(1735, "QUITO", f3 - 5.0 if False else 8.0, _fin_rotulos, iconos=[I_QUITO], fila=0, ancla="izq")
S.rotulo_abajo(1749, "EL INFORME SECRETO", S.A("un informe secreto"), _fin_rotulos, iconos=[I_LIBRO], fila=1, ancla="centro")
_vd = next(x for x in S.vent if x["id"] == "V_DISCURSO")
S.olvida(1744, _vd["a"] - 0.3)                 # en la foto del Discurso, el 1744 (los barcos) es un año suelto: sale
S.marca(1758, _vd["a"] - 0.2, _vd["b"] + 0.3)  # y el 1758 vuelve como pestaña, para que «Huancavelica» cuelgue de su año
S.expresion("JJ", "neutral"); S.expresion("JJ", "secreto", "Juan llegó sin problemas")
S.pz("COAUTORES", "tira", 1749, 250, YP + 30, 300, "escribieron un informe secreto", desfase=0.5, texto="ULLOA Y JUAN · COAUTORES, 1749", sub="Q, P. 60; P. 72", tam=28, refTam=22)
# I1 (Gerson, 2026-12-05): la palabra y su año van con la voz nueva. Con «Para ese abuso, la época ya tenía una palabra: corruptela» la cámara viaja por el riel a 1729 y la ficha
# CORRUPTELA entra con la palabra; con «El diccionario de mil setecientos veintinueve» sale el hito del año, y la definición (Q, p. 76, n. 39) se lee mientras la voz la dice.
S.plano(S.A("tenía una palabra") - 0.2, ["CORRUPTELA"], emax=1.0, dura=1.2, ano=1729, motivo="«la época ya tenía una palabra»: el riel viaja a 1729, el año del diccionario")
S.hito("h-corruptela-1729", "El diccionario de mil setecientos veintinueve")
S.pz("CORRUPTELA", "ficha", 1729, 180, YP + 40, 470, "tenía una palabra", desfase=0.5, titulo="CORRUPTELA", texto=["«MALA COSTUMBRE, O ABUSO, INTRODUCIDO CONTRA LA LEY»"],
     sub="DICCIONARIO DE AUTORIDADES, 1729 · Q, P. 76, N. 39", tam=30, refTam=24, filete="#b3261e", rot=1.5, motivo="la palabra entra cuando la voz la dice; la definición, en la frase siguiente")
# mascota 3 (escalón 1): el gato llega caminando junto a la definición, se come el pescado a escondidas, queda satisfecho y no se va de golpe (nota 8): se queda y se desvanece con la escena
tc = round(S.F("introducido contra la ley") - 0.4, 2)
gx, gy = EP.x(1729) - 190, YP + 90
S.mascota(3, 1, "el gato llega caminando junto a «corruptela», se come el pescado a escondidas y queda satisfecho", "gato", [
    {"en": tc, "x": gx - 420, "y": gy, "pose": "camina", "alto": 250, "opacidad": 0}, {"en": tc + 0.05, "dura": 1.7, "x": gx, "y": gy, "pose": "camina", "opacidad": 1},
    {"en": tc + 1.8, "x": gx, "y": gy, "pose": "pescado-escondido"}, {"en": tc + 3.0, "x": gx, "y": gy, "pose": "comiendo"}, {"en": tc + 4.8, "x": gx, "y": gy, "pose": "satisfecho"}], alto=250, z=34, sale=S.fin - 0.25)
S.rotulos = [r for r in EP.rotulos("s01") if "QUIROZ · HISTORIADOR" not in json.dumps(r, ensure_ascii=False) and "TEXTO FUNDADOR" not in json.dumps(r, ensure_ascii=False)]    # Quiroz ya fue presentado en la ESC 0 (§20.1)
S.cierra()

# ══════════ s02 · cargos en venta; la palabra del episodio ══════════
S = Esc("s02", "cargos en venta", 3, "de «el rey nombraba a sus funcionarios» a «la Corona les vendía el cargo para pagar sus guerras»")
can, abo, pre, ent = S.A("Se llegó a vender"), S.A("Esa práctica se abolió"), S.A("Para lo que el virrey ganaba"), S.A("Entonces, la Corona vendía")
S.hito("h-venta-1633", "desde mil seiscientos treinta y tres", barra=7.0)
# nota 9: Felipe IV, con cara y nombre, sobre 1633. Nota 10: el comprador sube y la definición baja a su renglón: ya no se tocan.
# nota 12: «para pagar sus guerras en Europa» deja de ser una caja de texto: es un recorte con dos palabras
rem = [c for c in EP.lugar("s02", 0) if c["tipo"] != "regla" and "GUERRAS" not in json.dumps(c, ensure_ascii=False)]
cambia(rem, "medallon-silueta-rey", src=RT + "medallon-felipe-iv.png", w=250, x=480, y=360, en=round(S.A("en el reinado de Felipe Cuarto"), 2), etiqueta=etq(["FELIPE IV", "REY DE ESPAÑA · 1621-1665"], S.A("en el reinado de Felipe Cuarto") + 0.4))
rem = a_figura(rem, "comprador-a-toma-folio", "comprador-1633", 730, 432, x=1523, semilla=1, cps=8, bucle=False)     # §25.3: el criollo rico paga por el cargo (una vez)
cambia(rem, "CARGO VENAL", x=1100, y=930, w=1000, respaldo=True, respaldoAlfa=0.86, texto=["Cargo venal:", "un cargo que se pagaba para obtenerlo"], fuente="libro")   # es una definición: con cartela, que las vetas no crucen las letras (auditoría tipográfica 2026-12-08)
# composición: B (Gerson, 2026-12-05): Felipe IV → los cargos → los criollos ricos, con pasos iguales (x 480 · 1000 · 1520; y 360 · 440 · 514 de centro) y cada placa centrada bajo su pieza, dentro de x 96–1824;
# «cargo venal» un poco a la derecha (borde izquierdo en el tercio 640) y la guerra, abajo a la izquierda, con su rótulo debajo (Gerson, 2026-12-05).
_f = [c for c in rem if "obj-09-folio-sencillo" in c.get("src", "")]
for _c, _x in zip(_f, (850, 1150)):
    _c["x"], _c["y"] = _x, 440
rem.append(Im(RC + "guerra-europa.png", 432, 721, 300, S.A("para pagar sus guerras"), piso=True, z=0.3, etiqueta=etq(["PARA FINANCIAR GUERRAS", "EN EUROPA"], S.A("para pagar sus guerras") + 0.3, "abajo", 26)))      # I9 (Gerson, 2026-12-05): el rótulo va bajo la imagen de la guerra (Q, p. 70)
S.ventana("V_REMATE", 1633, 430, "SE VENDEN CARGOS · DESDE 1633", rem, "desde mil seiscientos treinta y tres", can - 0.3, empuje=EMPUJE_SUAVE, rot="1633")
_v = abajo_v(S, "V_REMATE", 1633, "SE VENDEN CARGOS", [I_CARGOS])                     # Q, p. 70 (según Ulloa y Juan)
abajo_v(S, "V_REMATE", 1749, "EL INFORME SECRETO", [I_LIBRO])                         # «según Ulloa y Juan»: su informe de 1749 (Q, p. 60; p. 72)
S.olvida(1729, 0.0)                  # la palabra de 1729 ya se explicó en el corcho
S.pz("LLAVE", "recorte", 1633, 70, YP - 10, 190, tras="h-venta-1633", desfase=0.5, src=RC + "llave-caja-real.png", z=120, rot=-8, cam=False)
S.hito("h-oidor-1687", "hasta el de juez")
S.hito("h-canete-1690", "el conde de Cañete", barra=1.0)
# tanda 4 (§26): la equivalencia en soles de hoy, solo en pantalla, subordinada a «250 000 PESOS» y en el respiro de «Murió antes de llegar a
# Lima» (la frase de la cifra no deja respiro). Es la primera del episodio: lleva la nota larga (la ESC 0 no tiene sitio: revision, tanda 4)
can2 = EP.lugar("s02", 1) + [S.equivale(None, "≈ 25 MILLONES DE SOLES DE HOY*", "el conde de Cañete lo compró", nota="larga", x=500, y=1000, ancla="Murió antes de llegar a Lima")]
cambia(can2, "MURIÓ ANTES DE LLEGAR", texto="Murió antes de llegar a Lima", fuente="libro")   # frase en caja baja (bloque 4)
S.ventana("V_CANETE", 1690, 430, "EL CARGO DE VIRREY, EN VENTA", can2, "hasta el cargo de virrey", abo - 0.15, rot="DÉCADA DE 1690")
_v = abajo_v(S, "V_CANETE", 1690, "SE VENDE EL VIRREINATO", [I_VIRREY], ancla="der")   # Cañete, 250 000 pesos (Q, p. 71 y n. 25)
abajo_v(S, "V_CANETE", 1633, "SE VENDEN CARGOS", [I_CARGOS], ancla="izq")
S.olvida([1729, 1749], _v["a"] - 0.3)
S.marca(1633, _v["a"] - 0.2, _v["b"] + 0.3)
# mascota 4 (escalón 1; nota 11): el cuervo llega volando con su ciclo completo, aterriza junto al comprador que no llegó, se lleva la etiqueta del precio y sale volando
mur = S.F("Murió antes de llegar a Lima")
cx, cy = dentro("V_CANETE", 760, 640)
S.mascota(4, 1, "en la pausa de «murió antes de llegar a Lima», el cuervo aterriza junto al cargo vacante y se lleva la etiqueta del precio", "cuervo",
          PZ.vuelo(cx + 250, cy - 150, cx, cy, mur + 0.1, 1.0, "ladeado", alto=60) + [{"en": mur + 1.6, "x": cx, "y": cy, "pose": "etiqueta"}] + PZ.se_va(cx, cy, cx - 280, cy - 190, mur + 2.7, 1.3), alto=60, z=40)
S.hito("h-carta-1660", "una carta anónima de mil seiscientos sesenta")
S.hito("h-abolida-1812", "mil ochocientos doce")
# nota 12: una sola caja de texto en 1812; lo demás son recortes (guion-v5, «Rótulos definitivos»)
# (en 1812 la única caja de texto es la etiqueta del hito en el riel, «1812 · SE ABOLIÓ LA VENTA DE CARGOS»; la banda del riel ya dice 1633-1812)
fij2 = EP.fijas("s02")
for c in fij2:
    if "LA PALABRA DE QUIROZ" in json.dumps(c, ensure_ascii=False):
        c["sale"] = round(c["en"] + 2.3, 2)
S.encima += fij2
# I3 (Gerson, 2026-12-05): con «el que compraba un cargo también vendía» la cámara se queda en el plano de la carta de 1660; la ventana del cargo de virrey sale con «Esa práctica
# se abolió» y recién entonces viaja a 1812 (llega tras la frase, sin cortarla).
# I4: la cadena de la última frase es corona → «VENDE CARGOS» → el criollo comprador (el mismo de 1633) que se transforma en juez, cuadro a cuadro con fundido → flecha roja → monedas
# con la palabra CORRUPTELA. Sin silla ni bolsa (Gerson). El juez es el que vende y compra con el cargo: la corrupción es el negocio.
S.pz("PREMIO_DEF", "ficha", 1812, -700, 470, 520, "Para lo que el virrey ganaba", desfase=0.3, titulo="LO QUE EL VIRREY GANABA", texto="ILEGALMENTE, DESDE SU PUESTO", sub="Q, P. 122", tam=28, refTam=20, cam=False,
     motivo="llena el tramo entre la abolición y la palabra a pantalla completa: dice de qué se habla sin adelantar la palabra, que la voz dice después y llena la pantalla")
S.plano(abo + 4.45, ["CORONA", "CRIOLLO", "MONEDAS", "PREMIO_DEF"], emax=1.0, dura=1.1, ano=1812, motivo="viaje a 1812, donde se abolió la venta; ahí mismo, en el «entonces», se arma la cadena")
S.pz("CORONA", "recorte", 1812, -1290, 760, 190, "la Corona vendía los cargos", src=RC + "corona-real.png", prop=prop(RC + "corona-real.png"), z=60, rot=-3, cam=False)
_CRI = PZ.cuadros_figura("criollo-a-juez")
S.pz("CRIOLLO", "recorte", 1812, -760, 700, 190, "el que pagaba por uno", desfase=0.0, src=_CRI[0][0], prop=round(_CRI[1][1] / _CRI[1][0], 3), z=60, desde=[0, -60], cam=False,
     figuras=[dict(f, dy=f["dy"] + 170, funde=0.32, arranca_tras=0.0) for f in PZ.grupo([("criollo-a-juez", 0, 1, False)], 340, cps=2.6, bucle=False)],
     motivo="el comprador de 1633 llega con su bolsa y, cuadro a cuadro, se pone peluca y toga: el que compra el cargo termina juzgando")
S.fl("CORONA", "CRIOLLO", "cargo", "VENDE CARGOS", "el que pagaba por uno", desfase=0.9, foco=12, motivo="la flecha espera a que el criollo esté clavado")
S.pz("MONEDAS", "recorte", 1812, -170, 770, 290, "venía a sacar de él", desfase=0.2, src=RC + "monedas-oro-monton.png", prop=prop(RC + "monedas-oro-monton.png"), z=60, rot=3, cam=False)
S.fl("CRIOLLO", "MONEDAS", "dinero", "CORRUPTELA", "venía a sacar de él", desfase=1.0, foco=10, motivo="la flecha roja nombra lo que une al juez con las monedas")
S.rotulos = []
S.cierra()

# ══════════ s03 · el virrey que llegó endeudado ══════════
S = Esc("s03", "el virrey que llegó endeudado", 3, "de «el virrey representa al rey» a «el virrey viene a recuperar lo suyo»")
A = S.A
aso, merc, bar, den, mad, sep = A("Se asoció con comerciantes"), A("hacían contrabando"), A("capitanes de barcos franceses"), A("Lo denunció ante el Consejo de Indias"), A("En Madrid"), A("Castelldosrius fue separado")
cuarta, fcuarta, fbar = A("se quedó con la cuarta parte"), S.F("se quedó con la cuarta parte"), S.F("capitanes de barcos franceses")
CAST = rec(RT + "medallon-castelldosrius.png", SIL["virrey"])
S.hito("h-castelldosrius-1707", "En mil setecientos siete", barra=1.2)
# nota 13: una sola presentación (el nombre, una vez, bajo el medallón) y una sola ficha de datos al lado; el rey es Felipe V, con cara, y de él sale la flecha del cargo
lle, fel, reco, endeu, fort = A("el virrey marqués de Castelldosrius"), A("Felipe Quinto"), A("como recompensa"), A("fuertemente endeudado"), A("recuperar su fortuna")
lim = base(EP.lugar("s03", 0))
lim.insert(2, nubes(180, 330, op=0.26))
# composición: B por hojas (COMPOSICION_PANTALLA §4–§5; Gerson, 2026-12-05: cuando el plano se llena, la salida es pasar a otra hoja; en una ventana, lo viejo sale con fundido).
#   Hoja 1 (identidades): fila de tres medallones del mismo tamaño y a la misma altura, paso de 600 en x (centros 432 · 1068 · 1640; la placa de Castelldosrius mide 633 px y necesita sus 96 de margen), cada nombre bajo su medallón en el mismo eje y a la misma y.
#   Hoja 2 (1702 → 1706 → Barcelona): columna con borde izquierdo en 640 y pasos iguales de 100 px (y = 690 · 790 · 890); Castelldosrius se queda a la izquierda; Luis XIV y Felipe V salen con fundido.
#   Hoja 3 (la deuda) y hoja 4 (la licencia): la misma columna (mismo borde 640, mismas filas); no hay más de 4 rótulos encendidos ni 2 nuevos a la vez.
FILA, DIAM, PASO_X = 380, 250, 600
X_CAST, X_FEL, X_LUIS = 432, 1068, 1640   # pasos de 636 y 572 (10 %); las placas de nombre quedan a ≥ 49 px una de otra
COL_W = 800                                   # ancho común de las fichas de la columna (alinea=izquierda: la cartela conserva su ancho); 800: la más larga es «1702 · EL VIRREINATO…» (780); las frases en Garamond (bloque 4) dejaban 1000 medio vacío
COL_X = 640 + COL_W // 2                      # borde izquierdo en el tercio 640
FILAS = (690, 790, 890)
t_fuera1, t_fuera2, t_fuera3 = round(reco - 0.25, 2), round(A("mil setecientos seis") - 0.2, 2), round(endeu - 0.5, 2)
t_lic = round(A("Pidió la licencia de viaje") - 0.1, 2)
lim += [Im(CAST, X_CAST, FILA, DIAM, lle, etiqueta=etq(["MARQUÉS DE CASTELLDOSRIUS", "VIRREY DEL PERÚ, 1707-1710"], lle + 0.4, size=28, estilo="persona")),
        Im(RT + "medallon-felipe-v.png", X_FEL, FILA, DIAM, fel, sale=t_fuera2, etiqueta=etq(["FELIPE V", "PRIMER REY BORBÓN, 1700-1746"], fel + 0.4, "abajo", 24, hasta=t_fuera2)),
        {"tipo": "flecha", "x": 960, "y": 540, "puntos": [[X_FEL - 130, FILA], [(X_FEL + X_CAST) // 2, FILA], [X_CAST + 130, FILA]], "en": round(A("el rey le dio el virreinato"), 2), "dura": 0.7, "color": "ocre", "grosor": 7, "sale": t_fuera2},
        # I5/I6 (Gerson, 2026-12-05): la voz nueva dice quién era (embajador ante Luis XIV), la recompensa de 1702, que la guerra lo retuvo hasta 1706 y le costó Barcelona;
        # cada cosa entra con su frase. Luis XIV va como silueta de rey con su nombre (no hay retrato suyo en los recursos; el libro no lo describe).
        Im(SIL["rey"], X_LUIS, FILA, DIAM, A("corte de Luis Catorce"), sale=t_fuera1, etiqueta=etq(["LUIS XIV", "REY DE FRANCIA"], A("corte de Luis Catorce") + 0.3, "abajo", 24, hasta=t_fuera1)),
        Tx(["FUE EMBAJADOR", "EN SU CORTE"], X_LUIS, 700, A("embajador de España"), 28, w=380, alinea="izquierda", sale=t_fuera1),
        Tx("1702 · EL VIRREINATO, EN RECOMPENSA", COL_X, FILAS[0], reco, 34, w=COL_W, alinea="izquierda", sale=t_fuera3),
        Tx("1706 · RECIÉN PUEDE EMBARCARSE", COL_X, FILAS[1], A("mil setecientos seis"), 34, w=COL_W, alinea="izquierda", sale=t_fuera3),
        Im(RC + "guerra-europa.png", 1750, FILAS[1], 120, A("la guerra en el mar"), z=0.3, sale=t_fuera3),
        Tx("Pierde sus propiedades en Barcelona", COL_X, FILAS[2], A("en Barcelona"), 34, w=COL_W, alinea="izquierda", fuente="libro", sale=t_fuera3),
        Tx("«Fuertemente endeudado»", COL_X, FILAS[0], endeu, 46, color=ROJ, w=COL_W, alinea="izquierda", enfasis="endeudado", fuente="libro", sale=t_lic),
        Im(RC + "pagare.png", 1750, FILAS[0], 150, endeu + 0.25, z=0.3, sale=t_lic),
        Tx("PROMETÍA DEVOLVER FAVORES", COL_X, FILAS[1], A("prometía devolver favores"), 34, w=COL_W, alinea="izquierda", sale=t_lic),
        Tx("Tal vez contaba con recuperar su fortuna", COL_X, FILAS[2], A("tal vez contaba"), 34, w=COL_W, alinea="izquierda", fuente="libro", sale=t_lic),
        # v6.2b: la licencia para un séquito inusualmente grande, con muchos franceses (Q, p. 94)
        Tx(["Licencia de viaje de costumbre,", "pero con un séquito muy grande: muchos franceses"], 640 + 440, FILAS[0] + 40, A("Pidió la licencia de viaje"), 34, w=880, alinea="izquierda", fuente="libro"), Tx("Q, P. 94", 640 + COL_W - 120, FILAS[1] + 10, A("para un séquito") + 0.25, 22, fuente="mono", color="ocre", w=240)]
S.ventana("V_LIMA", 1707, 820, "LIMA · 1707", lim, "llegó a Lima", aso - 0.3, empuje=EMPUJE_SUAVE, rot="1707")
abajo_v(S, "V_LIMA", 1707, "LIMA", [I_CASTELL])                                        # Castelldosrius llega a Lima en 1707 (Q, p. 94)
S.olvida([1660, 1812], 0.0)          # la carta de 1660 y la abolición de 1812 no se explican en el virreinato de Castelldosrius
S.hito("h-recompensa-1702", "como recompensa")
S.pz("CASTELL", "foto", 1707, -40, YP, 210, "el virrey marqués de Castelldosrius", src=CAST, pie="CASTELLDOSRIUS", bando="investigado", rot=-1.5)
S.expresion("CASTELL", "trama")          # §25.1: «Se asoció…»; las demás, con su frase más abajo
S.pz("SOCIOS", "ficha", 1707, -880, YP - 61, 360, "Se asoció con comerciantes", titulo="SUS SOCIOS", texto="COMERCIANTES DE ALTO RANGO, NACIDOS EN ESPAÑA", sub="Q, P. 94", tam=27, bando="investigado", rot=1, corredor={"CASTELL": "25 % DE UNOS 3 MILLONES"})
S.plano(aso - 0.1, ["SOCIOS", "CASTELL"], emax=1.0, dura=1.1, motivo="«Se asoció con comerciantes»: la cámara se corre a la izquierda, a los socios (I6)")
# nota 14: el puro ya no está de antes. La mercancía de contrabando entra con su frase, pieza por pieza, y el puro es una más
S.pz("CONTRABANDO", "tira", 1707, -312, 1180, 600, "hacían contrabando", texto=["CONTRABANDO = CONTRAVENIR UN BANDO O DECRETO", "PROHIBIDO: EL TRATO CON EXTRANJEROS"], sub="Q, P. 93 Y N. 79", tam=28, filete="#b3261e")
for i, (pid, f, w_) in enumerate([("C_TELAS", "contrabando-telas.png", 170), ("C_LOZA", "contrabando-loza.png", 170), ("C_BOTELLAS", "contrabando-botellas.png", 160), ("C_BARRILES", "contrabando-barriles.png", 160)]):
    S.pz(pid, "recorte", 1707, -600 + 185 * i, 1085 + 12 * (i % 2), w_, "hacían contrabando", desfase=0.35 + 0.22 * i, motivo="la mercancía entra pieza por pieza, en cascada", src=RC + f, prop=prop(RC + f), z=60 + 4 * i, rot=[-4, 3, -2, 4][i], cam=False, desde=[0, 160])
S.pz("C_PURO", "recorte", 1707, 100, 1090, 70, "hacían contrabando", desfase=1.25, motivo="cierra la cascada de la mercancía", src=EXP + "utileria/puro.png", rot=50, z=60, cam=False, desde=[0, 160])
S.plano(merc + 0.2, ["SOCIOS", "CONTRABANDO", "C_TELAS", "C_BARRILES", "C_PURO", "CASTELL"], emax=1.0, dura=1.0, motivo="«metían mercancía de contrabando»: la mercancía entra pieza por pieza bajo los socios (nota 14)")
# nota 15: la costa de Pisco por capas. El cielo y el mar se mueven; los barcos fondean uno tras otro, del más lejano al más cercano; del último baja una lancha a remo
# que cruza hasta la playa, y recién ahí aparecen los fardos en la arena
CD = CAP + "costa-dia/"
t1, t2, t3, tl = bar + 0.7, bar + 1.7, bar + 2.6, fbar + 0.6
t_h2 = round(A("un hombre de su confianza") - 0.3, 2)   # la hoja 1 (título, subtítulo, ficha doble) sale con fundido cuando entra la hoja 2
pis = [dict(PZ.cielo_capa(rec(CD + "cielo.jpg", LOC + "costa-pisco.jpg"), w=2600, y=150, vx=0.5, z=-0.4)[0], id="fondo"),
       {"tipo": "imagen", "src": rec(CD + "mar.jpg", LOC + "costa-pisco.jpg"), "x": 960, "y": 900, "w": 2400, "en": 0, "entra": "corte", "sombra": False, "z": -0.3, "id": "fondo", "ondula": {"amp": 7, "bandas": 18, "vel": 0.2, "fase": 1.7}},
       *[Im(CAP + f"nubes/nube-{n}.png", x, y, w, 0, entra="corte", sombra=False, z=-0.35, opacidad=0.9, mueve=[{"en": 0, "dura": 60, "x": x + dx, "peso": "natural"}]) for n, x, y, w, dx in [(4, 380, 150, 620, 230), (1, 1350, 110, 700, 160), (6, 1750, 250, 300, 260)]],
       Im(BARCO + "fragata-francesa-costado.png", 1790, 400, 200, t1, entra="der", dura=2.2, peso="pesado", z=-0.2, sombra=False, flota={"amp": 2, "vel": 0.3, "giro": 0.5}),
       Im(BARCO + "fragata-francesa-tres-cuartos.png", 1020, 455, 290, t2, entra="der", dura=2.2, peso="pesado", z=-0.15, sombra=False, flota={"amp": 3, "vel": 0.27, "giro": 0.5}),
       {"tipo": "imagen", "src": rec(CD + "costa.png", LOC + "costa-pisco.jpg"), "x": 960, "y": 560, "w": 2500, "en": 0, "entra": "corte", "sombra": False, "z": -0.1, "id": "fondo"},
       Im(BARCO + "navio-frances.png", 1450, 540, 540, t3, entra="der", dura=2.4, peso="pesado", z=0.05, sombra=False, flota={"amp": 5, "vel": 0.22, "giro": 0.5}),
       {**Im(BARCO + "lancha-fardos-remada-1.png", 1240, 700, 400, tl, entra="aparece", dura=0.5, z=0.2, sombra=False, flota={"amp": 3, "vel": 0.5, "giro": 0.8}, mueve=[{"en": round(tl + 0.2, 2), "dura": 3.4, "x": 600, "y": 640, "escala": 0.55, "peso": "natural"}]),
        "cuadros": {"lista": [BARCO + f"lancha-fardos-remada-{i}.png" for i in (1, 2, 3, 4)], "cps": 5, "hasta": round(tl + 3.6, 2)}, "voltea": True},
       Im(rec(ESCN + "carga/fardo-rayado.png", RC + "saco-guano.png"), 330, 624, 84, tl + 3.7, piso=True, z=0.1), Im(rec(ESCN + "carga/tonel.png", RC + "saco-guano.png"), 415, 632, 62, tl + 3.95, piso=True, z=0.1),
       Im(rec(ESCN + "carga/cajon.png", RC + "saco-guano.png"), 250, 630, 72, tl + 4.2, piso=True, z=0.1),
       # composición: B por hojas, con la columna del margen izquierdo (borde en 96) y la ficha doble del tercio derecho (borde derecho en 1824). Hoja 1: título, subtítulo y la ficha doble
       # «3 millones / 25 %» (4 rótulos); al nombrar al hombre de confianza pasa a la hoja 2: la columna de tres (nada se borra: la cámara vuelve al corcho con todo en la foto).
       Tx("3 BARCOS FRANCESES · PISCO", 116 + 360, YT + 25, bar + 1.0, 44, w=720, alinea="izquierda", sale=t_h2), Tx("Q, P. 94 · LOS BARCOS VAN SIN BANDERA", 116 + 360, YT + 125, bar + 1.5, 24, fuente="mono", color="ocre", w=720, alinea="izquierda", sale=t_h2),
       # v6.2b: el hombre de confianza que cobraba por el virrey (Q, p. 94-95: Antonio Marí Ginovés) y el interino de Pisco en lugar del titular Espinosa (Q, p. 95); sin decir que pagó
       Tx(["ANTONIO MARÍ GINOVÉS,", "SU HOMBRE DE CONFIANZA"], 116 + 380, 200, A("un hombre de su confianza"), 32, w=760, alinea="izquierda"),
       Tx("Cobraba por nombrar autoridades interinas", 116 + 380, 326, A("por nombrar autoridades interinas"), 28, w=760, alinea="izquierda", fuente="libro"),
       Tx(["En Pisco, un interino ocupa", "el lugar del titular Francisco Espinosa"], 116 + 380, 481, A("En Pisco"), 30, w=760, alinea="izquierda", fuente="libro"), Tx("Q, P. 94-95", 116 + 380, 560, A("En Pisco") + 0.3, 22, fuente="mono", color="ocre", w=240),
       Tx("UNOS 3 MILLONES DE PESOS EN MERCANCÍA", 1812 - 450, 830, A("unos tres millones de pesos"), 36, w=900, alinea="derecha", sale=t_h2), Tx("25 %: LA CUARTA PARTE, PARA EL VIRREY", 1812 - 450, 925, cuarta, 40, color=DOR, w=900, alinea="derecha", enfasis="25 %", sale=t_h2)]
S.ventana("V_PISCO", 1707, 1520, "LA COSTA DE PISCO", pis, "capitanes de barcos franceses", den - 0.3, empuje=EMPUJE_SUAVE, rot="1707-1710")
abajo_v(S, "V_PISCO", 1707, "PISCO", [I_NAVIO])                                         # barcos franceses en Pisco (Q, p. 95)
# nota 16 (§20.5): el negocio redondo no es para el gato sorprendido: es el gato «thug life», en primer plano, con el oro que brilla y un guiño
THUG = MASC + "gato/gato-thug-"
S.sorp.append({"en": round(fcuarta + 0.3, 2), "dura": 2.4, "src": rec(THUG + "base.png"), "brillo": True, "cuadros": [{"src": rec(THUG + "brillo.png"), "en": 0.75}, {"src": rec(THUG + "guino.png"), "en": 1.3}]})
S.sfx += [{"en": round(fcuarta + 0.3, 2), "nombre": "golpe", "volumen": 0.5}, {"en": round(fcuarta + 1.05, 2), "nombre": "monedas", "volumen": 0.3, "dura": 0.8}]
MASCOTAS.append((5, "s03", 2, "el gato «thug life» a cuadro completo (lentes de borde dorado, collar de oro, guiño), 2,4 s, después de «el virrey se quedó con la cuarta parte»"))
S.mod("CASTELL", "se quedó con la cuarta parte", exagera={"en": None, "nivel": 3, "lentes": 2})
S.mod("CASTELL", "se quedó con la cuarta parte", desfase=0.4, utileria={"en": None, "piezas": [{"cual": "puro", "x": 0.86, "y": 0.72, "ancho": 0.13, "rot": 62}, {"cual": "gorra", "x": 0.5, "y": 0.085, "ancho": 0.6, "rot": -6},
                                                                                              {"cual": "fajo-billetes", "x": 1.02, "y": 0.66, "ancho": 0.32, "rot": 12}]})
S.fl("SOCIOS", "CASTELL", "dinero", "25 % DE UNOS 3 MILLONES", "se quedó con la cuarta parte", desfase=0.3, lado=-1)
# (tanda 3: sin «contento» ni «ofendido»: en esas frases la cámara mira otra parte del corcho y no se verían; la pieza no se mueve)
S.foco("SOCIOS"); S.foco("CONTRABANDO")      # §25.2: la luz sigue a lo que nombra la voz
silueta(S, "ESPINOSA", "espinosa", 1709, -20, YP, "la facción de Espinosa", "ESPINOSA", "denuncio", segun="SU FACCIÓN: COMERCIANTES VASCOS", rot=2, corredor={"CASTELL": "LO DENUNCIA"})
S.pz("FACCION", "tira", 1709, 240, YP - 23, 470, "que reunía a muchos comerciantes vascos", desfase=0.2, texto=["FACCIÓN DE ESPINOSA: COMERCIANTES VASCOS", "CONTRA EL CONTRABANDO «CORRUPTO»"], sub="Q, P. 95", tam=26, rot=-1)
S.fl("ESPINOSA", "CASTELL", "denuncia", "LO DENUNCIA", "Lo denunció ante el Consejo de Indias", desfase=0.5, curva=-0.12)
S.expresion("ESPINOSA", "acusa"); S.foco("ESPINOSA")
# nota 17: «cerca de cien millones de pesos en plata» es un muro de barras que no deja de crecer mientras el encuadre se aleja
cien = A("cerca de cien millones")
madr = [L("sala-consejo-indias.jpg"), *[dict(c, src=sil7("fiscal-rios", "cuenta"), expresiones=[{"en": round(A("se había convertido en un"), 2), "src": sil7("fiscal-rios", "senala")}]) for c in EP.lugar("s03", 2) if "medallon-silueta-juez" in c.get("src", "")],
        *PZ.muro(RC + "barra-plata-suelta-1.png", 1260, 1030, 1150, cien, dura=4.2, cols=18, filas=10, aleja=3.0),
        Tx("CERCA DE 100 MILLONES DE PESOS EN 10 AÑOS", 1260, YT + 10, cien, 42, w=1100), Tx("SEGÚN EL FISCAL DEL CONSEJO, 1710 · Q, P. 95", 1260, YT + 75, cien + 0.6, 24, fuente="mono", color="ocre", w=900),
        Tx("El palacio del virrey: un «burdel»", 1260, YT + 160, A("se había convertido en un"), 36, w=900, fuente="libro")]
S.ventana("V_MADRID", 1709, 2000, "MADRID · EL CONSEJO DE INDIAS", madr, "En Madrid", sep - 0.3, y=YV + 20, rot="1710")
S.cursor_en(1709, 1710)              # el fiscal, en Madrid, 1710 (guion-v6, ESC 3; Q, p. 95): la cuña en el año del rótulo
abajo_v(S, "V_MADRID", 1707, "LIMA", [I_CASTELL], ancla="izq")
abajo_v(S, "V_MADRID", 1710, "MADRID", [I_CORONA], ancla="der")
silueta(S, "FISCAL", "fiscal-rios", 1709, 190, YP, "el fiscal del caso", "DE LOS RÍOS, FISCAL", "denuncio", rot=-2)
S.hito("h-separado-1709", "fue separado del cargo")
S.mod("CASTELL", "fue separado del cargo", desfase=0.4, sello={"texto": "SEPARADO DEL CARGO", "en": None})
S.expresion("CASTELL", "abatido", "Castelldosrius fue separado", desfase=0.3); S.foco("CASTELL", "Castelldosrius fue separado")
# tanda 4 (§25.7): lo que tapa la cara (los dos pares de lentes, la gorra y el puro en la boca) cae DESPUÉS del último gesto, cuando la
# escena lo cierra: primero «abatido» a cara descubierta y el sello; después, la caricatura. La cadena y el fajo se quedan en «la cuarta parte».
S.lentes("CASTELL", "Castelldosrius fue separado", desfase=1.4, con=("gorra", "puro"), motivo="después del gesto abatido y del sello SEPARADO DEL CARGO")
fsep = S.F("Castelldosrius fue separado")
S.plano(sep + 0.4, ["CASTELL"], emax=1.2, motivo="«fue separado del cargo»: vuelve a él; cae el sello (más cerca: la letra del sello mide 28 px, §24.1)")
S.acta(fsep + 0.9, "investigado", "EP. 1 · LA PLATA Y EL MERCURIO", CAST, [("NOMBRE", "MARQUÉS DE CASTELLDOSRIUS"), ("CARGO Y AÑOS", "VIRREY DEL PERÚ · 1707-1710"),
       ("QUÉ HIZO", "SE ASOCIÓ CON COMERCIANTES EN EL CONTRABANDO CON CAPITANES FRANCESES"), ("CUÁNTO DINERO SE LLEVÓ", "EL 25 % DE UNOS 3 MILLONES DE PESOS"), ("QUÉ LE PASÓ", "SEPARADO DEL CARGO EN 1709; MURIÓ EN LIMA EN 1710, ESPERANDO SU APELACIÓN"), ("FUENTE", "Q, PP. 94-95")], sello=("SEPARADO DEL CARGO", "gris"))
S.encima += EP.fijas("s03")
S.rotulos = []
S.cierra()

# ══════════ s04 · lo que se sacaba desde abajo ══════════
S = Esc("s04", "lo que se sacaba desde abajo", 3, "de «el cargo cuesta» a «el cargo se recupera exprimiendo a los indios, y al final se compra al juez»",
        "cada concepto llega con su imagen; al «Entonces», los tres pasos quedan juntos en el extremo izquierdo del riel")
A = S.A
rep, que, mit, gua, res_, cac, sob, ciclo = A("Además estaba el reparto"), A("Las quejas contra ese cargo"), A("Y estaba la mita"), A("Unos años antes"), A("Al terminar su mandato"), A("caciques y curas"), A("sobornaban al juez"), A("Entonces, el ciclo")
S.pz("CORREG", "ficha", 1575, 0, YP + 34, 400, "el corregidor", titulo="LOS CORREGIDORES", texto="LA AUTORIDAD DEL REY EN UNA PROVINCIA", sub="CARGO VENAL DESDE 1678 · Q, P. 70", tam=28, bando="investigado", segun="SEGÚN ULLOA Y JUAN", rot=-1.5)
# nota 18: viento en la pampa. Nota 20: cuando la voz dice «caciques y curas», los dos tienen figura, al lado del corregidor
CURACA, CURA, JUEZR, INTEN, TOGADO = (P5 + f"medallon-silueta-{q}.png" for q in ("curaca", "cura-doctrinero", "juez-residencia", "intendente", "visitador-togado"))
pue = [c for c in EP.lugar("s04", 0) if "obj-mulas" not in c.get("src", "") and "obj-reparto" not in c.get("src", "")]
pue.insert(2, nubes(190, 340))
cambia(pue, "medallon-silueta-virrey", src=sil7("corregidor", "erguido"), expresiones=[{"en": round(A(t), 2), "src": sil7("corregidor", g)} for t, g in (("Él cobraba el tributo", "cobra"), ("se lo exigía también", "exige"), ("llevaba doble cuenta", "frota-manos"))])
pue += PZ.viento(en=0, y=800, h=460, n=38, vel=300, briznas=10, opacidad=0.55)
pue += [Im(CURACA, 400, 330, 210, cac, etiqueta=etq("EL CACIQUE", cac + 0.3, size=24)), Im(CURA, 670, 330, 210, cac + 0.45, etiqueta=etq("EL CURA", cac + 0.75, size=24)),
        Tx("CÓMPLICES DE LA DOBLE CUENTA · Q, P. 68", 551, 530, A("llevaba doble cuenta"), 26, w=620, fuente="mono", color="ocre")]
# tanda 4 (§26): el tributo, que la voz no cifra, en pesos (Q, pp. 67-68 y n. 16) y en lo que costaba en trabajo, sin soles: con 4 pesos a la
# semana (Q, p. 85), de 4 a 9 pesos son de una a dos semanas en la mina. Cálculo nuestro, con la nota corta. [VERIFICAR] que el tributo y el sueldo
# sean de la misma época (fuentes.md). Entra con «el pago anual»; la equivalencia, en la pausa que sigue (0,42 s: la frase no deja más)
pue += [Tx("TRIBUTO: ENTRE 4 Y 9 PESOS AL AÑO · Q, PP. 67-68 Y N. 16", 470, 950, A("el pago anual"), 34, w=900),
        S.equivale(None, "≈ DE UNA A DOS SEMANAS DE TRABAJO EN LA MINA*", "Él cobraba el tributo", nota="corta", x=1220, y=960, respiro_min=0.4)]
S.ventana("V_PUEBLO", 1575, 640, "EL TRIBUTO Y LA DOBLE CUENTA", pue, "Él cobraba el tributo", rep - 0.2, rot="EL TRIBUTO")
# el cursor de cuadro estaba en 1575 (el sitio de las fotos en el corcho), un año que nadie dice: va al medio de la década en que se creó el cargo (Q, p. 68),
# (en 1560 justo, la cuña tapaba la marca del año en la cinta). El rótulo del cursor dice lo que dice la voz: «EL TRIBUTO», «EL REPARTO», y «DÉCADA DE 1560»
# recién con «en la década de mil quinientos sesenta» (auditoría del riel, 2026-12-05: antes salía desde V_PUEBLO, 30 s antes de la voz)
S.cursor_en(1575, 1565)
S.olvida([1812, 1707, 1702], 0.0)    # 1812, 1707 y 1702 no se explican en la escena de los corregidores: años sueltos
abajo_v(S, "V_PUEBLO", 1565, "EL CORREGIDOR", [I_CORREG], ancla="der")
S.pz("CACIQUE", "foto", 1575, -460, 980, 165, "caciques y curas", src=CURACA, origen=648, pie="CACIQUES", bando="investigado", rot=1.5)
S.pz("CURA", "foto", 1575, -670, 980, 165, "caciques y curas", desfase=0.3, src=CURA, origen=648, pie="CURAS", bando="investigado", rot=-2, persona="cura")
S.expresion("CACIQUE", "papel-oculto"); S.expresion("CURA", "escribe-libro")
S.fl("CACIQUE", "CORREG", "favor", "COMPLICIDAD", "caciques y curas", desfase=0.5)
# nota 19: el reparto ya no es un paneo de tres láminas. Un patio de obraje con el cielo que se mueve, UNA mula que entra caminando (seis cuadros)
# y, por ella, una lluvia exagerada de moneditas: «a precios exorbitantes». Todo lo que se incorpora lleva sombra
ex, fex = A("a precios exorbitantes"), S.F("a precios exorbitantes")
t_mu = rep + 2.2          # §25.3: la mula camina cuando la cámara ya entró y quedó quieta
col = [dict(PZ.cielo_capa(rec(CAP + "costa-dia/cielo.jpg", LOC + "obraje.jpg"), w=2600, y=170, vx=0.6, z=-0.4)[0], id="fondo"),
       *[Im(CAP + f"nubes/nube-{n}.png", x, y, w, 0, entra="corte", sombra=False, z=-0.35, opacidad=0.92, mueve=[{"en": 0, "dura": 50, "x": x + dx, "peso": "natural"}]) for n, x, y, w, dx in [(2, 420, 150, 520, 260), (5, 1380, 110, 560, 200), (3, 1760, 210, 230, 300)]],
       {"tipo": "imagen", "src": rec(CAP + "obraje/obraje-patio-sin-cielo.png", LOC + "obraje.jpg"), "x": 960, "y": 560, "w": 2060, "en": 0, "entra": "corte", "sombra": False, "z": -0.2, "id": "fondo"},
       {**Im(PZ.cuadros_figura("mula-camina")[0][0], -360, 774, 600, t_mu, entra="corte", piso=True, z=0.2, lugarX=960, mueve=[{"en": round(t_mu, 2), "dura": 2.8, "x": 560, "peso": "natural"}]),
        "figura": "mula-camina", "cuadros": {"lista": list(PZ.cuadros_figura("mula-camina")[0]), "cps": 12, "hasta": round(t_mu + 2.75, 2), "semilla": 1}},
       Tx("REPARTO = VENTA FORZADA DE MERCANCÍAS Y MULAS", 960, YT, rep + 0.9, 40),
       *PZ.monedas((1780, 330), (1250, 930), ex + 0.1, n=110, dura=fex - ex + 3.6, tam=38, abre=120, vuelo=0.8, plata=True),
       Tx("«a precios exorbitantes» · Q, P. 68", 1250, 1010, ex, 36, color=DOR, w=820, enfasis="exorbitantes", fuente="libro"), Tx("UNA MULA", 568, 1010, t_mu + 2.9, 30, w=300)]
S.ventana("V_REPARTO", 1575, 1340, "EL REPARTO", col, "Además estaba el reparto", que - 0.3, y=YV, rot="EL REPARTO")
dec = A("en la década de mil quinientos sesenta")
S.rot_cuadro[-1]["hasta"] = round(dec, 2)       # «EL REPARTO» sigue hasta que la voz dice la década (sin rótulo, el cursor diría «1565», que nadie dice)
S.rot_cuadro.append({"desde": round(dec, 2), "hasta": round(dec + 2.5, 2), "texto": "DÉCADA DE 1560"})   # hasta que la cámara vuelve a la cinta, donde la dice la etiqueta del hito
abajo_v(S, "V_REPARTO", 1565, "EL CORREGIDOR", [I_CORREG], ancla="der")
S.sfx.append({"en": round(ex + 0.4, 2), "nombre": "monedas", "volumen": 0.35, "dura": 2.5})
S.hito("h-corregidor-1560", "en la década de mil quinientos sesenta", barra=1.0)
S.hilo("h-corregidor-1560", "CORREG")
S.plano(A("en la década de mil quinientos sesenta") + 0.2, ["CORREG", "CACIQUE", "CURA"], emax=1.0, motivo="«desde que se creó, en la década de 1560»: el extremo izquierdo del riel")
# nota 21: en la mina caen piedritas y tierra, por rachas: adelanta el derrumbe de 1786
der_ = A("los derrumbes mataban")
mina = [c for c in EP.lugar("s04", 1) if "fig-mitayos" not in c.get("src", "")] + PZ.caida(1010, 120, 1100, 960, en=0, n=18, hilos=4, rachas=(mit + 1.4, mit + 3.4, der_ + 0.3, der_ + 2.2))
# §25.3: los mitayos ya no se deslizan quietos: caminan con su ciclo (cargador con el capacho, otro con la barreta), desfasados, cuando la cámara ya entró
t_mi = mit + 2.3
mina += [dict(PZ.figura("mitayo-carga", x0, 1000, 600, 0, semilla=sm, voltea=True, entra="corte", z=0.15), mueve=[{"en": round(t_mi, 2), "dura": 9.0, "x": x0 + 520, "peso": "natural"}],
              cuadros=dict(PZ.figura("mitayo-carga", x0, 1000, 600, t_mi, semilla=sm)["cuadros"], hasta=round(t_mi + 9.0, 2))) for x0, sm in ((180, 1), (-260, 2))]
mina += [dict(PZ.figura("mitayo-barreta", 1560, 1000, 500, 0, semilla=3, entra="corte", z=0.12), cuadros=PZ.figura("mitayo-barreta", 1560, 1000, 500, t_mi + 0.4, semilla=3)["cuadros"])]
S.ventana("V_MINA", 1622, 150, "LA MITA · HUANCAVELICA", mina, "Y estaba la mita", gua - 0.2, y=YV + 60, rot="1622")
abajo_v(S, "V_MINA", 1622, "HUANCAVELICA · LA MITA", [I_MITA])                         # «Ya en 1622 se denunciaba que en Huancavelica…» (Q, p. 80)
S.hito("h-aponte-1622", "Ya en mil seiscientos veintidós")
silueta(S, "APONTE", "aponte", 1622, 70, YP - 92, "se denunciaba", "APONTE · 1622", "denuncio", w=185, rot=2)
S.expresion("APONTE", "alarma")
S.hito("h-guaman-poma-1615", "el cronista indígena Guamán Poma")
# nota 22: Guamán Poma a la izquierda y Aponte a la derecha, sobre las fotos del reparto y de la mina, que quedan atrás (el motor les baja la opacidad y las desenfoca: §20.8)
S.pz("GUAMAN", "ficha", 1615, -450, YP - 61, 400, "Guamán Poma", titulo="GUAMÁN POMA DE AYALA", texto=["Cronista indígena · dibujó los abusos", "para Quiroz, el primer tratado contra la corrupción"], sub="Q, P. 77", tam=27, bando="denuncio", rot=-1.5)
# nota 23: el juicio de residencia tiene su sala y su juez; el soborno son fajos que caen sobre la mesa y sobre la flecha. Se borra la igualdad «juicio de residencia = …»
jui = [L("juicio-residencia.jpg", w=2100), Tx("JUICIO DE RESIDENCIA", 960, YT, A("un juicio de residencia"), 46), Tx("Q, P. 68", 960, YT + 62, A("un juicio de residencia") + 0.5, 22, fuente="mono", color="ocre", w=240),
       *[Im(EXP + "utileria/fajo-billetes.png", x, y, w, sob + 0.2 + 0.22 * i, entra="cae", piso=True, z=0.3, dura=0.5, peso="tenso") for i, (x, y, w) in enumerate([(1080, 700, 210), (1240, 730, 190), (960, 740, 170)])],
       Tx("Soborno al juez · según Ulloa y Juan", 960, 1000, sob + 0.5, 34, color=ROJ, w=900, enfasis="Soborno", fuente="libro")]
S.ventana("V_JUICIO", 1575, -1280, "EL JUICIO DE RESIDENCIA", jui, "un juicio de residencia", ciclo - 0.3, rot="AL TERMINAR EL MANDATO")
abajo_v(S, "V_JUICIO", 1565, "JUICIO DE RESIDENCIA", [I_JUEZ_R], ancla="der")       # Q, p. 68
S.sfx.append({"en": round(sob + 0.3, 2), "nombre": "golpe", "volumen": 0.35})
S.pz("JUECES", "foto", 1575, -700, YP + 10, 185, "sobornaban al juez", src=TOGADO, origen=648, pie="JUECES DE RESIDENCIA", bando="investigado", segun="SEGÚN ULLOA Y JUAN", rot=-1, persona="juez")
S.expresion("JUECES", "recibe-bolsa")
S.fl("CORREG", "JUECES", "dinero", "SOBORNO AL JUEZ", "sobornaban al juez", desfase=0.5, lado=-1, curva=0.2)
S.pz("FAJO4", "recorte", 1575, -520, YP - 75, 105, "sobornaban al juez", desfase=1.1, motivo="cae sobre la flecha cuando ya está trazada", src=EXP + "utileria/fajo-billetes.png", rot=-10, z=90, cam=False, desde=[0, -200])
S.pz("CICLO", "tira", 1575, 0, 960, 430, "pagar por el cargo", texto=["1 · PAGAR POR EL CARGO", "2 · RECUPERARLO DESDE ABAJO", "3 · COMPRAR AL JUEZ"], sub="EL CICLO · SÍNTESIS NUESTRA", tam=30, filete="#b3261e")
# auditoría de dirección del piso (2026-12-08): al volver del juicio, la cámara quedaba a 0,60 hasta el final de la escena (la síntesis a 17 px
# durante 9 s). La vuelta abierta se queda con el «Entonces…» (se ve el tablero entero) y, con «pagar por el cargo», la cámara va a la
# síntesis junto a sus actores: los corregidores (paso 1), curas y caciques (paso 2) y los jueces con el soborno (paso 3). Sin la cinta y a 1,0
# (con la cinta, los curas no dejan pasar de 0,83); `arriba=276` deja entera bajo el riel de cuadro la etiqueta «DÉCADA DE 1560». Queda un
# «casi» de 14 px entre los bordes izquierdos de CICLO y CORREG: el motor fija CICLO en el tercio 640 y no se deja correr
toma_lectura(S, A("pagar por el cargo") - 0.1, ["CICLO", "CORREG", "JUECES", "CURA", "CACIQUE"], cinta=False, arriba=276, dura=1.2,
             motivo="«Entonces, el ciclo»: del tablero entero a la síntesis, junto a los corregidores y los jueces")
S.rotulos = []
S.cierra()

# ══════════ s05 · la mina del rey: para qué sirve el mercurio, qué es la piña, qué es quintar y dónde entra el fraude ══════════
S = Esc("s05", "la mina del rey", 4, "de «la mina da plata al rey» a «el mercurio del rey hacía plata que no pasaba por el rey»",
        "la secuencia propia del episodio: un recorrido de la mina al almacén y cuatro fotos bajo 1758, una por paso; al «ahí entraba el fraude» se ven todas juntas, como esquema, y el fraude se cuelga al lado")
A = S.A
X0, Y2, Y3, PASO = 1756.4, 1560, 2030, 720
mon, ade, para, mol, mez, pega = A("un monopolio de la Corona"), A("les adelantaba dinero"), A("Y para qué servía"), A("el mineral se molía"), A("se mezclaba con mercurio"), A("El mercurio se pega")
# nota 24: de la mina al almacén, un solo recorrido panorámico (pampa, hornos, río, villa) en el respiro; cada rótulo se queda al menos 2 s
prop_ = A("en su propia mina")
REC_ = rec(LOC + "recorrido-mina-almacen.jpg", LOC + "bocamina-santa-barbara.jpg")
w_rec = round(1080 * PZ.medida(REC_)[0] / PZ.medida(REC_)[1])
t_rec, d_rec = S.F("en su propia mina") + 0.5, 3.9
pan, cam_pan = PZ.panoramica([REC_], prop_, d_rec, w=w_rec, rotulos=[("LA MINA DEL REY · HUANCAVELICA", 0, 44), ("EL ALMACÉN REAL DE AZOGUE", 1, 44)], nivel=0.95, espera=t_rec - prop_)
pan += [nubes(120, 230, n=5, op=0.22) | {"fija": True},
        Tx("Monopolio real: solo el rey compra y reparte el mercurio", 960, YT + 85, mon, 36, w=1500, fija=True, fuente="libro"), Im(rec(MIN + "quintales-azogue.png", RC + "frasco-azogue.png"), 420, 860, 380, mon + 0.8, piso=True, z=0.25, fija=True),
        Im(RC + "bolsa-monedas.png", 960, 870, 230, ade, piso=True, z=0.3, fija=True), Tx(["Adelantos del Tesoro", "a los mineros de Huancavelica"], 960, 660, ade + 0.2, 32, w=760, fija=True, fuente="libro"),
        Tx("Q, P. 59; P. 84", 960, 1010, ade + 0.5, 22, fuente="mono", color="ocre", w=320, fija=True)]
S.ventana("V_BOCA", X0, 0, "DE LA MINA AL ALMACÉN DEL REY", pan, "también al rey", para - 0.2, y=Y2, rot="1758", camara=cam_pan)
S.hito("h-monopolio-1758", "un monopolio de la Corona")
# nota 26: la amalgama es una suma gráfica (mercurio + plata = amalgama), con sus imágenes; antes, cada paso con su objeto
f_pega = S.F("la separa de la piedra")
ing = [L("ingenio-amalgamacion.jpg"), Tx("¿PARA QUÉ SERVÍA EL MERCURIO?", 960, YT, para, 46, sale=mol - 0.2),
       Tx("1 · EL MINERAL SE MUELE", 520, YT, mol, 40, w=800), Im(MIN + "mineral-molido.png", 520, 800, 380, mol + 0.1, piso=True, z=0.3, sale=pega - 0.3),
       Tx("2 · SE MEZCLA CON MERCURIO", 1400, YT, mez, 40, w=800), Im(MIN + "gota-mercurio.png", 1400, 800, 300, mez + 0.1, piso=True, z=0.3, sale=pega - 0.3),
       *PZ.suma([(MIN + "gota-mercurio.png", "MERCURIO"), (RC + "barra-plata-suelta-2.png", "PLATA")], (MIN + "pella-amalgama.png", "AMALGAMA"), 960, 640, [pega + 0.1, A("a la plata") + 0.1, A("la separa de la piedra")], w=290)]
S.ventana("V_INGENIO", X0, PASO, "PASOS 1 Y 2 · MOLER Y MEZCLAR", ing, "Y para qué servía ese mercurio", A("Esa pasta de plata y mercurio") - 0.2, y=Y2, rot="1758")
pano, cal, vap, recoge, pina, legal = A("se exprimía en un paño"), A("después se calentaba"), A("se iba en vapor"), A("una parte se recogía"), A("la piña"), A("Pero una piña todavía")
S.ventana("V_HORNO", X0, 2 * PASO, "PASOS 3 Y 4 · EXPRIMIR Y CALENTAR", [L("horno-desazogar.jpg"), *PZ.fuego(round(960 + (0.48 - 0.5) * 2640), round(PZ.y_de(rec(LOC + "horno-desazogar.jpg"), 2640, 0.85)), radio=420, chispas=6, en=cal),
          Tx("3 · LA PASTA SE EXPRIME EN UN PAÑO", 560, YT, pano, 38, w=900, sale=pina - 0.3),
          Im(rec(MIN + "pella-en-pano.png", RC + "badana-azogue.png"), 520, 700, 360, pano + 0.1, z=0.3, sale=pina - 0.3), Tx("4 · SE CALIENTA BAJO UNA CAMPANA", 1400, YT, cal, 38, w=900, sale=pina - 0.3),
          Im(rec(MIN + "campana-barro.png", RC + "frasco-azogue.png"), 1380, 610, 320, cal + 0.1, piso=True, z=0.3, sale=pina - 0.1),
          Tx("El mercurio se va en vapor…", 1400, 950, vap, 34, w=800, sale=pina - 0.3, fuente="libro"), Tx("…y una parte se recupera", 1380, 1012, recoge, 34, color=DOR, w=800, sale=pina - 0.3, enfasis="recupera", fuente="libro"),
          {"tipo": "particulas", "x": 1380, "y": 430, "w": 420, "h": 160, "n": 30, "vel": 22, "estela": 0.5, "color": "#dfe6ea", "en": round(vap, 2), "sale": round(pina - 0.3, 2), "semilla": 5},
          Im(RC + "plata-pina-cono.png", 960, 660, 420, pina, entra="crece", peso="solemne", dura=0.9, piso=True, z=0.35), Tx("PLATA PIÑA", 960, YT + 25, pina + 0.3, 64, fuente="titulo"),
          Tx("Masa esponjosa de plata, en forma de cono", 960, 950, pina + 0.9, 30, w=1200, fuente="libro"), Tx("¿PLATA LEGAL? TODAVÍA NO", 500, 880, legal, 34, color=ROJ, enfasis="NO")],
          "Esa pasta de plata y mercurio", A("Había que llevarla") - 0.2, y=Y2, rot="1758")
fun, qui, cinco, diez, quintar, sello, ley, fra = A("la fundición oficial"), A("el quinto real"), A("cuando era la quinta parte"), A("ya se pagaba la décima"), A("se llamaba quintar"), A("salía con su sello"), A("La ley prohibía"), A("Ahí entraba el fraude")
# nota 27: sin la barra de arriba («5 · la fundición oficial…»): se entiende con la fundición de atrás, que ahora tiene luz de fuego. Los rótulos del quinto y de la décima
# van a la derecha de sus cuadraditos, sin pisarlos, y la barra de plata baja para no cruzarse con ellos
# el punzón baja y golpea la barra en la pausa después de «salía con su sello», no encima de la frase: el golpe se oye entero y con la
# imagen (pedido de Gerson del 3 de diciembre, «no escucho la barra… ni que algo se golpee»; sonido_v2_2026-12-03.md)
golpe5 = round(S.F("salía con su sello") + 0.08, 2)
FUND = rec(LOC + "casa-fundicion.jpg")
caj5 = [{"tipo": "caja", "x": 420 + i * 96, "y": 560, "w": 88, "h": 54, "color": DOR if i == 0 else "#8d8f92", "en": round(cinco + 0.05 * i, 2), "sale": round(sello - 0.2, 2)} for i in range(5)]
caj10 = [{"tipo": "caja", "x": 396 + i * 48, "y": 660, "w": 42, "h": 54, "color": DOR if i == 0 else "#8d8f92", "en": round(diez + 0.04 * i, 2), "sale": round(sello - 0.2, 2)} for i in range(10)]
S.ventana("V_FUNDICION", X0, 0, "PASOS 5 Y 6 · FUNDIR, QUINTAR Y SELLAR", [L("casa-fundicion.jpg"), *PZ.fuego(round(960 + (0.305 - 0.5) * 2640), round(PZ.y_de(FUND, 2640, 0.47)), radio=430, chispas=7),
          Im(RC + "barra-plata.png", 1480, 880, 380, fun + 0.6, piso=True, z=0.3, sale=sello - 0.2), Tx("QUINTO REAL = LA PARTE DEL REY", 620, 440, qui, 40, color=DOR, w=900, sale=sello - 0.2, enfasis="QUINTO REAL"), *caj5,
          Tx("ANTES: LA QUINTA PARTE", 1160, 560, cinco + 0.3, 28, w=520, sale=sello - 0.2), *caj10, Tx("EN EL PERÚ, DESDE 1736: LA DÉCIMA", 1230, 660, diez + 0.3, 28, w=660, sale=sello - 0.2),
          Tx("QUINTAR = PAGAR AL REY EL QUINTO", 960, YT + 10, quintar, 40, color=DOR, w=1100, enfasis="QUINTAR"),
          Im(rec(MIN + "barra-marcada.png", RC + "barra-plata.png"), 620, 700, 460, golpe5 - 0.05, entra="crece", dura=0.3, peso="tenso", piso=True, z=0.3), Im(rec(MIN + "punzon-martillo.png", RC + "sello-lacre.png"), 760, 520, 220, golpe5 - 0.25, entra="arriba", dura=0.25, peso="tenso", z=0.4, sale=golpe5 + 1.3),
          Im(RC + "plata-pina-cono.png", 1340, 690, 300, golpe5 + 0.7, piso=True, z=0.3), Tx("CON SELLO: PUEDE VENDERSE", 620, 970, ley, 32, w=700), Tx("SIN SELLO: PROHIBIDO VENDERLA", 1340, 970, ley + 0.5, 32, color=ROJ, w=700, enfasis="PROHIBIDO", tacha=round(ley + 2.3, 2)),   # tachado después de leerla: 29 caracteres a 17 c/s piden 1,7 s (auditoría tipográfica 2026-12-08)
          Tx("Q, P. 92; P. 129, N. 2", 960, 1030, ley + 0.9, 22, fuente="mono", color="ocre", w=420)],
          "Había que llevarla a la fundición oficial", fra - 0.2, y=Y3, rot="1758")
S.sfx.append({"en": round(golpe5, 2), "nombre": "golpe", "volumen": 0.5})
ESQ = ["V_BOCA", "V_INGENIO", "V_HORNO", "V_FUNDICION"]
S.plano(fra + 0.1, ESQ, emax=0.62, dura=1.3, peso="solemne", motivo="«ahí entraba el fraude»: todo lo anterior queda chico, como esquema de pasos")
S.pz("MINEROS", "ficha", X0, PASO + 0, Y3 + 70, 400, "los mineros de Huancavelica vendían mercurio", titulo="MINEROS DE AZOGUE", texto="Venden mercurio por su cuenta, en vez de entregarlo al almacén del rey", sub="Q, P. 86", tam=27, bando="investigado", segun="SEGÚN ULLOA", rot=-1)
S.pz("PARTICULARES", "ficha", X0, PASO + 620, Y3 + 70, 300, "a particulares", titulo="PARTICULARES", texto="COMPRAN EL AZOGUE DESVIADO", tam=27, rot=1.5)
S.fl("MINEROS", "PARTICULARES", "flujo", "AZOGUE DESVIADO", "a particulares", desfase=0.5)
reg, noq, contra, lima, dos, deu, ent = A("se hacía plata piña que nadie registraba"), A("no pagaba el quinto"), A("para pagar la mercancía de contrabando"), A("los comerciantes de Lima"), A("Así el rey perdía dos veces"), A("las deudas de los mineros"), A("Entonces, el virrey cobraba")
S.hito("h-pina-fraude-1758", "se hacía plata piña que nadie registraba")
EP.hitos["h-monopolio-1758"]["sale"] = (S.k, round(reg, 2))
# nota 28: el título baja del riel y el horno tiene luz que vibra (toda fogata la lleva: §20.6)
NOCHE = rec(LOC + "refinacion-noche.jpg")
S.ventana("V_NOCHE", X0, PASO + 300, "A ESCONDIDAS, DE NOCHE", [*vivo("refinacion-noche.jpg", nivel=1.0, cielo=(0.0, 0.3), opacidad_nubes=0.12),
          *PZ.fuego(round(960 + (0.345 - 0.5) * 2640), round(PZ.y_de(NOCHE, 2640, 0.69)), radio=620, chispas=9, fuerza=1.15),
          *[Im(RC + "plata-pina-cono.png", 1100 + 190 * i, 780 - 30 * (i % 2), 200, reg + 0.2 + 0.25 * i, piso=True, z=0.3) for i in range(3)],
          Tx("PLATA PIÑA QUE NADIE REGISTRA", 960, YT + 10, reg, 44), Tx("SIN FUNDICIÓN · SIN QUINTO · SIN SELLO", 960, 975, noq, 38, color=ROJ, enfasis="SIN QUINTO"), Tx("SEGÚN QUIROZ · P. 84; P. 92", 960, 1038, noq + 0.4, 22, fuente="mono", color="ocre", w=520)],
          "se hacía plata piña", contra - 0.15, y=Y3 + 410, rot="1758")
# nota 29: la playa vive (las nubes derivan, el mar se mece y el reflejo de la luna vibra con el agua) y el cuervo no se queda de piedra: llega volando,
# espía cómo la lancha se lleva la pila, se queda con el pico abierto y sale volando antes de que la cámara vuelva al corcho
fcon = S.F("para pagar la mercancía de contrabando")
PLAYA_VIVA = dict(nivel=1.0, cielo=(0.0, 0.5), mar=(0.56, 0.88), luna=(0.49, 0.52, 0.9, 0.09), agua="ondula", opacidad_nubes=0.2)
S.ventana("V_PLAYA", X0, PASO + 1020, "UNA PLAYA, DE NOCHE", [*vivo("playa-noche.jpg", **PLAYA_VIVA),
          Im(rec(BARCO + "fragata-de-popa-noche.png", BARCO + "fragata-de-popa.png"), 1420, 430, 360, contra, entra="aparece", dura=1.2, z=-0.1, flota={"amp": 3, "vel": 0.25, "giro": 0.5}, sombra=False),
          Im(rec(BARCO + "lancha-pinas-noche.png", BARCO + "lancha-pinas.png"), 520, 820, 330, contra + 0.2, entra="izq", dura=1.0, z=0.25, sombra=False, flota={"amp": 2, "vel": 0.5, "giro": 0.7},
             mueve=[{"en": round(fcon + 0.4, 2), "dura": 3.6, "x": 1300, "y": 600, "escala": 0.5, "peso": "solemne"}]),
          Tx("La piña sin quintar paga el contrabando", 960, YT, contra + 0.3, 40, w=1700, fuente="libro"), Tx("«el medio preferido» · Q, P. 92", 960, YT + 62, contra + 0.9, 24, fuente="libro", color="ocre"),
          Tx("Ni la lancha ni el barco llevan bandera: el libro no dice de qué país eran", 940, 1010, fcon + 1.2, 22, fuente="libro", color="papel", w=1000)],
          "para pagar la mercancía de contrabando", lima - 0.2, y=Y3 + 410, rot="1758")
# mascota 6 (escalón 2): el cuervo va por un conito de piña y llega tarde
cx, cy = dentro("V_PLAYA", 430, 930)
ax_, ay_ = dentro("V_PLAYA", -200, 520)
S.mascota(6, 2, "el cuervo llega volando por un conito de piña, espía cómo la lancha se lleva la pila entera, queda con el pico abierto y sale volando", "cuervo",
          PZ.vuelo(ax_, ay_, cx, cy, fcon + 0.9, 1.3, "espia", alto=64) + [{"en": fcon + 4.2, "x": cx, "y": cy, "pose": "pico-abierto"}] + PZ.se_va(cx, cy, ax_, ay_ - 20, lima - 1.7, 1.3), alto=64, z=40)
S.pz("COMERCIANTES", "ficha", X0, PASO + 1650, Y3 - 60, 400, "los comerciantes de Lima", titulo="COMERCIANTES DE LIMA", texto="Los que más ganan con el contrabando", sub="Q, P. 93", tam=27, bando="investigado", rot=1, cam=False)
# tanda 3 (§25.3): el comerciante de Lima cuenta, muerde la moneda y la esconde (ciclo v7, una vez), junto a su ficha
S.pz("COMERCIANTE5", "recorte", X0, PASO + 2140, Y3 - 40, 170, "los comerciantes de Lima", desfase=0.6, src=PZ.cuadros_figura("comerciante-lima")[0][0],
     prop=round(1056 / 598, 3), z=45, desde=[200, 0], cam=False, motivo="entra detrás de su ficha, que lo presenta", figuras=[dict(f, dy=f["dy"] + 150) for f in PZ.grupo([("comerciante-lima", 0, 3, False)], 300, cps=5, bucle=False)])
S.quita("COMERCIANTE5", round(A("Entonces, el virrey cobraba") - 0.6, 2))   # su número es corto; se descuelga antes de que llegue la ficha de los pisos (no le quita sitio)
S.pz("FAJO5", "recorte", X0, PASO + 1880, Y3 - 130, 110, tras="COMERCIANTES", desfase=0.3, src=EXP + "utileria/fajo-billetes.png", rot=14, z=70, cam=False)
S.pz("PURO5", "recorte", X0, PASO + 1590, Y3 + 20, 50, tras="COMERCIANTES", desfase=0.4, src=EXP + "utileria/puro.png", rot=55, z=70, cam=False)
S.pz("CASILLAS", "ficha", X0, PASO + 1650, Y3 + 300, 440, "Así el rey perdía dos veces", titulo="EL LIBRO DEL REY", texto=["QUINTO REAL: —", "ALCABALA (IMPUESTO A LAS VENTAS): —"], sub="EL REY PIERDE DOS VECES · Q, P. 122", tam=28, filete="#b3261e", rot=-1, cam=False)
# A17 (corcho bajo el riel, 10:17): al salir de la playa, la toma automática juntaba la playa con los comerciantes y dejaba el pie de V_HORNO detrás del
# riel (y PARTICULARES cortada a la izquierda). V_HORNO, PARTICULARES y la playa quedan a menos de 120 px de esta columna: ningún recentrado los deja
# enteros. La cámara sale de la foto directo a la columna de los comerciantes, corrida a la derecha hasta dejar afuera, de costado, la playa y el horno
# (borde izquierdo en x = 14525, el de la playa llega a 14522); arriba, 200 px de aire bajo el riel (AIRE_RIEL); abajo, el gato entero.
from riel_compone import caja_pieza as _caja_pieza  # noqa: E402
_l5 = [_caja_pieza(EP.piezas[i][1], MARCO) for i in ("COMERCIANTES", "CASILLAS")]
_x0, _e5 = min(c[0] for c in _l5) - 87, 1.3
S.tomas_extra.append({"en": round(lima - 0.1, 2), "dura": 1.3, "x": round(_x0 + 960 / _e5), "y": round(min(c[1] for c in _l5) - 186 / _e5 + 540 / _e5), "escala": _e5,
                      "peso": "solemne", "ano": EP.piezas["COMERCIANTES"][3], "_ids": ["COMERCIANTES", "COMERCIANTE5", "CASILLAS"],
                      "motivo": "vuelve de la playa a lo que se clava: los comerciantes de Lima y el libro del rey; la playa y el horno quedan fuera de cuadro"})
# mascota 7 (escalón 2): miran las casillas vacías; el cuervo devuelve su moneda de la ESC 0. No alcanza. Los dos entran y salen con movimiento (nota 38)
fdos = S.F("Así el rey perdía dos veces")
c = caja(EP.piezas["CASILLAS"][1])
S.mascota(7, 2, "el cuervo devuelve su moneda de la ESC 0 junto a las casillas vacías del rey; no alcanza", "cuervo", [
    {"en": fdos + 0.4, "x": c[0] + 620, "y": c[1] - 300, "pose": "vuela-moneda", "alto": 130, "opacidad": 0}, {"en": fdos + 0.42, "dura": 1.0, "x": c[0] + 300, "y": c[1] + 90, "pose": "vuela-moneda", "opacidad": 1},
    {"en": fdos + 1.5, "x": c[0] + 300, "y": c[1] + 90, "pose": "deja-moneda"}, {"en": fdos + 3.0, "x": c[0] + 300, "y": c[1] + 90, "pose": "ladeado"}] + PZ.se_va(c[0] + 300, c[1] + 90, c[0] + 700, c[1] - 260, deu - 3.0, 1.3), alto=130, z=50)
# el gato llega por la derecha (A17: la toma de los comerciantes deja fuera de cuadro el corcho a la izquierda del libro del rey)
S.mascota(7, 2, "el gato llega caminando y mira de reojo las dos casillas vacías", "gato", [{"en": fdos + 0.3, "x": c[0] + 880, "y": c[1] + 130, "pose": "camina", "alto": 230, "opacidad": 0},
          {"en": fdos + 0.35, "dura": 1.6, "x": c[0] + 560, "y": c[1] + 130, "pose": "camina", "opacidad": 1}, {"en": fdos + 2.0, "x": c[0] + 560, "y": c[1] + 130, "pose": "reojo"},
          {"en": deu - 3.3, "dura": 1.6, "x": c[0] + 900, "y": c[1] + 130, "pose": "camina"}, {"en": deu - 2.3, "dura": 0.6, "x": c[0] + 900, "y": c[1] + 130, "pose": "camina", "opacidad": 0}], alto=230, z=34)
roca = EP.lugar("s05", 1) + PZ.caida(960, 120, 1300, 980, en=0, n=14, hilos=3, rachas=(A("sacaban mineral") + 0.6, A("tapaban el hueco") + 0.4))
cambia(roca, "AÑOS SIN COBRARSE", texto="Deudas de los mineros: años sin cobrarse · según Ulloa", fuente="libro")   # frases en caja baja (bloque 4)
cambia(roca, "SACABAN MINERAL", texto=["Sacaban mineral de la roca que sostenía la mina", "y tapaban el hueco con desmonte"], fuente="libro")
S.ventana("V_ROCA", X0, 2 * PASO + 300, "LA ROCA QUE SOSTIENE LA MINA", roca, "las deudas de los mineros", ent - 0.2, y=Y3 + 410, rot="1758")
# la línea clara (auditoría del riel, 2026-12-05): el cursor de cuadro, en 1758 (no en 1756, el sitio de las fotos); el año arriba y lo que se explica, abajo
S.cursor_en(X0, 1758)
S.olvida([1560, 1702], 0.0)          # 1560 y 1702 no se explican en la mina de 1758: años sueltos
for _vid, _tx, _ic in (("V_BOCA", "LA MINA Y EL ALMACÉN DEL REY", I_AZOGUE), ("V_INGENIO", "PARA QUÉ SERVÍA EL MERCURIO", I_MERC), ("V_HORNO", "QUÉ ES LA PIÑA", I_PINA),
                       ("V_FUNDICION", "EL QUINTO REAL", I_BARRA), ("V_NOCHE", "LA PIÑA SIN QUINTAR", I_PINA), ("V_PLAYA", "EL CONTRABANDO", I_CONTRA), ("V_ROCA", "LA MINA", I_BOCA)):
    abajo_v(S, _vid, 1758, _tx, [_ic])
S.pz("PISOS", "ficha", X0, 2 * PASO + 1500, Y3 - 46, 520, "Entonces, el virrey cobraba su premio", titulo="LO DESVIADO, POR PISOS", texto=["I · EL PREMIO DEL VIRREY", "II · LO QUE SACABAN LOS CARGOS", "III · LAS DEUDAS SIN COBRAR", "IV · LOS IMPUESTOS PERDIDOS POR EL CONTRABANDO"],
     sub="Q, P. 122; P. 124", tam=28, filete="#b3261e", rot=-1)
S.rotulos = []
S.cierra()

# ══════════ s06 · Ulloa contra la red (el clímax: todo pasa en el tablero, de 1760 a 1765) ══════════
S = Esc("s06", "Ulloa contra la red", 5, "de «llega el honesto y gana el juicio» a «al honesto lo acusan de lo mismo, y pierde»",
        "el único silencio del episodio, después de «y perdió»: nada se mueve, no hay riel ni corcho. Las flechas entre Ulloa y Amat se encienden solo cuando la voz las dice")
A = S.A
YB = 1000
# notas 31 y 32: los años de este tramo se separan (480 px por año) y cada rótulo de flecha tiene su hueco: Aguirre deja libre «contactos en la corte»,
# Holgado baja y se aparta de las dos flechas entre Amat y Ulloa. No se aprieta nada
S.pz("ULLOA2", "foto", 1760, 900, YB, 210, "Ulloa metió presos a los veedores", src=RT + "medallon-ulloa.png", pie="ULLOA · GOBERNADOR", bando="denuncio", rot=-1.5)
S.expresion("ULLOA2", "decidido")
S.hito("h-veedores-1760", "en octubre de mil setecientos sesenta")
S.pz("VEEDORES", "ficha", 1760, 300, YP - 20, 420, "a los veedores", titulo="LOS VEEDORES DE LA MINA", texto=["CAMPUZANO Y AFINO · Y SU ASISTENTE, GORDILLO", "VEEDOR = ENCARGADO DE VIGILAR LA MINA"], sub="Q, P. 87 Y N. 64", tam=27,
     bando="investigado", segun="SEGÚN ULLOA", rot=-1)
suel = A("soltó a los presos")
S.pz("REJA", "recorte", 1760, 460, YP + 95, 250, tras="VEEDORES", desfase=0.4, src=rec(ESCN + "carcel/reja.png", RC + "legajo-secuestro.png"), z=40, prop=0.57, desde=[0, -300], cam=False, sale=round(suel + 0.3, 2))
S.fl("ULLOA2", "VEEDORES", "castigo", "PRESOS EN 1760", "metió presos", desfase=0.5, foco=14, lado=-1, tachaEn=round(suel + 0.5, 2))
S.pz("PELIGRO", "tira", 1760, 252, YB + 90, 560, "de forma peligrosa", texto=["Yerno y concuñado de un veedor", "sacaban mineral del estribo"], sub="SEGÚN ULLOA · Q, P. 86", tam=26)
silueta(S, "AGUIRRE", "aguirre", 1760, 1110, YP - 5, "defensores con contactos", "AGUIRRE · CLÉRIGO", "investigado", segun="SEGÚN ULLOA", w=185, rot=2, corredor={"VEEDORES": "CONTACTOS EN LA CORTE"})
S.expresion("AGUIRRE", "escribe")
S.fl("AGUIRRE", "VEEDORES", "proteccion", "CONTACTOS EN LA CORTE", "contactos en la corte", desfase=0.2)
S.hito("h-mesia-1761", "A fines de mil setecientos sesenta y uno")
# la línea clara (auditoría del riel, 2026-12-05): 1560 y 1622 no se explican en la pelea de Ulloa (años sueltos); el 1760 lo lleva el cursor y, de pestaña, quedaba pegado al 1761
S.olvida([1560, 1622], 0.0)
S.olvida(1760, 0.0)
silueta(S, "MESIA", "mesia", 1760, 1420, YP - 20, "un juez de Lima", "MESÍA · OIDOR DE LIMA", None, w=185, rot=-2)
S.expresion("MESIA", "suelta"); S.expresion("MESIA", "rompe-papel", "cortó su proceso")
S.pz("HOLGADO", "foto", 1760, 1400, YB + 330, 185, "el fiscal Diego de Holgado", src=SIL["juez"], pie="HOLGADO · FISCAL", rot=2, persona="holgado", cam=False)
# A17 (corcho bajo el riel, 11:21): la toma de Holgado dejaba las fotos de Aguirre y Mesía cortadas detrás del riel (~115 px); se abre hasta dejarlas enteras
S.plano(A("el fiscal Diego de Holgado") + 0.1, ["HOLGADO", "ULLOA2", "MESIA"], emax=1.2, motivo="«el fiscal Diego de Holgado le abrió a Ulloa…»: Holgado entra junto a los que defendían a los veedores; nada queda cortado bajo el riel")
S.expresion("HOLGADO", "documento")
S.fl("HOLGADO", "ULLOA2", "denuncia", "LE ABRE JUICIO DE RESIDENCIA", "le abrió a Ulloa", foco=6, curva=0.08, lado=1)   # lado 1: el rótulo tapaba la tira FAVOR (auditoría tipográfica 2026-12-08)
# auditoría de dirección del piso (2026-12-08): la toma ancha (0,875) es para la flecha de Amat a Ulloa, que se ve con sus dos extremos;
# acercarse a FAVOR y volver a abrir al segundo sería mover por mover. La tira pasa del nivel 3 al 2 (26 → 28), como las demás tiras de dato
S.pz("FAVOR", "tira", 1760, 900, YB + 330, 420, "a su favor", texto="PRIMERAS DECISIONES: A FAVOR DE ULLOA", sub="Q, P. 88", tam=28, filete="#5e6b4e")
S.hito("h-amat-1761", "el nuevo virrey, Manuel de Amat", barra=1.6)
S.pz("AMAT", "foto", 1760, 1960, YP + 112, 230, "Manuel de Amat", src=RT + "medallon-amat.png", pie="AMAT", bando="investigado", rot=1.5)
S.expresion("AMAT", "furioso-neutral"); S.expresion("HOLGADO", "acusa", "iniciaron nuevas investigaciones"); S.expresion("AMAT", "ceno", "iniciaron nuevas investigaciones", desfase=0.4)
inv = S.fl("AMAT", "ULLOA2", "denuncia", "NUEVAS INVESTIGACIONES", "iniciaron nuevas investigaciones", foco=7, curva=0.05, lado=-1)
S.mod("ULLOA2", "lo acusaron de los mismos delitos", desfase=0.3, sello={"texto": "ACUSADO", "en": None})
S.expresion("ULLOA2", "acusado-golpe", "lo acusaron de los mismos delitos", desfase=0.2)
S.sfx.append({"en": round(A("lo acusaron de los mismos delitos") + 0.3, 2), "nombre": "sello", "volumen": 0.45})
fur, sob, diez = A("furioso"), A("el soborno acostumbrado"), A("diez mil pesos")
am = EP.piezas["AMAT"][1]
bajo = am["y"] - (am["ancho"] * 0.88 / 0.8 + am["ancho"] * 0.26) / 2 + am["ancho"] * 0.06 + am["ancho"] * 0.88 / 0.8
EP.piezas["AMAT"][1]["foco"] = [round(fur - 0.25, 2), round(diez + 1.6, 2)]       # cambio de foco entre capas (transición 4): Amat sube y el tablero se desenfoca
S.pz("AMAT_FURIOSO", "fuera", 1760, 1903, bajo, 290, "furioso", desfase=0.0, src=EXP + "expresiones/amat-furioso.png", px=[1775, 2227], z=150, sale=round(sob - 0.15, 2), cam=False)
S.pz("AMAT_MANO", "fuera", 1760, 1903, bajo, 290, "el soborno acostumbrado", desfase=0.0, src=EXP + "expresiones/amat-mano-extendida.png", px=[1779, 2224], z=150, sale=round(diez + 1.5, 2), cam=False)
S.pz("RECREA6", "tira", 1760, 2230, YP + 244, 260, "furioso", desfase=0.35, texto=["RECREACIÓN", "SEGÚN ULLOA"], tam=22, z=215, sale=round(diez + 1.6, 2), cam=False)
S.plano(fur - 0.2, ["AMAT"], emax=1.3, motivo="«Amat estaba furioso»: a su foto; sale de su marco (la expresión es versión de Ulloa)")
S.sfx.append({"en": fur, "nombre": "golpe", "volumen": 0.4})
S.fl("ULLOA2", "AMAT", "dinero", "SOBORNO NEGADO: 10 000 PESOS", "se negó a pagarle", en=round(diez + 0.1, 2), foco=22, estado="no_paso", curva=0.22, lado=1,
     motivo="la flecha espera a la cifra: «diez mil pesos» cierra la frase")
S.plano(diez + 1.7, ["AMAT", "ULLOA2", "HOLGADO"], emax=1.05, motivo="vuelve a los dos: el soborno que no pasó")
S.pz("PREMIO6", "tira", 1760, 1960, YB + 200, 300, "para su bolsillo", texto="PREMIO", sub="10 000 PESOS · SEGÚN ULLOA", tam=50, filete="#b3261e", rot=-2)
S.pz("BOLSA6", "recorte", 1760, 2310, YB + 200, 130, tras="PREMIO6", desfase=0.4, src=RC + "bolsa-monedas.png", z=150, rot=7, cam=False)
S.equivale("PREMIO6", "≈ 1 MILLÓN DE SOLES DE HOY*", "para su bolsillo")      # tanda 4 (§26): en el respiro de 5 s que sigue a la cifra
pur = A("un purgatorio de continuos desabrimientos")
ul = EP.piezas["ULLOA2"][1]
bajo_u = ul["y"] - (ul["ancho"] * 0.88 / 0.8 + ul["ancho"] * 0.26) / 2 + ul["ancho"] * 0.06 + ul["ancho"] * 0.88 / 0.8
S.pz("ULLOA_AGOBIADO", "fuera", 1760, 903, bajo_u, 265, "un purgatorio", desfase=0.0, src=EXP + "expresiones/ulloa-agobiado.png", px=[1784, 2224], z=120, sale=round(A("Quiroz lo resume así") - 0.3, 2), cam=False)
S.pz("PURGATORIO", "tira", 1760, 280, YB + 90, 600, "un purgatorio de continuos desabrimientos", desfase=0.3, texto=["«un purgatorio de continuos", "desabrimientos»"], sub="ULLOA · Q, P. 83 Y N. 54 · DESABRIMIENTO: DISGUSTO · RECREACIÓN", tam=32, filete="#3E5C9E", sobre=("PELIGRO",))   # ocupa el sitio de PELIGRO, que sale 0,2 s antes
S.quita("PELIGRO", pur - 0.2)
S.hito("h-deja-peru-1764", "En mil setecientos sesenta y cuatro")
S.pz("RELEVO", "tira", 1764, 310, YP - 190, 420, "dejó el Perú", texto="Pidió el relevo una y otra vez", sub="DEJA EL PERÚ EN 1764 · Q, P. 84; P. 90", tam=27)
S.expresion("ULLOA2", "acusado-cansado", "dejó el Perú")
S.encima += EP.fijas("s06")
qr, fper, madrid = A("Quiroz lo resume así"), S.F("y perdió"), A("Madrid ya había aceptado relevar a Ulloa")
S.quita("RELEVO", madrid - 0.3)      # ya dijo lo suyo: deja sitio a la orden de Madrid y a las flechas de la cola (v6)
S.oculto.append([round(qr - 0.2, 2), round(madrid - 0.1, 2)])
S.beats.update({"sil_desde": round(fper + 0.1, 2), "sil_hasta": round(madrid - 0.15, 2)})
# ── v6 (guion-v6.md; nota de Gerson al A6, 10:45): después del silencio, cuatro tiempos, cada uno anclado a su frase ──
# 1. la orden de Madrid: a Amat le ordenan no interferir con la partida de Ulloa (Q, p. 90)
S.hito("h-orden-madrid-1764", "Madrid ya había aceptado relevar a Ulloa")
S.pz("ORDEN", "recorte", 1764, 150, YB + 40, 150, "Madrid ya había aceptado relevar a Ulloa", desfase=0.3, src=H8 + "orden-real-sello.png", z=120, rot=-3, cam=False)
S.pz("ORDEN_T", "tira", 1764, 470, YB + 60, 500, "no interferir con su partida", texto=["Madrid, julio de 1764: Ulloa pasa a Cuba", "Al virrey: no interferir con su partida"], sub="Q, P. 90", tam=26, cam=False)
# auditoría de dirección del piso (2026-12-08): el plano quedaba a 0,77 (la tira está abajo y con la cinta no pasa de 0,82) y, 5 s después, una
# toma automática a 0,79 sumaba RECREA6 y PREMIO6: ORDEN_T a 22 px. Un solo movimiento después del silencio, sin la cinta y a 1,0: Amat, el
# pliego con su sello y lo que ordena Madrid; quieta hasta Panamá. La mitad derecha queda de aire hacia donde entra la carta. `arriba=90`:
# la etiqueta del hito de 1764 queda fuera de cuadro, sobre el riel de cuadro
toma_lectura(S, madrid + 0.2, ["ORDEN_T", "ORDEN", "AMAT"], cinta=False, arriba=90, dura=1.2, motivo="«Madrid ya había aceptado relevar a Ulloa»: la orden llega a Amat")
# 2. la carta: de Panamá al propio Amat, a la cara (no a un juez ni al rey)
S.hito("h-carta-panama-1764", "desde Panamá, le escribió")
S.pz("PANAMA", "ficha", 1764, 860, YP + 42, 420, "una última carta", desfase=0.3, titulo="PANAMÁ · 5 DE DICIEMBRE DE 1764", texto="ÚLTIMA CARTA DE ULLOA, YA FUERA DEL PERÚ", sub="Q, P. 90 Y N. 74", tam=26, filete="#3E5C9E", rot=1)
S.pz("CARTA", "recorte", 1764, 1110, YP - 40, 150, tras="PANAMA", desfase=0.2, src=H8 + "carta-lacrada.png", z=120, rot=6, cam=False)
S.fl("PANAMA", "AMAT", "denuncia", "A LA CARA: CARTA A AMAT", "Iba dirigida al propio Amat", foco=12, curva=0.12, lado=-1,
     motivo="no es una denuncia ante un juez: la flecha va de Panamá a Amat, y su rótulo lo dice")
S.plano(A("Iba dirigida al propio Amat") + 0.2, ["PANAMA", "AMAT"], emax=1.0, dura=1.2, motivo="la carta sale de Panamá y va a Amat: los dos en el mismo cuadro")
S.pz("LISTA", "recorte", 1764, 1000, YB + 80, 200, "le reclamaba que, siendo virrey", desfase=0.2, src=H8 + "carta-lista-abierta.png", z=120, rot=-2)
S.pz("DELITOS", "tira", 1764, 972, YB + 350, 560, "había dejado delitos sin castigar", texto=["Los delitos que Amat dejó pasar sin castigo", "Entre ellos: su reemplazo por Beranger, un dependiente de Amat"],
     sub="LA LISTA COMPLETA NO ESTÁ EN EL LIBRO · Q, P. 90", tam=25)
S.pz("BERANGER", "foto", 1764, 1379, YB + 60, 170, "había dejado delitos sin castigar", desfase=0.8, src=H8 + "medallon-silueta-beranger.png", pie="BERANGER", rot=2,
     motivo="un nombre que la voz no dice: entra con la frase de los delitos, después de la tira que lo explica")
S.plano(A("le reclamaba que, siendo virrey") + 0.3, ["LISTA", "DELITOS", "BERANGER"], emax=1.05, dura=1.1, motivo="la lista: de quién son los delitos (de los que Amat dejó pasar)")
# 3. la copia a Madrid: el acusado de dejar delitos sin castigo pide castigo (Q, n. 74)
S.hito("h-copia-consejo-1765", "Quiroz la cita de una copia")
S.pz("CONSEJO", "ficha", 1765, 380, YP - 140, 420, "Esa copia la mandó el propio Amat", desfase=0.3, titulo="AMAT AL CONSEJO · LIMA, 3 DE MARZO DE 1765", texto="COPIA DE LA CARTA DE ULLOA", sub="Q, N. 74", tam=26, rot=-1)
S.pz("COPIA", "recorte", 1765, 700, YP - 60, 150, tras="CONSEJO", desfase=0.2, src=H8 + "copia-con-nota.png", z=120, rot=-5, cam=False)
S.fl("AMAT", "CONSEJO", "flujo", "COPIA A MADRID", "Esa copia la mandó el propio Amat", desfase=0.4, foco=10)
S.expresion("AMAT", "venganza-mirada-fria", "Esa copia la mandó el propio Amat", desfase=0.4)
S.pz("CITA74", "tira", 1765, 380, YB - 165, 560, "la conducta de Ulloa no quedara sin castigo", texto=["«la mala conducta de Ulloa y la necesidad que hay", "de que un hecho igual no quede sin castigo»"], sub="AMAT AL CONSEJO · Q, N. 74", tam=25, filete="#7B2D18", sobre=("PANAMA",))
S.plano(A("Esa copia la mandó el propio Amat") + 0.3, ["AMAT", "CONSEJO", "CITA74"], emax=1.0, dura=1.2, motivo="de Amat a Madrid: la copia y lo que pide")
pide = A("pidió que la conducta de Ulloa")
S.pz("AMAT_FURIOSO2", "fuera", 1760, 1903, bajo, 290, "pidió que la conducta de Ulloa", desfase=0.0, src=EXP + "expresiones/amat-furioso.png", px=[1775, 2227], z=150, sale=round(pide + 3.2, 2), cam=False)
S.pz("RECREA6B", "tira", 1760, 2230, YP + 244, 260, "pidió que la conducta de Ulloa", desfase=0.35, texto=["RECREACIÓN", "SEGÚN LA COPIA"], tam=22, z=215, sale=round(pide + 3.2, 2), cam=False)
# sin flecha de castigo: en el tablero no hay ruta libre que no cruce otra pieza (auditoría A7); lo dicen la cita de la n. 74 y la expresión de Amat
S.plano(pide - 0.2, ["AMAT", "CONSEJO", "CITA74"], emax=1.05, dura=1.0, motivo="«pidió que la conducta de Ulloa no quedara sin castigo»: el acusado acusa")
# 4. la venganza (v6.1, texto de Gerson): Alasta se presenta antes de la venganza: entra libre y, con «lo metió preso», tras la reja (Q, p. 90)
S.hito("h-alasta-preso", "Juan de Alasta, no")
S.pz("ALASTA", "foto", 1764, 320, YB - 225, 200, "Juan de Alasta, no", src=H8 + "medallon-silueta-alasta-libre.png", pie="ALASTA", rot=-2, cam=False)
S.pz("FIADOR", "tira", 1764, 470, YB + 340, 520, "su partidario y su fiador", texto=["PARTIDARIO Y FIADOR DE ULLOA", "FIADOR = EL QUE RESPONDE POR OTRO CON SUS BIENES"], sub="Q, P. 90", tam=25, cam=False)
S.plano(A("Juan de Alasta, no") + 0.2, ["ALASTA", "FIADOR", "AMAT"], emax=0.95, dura=1.0, motivo="Alasta, que seguía en el Perú: se presenta antes de la venganza")
preso = A("En venganza, Amat lo metió preso")
_al = EP.piezas["ALASTA"][1]      # la foto tras la reja va exactamente donde quedó la de Alasta libre (el motor pudo correrla)
S.pz("ALASTA_PRESO", "foto", 1764, _al["x"] - EP.x(1764), _al["y"], _al["ancho"], "En venganza, Amat lo metió preso", desfase=0.9, src=H8 + "medallon-silueta-alasta-preso.png", pie="ALASTA", rot=-2, cam=False, libre=True,
     motivo="la misma foto, ahora tras la reja: entra cuando la voz dice «lo metió preso»")
S.quita("ALASTA", preso + 1.0)
S.fl("AMAT", "ALASTA_PRESO", "castigo", "PRESO EN VENGANZA", "En venganza, Amat lo metió preso", desfase=1.1, foco=12, curva=-0.1, motivo="espera a que la foto de Alasta tras la reja esté clavada")
S.mod("ALASTA_PRESO", "señales de locura", desfase=0.5, sello={"texto": "PRESO", "clase": "represalia", "en": None})
fin6 = S.F("señales de locura")
S.acta(fin6 + 2.4, "denuncio", "DENUNCIANTE · EP. 1", RT + "medallon-ulloa.png", [("NOMBRE", "ANTONIO DE ULLOA (1716-1795)"), ("CARGO Y AÑOS", "GOBERNADOR DE HUANCAVELICA · 1758-1764"),
       ("QUÉ HIZO", "DENUNCIÓ EL FRAUDE Y ENCARCELÓ A LOS VEEDORES"), ("CUÁNTO DINERO SE LLEVÓ", "NO CONSTA EN EL LIBRO · SEGÚN ÉL, NO PAGÓ EL SOBORNO DE 10 000"),
       ("QUÉ LE PASÓ", "HOLGADO Y AMAT LO ACUSARON DE LO MISMO QUE ÉL DENUNCIÓ; DEJÓ EL PERÚ EN 1764"),
       ("FUENTE", "Q, PP. 83-90")], sello=("ACUSADO", "rojo"))
S.rotulos = [r for r in EP.rotulos("s06") if "ULLOA" not in json.dumps(r, ensure_ascii=False)]       # el nombre ya está bajo su foto (§20.7)
S.cierra()

# ══════════ s07 · la rebelión y la reforma ══════════
S = Esc("s07", "la rebelión y la reforma", 4, "de «la Corona reforma» a «reforma después de una rebelión, y los nuevos funcionarios hacen lo mismo»")
A = S.A
CORR = JUEZR        # no hay medallón propio del corregidor: va la silueta con vara (la vara era la insignia del corregidor)
S.hito("h-amat-deja-1776")   # v6.3: cierra la barra de Amat; la voz y el riel dicen solo el año
S.hito("h-areche-1777", "Desde mil setecientos setenta y siete", barra=1.0)
silueta(S, "ARECHE", "areche", 1777, -40, YP, "José Antonio de Areche", "ARECHE · VISITADOR", "denuncio", w=200, rot=-1.5, cam=False)
S.expresion("ARECHE", "avanza-informe")     # tanda 3 (§25.1): llega con el informe; se va impopular, abajo
S.pz("VISITADOR", "tira", 1777, -480, YP - 20, 560, "un visitador", texto="VISITADOR = ENVIADO DEL REY CON AMPLIOS PODERES", sub="Q, P. 110", tam=26, cam=False)
# auditoría de dirección del piso (2026-12-08): la toma automática sumaba CITA74 y abría a 0,78 sobre toda la hoja de Amat (15 piezas):
# VISITADOR a 22 px, leída como parte de esa hoja. Personaje nuevo y sección nueva: Areche y qué es un visitador, con la cinta, a 1,0
toma_lectura(S, A("José Antonio de Areche") - 0.75, ["VISITADOR", "ARECHE"], motivo="«José Antonio de Areche, un visitador»: el personaje nuevo y lo que es")
S.pz("COPIA", "imagen", 1777, -350, 900, 220, "una copia del informe secreto", src=P5 + "libro-manuscrito.png", aspecto=0.75, pie="LA COPIA DE ARECHE", recreacion=True, rot=-3)
S.pz("RENTAS", "tira", 1777, 80, 900, 460, "más rentas para la Corona", texto="LA META: MÁS RENTAS PARA LA CORONA", sub="SEGÚN QUIROZ · P. 63", tam=27)
S.hito("h-rebelion-1780", "En mil setecientos ochenta")
# nota 34: cuando pide abolir el corregidor y el reparto, están el medallón del corregidor y la mulita con su cobro
ped, fped = A("Pedía abolir el corregidor"), S.F("Pedía abolir el corregidor")
t_rep7 = A("el reparto, el tributo")
cuz = [c for c in EP.lugar("s07", 1) if c["tipo"] != "caja"]          # las cuatro cajas de texto del A3 dejan su lugar a las figuras
for c in cuz:
    if "medallon-silueta-cacique" in c.get("src", ""):          # ya hay retrato (recreado: no hay retrato de época)
        c.update(src=RT + "tupac-amaru-de-pie.png", x=1560, y=520, w=300, recreacion=True, piso=True)   # Gerson, 3 de diciembre de 2026: la candidata E de recursos_v7.md, de pie
cuz += [Tx("PEDÍA ABOLIR:", 480, 520, ped, 40, w=420),
        Im(sil7("corregidor", "erguido"), 250, 835, 220, ped + 0.3, etiqueta=etq("EL CORREGIDOR", ped + 0.5)), Im(E_R + "mula-sacos.png", 620, 800, 300, t_rep7, piso=True, z=0.3, etiqueta=etq("EL REPARTO", t_rep7 + 0.2)),
        Im(RC + "moneda-plata.png", 770, 880, 64, t_rep7 + 0.3, piso=True, z=0.35), Tx("EL TRIBUTO", 1048, 986, A("el tributo y la mita"), 40, w=360), Tx("LA MITA", 1356, 986, A("la mita"), 40, w=280),
        Tx("Q, P. 112", 560, 1030, ped + 1.0, 22, fuente="mono", color="ocre", w=260)]
S.ventana("V_CUZCO", 1780, 330, "EL CUZCO · 1780", cuz, "una gran rebelión", A("en la tradición de Guamán Poma") - 0.4, rot="1780")
_v = abajo_v(S, "V_CUZCO", 1780, "EL CUZCO", [I_TUPAC], ancla="der")                     # la rebelión de 1780 (Q, pp. 112-113)
abajo_v(S, "V_CUZCO", 1777, "ARECHE", [I_ARECHE], ancla="izq")                            # «Desde 1777 lo intentó José Antonio de Areche» (Q, p. 110)
S.olvida(1776, _v["a"] - 0.3)        # 1776 y 1777, pegados: queda el de Areche, que la foto explica
S.pz("TUPAC", "foto", 1780, -130, YP, 200, "Túpac Amaru Segundo", src=RT + "tupac-amaru-de-pie.png", origen=1135, recorte={"cx": 0.5, "cy": 0.4, "ancho": 0.56},
     pie="TÚPAC AMARU II · RECREACIÓN", bando="denuncio", rot=1.5)   # la candidata E, encuadrada de medio cuerpo en la foto del corcho
S.pz("TRADICION", "tira", 1780, -330, 1150, 560, "en la tradición de Guamán Poma", texto=["HACIA 1615 · GUAMÁN POMA", "1749 · ULLOA Y JUAN", "1780 · TÚPAC AMARU II"], sub="LA MISMA DENUNCIA, A LO LARGO DE 165 AÑOS · Q, PP. 112-113", tam=30, filete="#3E5C9E")
S.luz("h-rebelion-1780", A("en la tradición de Guamán Poma"), A("En mil setecientos ochenta y cuatro"))
S.mod("TUPAC", "Fue apresado y ejecutado", desfase=0.5, sello={"texto": "APRESADO Y EJECUTADO", "clase": "represalia", "en": None})
S.sfx.append({"en": round(A("Fue apresado y ejecutado") + 0.5, 2), "nombre": "sello", "volumen": 0.45})
# tanda 3 (§25.6): la fecha de la ejecución no está en Quiroz. Su fuente va una sola vez, en una tira junto a la foto de Túpac Amaru
# (la etiqueta del riel no la repite: RIEL["h-ejecucion-1781"]["fuente_en"]), y la cámara se queda en él lo que tarda en leerse.
# La cuenta mide solo el tiempo entre dos fechas del riel: no une a Amat con la ejecución. «CASI»: la voz y el riel dicen solo 1776;
# el mes (julio) está en linea.json como fuente externa y la distancia, [INF].
S.hito("h-ejecucion-1781")
# (G5, auditoría del riel del 5 dic.: sin cuentas escritas en la línea; antes «1776 · CASI 5 AÑOS»)
# (TUPAC queda en y 1350: el motor la baja 720 px bajo V_CUZCO; la tira va a su derecha, a su altura)
S.pz("FUENTE_1781", "tira", 1780, 240, 1330, 430, "mayo de mil setecientos ochenta y uno", texto="FECHA DE LA EJECUCIÓN", sub="NO ESTÁ EN QUIROZ", ref="REAL ACADEMIA DE LA HISTORIA · CH. WALKER (2014)", tam=26, cam=False)   # tanda 4 (§24.8): la fuente, chica en la esquina
# auditoría de dirección del piso (2026-12-08): tres movimientos en 8,5 s para tres piezas juntas (la vuelta a 0,75, el plano del sello y el de la
# fuente) dejaban la síntesis de 165 años a 21 px y la fuente a 21. Una sola toma de lectura para el párrafo, al asentarse la vuelta de la foto:
# sin la cinta, a 1,0, Túpac Amaru, la síntesis y el lugar de la fuente; quieta hasta la foto de lo abolido. El sello queda más grande que con
# el plano de antes (0,946) y la vuelta ancha, que orienta (la foto del Cuzco vuelve a su lugar), se conserva. `corre=-270`: el borde
# izquierdo de la síntesis cae en el margen 96 y Túpac Amaru en el tercio 640; la mitad derecha, de aire hacia la foto de lo abolido
toma_lectura(S, A("en la tradición de Guamán Poma") + 1.0, ["TRADICION", "TUPAC", "FUENTE_1781"], cinta=False, corre=-270, dura=1.0,
             motivo="el párrafo de Túpac Amaru: la tradición, el sello de la ejecución y la fuente de su fecha, en un mismo cuadro")
S.quita("FUENTE_1781", A("abolió dos de las cosas"))   # ya leída, se descuelga mientras la cámara está dentro de V_ABOLIDO: no le quita sitio a s08
S.hito("h-intendencias-1784", "En mil setecientos ochenta y cuatro")
# (G5, auditoría del riel del 5 dic.: sin cuentas escritas en la línea; antes «1780 · 4 AÑOS»)
# nota 35: los dos abolidos se tachan con una X de recorte y pasan de color a gris; la mulita lleva su cobro. Llega el intendente; y cuando la voz dice que
# asumió «la misma autoridad despótica», a la mula se le cae la X y vuelve el color: la venta forzada siguió
ab, dos_, inten, desp = A("abolió dos de las cosas"), A("los corregidores y el reparto"), A("un intendente manejaba"), A("la misma autoridad despótica")
sigue = A("la venta forzada a los indios siguió")
# tanda 3: el corregidor, erguido, queda derrotado cuando la X lo tacha (silueta v7 con postura, corte con fundido corto)
corr7 = PZ.gris(Im(sil7("corregidor", "erguido"), 380, 560, 300, ab + 0.3, etiqueta=etq("EL CORREGIDOR", ab + 0.5, size=30),
                   expresiones=[{"en": round(dos_ + 0.25, 2), "src": sil7("corregidor", "derrotado")}]), dos_ + 0.25)
# tanda 4: la mula terca (recursos_v7.md, «remate con humor: es la mula, no las víctimas»). Es la mula del reparto, con sus sacos: la tachan
# con los corregidores y, con «la venta forzada a los indios siguió», se le cae la X, vuelve el color y se planta y rebuzna (8 cuadros, una vez,
# anclada a esa frase). Aquí y no en V_CUZCO: lejos de la foto de Túpac Amaru (la duda de recursos_v7.md, punto 4). Lo quieto lo pone el motor
mula7 = PZ.gris(PZ.figura("mula-terca", 1500, 705, 352, ab + 0.6, semilla=1, cps=8, bucle=False, z=0.3, entra="cae", piso=True,
                          etiqueta=etq("EL REPARTO", ab + 0.8, size=30)), dos_ + 0.95, vuelve=sigue)
# el rebuzno (cuadros 4 a 6, la boca abierta) cae en la pausa después de «siguió»: ahí se oye entero y en sincronía (pedido de Gerson
# del 3 de diciembre, «el rebuzno de la mula terca»; sonido_v2_2026-12-03.md). Antes arrancaba con el color y rebuznaba bajo «a los indios»
mula7["cuadros"]["arranca"] = round(S.F("la venta forzada a los indios siguió") + 0.05 - 3 / 8, 2)
cobro7 = PZ.gris(Im(RC + "monedas-plata-monton.png", 1730, 690, 190, ab + 0.9, piso=True, z=0.35), dos_ + 0.95, vuelve=sigue)
abol = [L("pueblo-puna.jpg", nivel=0.5), nubes(190, 340, op=0.2), Tx("LA CORONA ABOLIÓ, EN 1784:", 960, YT, ab, 44), Tx("Q, P. 114", 960, YT + 60, ab + 0.5, 22, fuente="mono", color="ocre", w=260),
        corr7, mula7, cobro7, *PZ.equis(380, 560, 340, 340, dos_ + 0.2), *PZ.equis(1560, 560, 620, 400, dos_ + 0.9, quita=sigue - 0.1),
        Im(sil7("intendente", "pesa-monedas"), 960, 560, 300, inten, etiqueta=etq("EL INTENDENTE", inten + 0.2, size=30),
           expresiones=[{"en": round(desp, 2), "src": sil7("intendente", "manda")}]),   # maneja las rentas; con «autoridad despótica», manda Tx("MANEJA LAS RENTAS SIN PASAR POR EL VIRREY", 960, 850, inten + 0.8, 28, w=640),
        Tx(["«la misma autoridad despótica", "que los corregidores»"], 960, 960, desp, 36, color=ROJ, w=1100, enfasis="despótica", fuente="libro"), Tx("Q, P. 117", 960, 1045, desp + 0.5, 22, fuente="mono", color="ocre", w=260),
        Tx("LA VENTA FORZADA SIGUIÓ", 960, 350, sigue + 0.2, 32, color=DOR, w=560, enfasis="SIGUIÓ")]
S.ventana("V_ABOLIDO", 1784, 400, "1784 · LO QUE SE ABOLIÓ", abol, "abolió dos de las cosas", A("Los reformadores tampoco duraron") - 0.2, rot="1784")
_v = abajo_v(S, "V_ABOLIDO", 1784, "LAS INTENDENCIAS", [I_INTEND], ancla="der")            # Q, p. 114
abajo_v(S, "V_ABOLIDO", 1780, "EL CUZCO", [I_TUPAC], ancla="izq")                          # de la rebelión a la reforma
S.olvida(1781, _v["a"] - 0.3)
S.olvida(1780, _v["b"] + 0.6)        # de vuelta al corcho quedan 1784 y el cursor: sin pestañas pegadas
S.sfx.append({"en": round(dos_ + 0.2, 2), "nombre": "golpe", "volumen": 0.4})
S.sfx.append({"en": round(dos_ + 0.9, 2), "nombre": "golpe", "volumen": 0.4})
# (la tira «abolidos en 1784» ya no va: lo dice el título de la foto, una sola vez: §20.7)
S.pz("INTEND", "foto", 1784, 900, 962, 190, "un intendente manejaba", src=INTEN, origen=648, pie="INTENDENTES", bando="investigado", rot=1, persona="intendente")
S.expresion("INTEND", "manda")      # en el corcho queda como sale de la ventana: el que manda (la cámara está en V_ABOLIDO cuando se clava)
S.hito("h-recaudacion-1785", "la recaudación creció", barra=1.8, etiqueta=False)
S.pz("DESPOTICA", "tira", 1784, 400, 1220, 560, "la misma autoridad despótica", texto=["«la misma autoridad despótica", "que los corregidores»"], sub="Q, P. 117 · LA VENTA FORZADA SIGUIÓ", tam=28, filete="#7B2D18")
S.hito("h-escobedo-1787", "a su sucesor")
# nota 36: no se halló retrato de Escobedo: va la silueta de visitador con toga
S.pz("ESCOBEDO", "foto", 1787, 450, YP + 20, 185, "a su sucesor", desfase=0.3, src=P5 + "medallon-silueta-visitador-togado.png", origen=648, pie="ESCOBEDO", rot=2, persona="escobedo")
S.expresion("ESCOBEDO", "retirado")   # tanda 3: llamado a Madrid, se va con las manos vacías
# (Areche «se-va» no va: cuando la voz dice «Areche se fue impopular» la cámara está en V_ABOLIDO y él queda 1300 px fuera de cuadro;
# un plano que lo alcance abre a 0,6 y corta a Escobedo. Mismo criterio que Castelldosrius en s03: una cara que no se ve no se cambia)
S.rotulos = []
S.cierra()

# ══════════ s08 · residencias que no castigaban (en una franja más baja del tablero, bajo 1777-1791) ══════════
S = Esc("s08", "residencias que no castigaban", 4, "de «había juicios» a «los juicios no castigaban: el virrey que acusó a Ulloa queda sin pena registrada, los castigos caen abajo y la mina que Ulloa entregó se viene abajo»",
        "la escena del sello: casi todo en el tablero; la única salida es el derrumbe de 1786, sin personas")
A = S.A
# la franja de s08 baja 140 px (era 1560 y 2060): pegada bajo las piezas de s07 (DESPOTICA, INTEND), con la cámara cerca sus tiras
# quedaban asomando bajo el riel de cuadro (s08 15:51–16:09 y 16:42–16:51; auditoría del riel, 2026-12-05). Con aire entre las dos
# franjas, el encuadre deja lo de s07 fuera de cuadro, por encima. s09 vuelve a YC = 1560
YC, YD = 1700, 2500
S.pz("INEFICACIA", "tira", 1777, -164, YC - 20, 480, "de prominente ineficacia", texto=["JUICIOS DE RESIDENCIA:", "«DE PROMINENTE INEFICACIA»"], sub="Q, P. 69", tam=30, filete="#b3261e")
S.pz("ABSUELTOS", "tira", 1777, -164, YC + 220, 520, "absueltos o reprendidos levemente", texto=["«…absueltos o reprendidos", "levemente»"], sub="Q, P. 69", tam=28)
S.hito("h-residencia-1717", "Algunos virreyes perdieron el cargo")
S.hito("h-guirior-1780", "Algunos virreyes perdieron el cargo", desfase=0.3)
S.pz("GUIRIOR", "foto", 1777, 390, YC + 21, 200, "Algunos virreyes perdieron el cargo", src=RT + "medallon-guirior.png", pie="GUIRIOR", bando="investigado", rot=-2, sello={"texto": "ABSUELTO", "en": round(A("Algunos virreyes perdieron el cargo") + 1.3, 2)})
S.expresion("GUIRIOR", "ansioso"); S.expresion("GUIRIOR", "alivio", "Algunos virreyes perdieron el cargo", desfase=1.3, motivo="con su sello ABSUELTO"); S.foco("GUIRIOR")
S.pz("NINGUNA", "tira", 1777, 330, YC + 270, 620, "el libro no registra", texto="PENA POR CORRUPCIÓN EN SU RESIDENCIA: NINGUNA EN EL LIBRO", sub="Q, P. 95; PP. 111-112", tam=25)
S.pz("AMAT_R", "foto", 1777, 1000, YC, 230, "Amat, el que acusó a Ulloa", src=RT + "medallon-amat.png", pie="AMAT · SU RESIDENCIA", bando="investigado", rot=1.5)
S.expresion("AMAT_R", "venganza-inquieto"); S.foco("AMAT_R")
S.pz("CORRUPTELAS", "tira", 1777, 1000, YC - 235, 480, "múltiples corruptelas", texto="«múltiples corruptelas»", sub="SEGÚN QUIROZ · P. 106", tam=30, filete="#7B2D18")
S.mod("AMAT_R", "fraude de alto vuelo", exagera={"en": None, "nivel": 3, "lentes": 1})
S.mod("AMAT_R", "la apropiación de joyas", pegados=[{"src": EXP + "utileria/anillos.png", "x": -0.05, "y": 0.86, "ancho": 0.34, "rot": -10, "en": None}])
tj = A("la apropiación de joyas")
EP.piezas["AMAT_R"][2][-1][1]["pegados"].append({"src": EXP + "utileria/cofre-joyas.png", "x": 1.08, "y": 0.9, "ancho": 0.46, "rot": 6, "en": round(tj + 0.5, 2)})
S.pz("CARGOS_R", "tira", 1777, 1000, YC + 260, 400, "joyas y propiedades", desfase=0.4, texto="CARGOS DE SU RESIDENCIA", sub="NO ES UNA SENTENCIA · Q, P. 106", tam=25)
S.pz("FIADORES", "tira", 1777, 1560, YC - 210, 480, "le exigieron fiadores", texto="LE EXIGEN FIADORES: 100 000 PESOS", sub="Q, P. 108", tam=27)
S.expresion("AMAT_R", "venganza-desden", "le exigieron fiadores", desfase=0.5); S.foco("FIADORES")
# nota 37: los que demandan tienen cuerpo: nobles y mercaderes de Lima que lo señalan (figuras genéricas, sin rostro de nadie)
# §25.3: ahora son cuatro figuras que actúan (ciclos v7), desfasadas para que el grupo proteste sin moverse a la vez; miran a Amat (izquierda)
S.pz("ACREEDORES", "recorte", 1777, 1560, YC + 10, 500, "Nobles y mercaderes de Lima", src=PZ.cuadros_figura("criollo-senala")[0][0], prop=0.5625, z=45, desde=[260, 0],
     figuras=[dict(f, dy=f["dy"] + 140) for f in PZ.grupo([("criollo-senala", -175, 1, False), ("criollo-papel", -55, 2, False), ("criollo-baston", 65, 3, False), ("criollo-libro", 180, 4, False)], 270)])
S.foco("ACREEDORES")
S.pz("DEMANDAS", "tira", 1777, 1560, YC + 260, 480, "lo demandaron", texto="DEMANDAS: MÁS DE 750 000 PESOS", sub="NOBLES Y MERCADERES DE LIMA · Q, PP. 108-109", tam=27)
S.equivale("DEMANDAS", "≈ 75 MILLONES DE SOLES DE HOY*", "lo demandaron por más de setecientos cincuenta mil")      # tanda 4 (§26)
S.hito("h-residencia-amat-1777", "El juicio de residencia de Amat")
nod = A("el libro no dice cómo terminó")
S.mod("AMAT_R", "el libro no dice cómo terminó", desfase=0.85, sello={"texto": "SIN PENA REGISTRADA", "en": None})
S.expresion("AMAT_R", "venganza-ofendido", "el libro no dice cómo terminó"); S.foco("AMAT_R", "el libro no dice cómo terminó", hasta=round(S.F("el libro no dice cómo terminó") + 0.6, 2))
S.sfx.append({"en": round(nod + 0.45, 2), "nombre": "sello", "volumen": 0.45})
# tanda 4 (§25.7): los lentes caen al final, con el sello SIN PENA REGISTRADA y después del último gesto (ofendido): los gestos se ven a cara descubierta
S.lentes("AMAT_R", "el libro no dice cómo terminó", desfase=1.3, motivo="después del gesto ofendido y del sello SIN PENA REGISTRADA")
f8 = S.F("el libro no dice cómo terminó")
h8 = S.acta(f8 + 0.9, "investigado", "EP. 1 · LA PLATA Y EL MERCURIO", RT + "medallon-amat.png", [("NOMBRE", "MANUEL DE AMAT Y JUNYENT"), ("CARGO Y AÑOS", "VIRREY DEL PERÚ · 1761-1776"),
            ("QUÉ HIZO", "«MÚLTIPLES CORRUPTELAS», SEGÚN QUIROZ"), ("CUÁNTO DINERO SE LLEVÓ", "NO CONSTA EN EL LIBRO"),
            ("QUÉ LE PASÓ", "LE PIDIERON FIADORES POR 100 000 PESOS; LO DEMANDARON POR MÁS DE 750 000; SIN SENTENCIA EN EL LIBRO"),
            ("FUENTE", "Q, PP. 106-109")], sello=("SIN PENA REGISTRADA", "gris"))
# mascota 8 (escalón 3; nota 38): entran antes y con movimiento (el gato llega caminando mientras se habla del juicio más largo, el cuervo baja volando), hacen su número
# cuando cae el sello y se quedan: no desaparecen
ar = EP.piezas["AMAT_R"][1]
jl = A("El juicio de residencia de Amat")
gx8, gy8 = ar["x"] - 330, ar["y"] + 260
S.mascota(8, 3, "el gato llega caminando, se sienta junto a Amat, mira el sello, se mira, y estira las dos patas para que lo esposen: nadie viene; se queda sentado", "gato", [
    {"en": jl + 0.2, "x": gx8 - 520, "y": gy8, "pose": "camina", "alto": 280, "opacidad": 0}, {"en": jl + 0.25, "dura": 2.4, "x": gx8, "y": gy8, "pose": "camina", "opacidad": 1},
    {"en": jl + 2.7, "x": gx8, "y": gy8, "pose": "sentado"}, {"en": h8 + 0.2, "x": gx8, "y": gy8, "pose": "reojo"}, {"en": h8 + 1.3, "x": gx8, "y": gy8, "pose": "patas-adelante"},
    {"en": h8 + 4.4, "x": gx8, "y": gy8, "pose": "sentado"}], alto=280, z=40)
cx8, cy8 = ar["x"] + 330, ar["y"] + 210
S.mascota(8, 3, "el cuervo baja volando, mira, se tapa los ojos con un ala y se queda espiando", "cuervo",
          PZ.vuelo(cx8 + 520, cy8 - 380, cx8, cy8, jl + 1.6, 1.4, "ladeado", alto=150) + [{"en": h8 + 1.7, "x": cx8, "y": cy8, "pose": "tapa-ojos"}, {"en": h8 + 4.6, "x": cx8, "y": cy8, "pose": "espia"}], alto=150, z=50)
S.plano(h8 + 0.3, ["AMAT_R", "CARGOS_R"], emax=1.25, motivo="vuelve del acta al sello: al que más cargos tuvo no le pasa nada (mascota 8, escalón 3)")
S.pz("HISTORIADOR", "tira", 1777, 620, YD, 640, "el historiador no es un juez", texto=["El historiador no es un juez:", "sin sentencia no quiere decir sin corrupción"], sub="QUIROZ · P. 43", tam=27, cam=False)
S.hito("h-oficial-1711", "o sobre los que denunciaban")
S.pz("MEDIANOS", "tira", 1777, 618, YD + 150, 600, "funcionarios medianos", texto=["Los castigos claros: funcionarios medianos", "y los que denunciaban (Alasta; el oficial de 1711)"], sub="Q, P. 90; P. 96", tam=25, cam=False)
# A17 (corcho bajo el riel, ~16:40): la toma automática se abría a 0,68 y dejaba seis piezas cortadas detrás del riel. Las dos tiras de la conclusión
# pasan a otra hoja, debajo de la columna de Amat (YD: la tira «≈ 75 millones» quedaba a 110 px y ningún encuadre la dejaba fuera), una sobre otra con el
# borde izquierdo común (composición: B, escalones), solas y centradas. La cámara llega a la hoja con la primera tira y se queda quieta
# cuando la segunda se clava debajo (antes, la tira del historiador quedaba arriba con el cuadro vacío)
_t8 = [_caja_pieza(EP.piezas[i][1], MARCO) for i in ("HISTORIADOR", "MEDIANOS")]
S.tomas_extra.append({"en": round(A("el historiador no es un juez") - 0.75, 2), "dura": 0.95, "x": round((_t8[0][0] + _t8[0][2]) / 2), "y": round((_t8[0][1] + _t8[1][3]) / 2),
                      "escala": 1.2, "peso": "pesado", "ano": EP.piezas["HISTORIADOR"][3], "_ids": ["HISTORIADOR", "MEDIANOS"],
                      "motivo": "«el historiador no es un juez»: la hoja de la conclusión, centrada; la cámara se queda quieta cuando llega la segunda tira debajo"})
S.hito("h-empleados-presos", "un intendente metió presos", etiqueta=False)
S.pz("EMPLEADOS", "ficha", 1777, 2230, YC + 40, 400, "a tres empleados", titulo="TRES EMPLEADOS DE LA MINA", texto="PRESOS POR UN INTENDENTE, A FINES DE LA DÉCADA DE 1780", sub="Q, P. 118, N. 142", tam=27, bando="investigado", rot=-1, cam=False,
     sello={"texto": "PRESOS Y SIN BIENES", "en": round(A("les confiscó sus bienes") + 0.3, 2)})
# A17: la ficha de los empleados, sola y corrida a la derecha: a la izquierda, a 184 px, quedan las tiras de las demandas a Amat (si entran a medias, el
# borde las corta); arriba, las fotos de 1780-1784 quedan fuera de cuadro. Borde izquierdo en x = 19910 (las tiras llegan a 19906).
_ce = _caja_pieza(EP.piezas["EMPLEADOS"][1], MARCO)
_xi = max(_caja_pieza(EP.piezas[i][1], MARCO)[2] for i in ("FIADORES", "DEMANDAS", "DEMANDAS_SOLES")) + 4
S.tomas_extra.append({"en": round(A("a tres empleados") - 0.2, 2), "dura": 1.0, "x": round(_xi + 960 / 1.2), "y": round((_ce[1] + _ce[3]) / 2), "escala": 1.2, "peso": "pesado",
                      "ano": EP.piezas["EMPLEADOS"][3], "_ids": ["EMPLEADOS"], "motivo": "«a tres empleados»: su ficha y el sello que le cae; las tiras de la conclusión quedaron abajo, en su hoja"})
S.hito("h-derrumbe-1786", "En mil setecientos ochenta y seis")
S.ventana("V_DERRUMBE", 1786, 780, "HUANCAVELICA · 1786", EP.lugar("s08", 1), "una parte de la mina", A("Un viejo minero") - 0.3, rot="1786")
abajo_v(S, "V_DERRUMBE", 1786, "HUANCAVELICA", [I_DERRUMBE])                              # «En 1786, una parte de la mina de Huancavelica se vino abajo» (Q, p. 118)
S.olvida([1780, 1781, 1784], 0.0)    # la rebelión y las intendencias no se explican en los juicios de residencia: años sueltos y pegados al cursor
S.hito("h-minero-1791", "Un viejo minero")
S.pz("MINERO", "foto", 1791, 310, YP - 100, 190, "Un viejo minero", src=P5 + "medallon-silueta-viejo-minero.png", pie="UN VIEJO MINERO", rot=2)
S.expresion("MINERO", "testifica"); S.expresion("MINERO", "advierte", "todos aseguraban")
S.pz("CITA_MINERO", "tira", 1791, 780, YP - 100, 560, "todos aseguraban", texto=["Desde que Ulloa la entregó,", "todos aseguraban que se iba a caer"], sub="DECLARÓ EN 1791 · Q, P. 118, N. 142", tam=27)
# G (Gerson, 2026-12-05): la pregunta nueva de la ESC 8, «¿hasta dónde había llegado?», va una vez, sobre negro y en grande (regla G11), con la voz; la vieja («¿quién podía pararlo?») ya no está
t_q0 = round(A("hasta dónde había llegado") - 0.15, 2)
t_q1 = round(max(S.F("hasta dónde había llegado") + 0.4, t_q0 + 2.6), 2)
S.encima += [{"tipo": "velo", "color": "#0b0a09", "x": 960, "y": 540, "en": t_q0, "sale": t_q1, "entra": "aparece", "dura": 0.3, "fija": True, "opacidad": 1},
             {"tipo": "texto", "texto": "¿HASTA DÓNDE HABÍA LLEGADO?", "x": 960, "y": 520, "w": 1800, "size": 118, "color": "papel", "fuente": "libro", "fija": True, "negrita": True, "en": round(t_q0 + 0.2, 2), "sale": t_q1, "clase": "cita"}]
S.encima += EP.fijas("s08")
S.oculto.append([round(A("Alfonso Quiroz lo dice así") - 0.2, 2), S.fin])
S.rotulos = [r for r in EP.rotulos("s08") if "PENA POR" not in json.dumps(r, ensure_ascii=False)]       # ya está en su tira (§20.7)
S.cierra()

# ══════════ s09 · la cuenta de la colonia (v6: una sola década, dos varas de medir; nota de Gerson al A6) ══════════
S = Esc("s09", "la cuenta de la colonia", 3, "de «se robaba» a «lo desviado era casi seis de cada diez pesos del gasto y cuatro de cada cien de la economía: "
        "los mismos dos millones, dos varas de medir; en los años de Ulloa, más de la mitad del gasto»",
        "una sola columna que no cambia de lugar ni de ancho, medida con dos reglas: cuando entra el PBI se aprieta la regla, no la plata")
A = S.A
YC = 1560           # la franja de s09 no cambia (s08 bajó la suya)
ent9 = A("Entonces, según la cuenta de Quiroz")
# hoja 6 de la auditoría: la tira ya no repite la frase de la voz («Quiroz no buscó condenas: sacó la cuenta»); dice lo que la voz no da
S.pz("CUENTA", "tira", 1806, -560, YC - 146, 520,   # alineación (Karma, 2026-12-08): 26 px más arriba, para que su borde de arriba no quede a 28 px del de la foto; en el cierre el motor la deja en y 199, bajo el riel (más abajo choca con la foto y el encuadre la corre)
      "Quiroz no buscó condenas", texto="LA CUENTA DE QUIROZ · CUADRO 1.2", sub="Q, PP. 122-125", tam=28)
# «Dos varas de medir» (auditoria_cuenta_s09_2026-12-07.md; laboratorio, muestra 23; Karma la aprobó el 2026-12-08). Cuadro 1.2 (Q, p. 125), década
# 1750-1759, millones de pesos al año. Los datos van en LARGO sobre una base común (el área se juzga mal: hoja 2) y la vara es una regla visible, una
# raya por millón. La columna roja de lo desviado no cambia nunca de lugar ni de ancho; al entrar el PBI cambia la REGLA (sus rayas se aprietan y sus
# números pasan de 1, 2, 3 a 10, 20, 30, 40): se ve cambiar la vara, no la plata (hoja 1; antes el cuadrado de lo desviado se achicaba 2,7 veces).
COSTO, GASTO, PBI, PLATA = 2.0, 3.4, 48.0, 4.8
DEC = [("1750-59", 59, 4), ("1760-69", 55, 4), ("1770-79", 43, 3), ("1780-89", 38, 5), ("1790-99", 28, 2), ("1800-09", 33, 3), ("1810-19", 41, 4)]   # % del gasto, % del PBI
BASE9, TOPE9 = 840, 160
S_A, S_B = 125, round((BASE9 - TOPE9) / PBI, 2)      # px por millón: 125 con la vara del gasto; 14,2 con la del PBI (los 48 millones caben bajo el riel)
ANCHO9, XR9 = 170, 530
XG9, XD9, XP9 = 580, 820, 1070                        # borde izquierdo de cada columna (el del gasto en la banda del tercio 640; el derecho del PBI, en la del 1280)
XT9, WT9 = 1240, 580                                  # el tercio derecho: la conclusión, de a una medida (borde izquierdo y ancho)
def eje(x):
    return x + ANCHO9 / 2
def der(texto, y, t, size, **kw):
    """Un texto del tercio derecho, con su borde izquierdo en XT9."""
    return Tx(texto, XT9 + WT9 / 2, y, t, size, w=WT9, alinea="izquierda", **kw)
suma, adv, dec, dosm, cuen = A("Primero suma lo desviado"), A("Y advierte que su cálculo"), A("Tomemos una sola década"), A("unos dos millones de pesos al año"), A("Por cuenta nuestra")
gasto, tres, diez, seis = A("La primera es el gasto"), A("Eran unos tres millones"), A("por cada diez pesos"), A("lo desviado equivalía a casi seis")
segunda, plata, cuarenta = A("La segunda es mucho más grande"), A("a partir de la plata"), A("unos cuarenta y ocho millones")
cuatro, cien, nosondos = A("los mismos dos millones equivalían"), A("cuatro de cada cien"), A("No son dos resultados")
mismos, otras = A("son los mismos dos millones"), A("Las otras décadas del episodio")
sumo, elpbi = A("lo desviado sumó"), A("el PBI")       # revisión de Karma (2026-12-08): la regla entra con «lo desviado sumó»; el PBI, con el cambio de vara
pisos = [("I · EL PREMIO DEL VIRREY", A("el premio del virrey")), ("II · LO QUE SACABAN LOS CARGOS", A("lo que sacaban los cargos")),
         ("III · LAS DEUDAS SIN COBRAR", A("las deudas sin cobrar")), ("IV · LOS IMPUESTOS PERDIDOS POR EL CONTRABANDO", A("los impuestos perdidos"))]
FONDO9 = {"tipo": "imagen", "src": G3 + "fondo-mesa-expediente.png", "x": 960, "y": 540, "w": 2040, "en": 0, "id": "fondo", "sombra": False, "entra": "corte",
          "apaga": [{"en": 0, "nivel": 0.5, "dura": 0.01}], "ajuste": {"brillo": 1.0, "contraste": 0.97, "saturacion": 0.86, "tono": -4, "sepia": 0.14}}
VARAS = {"tipo": "varas", "x": 960, "y": 540, "w": 1920, "h": 1080, "en": round(sumo, 2), "entra": "aparece", "dura": 0.6, "sombra": False, "sale": round(otras - 0.4, 2),
         "datos": {"base": BASE9, "tope": TOPE9, "xRegla": XR9, "xFin": XP9 + ANCHO9 + 10, "maxRaya": 48, "unidad": ["MILLONES", "DE PESOS", "AL AÑO"],
                   "escalas": [{"en": 0, "px": S_A}, {"en": round(segunda + 0.3, 2), "dura": 2.2, "px": S_B}],
                   "columnas": [{"x": XG9, "ancho": ANCHO9, "valor": GASTO, "color": "#8a6a3e", "en": round(gasto, 2), "icono": {"src": H8 + "arca-caja-real.png", "w": 96},
                                 "etiquetas": [{"texto": ["GASTO · 3,4"], "en": round(tres, 2)}]},
                                {"x": XD9, "ancho": ANCHO9, "valor": COSTO, "color": "#7b2d18", "en": round(dosm, 2), "icono": {"src": H8 + "pila-pesos-plata.png", "w": 84},
                                 "etiquetas": [{"texto": ["DESVIADO · 2,0"], "en": round(dosm + 0.5, 2)}]},
                                {"x": XP9, "ancho": ANCHO9, "valor": PBI, "color": "#4f5a42", "en": round(segunda + 0.8, 2), "dura": 2.0,
                                 # primero el concepto, con su palabra; después la cifra
                                 "etiquetas": [{"texto": ["PBI:", "LO PRODUCIDO"], "en": round(elpbi, 2), "sale": round(cuarenta, 2)}, {"texto": ["PBI · 48"], "en": round(cuarenta + 0.3, 2)}]}],   # sube mientras la regla se aprieta (antes quedaban 6 s con la escala nueva y sin PBI)
                   # «por cada diez pesos… casi seis»: el gasto en diez partes y sus rayas, punteadas, sobre lo desviado (las monedas de 18:26 hechas regla)
                   "partes": {"col": 0, "n": 10, "en": round(diez, 2), "sobre": 1, "hasta": 6, "enSobre": round(seis, 2), "sale": round(segunda + 0.3, 2)},
                   # «a partir de la plata»: el PBI es la plata × 10 (supuesto de Quiroz, Q, p. 125, nota a)
                   "apiladas": [{"col": 2, "valor": PLATA, "color": "#9aa0a6", "en": round(plata, 2), "n": 10, "paso": 0.14, "apaga": round(cuatro, 2)}],
                   # «los mismos dos millones… cuatro de cada cien»: la columna roja cabe 24 veces en el PBI (48 entre 2)
                   "copias": [{"sobre": 2, "valor": COSTO, "color": "#d0583c", "en": round(cuatro + 1.3, 2), "n": 24, "paso": 0.07, "sale": round(nosondos, 2)}]}}
cap9 = [FONDO9,
        Tx("LO DESVIADO, EN CUATRO PISOS", 960, 200, suma + 0.2, 46, color="papel", fuente="imprenta", w=1400, sale=dec - 0.3)]
# hoja 4: cada piso entra con su palabra (antes la lista de los cuatro entraba entera de golpe mientras la voz los nombraba durante 8 s)
cap9 += [Tx(txt, 960, 310 + 76 * i, en, 26, color="papel", fuente="imprenta", w=1400, sale=sumo - 0.2) for i, (txt, en) in enumerate(pisos)]   # se quedan hasta que entra la regla: no hay pantalla vacía
cap9 += [Tx("«provisionalmente», «de modo conservador»: calculado por lo bajo · Q, P. 122", 960, 640, adv + 0.6, 26, color="#f3d58a", fuente="libro", w=1500, sale=sumo - 0.2),
         VARAS,
         # la década entra con su palabra en el lugar del título de los pisos y, cuando entra la regla, se desliza a su sitio: bordes de la caja = el
         # izquierdo de «GASTO» (574) y el derecho de «DESVIADO» (1017)
         Tx("1750-1759 · LLEGA ULLOA", 960, 200, dec + 0.4, 26, color="papel", fuente="imprenta", w=1017 - 574, ref="Q, CUADRO 1.2, P. 125", sale=otras - 0.4,
            mueve=[{"en": round(sumo, 2), "dura": 1.0, "x": (574 + 1017) / 2, "y": 190, "peso": "natural"}]),
         # hoja 6: las veinte siluetas dicen cuánto vale cada una (antes eran 20 por 10 000, sin unidad)
         {"tipo": "siluetas", "x": XT9 + WT9 / 2, "y": 560, "w": WT9, "h": 110, "n": 20, "en": cuen + 1.0, "color": "#cdb58a", "sale": gasto + 1.0},
         der(["LO QUE COBRABAN EN UN AÑO", "10 000 TRABAJADORES", "DE LA MINA"], 690, cuen + 1.4, 34, color="papel", fuente="libro", ref="CADA FIGURA, 500 · CUENTA NUESTRA · Q, P. 85", sale=gasto + 1.0),
         # (hoja 6: sin la cartela «¿MUCHO O POCO? DEPENDE DE CONTRA QUÉ SE MIDA», que era la frase de la voz)
         # el tercio derecho: las dos lecturas de lo desviado, en paralelo y con el mismo cuerpo (hoja 3: antes el 59 % estaba sobre el gasto).
         # Dos piezas por lectura: la cifra exacta va en el encabezado; «aparte de esos diez» y «cabe 24 veces» ya los dicen las rayas y las copias
         # revisión de Karma: una pieza por lectura, con la cifra exacta (la voz dice «casi seis de cada diez» y «cuatro de cada cien»;
         # el «casi 6» se ve en la columna); sin los encabezados «contra…»
         der("59 % DEL GASTO", 330, seis + 0.6, 46, color="papel", fuente="titulo", sale=otras - 0.4),
         der(["PBI ≈ LA PLATA × 10", "SUPUESTO DE QUIROZ"], 520, plata + 1.0, 26, color="ocre", fuente="mono", ref="Q, P. 125, NOTA A", sale=cuatro),
         der("4 % DEL PBI", 500, cien, 46, color="papel", fuente="titulo", sale=otras - 0.4),
         der(["LOS MISMOS 2 MILLONES,", "DOS VARAS DE MEDIR"], 680, mismos, 34, color="#f3d58a", fuente="libro", sale=otras - 0.4),
         ]
# las siete décadas del episodio: la barra es el % del gasto; abajo, el % del PBI; las dos de Ulloa, en ocre claro (el rojo es del corrector y la culpa)
X0, PASO9, BASEB = 330, 210, 690
# hoja 5 (va antes de las barras, para que sus rótulos queden encima): la raya del 50 %, para que «más de la mitad del gasto» se compruebe con el ojo (las dos décadas de Ulloa la pasan)
# (una línea de dibujo y no una caja: el motor toma la caja por objeto y empujaba hacia arriba los rótulos del 43 % y el 41 %, que parecían pasar la mitad)
cap9 += [{"tipo": "flecha", "puntos": [[260, BASEB - 50 * 6], [1660, BASEB - 50 * 6]], "color": "#f3d58a", "grosor": 3, "punteada": True, "punta": False, "en": round(otras + 2.0, 2), "dura": 0.8, "peso": "natural", "opacidad": 0.85}]
for i, (d, g, pbi) in enumerate(DEC):
    x, en = X0 + i * PASO9, round(otras + 0.4 + 0.25 * i, 2)
    ulloa = i < 2
    cap9 += [{"tipo": "caja", "x": x, "y": BASEB - g * 3, "w": 110, "h": g * 6, "color": "#d9b56a" if ulloa else "#7d6646", "en": en, "entra": "abajo", "dura": 0.6, "peso": "pesado", "sombra": False,
              "apaga": [{"en": round(ent9 + 2.0, 2), "nivel": 1 if ulloa else 0.45, "dura": 0.6}]},
             Tx(f"{g} %", x, BASEB - g * 6 - 30, en + 0.3, 26, color="papel", fuente="titulo", w=170),   # nota (26): el tope de carteles apagaba justo el 59 y el 55 % de Ulloa
             Tx(d, x, BASEB + 35, en, 24, color="#f3d58a" if ulloa else "papel", fuente="mono", w=190),
             Tx(f"{pbi} %", x, BASEB + 80, en + 0.5, 24, color="ocre", fuente="mono", w=150)]   # ocre (neutro): el verde apagaba el acento de las décadas de Ulloa (un acento por cuadro)
# el título nombra el gráfico: va sobre su eje (960) y su placa es una banda que lo cubre entero, 54 px más ancha que los rótulos de
# los extremos por cada lado (190 → 1730). Ceñida al texto, su borde derecho caía a 14 px del rótulo 1800-09; ceñida a las barras,
# a 31 px del rótulo 1750-59 (los rótulos están cada 210 px y no dejan otro sitio limpio)
cap9 += [Tx("LAS SIETE DÉCADAS DEL EPISODIO · Q, CUADRO 1.2, P. 125", 960, YT + 20, otras + 0.2, 34, color="papel", fuente="imprenta", w=1540, alinea="izquierda"),
         Tx("BARRA: % DEL GASTO · RAYA: LA MITAD · DEBAJO: % DEL PBI", 960, BASEB + 150, otras + 2.2, 24, color="papel", fuente="mono", w=1200)]
# el sonido de los golpes de «dos varas» (muestra 23): la pluma parte el gasto, la regla cambia, la plata se apila, la columna roja se copia
S.sfx += [{"en": round(diez + 0.2, 2), "nombre": "pluma", "volumen": 0.25, "dura": 0.8}, {"en": round(segunda + 0.5, 2), "nombre": "engranaje", "volumen": 0.18, "dura": 2.0},
          {"en": round(plata + 0.7, 2), "nombre": "monedas", "volumen": 0.18, "dura": 1.4}]
S.sfx += [{"en": round(cuatro + 1.3 + 0.21 * i, 2), "nombre": "tic", "volumen": 0.1} for i in range(8)]
fin9 = S.F("más de la mitad del gasto")
S.ventana("V_CUENTA", 1806, 0, "LA CUENTA · 1750-1819", cap9, "Primero suma lo desviado", fin9 + 0.3, y=YC + 60, w=760, empuje=(960, 540, 1.0), rot="1750-1819",
          camara=[])
abajo_v(S, "V_CUENTA", 1806, "LA CUENTA DE QUIROZ", [I_QUIROZ])                          # Q, cuadro 1.2, p. 125 (1750-1819)
S.olvida([1781, 1784], 0.0)          # la ejecución y las intendencias no se explican en la cuenta: años sueltos
# nota 39: el cierre ya no repite «entre tres y seis»: dice «más de la mitad», y se escriben las dos décadas de Ulloa
# revisión de Karma: la tira, con el borde izquierdo de la foto (medido en pantalla: foto y tira en x 650; con dx 251 la tira caía 128 px a la derecha) y 29 px de aire bajo la foto
S.pz("RESUMEN9", "tira", 1806, 131, YC + 460, 760, "más de la mitad del gasto", en=round(fin9 + 0.9, 2), motivo="sin voz: al volver al corcho, en la cola, la imagen que junta lo dicho", texto=["EN LOS AÑOS DE ULLOA: MÁS DE LA MITAD DEL GASTO", "1750-59 · 59 % — 1760-69 · 55 %"],   # con raya: los cinco espacios los juntaba el navegador y el 59 % se pegaba a la década siguiente (auditoría tipográfica 2026-12-08)
     sub="CÁLCULO «PROVISIONAL» Y «CONSERVADOR» · Q, CUADRO 1.2, P. 125", tam=28, filete="#b3261e")
S.rotulos = []
S.cierra()

# ══════════ s10 · lo que hereda la república ══════════
S = Esc("s10", "lo que hereda la república", 1, "de «se acaba la colonia» a «el sistema pasa a la república, y la plata sigue saliendo»")
A = S.A
S.hito("h-pezuela-1821", "En mil ochocientos veintiuno")
S.pz("PEZUELA", "foto", 1821, -60, YP + 10, 210, "el virrey Pezuela", src=RT + "medallon-pezuela.png", pie="PEZUELA", bando="investigado", rot=-1.5)
S.mod("PEZUELA", "fue depuesto", desfase=0.4, sello={"texto": "DEPUESTO", "en": None})
S.expresion("PEZUELA", "neutral"); S.expresion("PEZUELA", "ofendido", "fue depuesto", desfase=0.3); S.expresion("PEZUELA", "trato", "a cambio de trescientos mil pesos")
S.pz("CITA_PEZ", "tira", 1821, -560, YP + 28, 520, "por sus claras falencias", texto=["«Por sus claras falencias,", "defectos militares y venalidad»"], sub="Q, P. 121", tam=27, filete="#7B2D18")
# nota 41: ahora se cuenta un caso (una carta de 1818, no una sentencia): la bolsa va de los comerciantes a Pezuela, con su cautela escrita. La cadena de oro le cae
# recién cuando Quiroz lo pone, con Castelldosrius y Amat, entre los que más ganancias privadas amasaron
tres, perm = A("trescientos mil pesos"), A("Pezuela permitió cargar")
S.pz("COMERC10", "ficha", 1821, 640, YP + 28, 380, "una carta enviada de Lima", titulo="LIMA, 1818 · UNA CARTA", texto="UNOS COMERCIANTES", sub="Q, P. 121, N. 150", tam=27, rot=1.5)
S.fl("COMERC10", "PEZUELA", "dinero", "SEGÚN UNA CARTA DE 1818", "a cambio de trescientos mil pesos", desfase=0.4, foco=9)
S.pz("BOLSA300", "recorte", 1821, 330, YP + 190, 160, "trescientos mil pesos", src=RC + "bolsa-monedas-cargo.png", z=120, rot=-6, desde=[240, -60])
S.pz("T300", "ficha", 1821, 640, YP + 240, 400, "trescientos mil pesos", desfase=0.3, titulo="300 000 PESOS", texto="A CAMBIO: AZÚCAR Y TABACO SIN IMPUESTOS, EN LOS BARCOS DE UNA EXPEDICIÓN MILITAR", sub="SEGÚN UNA CARTA DE 1818 · Q, P. 121, N. 150", tam=26, filete="#b3261e", rot=-1)
gan3 = A("los que más ganancias privadas")
S.pz("CASTELL10", "foto", 1821, 250, 1330, 150, "Castelldosrius, Amat y Pezuela", src=RT + "medallon-castelldosrius.png", pie="CASTELLDOSRIUS", bando="investigado", rot=-2)
S.pz("AMAT10", "foto", 1821, 523, 1330, 150, "Castelldosrius, Amat y Pezuela", desfase=0.5, src=RT + "medallon-amat.png", pie="AMAT", bando="investigado", rot=1.5)
S.expresion("AMAT10", "venganza-satisfecho"); S.expresion("CASTELL10", "contento")
S.pz("TRES10", "tira", 1821, 345, 1540, 520, "los que más ganancias privadas", texto="Los tres virreyes que más ganancias privadas amasaron", sub="DE LOS QUE QUIROZ COMPARA · P. 123", tam=25, filete="#7B2D18")
S.mod("PEZUELA", "Castelldosrius, Amat y Pezuela", desfase=1.0, motivo="la cadena cae cuando termina la lista de los tres", exagera={"en": None, "nivel": 3, "lentes": 1})
S.pz("LASERNA", "foto", 1821, -220, 1450, 185, "el general La Serna", src=RT + "medallon-la-serna.png", pie="LA SERNA · GENERAL", rot=2, corredor={"PEZUELA": "LO DEPONE, 1821"})
S.expresion("LASERNA", "brazos-cruzados"); S.expresion("PEZUELA", "humillado", "lo depuso", desfase=0.6, motivo="cuando llega la flecha de La Serna")
S.lentes("PEZUELA", "lo depuso", desfase=1.5, motivo="tanda 4 (§25.7): después del último gesto (humillado); la cadena ya cayó con «Castelldosrius, Amat y Pezuela»")
S.fl("LASERNA", "PEZUELA", "cargo", "LO DEPONE, 1821", "lo depuso", desfase=0.6, motivo="espera a la foto de La Serna")
S.plano(A("lo depuso") + 0.4, ["LASERNA", "PEZUELA"], emax=1.1, dura=0.9, motivo="tanda 4 (§25.7): «lo depuso»: La Serna y Pezuela en cuadro; el gesto humillado y después los lentes se ven (antes caían fuera de cuadro)")
S.pz("GOLPE", "tira", 1821, 420, 1060, 560, "el primer golpe militar moderno", texto=["«quizás fuera el primer golpe", "militar moderno en el Perú»"], sub="Q, P. 121", tam=27)
# nota 42: por qué había deuda (lo dice la voz; aquí, la causa en dos líneas) y un solo rótulo para los préstamos, sin repetirlo arriba ni abajo
S.pz("CAUSA", "tira", 1815, 200, 858, 600, "los gastos militares", texto=["Los gastos militares vacían el Tesoro", "La élite de Lima prefiere prestar a pagar impuestos"], sub="Q, P. 115; P. 119; P. 129", tam=25)
S.hito("h-credito-1777", "En mil setecientos setenta y siete", etiqueta=False)
S.pz("CREDITO", "tira", 1815, 200, 964, 600, "préstamos con interés", texto="PRÉSTAMOS CON INTERÉS AL TESORO · DESDE 1777", sub="Q, P. 115; P. 119", tam=26, filete="#b3261e")
S.pz("PAGARE", "recorte", 1815, 120, 1290, 240, tras="CREDITO", desfase=0.4, src=RC + "pagare.png", z=120, rot=-4)
S.hito("h-credito-1815", "La república se quedó con el sistema")
cau = A("heredaron la influencia")
S.pz("OFICIAL", "recorte", 1815, 560, 1420, 190, "sus caudillos", src=rec(P5 + "siluetas/silueta-oficial-colonial.png", H3 + "medallon-silueta-coronel.png"), z=60, prop=2.2)
S.pz("CAUDILLO", "recorte", 1815, 820, 1420, 190, "heredaron la influencia", src=rec(P5 + "siluetas/silueta-caudillo.png", H3 + "medallon-silueta-coronel.png"), z=60, prop=2.2)
S.pz("HEREDAN", "tira", 1815, 690, 1710, 560, "heredaron la influencia", desfase=0.4, texto=["«heredaron la influencia de los", "oficiales militares»"], sub="SEGÚN QUIROZ · P. 127", tam=26)
# mascota 9 (escalón 3): el cuervo llega volando, se pone la banda del oficial colonial, saca pecho y sale volando
bx, by = EP.x(1815) + 330, 1600
S.mascota(9, 3, "el cuervo llega volando, se pone la banda del oficial colonial, saca pecho y se va volando", "cuervo",
          PZ.vuelo(bx + 420, by - 380, bx, by, cau + 0.8, 1.2, "frente", alto=170) + [{"en": cau + 2.5, "x": bx, "y": by, "pose": "banda"}] + PZ.se_va(bx, by, bx + 520, by - 420, A("El informe secreto de Ulloa") + 0.2, 1.3), alto=170, z=60)
S.hito("h-noticias-1826", "mil ochocientos veintiséis")
lon, ing, debe = A("se publicó recién"), A("Un comerciante inglés"), A("Para ese año")
# nota 43: Londres vive: el cielo deriva y el agua del río vibra (por programa, sin recortar barcos ni puente)
S.ventana("V_LONDRES", 1826, 900, "LONDRES · 1826", [*vivo("londres-imprenta.jpg", cielo=(0.0, 0.36), mar=(0.5, 0.72), vx=14, opacidad_nubes=0.34),
          Im(P5 + "libro-londres-1826.png", 620, 600, 400, lon + 0.7, z=0.3), Tx(["«NOTICIAS SECRETAS DE AMÉRICA»", "LONDRES, 1826"], 1330, 300, lon + 0.9, 40, w=900),
          Tx("RECREACIÓN", 620, 950, lon + 1.0, 22, fuente="mono", color="papel", w=300), Tx("77 AÑOS DESPUÉS DEL INFORME DE 1749", 1330, 460, S.F("se publicó recién") + 0.5, 32, color="#f3d58a", w=900),
          Tx("EDITOR: DAVID BARRY, COMERCIANTE INGLÉS", 1330, 620, ing, 32, w=900), Tx("Q, P. 61 Y N. 3", 1330, 690, ing + 0.4, 22, fuente="mono", color="ocre", w=500)],
          "se publicó recién", debe - 0.2, rot="1826 · LONDRES")
S.hito("h-prestamo-1822", "ya se había prestado dinero en Londres")
S.pz("BONO", "recorte", 1822, 950, YP + 60, 260, "ya se había prestado dinero en Londres", desfase=0.3, src=RC + "bono-londres.png", z=120, rot=5)
S.pz("DOSVECES", "tira", 1822, 930, YP + 430, 380, "dos veces", texto="DOS PRÉSTAMOS EN LONDRES", sub="1822 Y ENERO DE 1825 · Q, PP. 138-139", tam=25)
S.pz("HERENCIA", "tira", 1822, 930, 1220, 380, "sus militares", texto=["SUS MILITARES", "SUS PRÉSTAMOS", "SUS REDES DE FAVORES"], sub="LO QUE DEJÓ LA COLONIA · Q, P. 127", tam=30, filete="#b3261e")
S.hito("h-pina-britanicos", "barcos de guerra británicos")
pin, fbr, falta, prox = A("la plata piña siguió saliendo"), S.F("barcos de guerra británicos"), A("Falta saber"), A("Próximo episodio")
BUQ = rec(BARCO + "buque-britanico-1825-noche.png", BARCO + "buque-britanico-1825.png")
# nota 45: el barco azul (el buque de noche) navega hacia la derecha, con la proa por delante; antes iba hacia atrás. La lancha lo sigue
S.ventana("V_PLAYA2", 1825.5, 400, "LA MISMA PLAYA · 1825", [*vivo("playa-noche.jpg", **PLAYA_VIVA),
          Im(BUQ, 560, 430, 640, A("barcos de guerra británicos"), entra="izq", dura=1.6, peso="pesado", z=-0.05, sombra=False, flota={"amp": 3, "vel": 0.22, "giro": 0.4},
             mueve=[{"en": round(fbr + 1.4, 2), "dura": 3.4, "x": 1560, "peso": "solemne"}]),
          {**Im(rec(BARCO + "lancha-pinas-noche.png", BARCO + "lancha-pinas.png"), 480, 830, 330, pin + 0.3, entra="izq", dura=1.0, z=0.25, sombra=False, flota={"amp": 2, "vel": 0.5, "giro": 0.7},
                mueve=[{"en": round(fbr + 0.2, 2), "dura": 2.4, "x": 1280, "y": 640, "escala": 0.55, "peso": "solemne"}])},
          Tx("La plata piña sigue saliendo a escondidas", 960, YT, pin + 0.5, 40, w=1700, fuente="libro"), Tx("ENSEÑA BRITÁNICA · Q, P. 141 Y N. 33", 960, 1040, A("barcos de guerra británicos") + 0.8, 22, fuente="mono", color="papel", w=900)],
          "la plata piña siguió saliendo", S.fin, y=1500, rot="UN CASO: 4 DE JULIO DE 1825")
S.cruces.append({"en": round(falta - 1.7, 2), "dura": 2.2, "src": BARCO + "buque-britanico-1825.png", "ancho": 2700, "alto": 1530, "desde": "izq"})   # el buque cruza hacia la derecha, con la proa por delante, y tapa (transición 3)
# estas dos tarjetas ya no se ven en el Ep. 1 (el cierre queda en negro), pero siguen clavadas en el borde derecho del corcho: el Ep. 2 abre sobre este mismo tablero, en PRÓXIMO
S.pz("SIGUE", "tira", 1826, 1650, YP, 300, "Falta saber", texto="1822 →", sub="¿QUIÉN PAGÓ LA GUERRA DE LA INDEPENDENCIA?", tam=54, filete="#3E5C9E", cam=False)
S.pz("PROXIMO", "ficha", 1826, 1650, 850, 420, "Próximo episodio", titulo="PRÓXIMO · LONDRES, 1822", texto="SAQUEO PATRIOTA", sub="EL EXPEDIENTE SIGUE ABIERTO", tam=34, filete="#c2a878", rot=-1, cam=False)
# después del buque todo queda en negro: no se vuelve al corcho. La voz sigue, las mascotas cruzan caminando y volando, y al centro, grande, el próximo episodio
t_neg = falta - 0.9
gato10 = PZ.animal("gato", [{"en": falta + 1.2, "x": -220, "y": 1010, "pose": "camina", "alto": 250, "opacidad": 0}, {"en": falta + 1.25, "dura": 0.5, "x": -160, "y": 1010, "pose": "camina", "opacidad": 1},
                            {"en": falta + 1.8, "dura": S.fin - falta - 2.6, "x": 2180, "y": 1010, "pose": "camina"}], alto=250, fija=True)
cuervo10 = PZ.animal("cuervo", [{"en": falta + 2.4, "x": -200, "y": 300, "pose": "vuela-cono", "alto": 150, "opacidad": 0}, {"en": falta + 2.45, "dura": 0.5, "x": -120, "y": 280, "pose": "vuela-cono", "opacidad": 1},
                                {"en": falta + 3.0, "dura": S.fin - falta - 4.2, "x": 2150, "y": 230, "pose": "vuela-cono"}], alto=150, fija=True)
S.encima += PZ.cierre_negro(t_neg, S.fin, "SAQUEO PATRIOTA", sobre="PRÓXIMO EPISODIO", sub="¿QUIÉN PAGÓ LA GUERRA DE LA INDEPENDENCIA?", mascotas=[gato10, cuervo10], t_titulo=prox - 0.2)
MASCOTAS.append((10, "s10", 3, "en el negro del cierre, el gato cruza caminando por abajo y el cuervo vuela por arriba con un conito de piña: ellos también pasan al Ep. 2"))
S.rotulos = []
S.cierra()
