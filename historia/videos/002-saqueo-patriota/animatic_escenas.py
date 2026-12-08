# Las diez escenas del A3 del Ep. 2 (lo ejecuta animatic_construir.py; usa Esc, EP, V, rec, dentro…). Texto en pantalla: el de
# guion-v5.md (bloques «Imagen» y «Línea») y, donde no cambia, el del A2 ya cotejado. Cada pieza lleva su ancla: texto EXACTO de la voz.
SOLO = [a.split("=")[1] for a in sys.argv if a.startswith("--solo=")]
SOLAPE_OK = [("BILLETE2", "BILLETE3"), ("BILLETE2", "BILLETE4"), ("BILLETE3", "BILLETE4")]   # pares que se pisan a propósito: los billetes sin respaldo, en pila (s03, «emitía más billetes»)
from PIL import Image as _Im   # noqa: E402
import riel_piezas as PZ        # noqa: E402  (ciclos de figuras v7, §25.3)
import riel_compone as RCMP     # noqa: E402  (la referencia chica, §24.8)
import re                       # noqa: E402


def ori(src):
    return _Im.open(HIST / "public" / src).size[0]


def med(q):
    return rec(RT + f"medallon-{q}.png")


def L(nombre, w=2040, nivel=0.95, **kw):
    """Un fondo del Ep. 2 (recursos_v5.md) dentro de una ventana. Los de 21:9 van anchos (w ≥ 2600) para el paneo."""
    base = P2 if nombre.startswith("v10/") else FON     # v10: fondos corregidos el 8-dic (auditoria_imagenes_2026-12-08.md)
    return dict(fondo_img(rec(base + nombre + ".jpg"), w=w, z=-0.25, nivel=nivel), **kw)


_REF_OTRA = re.compile(r"^(MARKHAM \d{4}, PP?\. [\d-]+( Y [\d-]+)?|V, PP?\. [\d-]+)$")


def Tx(texto, x, y, t, size=40, **kw):
    """Un texto de ventana. Su referencia («· Q, P. 137», «· MARKHAM 1892, P. 245») sale del cuerpo y va chica en la esquina (§24.8):
    no cuenta para el tiempo de lectura."""
    if isinstance(texto, str) and "ref" not in kw:
        resto, ref = RCMP.separa_ref(texto)
        segs = [g for g in (resto or "").split(" · ") if g]
        otras = [g for g in segs if _REF_OTRA.match(g)]
        if otras and len(otras) < len(segs):
            resto, ref = " · ".join(g for g in segs if g not in otras), "; ".join(([ref] if ref else []) + otras)
        if ref and resto:
            texto, kw["ref"] = resto, ref
    return capa_txt(texto, x, y, t, size, **kw)


def Im(src, x, y, w, t, **kw):
    return capa_img(src, x, y, w, t, **kw)


def ciclo(accion, x, y, w, en, arranca=None, **kw):
    """Una figura v7 que actúa (§25.3) en el lugar de la lámina quieta que reemplaza: mismo centro (x, y) y mismo ancho `w`.
    `arranca`: el ciclo empieza ahí (si la figura entra antes, espera quieta en su primer cuadro)."""
    _, (W, H), pie = PZ.cuadros_figura(accion)
    alto = w * H / W
    f = PZ.figura(accion, x, y + (pie - 0.5) * alto, alto, en, **kw)
    if arranca is not None:
        f["cuadros"]["arranca"] = round(arranca, 2)
    return f


def rect(x, y, w, h, color, t, **kw):
    return {"tipo": "caja", "x": x, "y": y, "w": w, "h": h, "color": color, "en": round(t, 2), "entra": "crece", "sombra": True, **kw}


def camina(S, accion, wx0, wx1, wy_pies, alto_mundo, en, dura, sale, cps=12):
    """Gerson, 5-dic: el gato camina en cuatro patas o como ratero sigiloso, no con el paso bípedo de la tabla del motor. El tramo que
    camina va como ciclo v7 encima del cuadro (`fija`), con el plano quieto en curso (la última toma de `S.tomas_extra`) para pasar del
    corcho a la pantalla: x = 960 + (x_mundo − cámara.x)·escala. Al llegar (o antes de salir) lo releva la mascota con su pose."""
    c = S.tomas_extra[-1]
    e = c["escala"]
    _, (W_, H_), pie = PZ.cuadros_figura(accion)
    w = alto_mundo * e * W_ / H_
    sx = lambda wx: round(960 + (wx - c["x"]) * e)
    yc = round(540 + (wy_pies - c["y"]) * e - (pie - 0.5) * w * H_ / W_)
    return dict(ciclo(accion, sx(wx0), yc, round(w), en, cps=cps, semilla=1, z=0.4, fija=True, sale=round(sale, 2), entra="aparece"),
                mueve=[{"en": round(en, 2), "dura": round(dura, 2), "x": sx(wx1), "y": yc, "peso": "natural"}])


def bandera(cual, x, y, w, t, **kw):
    """Bandera por programación (banderas_construir.py), solo las de planos_v5.md §3.1."""
    return Im(BAN + cual + ".png", x, y, w, t, entra="aparece", sombra=False, z=0.1, flota={"amp": 2, "vel": 0.6, "giro": 1.5}, **kw)


def vent(S, vid, hid, dx, pie, capas, ancla, hasta, y=None, tarde=0, corte=False, ano=None, **kw):
    """Una ventana colgada del año de su hito, en la fila de su carril. `tarde`: la cámara entra esos segundos después de clavarla."""
    h = EP.H[hid]
    ano = ano if ano is not None else X.ano_de(h["fecha"])
    y = y if y is not None else (YVA if h["carril"] == "arriba" else YVB)
    ddx, ddy = acomoda(vid, {"tipo": "ventana", "x": EP.x(ano) + dx, "y": y, "ancho": kw.get("w") or WV})
    dx, y = dx + ddx, y + ddy
    S.ventana(vid, ano, dx, pie, capas, ancla, hasta, y=y, **kw)
    v = S.vent[-1]
    if tarde:
        v["a"] = round(v["a"] + tarde, 2)
        EP.piezas[vid][1]["mesa"]["camara"][0]["en"] = v["a"]
    if corte:
        v["corte"] = True
    return v


def abajo_v(S, vid, ano, texto, iconos=(), fila=0, ancla="centro", desde=None):
    """NIVEL_EP1 (A6, Gerson 5-dic): un rótulo bajo la línea del riel de cuadro mientras la cámara está dentro de la foto `vid`; el cursor
    lleva solo el año. Copia del ayudante del Ep. 1 (005-…/animatic_escenas.py)."""
    v = next(x for x in S.vent if x["id"] == vid)
    S.rotulo_abajo(ano, texto, v["a"] if desde is None else desde, v["b"] + 0.3, iconos=list(iconos), fila=fila, ancla=ancla)
    return v


def riel(S, t, a0, a1, dura=1.6, e=None, motivo="se abre para ver la cinta con sus dos carriles", peso="solemne", y=None):
    """Un plano del riel: la cinta arriba y los dos carriles debajo, entre dos años."""
    x0, x1 = EP.x(a0), EP.x(a1)
    e = e or min(0.62, 1800 / max(1, x1 - x0))
    S.tomas_extra.append({"en": round(t, 2), "dura": dura, "x": round((x0 + x1) / 2), "y": round(540 / e - 150) if y is None else y, "escala": round(e, 3), "peso": peso, "motivo": motivo, "ano": (a0 + a1) / 2, "abre": True})


def cerca(S, t, ids, dura=1.2, emax=1.3, abajo=0, motivo=None, peso="pesado", mas=()):
    """Un plano fijo y cercano a un grupo de piezas (con lugar abajo, o cajas `mas`, para una mascota)."""
    cs = [caja(EP.piezas[i][1]) for i in ids] + [tuple(m) for m in mas]
    if abajo:
        yb = max(c[1] + c[3] / 2 for c in cs)
        cs.append((cs[0][0], yb + abajo / 2, 10, abajo))
    enc = encuadre_cerca(cs, emax)
    S.tomas_extra.append({"en": round(t, 2), "dura": dura, **enc, "peso": peso, "motivo": motivo or f"plano quieto: {', '.join(ids[:3])}", "ano": EP.piezas[ids[0]][3]})


def toma(S, t, ids, x, y, e, motivo, dura=1.0, peso="pesado", ano=None):
    """Composición 5-dic (rutina §6): un plano fijo con la cámara puesta a mano en (x, y, e) para que lo que importa caiga sobre la rejilla y lo
    vecino quede fuera. `ids`: lo que queda encendido (el resto se atenúa). Se pone 0,3 s después de la toma automática de esa frase, para que
    la releve (las tomas a menos de 0,6 s se funden en la última)."""
    S.tomas_extra.append({"en": round(t, 2), "dura": dura, "x": round(x), "y": round(y), "escala": round(e, 3), "peso": peso, "motivo": motivo,
                          "ano": EP.piezas[ids[0]][3], "_ids": list(ids)})


# Composición 5-dic (rutina de COMPOSICION_PANTALLA §6): planos fijos con la cámara puesta a mano. Cada fila: (segundo de la escena, piezas encendidas, x, y, escala, esquema, por qué).
# Los números salen de probar posiciones de cámara contra la rejilla (texto entero dentro de x 96–1824, y 140–984; cada pieza sobre una línea; nada vecino cortado por el borde).
# Se ponen 0,3 s después de la toma automática de esa frase, que releva (las tomas a menos de 0,6 s se funden en la última).
TOMAS_COMP = {
    "s01": [(43.93, ["ERARIO21"], 6620, 1536, 1.3, "C", "la caja vacía y la ventana de Lima, dentro de la zona segura (V_LIMA tocaba el borde)")],
    "s02": [(17.59, ["MONTEAGUDO"], 6629, 1540, 1.3, "C", "Monteagudo y su acta a la izquierda; la foto de Lima ya no sale cortada")],
    "s04": [(75.17, ["CONGRESO23"], 10290, 1670, 1.3, "C", "el Congreso solo; antes el plano arrastraba a Kinder, cortado arriba"),
            (71.52, ["KINDER"], 11124, 940, 1.3, "C", "Kinder entero, con la ventana del bono dentro de la zona segura"),
            (77.53, ["CONGRESO23", "RIVA"], 10290, 1640, 1.3, "C", "el Congreso (texto) a la izquierda y Riva-Agüero (masa) a la derecha, sin la ventana de Cochrane"),
            (91.92, ["RIVA", "LAFUENTE"], 10869, 1660, 1.3, "C", "el acusado a la izquierda y su acusador a la derecha, con aire entre los dos"),
            (95.5, ["CONGRESO23", "RIVA", "LAFUENTE"], 10610, 1760, 1.0, "B", "respiro: tres escalones (Congreso, Riva-Agüero, La Fuente) a la misma altura")],
    "s05": [(2.8, ["CONTRATO25"], 13560, 973, 1.3, "C", "el contrato del segundo préstamo, con IMPAGO dentro de la zona segura")],
    "s06": [(9.07, ["RICKETTS", "CARRIL_M"], 11622, 2633, 1.3, "C", "el cónsul Ricketts sobre una línea de la rejilla"),
            (93.3, ["RIVA", "LAFUENTE"], 10869, 1660, 1.3, "C", "«era el mismo La Fuente»: el acusado y su acusador, legibles (antes la cámara se quedaba en 0,68 tras el viaje y no se leía nada)")],
    "s07": [(40.0, ["QUIROS_LON", "KINDER"], 10960, 860, 1.1, "C", "Quirós en Londres, a la izquierda, y Kinder, su socio, en el tercio central"),
            (21.19, ["GAMARRA", "CASTILLA", "CONTRATO40"], 21342, 1740, 1.05, "C", "Gamarra y Castilla a los lados, el contrato debajo y las islas entre ellos; nada sale del margen"),
            (32.85, ["V_ISLAS", "CASTILLA", "CONTRATO40", "SOCIOS"], 21583, 1740, 1.04, "B", "las islas, el contrato y la sociedad en escalones")],
    "s08": [(94.96, ["CLAY", "V_CLAY"], 26105, 1624, 1.3, "C", "Clay y su cuenta, sobre la rejilla")],
    "s09": [(130.58, ["V_CLAY", "LAFUENTE43", "SOSPECHA"], 25894, 1700, 1.06, "C", "el segundo sello de La Fuente con la cuenta de Clay entera")],
}


def aplica(S):
    for t, ids, x, y, e, esq, por in TOMAS_COMP.get(S.s, []):
        toma(S, t, ids, x, y, e, f"composición, esquema {esq}: {por}")



def quiroz(S, t, hasta, texto="SEGÚN ALFONSO W. QUIROZ", w=420):
    """El medallón de Quiroz, abajo y fuera del riel, mientras la voz lo cita (§14). `w`: más ancho si lleva la idea (densidad, 3.ª pasada)."""
    S.encima += [Im(QUIROZ, 190, 905, 150, t, entra="izq", sale=round(hasta, 2), sombra=True),
                 Tx(texto, 480 + w / 2 - 210, 940, t + 0.2, 26, w=w, fuente="maquina", sale=round(hasta, 2), alinea="izquierda")]


def acta(S, ancla_fin, bando, sub, foto, campos, sello, antes=0.0):
    """Un acta a cuadro en el respiro que sigue a una frase. Dura lo que tarda en leerse (17 caracteres por segundo)."""
    return S.acta(round(S.F(ancla_fin) - antes, 2), bando, sub, {"src": foto, "origen": ori(foto)}["src"], campos, sello)


# ══════════ s00 · gancho: las dos orillas (guion v7, 4 de diciembre de 2026) ══════════
S = Esc("s00", "gancho: las dos orillas", 3, "de «la independencia trajo libertad» a «nació con una deuda mal hecha afuera y con lo tomado adentro»",
        "abre en el mapa (Londres y Lima); yuxtaposiciones: 100 que se deben junto a 75 que llegan, y Londres afuera frente a las haciendas de Lima adentro")
lon, fir, ext, s75, preg, lim, quz, cau, afu, imp = (S.A("Londres, octubre"), S.A("el Perú firma"), S.A("su primer préstamo extranjero"), S.A("recibe setenta y cinco"),
    S.A("¿Cuán endeudado"), S.A("Adentro, en Lima"), S.A("Quiroz dice que"), S.A("en nombre de la causa patriota"), S.A("Y afuera, sumando"), S.A("el Perú dejó de pagar"))
S.h("h-contrato-1822")
# nota de Gerson del 4 de diciembre: abrir con un mapa para orientar (como Huancavelica en el Ep. 1). Solo costas (Natural Earth, dominio
# público), sin fronteras. Londres se enciende con «Londres»; Lima, con «en guerra con España» (las dos orillas del gancho C); la cámara
# entra a Londres antes de «el Perú firma» y el mapa se funde sobre la ventana del banco, donde ya está la escena.
LUG = [{"nombre": "LONDRES", "lon": -0.13, "lat": 51.51, "en": round(lon + 0.1, 2), "principal": True, "lado": "der", "sub": "OCTUBRE DE 1822"},
       {"nombre": "LIMA", "lon": -77.04, "lat": -12.05, "en": round(S.A("en guerra con España") + 0.2, 2), "lado": "der", "sub": "EN GUERRA CON ESPAÑA"}]
t_zoom = round(S.A("Por cada cien libras") - 2.3, 2)     # Lima alcanza a encenderse; el zoom llega al banco con «Por cada cien»
mapa, cam_mapa, t_mapa = PZ.apertura_mapa(LUG, "LONDRES", t_zoom, 2.2, encuadre=(-118.0, -40.0, 78.0, 60.0), w_mapa=1920, en_pantalla=(1155, 170),
                                         fuente_mapa="COSTAS SEGÚN NATURAL EARTH · SIN FRONTERAS")
S.encima += mapa
S.encima_camara = cam_mapa
S.oculto.append([0, round(t_mapa + 0.3, 2)])     # sobre el mapa no hay riel
S.sfx += [{"en": round(lon + 0.1, 2), "nombre": "tic", "volumen": 0.35}, {"en": round(S.A("en guerra con España") + 0.2, 2), "nombre": "tic", "volumen": 0.35}]
vent(S, "V_BANCO", "h-contrato-1822", 0, "LONDRES · OCTUBRE DE 1822", [
    L("v10/casa-bancaria-noche", w=2040, nivel=0.9),
    Im(G3 + "obj-22-contrato-emprestito.png", 960, 610, 300, 0, entra="aparece", rot=-3, etiqueta={"texto": "CONTRATO DEL PRÉSTAMO", "en": round(t_mapa + 0.1, 2), "lado": "abajo", "size": 26, "hasta": round(s75 - 1.9, 2)}),   # 8-dic (gancho): se va cuando entra la barra del 100; antes de la pregunta quedan 4 rótulos
    Tx("£1 200 000", 520, 260, ext, 80, fuente="imprenta", w=640, sale=round(preg - 0.3, 2), ref="Q, P. 137"),
    # el número va DENTRO de su barra (hijo de la caja): suelto, el acomodo de textos lo sacaba de la barra (auditoría de carteles, 4-dic)
    rect(1350, 250, 800, 70, "#7B2D18", s75 - 1.9, id="b100", hijos=[Tx("EL PERÚ SE COMPROMETE A DEVOLVER: 100", 400, 35, s75 - 1.7, 30, fuente="maquina", w=780, respaldo=False)]),
    rect(1250, 350, 600, 70, "#5e6b4e", s75, id="b75", hijos=[Tx("RECIBE: 75", 300, 35, s75 + 0.2, 30, fuente="maquina", w=560, respaldo=False)]),
    Im(G3 + "obj-12-monedas.png", 1640, 380, 170, s75 + 0.5, entra="crece", mueve=[{"en": round(s75 + 1.2, 2), "dura": 1.0, "x": 1700, "y": 520, "rot": 12, "peso": "pesado"}],
       etiqueta={"texto": "25 SE APARTAN", "en": round(s75 + 1.6, 2), "lado": "abajo", "size": 24}),
], "Londres, octubre", preg - 0.3, ya=True, rot="1822", empuje=(960, 540, 1.02))
abajo_v(S, "V_BANCO", 1822, "LONDRES · EL PRÉSTAMO", (med("garcia-del-rio-v2"),))   # A6 (NIVEL_EP1): el cursor lleva solo el año
adentro("V_BANCO")
S.h("h-cifra-1822", etiqueta=False); S.h("h-75-de-100", etiqueta=False)
S.p("PREG", "ficha", "h-contrato-1822", 640, YA - 22, 470, "¿Cuán endeudado", titulo="¿CUÁN ENDEUDADO NACE UN PAÍS QUE ACABA DE INDEPENDIZARSE?", sub="LA PREGUNTA DEL EPISODIO", tam=32, filete="#b3261e", rot=-1.5)
cerca(S, preg - 0.4, ["V_BANCO", "PREG"], dura=1.4, motivo="la pregunta se clava bajo el riel, en 1822: la cámara llega antes, para que no entre cortada por el borde (composición 5-dic, #6)")
# la otra orilla: adentro, en Lima, las haciendas de los que seguían fieles a España (Q, pp. 130-131). Una sola hacienda, con su lacre;
# las cinco del secuestro quedan para la ESC 2
S.h("h-lima-gancho", etiqueta=False)
vent(S, "V_LIMA", "h-lima-gancho", -200, "LIMA · 1821-1822", [
    L("valle-costa-central", w=2040, nivel=0.85),
    Im(RCE + "haciendas/hacienda-portada-capilla.png", 900, 560, 520, lim + 0.6, entra="cae", z=0.05),
    Tx("CONFISCADA", 900, 330, S.A("se quedaba con las haciendas") + 0.3, 46, fuente="imprenta", color="rojo", w=520, rot=-6),
    Tx("«EN NOMBRE DE LA CAUSA PATRIOTA»", 960, 780, cau, 42, fuente="imprenta", w=1300, ref="Q, P. 130", respaldo=True),
], "Adentro, en Lima", afu - 0.3, y=YVB, rot="1821-1822", empuje=(960, 540, 1.02), tarde=0.8)   # 8-dic (gancho): la cámara sale de la pregunta cuando la voz termina de hacerla; el viaje a Lima cruza el puente mientras dice «Adentro»
abajo_v(S, "V_LIMA", 1821, "LIMA · LO DE ADENTRO", (med("san-martin"),))   # A6 (NIVEL_EP1): el cursor lleva solo el año
quiroz(S, quz, afu - 0.3)
# y afuera otra vez: la suma de los dos préstamos y el impago, en el carril de Londres
S.h("h-segundo-anuncio", etiqueta=False); S.h("h-impago-anuncio", etiqueta=False)
S.p("MITAD", "ficha", "h-segundo-anuncio", 0, YA + 10, 420, "sumando ese préstamo y el siguiente", titulo="1822 + 1825: LLEGA LA MITAD", sub="DE LOS DOS PRÉSTAMOS · Q, P. 139", tam=32, rot=1, cam=False)
S.p("IMPAGO", "ficha", "h-segundo-anuncio", 420, YA + 10, 360, "el Perú dejó de pagar", titulo="IMPAGO · 1826", tam=44, filete="#b3261e", rot=-2, cam=False)     # junto a la mitad: un solo plano
hx, hy = hueco("IMPAGO", 260, 250)
cerca(S, S.A("al Perú le llegó solo la mitad") - 0.2, ["MITAD", "IMPAGO"], dura=1.6, mas=[(hx, hy, 260, 250)], motivo="de vuelta en el carril de afuera: la mitad que llegó y, a su lado, el lugar del impago; abajo queda lugar para el gato")
# M1 (escalón 1): de las monedas apartadas, el gato se lleva una, de puntillas, y la esconde bajo la chistera
fp = S.F("el Perú dejó de pagar")
gx, gy = hx + 60, hy + 115
# Gerson, 5-dic: llega como ratero sigiloso (rodilla alta, pisada suave), no con el paso bípedo; al llegar, la reacción vertical
S.encima.append(camina(S, "gato-sigilo-der", gx - 300, gx, gy, 200, fp + 0.4, 1.3, fp + 1.6, cps=10))
S.mascota(1, 1, "el gato llega como ratero sigiloso y esconde una moneda bajo la chistera", "gato", [
    {"en": fp + 1.6, "x": gx, "y": gy, "pose": "chistera-moneda", "alto": 220, "opacidad": 0}, {"en": fp + 1.65, "dura": 0.3, "x": gx, "y": gy, "pose": "chistera-moneda", "opacidad": 1}], alto=200, z=40)
S.sfx += [{"en": round(fp + 1.8, 2), "nombre": "monedas", "volumen": 0.2, "dura": 0.5}]
aplica(S)
S.cierra()

# ══════════ s01 · una guerra sin caja ══════════
S = Esc("s01", "una guerra sin caja", 2, "de «un préstamo raro en Londres» a «una guerra que ya venía sin plata de los dos lados, y un país que nace con dos deudas»",
        "el riel se presenta: a la derecha es después; arriba, Londres; abajo, el Perú. Dos viajes al tablero del Ep. 1 (Pezuela; el crédito público): el salto se recorre")
sm, vir, pez, ser, pro, gue, era, pre, ade, afu, cre, qz, rec7, ent, vam = (S.A("el general José de San Martín"), S.A("Venía a terminar con el virreinato"), S.A("el virrey Joaquín de la Pezuela"),
    S.A("lo depuso uno de sus propios generales"), S.A("proclamó la independencia"), S.A("la guerra duró hasta fines"), S.A("La caja del Estado, el erario"), S.A("les habían sacado préstamos"),
    S.A("La deuda de adentro es la que"), S.A("La de afuera es la que tiene"), S.A("el crédito público de la colonia"), S.A("Según Quiroz, el Perú independiente"), S.A("otros reclamos sin pagar"),
    S.A("Entonces, el país nació con dos deudas"), S.A("Vamos a seguirlas año por año"))
S.h("h-san-martin-1820")
S.foto("SANMARTIN", "h-san-martin-1820", -330, YB, med("san-martin"), "SAN MARTÍN", "investigado", ancla="el general José de San Martín", rot=-1.5)
S.expresion("SANMARTIN", "resuelto")      # §25.1 (recursos_v7, lote B): mira lejos al desembarcar
vent(S, "V_BAHIA", "h-san-martin-1820", 220, "LA COSTA DEL PERÚ · 1820", [
    L("bahia-desierta-costa-sur", w=2700, z=0),
    Im(RCE + "barcos/transporte-tropas-1820.png", 1080, 560, 520, 0, entra="aparece", flota={"amp": 4, "vel": 0.3, "giro": 0.6}, z=0.05),
    # sin bandera chilena: qué enseña llevaba cada barco en 1820 no tiene fuente (rigor_2026-12-08.md); la voz ya dice «flota chilena»
    # auditoría de carteles (4-dic, 2.ª pasada): «UN EJÉRCITO QUE VIENE DE CHILE» copiaba la voz (la bandera ya lo dice); queda la fecha
    Tx("8 DE SEPTIEMBRE DE 1820 · DESEMBARCAN EN PARACAS · MARKHAM 1892, P. 245", 960, 930, sm + 1.8, 32, fuente="maquina", w=1300),
], "desembarcó en la costa del Perú", vir - 0.3, rot="1820", empuje=(960, 540, 1.02), y=YVB - 31)
abajo_v(S, "V_BAHIA", 1820, "DESEMBARCA SAN MARTÍN", (med("san-martin"),))   # A6 (NIVEL_EP1): el cursor lleva solo el año
S.h("h-virreinato", etiqueta=False)
S.p("VIRREINATO", "tira", "h-virreinato", 760, YB2, 300, texto=["VIRREINATO = TERRITORIO QUE GOBIERNA", "UN VIRREY EN NOMBRE DEL REY"], sub="DLE, S. V. VIRREINATO", tam=28, filete="#c2a878")
S.quita("VIRREINATO", pez + 0.8)       # auditoría 4-dic: la definición se va cuando la cámara viaja a Pezuela (seguía a la vista hasta 2:55)
# Pezuela y La Serna: están en el tablero del Ep. 1 (datos del A4); la cámara viaja hasta ellos y se encienden
S.h("h-pezuela-1816")
S.luz1["EP1/PEZUELA"] = (pez - 0.2, ser + 9); S.luz1["EP1/CITA_PEZ"] = (pez - 0.2, ser + 9); S.luz1["EP1/LASERNA"] = (ser - 0.1, ser + 9); S.luz1["EP1/GOLPE"] = (ser - 0.1, ser + 9)
S.plano(pez + 0.2, ["EP1/PEZUELA", "EP1/LASERNA", "EP1/CITA_PEZ"], emax=1.1, dura=1.2, motivo="«con quien cerró el episodio anterior»: vuelve al tablero del Ep. 1, a la foto de Pezuela", ano=1819)
S.h("h-la-serna-1821")
S.cambia("EP1/PEZUELA", segun="VIRREY PEZUELA")    # 4-dic: el sello DEPUESTO tapa el pie; el nombre, en la banda de abajo (la voz: «el virrey Pezuela»)
S.fl("EP1/LASERNA", "EP1/PEZUELA", "cargo", "LO DEPONE, 1821", "lo depuso uno de sus propios generales", foco=7, curva=0.2, lado=1)   # 4-dic: del lado del corcho libre
S.h("h-proclamacion-1821")
S.p("LIMA21", "imagen", "h-proclamacion-1821", 150, YB + 20, 520, src=rec(FON + "lima-desde-rimac.jpg"), aspecto=2.33, pie="LIMA · 28 DE JULIO DE 1821")
# densidad (4-dic, 3.ª pasada): fuera la tira PROCLAMA (copiaba la voz; la foto de Lima lleva la fecha y el riel, «SE PROCLAMA LA
# INDEPENDENCIA»); su lugar queda reservado para que no se corra lo que viene después
OCUP.append(("PROCLAMA~", 7040, 1840, 635, 82))
S.h("h-guerra-1820-1824", barra=3.2)
riel(S, gue - 0.3, 1820.3, 1824.3, dura=1.8, e=0.3, motivo="la barra de la guerra se dibuja sobre la cinta, de 1820 a 1824: se abre para verla entera")
S.h("h-erario")
S.p("ERARIO21", "ficha", "h-proclamacion-1821", -620, YB + 40, 380, ancla="La caja del Estado, el erario", titulo="EL ERARIO", texto="LA CAJA DEL ESTADO", sub="YA EN RUINAS ANTES DE 1820 · Q, P. 129", tam=30, rot=1)
S.h("h-prestamos-del-rey")
S.p("ELITE", "ficha", "h-san-martin-1820", -380, YB2 + 60, 400, ancla="les habían sacado préstamos", titulo="COMERCIANTES Y NOBLEZA DE LIMA", texto="PRÉSTAMOS VOLUNTARIOS O FORZADOS", sub="DEL LADO DEL REY · Q, P. 129", tam=26, rot=-1)
S.fl("ELITE", "ERARIO21", "despojo", "", "unos voluntarios, otros a la fuerza", foco=7, curva=0.1)   # densidad: sin rótulo (la ficha ELITE ya dice «préstamos»)
S.plano(S.A("unos voluntarios, otros a la fuerza") + 0.9, ["ELITE", "ERARIO21"], emax=1.0, dura=1.2, motivo="auditoría 4-dic: la élite, la flecha y el erario en un solo cuadro")
# las dos deudas: los dos carriles reciben su nombre
S.h("h-carriles", etiqueta=False)
S.pz("CARRIL_A", "tira", 1822, 330, 590, 300, "La de afuera es la que tiene", texto="AFUERA · LONDRES", sub="LA DEUDA CON ACREEDORES EXTRANJEROS", tam=54, filete="#3E5C9E", cam=False)
S.pz("CARRIL_B", "tira", 1822, 330, 1360, 300, "La deuda de adentro es la que", texto="ADENTRO · EL PERÚ", sub="LA DEUDA CON LA PROPIA GENTE DEL PAÍS", tam=54, filete="#7B2D18", cam=False)
S.tomas_extra.append({"en": round(ade - 0.5, 2), "dura": 1.6, "x": EP.x(1822) + 700, "y": 900, "escala": 0.62, "peso": "solemne", "ano": 1822.3, "motivo": "los dos carriles reciben su nombre: abajo, el Perú; arriba, Londres, donde ya cuelga el contrato"})
# densidad (3.ª pasada): fuera ACREEDOR (la tira AFUERA ya dice «la deuda con acreedores extranjeros»); su lugar, reservado
OCUP.append(("ACREEDOR~", 8440, 1200, 604, 82))
# el crédito público de la colonia: otra vez al tablero del Ep. 1
S.h("h-credito-1777")
S.luz1["EP1/CREDITO"] = (cre - 0.2, qz + 1); S.luz1["EP1/PAGARE"] = (cre - 0.2, qz + 1)
S.plano(cre - 0.6, ["EP1/CREDITO", "EP1/PAGARE"], emax=1.0, dura=1.2, motivo="«en el episodio anterior vimos el crédito público»: vuelve a esa tira del tablero del Ep. 1", ano=1815)
quiroz(S, qz, qz + 8.5)
S.h("h-deuda-colonial")
S.p("LEGAJO", "recorte", "h-deuda-colonial", -160, YB2 + 250, 190, ancla="más de catorce millones", src=RC + "papeles-deuda.png", desde=[0, -200])
S.p("DEUDA14", "ficha", "h-deuda-colonial", 130, YB2 + 290, 400, ancla="más de catorce millones", desfase=0.3, titulo="MÁS DE 14 MILLONES DE PESOS", texto="DEUDA COLONIAL QUE HEREDA EL PERÚ", sub="LEGÍTIMA, SEGÚN QUIROZ · P. 136", tam=28, rot=-1)
S.h("h-reclamos-7")
S.p("RECLAMOS7", "ficha", "h-deuda-colonial", 590, YB2 + 290, 400, ancla="otros reclamos sin pagar", titulo="+ UNOS 7 MILLONES DE PESOS", texto="OTROS RECLAMOS SIN PAGAR", sub="PRIMEROS AÑOS DE LA REPÚBLICA · Q, P. 135", tam=28, rot=1)
riel(S, ent - 0.3, 1820.6, 1823.3, dura=1.8, e=0.42, motivo="«el país nació con dos deudas»: los dos carriles a la vista, cada uno con su deuda")
# la única vez que se ve todo el camino antes de recorrerlo: la cámara lo sobrevuela hasta el final del episodio, 1849 (la voz:
# «hasta mil ochocientos cuarenta y nueve»; decisión de Gerson, 4-dic: el año final es 1849. El riel sigue hasta 1850 por la ley
# del 16 de marzo de 1850, que es otra cosa: eso lo fija `linea.json`)
# (el riel entero no cabe en un cuadro: mide más de 23 000 px y el navegador no pinta una capa tan ancha; queda el riel de cuadro, que sí lo muestra entero)
S.tomas_extra.append({"en": round(vam, 2), "dura": 1.2, "x": EP.x(1823.4), "y": 1500, "escala": 0.3, "peso": "solemne", "ano": 1823.4, "abre": True,
                      "motivo": "«vamos a seguirlas año por año»: se abre para ver el tramo ya clavado, de 1820 a 1826"})
S.tomas_extra.append({"en": round(vam + 1.3, 2), "dura": 3.6, "x": EP.x(1849) - 500, "y": 330, "escala": 0.8, "peso": "solemne", "ano": 1849,
                      "motivo": "sobrevuela el riel, casi vacío, hasta el final del episodio: 1849. El destino se anuncia antes de llegar"})
S.encima += [Tx("EL CAMINO: DE 1820 A 1849", 960, 950, vam + 1.6, 36, fuente="maquina", w=900, sale=round(S.F("lo que se llevó cada uno") + 0.4, 2))]
# M2 (escalón 1): el cuervo se posa en la marca de 1849, el final del camino, ladea la cabeza, mira a cámara y se lleva la galleta
fq = S.F("lo que se llevó cada uno")
cx, cy = EP.x(1849), 52
S.mascota(2, 1, "el cuervo se posa en la marca de 1849, el final del camino, ladea la cabeza y se lleva la galleta", "cuervo", [
    {"en": fq + 0.5, "x": cx + 520, "y": cy - 260, "pose": "vuela", "alto": 170}, {"en": fq + 0.55, "dura": 0.8, "x": cx, "y": cy, "pose": "vuela"},
    {"en": fq + 1.4, "x": cx, "y": cy, "pose": "ladeado"}, {"en": fq + 2.3, "x": cx, "y": cy, "pose": "galleta"},
    {"en": fq + 3.1, "dura": 0.9, "x": cx - 620, "y": cy - 330, "pose": "vuela"}], alto=170, z=40, sale=fq + 4.0)
aplica(S)
S.cierra()

# ══════════ s02 · saqueo patriota ══════════
S = Esc("s02", "saqueo patriota: el secuestro", 3, "de «los libertadores» a «los libertadores también tomaron, y lo tomado no llenó la caja: terminó de premio»",
        "el secuestro en tres pasos que se acumulan dentro del valle: tomar, no vender, premiar; cinco haciendas distintas, sin personas. La fragata de Cochrane cruza y tapa (transición 3)")
mon, pro, igl, exp, sec, rea, dos, ven, ofi, cta, prv, aho, ech, tam_, coc, cob, nom, pal = (S.A("San Martín y su ministro Bernardo Monteagudo"), S.A("Algunos peruanos indignados"),
    S.A("mandaba sacar los tesoros de las iglesias"), S.A("lo expulsaron de Lima"), S.A("El método tenía nombre"), S.A("las haciendas y las casas de los realistas"), S.A("unos dos millones de pesos"),
    S.A("eran difíciles de vender"), S.A("se entregó a oficiales"), S.A("La cuenta queda así"), S.A("el premio era lo que se llevaba el virrey"), S.A("Ahora el premio era una hacienda"),
    S.A("José Rufino Echenique"), S.A("Tampoco se salvó la plata"), S.A("el almirante Thomas Cochrane"), S.A("y se cobró por su cuenta"), S.A("Quiroz le puso un nombre"), S.A("Saqueo patriota."))
S.plano(0.5, ["SANMARTIN", "ERARIO21"], emax=1.1, motivo="«los jefes de la independencia tomaron lo que había»: a San Martín y a la caja vacía")
S.quita("RECLAMOS7", 17.0)             # composición 5-dic (rutina §6): la ficha de la deuda de s01 quedaba cortada en el borde de los planos del secuestro (36 s); se va al entrar Monteagudo
S.quita("PREG", 0.3)                   # auditoría 4-dic: la pregunta del episodio ya se leyó; quedaba junto a Kinder (6:20, 7:10, 10:42)
# Nivel Ep. 1 (A4, A7; 5-dic): las tres preguntas del expediente, una vez, en negro y con letra grande; después las responde cada acta
PREGUNTAS_EXPEDIENTE = [("¿QUÉ HIZO?", "qué hizo"), ("¿CUÁNTO DINERO SE LLEVÓ?", "cuánto dinero se llevó"), ("¿QUÉ LE PASÓ?", "qué le pasó")]   # una sola lista: si cambia una, cambia la voz
_q0 = S.A(PREGUNTAS_EXPEDIENTE[0][1])
_negro_a, _negro_b = round(_q0 - 0.45, 2), round(max(S.F(PREGUNTAS_EXPEDIENTE[-1][1]) + 0.35, S.A(PREGUNTAS_EXPEDIENTE[-1][1]) + 2.05), 2)
S.encima += [{"tipo": "velo", "color": "#0b0a09", "x": 960, "y": 540, "en": _negro_a, "sale": _negro_b, "entra": "aparece", "dura": 0.4, "fija": True, "opacidad": 1}]
for _i, (_txt, _anc) in enumerate(PREGUNTAS_EXPEDIENTE):
    S.encima.append({"tipo": "texto", "texto": _txt, "x": 960, "y": 330 + 210 * _i, "w": 1700, "size": 112, "color": "papel", "fuente": "titulo", "fija": True, "en": round(S.A(_anc) - 0.05, 2), "sale": _negro_b,
                     "entra": "crece", "dura": 0.5, "peso": "solemne"})
S.h("h-expropiacion-1821")
S.foto("MONTEAGUDO", "h-expropiacion-1821", 420, YB, med("monteagudo"), "MONTEAGUDO", "investigado", segun="MINISTRO", ancla="su ministro Bernardo Monteagudo", rot=1.5)
S.fl("SANMARTIN", "MONTEAGUDO", "cargo", "", "su ministro Bernardo Monteagudo", desfase=0.4, foco=6, curva=-0.12)   # densidad: sin rótulo (la banda dice MINISTRO)
S.expresion("MONTEAGUDO", "neutral")
S.expresion("MONTEAGUDO", "firma", "expropiaron a la élite comercial de Lima", desfase=0.4)
S.foco("SANMARTIN", "expropiaron a la élite comercial de Lima")
S.p("EXPROPIA", "tira", "h-expropiacion-1821", 430, YB + 250, 300, ancla="expropiaron a la élite comercial", texto="EXPROPIAN A LA ÉLITE COMERCIAL DE LIMA", sub="1821-1822 · Q, P. 130", tam=26, filete="#b3261e")
S.plano(S.A("expropiaron a la élite comercial") + 0.9, ["MONTEAGUDO", "EXPROPIA"], emax=1.1, dura=1.2, motivo="auditoría 4-dic: el ministro, con su cargo, y lo que hizo, juntos")
S.h("h-folleto-1822")
S.p("VECINOS", "ficha", "h-folleto-1822", -300, YB + 35, 380, titulo="PERUANOS INDIGNADOS", texto="PROTESTAN EN UN FOLLETO, 1822", sub="Q, P. 131 Y N. 5", bando="denuncio", tam=26, rot=-1)
S.fl("VECINOS", "MONTEAGUDO", "denuncia", "", "Algunos peruanos indignados", desfase=0.5, foco=9, curva=0.12)
S.foco("VECINOS", "Algunos peruanos indignados")
FV = PZ.cuadros_figura("vecino-protesta-1822")      # §25.3: dos vecinos de 1822 protestan, en espejo y desfasados (recursos_v7)
S.p("VECINOS_FIG", "recorte", "h-folleto-1822", -720, YB + 20, 420, ancla="Algunos peruanos indignados", desfase=0.4, src=FV[0][0], prop=round(FV[1][1] / FV[1][0], 3), z=45, desde=[-260, 0],
    motivo="los vecinos que protestan entran junto a su ficha", figuras=[dict(f, dy=f["dy"] + 140) for f in PZ.grupo([("vecino-protesta-1822", -95, 1, False), ("vecino-protesta-1822", 95, 2, True)], 270)])
S.h("h-iglesias-1822", etiqueta=False)
S.p("IGLESIAS", "ficha", "h-folleto-1822", -330, YB2 + 20, 400, ancla="mandaba sacar los tesoros de las iglesias", titulo="LAS IGLESIAS DE LIMA", texto="SUS TESOROS, «PARA PAGAR ESPÍAS Y OBRAS INÚTILES»", sub="SEGÚN EL FOLLETO · Q, P. 131, N. 5", tam=25, rot=1)
# densidad: la cautela «según el folleto» pasa a la ficha; la flecha va sin rótulo
S.fl("MONTEAGUDO", "IGLESIAS", "despojo", "", "mandaba sacar los tesoros de las iglesias", desfase=0.5, foco=7, estado="acusada", curva=0.1)
S.foco("MONTEAGUDO", "Monteagudo mandaba sacar los tesoros")
S.h("h-monteagudo-fuera")
ha = S.acta(round(exp - 1.2, 2), "investigado", "MINISTRO DE SAN MARTÍN · 1821-1822", med("monteagudo"),
            [("NOMBRE", "BERNARDO MONTEAGUDO"), ("CARGO Y AÑOS", "MINISTRO DE SAN MARTÍN · 1821-1822"), ("QUÉ HIZO", "EXPROPIÓ A LA ÉLITE DE LIMA"), ("CUÁNTO DINERO SE LLEVÓ", "NO CONSTA EN EL LIBRO"), ("QUÉ LE PASÓ", "SALIDA OBLIGADA DEL PERÚ"), ("FUENTE", "QUIROZ, P. 131")], sello="EXPULSADO · 1822")   # 4-dic: «lo que siguió» repetía el sello
S.mod("MONTEAGUDO", "lo expulsaron de Lima", en=round(ha + 0.1, 2), motivo="el sello queda en su foto al cerrarse el acta", sello={"texto": "EXPULSADO · 1822", "en": None})
S.quita("IGLESIAS", round(ha + 0.3, 2))   # 8-dic (tipografía #1): la ficha quedaba cortada por el borde y bajo el riel durante todo el secuestro
# el secuestro, en tres pasos que se acumulan (dentro del valle)
S.h("h-secuestro")
S.p("SECUESTRO", "tira", "h-secuestro", 760, YB2 + 290, 300, ancla="El método tenía nombre", en=round(max(sec, ha) + 0.15, 2), motivo="espera a que salga el acta de Monteagudo",
    texto=["SECUESTRO = EL ESTADO EMBARGA LOS BIENES", "DE UN ENEMIGO Y SE QUEDA CON ELLOS"], sub="JUZGADO DE SECUESTROS · Q, P. 131; P. 132, N. 7", tam=27, filete="#b3261e")
S.h("h-haciendas")
HAC = [("hacienda-cana-trapiche", 420, 600, 430), ("hacienda-vina-lagar", 900, 470, 400), ("hacienda-portada-capilla", 1400, 600, 440), ("huerta-acequia-tapial", 690, 830, 380), ("casona-lima-balcon-cajon", 1180, 850, 300)]
capas = [L("valle-costa-central", w=2700, nivel=0.8)]
for i, (n, x, y, w) in enumerate(HAC):
    t = rea + 0.5 + i * 0.75
    capas.append(Im(RCE + f"haciendas/{n}.png", x, y, w, t, entra="cae", z=0.05, mueve=[{"en": round(ofi + 0.6 + i * 0.25, 2), "dura": 1.1, "x": x + (1500 - x) * 0.18, "y": y - 12, "peso": "pesado"}]))
    capas.append(Im(RC + "sello-lacre.png", x + w * 0.3, y - w * 0.22, 70, t + 0.55, entra="crece", sombra=False, z=0.08, sale=round(ofi + 0.5, 2)))
# densidad (3.ª pasada): «SECUESTRADAS» y la cifra, en un solo rótulo; fuera las dos líneas de abajo, que copiaban la voz (el letrero
# SE VENDE y los oficiales que reclaman lo muestran, y los tres pasos lo juntan al cerrar)
capas += [Tx("SECUESTRADAS: ≈ 2 MILLONES DE PESOS · Q, P. 131", 960, 150, dos, 44, fuente="imprenta", w=1500, sale=round(cta - 0.3, 2)),
          Im(G3 + "obj-61-letrero-se-vende.png", 1640, 330, 260, ven, entra="cae", rot=-5, sale=round(cta - 0.3, 2)),
          Tx("1 · TOMAR", 460, 150, cta + 1.4, 50, fuente="imprenta", w=500), Tx("2 · NO VENDER", 960, 150, cta + 3.3, 50, fuente="imprenta", w=600), Tx("3 · PREMIAR", 1480, 150, cta + 5.0, 50, fuente="imprenta", w=500),
          # auditoría 4-dic: el concepto se escribe cuando se dice (la ficha del corcho quedaba detrás de la ventana y se veía 45 s después);
          # la línea de 95 caracteres que copiaba la voz bajo los tres pasos, fuera
          Tx("REALISTAS = FIELES A ESPAÑA · Q, P. 131", 960, 955, rea + 0.2, 32, fuente="maquina", w=1200, sale=round(ven + 0.6, 2))]
# §25.3: dos oficiales piden su recompensa (ciclo v7, desfasados); salen antes de la cuenta de los tres pasos
capas += [PZ.figura("oficial-reclama", 1640, 1060, 430, ofi + 0.3, semilla=1, cps=8, sale=cta - 0.3, z=0.15),
          PZ.figura("oficial-reclama", 1790, 1070, 400, ofi + 0.7, semilla=4, cps=8, voltea=True, sale=cta - 0.3, z=0.14)]
vent(S, "V_VALLE", "h-haciendas", 760, "LA COSTA CENTRAL · HACIENDAS SECUESTRADAS", capas, "las haciendas y las casas de los realistas", prv - 0.4, y=YB2 + 0, rot="1821", empuje=(960, 540, 1.02), w=700)
abajo_v(S, "V_VALLE", 1821, "EL SECUESTRO · POR ESOS AÑOS", (med("monteagudo"),))   # A6 (NIVEL_EP1): el cursor lleva solo el año
S.h("h-dos-millones", etiqueta=False); S.h("h-se-vende", etiqueta=False); S.h("h-premiados"); S.h("h-tres-pasos", etiqueta=False); S.h("h-premio-virrey", etiqueta=False)
# densidad (3.ª pasada): fuera la ficha REALISTAS (entraba después de su salida: nunca se veía; el concepto va en la ventana)
OCUP.append(("REALISTAS~", 7660, 2050, 380, 194))
S.p("OFICIALES", "ficha", "h-haciendas", 1300, YB2 + 62, 380, ancla="se entregó a oficiales", titulo="OFICIALES PREMIADOS", texto="RECIBEN LAS HACIENDAS COMO RECOMPENSA", sub="Q, PP. 131-132", bando="investigado", tam=26, rot=-1)
OCUP.append(("PREMIO~", 7040, 1970, 562, 48))     # densidad: fuera la tira PREMIO (repetía la voz y la ficha OFICIALES PREMIADOS)
S.h("h-echenique")
# auditoría 4-dic: el acomodo lo dejaba a 2700 px de OFICIALES, entre fichas de s01; va bajo la ventana del valle, junto a los premiados
S.foto("ECHENIQUE", "h-haciendas", 3040, YB2 + 330, med("echenique"), "ECHENIQUE", "investigado", segun="OFICIAL", ancla="José Rufino Echenique", rot=2, libre=True)
OCUP.append(("ECHENIQUE", *caja(EP.piezas["ECHENIQUE"][1])))
OCUP.append(("ECHENIQUE~", 6640, 1560, 211, 321))    # 4-dic: su sitio viejo queda reservado, para que COCHRANE no se corra al lado de Monteagudo
S.fl("OFICIALES", "ECHENIQUE", "flujo", "", "José Rufino Echenique", desfase=0.5, foco=5, curva=0.1)
S.plano(S.A("José Rufino Echenique") + 1.1, ["OFICIALES", "ECHENIQUE"], emax=1.1, dura=1.2, motivo="auditoría 4-dic: los oficiales premiados y uno de ellos, con la flecha entera")
S.expresion("ECHENIQUE", "neutral"); S.expresion("ECHENIQUE", "recibe", "José Rufino Echenique", desfase=0.9, motivo="recibe cuando la flecha de los premiados ya llegó a su foto"); S.foco("ECHENIQUE", "José Rufino Echenique")
# Cochrane y la plata
S.h("h-cochrane")
S.foto("COCHRANE", "h-cochrane", 2101, YB, rec(P2 + "retratos/medallon-silueta-cochrane.png"), "COCHRANE", "investigado", ancla="el almirante Thomas Cochrane", rot=-1.5, recorte={"cx": 0.5, "cy": 0.5, "ancho": 0.9})
S.expresion("COCHRANE", "erguido")      # silueta v7: la postura, sin cara (§25.1·6)
vent(S, "V_COCHRANE", "h-cochrane", 2180, "EL CALLAO · 1821", [
    L("mar-franja", w=2300, nivel=0.9, agua=[{"y0": 0, "y1": 1000, "vx": 14, "fuerza": 8}]),
    Im(RCE + "barcos/fragata-escuadra-chilena.png", 1250, 430, 620, 0, entra="aparece", z=0.05, flota={"amp": 4, "vel": 0.3, "giro": 0.5}, id="frag",
       mueve=[{"en": round(cob + 0.6, 2), "dura": 3.6, "x": -500, "y": 420, "peso": "pesado"}]),
    # (sin bandera chilena: ver rigor_2026-12-08.md)
    Im(RC + "barras-plata-apiladas.png", 520, 780, 300, 0, entra="aparece", mueve=[{"en": round(coc + 2.4, 2), "dura": 1.5, "x": 1180, "y": 620, "escala": 0.45, "peso": "pesado"}], sale=round(cob + 0.5, 2),
       ),     # densidad: sin la etiqueta «reservas de plata en barras» (la voz dice «la plata» y la imagen son barras de plata)
    # auditoría 4-dic: un solo rótulo, persona y cargo («NO LE HABÍAN PAGADO» lo cuenta el barco que se va con la plata)
    Tx("COCHRANE · JEFE DE LA FLOTA CHILENA · Q, P. 132", 960, 960, cob - 1.6, 32, fuente="maquina", w=1300),
], "el jefe de la flota chilena", nom - 0.5, y=YB2 + 20, rot="1821", empuje=(960, 540, 1.02))
abajo_v(S, "V_COCHRANE", 1821, "LA PLATA DEL GOBIERNO", ())   # A6 (NIVEL_EP1): el cursor lleva solo el año
S.expresion("COCHRANE", "se-va", "Quiroz le puso un nombre")
S.cruces.append({"en": round(nom - 1.5, 2), "dura": 2.0, "src": RCE + "barcos/fragata-escuadra-chilena.png", "ancho": 1500, "alto": 1500, "desde": "der"})
# la palabra del episodio, a pantalla completa y quieta
S.encima += [{"tipo": "velo", "color": "#16120e", "opacidad": 0.93, "en": round(pal - 0.25, 2), "fija": True, "x": 960, "y": 540},
             Tx("SAQUEO PATRIOTA", 960, 500, pal, 150, fuente="imprenta", w=1800, respaldo=False, color="papel", fija=True),
             Tx("ASÍ LO LLAMÓ ALFONSO W. QUIROZ · P. 130", 960, 640, pal + 0.9, 30, fuente="maquina", w=1400, respaldo=False, color="ocre", fija=True)]
S.oculto.append([round(pal - 0.3, 2), S.fin])
aplica(S)
S.cierra()

# ══════════ s03 · lo tomado se vuelve deuda ══════════
S = Esc("s03", "lo tomado se vuelve deuda", 4, "de «lo que se llevaron se perdió» a «quedó escrito como reclamo, y lo pagará después la gente común, más caro»",
        "el reclamo, el billete y los billetes sin respaldo, uno tras otro bajo la misma barra; el único silencio del episodio, después de «y más cara»: nada se mueve")
tud, bol, ido, cal, pla, con, fal, recl, bil, sinr, nad, tap, gen, ento = (S.A("el cónsul de Estados Unidos llamó invasores"), S.A("Para entonces mandaba Simón Bolívar"), S.A("San Martín ya se había ido"),
    S.A("la fortaleza del Callao"), S.A("los adornos de plata de las iglesias"), S.A("el Congreso lo recompensó"), S.A("Falta ver qué pasó"), S.A("le quedaba un reclamo contra el Estado"),
    S.A("un billete del gobierno"), S.A("emitía más billetes sin respaldo"), S.A("ya nadie quería prestarle"), S.A("tapar el saqueo con más deuda pública"), S.A("la terminaría pagando la gente común"), S.A("Entonces, lo que se tomó"))
S.h("h-tudor-1824")
S.foto("TUDOR", "h-tudor-1824", 0, YB + 32, med("tudor"), "TUDOR", "denuncio", segun="CÓNSUL DE EE. UU.", rot=-1.5)
S.expresion("TUDOR", "escribe"); S.expresion("TUDOR", "indignado", "llamó invasores")
# decisión de Gerson (4-dic): «si Tudor llama a San Martín, solo a él». El rótulo nombra a San Martín y no hay flecha a Bolívar
# (la cita, la fecha de la carta y la nota: Q, p. 135 y n. 18)
S.p("CARTA_TUDOR", "tira", "h-tudor-1824", 420, YB - 60, 300, ancla="llamó invasores", desfase=0.3, texto=["CARTA DEL 3 DE MAYO DE 1824:", "LLAMA «INVASORES» A SAN MARTÍN"], sub="Q, P. 135 Y N. 18", tam=27)
S.h("h-bolivar")
S.foto("BOLIVAR", "h-bolivar", 1500, YB + 32, med("bolivar"), "BOLÍVAR", "investigado", segun="SIMÓN BOLÍVAR", ancla="Simón Bolívar", rot=1.5)   # 4-dic: el sello RECOMPENSADO tapa el pie; el nombre queda legible en la banda de abajo
S.expresion("BOLIVAR", "neutral"); S.expresion("TUDOR", "denuncia", "llamó invasores", desfase=0.9, motivo="alza el dedo con su carta (la tira nombra a San Martín); ya no hay flecha a Bolívar")
S.expresion("BOLIVAR", "resuelto", "Siguió el mismo camino")
OCUP.append(("RELEVO~", 11840, 1860, 539, 114))     # densidad: fuera la tira RELEVO (copiaba la voz; la barra del riel dice «BOLÍVAR AL MANDO · 1823-1826»)
S.h("h-callao")
vent(S, "V_CALLAO", "h-callao", 520, "EL CALLAO · 1824-1825", [
    L("real-felipe-desde-mar", w=2040),
    bandera("espanola-guerra-1785", 905, 318, 64, 0),
    Tx("BOLÍVAR CONFISCA BIENES · Q, P. 133", 960, 150, cal + 1.6, 40, fuente="imprenta", w=1300),     # densidad: fuera «EL ÚLTIMO BASTIÓN REALISTA» (copiaba la voz; el título dice EL CALLAO)
    Im(G3 + "obj-49-caliz-candelero.png", 1480, 780, 360, pla, entra="der", etiqueta={"texto": "PLATA DE IGLESIAS → EJÉRCITO · Q, P. 134", "en": round(pla + 0.5, 2), "lado": "arriba", "size": 26}),
], "la fortaleza del Callao", S.A("con el Estado en extrema penuria") - 1.0, rot="1824-1825", empuje=(960, 540, 1.02))
abajo_v(S, "V_CALLAO", 1824, "LA FORTALEZA DEL CALLAO", ())   # A6 (NIVEL_EP1): el cursor lleva solo el año
S.h("h-plata-iglesias", etiqueta=False)
S.h("h-recompensa-1826")
S.p("CONGRESO26", "ficha", "h-recompensa-1826", -330, YB + 20, 360, ancla="con el Estado en extrema penuria", titulo="EL CONGRESO · 1826", texto="ESTADO EN EXTREMA PENURIA", sub="Q, P. 133", tam=26, rot=1)
S.fl("CONGRESO26", "BOLIVAR", "dinero", "", "el Congreso lo recompensó", foco=6, curva=0.1)     # densidad: la cifra la da el acta, que entra en seguida
FL_PREMIO = EP.flechas[-1][1]
S.expresion("BOLIVAR", "recibe", "el Congreso lo recompensó", desfase=0.3)
ha = S.acta(round(S.F("el Congreso lo recompensó") - 1.8, 2), "investigado", "CAMPAÑA FINAL · 1823-1826", med("bolivar"),
            [("NOMBRE", "SIMÓN BOLÍVAR"), ("CARGO Y AÑOS", "AL MANDO DEL PERÚ · 1823-1826"), ("QUÉ HIZO", "CONFISCÓ LAS RENTAS DE LOS REFUGIADOS EN EL CALLAO"), ("CUÁNTO DINERO SE LLEVÓ", "MÁS DE UN MILLÓN DE PESOS, PREMIO DEL CONGRESO EN 1826"), ("QUÉ LE PASÓ", "EL LIBRO NO CUENTA NINGÚN CASTIGO"), ("FUENTE", "QUIROZ, P. 133")], sello="RECOMPENSADO · 1826")
S.mod("BOLIVAR", "el Congreso lo recompensó", en=round(ha + 0.1, 2), motivo="el sello queda en su foto al cerrarse el acta", sello={"texto": "RECOMPENSADO · 1826", "en": None})
# el reclamo y el billete (el mecanismo de la escena), en 1826, bajo la barra de los reclamos
S.h("h-reclamo", en=round(max(recl, ha + 0.2), 2), motivo="espera a que salga el acta de Bolívar")
S.quita("CONGRESO26", max(recl, ha + 0.2))
FL_PREMIO["sale"] = round(max(recl, ha + 0.2), 2)     # la flecha del premio (ya sin rótulo) se va con la ficha   # 4-dic: la ficha quedaba huérfana junto al reclamo
A26 = 1825.3
S.pz("RECIBO", "recorte", A26, 420, YB + 30, 170, "le quedaba un reclamo contra el Estado", en=round(max(recl, ha + 0.3), 2), motivo="espera a que salga el acta de Bolívar", src=RC + "recibo-prestamo-forzoso.png", desde=[0, -200], rot=-4)
S.pz("T_RECLAMO", "tira", A26, 560, YB + 190, 300, "le quedaba un reclamo contra el Estado", desfase=0.4, texto="RECLAMO CONTRA EL ESTADO", tam=28)   # 4-dic: el sub copiaba la voz; el recibo dice el resto
S.h("h-billete", etiqueta=False); S.h("h-sin-respaldo", etiqueta=False)
S.pz("BILLETE", "recorte", A26, 900, YB + 20, 250, "un billete del gobierno", src=RC + "billete-gobierno.png", desde=[0, -200], rot=3)
S.pz("T_BILLETE", "tira", A26, 910, YB + 190, 300, "un papel que prometía pagar después", texto="BILLETE = PAPEL QUE PROMETE PAGAR DESPUÉS", tam=27, filete="#c2a878")
for i, (dx, dy, r) in enumerate([(1330, -10, -6), (1470, 20, 5), (1380, 120, -2)]):
    S.pz(f"BILLETE{i + 2}", "recorte", A26, dx, YB + dy, 210, "emitía más billetes sin respaldo", desfase=0.1 + i * 0.2, src=RC + "billete-gobierno.png", desde=[0, -200], rot=r, cam=(i == 0), libre=(i > 0))
S.pz("T_SINRESP", "tira", A26, 1400, YB + 290, 300, "sin respaldo", texto="MÁS BILLETES, SIN RESPALDO", sub="Q, P. 135", tam=28)
S.h("h-sin-credito", etiqueta=False)
S.pz("COFRE", "recorte", A26, 1900, YB, 250, "ya nadie quería prestarle", src=UT + "mano-cierra-cofre.png", desde=[160, 0])
OCUP.append(("T_CREDITO~", 15960, 1710, 497, 48))     # densidad: fuera T_CREDITO (copiaba la voz; el cofre que se cierra lo muestra)
S.h("h-deuda-publica", etiqueta=False)
quiroz(S, S.A("Quiroz ve ahí"), gen - 0.3, "SEGÚN QUIROZ: UNA COSTUMBRE")
S.pz("PILA", "recorte", A26, 1150, YB2 + 60, 230, "tapar el saqueo con más deuda pública", src=RC + "papeles-deuda.png", desde=[0, -220])
S.pz("T_PILA", "tira", A26, 1160, YB2 + 330, 300,  # 8-dic (tipografía #2): más abajo, lejos del riel
      "tapar el saqueo con más deuda pública", desfase=0.4, texto="TAPAR EL SAQUEO CON MÁS DEUDA PÚBLICA", sub="LA DEUDA DE ADENTRO CRECE", tam=28, filete="#b3261e")
S.h("h-gente-comun")
S.pz("GENTE", "ficha", A26, 1500, YB2 + 80, 340, "la terminaría pagando la gente común", titulo="LA GENTE COMÚN", texto="LA PAGARÁ MÁS CARA", sub="SEGÚN QUIROZ", tam=27, rot=1)
S.fl("PILA", "GENTE", "deuda", "", "y más cara",     # 4-dic: sin rótulo (lo dice la ficha; quedaba encima de T_PILA)
      en=round(S.A("y más cara") + 0.1, 2), foco=4, curva=0.08)
S.beats.update({"sil_desde": round(S.F("y más cara") + 0.15, 2), "sil_hasta": round(ento - 0.15, 2)})
# NIVEL_EP1 (A7, 5-dic): la conclusión de la escena va en negro, grande, entre 2 y 3 s (antes: rótulo de 40 px sobre la imagen)
_d0, _d2 = round(S.A("lo que se tomó en nombre de la patria") - 0.3, 2), round(S.A("se volvió deuda") - 0.05, 2)
_d1 = round(S.F("se volvió deuda") + 1.2, 2)          # la última línea queda ~2,5 s sola en negro (con la voz y la pausa del guion)
S.encima += [{"tipo": "velo", "color": "#0b0a09", "x": 960, "y": 540, "en": _d0, "sale": _d1, "entra": "aparece", "dura": 0.35, "fija": True, "opacidad": 1},
             {"tipo": "texto", "texto": ["LO QUE SE TOMÓ", "EN NOMBRE DE LA PATRIA"], "x": 960, "y": 400, "w": 1700, "size": 96, "color": "papel", "fuente": "titulo",
              "fija": True, "en": round(_d0 + 0.25, 2), "sale": _d1, "entra": "crece", "dura": 0.5, "peso": "solemne"},
             {"tipo": "texto", "texto": "SE VOLVIÓ DEUDA", "x": 960, "y": 690, "w": 1700, "size": 120, "color": "rojo", "fuente": "titulo", "fija": True, "en": _d2, "sale": _d1,
              "entra": "crece", "dura": 0.5, "peso": "solemne"}]
x0, x1 = EP.x(1820.4), EP.x(1827.4)
S.tomas_extra.append({"en": round(S.F("se volvió deuda") + 0.3, 2), "dura": 2.2, "x": round((x0 + x1) / 2), "y": 1500, "escala": round(1860 / (x1 - x0), 3), "peso": "solemne", "ano": 1823.5,
                      "motivo": "vista del tramo 1820-1826 por el carril de adentro: quién estuvo y qué le pasó, sin rótulos de flecha"})
aplica(S)
S.cierra()

# ══════════ s04 · el primer préstamo ══════════
S = Esc("s04", "el primer préstamo", 3, "de «un préstamo» a «un préstamo que entrega 75, deja una deuda de 100, y lo negocia alguien con negocios propios con el banquero»",
        "segunda pasada por los mismos años, ahora por el carril de Londres; el bono por pasos dentro de la calle de la City; La Fuente queda con medio marco: solo la mitad añil")
vol, env, kin, bon, qui, pro, lle, usu, neg, imp_, cong, acu, seg, laf = (S.A("Volvamos a mil ochocientos veintidós"), S.A("dos enviados y amigos de San Martín"), S.A("un banquero de Londres, Thomas Kinder"),
    S.A("Un bono es un papel de deuda"), S.A("Quien lo compraba"), S.A("prometía devolverle cien libras"), S.A("al Perú le llegaban setenta y cinco"), S.A("habló de usura"),
    S.A("hacía negocios privados con el mismo Kinder"), S.A("impropios e incompatibles"), S.A("El Congreso aprobó el préstamo"), S.A("cien mil pesos del préstamo"), S.A("Según la acusación"), S.A("el general La Fuente"))
S.h("h-vuelta-1822", etiqueta=False)
vent(S, "V_CITY", "h-vuelta-1822", 420, "LONDRES · LA CITY, 1822", [
    L("city-tamesis-1822", w=2800, z=0),
    Im(RCE + "barcos/paquebote-1822.png", 1500, 760, 330, 0, entra="aparece", z=0.06, flota={"amp": 3, "vel": 0.3, "giro": 0.5}, mueve=[{"en": round(vol + 0.6, 2), "dura": 6.0, "x": 1150, "y": 770, "peso": "solemne"}]),
    bandera("britanica-mercante", 1658, 720, 48, 0, mueve=[{"en": round(vol + 0.6, 2), "dura": 6.0, "x": 1308, "y": 730, "peso": "solemne"}]),
    # densidad: fuera «SEGUNDA PASADA, POR EL CARRIL DE AFUERA» (indicación de dirección, no un dato; el riel ya marca «1822 · LONDRES»)
], "a Londres", env - 0.3, y=YVA + 60, rot="1822", empuje=(960, 540, 1.02))
abajo_v(S, "V_CITY", 1822, "LONDRES · LA CITY", (med("garcia-del-rio-v2"),))   # A6 (NIVEL_EP1): el cursor lleva solo el año
S.h("h-enviados-1822")
S.foto("GARCIA", "h-enviados-1822", -900, YA + 250, med("garcia-del-rio-v2"), "GARCÍA DEL RÍO", "investigado", ancla="dos enviados y amigos de San Martín", rot=-2)
S.foto("PAROISSIEN", "h-enviados-1822", -640, YA + 250, med("paroissien-v2"), "PAROISSIEN", "investigado", segun="MÉDICO BRITÁNICO", ancla="el médico británico James Paroissien", rot=1.5, persona="paroissien")
S.expresion("PAROISSIEN", "negocia")
S.p("ENVIADOS", "tira", "h-enviados-1822", -760, YA2 + 130, 300, ancla="dos enviados y amigos de San Martín", desfase=0.4, texto="ENVIADOS DE SAN MARTÍN A LONDRES", sub="NEGOCIAN EL PRÉSTAMO · Q, P. 137", tam=27)
S.h("h-kinder-1822")
S.foto("KINDER", "h-kinder-1822", 60, YA + 320, med("silueta-civil-1830-chistera"), "KINDER", "investigado", segun="BANQUERO", ancla="Thomas Kinder", rot=2, recorte={"cx": 0.5, "cy": 0.5, "ancho": 0.9}, persona="kinder")
S.expresion("KINDER", "vende-bono", "Kinder vendía el préstamo en bonos")
S.fl("PAROISSIEN", "KINDER", "contrato", "", "El contratista fue un banquero",    # 4-dic: sin rótulo (no se llegaba a ver; Kinder ya lleva BANQUERO)
      desfase=0.9, motivo="espera a que la foto de Kinder esté clavada", foco=5, curva=-0.2, lado=-1)
# el bono, por pasos
S.h("h-bono", etiqueta=False); S.h("h-bono-promesa", etiqueta=False); S.h("h-75-y-100", etiqueta=False); S.h("h-abogado-1823"); S.h("h-usura")
vent(S, "V_BONO", "h-bono", 1560, "EL BONO · LONDRES, 1822", [
    L("city-calle-lluvia", w=2040, nivel=0.6),
    Im(RCE + "bonos/bono-viejo-1822.png", 640, 560, 330, 0, entra="aparece", rot=-3, etiqueta={"texto": "BONO = PAPEL DE DEUDA", "en": round(bon + 0.4, 2), "lado": "abajo", "size": 26, "hasta": round(usu - 0.2, 2)}),     # 4-dic: el borde la cortaba; «sobre 100» lo dice £100
    Tx("£100", 640, 300, bon + 1.6, 64, fuente="imprenta", w=300, sale=round(usu - 0.2, 2)),     # densidad: el bono y su £100 dejan el cuadro a la usura
    ciclo("caballero-compra-bono", 1010, 640, 330, qui, cps=6, bucle=False, semilla=1, entra="der", z=0.06, sale=lle - 0.4, arranca=qui + 0.6),     # 4-dic: sin la etiqueta que copiaba la voz (y caía lejos, entre las cifras); «EL PERÚ DEBE: 100» repetía £100
    # densidad: fuera «INTERÉS: 6 % AL AÑO» (lo repite, con lo que importa, «6 % AL AÑO SOBRE LOS 100»)
    rect(1350, 420, 800, 84, "#7B2D18", lle - 1.7, hijos=[Tx("LO QUE DEBE: 100", 400, 42, lle - 1.5, 34, fuente="maquina", w=760, respaldo=False)]),
    rect(1250, 560, 600, 84, "#5e6b4e", lle, hijos=[Tx("LO QUE RECIBE: 75", 300, 42, lle + 0.2, 34, fuente="maquina", w=560, respaldo=False)]),
    Tx("6 % AL AÑO SOBRE LOS 100 · Q, P. 138, N. 25", 1350, 330, S.A("pero quedaba debiendo las cien completas") + 0.5, 26, fuente="mono", w=900, sale=round(usu - 0.2, 2)),
    # guion v7 (gancho C): el abogado de la Corona se presenta aquí, no en el gancho; sin comillas (no es cita textual de Quiroz)
    Im(G3 + "obj-11-pagina-periodico.png", 1560, 790, 260, S.A("un abogado de la Corona británica"), entra="der", rot=4, sale=round(usu - 0.2, 2),
       etiqueta={"texto": ["UN ABOGADO DE LA CORONA:", "NULO EN LA PRÁCTICA", "RECREACIÓN · Q, P. 138"], "en": round(S.A("un abogado de la Corona británica") + 0.5, 2), "lado": "der", "size": 28}),
    Tx("USURA = INTERÉS EXCESIVO EN UN PRÉSTAMO", 1300, 800, usu, 40, fuente="imprenta", w=1100, subraya=round(usu + 1.2, 2), ref="DLE"),   # 4-dic: sin la línea que copiaba la voz
], "Un bono es un papel de deuda", min(neg - 0.3, S.F("mayor que el que la ley permitía") + 1.5),     # 4-dic: cierra con su respiro, no dentro del párrafo de Paroissien
    rot="1822", empuje=(960, 540, 1.02))
abajo_v(S, "V_BONO", 1822, "EL BONO", ())   # A6 (NIVEL_EP1): el cursor lleva solo el año
S.h("h-negocios-privados", etiqueta=False)
S.fl("PAROISSIEN", "KINDER", "negocio", "NEGOCIOS PRIVADOS", "hacía negocios privados con el mismo Kinder", foco=12, curva=0.24, lado=-1)   # 4-dic: el rótulo, lejos de Cochrane
S.expresion("KINDER", "trato", "hacía negocios privados con el mismo Kinder", desfase=0.3)
S.plano(S.A("hacía negocios privados con el mismo Kinder") + 0.1, ["KINDER", "PAROISSIEN"], emax=1.0, dura=1.2, motivo="V_BONO cierra antes; Kinder y Paroissien cambian de cara a la vista, con la flecha NEGOCIOS PRIVADOS")
S.mod("PAROISSIEN", "hacía negocios privados con el mismo Kinder", desfase=0.5, utileria={"en": None, "piezas": [{"cual": "puro", "x": 0.86, "y": 0.86, "ancho": 0.2, "rot": 20}]})
S.mod("KINDER", "hacía negocios privados con el mismo Kinder", desfase=0.5, utileria={"en": None, "piezas": [{"cual": "puro", "x": 0.14, "y": 0.86, "ancho": 0.2, "rot": -20}]})
# densidad (3.ª pasada): fuera la recreación P_TRATO; su pie entre comillas parecía una cita y repetía la flecha NEGOCIOS PRIVADOS
OCUP.append(("P_TRATO~", 11833, 1020, 300, 415))
S.p("IMPROPIOS", "tira", "h-enviados-1822", 1781, YA2 + 91, 300,  # 8-dic (tipografía #3): sin libre=True, el motor la separa del medallón de Kinder
    ancla="impropios e incompatibles", texto="TRATOS IMPROPIOS E INCOMPATIBLES CON SU MISIÓN", sub="ASÍ LOS LLAMA QUIROZ · P. 137", tam=27, filete="#b3261e")
hx, hy = hueco("KINDER", 620, 230)
cerca(S, S.F("impropios e incompatibles") + 0.1, ["KINDER", "PAROISSIEN"], dura=1.0, mas=[(hx, hy, 620, 230)], motivo="respiro: los dos puros echan humo; abajo, lugar para la mascota 3")
# M3 (escalón 1): el gato se lleva la pluma del tintero del banquero; el cuervo lo mira
fi = S.F("impropios e incompatibles")
gx, gy = hx - 300, hy + 40   # 8-dic (alineación G-12): el gato, lejos de «TRATOS IMPROPIOS…»
S.mascota(3, 1, "el gato se lleva la pluma del tintero del banquero; el cuervo lo mira", "gato", [
    {"en": fi + 0.6, "x": gx + 60, "y": gy, "pose": "pluma", "alto": 190, "opacidad": 0}, {"en": fi + 0.65, "dura": 0.3, "x": gx + 40, "y": gy, "pose": "pluma", "opacidad": 1},
    {"en": fi + 1.0, "x": gx + 40, "y": gy, "pose": "pluma"}], alto=190, z=40, sale=fi + 1.2)
S.encima.append(camina(S, "gato-cuatro-patas-izq", gx + 40, gx - 420, gy, 150, fi + 1.2, 1.7, fi + 2.7, cps=14))     # Gerson, 5-dic: se va en cuatro patas
S.mascota(3, 1, "(el cuervo mira al gato)", "cuervo", [{"en": fi + 0.7, "x": gx + 80, "y": gy, "pose": "perfil", "alto": 120, "voltea": True, "opacidad": 0}, {"en": fi + 0.75, "dura": 0.3, "x": gx + 80, "y": gy, "pose": "perfil", "voltea": True, "opacidad": 1},
                                                              {"en": fi + 1.9, "x": gx + 80, "y": gy, "pose": "ladeado", "voltea": True}], alto=120, z=40, sale=fi + 3.2)
MASCOTAS.pop()
# el Congreso, Riva-Agüero y La Fuente, por el carril de adentro, en 1823
S.h("h-riva-aguero-1823")
S.quita("V_COCHRANE", S.A("El Congreso aprobó el préstamo") - 0.3)   # composición 5-dic: la foto de Cochrane (s02-s03) queda pegada a Riva-Agüero y asomaba en todos los planos del Congreso y La Fuente; sigue en su hoja de 1821
S.p("CONGRESO23", "ficha", "h-riva-aguero-1823", -420, YB + 35, 340, ancla="El Congreso aprobó el préstamo", titulo="EL CONGRESO · 1823", texto="APRUEBA EL PRÉSTAMO DE LONDRES", sub="Q, P. 138", tam=26, rot=-1)
# 4-dic: el cargo va con la foto (la tira suelta quedaba a 150 px y cortada por el borde derecho)
S.foto("RIVA", "h-riva-aguero-1823", 200, YB, med("riva-aguero"), "RIVA-AGÜERO", "acusado", segun="PRIMER PRESIDENTE", ancla="José de la Riva-Agüero", rot=1.5)
# (el plano del Congreso y Riva-Agüero va en TOMAS_COMP, s04: 77,53 s, esquema C)
OCUP.append(("T_RIVA~", 10920, 1750, 478, 48))       # su lugar queda reservado: así no se corre lo que viene después
S.h("h-acusacion-1823", etiqueta=False)
S.fl("CONGRESO23", "RIVA", "dinero", "100 000 PESOS Y TIERRAS", "cien mil pesos del préstamo", foco=13, estado="acusada", curva=-0.3, lado=-1)
# densidad: fuera SEGUN_AC; la cautela queda en la flecha («100 000 PESOS Y TIERRAS · SEGÚN LA ACUSACIÓN») y en el marco rayado de acusado
OCUP.append(("SEGUN_AC~", 10190, 2130, 742, 98))
S.h("h-la-fuente-1823")
S.foto("LAFUENTE", "h-la-fuente-1823", 760, YB, med("la-fuente-1825"), "LA FUENTE", "doble", ancla="el general La Fuente", rot=-1.5, completa=99999, persona="la-fuente")
S.expresion("LAFUENTE", "ceno")
COMPLETA["LAFUENTE"] = (6, 0)
# densidad (3.ª pasada): fuera la flecha «LO DEPONE, 1823»: dos flechas entre las mismas fotos; queda la de la cita, y el riel dice
# «LA FUENTE LO DEPONE Y LO ACUSA»
S.fl("LAFUENTE", "RIVA", "denuncia", "«ESPANTOSA DILAPIDACIÓN»", "Uno de sus acusadores", desfase=0.5, foco=8, curva=-0.2, lado=-1)
# densidad (3.ª pasada): fuera la recreación LF_ACUSA (su pie «ACUSA» repetía la flecha de la cita); su lugar sigue reservado
OCUP.append(("LF_ACUSA~", 12160, 1560, 290, 406)); OCUP.append(("LF_ACUSA~2", 11320, 2020, 290, 406))
S.plano(S.F("lo había depuesto") + 0.4, ["RIVA", "LAFUENTE", "CONGRESO23"], emax=1.0, dura=1.4, peso="solemne", motivo="respiro: La Fuente con medio marco, solo la mitad añil; la otra mitad queda por llenar")
aplica(S)
S.cierra()

# ══════════ s05 · el segundo préstamo y el impago (toma conservada; el aire nuevo va en respiros de montaje) ══════════
S = Esc("s05", "el segundo préstamo y el impago", 4, "de «un préstamo caro» a «llegó la mitad, se malgastó, y el Perú dejó de pagar: quedó una deuda y una bolsa cerrada veintitrés años»",
        "las cien monedas del gancho vuelven: la mitad se queda en Londres en tres montones; la barra BOLSA CERRADA corre sola hasta 1849 y deja ver el final del camino")
s25, rob, noe, mit, ofi, bol, dej, tre, sue, enr, deu, cer, pr2 = (S.A("se firmó un segundo préstamo"), S.A("el comerciante John Parish Robertson"), S.A("Kinder no entregó el dinero convenido"),
    S.A("la otra mitad se fue en comisiones"), S.A("pagos exagerados a oficiales"), S.A("se desplomó la bolsa de Londres"), S.A("el Perú dejó de pagar"), S.A("sus bonos llegaron a caer a treinta"),
    S.A("esos diplomáticos terminaron siendo acreedores"), S.A("encontraron la forma de enriquecerse"), S.A("una deuda de cerca de un millón"), S.A("no volvió a abrirse para el Perú"), S.A("¿Con qué iba a pagar"))
S.h("h-segundo-1825")
S.p("CONTRATO25", "ficha", "h-segundo-1825", 0, YA, 400, titulo="SEGUNDO PRÉSTAMO · ENERO DE 1825", texto="£616 000 · OTRA VEZ CON KINDER", sub="Q, P. 139", tam=28, rot=-1)
S.h("h-robertson-1825", etiqueta=False)
S.foto("ROBERTSON", "h-robertson-1825", 470, YA + 20, med("silueta-robertson"), "ROBERTSON", "investigado", segun="AGENTE DEL PERÚ", ancla="John Parish Robertson", rot=1.5, recorte={"cx": 0.5, "cy": 0.5, "ancho": 0.9})
S.expresion("ROBERTSON", "firma"); S.expresion("ROBERTSON", "presenta", "una comisión del dos por ciento")
S.fl("CONTRATO25", "ROBERTSON", "dinero", "COMISIÓN: 2 %", "una comisión del dos por ciento", foco=6, curva=-0.2, lado=-1)
S.h("h-no-entrego")
# densidad (3.ª pasada): fuera la tira NOENTREGO (copiaba la voz; la barra del riel dice «KINDER NO ENTREGA LO CONVENIDO» y el acta de
# Kinder lo vuelve a decir en s09); su lugar queda reservado
OCUP.append(("NOENTREGO~", 13780, 1130, 668, 98))
S.h("h-mitad", etiqueta=False)
for _q in ("T_SINRESP", "GENTE", "T_RECLAMO", "T_BILLETE", "IMPAGO", "T_PILA"):
    S.quita(_q, S.A("Ahí está la mitad que vimos al principio") - 0.8)   # NIVEL_EP1 (A13, auditoría de composición 5-dic): lo de s03 deja sola la mitad
fm = S.F("cobrados de entrada")
vent(S, "V_MITAD", "h-mitad", 1000, "LA MITAD · LONDRES, 1825", [
    L("v10/casa-bancaria-noche", w=2040, nivel=0.6),
    # densidad (3.ª pasada): los tres montones van sin etiqueta (la voz los nombra de a uno, y la idea es la mitad que se queda) y
    # sin «DE CADA 100 PRESTADAS»: las dos barras se leen solas
    Im(G3 + "obj-12-monedas.png", 420, 470, 240, mit, entra="cae"),
    Im(G3 + "obj-12-monedas.png", 820, 470, 240, mit + 0.9, entra="cae", rot=8),
    Im(G3 + "obj-12-monedas.png", 1240, 470, 240, mit + 1.8, entra="cae", rot=-6),
    rect(700, 850, 700, 60, "#7B2D18", fm + 0.3, hijos=[Tx("SE QUEDA EN LONDRES: LA MITAD", 350, 30, fm + 0.5, 28, fuente="maquina", w=680, respaldo=False)]),
    rect(1420, 850, 700, 60, "#5e6b4e", fm + 0.9, hijos=[Tx("LLEGA AL PERÚ: LA OTRA MITAD", 350, 30, fm + 1.1, 28, fuente="maquina", w=680, respaldo=False)]),
], "Ahí está la mitad que vimos al principio", ofi - 0.4, rot="1825", empuje=(960, 540, 1.02))
abajo_v(S, "V_MITAD", 1825, "LLEGA LA MITAD", ())   # A6 (NIVEL_EP1): el cursor lleva solo el año
# M4 (escalón 2): el gato ve irse la mitad de las monedas, mira la suya y la guarda detrás de la espalda
gx, gy = dentro("V_MITAD", 1000, 845)      # 4-dic: el gato tapaba «LA OTRA MITAD»; ahora, sobre la mesa, entre GASTOS e INTERESES
S.mascota(4, 2, "el gato ve irse la mitad de las monedas y esconde la suya detrás de la espalda", "gato", [
    {"en": fm + 0.8, "x": gx, "y": gy, "pose": "sorprendido", "alto": 86, "opacidad": 0}, {"en": fm + 0.85, "dura": 0.25, "x": gx, "y": gy, "pose": "sorprendido", "opacidad": 1},
    {"en": fm + 2.0, "x": gx, "y": gy, "pose": "moneda-escondida", "alto": 86}], alto=86, z=40, sale=ofi - 0.5)
S.h("h-oficiales-bolivar", etiqueta=False)
quiroz(S, S.A("según Quiroz, se malgastó"), bol - 0.4)
S.p("OFI_BOL", "ficha", "h-oficiales-bolivar", 300, YB, 380, titulo="OFICIALES DEL EJÉRCITO DE BOLÍVAR", texto="PAGOS EXAGERADOS CON LO POCO QUE LLEGÓ", sub="SEGÚN QUIROZ · P. 139", tam=26, rot=1)
# densidad (3.ª pasada): fuera la recreación BOL_ANSIOSO (su pie «ESPERABA LOS FONDOS» no lo dice la voz ni el libro en ese punto)
OCUP.append(("BOL_ANSIOSO~", 14340, 1960, 290, 406))
cerca(S, S.F("oficiales del ejército de Bolívar") + 0.1, ["OFI_BOL"], emax=1.15, dura=1.0, motivo="respiro: la ficha de los oficiales, quieta y legible (la referencia llega a 13 px, §24.8)")
S.h("h-bolsa-1825")
fb = S.F("el Perú dejó de pagar")
vent(S, "V_PATIO", "h-bolsa-1825", 520, "LA CITY DE LONDRES, 1825", [
    L("v10/city-patio-corredores", w=2040, nivel=0.85),
    # densidad: fuera «FINES DE 1825 · SE DESPLOMA LA BOLSA» (la voz lo dice, el corredor se derrumba y el riel marca «1825-1826 · LA BOLSA»)
    *[rect(300 + i * 95, 560 - h_ / 2, 70, h_, "#b3261e" if i > 1 else "#6b5332", bol + 1.4 + i * 0.45) for i, h_ in enumerate((200, 190, 140, 100, 60))],
    Tx("IMPAGO · 1826", 1320, 420, dej, 70, fuente="imprenta", color="rojo", w=800, rot=-5, enfasis="IMPAGO"),
    Tx("EL PRECIO DEL BONO PERUANO", 640, 270, bol + 1.6, 26, fuente="mono", w=700),
    ciclo("corredor-desplome", 1560, 760, 300, bol + 1.0, cps=6, bucle=False, semilla=1, z=0.06),     # §25.3: el corredor se derrumba una vez
], "se desplomó la bolsa de Londres", tre - 0.3, rot="1825-1826", empuje=(960, 540, 1.02))
abajo_v(S, "V_PATIO", 1825, "SE DESPLOMA LA BOLSA", ())   # A6 (NIVEL_EP1): el cursor lleva solo el año
S.h("h-impago-1826"); S.h("h-bonos-30")
S.p("OLMEDO", "ficha", "h-bonos-30", 311, YA + 22, 400, ancla="según los diplomáticos peruanos", titulo="OLMEDO Y PAREDES", texto="DIPLOMÁTICOS DEL PERÚ EN LONDRES · 1826", sub="Q, P. 140", bando="denuncio", tam=26, rot=-1)
S.p("A30", "tira", "h-bonos-30", 260, YA2 + 40, 300, ancla="sus bonos llegaron a caer a treinta", texto=["«…LOS FONDOS DEL PERÚ QUE ALGÚN DÍA", "HAN DESCENDIDO A 30»"], sub="30 LIBRAS POR CADA 100 QUE PROMETÍAN", tam=28, filete="#b3261e")
# M5 (escalón 2): al cuervo se le cae la galleta del pico
f30 = S.F("por cada cien que prometían")
ca = caja(EP.piezas["A30"][1])
cx, cy = ca[0] + ca[2] / 2 + 110, ca[1] + 70
S.mascota(5, 2, "al cuervo se le cae la galleta del pico", "cuervo", [
    {"en": f30 + 0.2, "x": cx, "y": cy, "pose": "galleta", "alto": 130, "opacidad": 0}, {"en": f30 + 0.25, "dura": 0.3, "x": cx, "y": cy, "pose": "galleta", "opacidad": 1},
    {"en": f30 + 1.3, "x": cx, "y": cy, "pose": "suelta-galleta"}, {"en": f30 + 2.6, "x": cx, "y": cy, "pose": "pico-abierto", "alto": 170}], alto=130, z=40, sale=sue + 1.5)
S.h("h-noticias-1826", etiqueta=False)
S.h("h-diplomaticos")
S.p("SUELDOS", "tira", "h-diplomaticos", 900, YA + 20, 300, ancla="esos diplomáticos terminaron siendo acreedores", texto="SIN SUELDO: ACREEDORES DE SU PROPIO ESTADO", tam=27)
S.fl("OLMEDO", "SUELDOS", "deuda", "",      # 4-dic: sin rótulo (lo cortaba el borde y repetía la tira)
      "terminaron siendo acreedores", desfase=0.5, foco=6, curva=0.1)
FL_SUELDOS = EP.flechas[-1][1]
S.h("h-iturregui-1827", etiqueta=False)
quiroz(S, S.A("Y según Quiroz, encontraron"), deu - 0.3, "SEGÚN QUIROZ: SE ENRIQUECEN CON COMISIONES Y TRATOS IMPROPIOS · Q, P. 140", w=820)     # densidad: la idea va con el medallón
S.quita("A30", S.A("Y según Quiroz, encontraron"))     # densidad (3.ª pasada): la cita del 30 ya se dijo; deja libre la esquina del medallón
OCUP.append(("TRATOS5~", 16280, 1020, 813, 64))     # densidad: fuera la tira TRATOS5 (su idea va con el medallón de Quiroz); su lugar, reservado
S.h("h-deuda-1-8", etiqueta=False)
S.p("DEUDA18", "ficha", "h-deuda-1-8", 1500, YA + 20, 420, ancla="una deuda de cerca de un millón", titulo="≈ £1 800 000", texto="LA DEUDA QUE QUEDA EN LONDRES", sub="Q, P. 136; V, P. 11", tam=32, filete="#b3261e", rot=1)
S.quita("SUELDOS", deu - 0.2); FL_SUELDOS["sale"] = round(deu - 0.2, 2)   # 4-dic: el grupo de los diplomáticos deja sola la deuda
cerca(S, deu + 0.6, ["DEUDA18"], emax=1.0, dura=1.4, motivo="auditoría 4-dic: la deuda que queda, sola y de cerca")
S.h("h-bolsa-cerrada", barra=4.0)
S.tomas_extra.append({"en": round(cer + 0.2, 2), "dura": 2.8, "x": EP.x(1848.6), "y": 760, "escala": 0.62, "peso": "solemne", "ano": 1848.6,
                      "motivo": "la cámara corre por la cinta siguiendo la barra BOLSA CERRADA, de 1826 a 1849: primer vistazo al final del camino; el carril de afuera queda vacío veintitrés años"})
S.encima += [Tx("BOLSA CERRADA PARA EL PERÚ · 1826 → 1849", 960, 210, cer + 1.6, 44, fuente="imprenta", w=1500, sale=round(pr2 - 0.2, 2))]
S.encima += [Tx(["¿CON QUÉ IBA A PAGAR EL PERÚ ESA DEUDA,", "Y QUIÉN IBA A COBRAR POR ARREGLARLA?"], 960, 915, pr2, 44, fuente="imprenta", w=1700)]     # densidad: una pregunta, un rótulo
x0, x1 = EP.x(1822.4), EP.x(1827.6)
S.tomas_extra.append({"en": round(pr2 - 0.4, 2), "dura": 2.2, "x": round((x0 + x1) / 2), "y": 1050, "escala": round(1880 / (x1 - x0), 3), "peso": "solemne", "ano": 1825,
                      "motivo": "vista del tramo 1822-1826 por el carril de afuera, con la pregunta de la segunda mitad"})
aplica(S)
S.cierra()

# ══════════ s06 · la plata que se iba por mar ══════════
S = Esc("s06", "la plata que se iba por mar", 3, "de «el Perú no tenía con qué pagar» a «la plata que sí había salía por mar, protegida por las autoridades que debían detenerla»",
        "tercera pasada por los mismos años, por una franja de mar bajo el carril de adentro. Corte por coincidencia de forma: el cono del volcán de Arequipa → las velas de la fragata, de noche. "
        "Seis segundos sin voz en el muelle: solo se mueve el bote. La foto de La Fuente completa su mitad almagre con cambio de foco (transición 4)")
mar_, ric, m27, cbd, asi, pin, impu, mino, bar, wit, gib, arr, pil, noc, tie, prf, fra, pro, mis, ento = (S.A("la plata y el oro del país salían por mar"), S.A("El cónsul británico en Lima"),
    S.A("veintisiete millones de dólares"), S.A("una parte salía de contrabando"), S.A("El contrabando funcionaba así"), S.A("La plata piña era la plata"), S.A("debía pagarle un impuesto al Estado"),
    S.A("el minero podía vendérsela antes"), S.A("la subía a un barco de guerra extranjero"), S.A("Heinrich Witt"), S.A("para la casa inglesa Antony Gibbs"), S.A("el arriero que había traído plata piña"),
    S.A("un piloto que se había comprometido"), S.A("Se hizo esa noche"), S.A("En tierra, el contrabando"), S.A("El prefecto era la autoridad"), S.A("Según un diplomático francés"),
    S.A("protegía el contrabando y desvió fondos"), S.A("Era el mismo La Fuente"), S.A("Entonces, mientras el Perú dejaba de pagar"))
S.h("h-mar", etiqueta=False); S.h("h-ricketts")
S.pz("RICKETTS", "foto", 1824.2, -300, YM, 190, "El cónsul británico en Lima", src=med("silueta-ricketts"), origen=ori(med("silueta-ricketts")), pie="RICKETTS", segun="CÓNSUL BRITÁNICO · TESTIGO", rot=-1.5, recorte={"cx": 0.5, "cy": 0.5, "ancho": 0.9})
S.expresion("RICKETTS", "cuenta")
S.pz("CARRIL_M", "tira", 1824.2, -820, YM - 180, 300, "la plata y el oro del país salían por mar", texto="POR MAR", sub="TERCERA PASADA POR LOS MISMOS AÑOS", tam=36, filete="#3a6a78")
S.h("h-27-millones", etiqueta=False); S.h("h-contrabando", etiqueta=False)
fcb = S.F("una parte salía de contrabando")
S.ventana("V_MAR", 1824.2, 300, "EL PACÍFICO · 1819-1825", [
    L("mar-franja-mosaico", w=2300, nivel=0.95, agua=[{"y0": 0, "y1": 1100, "vx": 12, "fuerza": 7}]),
    Im(RCE + "barcos/mercante-tres-palos.png", 330, 250, 260, 0, entra="aparece", z=-0.1, opacidad=0.55, sombra=False), bandera("francesa-blanca", 232, 262, 34, 0, opacidad=0.7),
    Im(RCE + "barcos/goleta-mercante.png", 1640, 240, 230, 0, entra="aparece", z=-0.1, opacidad=0.55, sombra=False), bandera("estados-unidos", 1552, 256, 34, 0, opacidad=0.7),
    Im(RCE + "barcos/fragata-guerra-britanica.png", 760, 520, 760, 0, entra="aparece", z=0.05, flota={"amp": 4, "vel": 0.28, "giro": 0.5}),
    Im(RCE + "barcos/corbeta-guerra-britanica.png", 1450, 600, 430, m27 - 4.6, entra="der", z=0.08, flota={"amp": 3, "vel": 0.33, "giro": 0.6}),
    Im(RCE + "barcos/bergantin-guerra-britanico.png", 330, 720, 360, m27 - 3.0, entra="izq", z=0.1, flota={"amp": 3, "vel": 0.36, "giro": 0.7}),
    # densidad (3.ª pasada): fuera «BARCOS DE GUERRA BRITÁNICOS» (la voz lo dice y se ven, con su bandera)
    # densidad (3.ª pasada): la cuenta del cónsul va como referencia chica de la cifra; fuera la línea que repetía la voz
    Tx("27 MILLONES DE DÓLARES EN PLATA Y ORO · 1819-1825", 960, 960, m27, 38, fuente="maquina", w=1500, ref="CUENTA DEL CÓNSUL RICKETTS · Q, P. 142"),
], "Entre mil ochocientos diecinueve", asi - 0.3, y=YM + 140, w=700, rot="1819-1825", empuje=(960, 540, 1.02))
abajo_v(S, "V_MAR", 1819, "POR MAR", ())   # A6 (NIVEL_EP1): el cursor lleva solo el año
OCUP.append(("V_MAR", *caja(EP.piezas["V_MAR"][1])))
# M6 (escalón 2): el gato cuenta con la pata las barras que suben al barco; la red del bote se lleva también su pescado
gx, gy = dentro("V_MAR", 1560, 1000)
rx, ry = dentro("V_MAR", 1700, 880)
S.mascota(6, 2, "el gato cuenta las barras que suben al barco; la red se lleva su pescado y se queda mirando las patas vacías", "gato", [
    {"en": fcb + 0.3, "x": gx, "y": gy, "pose": "cuenta", "alto": 110, "opacidad": 0}, {"en": fcb + 0.35, "dura": 0.25, "x": gx, "y": gy, "pose": "cuenta", "opacidad": 1},
    {"en": fcb + 1.5, "x": gx, "y": gy, "pose": "patas-vacias", "alto": 110}], alto=110, z=40, sale=asi - 0.4)
S.pz("RED", "recorte", 1824.2, 0, 0, 34, "una parte salía de contrabando", en=round(fcb + 0.4, 2), motivo="mascota 6: va en el respiro que sigue a la frase", libre=True, cam=False,
     src=EXP + "mascotas/gato/red-pescado-sin-nudo.png", desde=[0, 0], z=44)
EP.piezas["RED"][1].update({"x": rx, "y": ry, "sale": round(fcb + 1.5, 2)})
S.quita("RED", fcb + 1.5)
# el contrabando, en tres pasos
S.h("h-plata-pina")
A24 = 1824.2
S.pz("PINA", "recorte", A24, 1000, YM - 40, 170, "La plata piña era la plata", src=RC + "plata-pina-cono.png", desde=[0, -200])
S.pz("T_PINA", "tira", A24, 1000, YM + 140, 300, "La plata piña era la plata", desfase=0.4, texto=["PLATA PIÑA = PLATA RECIÉN SACADA", "DEL MINERAL, TODAVÍA SIN SELLAR"], sub="DLE, S. V. PIÑA", tam=27, filete="#c2a878")
# 4-dic: encima de la cadena, entre la mano y el barco, para que la flecha roja «no llega» la cruce (colgaba debajo de la plata piña)
S.pz("IMPUESTO", "ficha", A24, 1940, YM - 200, 400, "debía pagarle un impuesto al Estado", libre=True, titulo="IMPUESTO A LA PLATA", texto="ANTES DE VENDERSE · PAGARLO ERA «QUINTAR»", tam=27, rot=-1)
OCUP.append(("IMPUESTO~", 13260, 2970, 400, 144)); OCUP.append(("IMPUESTO", *caja(EP.piezas["IMPUESTO"][1])))
S.h("h-mina-comerciante", etiqueta=False)
S.pz("MANO", "recorte", A24, 1720, YM - 40, 230, "el minero podía vendérsela antes", src=UT + "mano-recibe-monedas.png", desde=[160, 0])
OCUP.append(("T_MANO~", 13920, 2790, 756, 48))     # 4-dic: T_MANO sobra (la mano con monedas y la voz lo dicen); su lugar queda reservado
S.fl("PINA", "MANO", "flujo", "", "el minero podía vendérsela antes", desfase=0.4, foco=6, curva=-0.15)
S.h("h-barco-sin-pagar", etiqueta=False)
S.pz("BARCO_G", "recorte", A24, 2260, YM - 30, 330, "la subía a un barco de guerra extranjero", src=RCE + "barcos/bergantin-guerra-britanico.png", desde=[220, 0])
S.pz("T_BARCO", "tira", A24, 2260, YM + 190, 300, "salía del país sin pagar nada", texto="SALE SIN PAGAR NADA", sub="Q, P. 545", tam=36, filete="#b3261e")     # 4-dic: el dato clave, solo y grande
S.fl("MANO", "BARCO_G", "flujo", "", "la subía a un barco de guerra extranjero", desfase=0.4, foco=6, curva=-0.15)
S.fl("PINA", "IMPUESTO", "dinero", "",     # densidad: sin rótulo; la flecha cortada y T_BARCO, «SALE SIN PAGAR NADA», dicen lo mismo
      "salía del país sin pagar nada", desfase=0.3, foco=6, estado="no_paso", curva=0.3, motivo=None)
S.plano(S.F("sin pagar nada") + 0.3, ["PINA", "MANO", "BARCO_G", "IMPUESTO", "T_BARCO"], emax=1.0, dura=1.3, peso="solemne", motivo="los tres pasos del contrabando, quietos: mina, comerciante, barco; el impuesto no llega")
# Witt, Gibbs, el arriero y la noche
S.h("h-witt-1825")
A25 = 1825.5
S.pz("WITT", "ficha", A25, 640, YM, 380, "Heinrich Witt", titulo="HEINRICH WITT", texto="COMERCIANTE ALEMÁN · LO ESCRIBE EN SU DIARIO", sub="TESTIGO · 4 DE JULIO DE 1825", tam=26, rot=-1)
S.h("h-gibbs-1825", etiqueta=False)
S.pz("GIBBS25", "ficha", A25, 1220, YM + 20, 360, "para la casa inglesa Antony Gibbs", titulo="CASA ANTONY GIBBS", texto="CASA COMERCIAL INGLESA", bando="investigado", tam=26, rot=1)
S.fl("WITT", "GIBBS25", "flujo", "60 000 DÓLARES", "un despacho de sesenta mil dólares", foco=6, curva=0.5, lado=1)
S.h("h-arriero", etiqueta=False); S.h("h-piloto", etiqueta=False); S.h("h-esa-noche", etiqueta=False)
# corte por coincidencia de forma (transición 5): el cono del volcán, al final del paneo, y las velas de la fragata de noche, en el mismo lugar del cuadro
S.ventana("V_AREQUIPA", A25, 800, "DE AREQUIPA AL CALLAO · 1825", [
    L("arequipa-volcan-camino", w=3100, nivel=0.95, z=0),
    # §25.3: la recua y el arriero caminan mientras avanzan (ciclos v7); quietos antes y después
    # A4: en el A3 estaban en (520, 800) y (250, 790): al entrar se veían cortados contra el borde y el empuje hacia el volcán los sacaba de cuadro
    dict(ciclo("recua-plata-pina", 1500, 590, 260, 0, cps=10, semilla=1, z=0.1, arranca=arr + 0.4, hasta=arr + 6.4), mueve=[{"en": round(arr + 0.4, 2), "dura": 6.0, "x": 1660, "y": 595, "peso": "solemne"}]),
    dict(ciclo("arriero-camina", 1330, 595, 105, 0, cps=10, semilla=2, z=0.12, arranca=arr + 0.4, hasta=arr + 6.4), mueve=[{"en": round(arr + 0.4, 2), "dura": 6.0, "x": 1470, "y": 600, "peso": "solemne"}]),
    # 4-dic: sin los dos textos que copiaban la voz: la recua, el arriero y el título de la ventana lo cuentan
], "el arriero que había traído plata piña", noc + 0.12, y=YM + 560, rot="1825", empuje=(1681, 345, 1.15))
abajo_v(S, "V_AREQUIPA", 1825, "LA PLATA PIÑA", ())   # A6 (NIVEL_EP1): el cursor lleva solo el año
OCUP.append(("V_AREQUIPA", *caja(EP.piezas["V_AREQUIPA"][1])))
S.ventana("V_MUELLE", A25, 1500, "EL CALLAO · ESA NOCHE", [
    dict(fondo_img(rec(P2 + "v10/fondo-callao-noche.jpg"), w=2040, z=-0.25, nivel=0.9), agua=[{"y0": 600, "y1": 1150, "vx": 10, "fuerza": 7}]),
    Im(BARCO + "fragata-de-popa-noche.png", 1320, 530, 520, 0, entra="corte", z=0.0, apaga=[{"en": 0, "nivel": 0.7, "dura": 0.01}]),
    Im(G3 + "obj-53-bote-remos.png", 300, 800, 300, 0, entra="corte", z=0.08, apaga=[{"en": 0, "nivel": 0.45, "dura": 0.01}], flota={"amp": 3, "vel": 0.5, "giro": 1.0},
       mueve=[{"en": round(noc + 0.6, 2), "dura": 7.0, "x": 1080, "y": 800, "escala": 0.6, "peso": "solemne"}]),
    # densidad: fuera «SE HIZO ESA NOCHE…» (copiaba la voz; son seis segundos sin voz: solo el bote, §8 respiro)
], "Se hizo esa noche", tie - 0.3, y=YM + 560, rot="1825", empuje=(960, 540, 1.0))
abajo_v(S, "V_MUELLE", 1825, "4 DE JULIO · DE NOCHE", ())   # A6 (NIVEL_EP1): el cursor lleva solo el año
S.vent[-1]["corte"] = True
S.vent[-1]["a"] = round(noc + 0.12, 2)
EP.piezas["V_MUELLE"][1]["mesa"]["camara"][0]["en"] = round(noc + 0.12, 2)
S.ev[:] = [e for e in S.ev if not (e.get("sale") and e["ids"] == ["V_AREQUIPA"])]     # de Arequipa no se sale: se corta al muelle
OCUP.append(("V_MUELLE", *caja(EP.piezas["V_MUELLE"][1])))
# en tierra: el prefecto
S.h("h-prefecto", etiqueta=False)
S.p("PREFECTO", "tira", "h-prefecto", -7, YB2 + 60, 300, ancla="El prefecto era la autoridad", texto=["PREFECTO = LA AUTORIDAD DEL GOBIERNO", "EN UN DEPARTAMENTO"], sub="DICCIONARIO DE AMERICANISMOS", tam=27, filete="#c2a878")
S.h("h-barrere-1831")
S.foto("BARRERE", "h-barrere-1831", 60, YB, med("silueta-barrere"), "BARRÈRE", "denuncio", segun="DIPLOMÁTICO FRANCÉS", ancla="Según un diplomático francés", rot=1.5, recorte={"cx": 0.5, "cy": 0.5, "ancho": 0.9})
S.expresion("BARRERE", "escribe"); S.expresion("BARRERE", "informa", "La Fuente protegía el contrabando", desfase=0.4)
S.h("h-la-fuente-prefecto")
S.p("LF_MANOSO", "imagen", "h-la-fuente-prefecto", 40, YB + 10, 290, ancla="La Fuente protegía el contrabando", src=XP + "la-fuente-manoso.png", aspecto=0.8, pie="LA FUENTE, PREFECTO", recreacion=True, rot=-1.5)
S.fl("BARRERE", "LF_MANOSO", "denuncia", "INFORME DE 1831", "La Fuente protegía el contrabando", desfase=0.5, foco=9, curva=0.12)
S.p("FORTUNA", "ficha", "h-la-fuente-prefecto", 60, YB + 330, 400, ancla="hasta juntar al menos doscientos mil pesos", titulo="FORTUNA: AL MENOS 200 000 PESOS", sub="SEGÚN BARRÈRE · Q, PP. 142-143, N. 36", tam=26, filete="#b3261e", rot=1)
# el mismo La Fuente: vuelve a su foto de 1823 y el marco completa su mitad almagre (cambio de foco entre capas)
S.h("h-mismo-la-fuente", etiqueta=False)
fmis = S.F("de dilapidar los fondos")
S.plano(mis + 0.1, ["LAFUENTE", "RIVA"], emax=1.15, dura=1.2, motivo="«era el mismo La Fuente»: vuelve por el riel a su foto de 1823, la del acusador")
tcomp = round(fmis + 0.5, 2)
S.mod("LAFUENTE", "Era el mismo La Fuente", en=tcomp, motivo="el marco se completa en el respiro, con la frase ya dicha", completa=tcomp, foco=[round(tcomp - 0.3, 2), round(tcomp + 2.8, 2)],
      exagera={"en": round(tcomp + 1.1, 2), "nivel": 2, "lentes": 1}, utileria={"en": round(tcomp + 1.5, 2), "piezas": [{"cual": "reloj-oro", "x": 0.84, "y": 1.0, "ancho": 0.28, "rot": 8}]})
COMPLETA["LAFUENTE"] = (6, tcomp)
S.sfx += [{"en": tcomp, "nombre": "sello", "volumen": 0.35}, {"en": round(tcomp + 1.1, 2), "nombre": "monedas", "volumen": 0.2, "dura": 0.6}]
S.h("h-aduaneros")
S.p("LEY_ADUANA", "ficha", "h-aduaneros", 420, YB2 + 80, 400, ancla="protegida por las autoridades que debían detenerla", titulo="PENA DE MUERTE", texto="AL ADUANERO QUE AYUDE AL CONTRABANDO", sub="Q, P. 144", tam=26, rot=-1)
# 4-dic: «rara vez» lo dice el sello. 3.ª pasada: Quiroz (p. 144) no nombra una «Ley de Aduanas»: dice que «los oficiales de aduanas
# enfrentaban la pena de muerte si eran hallados culpables de haber asistido al contrabando» y que «rara vez» se aplicaba
OCUP.append(("ADUANEROS~", 18000, 1910, 340, 85))     # 4-dic: ADUANEROS sobra (copiaba la voz); su lugar queda reservado
S.mod("LEY_ADUANA", "que debían detenerla", en=round(S.F("debían detenerla") + 0.4, 2), motivo="el sello cae cuando termina la frase", sello={"texto": "RARA VEZ", "clase": "hueco", "en": None})
S.sfx.append({"en": round(S.F("debían detenerla") + 0.4, 2), "nombre": "sello", "volumen": 0.4})
aplica(S)
S.cierra()

# ══════════ s07 · un tesoro de excremento (toma conservada) ══════════
S = Esc("s07", "un tesoro de excremento: el primer contrato del guano", 5, "de «por fin hay con qué pagar» a «el primer contrato fue a parar a un antiguo socio del banquero de los préstamos»",
        "el pico: la cámara vuelve por el riel a Londres, 1822-1825, donde aparece la ficha de Quirós, y regresa a 1840: es el viaje más largo del episodio. La única sorpresa del gato")
isl, expe, con, nue, soc, per, n90, bol, pic, sob, vid, mil, ento = (S.A("estaba en las islas de la costa"), S.A("Unos experimentos de los años treinta"), S.A("el presidente Agustín Gamarra"), S.A("Por nueve años"),
    S.A("un capitalista peruano y tres franceses"), S.A("El peruano había sido socio"), S.A("la sociedad pagó solo noventa mil pesos"), S.A("se acercaba una guerra con Bolivia"),
    S.A("Según un diplomático de Estados Unidos"), S.A("fuentes independientes dan fe de sobornos"), S.A("El general Francisco de Vidal"), S.A("el mayor millonario de la república"), S.A("Entonces, el Perú por fin"))
S.h("h-islas")
AV = RCE + "aves/"
vent(S, "V_ISLAS", "h-islas", 420, "ISLAS DE LA COSTA · EL GUANO", [
    L("islas-guaneras", w=3000, z=0, agua=[{"y0": 560, "y1": 1250, "vx": 16, "fuerza": 9}]),
    Im(AV + "piquero-planea.png", 300, 230, 150, 0, entra="aparece", sombra=False, z=0.12, mueve=[{"en": 0.3, "dura": 14, "x": 1500, "y": 160, "peso": "natural"}]),
    Im(AV + "pelicano-planea.png", 1800, 320, 190, 0, entra="aparece", sombra=False, z=0.16, mueve=[{"en": 0.3, "dura": 15, "x": 500, "y": 250, "peso": "natural"}]),
    Im(AV + "guanay-aletea.png", 900, 140, 110, 0, entra="aparece", sombra=False, z=0.08, mueve=[{"en": 0.3, "dura": 13, "x": 1900, "y": 210, "peso": "natural"}]),
    Im(AV + "piquero-clavado.png", 1350, 110, 120, isl + 2.0, entra="aparece", sombra=False, z=0.1, mueve=[{"en": round(isl + 2.2, 2), "dura": 2.2, "x": 1480, "y": 600, "peso": "tenso"}], sale=round(isl + 4.3, 2)),
    Tx("GUANO = EXCREMENTO DE LAS AVES MARINAS", 960, 950, S.A("el excremento de las aves marinas"), 40, fuente="imprenta", w=1300),
    Im(G3 + "obj-54-frasco-laboratorio.png", 640, 760, 150, expe, entra="cae", sale=round(con - 0.5, 2), etiqueta={"texto": ["ABONO RICO EN NITRÓGENO Y FÓSFORO", "EXPERIMENTOS DE LOS AÑOS 1830"], "en": round(expe + 0.6, 2), "lado": "der", "size": 26}),
], "estaba en las islas de la costa", con - 0.4, rot="1840", empuje=(960, 540, 1.02))
abajo_v(S, "V_ISLAS", 1840, "LAS ISLAS DEL GUANO", ())   # A6 (NIVEL_EP1): el cursor lleva solo el año
S.h("h-experimentos")
S.h("h-contrato-1840")
S.foto("GAMARRA", "h-contrato-1840", -420, YB, med("gamarra"), "GAMARRA", "investigado", segun="PRESIDENTE", ancla="el presidente Agustín Gamarra", rot=-1.5)
# 4-dic: el cargo, en la foto (la flecha que lo decía pasaba detrás de la miniatura de las islas)
S.foto("CASTILLA", "h-contrato-1840", -150, YB, med("castilla"), "CASTILLA", "investigado", segun="MINISTRO DE HACIENDA", ancla="Ramón Castilla", rot=1.5)
S.expresion("GAMARRA", "neutral"); S.expresion("CASTILLA", "neutral")
S.expresion("GAMARRA", "firma", "dieron el primer contrato del guano"); S.expresion("CASTILLA", "firma", "dieron el primer contrato del guano", desfase=0.4)
S.p("CONTRATO40", "ficha", "h-contrato-1840", -280, YB2 + 20, 420, ancla="dieron el primer contrato del guano", titulo="PRIMER CONTRATO DEL GUANO", texto="NOVIEMBRE DE 1840 · UNA SOLA SOCIEDAD, 9 AÑOS", sub="TODO EL GUANO QUE QUISIERA VENDER EN EUROPA · Q, P. 165", tam=27, rot=-1)
S.h("h-monopolio")
S.h("h-socios", etiqueta=False)
S.p("SOCIOS", "ficha", "h-socios", 1050, YB2 + 20, 380, titulo="LA SOCIEDAD", texto="UN CAPITALISTA PERUANO Y TRES FRANCESES", sub="QUIRÓS, ALLIER Y COMPAÑÍA", bando="investigado", tam=26, rot=1)
# el arco de Quirós: vuelve a Londres, 1822-1825, y regresa
S.h("h-quiros", barra=2.4)
fper = S.F("en Londres")
S.pz("QUIROS_LON", "ficha", 1823.6, 0, YA2 + 46, 440, "socio de Kinder y de Robertson", en=round(fper + 0.3, 2), motivo="la cámara viaja a Londres mientras la voz lo dice; la ficha se clava al llegar",
     titulo="FRANCISCO QUIRÓS (CON S)", texto="SOCIO DE KINDER Y DE ROBERTSON EN LONDRES, 1822-1825", sub="Q, P. 154, N. 69", bando="investigado", tam=28, rot=-1)
S.fl("QUIROS_LON", "KINDER", "negocio", "", "socio de Kinder y de Robertson", en=round(fper + 0.9, 2), motivo="espera a la ficha", foco=4, curva=0.15)
S.foto("QUIROS", "h-contrato-1840", 420, YB + 44, med("quiros"), "QUIRÓS", "investigado", segun="FRANCISCO QUIRÓS", ancla="El peruano había sido socio", en=round(n90 - 0.5, 2), motivo="la misma persona, dieciocho años después: se clava cuando la cámara vuelve a 1840", rot=1.5)
S.quita("GAMARRA", n90 - 0.9)           # composición 5-dic (A13): con el «entonces» (contrato, sociedad, socio, erario) quedaban 5 encendidas; Gamarra ya firmó y el recap no lo usa
S.plano(n90 - 0.7, ["QUIROS", "SOCIOS", "CONTRATO40"], emax=1.0, dura=1.0, motivo="vuelve de Londres a 1840 por el riel: el antiguo socio del banquero, ahora con el contrato", ano=1840.8)
S.h("h-90000", etiqueta=False)
S.quita("CONTRATO40", round(S.A("la sociedad pagó solo noventa mil pesos") - 0.3, 2))   # 8-dic (alineación G-6): ≤ 4 encendidas
S.p("ERARIO40", "ficha", "h-contrato-1840", 420, YB2 + 150, 340, ancla="la sociedad pagó solo noventa mil pesos", titulo="EL ERARIO", texto="RECIBE 90 000 PESOS", sub="18 000 LIBRAS · EN CUOTAS, EN EFECTIVO Y EN BILLETES · Q, P. 165", tam=26, rot=-1)
S.fl("SOCIOS", "ERARIO40", "dinero", "", "solo noventa mil pesos", desfase=0.4, foco=6, curva=0.15)
S.h("h-guerra-bolivia")
# densidad (3.ª pasada): fuera la tira URGENCIA (la voz da la razón; el riel marca «GUERRA CON BOLIVIA · RESCINDIDO»)
OCUP.append(("URGENCIA~", 22680, 1520, 829, 82))
S.h("h-pickett-1841")
S.foto("PICKETT", "h-pickett-1841", 160, YB + 33, med("silueta-pickett"), "PICKETT", None, segun="DIPLOMÁTICO DE EE. UU. · TESTIGO", rot=-1.5, recorte={"cx": 0.5, "cy": 0.5, "ancho": 0.9})
S.expresion("PICKETT", "escribe"); S.expresion("PICKETT", "afirma", "una ganancia neta de al menos cincuenta por ciento")
for _q in ("SOCIOS", "ERARIO40"):   # 8-dic (alineación G-6): salen antes de la ganancia de Pickett
    S.quita(_q, round(S.A("una ganancia neta de al menos cincuenta por ciento") - 0.4, 2))
S.p("G50", "ficha", "h-pickett-1841", 560, YB + 29, 380, ancla="una ganancia neta de al menos cincuenta por ciento", titulo="GANANCIA NETA: ≥\u00a050\u00a0%", texto="LO QUE DEJA EL GUANO EN INGLATERRA", sub="SEGÚN PICKETT, 1841 · TESTIGO", tam=30, filete="#b3261e", rot=1)
# M7 (escalón 2, pico): la sorpresa del gato sobre ocre
f50 = S.F("al menos cincuenta por ciento")
S.sorp.append({"en": round(f50 + 0.35, 2), "dura": 1.4})
MASCOTAS.append((7, "s07", 2, "la sorpresa del gato sobre fondo ocre, 1,4 s, corte seco de ida y de vuelta"))
# composición 5-dic (A13, esquema B: escalones SOCIOS → ERARIO → PICKETT → G50): los dos planos del testigo ponen la cámara a mano para que Quirós, Castilla y las
# islas queden fuera y solo estén encendidas las tres piezas que cuenta la voz (antes: 5 encendidas y 7 a la vista)
toma(S, pic - 0.45, ["PICKETT", "ERARIO40", "SOCIOS"], 22263, 1974, 1.3, "composición: el testigo Pickett con el erario y la sociedad, sin Quirós ni las islas")
toma(S, S.A("una ganancia neta de al menos cincuenta por ciento") - 0.45, ["PICKETT", "G50", "ERARIO40"], 22983, 1764, 1.1, "composición: la ganancia de Pickett sube en diagonal desde el erario; fuera la sociedad")
S.h("h-sobornos", etiqueta=False)
quiroz(S, S.A("Según Quiroz, fuentes independientes"), vid - 0.3, "SEGÚN QUIROZ: SOBORNOS A ALTAS AUTORIDADES · Q, P. 165", w=760)     # densidad: la idea va con el medallón
S.mod("QUIROS", "fuentes independientes dan fe de sobornos", desfase=0.4, exagera={"en": None, "nivel": 1, "lentes": 1})
S.p("SOBRE", "recorte", "h-contrato-1840", 760, YB - 40, 170, ancla="sobornos a las más altas autoridades", src=RC + "sobre-apreton.png", desde=[0, -200])
OCUP.append(("T_SOBORNOS~", 22553, 1380, 625, 64))     # densidad: fuera la tira (su idea va con el medallón); el sobre queda
S.h("h-vidal")
for _q in ("PICKETT", "G50"):
    S.quita(_q, S.A("El general Francisco de Vidal") - 0.5)   # NIVEL_EP1 (A13): Pickett y su ganancia dejan sitio a Vidal y Fonseca (≤ 4 encendidas)
S.foto("VIDAL", "h-vidal", 1500, YB + 90, med("vidal"), "VIDAL", "denuncio", segun="GENERAL", ancla="El general Francisco de Vidal", rot=1.5)
S.expresion("VIDAL", "escribe")
S.foto("FONSECA", "h-vidal", 1150, YB, med("silueta-fonseca"), "FONSECA", "investigado", segun="AGENTE DE LA SOCIEDAD", ancla="un agente de esa sociedad", rot=-2, recorte={"cx": 0.5, "cy": 0.5, "ancho": 0.9},
       utileria={"en": round(S.A("un agente de esa sociedad") + 0.5, 2), "piezas": [{"cual": "fajo-billetes", "x": 0.82, "y": 0.9, "ancho": 0.3, "rot": 12}]})
S.fl("FONSECA", "VIDAL", "dinero", "SOBORNO OFRECIDO", "el dinero que le ofrecía", foco=10, estado="no_paso", curva=0.25, lado=-1)   # 4-dic: del lado libre (la recreación de Vidal tapaba el rótulo)
S.expresion("FONSECA", "ofrece"); S.expresion("VIDAL", "desconfia", "el dinero que le ofrecía", desfase=0.4)
S.expresion("FONSECA", "rechazado", "Si lo hubiera aceptado")
# densidad (3.ª pasada): fuera la recreación VIDAL_FIRME (eran dos retratos de Vidal lado a lado; el rechazo lo hace Fonseca)
OCUP.append(("VIDAL_FIRME~", 23380, 1880, 280, 383))
for _q in ("SOBRE",):
    S.quita(_q, ento - 0.6)            # 4-dic: las tiras del párrafo anterior se van antes del «entonces» (seguían junto a Gibbs en s08)
S.plano(ento - 0.3, ["QUIROS", "CONTRATO40", "SOCIOS", "ERARIO40"], emax=1.0, dura=1.2, peso="solemne", motivo="«entonces»: el contrato, la sociedad y el antiguo socio, juntos")
S.h("h-acta-quiros")
ha = S.acta(round(S.F("del banquero de los préstamos") - 1.6, 2), "investigado", "CAPITALISTA · EL GUANO, 1840", med("quiros"),
            [("NOMBRE", "FRANCISCO QUIRÓS"), ("CARGO Y AÑOS", "CAPITALISTA, SOCIO DE KINDER · 1822-1825"), ("QUÉ HIZO", "OBTUVO EL PRIMER CONTRATO DEL GUANO POR 90 000 PESOS"), ("CUÁNTO DINERO SE LLEVÓ", "NO CONSTA EN EL LIBRO"), ("QUÉ LE PASÓ", "EL CONTRATO SE RESCINDIÓ EN 1841"), ("FUENTE", "QUIROZ, P. 154, N. 69; P. 165")], sello="SIN PENA REGISTRADA")
S.mod("QUIROS", "un antiguo socio del banquero", en=round(ha + 0.05, 2), motivo="el sello queda en su foto al cerrarse el acta", sello={"texto": "SIN PENA REGISTRADA", "en": None})
aplica(S)
S.cierra()

# ══════════ s08 · la década de los adelantos ══════════
S = Esc("s08", "la década de los adelantos", 3, "de «el guano es la salida» a «el guano se gasta antes de venderse, y el que lo vende es también el que presta»",
        "el esquema del consignatario se acumula dentro de la ventana; la cuenta de Clay en una sola barra: 100, 75 en moneda, 25 en papel que se encoge a 5")
csg, com, adl, uno, doc, sbn, gib, cue, inc, pla, cla, cua, qui, esd, ento = (S.A("casas comerciales llamadas consignatarias"), S.A("cobraba una comisión"), S.A("Además le daba adelantos"), S.A("hasta el uno por ciento de interés al mes"),
    S.A("Son doce al año"), S.A("sobornar a funcionarios"), S.A("el consignatario más importante fue la casa Gibbs"), S.A("llevaba las cuentas"), S.A("pocos incentivos"), S.A("Y un gobierno que les debía plata"),
    S.A("Un diplomático de Estados Unidos contó"), S.A("una cuarta parte de lo que dejaba su guano"), S.A("la quinta parte de lo que decían"), S.A("Es decir: de cada cien pesos"), S.A("Entonces, el guano se gastaba"))
S.h("h-consignacion", etiqueta=False)
FL = lambda pts, t, **kw: {"tipo": "flecha", "puntos": pts, "en": round(t, 2), "dura": 0.8, "color": kw.pop("color", "papel"), "grosor": 7, "punta": True, "x": 0, "y": 0, **kw}   # noqa: E731
vent(S, "V_CONSIG", "h-consignacion", 0, "LA CONSIGNACIÓN DEL GUANO", [
    L("islas-guaneras", w=2900, nivel=0.42),
    Im(RCE + "barcos/barco-guanero-1840.png", 960, 250, 330, 0, entra="aparece", z=0.05, opacidad=0.9, flota={"amp": 3, "vel": 0.3, "giro": 0.5}),
    Tx("ESTADO (DUEÑO)", 330, 520, 0.5, 40, fuente="imprenta", w=460), Tx("CONSIGNATARIO", 960, 520, csg, 40, fuente="imprenta", w=460), Tx("COMPRADORES EN EL EXTRANJERO", 1590, 520, S.A("vendía el guano en el extranjero"), 34, fuente="imprenta", w=560, sale=round(adl + 0.3, 2)),
    FL([[560, 520], [740, 520]], csg + 0.4), FL([[1180, 520], [1320, 520]], S.A("vendía el guano en el extranjero") + 0.4, sale=round(adl + 0.3, 2)),   # composición 5-dic (A13): al entrar el adelanto (consignatario ↔ Estado) se va el tercer nodo, para quedar en 4 textos
    # 4-dic: sin «ENCARGA LA VENTA» (repetía la flecha); comisión y gastos, a dato
    # densidad (3.ª pasada): comisión y gastos en un solo rótulo, que se va cuando empieza el adelanto
    Tx(["COBRA COMISIÓN", "Y LE CARGA LOS GASTOS AL ESTADO"], 760, 670, com, 30, fuente="maquina", w=700, sale=round(adl + 0.3, 2)),
    FL([[900, 800], [640, 860], [380, 800]], adl + 0.5, color="rojo"),
    Tx("ADELANTO = PRÉSTAMO SOBRE GUANO AÚN NO VENDIDO", 640, 910, adl + 0.8, 30, fuente="maquina", w=1200, sale=round(doc + 1.6, 2)),     # 4-dic: una línea, para que el 1 % quede debajo
    Tx("HASTA 1 % DE INTERÉS AL MES · SEGÚN QUIROZ", 640, 975, uno, 30, fuente="maquina", w=900, color="rojo", enfasis="1 %", sale=round(doc + 1.6, 2)),     # densidad: dejan solas a las dos barras
    rect(1500, 760, 560, 64, "#b3261e", doc, hijos=[Tx("ADELANTOS: HASTA 12 % AL AÑO", 280, 32, doc + 0.2, 28, fuente="maquina", w=540, respaldo=False)]),
    # densidad (3.ª pasada): sin «HASTA EL DOBLE»: las dos barras, 12 contra 6, lo muestran; la voz lo dice
    rect(1360, 850, 280, 64, "#6b5332", doc + 1.6, hijos=[Tx("LONDRES: 6 %", 140, 32, doc + 1.8, 28, fuente="maquina", w=270, respaldo=False)]),
], "casas comerciales llamadas consignatarias", sbn - 0.3, rot="1842", empuje=(960, 540, 1.02), tarde=0.3)
abajo_v(S, "V_CONSIG", 1842, "DESDE 1842 · LA CONSIGNACIÓN", ())   # A6 (NIVEL_EP1): el cursor lleva solo el año
for hh in ("h-comision-gastos", "h-adelanto", "h-uno-por-ciento", "h-doce", "h-sobornos-func"):
    S.h(hh, etiqueta=False)
S.p("SOBORNAR", "tira", "h-consignacion", 640, YB + 0, 300, ancla="sobornar a funcionarios", texto="CASAS DISPUESTAS A SOBORNAR FUNCIONARIOS", sub="SEGÚN QUIROZ", tam=26, filete="#b3261e")
S.h("h-gibbs-1842")
S.p("GIBBS42", "ficha", "h-gibbs-1842", 1080, YB + 10, 420, titulo="CASA ANTONY GIBBS", texto="CONSIGNATARIO MÁS IMPORTANTE DESDE 1842", sub="LA MISMA DEL DESPACHO DE PLATA DE WITT, 1825", bando="investigado", tam=27, rot=-1)
S.h("h-dos-sombreros")
S.quita("FONSECA", S.A("pocos incentivos") - 0.3)     # composición 5-dic (A13): con Gibbs, los sombreros y los incentivos quedaban 5 encendidas; el agente de la sociedad ya cumplió en s07
# 4-dic: los «dos sombreros», en una columna a la derecha de GIBBS42 y en el orden en que se dicen (el acomodo los dejaba en tres esquinas)
OCUP += [("SOMB1~", 23500, 2180, 445, 48), ("SOMB2~", 23700, 1820, 285, 48), ("INCENT~", 24420, 1980, 856, 82)]     # sus lugares viejos quedan reservados
# densidad (3.ª pasada): los dos sombreros en una sola tira (la segunda línea, «Y ADEMÁS PRESTA», va en la misma frase de la voz)
S.p("SOMB1", "tira", "h-gibbs-1842", 2082, 1885, 300, ancla="llevaba las cuentas", texto=["VENDE Y LLEVA LAS CUENTAS", "Y ADEMÁS LE PRESTA"], tam=28, filete="#b3261e", libre=True)
OCUP.append(("SOMB2~", 24182, 1990, 285, 48))
S.p("INCENT", "tira", "h-gibbs-1842", 2190, 2035, 300, ancla="pocos incentivos", texto="POCOS INCENTIVOS PARA SER HONESTOS", sub="SEGÚN QUIROZ", tam=26, libre=True)
OCUP += [(_q, *caja(EP.piezas[_q][1])) for _q in ("SOMB1", "INCENT")]
fpl = S.F("pocos motivos para cambiarlos")
# densidad (3.ª pasada): fuera INV1846. Era un dato nuevo, sin voz, metido en el respiro: el respiro deja quieta la idea ya dicha
# (§8); queda a la vista, de cerca, el párrafo de los dos sombreros. Su lugar queda reservado
OCUP.append(("INV1846~", 24940, 1820, 615, 95))
cerca(S, fpl + 0.2, ["GIBBS42", "SOMB1", "INCENT"], emax=1.0, dura=1.0, motivo="respiro: Gibbs, sus dos sombreros y los pocos incentivos, quietos")
S.h("h-clay-1848")
S.foto("CLAY", "h-clay-1848", -260, YB, med("clay"), "CLAY", None, segun="DIPLOMÁTICO DE EE. UU. · TESTIGO", ancla="Un diplomático de Estados Unidos contó", rot=-1.5)
cerca(S, cla + 0.2, ["CLAY"], emax=1.0, dura=1.0, motivo="auditoría 4-dic: Clay entero mientras la voz lo presenta (quedaba cortado por el borde)")
fcl = S.F("papel que valía unos cinco")
vent(S, "V_CLAY", "h-clay-1848", 300, "LA CUENTA DE CLAY · 1848", [
    dict(fondo_img(G3 + "fondo-mesa-expediente.png", w=2040, z=-0.25, nivel=0.5)),
    Tx("DE CADA 100 PESOS DE GUANO", 960, 180, cua - 0.6, 50, fuente="imprenta", w=1300),
    rect(960, 400, 1200, 110, "#6b5332", cua - 0.4, sale=round(cua + 0.9, 2)),
    rect(810, 400, 900, 110, "#5e6b4e", cua + 0.9, hijos=[Tx("75 · EL RESTO", 450, 55, cua + 1.1, 40, fuente="maquina", w=800, respaldo=False)]),
    rect(1410, 400, 300, 110, "#b3261e", cua + 0.9, sale=round(qui + 1.2, 2), hijos=[Tx("25 EN PAPELES", 150, 55, cua + 1.3, 30, fuente="maquina", w=290, respaldo=False, sale=round(qui + 1.2, 2))]),
    # densidad (3.ª pasada): fuera «25 = SUS PROPIOS PAPELES DE DEUDA» (la barra dice «25 EN PAPELES» y la voz, «sus propios papeles»)
    {"tipo": "caja", "x": 1410, "y": 400, "w": 300, "h": 110, "color": "#3a2a1a", "en": round(qui + 1.2, 2), "opacidad": 0.45, "sombra": False},
    rect(1290, 400, 60, 110, "#b3261e", qui + 1.2), Tx("DICE 25 · VALE ≈ 5", 1380, 272, qui + 1.6, 40, fuente="imprenta", w=600, color="rojo", enfasis="≈ 5"),
    # 4-dic: fuera «ESOS PAPELES VALÍAN…»: la barra que se encoge y «DICE 25 · VALE ≈ 5» ya lo dicen
    Im(RC + "papeles-deuda.png", 1500, 800, 230, cua + 1.6, entra="cae", rot=6),
    Tx("EL ESTADO RECIBE: 75 MÁS 5, 80", 960, 820, esd + 3.6, 50, fuente="imprenta", w=1100, subraya=round(esd + 4.6, 2)),
], "El gobierno aceptó que una cuarta parte", ento - 0.3, rot="1848", empuje=(960, 540, 1.02))
abajo_v(S, "V_CLAY", 1848, "LA CUENTA DE CLAY", (med("clay"),))   # A6 (NIVEL_EP1): el cursor lleva solo el año
S.h("h-cuarta-parte", etiqueta=False); S.h("h-quinta-parte", etiqueta=False)
# M8 (escalón 2): el cuervo entrega su moneda en la ventanilla y recibe un papel; lo mira, lo voltea, mira a cámara
cx, cy = dentro("V_CLAY", 210, 1010)      # 4-dic: el cuervo tapaba la «E» del resultado
S.mascota(8, 2, "el cuervo entrega su moneda y recibe un papel; lo mira, lo voltea y mira a cámara", "cuervo", [
    {"en": fcl + 0.3, "x": cx, "y": cy, "pose": "moneda", "alto": 84, "opacidad": 0}, {"en": fcl + 0.35, "dura": 0.25, "x": cx, "y": cy, "pose": "moneda", "opacidad": 1},
    {"en": fcl + 1.2, "x": cx, "y": cy, "pose": "papel-pico", "alto": 84}, {"en": fcl + 2.1, "x": cx, "y": cy, "pose": "mira-papel"}, {"en": fcl + 3.0, "x": cx, "y": cy, "pose": "papel-frente"}], alto=84, z=40, sale=ento - 0.4)
x0, x1 = EP.x(1839.7), EP.x(1849.2)
S.tomas_extra.append({"en": round(S.F("le prestaba al Estado") + 0.2, 2), "dura": 2.2, "x": round((x0 + x1) / 2), "y": 1560, "escala": round(1880 / (x1 - x0), 3), "peso": "solemne", "ano": 1844,
                      "motivo": "vista del tramo 1840-1848: el contrato de 1840, la barra de Gibbs, que sigue más allá del cuadro, y Clay en 1848"})
S.encima += [Tx("EL QUE VENDE EL GUANO ES EL QUE PRESTA · SIGUE EN EL EP. 4", 960, 955, S.F("le prestaba al Estado") + 1.2, 30, fuente="maquina", w=1500)]
aplica(S)
S.cierra()

# ══════════ s09 · el arreglo de 1849 y el balance ══════════
S = Esc("s09", "el arreglo de 1849 y el balance", 3, "de «cada caso por separado» a «un patrón: la deuda se duplica, los que la arreglan cobran, casi nadie paga; y adentro queda la otra pila»",
        "los sellos se recorren viajando por el riel, en orden de años: 1826, 1831, 1843, 1849, y la cámara vuelve una sola vez, a 1827, por la excepción (La Mar). La coda del gato devuelve la moneda del gancho")
arr, cmi, acu, cje, itr, dob, mit, cas, gib, sol, mur, pre, bon, cta, col, ind, idr, ult, kin, lf, pec, mh, exc, lam, lon, ade, rec_, nad, ley, prx = (
    S.A("Quedaba arreglar la deuda vieja"), S.A("se lo encargó a dos comisionados peruanos"), S.A("El acuerdo se firmó en enero"), S.A("El arreglo fue un canje"), S.A("A los intereses que el Perú no había pagado"),
    S.A("casi el doble de lo prestado"), S.A("la mitad de lo que dejara el guano"), S.A("Los comisionados tenían que elegir"), S.A("Primero fueron a la casa Gibbs"), S.A("solo habría aceptado pagarla"),
    S.A("Terminaron eligiendo a otra casa"), S.A("un premio no revelado para ellos"), S.A("Además recibieron una comisión en bonos nuevos"), S.A("Falta la cuenta que sacó Alfonso Quiroz"),
    S.A("Al final de la colonia"), S.A("En la independencia temprana"), S.A("Pasa de diez porque"), S.A("Queda la última pregunta"), S.A("Contra Kinder"), S.A("A La Fuente lo sacaron de la vicepresidencia"),
    S.A("Peculado es robar"), S.A("llegó a ministro de Hacienda"), S.A("Hubo excepciones, pero pocas"), S.A("José de La Mar devolvió"), S.A("Londres quedó arreglado"), S.A("Pero adentro seguía la otra pila"),
    S.A("en general esa deuda no se había reconocido"), S.A("Eran reclamos que casi no valían nada"), S.A("Castilla firmó una ley"), S.A("Próximo episodio"))
S.h("h-decreto-1842", etiqueta=False)
S.h("h-comisionados-1848")
S.foto("OSMA", "h-comisionados-1848", -150, YA, med("osma"), "OSMA", "investigado", segun="OSMA · COMISIONADO", ancla="dos comisionados peruanos", rot=-1.5)
S.foto("BARREDA", "h-comisionados-1848", 201, YA, med("silueta-barreda"), "BARREDA", "investigado", segun="BARREDA · COMISIONADO", ancla="dos comisionados peruanos", desfase=0.4, rot=1.5, recorte={"cx": 0.5, "cy": 0.5, "ancho": 0.9})
S.p("ENCARGO", "tira", "h-comisionados-1848", -22, YA2 + 20, 300, ancla="Castilla, ya presidente", texto="CASTILLA, PRESIDENTE: ENCARGA EL ARREGLO", sub="1848 · Q, P. 178", tam=26)     # 3.ª pasada: el nombramiento de diciembre de 1848 está en Q, p. 178
S.quita("ENCARGO", cas)               # 4-dic: seguía a la vista unos 50 s, más grande que lo nuevo
S.h("h-arreglo-1849")
S.h("h-canje", etiqueta=False); S.h("h-intereses"); S.h("h-doble", etiqueta=False); S.h("h-mitad-guano", etiqueta=False)
BO = RCE + "bonos/"
vent(S, "V_CANJE", "h-canje", 650, "EL CANJE · LONDRES, 1849", [
    L("v10/casa-bancaria-vacia", w=2040, nivel=0.5),
    Im(BO + "bono-viejo-1822.png", 330, 520, 250, 0, entra="aparece", rot=-5), Im(BO + "bono-viejo-1825.png", 480, 560, 250, 0, entra="aparece", rot=4),
    # densidad (3.ª pasada): fuera «BONOS VIEJOS · IMPAGOS DESDE 1826» (la voz: «los bonos viejos, que ya nadie pagaba»; la flecha va
    # de los bonos viejos al nuevo)
    FL([[660, 520], [860, 520]], S.A("se cambiaron por bonos nuevos")),
    Im(BO + "bono-nuevo-1849.png", 1020, 520, 260, S.A("se cambiaron por bonos nuevos") + 0.3, entra="crece", rot=2),
    # 3.ª pasada: fuera «BONOS NUEVOS · EL PRINCIPAL»: Quiroz no usa «principal» (p. 178: «los viejos bonos de 1822 y 1825 se
    # convirtieron a nuevos bonos»); la flecha y el bono nuevo lo muestran, y la voz lo dice
    Im(BO + "bono-nuevo-1849.png", 1420, 540, 240, itr + 2.4, entra="cae", rot=-3),
    Tx("23 AÑOS DE INTERESES SIN PAGAR: TAMBIÉN SU BONO", 1280, 900, itr + 2.8, 28, fuente="maquina", w=1000, sale=round(mit - 0.2, 2)),     # densidad: deja el cierre a la deuda, el doble y el guano
    Tx("DEUDA RECONOCIDA: ≈ £3 600 000", 960, 150, S.A("la deuda reconocida llegó"), 54, fuente="imprenta", w=1400),
    Tx("CASI EL DOBLE DE LO PRESTADO · V, P. 26", 960, 235, dob, 30, fuente="maquina", w=1000, color="rojo", enfasis="EL DOBLE"),
    Tx("SE PAGA CON LA MITAD DEL GUANO VENDIDO EN GRAN BRETAÑA", 960, 1000, mit, 32, fuente="maquina", w=1500),
], "El arreglo fue un canje", cas - 0.3, y=YA2 + 80, rot="1849", empuje=(960, 540, 1.02))     # 4-dic: en la fila de abajo, para que las flechas a Murrieta no pasen detrás
abajo_v(S, "V_CANJE", 1849, "ENERO · EL CANJE", ())   # A6 (NIVEL_EP1): el cursor lleva solo el año
S.p("GIBBS49", "ficha", "h-gibbs-medio", -700, YA + 35, 360, ancla="Primero fueron a la casa Gibbs", titulo="CASA GIBBS · LONDRES", texto="LE PIDEN 0,5 % PARA ELLOS", tam=26, rot=-1)
S.h("h-gibbs-medio", etiqueta=False)
S.fl("OSMA", "GIBBS49", "dinero", "",      # 4-dic: la cifra va a la ficha (el rótulo quedaba cortado bajo el riel)
      "una comisión de medio por ciento", foco=10, estado="no_paso", curva=0.2)
# 3.ª pasada: la cautela del autor, dentro de la frase y sin comillas (Q, p. 178: «Gibbs solo habría aceptado pagar si esta comisión
# estaba claramente justificada y sustentada ante el gobierno peruano»)
S.p("SOLOSI", "tira", "h-gibbs-medio", -700, YA2 + 20, 300, ancla="solo habría aceptado pagarla", texto=["GIBBS SOLO HABRÍA PAGADO", "SI SE JUSTIFICABA ANTE EL GOBIERNO"], sub="SEGÚN QUIROZ, P. 178", tam=26)
S.h("h-murrieta-1849")
S.p("MURRIETA", "ficha", "h-murrieta-1849", 1340, YA + 35, 380, ancla="Terminaron eligiendo a otra casa", titulo="CASA MURRIETA", texto="DE DUDOSO PRESTIGIO, SEGÚN QUIROZ", sub="HACE EL CANJE · Q, P. 178", tam=27, rot=1)     # 3.ª pasada: «de dudoso prestigio», Q, p. 178
S.fl("OSMA", "MURRIETA", "contrato", "", "Terminaron eligiendo a otra casa", desfase=0.5, foco=5, curva=-0.25, lado=-1)
S.h("h-premio", etiqueta=False)
S.fl("MURRIETA", "BARREDA", "dinero", "«PREMIO» NO REVELADO", "un premio no revelado para ellos", foco=12, curva=-0.2, lado=1)
S.mod("OSMA", "un premio no revelado para ellos", desfase=0.5, utileria={"en": None, "piezas": [{"cual": "puro", "x": 0.14, "y": 0.86, "ancho": 0.2, "rot": -20}]})
S.h("h-comision-bonos", etiqueta=False)
S.mod("OSMA", "más que duplicaron ese beneficio", desfase=0.2, exagera={"en": None, "nivel": 1, "lentes": 1})
S.mod("BARREDA", "más que duplicaron ese beneficio", desfase=0.5, exagera={"en": None, "nivel": 1, "lentes": 1})
S.quita_flecha("«PREMIO» NO REVELADO", S.A("Además recibieron una comisión en bonos nuevos") - 0.3)   # composición 5-dic (#4): la tira tapaba la etiqueta y se cruzaba con la flecha
# composición 5-dic (esquema A bajo los dos comisionados): la comisión es de los dos, así que va centrada bajo Osma y Barreda, con los bordes del par (OSMA y BARREDA a 586 px de ancho);
# antes estaba sobre la ventana del canje y la cortaban el borde y esa ventana. Ocupa el lugar de ENCARGO, que sale a los 38 s (`libre`)
S.p("DUPLICAN", "tira", "h-comisionados-1848", 32, YA2 + 20, 300, libre=True, ancla="Además recibieron una comisión en bonos nuevos", texto=["COMISIÓN EN BONOS NUEVOS:", "LA MÁS QUE DUPLICAN EN POCO TIEMPO"], sub="SEGÚN QUIROZ · P. 179", tam=28, filete="#b3261e")
# composición 5-dic (rutina §6, esquema C): cámaras a mano en la fila de 1849 para que ninguna pieza quede cortada por el borde y lo vecino (Barreda, la ventana del
# canje, Clay) no asome; los números salen de probar posiciones contra la rejilla
toma(S, cmi - 0.45, ["OSMA", "BARREDA", "ENCARGO"], 26578, 870, 1.3, "composición: los dos comisionados y el encargo de Castilla, centrados")
toma(S, S.A("Primero fueron a la casa Gibbs") - 0.45, ["GIBBS49", "OSMA"], 26127, 770, 1.1, "composición: Osma a la derecha y la casa Gibbs a la izquierda")
toma(S, S.A("solo habría aceptado pagarla") - 0.45, ["SOLOSI", "GIBBS49", "OSMA"], 26194, 870, 1.2, "composición: la cautela de Gibbs bajo su ficha; Osma a la derecha, sin tocar el borde")
toma(S, S.A("Terminaron eligiendo a otra casa") - 0.45, ["MURRIETA", "BARREDA", "V_CANJE"], 27444, 910, 1.15, "composición: la casa elegida a la derecha, Barreda y el canje a la izquierda")
toma(S, S.A("Además recibieron una comisión en bonos nuevos") - 0.45, ["DUPLICAN", "OSMA", "BARREDA"], 26946, 890, 1.3, "composición: la comisión centrada bajo los dos comisionados (esquema A)")
fd = S.F("en poco tiempo")
hx, hy = hueco("BARREDA", 480, 270)
toma(S, fd + 0.2, ["OSMA", "BARREDA", "DUPLICAN"], 27286, 705, 0.9, "composición: respiro con los comisionados y su comisión bajo ellos (esquema A); arriba, lugar para la mascota 9", dura=1.0)
# M9 (escalón 3): el gato se frota los ojos, se saca la chistera y la pisa; el cuervo se tapa la cara con un ala
gx, gy = hx - 90, hy + 125
S.mascota(9, 3, "el gato se frota los ojos, se saca la chistera y la pisa; el cuervo se tapa la cara con un ala", "gato", [
    {"en": fd + 0.5, "x": gx, "y": gy, "pose": "frota-ojos", "alto": 200, "opacidad": 0}, {"en": fd + 0.55, "dura": 0.25, "x": gx, "y": gy, "pose": "frota-ojos", "opacidad": 1},
    {"en": fd + 1.7, "x": gx, "y": gy, "pose": "saca-chistera", "alto": 250}, {"en": fd + 2.8, "x": gx, "y": gy, "pose": "pisa-chistera", "alto": 205}], alto=200, z=40, sale=cta - 0.2)
S.mascota(9, 3, "(el cuervo se tapa la cara con un ala)", "cuervo", [{"en": fd + 1.2, "x": gx + 200, "y": gy, "pose": "perfil", "alto": 120, "voltea": True, "opacidad": 0}, {"en": fd + 1.25, "dura": 0.25, "x": gx + 200, "y": gy, "pose": "perfil", "voltea": True, "opacidad": 1},
                                                                         {"en": fd + 2.9, "x": gx + 200, "y": gy, "pose": "ala-cara", "alto": 120}], alto=120, z=40, sale=cta - 0.2)
MASCOTAS.pop()
# la cuenta de Quiroz
quiroz(S, cta, idr - 0.2, "LA CUENTA DE ALFONSO W. QUIROZ")      # 4-dic: sale antes de «PASA DE 10…», que tapaba
S.h("h-cuenta-colonia"); S.h("h-cuenta-independencia"); S.h("h-indirectos", etiqueta=False)
vent(S, "V_CUENTA", "h-cuenta-independencia", 2300, "LA CUENTA · CUÁNTO COSTÓ LA CORRUPCIÓN", [
    dict(fondo_img(G3 + "fondo-mesa-historiador.png", w=2040, z=-0.25, nivel=0.45)),
    # densidad (3.ª pasada): fuera el título de la cuenta (lo dice la voz y la primera barra, «EL GASTO DEL ESTADO = 10», fija la base)
    rect(960, 330, 1000, 70, "#4a4034", col - 0.5, hijos=[Tx("EL GASTO DEL ESTADO = 10", 500, 35, col - 0.3, 28, fuente="maquina", w=900, respaldo=False)]),
    # densidad (3.ª pasada): las barras sin «≈ 4 DE CADA 10» ni «CASI 14 POR CADA 10»: su largo contra la barra de 10 lo muestra, la voz
    # lo dice y el rótulo de al lado da el periodo y la cifra exacta
    rect(665, 470, 410, 90, "#7B2D18", col + 1.8),
    Tx("FINAL DE LA COLONIA · 1810-1820 · 41 %", 960, 540, col + 2.4, 28, fuente="mono", w=900),
    rect(1155, 650, 1390, 90, "#b3261e", ind + 2.6),
    Tx("INDEPENDENCIA TEMPRANA · 1821-1829 · 139 %", 960, 720, ind + 3.2, 28, fuente="mono", w=1100),
    Tx("PASA DE 10: COSTOS INDIRECTOS (CONTRABANDO, INVERSIÓN QUE NO LLEGÓ)", 960, 900, idr, 30, fuente="maquina", w=1700,
       ref="Q, CUADROS DE COSTOS; ESTIMADOS DEL AUTOR"),     # densidad: la fuente, chica en la esquina
], "lo que costó la corrupción", ult - 0.4, y=YM + 60, rot="1821",
     empuje=(960, 540, 1.02), tarde=0.4)    # 4-dic: su hueco de 1821 lo ocupa ahora LF_ACUSA; va en la franja de mar, libre en esos años
abajo_v(S, "V_CUENTA", 1821, "LA CUENTA DE QUIROZ", (rec(QUIROZ),))   # A6 (NIVEL_EP1): el cursor lleva solo el año
# ¿alguien pagó? Los sellos, viajando por el riel en orden de años
S.encima += [Tx("¿ALGUIEN PAGÓ POR TODO LO ANTERIOR?", 960, 940, S.A("¿alguien pagó por todo lo anterior?"), 46, fuente="imprenta", w=1500, sale=round(kin + 2.5, 2))]
S.h("h-kinder-sello")
S.pz("ACTA_KINDER", "ficha", 1826.37, 380, YA + 300, 420, "Contra Kinder", titulo="ACTA · THOMAS KINDER", texto=["SEGÚN LOS DIPLOMÁTICOS: TRANSACCIONES ESPECULATIVAS", "REMEDIO: UN JUICIO, «UN MAL MAYOR»"], sub="BANQUERO · LONDRES, 1822-1826 · Q, P. 140", bando="investigado", tam=27, rot=-1,
     sello={"texto": "SIN PENA REGISTRADA", "en": round(S.F("un juicio en Inglaterra") + 0.5, 2)})
S.sfx.append({"en": round(S.F("un juicio en Inglaterra") + 0.5, 2), "nombre": "sello", "volumen": 0.45})
S.fl("OLMEDO", "ACTA_KINDER", "denuncia", "", "los diplomáticos peruanos vieron", foco=7, curva=0.15)
S.h("h-la-fuente-1831")
S.foto("LAFUENTE31", "h-la-fuente-1831", 620, YB + 320, med("la-fuente"), "LA FUENTE", "doble", segun="LA FUENTE · VICEPRESIDENTE", ancla="A La Fuente lo sacaron de la vicepresidencia", rot=-1.5,
       sello={"texto": "DESTITUIDO · 1831", "en": round(S.A("acusado de conspiración") + 0.2, 2)})
S.sfx.append({"en": round(S.A("acusado de conspiración") + 0.2, 2), "nombre": "sello", "volumen": 0.45})
S.h("h-peculado", etiqueta=False)
S.p("PECULADO", "tira", "h-la-fuente-1831", 1080, YB + 300, 300, ancla="Peculado es robar", texto=["PECULADO = ROBAR LOS FONDOS PÚBLICOS", "QUE UNO TIENE A SU CARGO"], sub="DLE", tam=27, filete="#b3261e")      # 4-dic: el sub copiaba la voz
cerca(S, pec + 0.3, ["LAFUENTE31", "PECULADO"], emax=1.0, dura=3.0, motivo="auditoría 4-dic: el concepto nuevo, de cerca y quieto antes de seguir a 1843")
S.h("h-la-fuente-1843")
fmh = S.F("llegó a ministro de Hacienda")
S.foto("LAFUENTE43", "h-la-fuente-1843", 0, YB + 20, med("la-fuente"), "LA FUENTE", "doble", segun="LA FUENTE · 1843", ancla="Años después volvió al gobierno", rot=1.5,
       sello={"texto": "MINISTRO DE HACIENDA", "clase": "sigue", "en": round(fmh + 0.1, 2)})
S.sfx.append({"en": round(fmh + 0.1, 2), "nombre": "sello", "volumen": 0.45})
# 4-dic: pegada bajo la foto de La Fuente de 1843 (el acomodo la dejaba lejos, entre tiras de Gibbs); su lugar viejo queda reservado
OCUP.append(("SOSPECHA~", 24400, 2140, 757, 89))
S.p("SOSPECHA", "tira", "h-la-fuente-1843", 2552, YB + 465, 300, libre=True, ancla="llegó a ministro de Hacienda", texto=["1843 · GOBIERNO DE VIDAL", "SOSPECHA: HUYÓ CON 23 000 DÓLARES"], sub="Q, P. 158", tam=25)
OCUP.append(("SOSPECHA", *caja(EP.piezas["SOSPECHA"][1])))
# M10 (escalón 3): el gato cae tieso hacia atrás, con la mandíbula por el suelo; el cuervo se la sube con el pico
hx, hy = hueco("LAFUENTE43", 560, 240)
gx, gy = hx + 60, hy + 110
cerca(S, fmh + 0.2, ["LAFUENTE43", "SOSPECHA"], dura=0.8, mas=[(hx, hy, 560, 240)], motivo="respiro: el segundo sello de La Fuente; lugar para la mascota 10")
S.mascota(10, 3, "el gato cae tieso hacia atrás, con la mandíbula por el suelo; el cuervo se la sube con el pico y los dos miran el sello", "gato", [
    {"en": fmh + 0.6, "x": gx, "y": gy, "pose": "sorprendido", "alto": 200, "opacidad": 0}, {"en": fmh + 0.65, "dura": 0.2, "x": gx, "y": gy, "pose": "sorprendido", "opacidad": 1},
    {"en": fmh + 1.3, "x": gx + 40, "y": gy, "pose": "tieso-mandibula", "alto": 100}], alto=200, z=40, sale=fmh + 4.3)
# A4: el cuervo llega antes y se queda hasta que la cámara sigue a 1849 (en el A3 duraba 1,7 s: §20.4 pide que persista)
S.mascota(10, 3, "(el cuervo le sube la mandíbula con el pico)", "cuervo", [{"en": fmh + 1.2, "x": gx - 330, "y": gy - 200, "pose": "vuela", "alto": 110}, {"en": fmh + 1.25, "dura": 0.5, "x": gx - 150, "y": gy, "pose": "vuela"},
                                                                              {"en": fmh + 1.8, "x": gx - 150, "y": gy, "pose": "empuja-pico", "alto": 100}], alto=110, z=41, sale=fmh + 4.3)
MASCOTAS.pop()
# sin voz: la cámara sigue por el riel hasta 1849 y cae el sello de los comisionados (orden de años)
S.h("h-comisionados-sello", en=round(fmh + 5.0, 2), motivo="sin voz propia (la frase de la sospecha se recortó): cae al llegar la cámara a 1849, después de los dos sellos de La Fuente")
toma(S, fmh + 4.6, ["OSMA", "BARREDA", "DUPLICAN"], 26946, 890, 1.3, "sigue por el riel de 1843 a 1849: el sello de los comisionados, el último en orden de años (composición: los dos y su comisión, alineados)", dura=1.0)
S.mod("OSMA", "llegó a ministro de Hacienda", en=round(fmh + 5.1, 2), motivo="sin voz propia: cae al llegar la cámara a 1849 (orden de años: 1826, 1831, 1843, 1849)", sello={"texto": "SIN PENA REGISTRADA", "en": None})
S.sfx.append({"en": round(fmh + 5.1, 2), "nombre": "sello", "volumen": 0.45})
# la excepción: La Mar, 1827 (la cámara vuelve una sola vez)
S.h("h-la-mar-1827")
for _q in ("LF_MANOSO", "PREFECTO", "FORTUNA", "LEY_ADUANA", "BARRERE", "DEUDA18"):   # + Barrère y la deuda de 1818 (A13, 5-dic)
    S.quita(_q, exc)                   # 4-dic: las piezas del contrabando (s06) dejan sola la excepción de La Mar
S.quita_flecha("INFORME DE 1831", exc)
S.foto("LAMAR", "h-la-mar-1827", 180, YB + 20, med("la-mar"), "LA MAR", "denuncio", segun="JOSÉ DE LA MAR", ancla="José de La Mar devolvió", rot=-1.5, palabra="CUIDÓ", cam=False,
       sello={"texto": "DEVOLVIÓ LA HACIENDA", "clase": "estado", "en": round(S.F("otros líderes ignoraron") + 0.3, 2)})
S.sfx.append({"en": round(S.F("otros líderes ignoraron") + 0.3, 2), "nombre": "sello", "volumen": 0.4})
S.p("HAC_LAMAR", "imagen", "h-la-mar-1827", 640, YB + 54, 420, ancla="la hacienda con que lo premiaron", src=RCE + "haciendas/hacienda-vina-lagar.png", aspecto=1.47, pie="DEVUELTA A SU DUEÑO", rot=1.5, cam=False)
S.plano(exc + 3.3, ["LAMAR", "HAC_LAMAR"], emax=1.0, dura=1.0, motivo="la cámara vuelve una sola vez: de 1849 a 1827, por la excepción", ano=1827)
S.p("CORRECTA", "tira", "h-la-mar-1827", 420, YB + 330, 300, ancla="una acción correcta que otros líderes ignoraron", texto="UNA ACCIÓN CORRECTA QUE OTROS LÍDERES IGNORARON", sub="SEGÚN QUIROZ · P. 146, N. 48", tam=26, filete="#3E5C9E", cam=False)
# coda (decide Gerson, D5): el gato saca la moneda del gancho de debajo de la chistera y la deja junto a la hacienda devuelta
fl_ = S.F("otros líderes ignoraron")
hx, hy = hueco("HAC_LAMAR", 330, 250, pref=("der", "abajo", "izq"))
gx, gy = hx + 60, hy + 115
cerca(S, fl_ + 0.2, ["LAMAR", "HAC_LAMAR", "CORRECTA"], dura=0.9, mas=[(hx, hy, 330, 250)], motivo="respiro: La Mar, la hacienda devuelta y, al lado, la coda del gato")
S.mascota(11, 3, "coda: el gato saca la moneda del gancho de debajo de la chistera y la deja junto a la hacienda devuelta", "gato", [
    {"en": fl_ + 2.35, "x": gx, "y": gy, "pose": "chistera-moneda", "alto": 210, "opacidad": 0}, {"en": fl_ + 2.4, "dura": 0.3, "x": gx, "y": gy, "pose": "chistera-moneda", "opacidad": 1},
    {"en": fl_ + 3.0, "x": gx, "y": gy, "pose": "patas-vacias", "alto": 200}], alto=210, z=40, sale=S.A("Entonces, ¿cuán endeudado") - 0.5)
S.encima.append(camina(S, "gato-cuatro-patas-der", gx - 380, gx, gy, 150, fl_ + 1.15, 1.3, fl_ + 2.35, cps=14))     # Gerson, 5-dic: llega en cuatro patas
S.pz("MONEDA_CODA", "recorte", 1827, 0, 0, 70, "una acción correcta que otros líderes ignoraron", en=round(fl_ + 3.0, 2), motivo="coda del gato: la moneda del gancho vuelve, en el respiro", libre=True, cam=False, src=RC + "moneda-plata.png", desde=[60, -80], z=44)
EP.piezas["MONEDA_CODA"][1].update({"x": round(gx - 150), "y": round(gy - 40)})
# Nivel Ep. 1 (A1, A7; 5-dic): el eco exacto de la pregunta central, en negro; la respuesta de afuera la da la voz
eco = S.A("Entonces, ¿cuán endeudado")
_eco_b = round(max(S.F("acaba de independizarse?") + 0.6, eco + 3.0), 2)
S.encima += [{"tipo": "velo", "color": "#0b0a09", "x": 960, "y": 540, "en": round(eco - 0.45, 2), "sale": _eco_b, "entra": "aparece", "dura": 0.4, "fija": True, "opacidad": 1},
             {"tipo": "texto", "texto": "¿CUÁN ENDEUDADO NACE UN PAÍS QUE ACABA DE INDEPENDIZARSE?", "x": 960, "y": 540, "w": 1500, "size": 96, "color": "papel", "fuente": "titulo", "fija": True,
              "en": round(eco + 0.3, 2), "sale": _eco_b, "entra": "crece", "dura": 0.5, "peso": "solemne"}]
# Londres quedó arreglado; adentro, la otra pila
S.h("h-arreglado", etiqueta=False)
S.p("ARREGLADO", "ficha", "h-arreglado", 620, YA2 + 51, 380, ancla="Londres quedó arreglado", en=round(lon + 3.3, 2), motivo="la coda del gato ocupa el respiro; la ficha se clava cuando la cámara llega a 1849", cam=False,
    titulo="LONDRES", texto="LA BOLSA VUELVE A ABRIRSE PARA EL PERÚ", tam=28, rot=-1, sello={"texto": "ARREGLADO · 1849", "en": round(lon + 4.3, 2)})
S.plano(lon + 2.6, ["ARREGLADO"], emax=1.0, dura=1.0, motivo="de 1827 a 1849 por el riel: Londres quedó arreglado")
S.h("h-reclamos-grises", barra=2.6)
S.p("OTRAPILA", "recorte", "h-arreglado", 150, YB + 0, 220, ancla="Pero adentro seguía la otra pila", en=round(lon + 4.8, 2), motivo="espera a que la cámara llegue a 1849", cam=False, src=RC + "papeles-deuda.png", desde=[0, -200])
S.p("NORECON", "ficha", "h-arreglado", 600, YB - 11, 420, ancla="en general esa deuda no se había reconocido", titulo="LA DEUDA DE ADENTRO", texto="NO RECONOCIDA, O GARANTIZADA CON BILLETES MUY DEPRECIADOS", sub="SEGÚN QUIROZ", tam=26, rot=1)
for i, (dx, dy, r) in enumerate([(180, 260, -5), (360, 300, 4), (540, 250, -2)]):
    S.p(f"RECL{i}", "recorte", "h-arreglado", dx, YB + dy, 170, ancla="Eran reclamos que casi no valían nada", desfase=0.1 + i * 0.2, src=RC + "billete-gobierno.png", desde=[0, -180], rot=r, cam=(i == 0), libre=(i > 0))
OCUP.append(("CASINADA~", 27080, 1960, 554, 48))     # 4-dic: CASINADA sobra (los billetes y la ficha ya lo dicen); su lugar queda reservado
# Gerson, 5-dic: el riel cierra en 1849; la ficha de la ley no cuelga de 1850 (h-ley-1850 es «fuera»)
S.pz("LEY50", "ficha", 1849.3, 300, YB + 20, 400, ancla="Castilla firmó una ley", titulo="LEY DEL 16 DE MARZO DE 1850", texto="ABRE EL CAMINO PARA PAGAR LA DEUDA DE ADENTRO", sub="CONTINÚA EN EL EP. 3", tam=27, filete="#b3261e", rot=-1)
fley = S.F("para pagarlos")
S.tomas_extra.append({"en": round(fley + 0.7, 2), "dura": 1.0, "x": EP.x(1849.4), "y": 1500, "escala": 0.32, "peso": "solemne", "ano": 1849.4, "abre": True, "motivo": "se abre: el final del camino, 1849"})
S.tomas_extra.append({"en": round(fley + 1.8, 2), "dura": 3.4, "x": EP.x(1823.2), "y": 1500, "escala": 0.3, "peso": "solemne", "ano": 1823.2,
                      "motivo": "el camino recorrido, de vuelta: de 1849 a 1820 por el riel, con todo lo clavado; queda como mapa"})
# ── cierre en negro con la ley de 1850 y las mascotas que se llevan el dinero (recursos_v9.md) ──
LEY = P2 + "v10/ley-1850-documento.png"         # 1340 × 2026; RECREACIÓN sin texto inventado (8-dic): lo que se lee lo escribe Remotion
LX, LY, LW = 1520, 470, 360                      # centro y ancho de la ley en pantalla (fija)
LH = LW * 2026 / 1340                            # ≈ 544 px de alto
ley_xy = lambda fx, fy: (round(LX - LW / 2 + fx * LW), round(LY - LH / 2 + fy * LH))   # fracción del documento → pantalla
t_ley = prx + 0.2

def pisa(accion, x, y_pies, w, en, **kw):
    """Un ciclo v7 que pisa en y_pies (ciclo() pide el centro del lienzo)."""
    _, (W_, H_), pie = PZ.cuadros_figura(accion)
    return ciclo(accion, x, round(y_pies - (pie - 0.5) * w * H_ / W_), w, en, **kw)

LEY_CAPAS = [
    Im(LEY, LX, LY, LW, t_ley, entra="cae", z=0.3, sombra=True, fija=True),
    Tx(["LEY DEL", "16 DE MARZO DE 1850"], *ley_xy(0.5, 0.30), t_ley + 0.5, 26, fuente="maquina", w=330, respaldo=False, color="#2b2118", fija=True),   # Q, p. 170 y n. 111
    # Tx("EL PRESIDENTE DE LA REPÚBLICA", *ley_xy(0.5, 0.232), t_ley + 0.5, 15, fuente="imprenta", w=320, color="#2b2118", fija=True),  # [VERIFICAR] la fórmula contra El Peruano, 16-III-1850
    Tx("RAMÓN CASTILLA", *ley_xy(0.66, 0.935), t_ley + 1.1, 26, fuente="imprenta", w=240, respaldo=False, color="#2b2118", fija=True),   # la rúbrica es ilegible; el nombre, Q, p. 161
    Tx("RECREACIÓN", LX, round(LY + LH / 2 + 24), t_ley + 0.5, 26, fuente="mono", w=300, respaldo=False, color="ocre", fija=True),
    # Gerson (4-dic) pidió «la firma del personaje que nos robará»: la ley la firmó Castilla (Q, p. 161); el corrector marca quién la cobró (Q, p. 176, n. 126)
    Tx("ECHENIQUE RECIBIÓ 13 800 PESOS EN VALES · Q, P. 176, N. 126", LX - 60, round(LY + LH / 2 + 84), t_ley + 2.0, 26, fuente="maquina", w=720, color="#ff6a5c", fija=True),
]

# las mascotas cruzan por abajo, de izquierda a derecha, arrastrando el dinero (pies en y = 1010), y salen del cuadro
t_g, t_c = prx - 0.2, prx + 0.9                   # el gato entra con el negro; el cuervo, un poco después
d_g, d_c = (S.fin - t_g) - 0.2, (S.fin - t_c) - 0.2
# el paso no patina si el ciclo va al ritmo del viaje: ≈ 25 px por cuadro el gato (290 px de ancho), ≈ 18 el cuervo (210 px)
cps_g = min(18, max(10, round((2250 + 330) / d_g / 25)))
cps_c = min(18, max(10, round((2150 + 280) / d_c / 18)))
MASC_CAPAS = [
    dict(pisa("gato-arrastra-bolsa-der", -330, 990, 290, t_g, cps=cps_g, semilla=1, z=0.4, fija=True),
         mueve=[{"en": round(t_g, 2), "dura": round(d_g, 2), "x": 2250, "y": round(1010 - (0.9829 - 0.5) * 290 * 586 / 938), "peso": "natural"}]),
    dict(pisa("cuervo-arrastra-bolsa-der", -280, 1010, 210, t_c, cps=cps_c, semilla=2, z=0.42, fija=True),
         mueve=[{"en": round(t_c, 2), "dura": round(d_c, 2), "x": 2150, "y": round(1010 - (0.9735 - 0.5) * 210 * 378 / 523), "peso": "natural"}]),
]

S.encima += [{"tipo": "velo", "color": "#16120e", "opacidad": 0.9, "en": round(prx - 0.4, 2), "fija": True, "x": 960, "y": 540},
             Tx("PRÓXIMO · 1850", 700, 380, prx, 40, fuente="maquina", w=1100, respaldo=False, color="ocre", fija=True),
             Tx("LA DEUDA DEFRAUDADA", 700, 500, prx + 0.9, 104, fuente="imprenta", w=1200, respaldo=False, color="papel", fija=True),
             Tx("¿QUIÉN TENÍA ESOS PAPELES EL DÍA QUE EMPEZARON A VALER?", 700, 680, S.F("La deuda defraudada") + 0.8, 34, fuente="maquina", w=1150, respaldo=False, color="papel", fija=True)]
S.encima += LEY_CAPAS + MASC_CAPAS
MASCOTAS.append((12, "s09", 3, "en el negro del cierre, el gato en cuatro patas jala con los dientes una bolsa de monedas y el cuervo, de espaldas, jala la suya con el pico; cruzan y se van hacia el Ep. 3"))
S.oculto.append([round(prx - 0.4, 2), S.fin])
aplica(S)
S.cierra()
