"""Arma escenas.json del Ep. 1, La plata y el mercurio: **animatic A3** (1 de diciembre de 2026), «se abre el expediente».

    python3 historia/videos/005-la-plata-y-el-mercurio/animatic_construir.py
    python3 historia/videos/005-la-plata-y-el-mercurio/musica_construir.py

Sigue el guion vigente, `guion-v3.md` (con su pasada de fe y las decisiones cerradas de `../DIRECCION_EXPEDIENTE.md` §15), y la
dirección del expediente completa (§1 corcho con salidas y vueltas, §2 flechas, §3 actas, §11 recortes, §12 tiempo, §13–§16).
El A2 (la Mesa sola) queda en git: `git show HEAD~:historia/videos/005-la-plata-y-el-mercurio/animatic_construir.py` del commit
del A2. Lo de afuera de cada escena (los lugares de la Mesa) es el del A2, con los tiempos de la voz nueva donde se regrabó
(s00, s05 y s08); lo nuevo es el corcho:

- El corcho es una celda más de la Mesa (`expediente_lib.Expediente`, capas de `src/escenas/Mesa/expediente.tsx`). Cada escena
  trae el corcho como lo dejó la anterior y lo sigue llenando; nada se despega.
- Salida: la cámara entra `pesado` en una pieza clavada hasta llenar el cuadro y corta al lugar de afuera. Vuelta: corta a la
  misma pieza llenando el cuadro y se abre `solemne` a la zona del tablero donde se clava lo nuevo.
- Las actas se clavan chicas en el corcho; para leerlas la cámara entra en la carpeta y corta a la misma acta a cuadro completo,
  en su celda (las dos muestran el mismo estado). Los campos se escriben con la palabra de la voz o en un respiro.
- Los respiros de montaje sin voz (§12) se intercalan en las pausas de las tomas ya grabadas (`voz_respiros`, RESP abajo): el
  motor parte la toma y la imagen sigue sola. No se regraba nada por eso.
- Mascotas por la regla de §16: el cuervo posado en cada vuelta al corcho, 4 reacciones, 1 respiro con acción (s05) y 1 sorpresa
  del gato sobre ocre (s00). Cada aparición declara su función de tono en MASCOTAS.
"""
import json
import sys
from pathlib import Path

AQUI = Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI.parent.parent / "scripts"))
from mesa_lib import (Voz, a_carriles, ajustar_fuentes, cam, celdas, eti, fondo, img, libro as _libro,  # noqa: E402
                      medallon, rot, txt, vivo)
from expediente_lib import CELDA, Expediente, cam_corcho, corte, entrar, volver  # noqa: E402

# ───────── respiros de montaje (DIRECCION_EXPEDIENTE §12): (frase después de la cual va, segundos) ─────────
# Se cortan en pausas que la toma ya tiene. Los del final de la escena van en la cola (COLA). Las cifras salen del bloque
# «Expediente» de cada escena del guion v3; donde una vuelta no alcanzaba para entrar al acta y volver, se alargó (§12: el
# video puede crecer). Total medido en revision_A3_2026-12-01.md.
RESP = {
    "s00": [(9, 1.5)],                       # la sorpresa del gato (1,4 s) en la pausa después de «unos doscientos»
    "s03": [(9, 12.5)],                      # vuelta: Castelldosrius, sus flechas, la exageración y su acta
    "s04": [(3, 3.0), (5, 2.5), (9, 4.0)],   # vueltas 1 a 3 (la 4 va en la cola)
    "s05": [(7, 6.0)],                       # vuelta 1 con el cuervo (respiro con acción)
    "s06": [(4, 7.0), (9, 8.5)],             # vueltas 1 y 2, con el acta de Ulloa (la 3 va en la cola)
    "s08": [(5, 1.5), (8, 3.0), (11, 10.5), (12, 1.5)],  # «cuánto» de Amat; vuelta del sello; acta de Vega; el polvo del derrumbe
    "s10": [(9, 4.5)],                       # vuelta final: Pezuela, el pagaré, el libro y CONTINÚA
}
COLA = {"s00": 5.1, "s01": 11.6, "s02": 7.6, "s03": 1.6, "s04": 5.6, "s05": 5.6, "s06": 10.6, "s07": 10.6, "s08": 7.6, "s09": 5.6, "s10": 12.0}

V = Voz(AQUI, RESP)
W, FIN = V.W, V.FIN
H = "imagenes/higgsfield/"
H1 = "videos/001-el-hombre/imagenes/higgsfield/"
H3 = "videos/003-la-deuda-defraudada/imagenes/higgsfield/"
G3 = "videos/003-la-deuda-defraudada/imagenes/chatgpt/"
RT = "videos/003-la-deuda-defraudada/imagenes/retratos/"
P5 = "videos/005-la-plata-y-el-mercurio/imagenes/higgsfield/"
RC = "compartido/imagenes/expediente/recortes/"
ULLOA = H1 + "medallon-silueta-marino.png"
QUIROZ = H1 + "medallon-quiroz-b.png"  # redibujo del Prólogo (fuentes.md de 001, «Medallón de Quiroz»)
REY, VIRREY, JUEZ, CACIQUE = H + "medallon-silueta-rey.png", H + "medallon-silueta-virrey.png", H + "medallon-silueta-juez.png", H + "medallon-silueta-cacique.png"
CORAL, AMARILLO = "#f3a08c", "#f3d58a"  # sobre la mesa: el rojo daba 1,8:1 (LECCIONES, 13)


def libro(cual, x, y, w, en, titulo, pie=None, **kw):
    src, cx, cy = {"manuscrito": (H + "libro-manuscrito.png", 0.5, 0.27), "londres": (H + "libro-londres-1826.png", 0.5, 0.31),
                   "historia": (H1 + "libros/libro-historia-corrupcion.png", 0.5, 0.25)}[cual]
    return _libro(src, cx, cy, x, y, w, en, titulo, pie, **kw)


def mesa(nivel=0.55):
    return fondo(G3 + "fondo-mesa-expediente.png", apaga=[{"en": 0, "nivel": nivel, "dura": 0.01}])


def velo(en, sale=None, opacidad=0.85):
    v = {"tipo": "velo", "color": "#0e0c0a", "w": 2400, "en": en, "dura": 0.6, "opacidad": opacidad, "fija": True}
    if sale is not None:
        v["sale"] = sale
    return v


def grande(texto, en, sale=None, size=60, y=540, pie=None):
    """Una frase a pantalla completa sobre el velo (la pregunta, la cita que responde, la palabra del episodio)."""
    out = [velo(en - 0.3, sale), txt(texto, 960, y, 1500, en, size, "papel", "libro", fija=True, peso="solemne", dura=0.8, **({"sale": sale} if sale else {}))]
    if pie:
        out.append(txt(pie, 960, y + size * (len(texto) if isinstance(texto, list) else 1) * 0.7 + 40, 900, en + 0.6, 22, "ocre", "mono", fija=True, **({"sale": sale} if sale else {})))
    return out


def monedas_fila(y, en, n=10, rojas=(), x0=330, paso=140, cuando_rojas=None):
    out = []
    for k in range(n):
        x = x0 + k * paso
        c = img(G3 + "obj-12-monedas.png", x, y, 130, en + 0.06 * k, entra="cae", dura=0.35, piso=True)
        if cuando_rojas is not None:
            c["apaga"] = [{"en": cuando_rojas, "nivel": 1 if k in rojas else 0.4, "dura": 0.6}]
        out.append(c)
        if k in rojas and cuando_rojas is not None:
            out.append({"tipo": "caja", "x": x, "y": y + 95, "w": 110, "h": 8, "color": AMARILLO, "en": cuando_rojas + 0.08 * k, "entra": "izq", "dura": 0.3})
    return out


def quiroz_carril(en, sale):
    """Quiroz con su cara (§14), en el carril de abajo a la izquierda, fuera del corcho: el medallón sobre su ficha."""
    return {"tipo": "imagen", "src": QUIROZ, "x": 190, "y": 852, "w": 170, "en": en, "entra": "crece", "peso": "ligero", "dura": 0.45, "fija": True, "sale": sale}


# ───────── el expediente (un solo tablero para todo el episodio) ─────────
ex = Expediente()
ex.ruta = lambda r: P5 + r[len(H):] if r.startswith(H) else r
FOTO = {"origen": 2048, "recorte": {"cx": 0.5, "cy": 0.42, "ancho": 0.5}}
ENC = {"encabezado": "ACTA DEL EXPEDIENTE", "sub": "EP. 1 · LA PLATA Y EL MERCURIO"}


def foto_acta(src, origen=2048):
    return {"src": src, "origen": [origen, origen], "recorte": {"cx": 0.5, "cy": 0.42, "ancho": 0.5}, "ancho": 300, "estilo": "clip"}


def campo(etiqueta, valor="", en=0.0, nota=None):
    c = {"etiqueta": etiqueta, "valor": valor, "en": en}
    if nota:
        c["nota"] = nota
    return c


CUERVO_ALTO = 120
MASCOTAS = []   # (escena, qué hace, función de tono, segundos que agrega)


def vuelo(t0, t1, cada=0.13):
    """Poses de vuelo alternadas cada 4 cuadros (recursos_A3.md: «alternar cada 3–4 cuadros»), sin chinche debajo."""
    out, t, i = [], t0, 0
    while t < t1:
        out.append((t, "vuela-arriba" if i % 2 == 0 else "vuela-abajo", {"enChinche": False}))
        t, i = round(t + cada, 2), i + 1
    return out


def cuervo(x, y, poses, nota, funcion="mantiene", agrega=0.0, **kw):
    """El cuervo posado en una chinche del tablero (presencia), con sus reacciones."""
    ex.mascota("cuervo", x, y, CUERVO_ALTO, poses, enChinche=True, **kw)
    MASCOTAS.append((f"s{ex.k:02d}", nota, funcion, agrega))


# Cajas del tablero (px del corcho sin el marco, 1852 × 1012). Zonas de guion-v3, «El tablero»: izquierda, la Corona y los
# virreyes; centro, Huancavelica; derecha, los de abajo; abajo al centro, los papeles (Discurso, pirámide, libro); el borde
# derecho (x > 1650), vacío: ahí sigue el Ep. 2.
ZONA_CENTRO, ZONA_IZQ, ZONA_DER, ZONA_ABAJO, TODO = (900, 420, 1.55), (250, 480, 1.6), (1450, 500, 1.6), (900, 800, 1.55), (926, 506, 1.0)
ESC = []        # (sid, sección, props, intensidad, cambio)
EXTRA = {}      # sid → campos extra de la escena (voz_respiros, beats, inicio…)


SECCION = {0: 0, 1: 0, 2: 0, 3: 3, 4: 3, 5: 3, 6: 6, 7: 6, 8: 6, 9: 9, 10: 9}   # escena → primera escena de su sección


def final(sid, k, props, capas_afuera_celdas, actas=(), extra_capas=(), sfx=(), inicio=None, vivas=(), restaurar=None):
    """Junta la escena: lugares de afuera, el corcho en su celda, las actas grandes en las suyas y lo fijo. Las flechas de las
    secciones anteriores se ven apagadas (salvo `vivas`) hasta el corcho completo de la sección (`restaurar`)."""
    K = ex.celda
    capas = capas_afuera_celdas + [ex.capa(k, 960 + CELDA * K, atenuar_antes=SECCION[k], vivas=vivas, restaurar=restaurar)]
    for i, (aid, celda) in enumerate(actas):
        capas.append(ex.acta_grande(aid, 960 + CELDA * celda))
    capas += list(extra_capas)
    props["capas"] = capas
    props["sfx"] = sorted(list(props.get("sfx", [])) + ex.sonidos(k) + list(sfx), key=lambda s: s["en"])
    props["camara"] = sorted(props.get("camara", []), key=lambda c: c["en"])
    for a, b in zip(props["camara"], props["camara"][1:]):   # una toma que empieza antes de que termine la anterior se pisa
        if b["en"] < a["en"] + a["dura"] - 0.05:
            print(f"  ! {sid}: la toma de {b['en']} s empieza antes de que termine la de {a['en']} s (+{a['dura']} s)")
    if inicio:
        props["inicio"] = inicio
    return props


def inicio_en(celda, bx, by, esc):
    c = cam_corcho(0, celda, bx, by, esc)
    return {"x": c["x"], "y": c["y"], "escala": esc}


# ══════════ s00 · Huancavelica, 1758: se abre el expediente ══════════
s, k = "s00", 0
ex.escena(k)
ex.celda = 2
ul, lim, acu, preg = W(s, 1, "antonio"), W(s, 1, "limpiarla"), W(s, 2, "acusado"), W(s, 3)
mer, az, pla = W(s, 4, "mercurio"), W(s, 5, "azogue"), W(s, 5, "plata")
inte, gan, tra = W(s, 6, "interino"), W(s, 8, "treinta"), W(s, 9, "doscientos")
sor0, sor1 = V.respiro(s, 9)
abre = W(s, 10, "expediente") - 0.3
g0a = [*vivo(H1 + "capas/huancavelica-montes.png", cielo=H1 + "capas/cielo-andino.png", aves=(2, 160, 160, 14, 22)),
       medallon(ULLOA, 1500, 400, 300, ul, etiqueta=eti(["ANTONIO DE ULLOA", "GOBERNADOR Y SUPERINTENDENTE DE LA MINA"], ul + 0.3, hasta=preg - 0.4), z=0.05,
                mueve=[{"en": W(s, 4) - 0.4, "dura": 0.8, "x": 1650, "y": 250, "escala": 0.6}]),
       # el giro: el sello ACUSADO cae sobre Ulloa (la yuxtaposición del episodio) y el reloj de bolsillo levita al lado
       txt("ACUSADO", 1500, 470, 300, acu, 60, CORAL, "afiche", rot=-9, peso="tenso", dura=0.2, respaldo=True, sale=preg - 0.4),  # sobre la placa: el coral sobre el medallón daba ~1:1
       {"tipo": "recorte", "x": 1180, "y": 300, "w": 210, "en": acu + 0.2, "datos": {"src": RC + "reloj-bolsillo.png", "flota": 6}, "sale": preg - 0.4},
       txt("EN MENOS DE 6 AÑOS", 1180, 430, 500, acu + 0.5, 30, AMARILLO, "imprenta", respaldo=True, sale=preg - 0.4),
       img(H1 + "obj-mercurio.png", 700, 790, 340, mer, entra="cae", piso=True, z=0.1,
           etiqueta=eti(["MERCURIO · AZOGUE", "LA ÚNICA MINA IMPORTANTE DE AMÉRICA"], az, "arriba")),
       img(H1 + "obj-barras-plata.png", 1110, 830, 280, pla, entra="cae", piso=True, z=0.1, etiqueta=eti("SIRVE PARA REFINAR LA PLATA", pla + 0.2, "arriba", margen=60))]
CUENTAS = [("EL TESORO", W(s, 7, "tesoro")), ("LOS MINEROS", W(s, 7, "mineros")), ("EL MERCURIO", W(s, 7, "mercurio"))]
g0b = [mesa(),
       medallon(RT + "medallon-silueta-vega.png", 360, 420, 260, inte, etiqueta=eti(["PABLO DE LA VEGA Y BÁRCENA", "GOBERNADOR INTERINO · 1755-1758"], inte + 0.3))]
for i, (n, en) in enumerate(CUENTAS):
    g0b.append(img(G3 + "obj-09-folio-sencillo.png", 820 + i * 330, 420, 250, en, entra="cae", rot=(-3, 2, -1)[i], hijos=[
        txt(["CUENTAS DE", n], 125, 120, 220, en + 0.1, 24, "tinta", "imprenta"),
        txt("NO ENTREGADAS", 125, 250, 220, en + 0.5, 22, "rojo", "mono", rot=-8)]))
g0b += [{"tipo": "barra", "x": 1150, "y": 740, "w": 1000, "h": 60, "valor": 100, "llena": gan + 0.3, "en": gan, "color": AMARILLO, "fondo": "#5a4636",
         "hijos": [txt("EL INTERINO: MÁS DE 30 000 PESOS AL AÑO · SEGÚN ULLOA", 500, -46, 1000, gan + 0.2, 30, "papel", "imprenta")]},
        {"tipo": "barra", "x": 1150, "y": 880, "w": 1000, "h": 60, "valor": 0.7, "llena": tra + 0.3, "en": tra, "color": AMARILLO, "fondo": "#5a4636",
         "hijos": [txt("UN TRABAJADOR LIBRE DE LA MINA: UNOS 200", 500, -46, 1000, tra + 0.2, 30, "papel", "imprenta")]},
        # la llave del corrector: la cuenta es nuestra y lo dice
        txt(["MÁS DE 150 VECES", "CÁLCULO NUESTRO: 30 000 ÷ 200"], 360, 800, 520, tra + 1.0, 34, AMARILLO, "imprenta")]
# el corcho se abre: quieto y vacío 0,8 s; después cae cada pieza, con su chinche
t0 = abre + 0.8
ex.cartulina("PREG", "¿QUIÉN PODÍA PARARLO?", "LA PREGUNTA DEL EXPEDIENTE", 926, 88, 220, t0, variante="b", chinche=("roja", None, None))
ex.foto("HUANCA", P5 + "bg-mina-interior.png", 926, 318, 190, t0 + 0.6, pie="HUANCAVELICA · 1758", origen=2400,
        recorte={"cx": 0.5, "cy": 0.3, "ancho": 0.62}, aspecto=1.3, chinche=("ocre", 0, None))
ex.recorte("AZOGUE", RC + "badana-azogue.png", 1112, 160, 95, t0 + 0.9, t0 + 1.6, rot=6)
ex.foto("ULLOA", RT + "medallon-ulloa.png", 685, 300, 110, t0 + 1.3, pie="ULLOA", **FOTO)
ex.sello("ULLOA", "ACUSADO", "rojo", t0 + 0.9, y=0.55, ancho=104)
ex.cartulina("ULLOA_C", "ANTONIO DE ULLOA", "GOBERNADOR DE HUANCAVELICA, 1758-1764", 690, 432, 165, t0 + 1.8)
ex.recorte("RELOJ", RC + "reloj-bolsillo.png", 800, 205, 95, t0 + 2.0, t0 + 2.6, rot=-7)
ex.foto("VEGA", RT + "medallon-silueta-vega.png", 1170, 300, 105, t0 + 2.4, pie="VEGA", **FOTO)
ex.cartulina("VEGA_C", "VEGA Y BÁRCENA", "GOBERNADOR INTERINO, 1755-1758", 1170, 432, 165, t0 + 2.8, variante="b")
ex.hilo("H_VEGA", "VEGA", "HUANCA", t0 + 3.4)
ex.flecha("F_DEN_VEGA", "ULLOA_C", "VEGA_C", "denuncia", "LO DENUNCIA", W(s, 11, "anotar"), curva=-0.12, lado=1)
ACTA_VEGA = dict(ENC, foto=foto_acta(RT + "medallon-silueta-vega.png"), nombre=campo("NOMBRE"), cargo=campo("CARGO Y AÑOS"),
                 filas=[campo("QUÉ HIZO"), campo("A QUIÉN PERJUDICÓ"), campo("LO QUE SIGUIÓ")], cps=60, entra=-1)
ex.acta("ACTA_VEGA", 1160, 590, 220, W(s, 11, "perjudicó") - 0.4, ACTA_VEGA)
lleg = FIN(s, 11) + 0.4
cuervo(1960, 40, [*vuelo(lleg, lleg + 1.1), (lleg + 1.1, "aterriza", {"enChinche": False}), (lleg + 1.45, "chinche-frente"), (lleg + 3.0, "ladeado", {"cabecea": 1})],
       "llega volando y se posa en una chinche: el corcho es su casa", en=lleg,
       mueve=[{"en": lleg, "dura": 1.3, "x": 1330, "y": 150, "peso": "pesado"}])
s00 = {"camara": [cam(0.3, 0, 12.0, 1040, 560, 1.15, "solemne"), cam(inte - 0.5, 1, 1.4),
                  corte(abre, 2, 960, 540, 1.0), cam_corcho(t0 + 3.6, 2, *ZONA_CENTRO[:2], 1.3, 1.6, "pesado"),
                  cam_corcho(FIN(s, 11) + 0.6, 2, 926, 380, 1.1, 1.8, "solemne")],
       "sfx": [{"en": en + 0.3, "nombre": "hoja", "volumen": 0.3} for _, en in CUENTAS]
              + [{"en": round(sor0 + 0.15, 2), "nombre": "golpe", "volumen": 0.7}, {"en": round(sor0 + 0.15, 2), "nombre": "campana", "volumen": 0.35, "dura": 1.3},
                 {"en": round(acu, 2), "nombre": "sello", "volumen": 0.45}],
       # la ficha a máquina: lugar y fecha exacta (la voz ya no dice «noviembre»)
       "rotulos": [rot(W(s, 0, "huancavelica"), "ficha", ["HUANCAVELICA", "4 DE NOVIEMBRE DE 1758"], 0, 0, hasta=ul - 0.2),
                   rot(W(s, 4, "marino") + 0.4, "ficha", ["A UNOS 3600 METROS DE ALTURA", "LA ÚNICA FUENTE IMPORTANTE DE MERCURIO EN AMÉRICA"], 0, 0, hasta=pla - 0.3)]}
s00 = final(s, k, s00, celdas(g0a, g0b) + grande(["Si los que debían corregir el abuso eran los mismos que abusaban,", "¿quién podía pararlo?"], preg, W(s, 4) - 0.3, size=50),
            extra_capas=[{"tipo": "sorpresa", "en": round(sor0 + 0.15, 2), "fija": True, "datos": {"dura": 1.4, "fondo": "ocre"}}])
MASCOTAS.append(("s00", "la sorpresa del gato sobre ocre, 1,4 s, después de «unos doscientos» (150 sueldos de un trabajador)", "potencia el asombro", 1.5))
ESC.append((s, "gancho: Huancavelica, 1758; se abre el expediente", s00, 3,
            "de «llega un gobierno nuevo» a «el que llegó a limpiar es el acusado, y se abre un expediente para saber qué le pasó a cada uno»"))

# ══════════ s01 · el informe secreto ══════════
s, k = "s01", 1
ex.escena(k)
ex.celda = 2
qui, fr_, inf, cit, vir, fun = W(s, 1, "quito"), W(s, 2, "científicos"), W(s, 4, "informe"), W(s, 6), W(s, 7, "virrey"), W(s, 8, "fundador")
g1a = [*vivo(H + "quito-volcan.png", cielo=H1 + "capas/cielo-andino.png", aves=(3, 150, 150, 18, 14)),
       medallon(REY, 300, 300, 200, W(s, 1, "rey"), etiqueta=eti("EL REY LOS MANDA · 1735", W(s, 1, "rey") + 0.2)),
       medallon(RT + "medallon-ulloa.png", 1240, 420, 230, qui, etiqueta=eti(["ANTONIO DE ULLOA", "MARINO · 19 AÑOS"], qui + 0.2)),
       medallon(RT + "medallon-jorge-juan.png", 1600, 420, 230, W(s, 1, "jorge"), etiqueta=eti(["JORGE JUAN", "MARINO · 22 AÑOS"], W(s, 1, "jorge") + 0.2)),
       img(H + "obj-cuadrante.png", 760, 760, 360, fr_, entra="abajo", piso=True, z=0.12,
           etiqueta=eti(["MEDIR LA FORMA DE LA TIERRA", "CON CIENTÍFICOS FRANCESES"], fr_ + 0.3, "der")),
       txt(["ORDEN APARTE:", "INFORMAR AL REY SOBRE LOS LUGARES Y SU GENTE"], 1350, 900, 860, W(s, 3, "orden"), 30, "papel", "imprenta", respaldo=True)]
dis = libro("manuscrito", 520, 560, 420, inf, ["«DISCURSO", "Y REFLEXIONES", "POLÍTICAS…»"], "ULLOA Y JUAN · 1749", entra="cae")
dis["recreacion"] = True
g1b = [mesa(), dis,
       {"tipo": "recorte", "x": 300, "y": 300, "w": 170, "en": inf + 0.6, "datos": {"src": RC + "pluma-tintero.png", "flota": 6}},
       {"tipo": "recorte", "x": 760, "y": 860, "w": 130, "en": inf + 1.0, "datos": {"src": RC + "sello-lacre.png", "flota": 5}},
       txt(["«Empieza el abuso del Perú", "desde aquellos que debieran corregirlo»"], 1250, 420, 1000, cit, 50, "papel", "libro", subraya=cit + 2.6),
       txt("ULLOA Y JUAN, SEGÚN Q, p. 72", 1250, 560, 800, cit + 0.6, 22, "ocre", "mono"),
       medallon(VIRREY, 1250, 800, 220, vir, etiqueta=eti(["EL VIRREY", "GOBIERNA EN NOMBRE DEL REY,", "CON LOS PODEROSOS DE AQUÍ"], vir + 0.3, "der")),
       medallon(QUIROZ, 200, 770, 210, W(s, 8, "quiroz"))]
vu = W(s, 9) - 0.1
fin1 = V.total(s) + COLA[s]
sal, cut1 = entrar(ex, 0.2, "ULLOA", (0, 960, 540, 1.0))
vue = volver(ex, vu, "ULLOA", (640, 520, 1.45))
ex.foto("JJ", RT + "medallon-jorge-juan.png", 548, 300, 98, vu + 1.4, pie="JORGE JUAN", **FOTO)
ex.flecha("F_JJ", "JJ", "ULLOA", "parentesco_negocio", "COAUTORES, 1749", vu + 2.1, de_pt=[597, 250], a_pt=[630, 250], curva=0.0, lado=1)
ex.imagen("DISCURSO", H + "libro-manuscrito.png", 560, 892, 112, vu + 2.9, 1.34, rot=-3, recreacion=True,
          textos=[{"x": 0.5, "y": 0.36, "texto": ["«DISCURSO»", "1749"], "size": 0.1, "fuente": "titulo"}])
# el acta de un denunciante (B6): su papel va en el encabezado; los campos cambian de nombre donde la plantilla diría algo falso
ACTA_ULLOA = dict(ENC, sub="DENUNCIANTE · EP. 1", foto=foto_acta(RT + "medallon-ulloa.png"), densa=True, cps=55, entra=-1,
                  nombre=campo("NOMBRE"), cargo=campo("CARGO Y AÑOS"),
                  filas=[campo("QUÉ HIZO"), campo("QUÉ HIZO EN HUANCAVELICA"), campo("A QUIÉN ENFRENTÓ"), campo("LO QUE NO PAGÓ"),
                         campo("LO ACUSARON"), campo("A QUIÉN PERJUDICARON"), campo("LO QUE SIGUIÓ"), campo("SENTENCIA"), campo("FUENTE")])
ex.acta("ACTA_ULLOA", 650, 585, 220, vu + 3.7, ACTA_ULLOA)
sal_a, ca = entrar(ex, vu + 4.5, "ACTA_ULLOA", (3, 960, 540, 1.0), dura=0.9, cuanto=1.0)
ex.campo("ACTA_ULLOA", "nombre", "ANTONIO DE ULLOA (1716-1795)", ca + 0.2)
ex.campo("ACTA_ULLOA", "cargo", "MARINO Y HOMBRE DE CIENCIA · GOBERNADOR DE HUANCAVELICA Y SUPERINTENDENTE DE SU MINA, 1758-1764", ca + 0.5)
ex.sello("ACTA_ULLOA", "ACUSADO", "rojo", ca + 2.6)
ex.campo("ACTA_ULLOA", 0, "CON JORGE JUAN, ESCRIBIÓ EL «DISCURSO» SECRETO DE 1749", ca + 1.8)
vue_a = volver(ex, ca + 4.4, "ACTA_ULLOA", (600, 700, 1.4), cuanto=1.0)
ex.tarjeta("CORRUPTELA", ["«MALA COSTUMBRE, O ABUSO, INTRODUCIDO CONTRA LA LEY»", "«CORRUPTELA DE ALGUNOS CORREGIDORES»"], 705, 905, 190, ca + 5.9,
           titulo="CORRUPTELA", pie="DICCIONARIO DE AUTORIDADES, 1729 · Q, P. 76", rot=2, tam=17, filete="#b3261e")
cuervo(452, 300, [(0, "chinche-frente"), (ca + 6.8, "ladeado", {"voltea": True, "cabecea": 1}), (ca + 8.6, "chinche-frente")],
       "ladea la cabeza hacia el «Discurso» y la corruptela recién clavados", "mantiene")
s01 = {"camara": [*sal, cam(cut1 + 0.05, 0, 13.0, 980, 560, 1.12, "solemne"), cam(inf - 0.5, 1, 1.4), *vue, *sal_a, *vue_a,
                  cam_corcho(ca + 9.2, 2, 700, 560, 1.15, 1.6, "solemne")],
       "sfx": [{"en": inf + 0.3, "nombre": "carpeta", "volumen": 0.35}, {"en": cit, "nombre": "pluma", "volumen": 0.3}],
       "rotulos": [rot(W(s, 8, "quiroz"), "ficha", ["ALFONSO W. QUIROZ · HISTORIADOR", "HISTORIA DE LA CORRUPCIÓN EN EL PERÚ (2013)"], 0, 0, hasta=vu - 0.1),
                   rot(fun, "tira", ["TEXTO FUNDADOR DE LA TRADICIÓN ANTICORRUPCIÓN", "SEGÚN QUIROZ"], 0, 0, hasta=vu - 0.1)]}
s01 = final(s, k, s01, celdas(g1a, g1b), actas=[("ACTA_ULLOA", 3)], inicio=inicio_en(2, 685, 300, 1.6))
ESC.append((s, "el informe secreto", s01, 1, "de «la colonia era un orden» a «dos marinos del rey escribieron que el abuso empezaba en los que debían corregirlo»"))

# ══════════ s02 · cargos en venta; la palabra del episodio ══════════
s, k = "s02", 2
ex.escena(k)
ex.celda = 2
t33, juez_, cri, ven, gue, can, mur, car, abo, pre, ent = (W(s, 1, "mil seiscientos"), W(s, 2, "juez"), W(s, 3, "criollos"), W(s, 4, "venal"), W(s, 5, "guerras"),
                                                         W(s, 6, "cañete"), W(s, 7), W(s, 8, "carta"), W(s, 9, "abolió"), W(s, 10, "premio"), W(s, 11))
g2 = [mesa(),
      {"tipo": "regla", "x": 960, "y": 170, "w": 1500, "h": 110, "anios": [1620, 1820], "en": t33 - 0.3, "dura": 1.6,
       "marcas": [{"anio": 1633, "texto": "EL REY VENDE CARGOS", "en": t33 + 0.4}, {"anio": 1812, "texto": "SE ABOLIÓ", "en": abo}]},
      medallon(REY, 330, 520, 240, W(s, 1, "rey"), etiqueta=eti("EL REY VENDE", W(s, 1, "rey") + 0.2)),
      img(G3 + "obj-09-folio-sencillo.png", 760, 520, 230, W(s, 1, "puestos"), entra="cae", hijos=[txt(["CARGO DEL", "TESORO"], 115, 140, 200, W(s, 1, "puestos") + 0.1, 26, "tinta", "imprenta")]),
      img(G3 + "obj-09-folio-sencillo.png", 1060, 540, 230, juez_, entra="cae", rot=3, hijos=[txt(["CARGO DE", "JUEZ"], 115, 140, 200, juez_ + 0.1, 26, "tinta", "imprenta")]),
      img(G3 + "comprador-a-toma-folio.png", 1500, 560, 380, cri, entra="der", etiqueta=eti(["CRIOLLOS RICOS", "NACIDOS AQUÍ · LOS COMPRADORES"], cri + 0.3)),
      txt(["CARGO VENAL:", "UN CARGO QUE SE PAGABA PARA OBTENERLO"], 900, 860, 1100, ven, 34, AMARILLO, "imprenta"),
      txt("PARA PAGAR SUS GUERRAS EN EUROPA, SIN MÁS IMPUESTOS A LAS ÉLITES", 900, 960, 1500, gue, 28, "papel", "imprenta", sale=can - 0.3)]
g2b = [mesa(),
       medallon(VIRREY, 500, 460, 320, can, etiqueta=eti(["EL CONDE DE CAÑETE", "COMPRA EL CARGO DE VIRREY"], can + 0.3), apaga=[{"en": mur, "nivel": 0.35, "dura": 0.8}]),
       img(G3 + "obj-12-monedas.png", 500, 800, 200, W(s, 6, "doscientos"), entra="cae", piso=True, etiqueta=eti("250 000 PESOS", W(s, 6, "doscientos") + 0.2, estilo="dato")),
       txt("MURIÓ ANTES DE LLEGAR A LIMA", 500, 230, 700, mur, 30, CORAL, "imprenta", sale=ent - 0.3),
       img(H3 + "obj-19-carta-1852.png", 1320, 520, 380, car, entra="der", hijos=[
           txt(["«El que compraba", "un cargo", "también vendía»"], 190, 200, 340, car + 0.4, 30, "tinta", "libro")],
           etiqueta=eti(["UNA CARTA ANÓNIMA", "SEGÚN QUIROZ"], car + 0.3))]
# la salida corta justo antes de que llegue lo de afuera (si no, la mesa se ve vacía 4 s)
sal, cut2 = entrar(ex, max(0.2, t33 - 0.3 - 1.6), "DISCURSO", (0, 960, 540, 1.0), dura=1.4)
vu = ent - 0.1
vue = volver(ex, vu, "DISCURSO", (560, 420, 1.0))
ex.foto("REY", REY, 66, 232, 95, vu + 1.3, pie="EL REY", **FOTO)
ex.cartulina("CORONA", "LA CORONA", "Y SU REAL HACIENDA", 205, 228, 170, vu + 1.6)
ex.cartulina("CORREG", "CORREGIDORES", "LA AUTORIDAD DEL REY EN CADA PROVINCIA", 1400, 252, 190, vu + 2.2, variante="b")
ex.flecha("F_VENAL", "CORONA", "CORREG", "cargo", "CARGO VENAL, 1678", vu + 2.8, de_pt=[292, 196], a_pt=[1300, 232], lado=-1)
ex.cartulina("CANETE", "CONDE DE CAÑETE", "VIRREY · COMPRÓ EL CARGO EN LA DÉCADA DE 1690", 388, 400, 170, vu + 3.8)
ex.sello("CANETE", "MURIÓ ANTES DE LLEGAR", "gris", vu + 4.6, y=0.7, ancho=150, rot=-6)
ex.flecha("F_CANETE", "CANETE", "CORONA", "cargo", "COMPRÓ EL CARGO", vu + 4.2, de_pt=[388, 340], a_pt=[260, 293], lado=1)
ex.recorte("BOLSA", RC + "bolsa-monedas.png", 450, 488, 80, vu + 4.4, vu + 5.0, rot=5)
ex.recorte("LLAVE", RC + "llave-caja-real.png", 1262, 352, 90, vu + 3.0, vu + 3.6, rot=-12)
ex.tarjeta("PIRA1", "PREMIO DEL VIRREY", 905, 846, 120, vu + 5.4, chinche=("roja", 0, None), tam=26, alinea="center", papel="#e6d6b4")
ex.tarjeta("PREMIO", "premio", 905, 800, 70, vu + 6.0, chinche=None, fuente="libro", tam=40, alinea="center", papel="#f3eee3", rot=-6)
ex.tarjeta("PAGA", "PAGA → RECUPERA", 1015, 846, 100, vu + 6.6, chinche=None, tam=22, papel="#efe8d8", filete="#b3261e", rot=4)
cuervo(560, 150, [(0, "chinche-frente")], "posado, quieto, mientras se arma la sección I")
s02 = {"camara": [*sal, cam(can - 0.5, 1, 1.4), *vue, cam_corcho(vu + 7.0, 2, *TODO[:2], 1.0, 1.4, "solemne")],
       "sfx": [{"en": W(s, 6, "doscientos") + 0.3, "nombre": "monedas", "volumen": 0.25}, {"en": car + 0.3, "nombre": "carta", "volumen": 0.35}],
       "rotulos": [rot(t33, "ficha", ["1633", "VENTA DE CARGOS DE LAS CAJAS REALES"], 0, 0, hasta=cri - 0.2)]}
s02 = final(s, k, s02, celdas(g2, g2b) + grande("premio", pre + 0.6, ent - 0.3, size=130, pie="LA PALABRA DE QUIROZ · Q, p. 122"),
            inicio=inicio_en(2, 640, 700, 1.4), restaurar=vu + 7.0)
ESC.append((s, "cargos en venta", s02, 3, "de «el rey nombraba a sus funcionarios» a «el rey les vendía el cargo para pagar sus guerras»"))

# ══════════ s03 · el virrey que llegó endeudado ══════════
s, k = "s03", 3
ex.escena(k)
ex.celda = 3
cas, deu, con, cua, den, mad, bur, sep, chi = (W(s, 1, "castelldosrius"), W(s, 3, "endeudado"), W(s, 4, "contrabando"), W(s, 5, "cuarta"), W(s, 6), W(s, 7, "madrid"),
                                               W(s, 8, "burdel"), W(s, 9, "separado"), W(s, 10))
g3a = [*vivo(H + "lima-plaza-colonial.png", cielo=H1 + "capas/cielo-lima.png", aves=(4, 140, 140, 20, 12)),
       medallon(VIRREY, 1480, 380, 300, cas, etiqueta=eti(["MARQUÉS DE CASTELLDOSRIUS", "VIRREY, 1707 · EL REY LE DIO EL CARGO"], cas + 0.3), z=0.05),
       txt(["«FUERTEMENTE ENDEUDADO» · Q, p. 94", "TAL VEZ CONTABA CON RECUPERAR SU FORTUNA"], 1480, 720, 820, deu, 30, AMARILLO, "imprenta", respaldo=True)]
g3b = [*vivo(H1 + "bg-mar-panoramico.png", z=-0.8, w=2700, mueve=[{"en": 0, "dura": 60, "x": 760, "peso": "natural"}]),
       img(H + "callao-puerto.png", 960, 560, 2040, 0, sombra=False, z=-0.2, id="fondo"),
       img(G3 + "obj01-07-barco.png", 1850, 700, 520, con - 0.4, entra="aparece", flota={"amp": 4, "vel": 0.22, "giro": 0.6}, z=0.12, piso=True,
           mueve=[{"en": con - 0.4, "dura": 6.0, "x": 1350, "peso": "pesado"}], etiqueta=eti(["BARCOS FRANCESES", "CONTRABANDO, CONTRA UN DECRETO DEL REY"], con + 1.5, "arriba")),
       {"tipo": "barra", "x": 760, "y": 280, "w": 900, "h": 60, "valor": 25, "llena": cua + 0.2, "en": W(s, 5), "color": AMARILLO, "fondo": "#5a4636",
        "hijos": [txt("CONTRABANDO: ≈ 3 MILLONES DE PESOS · EL VIRREY, LA CUARTA PARTE", 450, -46, 1000, W(s, 5) + 0.2, 28, "papel", "imprenta")]}]
g3c = [mesa(),
       medallon(JUEZ, 420, 460, 280, mad, etiqueta=eti(["EL FISCAL, EN MADRID", "CALCULA EL DAÑO"], mad + 0.3)),
       {"tipo": "recorte", "x": 1250, "y": 300, "w": 260, "en": W(s, 7, "cien") - 0.4, "datos": {"src": RC + "barra-plata.png", "flota": 5}},
       txt("CERCA DE 100 MILLONES DE PESOS EN 10 AÑOS", 1250, 470, 1100, W(s, 7, "cien"), 44, AMARILLO, "titulo"),
       txt("SEGÚN EL FISCAL DEL CONSEJO, 1710", 1250, 540, 1000, W(s, 7, "cien") + 0.6, 28, "papel", "imprenta"),
       txt("EL PALACIO DEL VIRREY: UN «BURDEL»", 1250, 680, 1000, bur, 32, "papel", "imprenta")]
sal, c3 = entrar(ex, 0.2, "PIRA1", (0, 960, 540, 1.0))
vu = sep - 0.6
r0, r1 = V.respiro(s, 9)
vue = volver(ex, vu, "PIRA1", (250, 430, 1.55))
ex.foto("CASTELL", VIRREY, 66, 412, 95, vu + 1.2, pie="CASTELLDOSRIUS", **FOTO)
ex.cartulina("CASTELL_C", "CASTELLDOSRIUS", "VIRREY, 1707-1710", 205, 408, 170, vu + 1.6)
ex.flecha("F_CAST_CARGO", "REY", "CASTELL", "cargo", "CARGO POR RECOMPENSA", vu + 2.2, de_pt=[66, 302], a_pt=[66, 340], lado=1)
ex.flecha("F_CAST_CASTIGO", "CORONA", "CASTELL_C", "castigo", "SEPARADO EN 1709", vu + 3.2, de_pt=[205, 292], a_pt=[205, 350], lado=-1)
ex.nota("SOCIOS", "SOCIOS COMERCIANTES, NACIDOS EN ESPAÑA", 300, 560, 112, r0 + 0.2, rot=3)
ex.flecha("F_25", "SOCIOS", "CASTELL_C", "dinero", "25 % DEL CONTRABANDO", r0 + 0.8, lado=1)
ex.exagera("CASTELL", r0 + 1.9, 3, ojos=[0.5, 0.36], cuello=[0.5, -0.12])
ex.tarjeta("ESPINOSA", "ESPINOSA DE LOS MONTEROS · FACCIÓN RIVAL", 100, 585, 140, r0 + 3.2, tam=20)
ex.tarjeta("RIOS", "FISCAL AGUSTÍN JOSEPH DE LOS RÍOS", 440, 575, 120, r0 + 3.6, tam=20)
ex.flecha("F_ESPINOSA", "ESPINOSA", "CASTELL", "denuncia", "DENUNCIA AL CONSEJO", r0 + 4.0, lado=-1)
ex.flecha("F_BURDEL", "RIOS", "CASTELL_C", "denuncia", "PALACIO: «BURDEL»", r0 + 4.8, lado=1)
ACTA_CAST = dict(ENC, foto=foto_acta(VIRREY), densa=True, cps=70, entra=-1,
                 nombre=campo("NOMBRE"), cargo=campo("CARGO Y AÑOS"),
                 filas=[campo("QUÉ HIZO"), campo("CUÁNTO"), campo("LO DENUNCIÓ"), campo("A QUIÉN PERJUDICÓ"), campo("LO QUE SIGUIÓ"), campo("FUENTE")])
ex.acta("ACTA_CAST", 170, 735, 220, r0 + 5.6, ACTA_CAST)
sal_a, ca = entrar(ex, r0 + 6.1, "ACTA_CAST", (4, 960, 540, 1.0), dura=0.8, cuanto=1.0)
ex.campo("ACTA_CAST", "nombre", "MANUEL DE OMS DE SANTAPAU, MARQUÉS DE CASTELLDOSRIUS", ca + 0.1)
ex.campo("ACTA_CAST", "cargo", "VIRREY DEL PERÚ · 1707-1710 · CARGO RECIBIDO COMO RECOMPENSA (1702)", ca + 0.4)
ex.campo("ACTA_CAST", 0, "SE ASOCIÓ CON COMERCIANTES QUE METÍAN CONTRABANDO EN BARCOS FRANCESES", ca + 0.8)
ACTA_CAST["filas"][1]["nota"] = "PREMIO ESTIMADO: 0,4 MILLONES DE PESOS AL AÑO (CUADRO 1.1)"
ex.piezas["ACTA_CAST"]["datos"]["filas"][1]["nota"] = ACTA_CAST["filas"][1]["nota"]
ex.campo("ACTA_CAST", 1, "EL 25 % DE UNOS 3 MILLONES DE PESOS EN MERCANCÍA: UNOS 750 000 PESOS (CÁLCULO NUESTRO)", ca + 1.4)
ex.campo("ACTA_CAST", 2, "UNA FACCIÓN RIVAL (ESPINOSA DE LOS MONTEROS) · EL FISCAL DEL CONSEJO DE INDIAS", ca + 2.6)
ex.campo("ACTA_CAST", 3, "LA CORONA Y SU REAL HACIENDA", ca + 3.4)
ex.campo("ACTA_CAST", 4, "SEPARADO DEL CARGO (1709); MURIÓ EN LIMA (1710) ESPERANDO SU APELACIÓN", ca + 3.8)
ex.campo("ACTA_CAST", 5, "Q, PP. 94-95 Y N. 81; P. 124", ca + 4.6)
ex.sello("ACTA_CAST", "SEPARADO DEL CARGO", "tinta", ca + 5.0)
vue_a = volver(ex, r1 - 1.6, "ACTA_CAST", (250, 560, 1.3), dura=1.0, cuanto=1.0)
cuervo(452, 300, [(0, "chinche-frente"), (r0 + 2.6, "ladeado", {"voltea": True, "cabecea": 1}), (r0 + 4.0, "chinche-perfil", {"voltea": True})],
       "ladea la cabeza hacia la cadena y los dos pares de lentes de Castelldosrius", "potencia el descaro")
ex.tarjeta("PIRA2", "OTROS CARGOS", 905, 892, 175, W(s, 10, "cuentas"), chinche=None, tam=24, alinea="center", papel="#d9c7a2")
s03 = {"camara": [*sal, cam(c3 + 0.05, 0, 9.0, 1000, 520, 1.12, "solemne"), cam(con - 0.6, 1, 1.4), cam(mad - 0.6, 2, 1.4), *vue, *sal_a, *vue_a,
                  cam_corcho(W(s, 10) - 0.2, 3, 905, 870, 1.9, 1.4, "pesado")],
       "rotulos": [rot(W(s, 1, "mil setecientos"), "ficha", ["MARQUÉS DE CASTELLDOSRIUS", "VIRREY 1707-1710 · PRIMER VIRREY BORBÓN"], 0, 0, hasta=W(s, 4) - 0.2),
                   rot(den, "tira", "LO DENUNCIÓ UNA FACCIÓN RIVAL", 0, 0, hasta=bur - 0.2)]}
s03 = final(s, k, s03, celdas(g3a, g3b, g3c) + grande("Lo grueso se sacaba más abajo.", W(s, 11), None, size=56), actas=[("ACTA_CAST", 4)],
            inicio=inicio_en(3, 560, 420, 1.0))
ESC.append((s, "el virrey que llegó endeudado", s03, 3, "de «el virrey representa al rey» a «el virrey viene a recuperar lo suyo; y era lo más chico»"))

# ══════════ s04 · lo que se sacaba desde abajo ══════════
s, k = "s04", 4
ex.escena(k)
ex.celda = 3
cor, tri, dob, rep, mit, mue, gua, res, sob, ent = (W(s, 0, "corregidor"), W(s, 1, "tributo"), W(s, 3, "doble"), W(s, 4, "reparto"), W(s, 6, "mita"), W(s, 7, "mataban"),
                                                    W(s, 8, "guamán"), W(s, 10, "residencia"), W(s, 11, "sobornaban"), W(s, 12))
g4a = [*vivo(H + "pueblo-andino.png", cielo=H1 + "capas/cielo-andino.png", aves=(3, 150, 150, 16, 14)),
       medallon(VIRREY, 1520, 360, 260, cor, etiqueta=eti(["EL CORREGIDOR", "LA AUTORIDAD DEL REY EN LA PROVINCIA"], cor + 0.3), z=0.05),
       img(G3 + "obj-09-folio-sencillo.png", 520, 760, 220, tri, entra="cae", z=0.1, hijos=[txt(["TRIBUTO", "INDIOS VARONES", "ADULTOS"], 110, 150, 200, tri + 0.1, 22, "tinta", "imprenta")]),
       img(G3 + "obj-09-folio-sencillo.png", 790, 770, 220, dob, entra="cae", z=0.1, rot=4, hijos=[txt(["DOBLE", "CUENTA"], 110, 120, 200, dob + 0.1, 26, "tinta", "imprenta"),
                                                                                                txt(["REPORTA MENOS", "SE QUEDA LA DIFERENCIA"], 110, 230, 200, dob + 0.6, 16, "rojo", "mono")]),
       img(H + "obj-mulas.png", 1900, 820, 620, rep - 0.3, entra="izq", z=0.15, piso=True, mueve=[{"en": rep - 0.3, "dura": 7.0, "x": 1350, "peso": "natural"}]),
       img(H + "obj-reparto.png", 1250, 900, 330, rep + 0.4, entra="cae", z=0.15, piso=True,
           etiqueta=eti(["EL REPARTO", "MERCANCÍAS Y MULAS A PRECIOS EXORBITANTES"], rep + 0.6, "arriba", margen=24))]
g4b = [fondo(H + "bg-mina-interior.png", z=-0.3),
       {"tipo": "luz", "id": "fondo", "x": 1010, "y": 330, "w": 220, "color": "#ffcf7a", "en": 0, "entra": "corte", "opacidad": 0.5, "z": -0.3,
        "apaga": [{"en": mue + 1.4, "nivel": 0.0, "dura": 1.2}]},
       img(H + "fig-mitayos.png", 200, 760, 900, mit - 0.6, entra="aparece", z=0.15, sombra=False, mueve=[{"en": mit - 0.6, "dura": 12.0, "x": 760, "peso": "natural"}],
           etiqueta=eti(["LA MITA", "TRABAJO FORZADO EN LAS MINAS"], mit + 0.3, "arriba")),
       txt(["1622: LOS DERRUMBES DE HUANCAVELICA", "MATABAN A MUCHOS INDIOS"], 1420, 300, 820, mue, 32, "papel", "imprenta", respaldo=True)]
gp = libro("manuscrito", 470, 520, 380, gua, ["NUEVA", "CORÓNICA"], "GUAMÁN POMA · c. 1615", entra="cae",
           etiqueta=eti(["EL PRIMER TRATADO CONTRA LA CORRUPCIÓN", "QUE MALTRATABA A LOS INDIOS · SEGÚN QUIROZ"], W(s, 9) + 0.2, hasta=res - 0.2))
gp["recreacion"] = True
g4c = [mesa(), gp,
       medallon(JUEZ, 1150, 420, 240, res, etiqueta=eti(["JUICIO DE RESIDENCIA", "LA REVISIÓN AL TERMINAR EL CARGO"], res + 0.3)),
       img(G3 + "obj-12-monedas.png", 1650, 420, 200, sob, entra="izq", piso=True, mueve=[{"en": sob + 0.2, "dura": 1.2, "x": 1300, "y": 450, "peso": "natural"}],
           etiqueta=eti("SOBORNO AL JUEZ", sob + 0.4, "abajo", margen=30))]
sal, c4 = entrar(ex, 0.2, "CORREG", (0, 960, 540, 1.0))
# vuelta 1: los indios del tributo, caciques y curas
a, b = V.respiro(s, 3)
v1 = volver(ex, a + 0.1, "CORREG", (1450, 380, 1.55), dura=1.0)
ex.nota("INDIOS", "LOS INDIOS DEL TRIBUTO Y DEL REPARTO", 1370, 452, 140, a + 0.8, rot=-2)
ex.cartulina("CACIQ", "CACIQUES Y CURAS", "CÓMPLICES DE LA DOBLE CUENTA", 1565, 418, 150, a + 1.3, variante="b")
ex.flecha("F_TRIB", "INDIOS", "CORREG", "dinero", "TRIBUTO Y DOBLE CUENTA", a + 1.8, lado=1, curva=0.15)
ex.flecha("F_COMPL", "CACIQ", "CORREG", "parentesco_negocio", "COMPLICIDAD", a + 2.6, lado=-1)
s1, cs1 = entrar(ex, b - 1.0, "INDIOS", (0, 1000, 560, 1.12), dura=0.9)
# vuelta 2: el reparto
a, b = V.respiro(s, 5)
v2 = volver(ex, a + 0.1, "INDIOS", (1450, 400, 1.55), dura=1.0)
ex.flecha("F_REPARTO", "CORREG", "INDIOS", "flujo", "REPARTO FORZOSO", a + 0.9, lado=-1, curva=0.35, de_pt=[1330, 316], a_pt=[1318, 392])
ex.recorte("MULA", RC + "mula.png", 1255, 430, 90, a + 1.6, a + 2.2, rot=-4)
s2, cs2 = entrar(ex, b - 1.0, "INDIOS", (1, 960, 540, 1.0), dura=0.9)
# vuelta 3: los mitayos, Aponte y Guamán Poma (no después de «mataban a muchos indios»: esa quietud se queda afuera)
a, b = V.respiro(s, 9)
v3 = volver(ex, a + 0.1, "INDIOS", (1300, 560, 1.0), dura=1.0)
ex.nota("MITAYOS", "LOS MITAYOS DE HUANCAVELICA", 1470, 600, 140, a + 0.8, rot=2)
ex.flecha("F_MITA", "MITAYOS", "CORONA", "flujo", "MITA: TRABAJO FORZADO", a + 1.3, curva=-0.12, lado=1, a_pt=[292, 268])
ex.tarjeta("APONTE", "JUAN DE APONTE · MEMORIAL AL REY, 1622", 1320, 770, 130, a + 2.2, tam=20)
ex.tarjeta("GUAMAN", "GUAMÁN POMA · NUEVA CORÓNICA, HACIA 1615", 1470, 770, 130, a + 2.5, tam=20)
ex.flecha("F_APONTE", "APONTE", "CORONA", "denuncia", "MEMORIAL DE 1622", a + 2.9, curva=0.1, lado=-1, a_pt=[292, 285], escala=0.55)
ex.flecha("F_GUAMAN", "GUAMAN", "CORREG", "denuncia", "DIBUJA SUS ABUSOS", a + 3.4, curva=-0.18, lado=-1)
s3, cs3 = entrar(ex, b - 1.0, "GUAMAN", (2, 960, 540, 1.0), dura=0.9)
# vuelta 4: el ciclo, con «Entonces»
v4 = volver(ex, ent - 0.15, "GUAMAN", TODO, dura=1.2)
ex.cartulina("JUECES", "JUECES DE RESIDENCIA", "REVISAN AL QUE DEJA EL CARGO", 1440, 92, 170, ent + 0.9)
ex.flecha("F_SOBORNO", "CORREG", "JUECES", "dinero", "SOBORNO AL JUEZ", ent + 1.4, de_pt=[1440, 190], a_pt=[1440, 155], lado=1)
cic = [W(s, 12, "pagar"), W(s, 12, "recuperarlo"), W(s, 12, "comprar")]
for fid, en in zip(["F_VENAL", "F_TRIB", "F_SOBORNO"], cic):
    ex.foco(fid, en, FIN(s, 12) + 3.0)
for pid in ["CANETE", "ULLOA", "ULLOA_C", "VEGA", "VEGA_C", "DISCURSO", "INDIOS", "MITAYOS", "ACTA_VEGA", "ACTA_ULLOA", "ACTA_CAST", "JJ"]:
    ex.apaga(pid, cic[0], 0.45, 0.6)
    ex.apaga(pid, FIN(s, 12) + 3.2, 1.0, 0.8)
    ex.levita(pid, cic[0], FIN(s, 12) + 3.2)
ex.tarjeta("CICLO", "PAGAR → RECUPERAR LO PAGADO → COMPRAR AL JUEZ", 1180, 920, 250, cic[2] + 0.6, tam=18, filete="#b3261e", rot=-2)
ex.foco("PIRA2", cic[1], FIN(s, 12) + 3.0)
cuervo(780, 190, [(0, "chinche-frente")], "posado arriba, junto a la pregunta, lejos de las notas de los indios y de los mitayos; quieto")
s04 = {"camara": [*sal, cam(c4 + 0.05, 0, 13.0, 1000, 560, 1.12, "solemne"), *v1, *s1, *v2, *s2, cam(cs2 + 1.0, 1, 9.0, 960, 560, 1.15, "solemne"),
                  cam(gua - 0.6, 2, 1.4), *v3, *s3, *v4],
       "rotulos": [rot(W(s, 5, "quejas"), "tira", "QUEJAS DESDE LA DÉCADA DE 1560", 0, 0, hasta=V.respiro(s, 5)[0]),
                   rot(mue, "ficha", ["JUAN DE APONTE · MEMORIAL AL REY", "HUAMANGA, 24 DE ABRIL DE 1622"], 0, 0, hasta=W(s, 8) - 0.3)]}
s04 = final(s, k, s04, celdas(g4a, g4b, g4c), inicio=inicio_en(3, 926, 506, 1.0), vivas=("F_VENAL",))
ESC.append((s, "lo que se sacaba desde abajo", s04, 4, "de «el cargo cuesta» a «el ciclo: pagar el cargo, recuperarlo desde abajo y comprar al juez»"))

# ══════════ s05 · la mina del rey ══════════
s, k = "s05", 5
ex.escena(k)
ex.celda = 2
mon, ade, par, qui_, pin, con_, dos, deu_, roc, ent = (W(s, 1, "monopolio"), W(s, 2, "adelantaba"), W(s, 3, "particulares"), W(s, 4, "quinto"), W(s, 5, "piña"),
                                                      W(s, 6, "contrabando"), W(s, 7, "dos veces"), W(s, 8, "deudas"), W(s, 9, "roca"), W(s, 10))
g5a = [mesa(),
       medallon(REY, 360, 380, 260, W(s, 0, "rey"), etiqueta=eti(["LA CORONA", "EL MERCURIO ERA SU MONOPOLIO"], mon)),
       img(H1 + "obj-mercurio.png", 900, 420, 360, mon, entra="cae", piso=True, mueve=[{"en": par, "dura": 1.4, "x": 1500, "y": 440, "peso": "natural"}],
           etiqueta=eti("SE VENDÍA POR SU CUENTA A PARTICULARES · SEGÚN ULLOA", par + 1.2, "abajo", hasta=qui_ - 0.2)),
       img(G3 + "obj-12-monedas.png", 360, 700, 200, ade, entra="cae", piso=True, sale=qui_ - 0.3, mueve=[{"en": ade + 0.3, "dura": 1.2, "x": 900, "y": 720, "peso": "natural"}],
           etiqueta=eti("ADELANTO A LOS MINEROS", ade + 0.6, "abajo", hasta=par - 0.2)),
       img(H1 + "obj-barras-plata.png", 480, 860, 300, qui_, entra="cae", piso=True, etiqueta=eti(["EL QUINTO REAL", "BARRAS SELLADAS · 1/5 PARA EL REY"], qui_ + 0.3, "arriba")),
       img(H + "obj-plata-pina.png", 1260, 860, 200, pin, entra="cae", piso=True, etiqueta=eti(["PLATA PIÑA", "SIN SELLAR, SIN QUINTAR"], pin + 0.3, "arriba")),
       txt(["EL REY PERDÍA DOS VECES:", "EL QUINTO REAL Y LA ALCABALA (IMPUESTO A LAS VENTAS)"], 1150, 180, 1300, dos, 30, CORAL, "imprenta")]
g5b = [fondo(H + "bg-mina-interior.png", z=-0.3),
       txt("DEUDAS DE LOS MINEROS: AÑOS SIN COBRARSE · SEGÚN ULLOA", 960, 200, 1400, deu_, 34, "papel", "imprenta", respaldo=True),
       txt(["SACABAN MINERAL DE LA ROCA QUE SOSTENÍA LA MINA", "Y TAPABAN EL HUECO CON DESMONTE"], 960, 860, 1500, roc, 32, AMARILLO, "imprenta", respaldo=True)]
sal, c5 = entrar(ex, max(0.2, W(s, 0, "rey") - 1.5), "HUANCA", (0, 960, 540, 1.0), dura=1.3)
a, b = V.respiro(s, 7)
v1 = volver(ex, a + 0.05, "HUANCA", (1420, 800, 1.55), dura=1.0)
ex.nota("MINEROS", "MINEROS DE AZOGUE", 1320, 912, 120, a + 0.7, rot=-3)
ex.flecha("F_ADEL", "CORONA", "MINEROS", "dinero", "ADELANTOS DEL TESORO", a + 1.1, de_pt=[230, 292], a_pt=[1255, 870], curva=-0.08, lado=1, escala=0.55)
ex.nota("PARTIC", "PARTICULARES", 1460, 925, 110, a + 1.6, rot=2)
ex.nota("COMERC", "COMERCIANTES DE LIMA", 1595, 912, 115, a + 2.0, rot=-2)
ex.flecha("F_DESV", "MINEROS", "PARTIC", "flujo", "AZOGUE DESVIADO", a + 2.3, lado=1, curva=0.5)
ex.flecha("F_PINA", "PARTIC", "COMERC", "flujo", "PLATA PIÑA", a + 2.9, lado=1, curva=0.5)
ex.foco("AZOGUE", a + 2.3, a + 4.0)
# el respiro del cuervo: mira a cámara (complicidad), baja al conito de plata sin sello y se lo lleva; la flecha queda, y en su punta, nada
cono = a + 3.2
ex.recorte("CONO", RC + "plata-pina-cono.png", 1540, 852, 34, cono - 0.3, cono, rot=8)
ex.piezas["CONO"]["sale"] = ex.g(cono + 1.7)
cuervo(1650, 700, [(0, "chinche-frente"), (cono + 0.3, "ladeado", {"cabecea": 1}), (cono + 1.2, "perfil", {"voltea": True, "enChinche": False}),
                   (cono + 1.7, "cono", {"voltea": True, "enChinche": False}), (cono + 2.4, "vuela-cono", {"voltea": True, "enChinche": False})],
       "respiro con acción: ladea la cabeza a cámara, baja, toma el conito de plata piña y se va volando", "relaja", 6.0,
       mueve=[{"en": cono + 1.2, "dura": 0.45, "x": 1570, "y": 880, "peso": "natural"}, {"en": cono + 2.5, "dura": 1.0, "x": 1960, "y": 420, "peso": "tenso"}])
s1, cs1 = entrar(ex, b - 1.0, "MINEROS", (1, 960, 540, 1.0), dura=0.9)
v2 = volver(ex, ent - 0.1, "MINEROS", TODO, dura=1.3)
ex.tarjeta("VEEDORES", "LOS VEEDORES DE LA MINA · CAMPUZANO, AFINO, GORDILLO", 1310, 612, 150, ent + 1.0, tam=19)
ex.flecha("F_YERNO", "VEEDORES", "MINEROS", "parentesco_negocio", "YERNO Y CONCUÑADO", ent + 1.6, lado=1, curva=0.0)
ex.tarjeta("PIRA3", "LA MINA (DEUDAS NO COBRADAS, DESCUIDO)", 905, 936, 225, ent + 2.6, chinche=None, tam=21, alinea="center", papel="#cdb68c")
ex.tarjeta("PIRA4", "CONTRABANDO", 905, 980, 270, ent + 3.4, chinche=None, tam=21, alinea="center", papel="#c2a878")
s05 = {"camara": [*sal, *v1, *s1, cam(cs1 + 1.0, 1, 10.0, 960, 560, 1.18, "solemne"), *v2],
       "sfx": [{"en": ade + 0.3, "nombre": "monedas", "volumen": 0.25}, {"en": par, "nombre": "gota", "volumen": 0.3},
               {"en": round(cono + 0.3, 2), "nombre": "tic", "volumen": 0.25}, {"en": round(cono + 1.7, 2), "nombre": "metal", "volumen": 0.25},
               {"en": round(cono + 2.4, 2), "nombre": "soplo", "volumen": 0.3}],
       "rotulos": [rot(con_, "tira", "CON PLATA PIÑA SE PAGABA EL CONTRABANDO", 0, 0, hasta=dos + 1.5),
                   rot(roc + 1.5, "tira", "PERMISOS FALSIFICADOS · SEGÚN ULLOA", 0, 0, hasta=ent - 0.3)]}
s05 = final(s, k, s05, celdas(g5a, g5b), inicio=inicio_en(2, 926, 506, 1.0), vivas=("F_VENAL",), restaurar=ent + 0.5)
ESC.append((s, "la mina del rey", s05, 3, "de «la mina da plata al rey» a «el mercurio del rey hacía plata para los particulares»"))

# ══════════ s06 · Ulloa contra la red ══════════
s, k = "s06", 6
ex.escena(k)
ex.celda = 3
vee, sol, hol, ama, sob6, pur, dej, quo, alas, loc = (W(s, 1, "veedores"), W(s, 4, "soltó"), W(s, 5, "holgado"), W(s, 7, "amat"), W(s, 8, "diez"),
                                                     W(s, 10, "purgatorio"), W(s, 11), W(s, 12), W(s, 15, "alasta"), W(s, 16))
g6a = [fondo(H + "bg-carcel.png", z=-0.3),
       {"tipo": "siluetas", "x": 760, "y": 700, "w": 520, "h": 220, "n": 4, "en": vee, "color": "#3a2e24"},
       txt(["LOS VEEDORES, PRESOS", "OCTUBRE DE 1760"], 760, 470, 600, vee + 0.3, 32, "papel", "imprenta", respaldo=True),
       medallon(RT + "medallon-silueta-mesia.png", 1450, 420, 240, sol, etiqueta=eti(["CRISTÓBAL DE MESÍA", "OIDOR DE LIMA · LOS SUELTA, 1761"], sol + 0.3))]
g6b = [mesa(),
       medallon(RT + "medallon-ulloa.png", 960, 520, 300, W(s, 5) + 0.1),  # A3: llega con la frase (después del corte desde el acta la mesa quedaba vacía 2 s)
       medallon(JUEZ, 420, 420, 240, hol, etiqueta=eti(["DIEGO DE HOLGADO", "FISCAL · LE ABRE UN JUICIO"], hol + 0.3)),
       medallon(RT + "medallon-amat.png", 1500, 420, 260, ama, etiqueta=eti(["MANUEL DE AMAT", "EL NUEVO VIRREY, 1761-1776"], ama + 0.3)),
       {"tipo": "flecha", "puntos": [[560, 470], [700, 420], [810, 500]], "en": W(s, 7, "acusaron"), "dura": 0.6, "color": CORAL, "grosor": 4},
       {"tipo": "flecha", "puntos": [[1360, 470], [1220, 420], [1110, 500]], "en": W(s, 7, "acusaron") + 0.2, "dura": 0.6, "color": CORAL, "grosor": 4},
       txt("LO ACUSAN DE LO MISMO QUE ÉL DENUNCIÓ", 960, 760, 1200, W(s, 7, "acusaron") + 0.6, 32, CORAL, "imprenta", sale=sob6 - 0.2),
       img(G3 + "obj-12-monedas.png", 1500, 760, 200, sob6, entra="cae", piso=True, etiqueta=eti("10 000 PESOS · EL SOBORNO «ACOSTUMBRADO» · SEGÚN ULLOA", sob6 + 0.3, "abajo")),
       txt("«UN PURGATORIO DE CONTINUOS DESABRIMIENTOS»", 960, 880, 1500, pur, 30, "papel", "libro", sale=dej - 0.2),
       txt("DESABRIMIENTO: DISGUSTO", 960, 940, 900, pur + 1.0, 24, "ocre", "mono", sale=dej - 0.2)]
g6c = [fondo(H + "bg-carcel.png", z=-0.3, nivel=0.6),
       img(H3 + "obj-19-carta-1852.png", 600, 560, 330, W(s, 14), entra="cae", etiqueta=eti(["LA ÚLTIMA CARTA A AMAT", "PANAMÁ · 5 DE DICIEMBRE DE 1764"], W(s, 14) + 0.3)),
       {"tipo": "recorte", "x": 860, "y": 380, "w": 150, "en": W(s, 14) + 0.5, "datos": {"src": RC + "pluma-tintero.png", "flota": 5}},
       medallon(RT + "medallon-silueta-alasta.png", 1350, 480, 280, alas, etiqueta=eti(["JUAN DE ALASTA", "SU FIADOR · PRESO POR VENGANZA"], alas + 0.3),
                apaga=[{"en": loc, "nivel": 0.35, "dura": 1.5}])]
sal, c6 = entrar(ex, 0.2, "ULLOA", (0, 960, 540, 1.0))
# vuelta 1: los veedores presos, sus protectores, y los sueltan
a, b = V.respiro(s, 4)
v1 = volver(ex, a + 0.1, "ULLOA", (1080, 560, 1.25), dura=1.0)
ex.flecha("F_PRESOS", "ULLOA_C", "VEEDORES", "castigo", "PRESOS EN 1760", a + 0.9, lado=1, curva=-0.08)
ex.foto("AGUIRRE", RT + "medallon-silueta-aguirre.png", 1078, 720, 80, a + 1.5, pie="AGUIRRE", **FOTO)
ex.flecha("F_AGUIRRE", "AGUIRRE", "VEEDORES", "proteccion", "CONTACTOS EN LA CORTE", a + 1.9, lado=1)
ex.foto("MESIA", RT + "medallon-silueta-mesia.png", 1200, 720, 80, a + 2.6, pie="MESÍA", **FOTO)
ex.flecha("F_MESIA", "MESIA", "VEEDORES", "proteccion", "LOS SUELTA EN 1761", a + 3.0, lado=-1, curva=-0.2)
ex.tachar_flecha("F_PRESOS", a + 3.8)
sa1, ca1 = entrar(ex, a + 4.2, "ACTA_ULLOA", (4, 960, 540, 1.0), dura=0.8, cuanto=1.0)
ex.campo("ACTA_ULLOA", 1, "EN HUANCAVELICA DENUNCIÓ AL INTERINO VEGA, PROHIBIÓ LOS REGALOS DE LOS MINEROS AL GOBERNADOR Y ENCARCELÓ A LOS VEEDORES (1760)", ca1 + 0.1)
ENF1 = "AL INTERINO VEGA · A LOS VEEDORES · AL CLÉRIGO AGUIRRE · AL OIDOR MESÍA"
ex.campo("ACTA_ULLOA", 2, ENF1, ca1 + 1.6)
s1 = (corte(b - 0.05, 1, 960, 540, 1.0),)   # del acta, corte seco a Holgado (la voz sigue)
# vuelta 2: Holgado y Amat lo acusan; el soborno que no pagó
a, b = V.respiro(s, 9)
v2 = volver(ex, a + 0.1, "ULLOA", (780, 470, 1.35), dura=1.0)
ex.foto("HOLGADO", JUEZ, 520, 448, 80, a + 0.9, pie="HOLGADO", **FOTO)
ex.foto("AMAT", RT + "medallon-amat.png", 905, 548, 100, a + 1.2, pie="AMAT", **FOTO)
ex.flecha("F_HOLG", "HOLGADO", "ULLOA", "denuncia", "LO ACUSA DE LO MISMO", a + 1.6, lado=1, curva=0.2)
ex.flecha("F_AMAT_INV", "AMAT", "ULLOA", "denuncia", "NUEVAS INVESTIGACIONES", a + 2.3, lado=1, curva=0.15, a_pt=[742, 320])
ex.flecha("F_SOB_NEG", "ULLOA", "AMAT", "dinero", "SOBORNO NEGADO: 10 000", a + 3.1, lado=-1, curva=0.12, estado="no_paso", de_pt=[742, 360])
ex.flecha("F_VENAL_A", "ULLOA_C", "AMAT", "denuncia", "VIRREY VENAL", a + 3.8, lado=-1, curva=-0.1)
ACTA_AMAT = dict(ENC, foto=foto_acta(RT + "medallon-amat.png"), densa=True, cps=60, entra=-1, nombre=campo("NOMBRE"), cargo=campo("CARGO Y AÑOS"),
                 filas=[campo("QUÉ HIZO"), campo("CUÁNTO"), campo("LO DENUNCIÓ"), campo("A QUIÉN PERJUDICÓ"), campo("LO QUE SIGUIÓ"), campo("FUENTE")])
ex.acta("ACTA_AMAT", 905, 715, 220, a + 4.4, ACTA_AMAT)
sa2, ca2 = entrar(ex, a + 4.9, "ACTA_ULLOA", (4, 960, 540, 1.0), dura=0.8, cuanto=1.0)
ENF2 = ENF1 + " · AL FISCAL HOLGADO · AL VIRREY AMAT"
ex.campo("ACTA_ULLOA", 2, ENF2, ca2 + 0.1 - len(ENF1) / 55)
ex.campo("ACTA_ULLOA", 3, "SE NEGÓ A PAGARLE AL VIRREY UN SOBORNO DE 10 000 PESOS, SEGÚN ULLOA", ca2 + 0.9)
ex.campo("ACTA_ULLOA", 4, "EL FISCAL HOLGADO Y EL VIRREY AMAT, DE «LOS MISMOS DELITOS DE CORRUPCIÓN QUE ÉL HABÍA DENUNCIADO»", ca2 + 2.4)
s2 = (corte(b - 0.05, 1, 960, 540, 1.0),)
# vuelta 3 (cola, después de la quietud de Alasta): Alasta, la última carta, el resto del acta y las dos tarjetas del debate
v3a = FIN(s, 16) + 0.6
v3 = volver(ex, v3a, "ULLOA", (700, 560, 1.3), dura=1.0)
ex.foto("ALASTA", RT + "medallon-silueta-alasta.png", 520, 720, 80, v3a + 0.9, pie="ALASTA", **FOTO)
ex.flecha("F_FIADOR", "ALASTA", "ACTA_ULLOA", "parentesco_negocio", "SU FIADOR", v3a + 1.3, lado=1, curva=0.0)
ex.flecha("F_VENGANZA", "AMAT", "ALASTA", "castigo", "PRESO EN VENGANZA", v3a + 2.0, lado=1, curva=0.25)
ex.sello("ALASTA", "PRESO (POR AYUDAR A ULLOA)", "tinta", v3a + 2.8, y=0.6, ancho=120, mudo=True)
ex.flecha("F_CARTA", "ULLOA", "AMAT", "denuncia", "ÚLTIMA CARTA, 1764", v3a + 3.3, lado=1, curva=-0.32, de_pt=[720, 378], a_pt=[870, 480])
sa3, ca3 = entrar(ex, v3a + 4.0, "ACTA_ULLOA", (4, 960, 540, 1.0), dura=0.8, cuanto=1.0)
ex.campo("ACTA_ULLOA", 5, "A ÉL: SUS ENEMIGOS «MINARON POR COMPLETO» SU AUTORIDAD · A SU FIADOR, JUAN DE ALASTA: PRESO EN VENGANZA", ca3 + 0.1)
ex.campo("ACTA_ULLOA", 6, "PIDIÓ UNA Y OTRA VEZ QUE LO RELEVARAN · EN 1764 DEJÓ EL PERÚ: LO MANDARON A CUBA Y DESPUÉS A LUISIANA", ca3 + 2.2)
ex.campo("ACTA_ULLOA", 8, "Q, PP. 59-62, 72, 84-90", ca3 + 4.0)
v3b = volver(ex, ca3 + 4.8, "ACTA_ULLOA", (560, 650, 1.35), dura=1.0, cuanto=1.0)
# R1 (las dos tarjetas del debate de los historiadores) sale en el A3: no hay un lugar del tablero junto a Ulloa que no tape otra pieza
# (guion v3, ESC 6: «si el respiro no se corta, salen»). Ver revision_A3_2026-12-01.md.
cuervo(452, 300, [(0, "chinche-frente")], "posado y quieto: la escena del clímax no tiene cameo (Alasta, la cárcel)")
s06 = {"camara": [*sal, *v1, *sa1, *s1, *v2, *sa2, *s2, cam(W(s, 14) - 0.4, 2, 1.4), *v3, *sa3, *v3b],
       "sfx": [{"en": vee, "nombre": "golpe", "volumen": 0.25}, {"en": sob6 + 0.3, "nombre": "monedas", "volumen": 0.25}],
       "rotulos": [rot(dej, "ficha", ["1764", "ULLOA DEJA EL PERÚ"], 0, 0, hasta=quo - 0.4)]}
s06 = final(s, k, s06, celdas(g6a, g6b, g6c) + grande(["«Ulloa se enfrentó a un bastión de intereses corruptos,", "coludidos con las más altas autoridades coloniales,", "y perdió»"],
                                                        quo, W(s, 14) - 0.3, size=44, pie="Q, pp. 83-84"),
            actas=[("ACTA_ULLOA", 4)], inicio=inicio_en(3, 926, 506, 1.0))
EXTRA[s] = {"beats": {"sil_desde": round(FIN(s, 13) + 0.05, 2), "sil_hasta": round(W(s, 14) - 0.1, 2)}}
ESC.append((s, "Ulloa contra la red", s06, 5, "de «llega el honesto y gana el juicio» a «al honesto lo acusan de lo mismo, y pierde»"))

# ══════════ s07 · la rebelión y la reforma ══════════
s, k = "s07", 7
ex.escena(k)
ex.celda = 3
are, cop, ren, reb, tup, deb, eje, abo7, int_, rec, des, dur = (W(s, 1, "areche"), W(s, 2, "copia"), W(s, 3, "rentas"), W(s, 4, "rebelión"), W(s, 5, "condorcanqui"),
                                                               W(s, 7, "pedía"), W(s, 9), W(s, 10, "abolió"), W(s, 11, "intendencias"), W(s, 12), W(s, 13, "despótica"), W(s, 14))
cop_l = libro("manuscrito", 1000, 560, 340, cop, ["«DEL USO", "DEL SR. DR. D.", "JOSÉ ANTONIO", "DE ARECHE»"], "COPIA DE ARECHE", entra="der")
cop_l["recreacion"] = True
g7a = [mesa(),
       medallon(RT + "medallon-silueta-areche.png", 420, 440, 260, are, etiqueta=eti(["JOSÉ ANTONIO DE ARECHE", "VISITADOR · UN ENVIADO DE MADRID, 1777"], are + 0.3)),
       cop_l,
       txt("LA META: MÁS RENTAS PARA LA CORONA", 1450, 860, 800, ren, 30, AMARILLO, "imprenta")]
DEM = [("CORREGIDOR", W(s, 7, "corregidor"), True), ("REPARTO", W(s, 7, "reparto"), True), ("TRIBUTO", W(s, 7, "tributo"), False), ("MITA", W(s, 7, "mita"), False)]
g7b = [*vivo(H + "cuzco-1780.png", cielo=H1 + "capas/cielo-andino.png", aves=(2, 150, 150, 14, 18)),
       medallon(CACIQUE, 1480, 380, 300, tup, etiqueta=eti(["JOSÉ GABRIEL CONDORCANQUI", "TÚPAC AMARU II · CACIQUE DE TINTA, CUZCO"], tup + 0.3), z=0.05,
                apaga=[{"en": eje, "nivel": 0.3, "dura": 1.2}])]
for i, (n, en, _) in enumerate(DEM):
    g7b.append({"tipo": "caja", "x": 330 + i * 340, "y": 860, "w": 300, "h": 90, "color": "#2b2018", "en": en, "entra": "cae", "dura": 0.35, "z": 0.1,
                "hijos": [txt(n, 150, 45, 280, en + 0.1, 32, "papel", "imprenta")]})
g7c = [mesa()]
for i, (n, _, abolido) in enumerate(DEM):
    g7c.append({"tipo": "caja", "x": 330 + i * 340, "y": 300, "w": 300, "h": 90, "color": "#2b2018", "en": abo7 - 1.0, "entra": "aparece", "dura": 0.3,
                "hijos": [txt(n, 150, 45, 280, abo7 - 1.0, 32, "papel", "imprenta", **({"tacha": abo7 + 0.6 + 0.4 * i} if abolido else {}))]})
g7c += [txt("1784: LA CORONA ABOLIÓ DOS DE LAS COSAS QUE PEDÍA", 960, 450, 1500, abo7 + 0.3, 32, AMARILLO, "imprenta"),
        medallon(VIRREY, 520, 700, 220, int_, etiqueta=eti(["EL INTENDENTE", "MANEJA LAS RENTAS SIN EL VIRREY"], int_ + 0.3)),
        txt("AL PRINCIPIO, LA RECAUDACIÓN CRECIÓ", 1300, 660, 900, rec, 30, "papel", "imprenta"),
        txt(["«LA MISMA AUTORIDAD DESPÓTICA", "QUE LOS CORREGIDORES» · Q, p. 117"], 1300, 780, 900, des, 30, CORAL, "imprenta")]
sal, c7 = entrar(ex, max(0.2, are - 1.7), "DISCURSO", (0, 960, 540, 1.0), dura=1.5)
# en el corcho, con la voz: «en la tradición de Guamán Poma»
vt = W(s, 8) + 0.3   # con «Para Quiroz, era otro reformador…»: hasta «en la tradición de Guamán Poma» hay ~5 s de voz
vv = volver(ex, vt, "GUAMAN", (1450, 600, 1.5), dura=0.9)
ex.imagen("TUPAC", P5 + "siluetas/silueta-tupac-amaru-de-pie.png", 1595, 612, 58, vt + 1.0, 1339 / 437, chinche=("crema", 0, None))
ex.cartulina("TUPAC_C", "TÚPAC AMARU II", "JOSÉ GABRIEL CONDORCANQUI · CACIQUE DE TINTA, 1780", 1592, 772, 120, vt + 1.2, variante="b")
ex.flecha("F_TRAD", "GUAMAN", "TUPAC", "denuncia", "LA MISMA TRADICIÓN", vt + 1.4, lado=-1, curva=0.2)
ex.flecha("F_ABOLIR", "TUPAC", "CORREG", "denuncia", "ABOLIR CORREGIDOR", vt + 2.1, lado=-1, curva=0.15, a_pt=[1495, 318])
ex.foco("ULLOA", vt + 1.4, vt + 4.5)
ex.foco("GUAMAN", vt + 1.4, vt + 4.5)
se, cse = entrar(ex, FIN(s, 8) - 0.6, "TUPAC", (1, 1000, 560, 1.14), dura=0.75)
# vuelta final, después de «llamaron a Madrid a su sucesor»
v0 = FIN(s, 14) + 0.3
vf = volver(ex, v0, "TUPAC", (900, 300, 1.0), dura=1.1)
ex.foto("ARECHE", RT + "medallon-silueta-areche.png", 520, 120, 80, v0 + 1.2, pie="ARECHE", **FOTO)
ex.flecha("F_ARECHE", "CORONA", "ARECHE", "cargo", "VISITADOR, 1777", v0 + 1.6, de_pt=[292, 210], lado=-1)
ex.flecha("F_COPIA", "ULLOA", "ARECHE", "denuncia", "COPIA DEL «DISCURSO»", v0 + 2.3, lado=-1, curva=0.15)
ex.flecha("F_ABOLIDO", "CORONA", "CORREG", "castigo", "CARGO ABOLIDO, 1784", v0 + 3.4, de_pt=[292, 210], a_pt=[1300, 262], lado=1)
ex.tacha("CORREG", v0 + 4.0)
ex.cartulina("INTEND", "INTENDENTES Y SUBDELEGADOS", "1784", 1440, 300, 170, v0 + 4.7)
ex.flecha("F_INTEND", "CORONA", "INTEND", "cargo", "INTENDENCIAS, 1784", v0 + 5.2, de_pt=[292, 250], a_pt=[1350, 330], curva=0.1, lado=-1, escala=0.5)
ex.flecha("F_SIGUIO", "INTEND", "INDIOS", "flujo", "EL REPARTO SIGUIÓ", v0 + 5.9, lado=1, curva=-0.3)
ex.tarjeta("ESCOBEDO", "JORGE ESCOBEDO · VISITADOR, 1781-1787", 650, 100, 130, v0 + 6.9, tam=19)
ex.flecha("F_ESCOB", "CORONA", "ESCOBEDO", "cargo", "LLAMADO A MADRID", v0 + 7.4, de_pt=[260, 165], a_pt=[585, 70], lado=-1, escala=0.5)
ex.sello("TUPAC_C", "EJECUTADO", "tinta", v0 + 8.4, y=0.6, ancho=100, mudo=True)
cuervo(780, 190, [(0, "chinche-frente")], "posado junto a la pregunta, lejos de Túpac Amaru II; quieto (rebelión y ejecución: sin reacción)")
s07 = {"camara": [*sal, cam(c7 + 0.05, 0, 13.0, 960, 540, 1.04, "solemne"), cam(reb - 0.6, 1, 1.4), cam(reb + 1.0, 1, 10.0, 1000, 560, 1.14, "solemne"),
                  *vv, *se, cam(abo7 - 1.2, 2, 1.4), *vf, cam_corcho(v0 + 4.4, 3, 1100, 300, 1.25, 1.2, "pesado"),
                  cam_corcho(v0 + 6.6, 3, 926, 380, 1.1, 1.2, "solemne")],
       "sfx": [{"en": en + 0.3, "nombre": "golpe", "volumen": 0.2} for _, en, _ in DEM] + [{"en": abo7 + 0.6, "nombre": "lapiz", "volumen": 0.3}],
       "rotulos": [rot(reb, "ficha", ["1780", "UNA GRAN REBELIÓN"], 0, 0, hasta=tup - 0.2),
                   rot(eje, "tira", "FUE APRESADO Y EJECUTADO", 0, 0, hasta=abo7 - 1.2),
                   rot(dur, "tira", "ARECHE SE FUE IMPOPULAR · LLAMARON A MADRID A SU SUCESOR", 0, 0, hasta=v0 - 0.1)]}
s07 = final(s, k, s07, celdas(g7a, g7b, g7c), inicio=inicio_en(3, 560, 860, 1.55))
ESC.append((s, "la rebelión y la reforma", s07, 4, "de «la Corona reforma» a «reforma después de una rebelión, y los nuevos funcionarios hacen lo mismo»"))

# ══════════ s08 · residencias que no castigaban ══════════
s, k = "s08", 8
ex.escena(k)
ex.celda = 0
# celda 1: el derrumbe de 1786 (por programación sobre la galería del A1: 0 créditos; guion v3, ESC 8, camino a)
der = W(s, 12, "abajo")
DER = [P5 + f"derrumbe-{n}.png" for n in ("1-intacta", "2-cede", "3-polvo", "4-escombro")]


def cuadro_der(i, en, entra="corte", dura=0.3):
    return {"tipo": "imagen", "src": DER[i], "x": 960, "y": 540, "w": 2040, "en": en, "id": "fondo", "sombra": False, "entra": entra, "dura": dura,
            "apaga": [{"en": 0, "nivel": 0.82, "dura": 0.01}]}


# recursos_A3.md: 1 → 2 corte seco, 2 → 3 fundido corto, 3 → 4 fundido lento (el polvo se asienta); sin personas
g8d = [cuadro_der(0, 0), cuadro_der(1, der - 0.25), cuadro_der(2, der + 0.15, "aparece", 0.25), cuadro_der(3, der + 1.0, "aparece", 1.6),
       {"tipo": "particulas", "x": 1000, "y": 600, "w": 1100, "h": 380, "n": 70, "vel": 5, "size": 4, "estela": 0, "color": "#bfae94", "en": der + 0.4,
        "dura": 0.6, "peso": "ligero", "opacidad": 0.4, "semilla": 86, "apaga": [{"en": der + 2.0, "nivel": 0.4, "dura": 1.4}]}]
pro, abs_, vir8, ama8 = W(s, 1, "ineficacia"), W(s, 2), W(s, 3), W(s, 4, "amat")
ex.flecha("F_ABSUELVE", "JUECES", "CORREG", "proteccion", "ABSUELVE O REPRENDE", pro, lado=-1, curva=0.25, de_pt=[1520, 140], a_pt=[1480, 200])
ex.tarjeta("INEFICACIA", ["«DE PROMINENTE INEFICACIA»", "«ABSUELTOS O REPRENDIDOS LEVEMENTE»"], 1240, 150, 170, abs_ + 0.4, pie="Q, P. 69", tam=17)
ex.foto("GUIRIOR", VIRREY, 395, 720, 82, vir8 + 0.4, pie="GUIRIOR", **FOTO)
ex.flecha("F_GUIRIOR", "JUECES", "GUIRIOR", "castigo", "JUEZ: «BUEN VIRREY»", vir8 + 0.9, lado=1, curva=-0.05, a_pt=[440, 668], escala=0.55)
ex.tachar_flecha("F_GUIRIOR", vir8 + 2.0)
ex.sello("GUIRIOR", "ABSUELTO", "azul", vir8 + 2.4, y=0.56, ancho=86)
ex.cartulina("PEZ_C", "JOAQUÍN DE LA PEZUELA", "VIRREY, 1816-1821", 200, 892, 150, vir8 + 1.2, variante="b")
ex.apaga("PEZ_C", vir8 + 1.25, 0.4, 0.8)
for pid in ("CASTELL", "GUIRIOR"):
    ex.foco(pid, vir8 + 0.6, vir8 + 4.0)
# el acta de Amat, campo por campo con la voz (la cámara entra y se queda)
sA, cA = entrar(ex, ama8 - 0.9, "ACTA_AMAT", (2, 960, 540, 1.0), dura=0.8, cuanto=1.0)
ex.campo("ACTA_AMAT", "nombre", "MANUEL DE AMAT Y JUNYENT", ama8 + 0.1)
ex.campo("ACTA_AMAT", "cargo", "VIRREY DEL PERÚ · 1761-1776", ama8 + 0.6)
ex.campo("ACTA_AMAT", 0, "«MÚLTIPLES CORRUPTELAS»: DEL FRAUDE DE ALTO VUELO A LA APROPIACIÓN DE JOYAS Y PROPIEDADES", W(s, 4, "corruptelas"))
ex.piezas["ACTA_AMAT"]["datos"]["filas"][1]["nota"] = "SOBORNO QUE PEDÍA AL GOBERNADOR: 10 000 PESOS, SEGÚN ULLOA"
ex.campo("ACTA_AMAT", 1, "PREMIO ESTIMADO: 0,3 MILLONES DE PESOS AL AÑO (CUADRO 1.1) · UNO DE LOS TRES VIRREYES QUE MÁS AMASARON", W(s, 5, "fraude"))
ex.piezas["ACTA_AMAT"]["datos"]["foto"]["exagera"] = {"en": ex.g(V.respiro(s, 5)[0] + 0.1), "nivel": 3, "lentes": 1, "ojos": [0.5, 0.36], "cuello": [0.5, -0.12]}
ex.exagera("AMAT", V.respiro(s, 5)[0] + 0.1, 3, lentes=1, ojos=[0.5, 0.36], cuello=[0.5, -0.12])
ex.campo("ACTA_AMAT", 4, "LE EXIGIERON FIADORES POR 100 000 PESOS PARA RESPONDER A LOS JUICIOS · SU RESIDENCIA, DE 1777, OCUPA 121 PIEZAS DE ARCHIVO · SENTENCIA: NO CONSTA EN EL LIBRO",
         W(s, 6, "fiadores"))
ex.foco("ALASTA", W(s, 6, "fiadores"), W(s, 6, "fiadores") + 1.0)
ex.campo("ACTA_AMAT", 2, "ULLOA, COMO VIRREY VENAL · NOBLES Y MERCADERES DE LIMA: DEMANDAS POR MÁS DE 750 000 PESOS", W(s, 7, "demandaron"))
ex.campo("ACTA_AMAT", 3, "ANTONIO DE ULLOA · JUAN DE ALASTA · LOS NOBLES Y MERCADERES QUE LO DEMANDARON", FIN(s, 7) + 0.2)
ter = W(s, 8, "terminó")
ex.sello("ACTA_AMAT", "SIN PENA REGISTRADA", "apagado", ter + 0.3)
ex.campo("ACTA_AMAT", 5, "Q, PP. 88, 90, 106-109, 123-124", ter + 0.6)
a, b = V.respiro(s, 8)
vA = volver(ex, a + 0.3, "ACTA_AMAT", (880, 640, 1.35), dura=1.0, cuanto=1.0)
ex.nota("DEMANDANTES", "NOBLES Y MERCADERES DE LIMA", 1060, 860, 110, a + 1.1, rot=-3)
ex.flecha("F_DEMANDAS", "DEMANDANTES", "ACTA_AMAT", "deuda", "DEMANDAS: +750 000", a + 1.5, lado=1)
ex.flecha("F_SENT", "CORONA", "AMAT", "castigo", "SENTENCIA: NO CONSTA", a + 2.2, de_pt=[292, 280], a_pt=[852, 520], curva=0.06, lado=-1, escala=0.5)
ex.tachar_flecha("F_SENT", a + 3.2)
ex.recorte("LUPA", RC + "lupa.png", 1010, 640, 80, a + 3.0, a + 3.8, rot=-10)
cuervo(780, 190, [(0, "chinche-frente"), (a + 3.9, "ladeado", {"cabecea": 1}), (a + 4.6, "chinche-frente")],
       "mira a cámara después del sello SIN PENA REGISTRADA de Amat", "potencia la ironía (lejos del derrumbe y de Túpac Amaru II)")
ex.tarjeta("NOJUEZ", ["«LA FALTA DE SENTENCIAS CONDENATORIAS NO IMPLICA QUE NO HAYA HABIDO CORRUPCIÓN»"], 1080, 715, 150, W(s, 9) + 0.5, pie="Q, P. 43", tam=17)
cv = W(s, 10, "castigos")
vc = cam_corcho(cv, 0, 1350, 700, 1.25, 1.4, "pesado")
ex.nota("EMPLEADOS", "TRES EMPLEADOS DE LA MINA · MARROQUÍN, SÁNCHEZ TAGEL, GARCÍA", 1320, 770, 130, W(s, 11, "presos"), rot=3)
ex.flecha("F_EMPL", "INTEND", "EMPLEADOS", "castigo", "PRESOS Y SIN BIENES", W(s, 11, "presos") + 0.5, lado=-1, curva=0.12, de_pt=[1390, 345], a_pt=[1330, 700])
ex.sello("EMPLEADOS", "PRESOS Y SIN BIENES", "tinta", W(s, 11, "bienes"), y=0.7, ancho=118, mudo=True)
ex.tarjeta("OFICIAL", "UN OFICIAL DEL CONSULADO · 1711", 1600, 790, 110, W(s, 11, "bienes") + 0.4, tam=18)
ex.flecha("F_OFICIAL", "CORONA", "OFICIAL", "castigo", "PERDIÓ SU PUESTO", FIN(s, 11) + 0.2, de_pt=[292, 300], a_pt=[1545, 760], curva=-0.2, lado=1, escala=0.5)
ex.foco("ALASTA", W(s, 10, "castigos"), FIN(s, 11) + 1.0)
# respiro: el acta de Vega, llena en silencio (el contraste: los empleados presos, el interino de las cuentas sin pena)
a, b = V.respiro(s, 11)
sV, cV = entrar(ex, a + 0.6, "ACTA_VEGA", (3, 960, 540, 1.0), dura=0.8, cuanto=1.0)
ex.piezas["ACTA_VEGA"]["datos"].update({"densa": True, "cps": 70})
ex.piezas["ACTA_VEGA"]["datos"]["filas"] = [{"etiqueta": e, "valor": "", "en": 0} for e in ("QUÉ HIZO", "CUÁNTO", "LO DENUNCIÓ", "A QUIÉN PERJUDICÓ", "LO QUE SIGUIÓ", "FUENTE")]
ex.campo("ACTA_VEGA", "nombre", "PABLO DE LA VEGA Y BÁRCENA", cV + 0.1)
ex.campo("ACTA_VEGA", "cargo", "GOBERNADOR INTERINO DE HUANCAVELICA · 1755-1758", cV + 0.5)
ex.campo("ACTA_VEGA", 0, "NO ENTREGÓ LAS CUENTAS DEL TESORO, DE LOS MINEROS Y DEL AZOGUE", cV + 1.2)
ex.campo("ACTA_VEGA", 1, "MÁS DE 30 000 PESOS AL AÑO, SEGÚN ULLOA: MÁS DE 150 VECES EL SUELDO DE UN TRABAJADOR LIBRE DE LA MINA (CÁLCULO NUESTRO)", cV + 2.2)
ex.campo("ACTA_VEGA", 2, "ANTONIO DE ULLOA", cV + 3.8)
ex.campo("ACTA_VEGA", 3, "LA CORONA Y SU REAL HACIENDA", cV + 4.2)
ex.campo("ACTA_VEGA", 4, "UNA ORDEN PARA SACARLO; NINGUNA PENA EN EL LIBRO", cV + 4.8)
ex.campo("ACTA_VEGA", 5, "Q, P. 84; P. 85 Y N. 59; P. 87", cV + 5.6)
ex.sello("ACTA_VEGA", "SIN PENA REGISTRADA", "apagado", cV + 6.2)
vV = volver(ex, cV + 7.6, "ACTA_VEGA", (1150, 520, 1.4), dura=0.9, cuanto=1.0)
ex.flecha("F_SACARLO", "ULLOA_C", "VEGA_C", "castigo", "ORDEN DE SACARLO", cV + 8.6, lado=1, curva=0.22)
ex.sello("VEEDORES", "SIN PENA REGISTRADA", "apagado", cV + 9.4, y=0.75, ancho=135)
# el derrumbe: la única salida del corcho en esta escena
sD, cD = entrar(ex, W(s, 12) - 0.9, "HUANCA", (1, 960, 540, 1.0), dura=0.9)
a, b = V.respiro(s, 12)
vD = volver(ex, W(s, 13) - 0.15, "HUANCA", (980, 400, 1.5), dura=1.0)
ex.foto("MINERO", P5 + "medallon-silueta-viejo-minero.png", 1040, 440, 72, W(s, 13, "minero") + 0.4, pie="UN MINERO", origen=1024, recorte={"cx": 0.5, "cy": 0.44, "ancho": 0.52})
ex.tarjeta("CITA_MINERO", ["«DESDE LA ENTREGA [DE LA MINA] DEL SEÑOR [ANTONIO DE] ULLOA, ASEGURABAN TODOS DEBÍA CAERSE O SENTARSE AQUELLA PARTE DE LA MINA»",
                           "SENTARSE: HUNDIRSE"], 1020, 570, 180, W(s, 13, "entregó"), pie="DEMANDA DE 1791 · Q, P. 118, N. 142", tam=15)
ex.hilo("H_MIN_H", "MINERO", "HUANCA", FIN(s, 13) + 0.2)
ex.hilo("H_MIN_U", "CITA_MINERO", "ULLOA_C", FIN(s, 13) + 0.8)
ex.campo("ACTA_ULLOA", 7, "SENTENCIA DE SU RESIDENCIA: NO CONSTA EN EL LIBRO", W(s, 15, "perdió"))
vP = cam_corcho(W(s, 14) - 0.2, 0, 926, 160, 1.6, 1.3, "pesado")
ven = W(s, 16, "pesar")
abre8 = cam_corcho(FIN(s, 16) + 1.4, 0, *TODO[:2], 1.0, 1.8, "solemne")
s08 = {"camara": [*sA, *vA, vc, *sV, *vV, *sD, *vD, vP, abre8],
       "sfx": [{"en": round(der + 0.45, 2), "nombre": "grava", "volumen": 0.45}, {"en": round(der + 1.6, 2), "nombre": "gota", "volumen": 0.25}],
       "rotulos": [rot(vir8 + 1.0, "tira", "PENA POR CORRUPCIÓN EN SU RESIDENCIA: NINGUNA EN EL LIBRO", 0, 0, hasta=ama8 - 1.0),
                   rot(W(s, 12) + 0.2, "ficha", ["1786 · SE DERRUMBA UNA PARTE DE LA MINA", "DE SANTA BÁRBARA, EN HUANCAVELICA"], 0, 0, hasta=W(s, 13) - 0.3),
                   rot(W(s, 16, "alfonso"), "ficha", ["ALFONSO W. QUIROZ · HISTORIADOR", "HISTORIA DE LA CORRUPCIÓN EN EL PERÚ (2013)"], 0, 0, hasta=FIN(s, 16) + 1.2)]}
s08 = final(s, k, s08, celdas([], g8d), actas=[("ACTA_AMAT", 2), ("ACTA_VEGA", 3)],
            extra_capas=[*grande(["«A pesar de serios intentos por efectuar reformas,", "la corrupción profundamente arraigada venció»"], ven, FIN(s, 16) + 1.2,
                                 size=48, pie="Q, p. 126"),
                         quiroz_carril(W(s, 16, "alfonso"), FIN(s, 16) + 1.2)],
            inicio=inicio_en(0, 1450, 200, 1.6), vivas=("F_DEN_VEGA",), restaurar=FIN(s, 16) + 1.4)
ESC.append((s, "residencias que no castigaban", s08, 3,
            "de «había juicios» a «los juicios no castigaban: el virrey que acusó a Ulloa queda sin pena registrada, los castigos caen abajo y la mina que Ulloa entregó se viene abajo»"))

# ══════════ s09 · la cuenta de la colonia ══════════
s, k = "s09", 9
ex.escena(k)
ex.celda = 1
sum_, gas, pbi, pro9, tres9, dos9, die, cin = (W(s, 1, "suma"), W(s, 2, "gastaba"), W(s, 3, "pbi"), W(s, 4, "provisional"), W(s, 5, "tres"), W(s, 6, "dos"), W(s, 7, "diez mil"), W(s, 8))
LIS = [("EL PREMIO DEL VIRREY", W(s, 1, "premio")), ("LO QUE SACABAN LOS CARGOS", W(s, 1, "cargos")), ("LAS DEUDAS SIN COBRAR", W(s, 1, "deudas")),
       ("LOS IMPUESTOS PERDIDOS POR EL CONTRABANDO", W(s, 1, "impuestos"))]
hoja = {"tipo": "caja", "x": 960, "y": 540, "w": 1400, "h": 800, "color": "#e9dfc8", "en": 0.2, "entra": "abajo", "dura": 0.7, "peso": "pesado", "sombra": True,
        "sale": tres9 - 0.4, "hijos": [txt("LA CUENTA DE QUIROZ", 380, 70, 600, W(s, 0, "cuenta"), 40, "tinta", "imprenta", alinea="izquierda")]}
for i, (n, en) in enumerate(LIS):
    hoja["hijos"].append(txt(f"+ {n}", 120 + 520, 170 + i * 62, 1040, en, 30, "tinta", "imprenta", alinea="izquierda"))
hoja["hijos"] += [{"tipo": "caja", "x": 700, "y": 430, "w": 1100, "h": 3, "color": "tinta", "en": gas - 0.2, "entra": "izq", "dura": 0.5},
                  txt("÷ LO QUE GASTABA EL VIRREINATO", 640, 490, 1040, gas, 32, "rojo", "imprenta", alinea="izquierda"),
                  txt("÷ EL PBI, ESTIMADO DESDE LA PLATA", 640, 560, 1040, pbi, 32, "rojo", "imprenta", alinea="izquierda"),
                  txt("«PROVISIONALMENTE» · «DE MODO CONSERVADOR» · Q, p. 122", 700, 680, 1100, pro9, 26, "#6b4a2e", "mono")]
g9 = [mesa(), hoja,
      txt("DE CADA 10 PESOS DEL GASTO", 960, 230, 1400, tres9, 40, "papel", "imprenta"),
      *monedas_fila(430, tres9 + 0.2, 10, rojas=(0, 1, 2), cuando_rojas=tres9 + 1.4),
      *[{"tipo": "caja", "x": 330 + i * 140, "y": 525, "w": 110, "h": 8, "color": "#c9a24f", "en": tres9 + 2.4 + 0.08 * i, "entra": "izq", "dura": 0.3} for i in (3, 4, 5)],
      txt("ENTRE 3 Y 6 · SEGÚN LA DÉCADA", 960, 600, 1200, tres9 + 2.2, 34, AMARILLO, "imprenta"),
      txt("≈ 2 MILLONES DE PESOS AL AÑO", 960, 730, 1200, dos9, 44, AMARILLO, "titulo"),
      {"tipo": "siluetas", "x": 960, "y": 880, "w": 1300, "h": 120, "n": 20, "en": die, "color": "#cdb58a"},
      txt("= EL SUELDO DE UN AÑO DE 10 000 TRABAJADORES LIBRES DE LA MINA · CUENTA NUESTRA", 960, 975, 1600, die + 0.3, 26, "papel", "imprenta", sale=cin - 0.2)]
sal, c9 = entrar(ex, W(s, 0, "cuenta") - 0.2, "PIRA2", (0, 960, 540, 1.0), dura=1.1)
ent9 = W(s, 9)
v9 = volver(ex, ent9 - 0.1, "PIRA2", (950, 820, 1.5), dura=1.1)
ex.tarjeta("PLIEGO", ["1750-59: 59 %  ·  1760-69: 55 %", "1770-79: 43 %  ·  1780-89: 38 %", "1790-99: 28 %  ·  1800-09: 33 %", "1810-19: 41 %"], 1210, 905, 175,
           ent9 + 1.0, titulo="% DEL GASTO DEL VIRREINATO", pie="Q, CUADRO 1.2, P. 125", tam=16, tamTitulo=18, rot=-2)
ex.recorte("MONEDA1", RC + "moneda-plata.png", 1310, 835, 54, ent9 + 1.8, ent9 + 2.4, rot=8)
cuervo(780, 190, [(0, "chinche-frente")], "posado, quieto: los números se leen solos")
s09 = {"camara": [cam_corcho(0.3, 1, *TODO[:2], 1.0, 0.5, "natural"), *sal, *v9],
       "sfx": [{"en": tres9 + 0.3, "nombre": "monedas", "volumen": 0.2}],
       "rotulos": [rot(W(s, 0, "quiroz"), "ficha", ["ALFONSO W. QUIROZ", "SACÓ LA CUENTA"], 0, 0, hasta=W(s, 1) - 0.2),
                   rot(cin, "tira", ["FRENTE A TODA LA ECONOMÍA: ENTRE 2 Y 5 DE CADA 100", "Q, CUADROS 1.1 Y 1.2"], 0, 0, hasta=ent9 - 0.3)]}
s09 = final(s, k, s09, celdas(g9), extra_capas=[quiroz_carril(W(s, 0, "quiroz"), W(s, 1) - 0.2)], inicio=inicio_en(1, *TODO))
ESC.append((s, "la cuenta de la colonia", s09, 3, "de «se robaba» a «costaba el equivalente a entre tres y seis de cada diez pesos que gastaba el virreinato»"))

# ══════════ s10 · lo que hereda la república ══════════
s, k = "s10", 10
ex.escena(k)
ex.celda = 1
pez, ser, cre, cau, lon, ing, deb10, ent10, pro10 = (W(s, 1, "pezuela"), W(s, 2, "serna"), W(s, 3, "crédito"), W(s, 5, "caudillos"), W(s, 6, "londres"), W(s, 7, "inglés"),
                                                    W(s, 8, "debía"), W(s, 9), W(s, 10))
nl = libro("londres", 520, 800, 300, lon, ["NOTICIAS", "SECRETAS", "DE AMÉRICA"], "LONDRES · 1826 · EDITOR: DAVID BARRY", entra="cae",
           etiqueta=eti("UN COMERCIANTE INGLÉS LO PUBLICA", ing, "der"))
nl["recreacion"] = True
g10 = [mesa(),
       {"tipo": "regla", "x": 960, "y": 150, "w": 1500, "h": 110, "anios": [1810, 1830], "en": pez - 0.3, "dura": 1.5,
        "marcas": [{"anio": 1821, "texto": "PEZUELA, DEPUESTO", "en": pez + 0.3}, {"anio": 1826, "texto": "EL INFORME, EN LONDRES", "en": lon, "arriba": False}]},
       medallon(RT + "medallon-pezuela.png", 420, 450, 260, pez, etiqueta=eti(["VIRREY PEZUELA", "«FALENCIAS, DEFECTOS MILITARES Y VENALIDAD»"], pez + 0.3, hasta=lon - 0.2),
                apaga=[{"en": ser + 0.5, "nivel": 0.4, "dura": 0.6}]),
       medallon(RT + "medallon-la-serna.png", 900, 450, 260, ser, etiqueta=eti(["GENERAL LA SERNA", "«QUIZÁS FUERA EL PRIMER GOLPE MILITAR MODERNO»"], ser + 0.3, hasta=lon - 0.2)),
       img(G3 + "obj-12-monedas.png", 1450, 430, 220, cre, entra="cae", piso=True, etiqueta=eti(["CRÉDITO PÚBLICO", "PRÉSTAMOS CON INTERÉS AL TESORO"], cre + 0.3, hasta=lon - 0.2)),
       medallon(H3 + "medallon-silueta-coronel.png", 1450, 760, 200, cau, etiqueta=eti(["LOS CAUDILLOS", "HEREDAN LA INFLUENCIA MILITAR"], cau + 0.3, hasta=lon - 0.2)),
       nl,
       img(G3 + "obj-10-bono-deuda-externa.png", 960, 860, 300, deb10, entra="cae", etiqueta=eti("EL PERÚ YA DEBÍA A LONDRES · 1822", deb10 + 0.3, "arriba"))]
sal, c10 = entrar(ex, max(0.2, pez - 0.3 - 1.6), "PEZ_C", (0, 960, 540, 1.0), dura=1.4)
a, b = V.respiro(s, 9)
v10 = volver(ex, ent10 - 0.1, "PEZ_C", (330, 820, 1.5), dura=1.1)
ex.apaga("PEZ_C", ent10 + 0.4, 1.0, 0.6)
ex.foto("PEZUELA", RT + "medallon-pezuela.png", 66, 885, 90, ent10 + 1.0, pie="PEZUELA", **FOTO)
ex.cartulina("LASERNA", "GENERAL JOSÉ DE LA SERNA", "1821", 370, 888, 150, ent10 + 1.5)
ex.flecha("F_DEPONE", "LASERNA", "PEZ_C", "cargo", "LO DEPONE, 1821", ent10 + 2.0, lado=-1, de_pt=[370, 845], a_pt=[275, 845])
ex.sello("PEZUELA", "DEPUESTO", "gris", ent10 + 2.8, y=0.56, ancho=86)
ex.exagera("PEZUELA", ent10 + 3.1, 3, lentes=1, ojos=[0.5, 0.36], cuello=[0.5, -0.12])
ex.tarjeta("TIRA1822", "1822 →", 1750, 520, 150, a + 0.6, titulo="SIGUE EN EL EP. 2", tam=34, alinea="center", papel="#efe8d8", chinche=("negra", 0, None))
ex.imagen("PAGARE", RC + "pagare.png", 1560, 520, 120, a + 0.4, 816 / 1596, rot=-4)
ex.flecha("F_CREDITO", "PAGARE", "TIRA1822", "deuda", "CRÉDITO PÚBLICO, 1777", a + 1.1, lado=1)
ex.imagen("NOTICIAS", H + "libro-londres-1826.png", 1090, 892, 100, a + 2.0, 1.34, rot=3, recreacion=True,
          textos=[{"x": 0.5, "y": 0.4, "texto": ["NOTICIAS", "SECRETAS"], "size": 0.1, "fuente": "titulo"}])
ex.hilo("H_LIBROS", "DISCURSO", "NOTICIAS", a + 2.6, crudo=False)
ex.continua("ACTA_ULLOA", "CONTINÚA EN EL EP. 2", a + 3.6)
vC = cam_corcho(a + 1.6, 1, 700, 760, 1.25, 1.2, "pesado")
ex.tarjeta("PROXIMO", ["LONDRES, 1822", "SAQUEO PATRIOTA"], 1752, 760, 160, W(s, 10) + 0.6, titulo="PRÓXIMO", tam=26, alinea="center", papel="#f3eee3",
           chinche=("roja", 0, None), filete="#c2a878")
ex.recorte("GOTA", "videos/001-el-hombre/imagenes/higgsfield/obj-mercurio.png", 1752, 880, 70, W(s, 10) + 1.2, W(s, 10) + 1.8)
cuervo(780, 190, [(0, "chinche-frente"), (a + 3.9, "ladeado", {"cabecea": 1}), (a + 5.4, "chinche-frente")],
       "ladea la cabeza hacia cámara cuando cae CONTINÚA sobre el acta de Ulloa", "mantiene (complicidad: el caso sigue)")
fin10 = cam_corcho(W(s, 10) - 0.3, 1, *TODO[:2], 1.0, 2.2, "solemne")
s10 = {"camara": [*sal, *v10, vC, fin10],
       "rotulos": [rot(pez, "ficha", ["JOAQUÍN DE LA PEZUELA", "VIRREY 1816-1821 · DEPUESTO POR LA SERNA"], 0, 0, hasta=ser - 0.2),
                   rot(cre, "tira", "CRÉDITO PÚBLICO = PRÉSTAMOS CON INTERÉS AL TESORO · 1777", 0, 0, hasta=cau - 0.2)]}
s10 = final(s, k, s10, celdas(g10), inicio=inicio_en(1, 330, 820, 1.5), restaurar=W(s, 10) - 0.3)
ESC.append((s, "lo que hereda la república", s10, 1, "de «se acaba la colonia» a «el sistema pasa a la república; el expediente sigue abierto»"))

# ───────── el video ─────────
INTENCION = {"s00": "yuxtaposición: 30 000 pesos del interino junto a los 200 del trabajador libre; y el que llegó a limpiar, con el sello ACUSADO. "
                    "El corcho se abre vacío y quieto antes de que caiga la primera pieza",
             "s04": "cada concepto queda clavado como flecha en una vuelta corta al corcho; al «Entonces», el ciclo ya está dibujado y lo demás se apaga",
             "s06": "el único silencio del episodio, después de «y perdió»; la cámara queda quieta. Las cuatro flechas entre Ulloa y Amat: dos van y dos vuelven",
             "s08": "la escena del sello: casi todo en el corcho, con la cámara quieta; la única salida es el derrumbe de 1786, sin personas"}
AJ_G3 = {"brillo": 1.0, "contraste": 0.97, "saturacion": 0.86, "tono": -4, "sepia": 0.14}
escenas = []
for sid, sec, props, intens, cambio in ESC:
    ajustar_fuentes(props["capas"], G3, AJ_G3)
    a_carriles(props.get("rotulos", []), V.total(sid) + COLA[sid] + 5)
    props.setdefault("camara", [])
    props.setdefault("fondo", "#1c1b19")
    e = {"id": sid, "seccion": sec, "componente": "Mesa", "duracion_s": V.dur(sid), "cola_s": COLA[sid],
         "intensidad": intens, "cambio": cambio, "transicion_salida": "corte", "beats_ajustados": True, "beats": {},
         "intencion": INTENCION.get(sid, ""), "props": props, "audio": {"musica": {"archivo": f"{sid}-a3.mp3", "nivel": 0.34}, "duck_db": -15}}
    if V.voz_respiros(sid):
        e["voz_respiros"] = V.voz_respiros(sid)
    ext = EXTRA.get(sid, {})
    if "beats" in ext:
        e["beats"] = ext["beats"]
        e["audio"]["silencio"] = {"desde_beat": "sil_desde", "hasta_beat": "sil_hasta"}
    escenas.append(e)
video = {
    "id": "005-la-plata-y-el-mercurio", "titulo": "Ep. 1 · La plata y el mercurio", "formato": "largo", "fps": 30, "ancho": 1920, "alto": 1080,
    "paleta": {"fondo": "#1c1b19", "papel": "#ede4d3", "ocre": "#c2a878", "rojo": "#b3261e", "verde": "#5e6b4e"},
    "pregunta_central": "Si los que debían corregir el abuso eran los mismos que abusaban, ¿quién podía pararlo?",
    "atmosfera": {"grano": 0.08, "vineta": 0.4},
    "excepciones": [
        {"regla": "paleta", "motivo": "ilustraciones de Higgsfield y de la galería del Ep. 3, con un mismo grado de color (Mesa); y la paleta de relaciones del "
                                      "expediente (once tintas de flecha, el violeta de CONTINÚA, el ultramar del gato), fija para la serie (DIRECCION_EXPEDIENTE §8)"},
        {"regla": "texto-repite-voz", "escenas": ["s00", "s01", "s06", "s08"], "motivo": "la pregunta central y las citas textuales se escriben mientras se dicen"},
        {"regla": "estados-musica", "motivo": "animatic: música provisional de la biblioteca del canal, continua (LECCIONES_ANIMATIC, 21)"},
    ],
    "escenas": escenas,
}
(AQUI / "escenas.json").write_text(json.dumps(video, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
total = sum(V.total(e["id"]) + e["cola_s"] for e in escenas)
print("escenas.json del Ep. 1 (A3):", sum(len(e["props"]["capas"]) for e in escenas), "capas;", len(ex.piezas), "piezas en el corcho;",
      f"≈ {total:.1f} s (voz + respiros + colas)")
for m in MASCOTAS:
    print("  mascota", m)
