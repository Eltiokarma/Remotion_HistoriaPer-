"""Piezas hechas de datos para los animatics sobre la línea de tiempo (DIRECCION_EXPEDIENTE §20; nacen en el Ep. 1 A5, 3 de
diciembre de 2026, de las 45 notas de Gerson). Cada función devuelve capas de la `Mesa` (o las agrega a una escena del motor):
no hay código de episodio aquí, y sirven igual dentro de una foto del corcho (ventana) o encima del cuadro (`S.encima`).

    import riel_piezas as P
    capas = P.fondo_vivo("…/playa-noche.jpg", cielo=(0, .42), mar=(.45, .82), luna=(.47, .44, .8, .09))
    capas += P.fuego(1180, 720, 520)                      # toda fogata lleva luz que vibra
    capas += P.viento(en=3.2)                             # polvo y pasto que cruzan
    capas += P.caida(700, 180, 900, 620, rachas=[4.0])    # piedritas y tierra en la mina
    capas += P.muro(barra, 960, 1000, 1500, t, cols=16, filas=9)        # una cifra hecha cantidad
    capas += P.monedas((1500, 300), (700, 760), t, n=70)                # lluvia de monedas por una mula
    capas += P.suma([(a, "MERCURIO"), (b, "PLATA")], (c, "AMALGAMA"), 960, 560, [t1, t2, t3])
    capas, camara = P.panoramica([img1, img2, img3], t0, 6.0, rotulos=[("LA MINA DEL REY", 0), …])
    P.cierre_negro(S, t0, "SAQUEO PATRIOTA", …);  P.apertura_mapa(S, …)

Costo medido (laboratorio, muestra 21): ver `laboratorio/muestras/21-fondos-vivos/INFORME.md`.
"""
import math
from functools import lru_cache
from pathlib import Path

from PIL import Image

HIST = Path(__file__).resolve().parent.parent
PUB = HIST / "public"
DORADO = "#f3d58a"


@lru_cache(maxsize=None)
def medida(src):
    """(ancho, alto) en px de una imagen de public/."""
    with Image.open(PUB / src) as im:
        return im.size


def alto_de(src, w):
    a, b = medida(src)
    return w * b / a


def y_de(src, w, fy, y=540):
    """Y del mundo de la fracción `fy` (0 arriba, 1 abajo) de una imagen de ancho `w` centrada en `y`."""
    return y + (fy - 0.5) * alto_de(src, w)


# ───────── fondos vivos (§20.6) ─────────
def fondo_vivo(src, w=2640, nivel=0.9, z=-0.25, x=960, y=540, cielo=None, mar=None, luna=None, nubes=7, vx=9, opacidad_nubes=0.3, agua="ondula", sombras=None, en=0):
    """Una imagen plana que vive, con una máscara de horizonte: `cielo` y `mar` son franjas (fy0, fy1) de la imagen.

    - cielo: nubes blandas que derivan sobre el cielo pintado (capa `nubes`, sin filtros).
    - mar: `agua="ondula"` mece franjas de una copia de la imagen dentro de la máscara (barato: solo transformaciones);
      `agua="filtro"` usa el desplazamiento por ruido de la Mesa (`agua`), más fino y más caro.
    - luna: (fx, fy0, fy1, ancho en fracción del ancho): la columna del reflejo, que vibra con el agua.
    - sombras: (fy0, fy1): sombras de nube que cruzan la tierra o el mar.
    """
    h = alto_de(src, w)
    base = {"tipo": "imagen", "src": src, "x": x, "y": y, "w": w, "en": 0, "id": "fondo", "sombra": False, "entra": "corte", "z": z, "apaga": [{"en": 0, "nivel": nivel, "dura": 0.01}]}
    capas = [base]
    Y = lambda f: y + (f - 0.5) * h   # noqa: E731
    if mar:
        if agua == "filtro":
            base["agua"] = [{"y0": round(mar[0] * h), "y1": round(mar[1] * h), "vx": 16, "fuerza": 9, "frec": [0.006, 0.05], "suave": 18, "en": en}]
        else:
            capas.append({"tipo": "imagen", "src": src, "x": x, "y": y, "w": w, "en": en, "entra": "corte", "sombra": False, "z": z, "apaga": [{"en": 0, "nivel": nivel, "dura": 0.01}],
                          "mascara": {"y0": round(mar[0] * 100, 1), "y1": round(mar[1] * 100, 1), "suave": 3}, "ondula": {"amp": 5, "bandas": 14, "vel": 0.22, "fase": 1.7}})
    if sombras:
        capas.append({"tipo": "nubes", "x": x, "y": round((Y(sombras[0]) + Y(sombras[1])) / 2), "w": w, "h": round((sombras[1] - sombras[0]) * h), "n": 4, "vel": vx * 1.6, "semilla": 23, "opacidad": 0.22, "z": z,
                      "en": en, "entra": "corte", "datos": {"sombra": True}})
    if cielo:
        capas.append({"tipo": "nubes", "x": x, "y": round((Y(cielo[0]) + Y(cielo[1])) / 2), "w": w, "h": round((cielo[1] - cielo[0]) * h), "n": nubes, "vel": vx, "semilla": 3, "opacidad": opacidad_nubes, "z": z,
                      "en": en, "entra": "corte"})
    if luna:
        fx, fy0, fy1, ancho = luna
        capas.append({"tipo": "reflejo", "x": round(x + (fx - 0.5) * w), "y": round((Y(fy0) + Y(fy1)) / 2), "w": round(ancho * w), "h": round((fy1 - fy0) * h), "n": 18, "semilla": 6, "opacidad": 0.75, "z": z, "en": en, "entra": "corte"})
    return capas


def cielo_capa(src, w=3400, y=300, h=None, vx=1.2, z=-1.2, en=0):
    """Un cielo en su propia capa (fondo por capas): una imagen ancha que deriva detrás de todo. `vx`: % del encuadre por segundo."""
    c = {"tipo": "imagen", "src": src, "x": 960, "y": y, "w": w, "en": en, "entra": "corte", "sombra": False, "z": z, "deriva": {"vx": vx}, "encuadre": "0% 50%"}
    if h:
        c["h"] = h
    return [c]


def fuego(x, y, radio=480, en=0, sale=None, chispas=6, fuerza=1.0, z=-0.25, semilla=5, color="#ffb347"):
    """Luz de fuego que vibra, con centro en la boca del horno o la fogata (px del mundo de la Mesa)."""
    c = {"tipo": "fuego", "x": x, "y": y, "w": radio * 2, "h": round(radio * 1.7), "en": round(en, 2), "entra": "aparece", "dura": 0.8, "z": z, "semilla": semilla, "color": color, "datos": {"chispas": chispas, "fuerza": fuerza}}
    if sale is not None:
        c["sale"] = round(sale, 2)
    return [c]


def viento(en=0, sale=None, y=700, h=560, n=42, vel=280, briznas=9, opacidad=0.6, z=0.2, semilla=8, x=960, w=2300):
    """Viento en la pampa: polvo con estela y briznas que cruzan por rachas (franja `h` centrada en `y`)."""
    c = {"tipo": "viento", "x": x, "y": y, "w": w, "h": h, "n": n, "vel": vel, "semilla": semilla, "opacidad": opacidad, "en": round(en, 2), "entra": "aparece", "dura": 1.2, "z": z, "datos": {"briznas": briznas}}
    if sale is not None:
        c["sale"] = round(sale, 2)
    return [c]


def caida(x, y0, w, y1, en=0, sale=None, n=16, hilos=3, rachas=(), z=0.1, semilla=4, color="#8a7458"):
    """Piedritas y tierra que caen desde la franja de arriba (`y0`) hasta el piso (`y1`), en un ancho `w` centrado en `x`."""
    c = {"tipo": "caida", "x": x, "y": round((y0 + y1) / 2), "w": w, "h": round(y1 - y0), "n": n, "semilla": semilla, "color": color, "en": round(en, 2), "entra": "aparece", "dura": 0.5, "z": z,
         "datos": {"hilos": hilos, "rachas": [round(r, 2) for r in rachas]}}
    if sale is not None:
        c["sale"] = round(sale, 2)
    return [c]


# ───────── cifras hechas cantidad (§20.12) ─────────
def muro(src, x, y_base, w, en, dura=3.2, cols=16, filas=9, aleja=2.6, sale=None, z=0.2, aspecto=None):
    """Muro de barras que se levanta desde `y_base` (centro abajo en `x`), mientras el encuadre se aleja. `cols × filas` copias de `src`."""
    a, b = medida(src)
    c = {"tipo": "muro", "src": src, "x": x, "y": y_base, "w": w, "en": round(en, 2), "dura": dura, "entra": "corte", "sombra": False, "z": z, "datos": {"cols": cols, "filas": filas, "aleja": aleja, "aspecto": aspecto or round(a / b, 3)}}
    if sale is not None:
        c["sale"] = round(sale, 2)
    return [c]


def monedas(de, a, en, n=70, dura=3.2, tam=34, abre=70, plata=False, sale=None, z=0.3, semilla=12, vuelo=0.75):
    """Lluvia de monedas del punto `de` al punto `a` (px del mundo de la Mesa), en arco; se apilan en un montón que crece."""
    c = {"tipo": "monedas", "x": 960, "y": 540, "w": 1920, "h": 1080, "en": round(en, 2), "dura": dura, "n": n, "size": tam, "semilla": semilla, "entra": "corte", "z": z,
         "datos": {"de": list(de), "a": list(a), "abre": abre, "plata": plata, "vuelo": vuelo}}
    if sale is not None:
        c["sale"] = round(sale, 2)
    return [c]


def equis(x, y, w, h, en, quita=None, z=0.3, semilla=17):
    """La X de recorte sobre una caja de la Mesa (centro x, y). El paso a gris de lo tachado: `gris()` sobre su capa."""
    return [{"tipo": "equis", "x": x, "y": y, "w": w, "h": h, "en": round(en, 2), "entra": "corte", "z": z, "semilla": semilla, "datos": ({"quita": round(quita, 2)} if quita is not None else {})}]


def gris(capa, en, vuelve=None, nivel=0.15):
    """La capa pasa de color a gris en `en` (y de gris a color en `vuelve`): el tachado de la nota 35."""
    capa.setdefault("apaga", []).append({"en": round(en, 2), "nivel": nivel, "dura": 0.6})
    if vuelve is not None:
        capa["apaga"].append({"en": round(vuelve, 2), "nivel": 1, "dura": 0.8})
    return capa


# ───────── suma gráfica (nota 26) ─────────
def suma(sumandos, total, x, y, tiempos, w=300, paso=None, pie=44, z=0.3, sale=None, color=DORADO, piso=True):
    """A + B = C con imágenes: `sumandos` y `total` son (src, rótulo). `tiempos`: un segundo por imagen (el signo entra con la
    imagen que sigue). Todo centrado en (x, y); cada rótulo va pegado bajo su imagen."""
    paso = paso or w * 1.5
    n = len(sumandos) + 1
    x0 = x - paso * (n - 1) / 2
    capas = []
    for i, (src, rot) in enumerate(list(sumandos) + [total]):
        cx, t = x0 + paso * i, tiempos[i]
        ult = i == n - 1
        c = {"tipo": "imagen", "src": src, "x": round(cx), "y": y, "w": round(w * (1.15 if ult else 1)), "en": round(t, 2), "entra": "crece", "dura": 0.45, "peso": "pesado", "z": z, "piso": piso,
             "etiqueta": {"texto": rot, "en": round(t + 0.15, 2), "lado": "abajo", "size": 30, "estilo": "nota"}}
        if sale is not None:
            c["sale"] = round(sale, 2)
            c["etiqueta"]["hasta"] = round(sale, 2)
        capas.append(c)
        if i:
            s = {"tipo": "texto", "texto": "=" if ult else "+", "x": round(cx - paso / 2), "y": y, "w": 120, "size": pie * 2.4, "color": color, "fuente": "titulo", "en": round(t - 0.1, 2), "entra": "crece", "dura": 0.3, "peso": "tenso", "z": z}
            if sale is not None:
                s["sale"] = round(sale, 2)
            capas.append(s)
    return capas


# ───────── recorrido panorámico (nota 24) ─────────
def panoramica(imagenes, en, dura, w=2640, solape=380, rotulos=(), nivel=0.92, peso="solemne", y=540, espera=0.0):
    """Travelling lateral por varias imágenes que empalman (o una sola muy ancha): devuelve (capas, camara).

    Las imágenes van una al lado de la otra con `solape` px de fundido entre vecinas (máscara de borde suave). La cámara de la
    Mesa parte en la primera y llega al centro de la última en `dura` s desde `en`. `rotulos`: (texto, índice de imagen[, tamaño]):
    cada uno entra cuando su imagen llega a medio cuadro y dura al menos 2 s (§20.10).
    """
    n = len(imagenes)
    paso = w - solape
    capas, xs = [], [960 + paso * i for i in range(n)]
    destino = xs[-1]
    if n == 1 and w > 1920:        # una sola imagen muy ancha: empieza por su borde izquierdo y termina en el derecho
        xs, destino = [w / 2], w - 960
    suave = round(solape / w * 100 / 2, 1)
    for i, src in enumerate(imagenes):
        c = {"tipo": "imagen", "src": src, "x": xs[i], "y": y, "w": w, "en": 0, "entra": "corte", "sombra": False, "mueve": [], "apaga": [{"en": 0, "nivel": nivel, "dura": 0.01}]}
        if i == 0:
            c["id"] = "fondo"
        if n > 1:
            c["mascara"] = {"x0": 0 if i == 0 else suave * 2, "x1": 100 if i == n - 1 else 100 - suave * 2, "y0": -10, "y1": 110, "suave": suave * 2}
        capas.append(c)
    cam = [{"en": round(en + espera, 2), "dura": dura, "x": destino, "y": 540, "escala": 1.0, "peso": peso}]
    # cuándo pasa el centro de cada imagen por el centro del cuadro (aprox.: el peso solemne va de 0 a 1 con forma de S)
    for r in rotulos:
        texto, i = r[0], r[1]
        size = r[2] if len(r) > 2 else 44
        f = i if n == 1 else i / max(1, n - 1)       # con una sola imagen, `i` es la fracción del recorrido (0 a 1)
        i = 0 if f <= 0 else (n - 1 if f >= 1 else 1)
        u = 0.5 - math.asin(max(-1, min(1, 1 - 2 * f))) / math.pi     # inversa de una S de coseno
        t = en + espera + dura * u
        lee = max(2.0, len(texto if isinstance(texto, str) else " ".join(texto)) / 17 + 1.0)
        a = max(en + 0.3, t - lee / 2) if 0 < f < 1 else (en if f <= 0 else t - 0.6)
        capas.append({"tipo": "texto", "texto": texto, "x": 960, "y": 170, "w": 1500, "en": round(a, 2), **({"sale": round(max(a + lee, en + espera + 0.6 if f <= 0 else 0), 2)} if f < 1 else {}), "size": size, "color": "papel", "fuente": "imprenta", "respaldo": True, "fija": True})
    return capas, cam


# ───────── mascotas (§20.3 y §20.4) ─────────
MASC = "compartido/imagenes/expediente/mascotas/"
# ciclos por especie: nombre → (cuadros de la hoja, cuadros por segundo, ida y vuelta). Solo entran los cuadros que existen en public/.
def _c(nombre, n):
    return [f"ciclos/{nombre}-{i}" for i in range(1, n + 1)]


CICLOS = {
    "cuervo": {"vuela": (_c("vuelo-der", 8), 12, False), "aterriza": (_c("aterriza-der", 4), 1, False), "camina": (_c("camina-der", 6), 8, False), "espia": (_c("espia", 4), 1.6, True),
               "espaldas": (_c("espaldas", 4), 6, False), "vuela-cono": (["vuela-cono", "vuela-cono-2"], 8, False), "vuela-moneda": (["vuela-moneda", "vuela-moneda-2"], 8, False)},
    "gato": {"camina": (_c("camina-der", 8), 9, False), "asoma": (_c("asoma-der", 4), 3.2, False), "sentado": (_c("sentado", 4), 1.1, True), "espaldas": (_c("espaldas", 4), 6, False)},
}
# tamaño del lienzo de cada ciclo respecto de la mascota de pie (alto del lienzo / alto de la mascota parada)
ESCALA_CICLO = {"cuervo": {"vuela": 0.9, "aterriza": 0.95, "camina": 0.85, "espia": 1.0, "espaldas": 0.85}, "gato": {"camina": 1.03, "asoma": 1.0, "sentado": 0.76, "espaldas": 1.03}}
MIRA = {}       # cuadro → "izq" si en la hoja mira a la izquierda (por defecto, a la derecha)
MEDIDAS = {}    # cuadro → tamaño respecto de la mascota de pie


# ── ciclos v6 (3 de diciembre de 2026; `videos/005-la-plata-y-el-mercurio/ciclos_v6.md`): más cuadros por acción, pensados para 12 por
# segundo. Son DATOS: pose → (acción de la hoja, lado, cuadros por segundo, ¿en bucle?). Los cuadros se descubren en el disco
# (`<especie>/ciclos/v6/<especie>-<acción>[-lado]-NN.png`, los que haya: una hoja con más cuadros entra sola) y, si una acción no
# está en v6, queda la de v5. Para cambiar la velocidad de una acción basta tocar su número aquí.
CICLOS_V6 = {
    "cuervo": {"vuela": ("vuelo", "der", 12, True), "vuela-moneda": ("vuelo-moneda", "der", 12, True), "aterriza": ("aterriza", "der", 12, False), "despega": ("despega", "der", 12, False),
               "gira": ("gira", "izq-a-der", 12, False), "camina": ("camina", "der", 12, True), "espia": ("espia", "der", 6, True), "espaldas": ("espaldas", None, 12, True), "roba": ("roba", "der", 12, False)},
    "gato": {"camina": ("camina", "der", 12, True), "asoma": ("asoma", "der", 6.4, False), "sienta": ("sienta", "der", 12, False), "sentado": ("cola", None, 6, True), "espaldas": ("espaldas", None, 12, True),
             "salta": ("salta", None, 12, False), "roba-pescado": ("roba-pescado", "der", 8, False), "huye-pescado": ("huye-pescado", "der", 12, True)},
}
# talla: alto del lienzo de cada acción respecto de la mascota de pie = px del lienzo × UNIDAD (una sola por mascota: dentro de v6
# todas las acciones están a la misma talla y se encadenan sin saltar). La unidad sale de igualar el vuelo y el paso del gato con
# los de v5 (factores de ciclos_v6.md). El espía del cuervo es de primer plano: × 0,73.
UNIDAD_V6 = {"cuervo": 0.00128, "gato": 0.00129}
FACTOR_V6 = {"cuervo:espia": 0.73}
try:
    _MED6 = __import__("json").loads((PUB.parent / "videos/005-la-plata-y-el-mercurio/medidas_ciclos_v6.json").read_text(encoding="utf-8"))
except OSError:
    _MED6 = {}


def _v6(especie, accion, lado):
    base = PUB / MASC / especie / "ciclos" / "v6"
    pref = f"{especie}-{accion}" + (f"-{lado}" if lado else "")
    return [f"ciclos/v6/{p.stem[len(especie) + 1:]}" for p in sorted(base.glob(f"{pref}-[0-9][0-9].png"))]


def ciclos_de(especie):
    """Los ciclos de una especie con los cuadros que de verdad existen: los de v6 si están, y si no los de v5."""
    out = {}
    for nombre, (cuadros, cps, vaiven) in CICLOS.get(especie, {}).items():
        hay = [c for c in cuadros if (PUB / MASC / especie / (f"{c.rsplit('/', 1)[0]}/{especie}-{c.rsplit('/', 1)[1]}.png" if "/" in c else f"{especie}-{c}.png")).exists()]
        if hay and (len(hay) > 1 or nombre == "aterriza"):
            out[nombre] = {"cuadros": hay, "cps": cps, **({"vaiven": True} if vaiven else {})}
    for nombre, (accion, lado, cps, bucle) in CICLOS_V6.get(especie, {}).items():
        hay = _v6(especie, accion, lado)
        if len(hay) > 1:
            out[nombre] = {"cuadros": hay, "cps": cps, **({} if bucle else {"bucle": False})}
    return out


def _medidas_v6(especie):
    """(talla, apoyo) de cada cuadro v6: alto del lienzo respecto de la mascota de pie, y el punto de apoyo en fracción del lienzo."""
    med, apoyo = {}, {}
    for nombre, (accion, lado, _, _) in CICLOS_V6.get(especie, {}).items():
        m = _MED6.get(f"{especie}-{accion}")
        if not m:
            continue
        k = round(m["tam"][1] * UNIDAD_V6[especie] * FACTOR_V6.get(f"{especie}:{nombre}", 1), 3)
        ax, ay = m["ancla"]["px"][0] / m["tam"][0], m["ancla"]["px"][1] / m["tam"][1]
        if lado and m.get("lados") and lado != m["lados"][0]:      # el apoyo está medido en el lado de la hoja; el otro es su espejo
            ax = 1 - ax
        for c in _v6(especie, accion, lado):
            med[c] = k
            if ay > 0.8 and nombre not in ("asoma",):             # apoyo en el suelo (garras, pies): se dibuja clavado ahí
                apoyo[c] = [round(ax, 4), round(ay, 4)]
    return med, apoyo


def _empalmes_v6(especie, claves, c):
    """Empalmes entre acciones (ciclos_v6.md): el gato que deja de caminar se sienta (`sienta`) antes de mover la cola; el cuervo
    que roba la moneda la picotea y la agarra (`roba`); el gato que esconde el pescado lo agarra (`roba-pescado`)."""
    out = []
    for i, k in enumerate(claves):
        ant = next((q.get("pose") for q in reversed(claves[:i]) if q.get("pose")), None)
        sig = claves[i + 1]["en"] if i + 1 < len(claves) else 9e9
        if especie == "gato" and k.get("pose") == "sentado" and ant == "camina" and "sienta" in c and sig - k["en"] > 1.2:
            out += [{**k, "pose": "sienta"}, {**k, "en": round(k["en"] + 0.67, 2)}]
        elif especie == "cuervo" and k.get("pose") == "picotea-moneda" and "roba" in c:
            out.append({**k, "pose": "roba"})
        elif especie == "gato" and k.get("pose") == "pescado-escondido" and "roba-pescado" in c:
            out.append({**k, "pose": "roba-pescado"})
        else:
            out.append(k)
    return out


def mascota(especie, claves, alto=150, z=60, detras=False, sale=None, **kw):
    """Los datos de una mascota para la escena Riel (`S.masc`) o para una capa `animal` de la Mesa, con sus ciclos."""
    c = ciclos_de(especie)
    m = {"especie": especie, "alto": alto, "z": z, "detras": detras, "claves": _empalmes_v6(especie, claves, c), **kw}
    if c:
        m["ciclos"] = c
    mira = {k: v for k, v in MIRA.items() if k.startswith(especie + ":")}
    if mira:
        m["mira"] = {k.split(":", 1)[1]: v for k, v in mira.items()}
    med = {k.split(":", 1)[1]: v for k, v in MEDIDAS.items() if k.startswith(especie + ":")}
    for nombre, k in ESCALA_CICLO.get(especie, {}).items():
        for cuadro in c.get(nombre, {}).get("cuadros", []):
            med.setdefault(cuadro, k)
    med6, apoyo = _medidas_v6(especie)
    med.update(med6)
    if med:
        m["medidas"] = med
    if apoyo:
        m["apoyo"] = apoyo
    if sale is not None:
        m["sale"] = round(sale, 2)
    return m


def animal(especie, claves, alto=150, fija=False, sale=None, **kw):
    """Una mascota como capa de la Mesa (dentro de una foto, o fija encima del cuadro)."""
    return {"tipo": "animal", "x": 960, "y": 540, "en": round(claves[0]["en"], 2), "entra": "corte", "fija": fija, "datos": mascota(especie, claves, alto, sale=sale, **kw)}


def vuelo(x0, y0, x1, y1, en, dura=1.1, pose_final="ladeado", alto=None):
    """Claves de un cuervo que llega volando de (x0, y0) y se posa en (x1, y1): entra desvaneciéndose, mira hacia donde va, aterriza."""
    a = {"en": round(en, 2), "x": x0, "y": y0, "pose": "vuela", "opacidad": 0, **({"alto": alto} if alto else {})}
    return [a, {"en": round(en + 0.02, 2), "dura": dura, "x": x1, "y": y1, "pose": "vuela", "opacidad": 1}, {"en": round(en + dura + 0.05, 2), "x": x1, "y": y1, "pose": pose_final}]


def se_va(x1, y1, x2, y2, en, dura=1.2, pose="vuela"):
    """Claves de salida: vuela (o camina) hasta (x2, y2) y se desvanece al final: nunca desaparece de golpe."""
    if pose == "vuela" and len(_v6("cuervo", "despega", "der")) > 1:      # de posado a vuelo: primero despega en el sitio (8 cuadros, 0,5 s), después viaja
        return [{"en": round(en, 2), "x": x1, "y": y1, "pose": "despega"}, {"en": round(en + 0.5, 2), "dura": dura, "x": x2, "y": y2, "pose": pose},
                {"en": round(en + 0.5 + dura * 0.6, 2), "dura": dura * 0.4, "x": x2, "y": y2, "pose": pose, "opacidad": 0}]
    return [{"en": round(en, 2), "dura": dura, "x": x2, "y": y2, "pose": pose}, {"en": round(en + dura * 0.6, 2), "dura": dura * 0.4, "x": x2, "y": y2, "pose": pose, "opacidad": 0}]


# ───────── mapa de apertura (nota 1) ─────────
def xy_mapa(encuadre, w, lon, lat):
    """El mismo punto que `xyMapa()` de MapaPapel.tsx: px dentro de la caja del mapa (ancho `w`)."""
    o, _, e, n = encuadre
    k = w / math.radians(e - o)
    m = lambda la: math.log(math.tan(math.pi / 4 + math.radians(la) / 2))   # noqa: E731
    return math.radians(lon - o) * k, (m(n) - m(lat)) * k


def apertura_mapa(lugares, principal, t_zoom, dura_zoom=2.6, encuadre=(-86.5, -24.5, -58.5, -4.2), titulo=None, medallon=None, t_medallon=None, acerca=14, fuente_mapa=None, extra=(),
                  imagen=None, w_mapa=1920, en_pantalla=(1050, 560), funde=0.9):
    """El episodio abre en un mapa; se ubica el lugar (`principal`: nombre de uno de `lugares`), cae el medallón a su lado y la
    cámara entra de una sola vez en ese punto: el mapa se funde y debajo ya está la foto del lugar (la escena de debajo).

    `imagen`: {"src", "tam": [a, b]} de un mapa ilustrado equirrectangular cuyo borde es `encuadre` = (oeste, sur, este, norte);
    sin ella, el mapa de costas dibujado (`MapaPapel`, Mercator). `w_mapa`: ancho del mapa en px del cuadro; `en_pantalla`:
    dónde cae el lugar principal. Devuelve (capas, camara, t_fin) para `S.encima` y `S.encima_camara`.
    """
    W, Hh = 1920, 1080
    lp = next(l for l in lugares if l["nombre"] == principal)
    if imagen:
        h_mapa = w_mapa * imagen["tam"][1] / imagen["tam"][0]
        o, s_, e, n = encuadre
        px, py = (lp["lon"] - o) / (e - o) * w_mapa, (n - lp["lat"]) / (n - s_) * h_mapa
    else:
        h_mapa = Hh * w_mapa / W
        px, py = xy_mapa(encuadre, w_mapa, lp["lon"], lp["lat"])
    hx, hy = en_pantalla
    x0, y0 = hx - px, hy - py                       # esquina del mapa en el cuadro
    t_fin = round(t_zoom + dura_zoom, 2)
    mapa = {"tipo": "mapa", "x": round(x0 + w_mapa / 2, 1), "y": round(y0 + h_mapa / 2, 1), "w": w_mapa, "h": round(h_mapa, 1), "en": 0, "entra": "corte", "sale": round(t_fin - funde, 2), "sombra": False,
            "datos": {"encuadre": list(encuadre), "lugares": lugares, "apaga": round(t_zoom - 0.1, 2)}}
    if imagen:
        mapa["src"] = imagen["src"]
    # el papel de debajo va en el mundo (no fijo: lo fijo se dibuja encima de todo y taparía el mapa), y sobra por los cuatro lados
    capas = [{"tipo": "velo", "color": "#d9cfb4", "x": 960, "y": 540, "en": 0, "entra": "corte", "sale": round(t_fin - funde, 2), "opacidad": 1, "id": "fondo"}, mapa]
    if titulo:
        capas.append({"tipo": "texto", "texto": titulo, "x": 400, "y": 150, "w": 640, "size": 40, "color": "papel", "fuente": "imprenta", "respaldo": True, "en": 0.3, "sale": round(t_zoom - 0.2, 2), "fija": True})
    capas += list(extra)
    if medallon:
        tm = t_medallon if t_medallon is not None else t_zoom - 2.5
        capas.append({"tipo": "imagen", "src": medallon["src"], "x": round(hx + medallon.get("dx", 190), 1), "y": round(hy + medallon.get("dy", -150), 1), "w": medallon.get("w", 230), "en": round(tm, 2), "entra": "cae", "dura": 0.5, "z": 0,
                      "sale": round(t_zoom + 0.35, 2), **({"etiqueta": {"texto": medallon["rotulo"], "en": round(tm + 0.4, 2), "lado": medallon.get("lado", "der"), "size": 28, "hasta": round(t_zoom + 0.2, 2)}} if medallon.get("rotulo") else {})})
    if fuente_mapa:
        capas.append({"tipo": "texto", "texto": fuente_mapa, "x": 1500, "y": 1040, "w": 800, "size": 20, "color": "#6b5332", "fuente": "mono", "en": 0.4, "sale": round(t_zoom, 2), "fija": True})
    camara = [{"en": round(t_zoom, 2), "dura": dura_zoom, "x": round(hx, 1), "y": round(hy, 1), "escala": acerca, "peso": "solemne", "log": True}]
    return capas, camara, t_fin


# ───────── cierre en negro (nota 45, §20.13) ─────────
def cierre_negro(en, fin, titulo, sobre="PRÓXIMO EPISODIO", sub=None, mascotas=(), t_titulo=None, funde=1.4):
    """Todo queda en negro, las mascotas cruzan y salen, y al centro, grande, el título del próximo episodio.

    Devuelve capas fijas para `S.encima`. `mascotas`: capas `animal` (con `fija=True`) que caminan o vuelan y salen del cuadro.
    """
    tt = t_titulo if t_titulo is not None else en + funde + 0.6
    capas = [{"tipo": "velo", "color": "#0b0a09", "x": 960, "y": 540, "en": round(en, 2), "entra": "aparece", "dura": funde, "peso": "solemne", "fija": True, "opacidad": 1}]
    capas += [{"tipo": "texto", "texto": sobre, "x": 960, "y": 400, "w": 1700, "size": 46, "color": "ocre", "fuente": "mono", "en": round(tt, 2), "entra": "aparece", "dura": 0.8, "fija": True},
              {"tipo": "texto", "texto": titulo, "x": 960, "y": 520, "w": 1800, "size": 150, "color": "papel", "fuente": "titulo", "en": round(tt + 0.5, 2), "entra": "crece", "dura": 0.9, "peso": "solemne", "fija": True}]
    if sub:
        capas.append({"tipo": "texto", "texto": sub, "x": 960, "y": 660, "w": 1700, "size": 34, "color": "papel", "fuente": "imprenta", "en": round(tt + 1.6, 2), "entra": "aparece", "dura": 0.8, "fija": True, "opacidad": 0.85})
    capas += list(mascotas)
    return capas


# ───────── personajes que actúan: expresiones y ciclos como datos (DIRECCION_EXPEDIENTE §25) ─────────
# Lo que hay en disco manda: el catálogo se lee de public/ (recursos v7, `videos/005-…/recursos_v7.md`). Pedir una expresión que
# no existe, o una imagen que es de otra persona, es error del constructor.
EXPR_V7 = "compartido/imagenes/expediente/expresiones/v7/"
FIG_V7 = "compartido/imagenes/expediente/figuras/v7/"
FONDO_BUSTO = "#e3d2b4"       # el papel crema detrás de un busto v7 (los bustos vienen sin fondo; el de los medallones es crema)
FUNDE_EXPRESION = 0.15         # s: el cambio es un fundido corto (nunca se deforma la cara)


def _gestos_busto(persona):
    """[(hoja, nn, gesto, ruta)] de los bustos v7 de una persona."""
    out = []
    for f in sorted((PUB / EXPR_V7 / persona).glob(f"{persona}-*.png")):
        partes = f.stem[len(persona) + 1:].split("-")
        if partes[0].isdigit() and len(partes[0]) <= 2:      # «01» es el número del cuadro; «1852» (la-fuente-1852-…) es parte de la hoja
            hoja, nn, gesto = persona, partes[0], "-".join(partes[1:])
        else:
            hoja, nn, gesto = f"{persona}-{partes[0]}", partes[1], "-".join(partes[2:])
        out.append((hoja, nn, gesto, f"{EXPR_V7}{persona}/{f.name}"))
    return out


@lru_cache(maxsize=None)
def _siluetas_v7():
    """{nombre de archivo sin «medallon-silueta-»: ruta} de todas las siluetas con postura (v7) de los episodios."""
    # Ep. 1 y 2: videos/<v>/imagenes/higgsfield/siluetas-v7/; Ep. 3 (recursos_v5.md): videos/<v>/imagenes/v5/siluetas/
    ficheros = sorted(PUB.glob("videos/*/imagenes/higgsfield/siluetas-v7/medallon-silueta-*.png")) + sorted(PUB.glob("videos/*/imagenes/v5/siluetas/medallon-silueta-*.png"))
    return {f.stem[len("medallon-silueta-"):]: str(f.relative_to(PUB)) for f in ficheros}


@lru_cache(maxsize=None)
def _encuadre_hoja(persona, hoja):
    """El recorte de un busto v7 para que la cara quede donde la deja el medallón (cabeza arriba, hombros abajo): sale de la caja
    de lo que no es transparente, mediana de toda la hoja (así todos los gestos de la hoja comparten encuadre y no saltan)."""
    cajas, W = [], None
    for h, _, _, ruta in _gestos_busto(persona):
        if h != hoja:
            continue
        with Image.open(PUB / ruta) as im:
            W = im.size[0]
            cajas.append(im.getchannel("A").getbbox())
    med = lambda xs: sorted(xs)[len(xs) // 2]     # noqa: E731
    cx, top, bw = med([(b[0] + b[2]) / 2 for b in cajas]), med([b[1] for b in cajas]), med([b[2] - b[0] for b in cajas])
    return W, {"cx": round(cx / W, 4), "cy": round((top + 0.406 * bw) / W, 4), "ancho": round(0.646 * bw / W, 4)}


def gestos(persona):
    """Los gestos que existen para una persona (bustos v7 y siluetas v7), para los mensajes de error."""
    b = [f"{h[len(persona) + 1:] + '-' if h != persona else ''}{nn}-{g}" for h, nn, g, _ in _gestos_busto(persona)]
    s = [k[len(persona) + 1:] for k in _siluetas_v7() if k.startswith(persona + "-")]
    return b + s


def expresion(persona, gesto, pieza=None):
    """La imagen de `persona` con el gesto pedido, lista para una foto del corcho: {src, origen, recorte, fondo?, gesto}.
    `gesto`: el nombre («endeudado»), o con su hoja o número si hace falta («furioso-grita», «venganza-08»). Un busto v7 trae su
    encuadre y el papel crema de fondo; una silueta v7 comparte el encuadre del medallón de la pieza (`pieza`: su recorte y origen).
    Si el gesto no existe para esa persona, o si hay más de uno que calce, es error."""
    cands = []
    for hoja, nn, g, ruta in _gestos_busto(persona):
        suf = hoja[len(persona) + 1:] if hoja != persona else ""
        if gesto in (g, f"{suf}-{g}", f"{suf}-{nn}", f"{nn}-{g}", f"{suf}-{nn}-{g}", nn):
            W, rec = _encuadre_hoja(persona, hoja)
            cands.append({"src": ruta, "origen": W, "recorte": rec, "fondo": FONDO_BUSTO})
    ruta = _siluetas_v7().get(f"{persona}-{gesto}")
    if ruta:
        r = (pieza or {}).get("recorte") or {"cx": 0.5, "cy": 0.42, "ancho": 0.5}
        cands.append({"src": ruta, "origen": (pieza or {}).get("origen", 2048), "recorte": r})
    if not cands:
        hay = gestos(persona)
        raise SystemExit(f"no existe la expresión «{gesto}» de «{persona}»" + (f": hay {', '.join(hay)}" if hay else ": esa persona no tiene expresiones (ni bustos v7 ni siluetas v7)"))
    if len(cands) > 1:
        raise SystemExit(f"la expresión «{gesto}» de «{persona}» es ambigua: {', '.join(c['src'].rsplit('/', 1)[-1] for c in cands)} (dar la hoja o el número)")
    return {**cands[0], "gesto": gesto}


def dueno(src, personas):
    """De quién es la imagen `src`: la persona conocida más larga cuyo nombre empieza el del archivo (o la carpeta del busto). None:
    una imagen de nadie en particular (una silueta genérica que ningún personaje declara)."""
    if src.startswith(EXPR_V7):
        return src[len(EXPR_V7):].split("/")[0]
    nombre = src.rsplit("/", 1)[-1].rsplit(".", 1)[0]
    for pref in ("medallon-silueta-", "medallon-"):
        if nombre.startswith(pref):
            nombre = nombre[len(pref):]
            break
    for p in sorted(personas, key=len, reverse=True):
        if nombre == p or nombre.startswith(p + "-"):
            return p
    return None


def persona_de_src(src):
    """La persona que nombra el archivo de un medallón («medallon-amat.png» → amat; «medallon-silueta-vega.png» → vega)."""
    nombre = src.rsplit("/", 1)[-1].rsplit(".", 1)[0]
    for pref in ("medallon-silueta-", "medallon-"):
        if nombre.startswith(pref):
            return nombre[len(pref):]
    return None


@lru_cache(maxsize=None)
def cuadros_figura(accion):
    """Los cuadros de un ciclo v7 (12 c/s, lienzo común por acción) y su apoyo (los pies) en fracción del lienzo."""
    lista = [str(f.relative_to(PUB)) for f in sorted((PUB / FIG_V7 / accion).glob(f"{accion}-[0-9][0-9].png"))]
    if len(lista) < 2:
        raise SystemExit(f"no existe el ciclo «{accion}» en {FIG_V7} (hay: {', '.join(sorted(d.name for d in (PUB / FIG_V7).iterdir()))})")
    W, H = medida(lista[0])
    bajo = 0
    for f in lista:
        with Image.open(PUB / f) as im:
            bajo = max(bajo, im.getchannel("A").getbbox()[3])
    return tuple(lista), (W, H), round(bajo / H, 4)


# cuántos cuadros tiene cada parte de un ciclo que no es uno solo (recursos_v7.md: trabajador 01–04 cobra, 05–08 se protege)
TRAMOS_FIGURA = {"trabajador": {"cobra": (0, 4), "derrumbe": (4, 8)}}


def figura(accion, x, y_pies, alto, en, semilla=1, cps=12, bucle=True, voltea=False, tramo=None, hasta=None, sale=None, z=0.2, entra="aparece", **kw):
    """Una figura que actúa (criollos, mula, trabajadores…): una capa `imagen` de la Mesa con su ciclo v7 como datos. `alto`: alto del
    lienzo en px; `y_pies`: dónde pisa. `semilla` desfasa el ciclo (cada figura arranca en otro cuadro y un poco después), para que
    un grupo no se mueva a la vez. `bucle=False`: corre una vez y queda en el último cuadro. Las pausas mientras la cámara se mueve
    las pone el motor (`riel_motor`, §25.3): aquí no se sabe dónde está la cámara."""
    lista, (W, H), pie = cuadros_figura(accion)
    if tramo:
        a, b = TRAMOS_FIGURA[accion][tramo]
        lista = lista[a:b]
    w = round(alto * W / H)
    y = round(y_pies - (pie - 0.5) * alto)
    n = len(lista)
    desfase = (semilla * 5) % n if bucle else 0
    retraso = round(((semilla * 37) % 9) / 30, 2)          # 0 a 0,27 s: no arrancan todas en el mismo cuadro
    cu = {"lista": list(lista), "cps": cps, "desfase": desfase, "bucle": bucle, "semilla": semilla}
    if hasta is not None:
        cu["hasta"] = round(hasta, 2)
    c = {"tipo": "imagen", "src": lista[desfase], "x": round(x), "y": y, "w": w, "en": round(en, 2), "entra": entra, "z": z,
                       "cuadros": dict(cu, arranca=round(en + retraso, 2)), "figura": accion, "sombra": False, **kw}
    if voltea:
        c["voltea"] = True
    if sale is not None:
        c["sale"] = round(sale, 2)
    return c


def grupo(miembros, alto, cps=8, bucle=True):
    """Un grupo de figuras que actúan para un recorte del corcho (`figuras` de la pieza, §25.3): `miembros` = [(acción, dx, semilla,
    voltea)], con dx desde el centro de la pieza y los pies en dy = 0 (el borde de abajo de la caja lo pone quien clava). Cada una
    arranca en otro cuadro (su semilla) y un poco después que la anterior: el grupo protesta sin moverse a la vez."""
    out = []
    for accion, dx, semilla, voltea in miembros:
        lista, (W, H), pie = cuadros_figura(accion)
        n = len(lista)
        out.append({"lista": list(lista), "cps": cps, "desfase": (semilla * 5) % n if bucle else 0, "bucle": bucle, "semilla": semilla,
                    "arranca_tras": round(((semilla * 37) % 9) / 30, 2), "dx": dx, "dy": round((1 - pie) * alto), "w": round(alto * W / H), "voltea": voltea})
    return out


# ───────── los lentes según la pose de la cara (§25.7; tanda 4 del A7) ─────────
# Las variantes del recorte de los lentes: su archivo, su tamaño en px y el centro de cada cristal (el de la izquierda primero).
# `frente` es el de la muestra 18; `tres-cuartos` (Higgsfield gpt_image_2_6, 3 dic 2026, recursos_v7.md §tanda 4) tiene el cristal
# lejano, más angosto, a la izquierda: va tal cual en una cara tres-cuartos-izq y en espejo en una tres-cuartos-der. No hay
# variante de perfil: en el Ep. 1 ninguna cara con lentes está de perfil (si hace falta, el motor falla y se genera).
LENTES = {
    "frente": {"src": "compartido/imagenes/expediente/recortes/lentes-oscuros.png", "px": (940, 410), "centros": ((250, 190), (704, 187))},
    "tres-cuartos": {"src": "compartido/imagenes/expediente/recortes/lentes-oscuros-34.png", "px": (1275, 696), "centros": ((385, 325), (885, 320))},
}
POSE_LENTES = {"frente": ("frente", False), "tres-cuartos-izq": ("tres-cuartos", False), "tres-cuartos-der": ("tres-cuartos", True)}


@lru_cache(maxsize=None)
def _caras():
    import json
    d = json.loads((Path(__file__).resolve().parent / "caras_v7.json").read_text())
    return {k: v for k, v in d.items() if not k.startswith("_")}


def cara(src):
    """{pose, ojos} de una imagen del catálogo de caras (scripts/caras_v7.json), o None si no está medida."""
    if not src:
        return None
    clave = src[len(EXPR_V7):] if src.startswith(EXPR_V7) else src
    return _caras().get(clave)


def a_foto(px, py, origen, recorte, ancho_foto=1.0, aspecto=0.8, borde=0.06):
    """Un punto de la imagen de origen (px) en fracciones del ancho de la foto de expediente (Foto.tsx: la ventana empieza en el
    borde de la instantánea, 6 % del ancho, y la imagen se escala para que `recorte.ancho` del origen llene la ventana)."""
    vw = 1 - 2 * borde
    cw = recorte["ancho"] * origen
    e = vw / cw
    left = -(recorte["cx"] * origen - cw / 2) * e
    top = -(recorte["cy"] * origen - cw / aspecto / 2) * e
    return borde + left + px * e, borde + top + py * e


def puesta_lentes(img, aspecto=0.8):
    """Dónde va el par de lentes sobre la cara `img` ({src, origen, recorte}): la variante que pide su pose, con los cristales sobre
    los ojos (escala por la distancia entre los ojos, giro por la línea de los ojos). Devuelve {src, x, y, ancho, rot, espejo} en
    fracciones del ancho de la foto, o un texto con el error."""
    import math
    c = cara(img.get("src"))
    if not c:
        return f"la cara {str(img.get('src')).rsplit('/', 1)[-1]} no tiene ancla de ojos en scripts/caras_v7.json"
    if c["pose"] not in POSE_LENTES:
        return f"no hay lentes para la pose «{c['pose']}» ({str(img.get('src')).rsplit('/', 1)[-1]}): generar la variante"
    var, espejo = POSE_LENTES[c["pose"]]
    L = LENTES[var]
    (e1, e2) = [a_foto(x, y, img["origen"], img["recorte"], aspecto=aspecto) for x, y in c["ojos"]]
    (l1, l2) = L["centros"]
    W, H = L["px"]
    if espejo:
        l1, l2 = (W - l2[0], l2[1]), (W - l1[0], l1[1])
    de = math.hypot(e2[0] - e1[0], e2[1] - e1[1])
    dl = math.hypot(l2[0] - l1[0], l2[1] - l1[1])
    ancho = de * W / dl
    giro = math.atan2(e2[1] - e1[1], e2[0] - e1[0]) - math.atan2(l2[1] - l1[1], l2[0] - l1[0])
    k = ancho / W
    ox, oy = (W / 2 - (l1[0] + l2[0]) / 2) * k, (H / 2 - (l1[1] + l2[1]) / 2) * k
    cx = (e1[0] + e2[0]) / 2 + ox * math.cos(giro) - oy * math.sin(giro)
    cy = (e1[1] + e2[1]) / 2 + ox * math.sin(giro) + oy * math.cos(giro)
    return {"src": L["src"], "x": round(cx, 4), "y": round(cy, 4), "ancho": round(ancho, 4), "rot": round(math.degrees(giro), 2), "espejo": espejo, "pose": c["pose"],
            "ojos": [[round(e1[0], 4), round(e1[1], 4)], [round(e2[0], 4), round(e2[1], 4)]]}
