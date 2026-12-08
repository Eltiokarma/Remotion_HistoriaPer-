"""El motor del animatic sobre la línea de tiempo (DIRECCION_EXPEDIENTE §17–§19; modelo: la muestra 20 B), compartido.

Nació en el Ep. 1 A4 (`videos/005-la-plata-y-el-mercurio/riel_lib.py` y `animatic_construir.py`, 1 de diciembre de 2026) y se subió
aquí el 2 de diciembre para el Ep. 2 A3, sin cambiar lo que escribe el Ep. 1 (su `escenas.json` sale idéntico). Arma los datos
de la escena del catálogo `src/escenas/Riel/`.

Qué hace: lee `linea.json` y le pone la escala por tramo; convierte cada `ancla_voz` en segundos de la escena (marcas por
palabra de `voz_palabras.json`); guarda las piezas del tablero de todo el episodio (lo clavado queda); calcula flechas de borde
a borde; arma la cámara sola («cerca de lo que se nombra») y comprueba, con `expediente_lib.resolver_anclas`, que nada entre
antes de ser nombrado: si algo entra antes, el constructor termina con error y no escribe `escenas.json`.

Uso, en el `animatic_construir.py` de un episodio:

    import riel_motor as M
    EP = M.Episodio(carpeta, RESPIROS, ESCALAS, RIEL)
    M.iniciar(EP, COLA)                 # deja EP, V, COLA a la vista de `Esc`
    S = M.Esc("s00", "sección", 3, "cambio"); S.pz(...); S.fl(...); S.cierra()
    # M.ESC: [(escena, props)] en orden; M.MASCOTAS: lo que hizo cada mascota
"""
import copy
import difflib
import json
import sys
from pathlib import Path

HIST = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(HIST / "scripts"))
import expediente_lib as X  # noqa: E402
import riel_compone as C  # noqa: E402
import riel_comprueba  # noqa: E402
import riel_piezas as PZ  # noqa: E402
from mesa_lib import Voz  # noqa: E402

PUB = HIST / "public"
MARCO = {"lado": 14, "pie": 46}
# con el riel de cuadro arriba (x entre RIEL_X), la franja de pantalla 0–BAJO_RIEL queda detrás de él: nada del corcho asoma ahí (px de pantalla;
# el riel llega a 104 y ningún cartel sube de 140-150). Las etiquetas de los hitos cuelgan de la cinta a FRANJA_RIEL px de su eje
# (`FRANJA` de `src/components/expediente/Linea.tsx`).
BAJO_RIEL = 150
RIEL_X = (124, 1796)               # ancho del riel de cuadro en pantalla (`FRANJA_CUADRO` de riel_comprueba)
LEJOS_RIEL = 0.7                   # el arreglo bajo el riel no aleja la cámara por debajo de esto (la toma «de mapa» de riel_comprueba)
AIRE_RIEL = 200                    # lo enfocado, desde aquí (px de pantalla), con aire bajo el riel de cuadro (pedido de Gerson, 2026-12-05)
FRANJA_RIEL = {"cerca": 205, "lejos": 356}
ENTRA_VENTANA = 1.25               # s: lo que tarda la cámara en entrar en una foto que cobra vida (transición 1)   # el marco de papel de una ventana (igual que MARCO_VENTANA en src/escenas/Riel/Escena.tsx)
FALTAN = []                        # recursos de planos_v4 que no llegaron: (ruta pedida, lo que se usó)


def rec(ruta, respaldo=None):
    """Un recurso de public/: si todavía no llegó, usa el respaldo (lo del A3) y lo anota."""
    if (PUB / ruta).exists():
        return ruta
    FALTAN.append((ruta, respaldo))
    if respaldo is None or not (PUB / respaldo).exists():
        raise SystemExit(f"falta el recurso {ruta} y no hay respaldo")
    return respaldo


class Episodio:
    def __init__(self, carpeta, respiros, escalas, riel, linea=None, a3="lugares_a3.json"):
        """`carpeta`: la del episodio (narracion_tiempos.json, voz_palabras.json, linea.json). `linea`: ya leída y preparada (si el
        `linea.json` del episodio trae extensiones que `leer_linea` no admite). `a3`: los lugares de un animatic anterior, si hay."""
        carpeta = Path(carpeta)
        self.carpeta = carpeta
        self.V = Voz(carpeta, respiros)
        self.T = self.V.T
        self.PAL = json.loads((carpeta / "voz_palabras.json").read_text(encoding="utf-8"))
        self.linea = linea if linea is not None else X.leer_linea(carpeta / "linea.json")
        for t in self.linea["tramos"]:
            t["px_por_ano"] = escalas[t["id"]]
        self.linea["px_por_ano"] = escalas["resto"]
        for h in self.linea["hitos"]:
            h.update(riel.get(h["id"], {}))
            if len(h["fuente"]) > 34:      # en la etiqueta va la página; la cita completa queda en linea.json
                # se corta en el paréntesis o en el «;» (otra cita), nunca en el punto de «p. 90» (salía «Quiroz p»,
                # auditoría tipográfica 2026-12-08); si aún no cabe, en la última coma antes de 40 caracteres
                f = h["fuente"].split(" (")[0].split(";")[0].strip()
                h["fuente"] = f if len(f) <= 40 else f[:40].rsplit(",", 1)[0]
            h["fuente"] = C.forma_ref(h["fuente"])      # «Quiroz p. 66» → «Q, P. 66», como las tiras (bloque 3)
            for k in ("escena", "tramo", "nota"):
                h.pop(k, None)
        self.linea = {k: self.linea[k] for k in ("desde", "hasta", "px_por_ano", "tramos", "hitos")}
        self.H = {h["id"]: h for h in self.linea["hitos"]}
        self.piezas, self.hitos, self.flechas, self.hilos = {}, {}, [], []   # lo que queda en el tablero, con su escena
        self.cam = None             # dónde quedó la cámara al terminar la escena anterior
        self.cursor = None
        self.A3 = json.loads((carpeta / a3).read_text(encoding="utf-8")) if a3 and (carpeta / a3).exists() else None
        self.avisos, self.n_anclas = [], 0
        self.errores, self.arreglos, self.estricto, self.fines = [], [], False, {}   # las comprobaciones de §20 (riel_comprueba); `estricto`: los errores detienen al constructor
        # el sistema de composición (§22, riel_compone)
        self.rot_fl, self.fl_ids = [], []          # rótulos de flecha ya puestos (obstáculos) y qué piezas une cada flecha
        self.lit, self.atenuadas = set(), set()    # lo encendido y lo atenuado al terminar la escena anterior
        self.t0 = 0.0                              # segundo del episodio en que empieza la escena que se arma (fase de la deriva)
        self.aplanar = []                          # ventanas que hay que aplanar a una imagen (scripts/aplanar.mjs)
        self.cuenta = {"piezas_movidas": 0, "flechas_enrutadas": 0, "textos_movidos": 0, "carteles_apagados": 0, "cartelas": 0, "tamanos": 0, "etiquetas_de_lado": 0, "bordes_igualados": 0, "pies": 0, "atenuaciones": 0, "encuadres_abiertos": 0, "encuadres_corridos": 0, "tomas_fundidas": 0}
        self.equivalencias = []      # (escena, segundo, texto, nota): las líneas en soles de hoy (§26), en el orden del episodio
        self.lentes_puestos = []     # (escena, pieza, cara, pose, variante, espejo, segundo): para el informe de la tanda 4 (§25.7)
        self.hitos_caja = C.cajas_hitos(self.linea, X.x_de_ano, X.ano_de)
        # el arreglo de las tomas bajo el riel de cuadro (`Esc._bajo_riel`, auditoría del riel del Ep. 1, 2026-12-05): por ahora solo
        # lo pide el Ep. 1. En el Ep. 3 también saca lo que asoma bajo el riel, pero achica letra y referencias y suma avisos de
        # composición: no es solo para mejor y queda apagado hasta revisarlo allí
        self.bajo_riel = False
        self.sello_ancho = {}      # ancho de cada sello que el motor tuvo que ensanchar (§24.1), para las escenas que siguen
        self.dichas = []           # el riel con memoria (§24.6): [(año, texto)] de las fechas que la voz ya dijo, la más reciente al final
        self.ano_de_hito = {h["id"]: int(h["fecha"][:4]) for h in self.linea["hitos"]}
        # los personajes que actúan (§25): la persona de cada foto y sus expresiones [(escena, {en, src, origen, recorte, fondo})]
        self.persona, self.expr = {}, {}

    def x(self, ano):
        return round(X.x_de_ano(self.linea, ano))

    def ancla(self, s, texto):
        """Segundo de la escena en que la voz empieza a decir `texto` (con los respiros de montaje ya contados)."""
        fr = self.T[s]["frases"]
        t, metodo, frase = X.tiempo_de_ancla(texto, fr, self.PAL.get(s))
        i = next(k for k, f in enumerate(fr) if f["texto"] == frase)
        t = min(max(t, fr[i]["desde"]), fr[i]["hasta"])
        return round(t + self.V.corre(s, i), 2)

    def respiro(self, s, texto):
        """(fin, siguiente): el segundo en que termina la frase que contiene `texto` y el segundo en que empieza la siguiente (o
        termina la voz de la escena). Lo que hay entre los dos es el respiro que sigue a esa frase."""
        fr = self.T[s]["frases"]
        _, _, frase = X.tiempo_de_ancla(texto, fr, None)
        i = next(k for k, f in enumerate(fr) if f["texto"] == frase)
        sig = round(fr[i + 1]["desde"] + self.V.corre(s, i + 1), 2) if i + 1 < len(fr) else round(self.V.total(s), 2)
        return self.V.FIN(s, i), sig

    def fin(self, s, texto):
        """Segundo en que termina la frase que contiene `texto`."""
        fr = self.T[s]["frases"]
        _, _, frase = X.tiempo_de_ancla(texto, fr, None)
        i = next(k for k, f in enumerate(fr) if f["texto"] == frase)
        return self.V.FIN(s, i)

    # ── los lugares del A3, movidos a la voz nueva ──
    def _mapa(self, s):
        fo, fn = self.A3["tiempos"][s]["frases"], self.T[s]["frases"]
        mapa, usados = {}, set()
        for i, f in enumerate(fo):
            mejor = max(((difflib.SequenceMatcher(None, f["texto"], g["texto"]).ratio(), j) for j, g in enumerate(fn) if j not in usados), default=(0, None))
            if mejor[0] >= 0.72:
                mapa[i] = mejor[1]
                usados.add(mejor[1])
        resp = sorted((r["en"], r["dura"]) for r in self.A3["escenas"][s]["respiros"])

        def f(tau):
            if tau <= 0.05:
                return tau
            m = tau
            for en, d in resp:
                m = m - d if m > en + d else (en if m > en else m)
            ant = [i for i, q in enumerate(fo) if q["desde"] <= m]
            if not ant:
                return tau
            i = ant[-1]
            if i not in mapa:
                return None
            j = mapa[i]
            if m <= fo[i]["hasta"]:
                r = (m - fo[i]["desde"]) / max(0.01, fo[i]["hasta"] - fo[i]["desde"])
                return round(self.V.W(s, j) + r * (fn[j]["hasta"] - fn[j]["desde"]), 2)
            if i + 1 < len(fo) and mapa.get(i + 1) == j + 1:     # en la pausa: la misma fracción de la pausa nueva (con su respiro)
                r = (m - fo[i]["hasta"]) / max(0.01, fo[i + 1]["desde"] - fo[i]["hasta"])
                return round(self.V.FIN(s, j) + r * (self.V.W(s, j + 1) - self.V.FIN(s, j)), 2)
            return round(self.V.FIN(s, j) + min(m - fo[i]["hasta"], 1.0), 2)
        return f

    def _mover(self, x, f, base=None):
        TI = {"en", "sale", "hasta", "subraya", "tacha", "llena", "traba", "recta", "residuos"}
        if isinstance(x, dict):
            out = {}
            for k, v in x.items():
                if k in TI and isinstance(v, (int, float)):
                    n = f(v)
                    out[k] = n if n is not None else base
                else:
                    out[k] = self._mover(v, f, out.get("en", base))
            return out
        if isinstance(x, list):
            return [self._mover(v, f, base) for v in x]
        return x

    def lugar(self, s, celda, quita=()):
        """Las capas de un lugar del A3 (celda de la Mesa), con sus tiempos en la voz nueva. Lo que nombraba una frase que ya no existe, sale."""
        f = self._mapa(s)
        out = []
        for c in self.A3["escenas"][s]["celdas"][str(celda)]:
            if any(q in json.dumps(c, ensure_ascii=False) for q in quita):
                continue
            en = f(c.get("en", 0))
            if en is None:
                continue
            out.append(self._mover(copy.deepcopy(c), f, en))
        return out

    def fijas(self, s, quita=()):
        f = self._mapa(s)
        out = [self._mover(copy.deepcopy(c), f, 0) for c in self.A3["escenas"][s]["fijas"] if f(c.get("en", 0)) is not None and not any(q in json.dumps(c, ensure_ascii=False) for q in quita)]
        return out

    def rotulos(self, s):
        f = self._mapa(s)
        return [self._mover(copy.deepcopy(r), f, 0) for r in self.A3["escenas"][s]["rotulos"] if f(r.get("en", 0)) is not None]


# ───────── el año que dice la voz (§24.6: ninguna fecha de la memoria entra antes de que la voz la diga) ─────────
_UNI = {"un": 1, "uno": 1, "dos": 2, "tres": 3, "cuatro": 4, "cinco": 5, "seis": 6, "siete": 7, "ocho": 8, "nueve": 9}
_ESP = {"diez": 10, "once": 11, "doce": 12, "trece": 13, "catorce": 14, "quince": 15, "dieciseis": 16, "diecisiete": 17, "dieciocho": 18, "diecinueve": 19,
        "veinte": 20, "veintiuno": 21, "veintiun": 21, "veintidos": 22, "veintitres": 23, "veinticuatro": 24, "veinticinco": 25, "veintiseis": 26, "veintisiete": 27,
        "veintiocho": 28, "veintinueve": 29}
_DEC = {"treinta": 30, "cuarenta": 40, "cincuenta": 50, "sesenta": 60, "setenta": 70, "ochenta": 80, "noventa": 90}
_CEN = {"quinientos": 500, "seiscientos": 600, "setecientos": 700, "ochocientos": 800, "novecientos": 900}


def anos_dichos(texto):
    """[(año, palabras)] de los años dichos con palabras en `texto` («mil setecientos cincuenta y ocho» → 1758)."""
    import unicodedata
    pal = "".join(c for c in unicodedata.normalize("NFD", texto.lower()) if unicodedata.category(c) != "Mn")
    w = "".join(c if c.isalpha() else " " for c in pal).split()
    orig = "".join(c if c.isalpha() or c.isspace() else " " for c in texto).split()
    out = []
    for i, x in enumerate(w):
        if x != "mil":
            continue
        n, j = 1000, i + 1
        if j < len(w) and w[j] in _CEN:
            n += _CEN[w[j]]; j += 1
        if j < len(w) and w[j] in _ESP:
            n += _ESP[w[j]]; j += 1
        elif j < len(w) and w[j] in _DEC:
            n += _DEC[w[j]]; j += 1
            if j + 1 < len(w) and w[j] == "y" and w[j + 1] in _UNI:
                n += _UNI[w[j + 1]]; j += 2
        elif j < len(w) and w[j] in _UNI:
            n += _UNI[w[j]]; j += 1
        if n > 1000:
            out.append((n, " ".join(orig[i:j])))
    return out


def caja(p):
    """(x, y, ancho, alto) de la caja visible de una pieza, medida con la fuente real (`riel_compone.caja_pieza`, §22)."""
    b = C.caja_pieza(p, MARCO)
    return (b[0] + b[2]) / 2, (b[1] + b[3]) / 2, b[2] - b[0], b[3] - b[1]


def borde(c, hacia, margen=16):
    """Punto del borde de la caja `c` en dirección al punto `hacia`."""
    x, y, w, h = c
    dx, dy = hacia[0] - x, hacia[1] - y
    if dx == 0 and dy == 0:
        return [x, y]
    k = min((w / 2 + margen) / abs(dx) if dx else 9e9, (h / 2 + margen) / abs(dy) if dy else 9e9)
    return [round(x + dx * k), round(y + dy * k)]


def encuadre(cajas, emax=1.3, emin=0.6):
    """Cámara que mira un grupo de cajas, con los márgenes de seguridad de §22 (C.CUADRO, px de pantalla): 110 a los lados, 80
    abajo; arriba la cinta (su eje a 110 px del borde) si entra sin alejarse más de un 28 %; si no, el riel de cuadro y 150 px."""
    m = C.CUADRO
    x0 = min(c[0] - c[2] / 2 for c in cajas); x1 = max(c[0] + c[2] / 2 for c in cajas)
    y0 = min(c[1] - c[3] / 2 for c in cajas); y1 = max(c[1] + c[3] / 2 for c in cajas)
    e = max(emin, min(emax, (1920 - 2 * m["lado"]) / max(1, x1 - x0)))
    e2 = min(e, (1080 - m["abajo"]) / (y1 + m["cinta"]))            # con la cinta arriba y lo de abajo dentro del margen
    if e2 >= max(emin, e * 0.72):
        return {"x": round((x0 + x1) / 2), "y": round(540 / e2 - m["cinta"]), "escala": round(e2, 3)}
    e = max(emin, min(e, (1080 - m["arriba"] - m["abajo"]) / max(1, y1 - y0)))     # la cinta sale de cuadro: queda el riel de cuadro
    return {"x": round((x0 + x1) / 2), "y": round(max(540 / e - m["cinta"], y0 + (540 - m["arriba"]) / e)), "escala": round(e, 3)}


def _a_margen(enc, cj, banda=(72, 120), casi=64, meta=None):
    """Rejilla de pantalla (COMPOSICION_PANTALLA.md, Karma 2026-12-08): si el borde izquierdo de lo enfocado (`cj`, cajas del mundo
    x0, y0, x1, y1) queda apenas a la derecha de la banda del margen (96 ± 24 px de pantalla, la de `composicion_comprueba.LINEAS_X`),
    a `casi` px o menos (la tolerancia de la rejilla en x), la cámara se corre hasta dejarlo en `meta` (el margen del encuadre, C.CUADRO["lado"]); lo mismo, en espejo,
    con el borde derecho. Un borde que ya cae en su banda no se toca. Sin esto, el
    encuadre centra el grupo y la pieza de la orilla queda a 9 px de la línea, «sin ninguna línea de alineación»."""
    e, meta = enc["escala"], C.CUADRO["lado"] if meta is None else meta
    x0, x1 = min(c[0] for c in cj), max(c[2] for c in cj)
    sl, sr = 960 + (x0 - enc["x"]) * e, 960 + (x1 - enc["x"]) * e
    dentro = lambda v, b: b[0] <= v <= b[1]
    der = (1920 - banda[1], 1920 - banda[0])
    if dentro(sl, banda) or dentro(sr, der):
        return enc
    if banda[1] < sl <= banda[1] + casi:            # todo se corre a la izquierda: el borde derecho se aleja del suyo
        return dict(enc, x=round(enc["x"] + (sl - meta) / e))
    if der[0] - casi <= sr < der[0]:                # en espejo
        return dict(enc, x=round(enc["x"] - (1920 - meta - sr) / e))
    return enc


def _franja_riel(enc, c, hasta):
    """Área (px del mundo) de la caja `c` que cae en la franja de pantalla 0–`hasta` bajo el riel de cuadro, con la cámara `enc`."""
    e = enc["escala"]
    x0, y0 = enc["x"] - 960 / e, enc["y"] - 540 / e
    it = C.inter(c, (x0 + RIEL_X[0] / e, y0, x0 + RIEL_X[1] / e, y0 + hasta / e))
    return it[0] * it[1] if it else 0.0


def _busca_bajo_riel(enc, cj, otras, bajo):
    """(cámara, penalización): recentra y, si no alcanza, se aleja hasta un 14 % (`Esc._bajo_riel`). `cj`: lo enfocado; `otras`:
    lo demás con texto; `bajo`: las etiquetas de los hitos."""
    e0 = enc["escala"]
    x0, x1, y0, y1 = min(c[0] for c in cj), max(c[2] for c in cj), min(c[1] for c in cj), max(c[3] for c in cj)

    def libre(e):
        """(medio hueco en x, valores de dy) con escala `e`: lo enfocado dentro de sus márgenes (arriba, el duro de 150 px)."""
        lx = (1920 - 2 * C.CUADRO["lado"]) / e - (x1 - x0)
        ya, yb = y1 - (540 - C.CUADRO["abajo"]) / e - enc["y"], y0 + (540 - C.CUADRO["arriba"]) / e - enc["y"]
        ds = {d for d in range(int(ya) // 20 * 20, int(yb) + 1, 20) if ya <= d <= yb and enc["y"] + d >= 540 / e - C.CUADRO["cinta"]}
        return lx, sorted(ds | ({0} if ya <= 0 <= yb else set()))

    def pena(dx, dy, e):
        cam = {"x": enc["x"] + dx, "y": enc["y"] + dy, "escala": e}
        v = (cam["x"] - 960 / e, cam["y"] - 540 / e + C.RIEL_CUADRO / e, cam["x"] + 960 / e, cam["y"] + 540 / e)
        tot = 0.0
        for c in otras:
            it = C.inter(c, v)
            f = it[0] * it[1] / C.area(c) if it else 0
            if 0.03 < f < 0.97:
                tot += min(f, 1 - f) * C.area(c)
        tot += sum(_franja_riel(cam, c, BAJO_RIEL) for c in otras + bajo) + sum(_franja_riel(cam, c, AIRE_RIEL) for c in cj)
        return tot
    base = pena(0, 0, e0)
    if base <= 400:
        return enc, base
    mejor = None
    for f in (1.0, 0.93, 0.86):
        e = round(e0 * f, 3)
        if f < 1 and e < min(e0, LEJOS_RIEL):
            break       # alejarse no lleva a una toma de mapa (riel_comprueba: escala < 0,7)
        lx, ds = libre(e)
        for dx in range(-int(max(0, lx) / 2) // 20 * 20, int(max(0, lx) / 2) + 1, 20):
            for dy in ds:
                c = (round(pena(dx, dy, e) / 2000), round((1 - f) * 4000 + abs(dx) + abs(dy)), dx, dy, e)
                if mejor is None or c[:2] < mejor[:2]:
                    mejor = c
        if mejor and mejor[0] == 0:
            break       # ya no asoma nada: no se aleja más
    if mejor and (mejor[2] or mejor[3] or mejor[4] != e0):
        p = pena(mejor[2], mejor[3], mejor[4])
        if p < base - 400:
            return dict(enc, x=enc["x"] + mejor[2], y=round(enc["y"] + mejor[3]), escala=mejor[4]), p
    return enc, base


# ───────── el estado del episodio que se está armando (uno por proceso) ─────────
EP = V = None
COLA = {}
ESC = []        # [(Esc, props)] en orden
MASCOTAS = []   # (n.º del guion, escena, escalón, qué hace)
YV, WV = 900, 640          # fila de ventanas y su ancho
PROBAR_FALLA = "CORREG"    # con --probar-falla, la pieza que se adelanta 0,7 s para probar la regla del ancla


def iniciar(ep, cola, yv=900, wv=640, probar_falla="CORREG"):
    """Deja a la vista de `Esc` el episodio, las colas por escena y las medidas de la fila de ventanas."""
    global EP, V, COLA, YV, WV, PROBAR_FALLA
    EP, V, COLA, YV, WV, PROBAR_FALLA = ep, ep.V, cola, yv, wv, probar_falla
    ESC.clear()
    MASCOTAS.clear()


def fondo_img(src, w=2040, z=-0.3, nivel=0.85):
    return {"tipo": "imagen", "src": src, "x": 960, "y": 540, "w": w, "en": 0, "id": "fondo", "sombra": False, "entra": "corte", "z": z, "apaga": [{"en": 0, "nivel": nivel, "dura": 0.01}]}


def capa_img(src, x, y, w, en, entra="cae", z=0.1, **kw):
    return {"tipo": "imagen", "src": src, "x": x, "y": y, "w": w, "en": round(en, 2), "entra": entra, "z": z, **kw}


def capa_txt(texto, x, y, en, size=40, color="papel", w=1500, **kw):
    return {"tipo": "texto", "texto": texto, "x": x, "y": y, "w": w, "en": round(en, 2), "size": size, "color": color, "fuente": kw.pop("fuente", "imprenta"), "respaldo": kw.pop("respaldo", True), **kw}


class Esc:
    """Una escena: lo nuevo que se clava, las ventanas, la cámara y lo fijo."""

    def __init__(self, s, seccion, intensidad, cambio, intencion=""):
        self.s, self.k = s, int(s[1:])
        self.meta = (seccion, intensidad, cambio, intencion)
        self.vent, self.ev, self.anc, self.chequeo = [], [], {}, []
        self.luces, self.masc, self.actas, self.cruces, self.sorp, self.sfx, self.oculto, self.rot_cuadro = {}, [], [], [], [], [], [], []
        self.encima, self.rotulos, self.tomas_extra, self.tiende, self.beats = [], [], [], None, {}
        self.encima_camara = []     # la Mesa de encima puede tener su cámara (la apertura con mapa: un solo zoom)
        self.dichas, self.cuentas = [], []   # la memoria del riel (§24.6): fechas dichas en esta escena y cuentas pedidas
        self.abajo = []                      # rótulos bajo la línea del riel de cuadro (G5/G9, Ep. 1): [{ano, texto, iconos, en, sale, fila, ancla}]
        self.olvidar, self.marcas_extra, self.cursor_mapa = [], [], {}   # la línea clara en todo el Ep. 1 (auditoría del riel, 2026-12-05): ver `olvida`, `marca`, `cursor_en`
        self.focos = []                      # la luz de foco del corcho (§25.2): [(pieza, desde, hasta pedido)]
        self.fin = round(V.total(s) + COLA[s], 2)

    def A(self, texto):
        return EP.ancla(self.s, texto)

    def F(self, texto):
        return EP.fin(self.s, texto)

    def _difiere(self, e):
        """Si la cámara está dentro de una foto en ese segundo, lo nuevo se clava al volver."""
        for v in self.vent:
            if v["a"] - 0.2 <= e < v["b"]:
                v["n"] += 1
                return round(v["b"] + 0.55 + 0.4 * v["n"], 2), f"la cámara está dentro de la foto «{v['pie']}» cuando la voz la nombra: se clava al volver al corcho"
        return e, None

    def _reg(self, pid, ancla, en, desfase, motivo, tras, difiere=True):
        t0 = self.anc[tras] if tras else (self.A(ancla) if ancla is not None else None)
        if t0 is None:
            raise SystemExit(f"{self.s}/{pid}: sin ancla de voz")
        e = en if en is not None else round(t0 + desfase, 2)
        if tras and en is None:
            e = round(max(e, (EP.piezas[tras][1]["en"] if tras in EP.piezas else EP.hitos[tras]["en"]) + desfase), 2)
        m2 = None
        if difiere:
            e, m2 = self._difiere(e)
        self.anc[pid] = t0
        it = {"id": f"{self.s}/{pid}", "ancla": t0, "en": e}
        if motivo or m2:
            it["tarde_motivo"] = motivo or m2
        self.chequeo.append(it)
        return e

    def _obst(self):
        """Lo que ya ocupa sitio en el corcho: [(id, tipo, caja, en, sale)] (tiempos de esta escena; None = desde siempre / no sale)."""
        out = []
        for pid, (k, p, mods, _) in EP.piezas.items():
            if p["tipo"] == "fuera":
                continue
            sale = next((kw["sale"] if km == self.k else -1 for km, kw in mods if "sale" in kw), p.get("sale") if k == self.k else (-1 if "sale" in p else None))
            if sale == -1:
                continue
            out.append((pid, p["tipo"], C.caja_pieza(p, MARCO), p["en"] if k == self.k else None, sale))
        out += [(hid, "hito", c, None, None) for hid, c in EP.hitos_caja.items() if EP.H[hid].get("rotulo")]
        return out

    def pz(self, pid, tipo, ano, dx, y, ancho, ancla=None, en=None, desfase=0.1, motivo=None, tras=None, cam=True, libre=False, sobre=(), reserva=None, corredor=(), **kw):
        """Clava una pieza. El motor la mide y, si su caja choca con otra (o con una etiqueta del riel), la corre al sitio libre más
        cercano de la retícula (§22.3). `libre`: se encima a propósito (se declara). `sobre`: ids que sí puede pisar.
        `reserva` = (izq, arriba, der, abajo) en fracción del ancho: sitio para la utilería que le llegará a una foto.
        `corredor`: {id: rótulo} de las piezas a las que la unirá una flecha: queda separada de ellas lo que mide ese rótulo."""
        if "--probar-falla" in sys.argv and pid == PROBAR_FALLA:    # la prueba de la regla: los corregidores, 0,7 s antes de que la voz los nombre (el defecto del A3)
            en = round(self.A(ancla) - 0.7, 2)
        persona = kw.pop("persona", None)
        e = self._reg(pid, ancla, en, desfase, motivo, tras)
        p = {"id": pid, "tipo": tipo, "x": EP.x(ano) + dx, "y": y, "ancho": ancho, "en": e, **kw}
        if p.get("sello"):
            p["sello"] = self._sello(pid, p["sello"], p.get("bando"))
        if tipo in ("ficha", "tira"):                     # la referencia al libro, aparte y chica en la esquina (§24.8)
            if p.get("sub"):
                resto, ref = C.separa_ref(p["sub"])
                if ref:
                    p["ref"] = "; ".join(x for x in (p.get("ref"), ref) if x)
                    if resto:
                        p["sub"] = resto
                    else:
                        p.pop("sub")
                    EP.cuenta["referencias"] = EP.cuenta.get("referencias", 0) + 1
            for campo in ("titulo", "texto", "sub"):
                r = C.ref_dentro(p.get(campo))
                if r:
                    EP.errores.append(f"{self.s}: la pieza {pid} lleva la referencia «{r}» dentro de su {campo}: va en `ref=` (§24.8)")
        if tipo in ("ficha", "tira"):                     # tres niveles tipográficos (§22.5)
            nv = C.nivel_corcho(p.get("tam", 28))
            if nv != p.get("tam", 28):
                EP.cuenta["tamanos"] += 1
            p["tam"] = nv
        if tipo == "ficha":                               # cortes de renglón por sentido (bloque 3), si no le suman un renglón
            C.junta_ficha(p)
        if tipo == "foto" and p.get("pie"):               # el pie entra en el borde de su foto, o no va
            tp, a2 = C.tam_pie(p)
            if tp == -1:
                EP.errores.append(f"{self.s}: el pie «{p['pie']}» no entra en la foto {pid} ni a {C.PIE_MIN} px con la foto un 45 % más ancha: acortarlo")
            elif tp:
                p["pieTam"] = tp
                if a2:
                    EP.arreglos.append(f"{self.s}: la foto {pid} pasa de {p['ancho']} a {a2} px de ancho para que entre su pie «{p['pie']}»")
                    p["ancho"] = a2
                EP.cuenta["pies"] += 1
        if tipo in ("ficha", "imagen"):
            p["alto"] = round(caja(p)[3])
        if reserva:
            p["reserva"] = list(reserva)
        if tipo != "fuera" and not libre:
            r = C.ubicar(C.caja_pieza(p, MARCO), tipo, e, self._obst(), libre_de=(pid,) + tuple(sobre), corredor=corredor)
            if r is None:
                EP.errores.append(f"{self.s}: la pieza {pid} no tiene sitio libre en el corcho a {45 * C.MOD} px de donde se pidió: espera o sobra")
            elif r[2] is not None:
                p["x"], p["y"] = p["x"] + r[0], p["y"] + r[1]
                EP.cuenta["piezas_movidas"] += 1
                EP.arreglos.append(f"{self.s}: {pid} se corre ({r[0]:+d}, {r[1]:+d}) px: chocaba con {r[2]}")
        EP.piezas[pid] = (self.k, p, [], ano)
        if tipo == "foto":            # de quién es la cara (§25.1): la declara la escena (`persona=`) o la nombra el archivo del medallón
            EP.persona[pid] = persona or (PZ.persona_de_src(p["src"]) if p.get("src") else None)
        if cam:
            self.ev.append({"t": e, "ids": [pid], "ano": ano})
        return e

    def expresion(self, pid, gesto, ancla=None, en=None, desfase=0.1, motivo=None):
        """La cara (o la postura, si es silueta) de una foto cambia con la frase de la voz (§25.1): corte con fundido corto, sin
        deformar. Sin `ancla` ni `en`, la expresión va desde que la foto se clava. Si el gesto no existe para la persona de la foto, es
        error (`riel_piezas.expresion`)."""
        k, p, _, _ = EP.piezas[pid]
        per = EP.persona.get(pid)
        if p["tipo"] != "foto" or not per:
            raise SystemExit(f"{self.s}/{pid}: una expresión va en una foto con persona (`persona=` al clavarla)")
        try:
            d = PZ.expresion(per, gesto, p)
        except SystemExit as x:
            raise SystemExit(f"{self.s}/{pid}: {x}")
        if ancla is None and en is None:
            if k != self.k:
                raise SystemExit(f"{self.s}/{pid}: la expresión «{gesto}» necesita su ancla de voz (la foto es de otra escena)")
            e = p["en"]
        else:
            e = self._reg(f"{pid}~{gesto}", ancla, en, desfase, motivo, None, difiere=False)
        d["en"] = e
        EP.expr.setdefault(pid, []).append((self.k, d))
        return e

    def _sello(self, pid, sello, bando):
        """Un sello por clase (§24.1). La escena da el texto y, si hace falta, la `clase`; un `tono` suelto ya no se acepta (era
        como se escribía «gris» a mano y se saltaba el sistema: auditoría del A6, §4)."""
        if "tono" in sello:
            raise SystemExit(f"{self.s}/{pid}: el sello «{sello.get('texto')}» trae `tono` ({sello['tono']}); desde el §24 un sello lleva `clase` "
                             f"({', '.join(C.CLASES_SELLO)}) o ninguna (la deduce el motor por la palabra y el bando)")
        return {"texto": sello["texto"], "clase": C.clase_sello(sello["texto"], bando, sello.get("clase")), "en": sello.get("en")}

    def mod(self, pid, ancla=None, en=None, desfase=0.1, motivo=None, **kw):
        """Algo que le pasa después a una pieza ya clavada (un sello, la utilería): `kw` lleva el campo con `en` = None."""
        if "sello" in kw:
            kw["sello"] = self._sello(pid, kw["sello"], EP.piezas[pid][1].get("bando"))
            p0 = EP.piezas[pid][1]
            if p0["tipo"] == "ficha":            # una ficha guarda abajo la franja de su sello, sin correr su borde de arriba (§24.1)
                h = C.franja_sello(p0["ancho"])
                p0["alto"] = round(p0.get("alto", caja(p0)[3]) + h)
                p0["y"] = round(p0["y"] + h / 2)
        e = self._reg(f"{pid}+{'+'.join(kw)}", ancla, en, desfase, motivo, None)
        for v in kw.values():
            for d in (v if isinstance(v, list) else [v]):
                if isinstance(d, dict) and d.get("en", 0) is None:
                    d["en"] = e
        p = EP.piezas[pid][1]
        if p["tipo"] == "foto":                            # lo que se le pega a una foto no puede salirse sobre un vecino (§22.3)
            a, x0, y0 = p["ancho"], p["x"] - p["ancho"] / 2, p["y"] - (p["ancho"] * 0.88 / p.get("aspecto", 0.8) + p["ancho"] * 0.26) / 2
            extra = [(x0 + u["x"] * a - u["ancho"] * a / 2, y0 + u["y"] * a - u["ancho"] * a / 2, x0 + u["x"] * a + u["ancho"] * a / 2, y0 + u["y"] * a + u["ancho"] * a / 2)
                     for u in (kw.get("utileria") or {}).get("piezas", []) + list(kw.get("pegados") or [])]
            if kw.get("exagera"):
                n = kw["exagera"]["nivel"]
                extra.append((p["x"] - a * (0.5 + 0.05 * n), y0 - a * 0.08 * n, p["x"] + a * (0.5 + 0.05 * n), y0 + a * 0.5))
            for bx in extra:
                for oid, ot, oc, oe, osale in self._obst():
                    if oid != pid and ot in C.CON_TEXTO + ("hito",) and (osale is None or osale > e) and C.inter(bx, oc):
                        EP.errores.append(f"{self.s}: lo que se le pega a {pid} ({'+'.join(kw)}) se sale sobre {oid}: pedir `reserva` al clavar la foto")
                        break
        EP.piezas[pid][2].append((self.k, kw))
        return e

    def equivale(self, de, texto, tras, nota="corta", x=None, y=None, dy=0, size=26, pausa=0.15, respiro_min=0.5, ancla=None, nota_tam=None):
        """Una equivalencia en moneda de hoy (§26), declarada como dato: una línea subordinada a la cifra en pesos que entra en el
        respiro que sigue a la frase `tras` (donde la voz dice la cifra), con su asterisco y su nota al pie (`larga`: el método
        entero, una sola vez y antes que ninguna corta; `corta`: las demás). La nota va chica en la esquina de su caja (§24.8).
        `de`: el id de una tira o ficha del corcho (la línea va en una tira pegada debajo) o None para una ventana (devuelve la
        capa de texto, en (x, y), para sumarla a sus capas). Comprueba: «≈» y «*» en el texto, la nota larga antes que las cortas,
        un respiro de al menos `respiro_min` s después de la cifra y que no entre antes de que la cifra se diga."""
        fin, sig = EP.respiro(self.s, tras)
        en = round(fin + pausa, 2)
        if ancla:      # una frase más adelante cuyo respiro es el bueno (se declara)
            fin, sig = EP.respiro(self.s, ancla)
            en = round(fin + pausa, 2)
        if sig - fin < respiro_min:
            EP.errores.append(f"{self.s}: la equivalencia «{texto}» no tiene respiro después de la cifra ({sig - fin:.2f} s entre «…{tras[-30:]}» y la frase "
                              f"que sigue; mínimo {respiro_min} s): no se monta (§26)")
        if "≈" not in texto or "*" not in texto:
            EP.errores.append(f"{self.s}: la equivalencia «{texto}» lleva «≈» y el asterisco (§26)")
        if nota not in C.NOTA_EQUIV:
            raise SystemExit(f"{self.s}: la nota de una equivalencia es «larga» o «corta», no «{nota}»")
        hay_larga = any(e[3] == "larga" for e in EP.equivalencias)
        if nota == "corta" and not hay_larga:
            EP.errores.append(f"{self.s}: la equivalencia «{texto}» lleva la nota corta y todavía no salió la larga (§26: el método entero va primero)")
        if nota == "larga" and hay_larga:
            EP.errores.append(f"{self.s}: la nota larga de las equivalencias va una sola vez en el episodio (§26)")
        EP.equivalencias.append((self.s, en, texto, nota))
        ref = C.NOTA_EQUIV[nota]
        if de is None:
            return capa_txt(texto, x, y, en, size, w=1100, ref=ref)
        p = EP.piezas[de][1]
        x0, y0, x1, y1 = C.caja_pieza(p, MARCO)
        pid = de + "_SOLES"
        q = {"tam": 26, "texto": texto, "ref": ref, **({"refTam": nota_tam} if nota_tam else {})}   # `nota_tam`: la nota a ese tamaño (px del mundo), si la letra de la referencia no alcanza (Ep. 3, C18)
        h = C.caja_pieza({**q, "tipo": "tira", "x": 0, "y": 0, "ancho": 0}, MARCO)[3] * 2
        self.pz(pid, "tira", EP.piezas[de][3], (x if x is not None else (x0 + x1) / 2) - EP.x(EP.piezas[de][3]), round(y1 + 10 + h / 2 + dy), 400,
                en=en, ancla=tras, cam=False, sobre=(de,), texto=texto, ref=ref, tam=26, rot=p.get("rot", 0) * 0.5, **({"refTam": nota_tam} if nota_tam else {}), **({"filete": p["filete"]} if p.get("filete") else {}),
                motivo=f"§26: la equivalencia en soles entra en el respiro que sigue a la cifra ({sig - fin:.1f} s)")
        return en

    def lentes(self, pid, ancla=None, en=None, desfase=0.1, motivo=None, con=()):
        """Los lentes de la exageración caen DESPUÉS de los gestos (§25.7): mueve el par (o los dos) de la `exagera` ya puesta a su
        propio segundo, anclado a la voz, y con él la utilería de `con` («gorra»: lo que también tapa la cara). La cadena se queda
        donde estaba. El constructor pone cada par sobre los ojos de la cara que se ve entonces (`_esc_utileria`)."""
        e = self._reg(f"{pid}+lentes", ancla, en, desfase, motivo, None)
        hay = False
        for _, kw in EP.piezas[pid][2]:
            if kw.get("exagera"):
                kw["exagera"]["lentesEn"] = e
                hay = True
            for u in (kw.get("utileria") or {}).get("piezas", []):
                if u["cual"] in con:
                    u["en"] = e if u["cual"] == con[0] else round(e + 0.3 * con.index(u["cual"]), 2)
        if not hay:
            raise SystemExit(f"{self.s}/{pid}: `lentes` mueve los de una `exagera` ya puesta, y esta foto no tiene")
        return e

    def quita(self, pid, t):
        EP.piezas[pid][2].append((self.k, {"sale": round(t, 2)}))

    def quita_flecha(self, texto, t):
        """Una flecha que ya no hace falta se retira desvaneciéndose (nunca de golpe, §20.3)."""
        for k, f in EP.flechas:
            if f.get("texto") == texto:
                f["sale"] = round(t, 2)

    def hito(self, hid, ancla=None, barra=None, etiqueta=True, desfase=0.1, en=None, foco=9.0, motivo=None):
        h = EP.H[hid]
        e = self._reg(hid, ancla or h["ancla_voz"], en, desfase, motivo or ("sin voz: se recorre en el respiro que sigue a su frase (linea.json)" if en is not None else None), None)
        EP.hitos[hid] = {"k": self.k, "en": e, "etiqueta": etiqueta, "barra": ({"en": round(e + 0.4, 2), "dura": barra} if barra else None), "foco": [[e, round(e + foco, 2)]]}
        self.sfx.append({"en": round(e + 0.25, 2), "nombre": "hoja", "volumen": 0.25})
        # la memoria del riel (§24.6): solo cuenta una fecha que la voz DICE (el año de linea.json en palabras, dentro de la frase
        # del ancla) y desde el segundo en que lo dice; un hito sin voz (`en=`) no deja memoria
        if en is None:
            ano = EP.ano_de_hito[hid]
            frase = next((f["texto"] for f in EP.T[self.s]["frases"] if X._norma(ancla or h["ancla_voz"]) and " ".join(X._norma(ancla or h["ancla_voz"])) in " ".join(X._norma(f["texto"]))), "")
            dichos = [w for n, w in anos_dichos(frase) if n == ano]
            if dichos:
                self.dichas.append((max(e, self.A(dichos[0])), ano, h["fecha"][:4], hid))
        return e

    def cuenta(self, desde, hasta=None, ancla=None, en=None, sale=None, casi=None):
        """La distancia entre dos fechas del riel (§24.6): «23 AÑOS», calculada de `linea.json` (nunca escrita a mano). `desde` y
        `hasta`: ids de hitos; sin `hasta`, el último que dijo la voz. Entra con `ancla` (o `en`), pero nunca antes de que la voz
        haya dicho las dos fechas ni antes de que el cursor llegue a una de ellas; si alguna no se dijo, es un error.
        «CASI N AÑOS»: si las dos fechas de `linea.json` traen mes (y día), el motor mide el intervalo y escribe «CASI» cuando no
        llega a N años enteros (1776-07-17 → 1781-05-18: CASI 5 AÑOS). Si alguna trae solo el año, `casi=True` lo declara como dato
        (con su fuente en `linea.json`/`fuentes.md`); `casi=False` lo prohíbe."""
        self.cuentas.append({"desde": desde, "hasta": hasta, "ancla": ancla, "en": en, "sale": sale, "casi": casi})

    def foco(self, pid, ancla=None, en=None, hasta=None, desfase=0.0):
        """Luz de foco en el corcho (§25.2): desde la frase `ancla` la pieza `pid` queda a plena luz y el resto baja un poco a sombra.
        Sin `ancla` ni `en`, desde que la voz la nombra (su propia ancla). Un solo foco a la vez: dura hasta el siguiente, hasta
        `hasta` o hasta el fin de la escena; se apaga mientras la cámara está dentro de una foto."""
        if pid not in EP.piezas:
            raise SystemExit(f"{self.s}: foco sobre {pid}, que no está en el corcho")
        if ancla is None and en is None:
            if pid not in self.anc:
                raise SystemExit(f"{self.s}/{pid}: el foco necesita su ancla de voz (la pieza no se nombró en esta escena)")
            e = round(self.anc[pid] + desfase, 2)
        else:
            e = self._reg(f"luz:{pid}", ancla, en, desfase, None, None, difiere=False)
        self.focos.append((pid, e, hasta))
        return e

    def _luz(self, piezas):
        """Los tramos de luz de la escena: uno a la vez; cada uno termina donde empieza el siguiente y se corta mientras la cámara
        está dentro de una foto (la entrada y la salida, con su margen) o mientras una pieza se levanta (`foco`)."""
        vivas = {q["id"] for q in piezas}
        fs = sorted(self.focos, key=lambda f: f[1])
        cortes = [(v["a"] - C.LUZ["sale"], v["b"] + 1.0) for v in self.vent] + [(q["foco"][0] - 0.8, q["foco"][1] + 0.8) for q in piezas if q.get("foco")]
        out = []
        for i, (pid, a, h) in enumerate(fs):
            if pid not in vivas:
                EP.errores.append(f"{self.s}: foco sobre {pid}, que no está en el corcho en ese momento")
                continue
            b = min(x for x in (fs[i + 1][1] if i + 1 < len(fs) else None, h, self.fin - 0.2) if x is not None)
            tramos = [[a, b]]
            for ca, cb in cortes:
                nuevos = []
                for x, y in tramos:
                    if cb <= x or ca >= y:
                        nuevos.append([x, y])
                        continue
                    if ca > x:
                        nuevos.append([x, ca])
                    if cb < y:
                        nuevos.append([cb, y])
                tramos = nuevos
            out += [{"id": pid, "en": round(x, 2), "sale": round(y, 2)} for x, y in tramos if y - x >= C.LUZ["minimo"]]
        return out

    def luz(self, hid, a, b):
        self.luces.setdefault(hid, []).append([round(a, 2), round(b, 2)])

    def fl(self, de, a, tipo, texto, ancla=None, en=None, foco=8.0, desfase=0.1, motivo=None, tras=None, curva=None, lado=1, **kw):
        """Una flecha de borde a borde. El motor elige la curva, el lado y el punto del rótulo para que el trazo no cruce ninguna caja
        y el rótulo quede sobre un tramo libre (§22.3); si no hay ruta, es un error."""
        e = self._reg(f"fl:{de}>{a}:{texto}", ancla, en, desfase, motivo, tras)
        ca, cb = C.caja_pieza(EP.piezas[de][1], MARCO), C.caja_pieza(EP.piezas[a][1], MARCO)
        obst = self._obst() + [(i, "rotulo", c, (e0 if k == self.k else None), (s0 if k == self.k else None)) for k, i, c, e0, s0 in EP.rot_fl if k >= self.k - 1]
        r, por = C.enrutar(ca, cb, borde, tipo, texto, e, e + foco, obst, de, a, curva, lado)
        if r is None:
            EP.errores.append(f"{self.s}: la flecha {de} → {a} «{texto}» no tiene ruta libre ({por})")
            c0, c1 = caja(EP.piezas[de][1]), caja(EP.piezas[a][1])
            r = {"de": borde(c0, c1[:2]), "a": borde(c1, c0[:2], 24), "curva": curva, "lado": lado, "pos": 0.5, "aleja": 0, "caja": None}
        elif r["lado"] != lado or r["pos"] != 0.5 or r["aleja"] or (r["curva"] != (C.CURVA_TIPO.get(tipo, 0.1) if curva is None else curva)):
            EP.cuenta["flechas_enrutadas"] += 1
            EP.arreglos.append(f"{self.s}: la flecha {de} → {a} «{texto}» se enruta (curva {r['curva']}, lado {r['lado']}, rótulo al {round(r['pos'] * 100)} %)")
        f = {"de": r["de"], "a": r["a"], "tipo": tipo, "texto": texto, "en": e, "lado": r["lado"], "foco": [[e, round(e + foco, 2)]], **kw}
        if r["curva"] is not None and (curva is not None or r["curva"] != C.CURVA_TIPO.get(tipo, 0.1)):
            f["curva"] = r["curva"]
        if r["pos"] != 0.5:
            f["pos"] = r["pos"]
        if r["aleja"]:
            f["aleja"] = r["aleja"]
        if r["caja"]:
            EP.rot_fl.append((self.k, f"rótulo «{texto}»", r["caja"], e, round(e + foco, 2)))
        EP.fl_ids.append((self.k, e, round(e + foco, 2), de, a))
        EP.flechas.append((self.k, f))
        self.sfx.append({"en": e, "nombre": "pluma", "volumen": 0.25, "dura": 0.9})
        return e

    def hilo(self, hid, pid):
        h, p = EP.H[hid], EP.piezas[pid][1]
        c = C.caja_pieza({k: v for k, v in p.items() if k != "reserva"}, MARCO)
        yh = (262 if h["carril"] == "arriba" else 404) + 52
        EP.hilos.append((self.k, {"de": [EP.x(X.ano_de(h["fecha"])), yh], "a": [round((c[0] + c[2]) / 2), round(c[1] + 8)], "en": round(max(p["en"], EP.hitos[hid]["en"] if EP.hitos[hid]["k"] == self.k else 0) + 0.5, 2)}))

    def ventana(self, vid, ano, dx, pie, capas, ancla=None, hasta=None, ya=False, y=None, w=None, empuje=(975, 545, 1.04), rot=None, fondo="#1c1b19", camara=None, recreacion=False):
        """Una foto que es un escenario. La cámara entra apenas se clava (`ancla`) y vuelve en `hasta`. `ya`: la escena empieza adentro."""
        y, w = YV if y is None else y, WV if w is None else w
        e = -1 if ya else self._reg(vid, ancla, None, 0.05, None, None, difiere=False)
        a = 0 if ya else round(e + 0.5, 2)
        # con figuras que actúan, el empuje se hace mientras la cámara entra y después queda quieta: si las figuras se mueven, la
        # cámara no (CLAUDE.md, «Cámara»; §25.3)
        figuras = any(c.get("figura") for c in capas)
        mesa = {"fondo": fondo, "capas": capas, "inicio": {"x": 960, "y": 540, "escala": 1.0},
                "camara": camara if camara is not None else [{"en": a, "dura": 1.6 if figuras else max(4.0, hasta - a), "x": empuje[0], "y": empuje[1], "escala": empuje[2], "peso": "natural"}]}   # `camara`: un recorrido propio (panorámica)
        p = {"id": vid, "tipo": "ventana", "x": EP.x(ano) + dx, "y": y, "ancho": w, "en": e, "pie": pie, "mesa": mesa}
        if recreacion:      # M11: el sello RECREACIÓN en el marco de la ventana (Ep. 3)
            p["recreacion"] = True
        r = C.ubicar(C.caja_pieza(p, MARCO), "ventana", e, self._obst(), libre_de=(vid,))    # la ventana también busca sitio libre (§22.3)
        if r is None:
            EP.errores.append(f"{self.s}: la ventana {vid} no tiene sitio libre en el corcho: espera o sobra")
        elif r[2] is not None:
            p["x"], p["y"] = p["x"] + r[0], p["y"] + r[1]
            EP.cuenta["piezas_movidas"] += 1
            EP.arreglos.append(f"{self.s}: la ventana {vid} se corre ({r[0]:+d}, {r[1]:+d}) px: chocaba con {r[2]}")
        EP.piezas[vid] = (self.k, p, [], ano)
        self.entra(vid, a, hasta, rot)

    def _abajo_en_ventanas(self):
        """Los rótulos de abajo se ven solo mientras la cámara está dentro de una foto (auditoría del riel, 2026-12-05): en el corcho, bajo el riel
        de cuadro hay tiras y fotos clavadas, y el rótulo las pisaba (s01, 1744). Cada rótulo se parte en un tramo por foto."""
        out = []
        for r in self.abajo:
            if r.pop("corcho", False):
                out.append(r)
                continue
            for v in self.vent:
                # entra cuando la foto ya llenó el cuadro (+0,8 s) y se va antes de que vuelva el corcho: en el acercamiento el rótulo pisaba piezas
                a, b = max(r["en"], v["a"] + 0.8), min(r.get("sale", 9e9), v["b"])
                if b - a >= 0.5:
                    out.append({**r, "en": round(a, 2), "sale": round(b, 2)})
        self.abajo = out

    def _libra_rotulos_abajo(self, piezas):
        """Lo que está arriba en una foto baja lo justo para dejar libres los rótulos de abajo del riel de cuadro (G9: «si alguien se va a chocar
        con eso, vas a tener que reacomodarlo»). Los rótulos llegan hasta y = 130 de pantalla; con el acercamiento de la foto (~1,12), un texto
        cuyo borde de arriba queda en y ≥ 186 del escenario deja ~14 px de aire. Solo en las fotos con rótulos de abajo encendidos."""
        P = {q["id"]: q for q in piezas}
        for v in self.vent:
            q = P.get(v["id"])
            if not q or "mesa" not in q or not any(r["en"] < v["b"] + 0.3 and r.get("sale", 9e9) > v["a"] - 0.2 for r in self.abajo):
                continue
            # en cascada: lo que baja empuja a lo que tiene debajo (misma columna, a la vez en pantalla), para no encimarse con su vecino
            ts = [c for c in q["mesa"]["capas"] if c.get("tipo") == "texto" and not c.get("mueve") and not c.get("toponimo") and isinstance(c.get("y"), (int, float))]
            alto = lambda c: (len(c["texto"]) if isinstance(c["texto"], list) else 1) * c.get("size", 40) * 0.6 + 12   # noqa: E731  (medio alto con su cartela)
            vive = lambda c: (c.get("en", 0), c.get("sale", 9e9))                                                    # noqa: E731
            hechos = []
            for c in sorted(ts, key=lambda c: c["y"]):
                y0 = c["y"]
                d = max(0, 186 - (y0 - alto(c)))
                for o, oy0 in hechos:
                    (a0, a1), (b0, b1) = vive(c), vive(o)
                    if min(a1, b1) - max(a0, b0) <= 0 or abs(o["x"] - c["x"]) * 2 >= o.get("w", 1500) + c.get("w", 1500):
                        continue
                    if o["y"] != oy0 and (o["y"] + alto(o) + 14) > (y0 + d - alto(c)) and oy0 < y0:
                        d = max(d, round(o["y"] + alto(o) + 14 - (y0 - alto(c))))
                if d > 0:
                    c["y"] = round(y0 + d)
                    EP.arreglos.append(f"{self.s}/{v['id']}: «{' '.join(C._lineas(c['texto']))[:40]}» baja {round(d)} px: deja libres los rótulos de abajo del riel")
                hechos.append((c, y0))

    def rotulo_abajo(self, ano, texto, en, sale=None, iconos=(), fila=0, ancla="centro", corcho=False):
        """Un rótulo DEBAJO de la línea del riel de cuadro, colgado del año `ano` con su guion (Gerson, 2026-12-05, G5/G9): el lugar o lo que pasó
        ese año («Quito», «Huancavelica»), con un ícono chico de lo que se habla (`iconos`: rutas de imagen, se recortan en círculo). `fila` 0 o 1
        (dos filas para que los rótulos de años cercanos no se pisen); `ancla`: `izq` (el rótulo se extiende a la izquierda de su año), `der` o `centro`.
        Solo lo usa quien lo pide: sin esto, el riel de cuadro queda como estaba (Ep. 3 no cambia)."""
        r = {"ano": ano, "texto": texto, "en": round(en, 2), "fila": fila, "ancla": ancla, **({"corcho": True} if corcho else {})}
        if sale is not None:
            r["sale"] = round(sale, 2)
        if iconos:
            r["iconos"] = list(iconos)
        self.abajo.append(r)

    def olvida(self, anos, en=0.0):
        """La memoria del riel (§24.6) suelta estas fechas desde `en` (s de la escena): «lo viejo sale cuando ya no sirve» (auditoría del riel,
        Ep. 1, 2026-12-05). Una pestaña con un año que no se explica en esta escena es un año suelto. Solo vale para esta escena."""
        for a in ([anos] if isinstance(anos, (int, float)) else anos):
            self.olvidar.append((a, round(en, 2)))

    def marca(self, ano, en, sale=None, texto=None):
        """Una pestaña de memoria a mano (§24.6): el año de un rótulo de abajo que la voz ya dijo pero que la memoria automática no muestra."""
        m = {"ano": ano, "texto": texto or str(ano), "en": round(en, 2)}
        if sale is not None:
            m["sale"] = round(sale, 2)
        self.marcas_extra.append(m)

    def cursor_en(self, desde, hasta):
        """El cursor del riel de cuadro que cae en `desde` (el año del sitio de la foto en el corcho) se pone en `hasta` (el año del que habla la voz),
        para que la cuña y el rótulo de abajo señalen el mismo año. Solo el cursor: las piezas y la cámara no se mueven."""
        self.cursor_mapa[round(desde, 2)] = hasta

    def entra(self, vid, a, hasta, rot=None):
        p = EP.piezas[vid][1]
        self.vent.append({"id": vid, "a": round(a, 2), "b": round(hasta, 2), "n": 0, "pie": p["pie"]})
        if rot:
            self.rot_cuadro.append({"desde": round(a, 2), "hasta": round(hasta + 0.6, 2), "texto": rot})
        self.ev.append({"t": round(hasta, 2), "ids": [vid], "ano": EP.piezas[vid][3], "sale": True})

    def plano(self, t, ids, emax=1.3, dura=1.0, peso="pesado", motivo=None, ano=None):
        self.ev.append({"t": round(t, 2), "ids": ids, "ano": ano if ano is not None else EP.piezas[ids[0]][3], "fijo": True, "emax": emax, "dura": dura, "peso": peso, "motivo": motivo})

    def mascota(self, n, escalon, que, especie, claves, alto=150, z=60, detras=False, sale=None):
        # con sus ciclos de la hoja de cuadros; entra y sale con fundido y mira hacia donde va (Mascota.tsx, §20.3 y §20.4)
        self.masc.append(PZ.mascota(especie, claves, alto, z, detras, sale if sale else None))
        MASCOTAS.append((n, self.s, escalon, que))

    def acta(self, en, bando, sub, foto, campos, sello=None, cps=28, lee=17.0, cargo=None, etiqueta_cargo="CARGO"):
        """Un acta a cuadro: entra y sale detrás de la carpeta que cruza. Se escribe a `cps` y se queda lo que tarda en leerse (17 por s).
        `bando=None`: sin respaldo, sin color (M2, Ep. 3: un acta que no es de investigado ni de denunciante). `cargo` (M1, Ep. 3): el valor del campo
        de cargo, con su etiqueta `etiqueta_cargo` (por defecto CARGO); entra detrás del NOMBRE y los demás `campos` quedan como filas con SU etiqueta
        (PEDÍA, OFICIALMENTE, DECLARÓ…). Sin `cargo`, el segundo campo sigue siendo el cargo (Ep. 1 y 2, sin cambio)."""
        if cargo is not None:
            campos = [campos[0], (etiqueta_cargo, cargo)] + list(campos[1:])
        s, cs, n = en + 0.4, [], 0
        ref = None
        for etq, val in campos:            # la fuente no es un campo: va chica en la esquina de la hoja (§24.8)
            if etq == "FUENTE":
                ref = C.separa_ref(val)[1] or val
        for etq, val in campos:
            if etq != "FUENTE" and C.ref_dentro(val):
                EP.errores.append(f"{self.s}: el acta lleva la referencia «{C.ref_dentro(val)}» dentro del campo {etq}: va en FUENTE (§24.8)")
        # el tiempo del acta no cambia (la cola de la ESC 6 va con la música): el renglón de la fuente queda como pausa
        for etq, val in campos:
            if etq != "FUENTE":
                cs.append({"etiqueta": etq, "valor": val, "en": round(s, 2)})
            s += len(val) / cps + 0.15
            n += len(val) + len(etq)
        hasta = round(max(s + 1.2, en + 0.4 + n / lee + 0.8), 2)
        a = {"en": round(en, 2), "hasta": hasta, "bando": bando, "sub": sub, "foto": {"src": foto}, "campos": cs, "cps": cps}
        if cargo is not None:
            a["etiquetaCargo"] = etiqueta_cargo
        if ref:
            a["ref"] = ref
        if sello:
            # la clase sale de la palabra y del bando (§24.1); un tono viejo en la tupla se ignora (la cola de s06 del Ep. 1 todavía lo trae)
            tx, cl = (sello, None) if isinstance(sello, str) else (sello[0], sello[1] if len(sello) > 1 and sello[1] in C.CLASES_SELLO else None)
            a["sello"] = {"texto": tx, "clase": C.clase_sello(tx, bando, cl), "en": round(s + 0.3, 2)}
            self.sfx.append({"en": round(s + 0.3, 2), "nombre": "sello", "volumen": 0.45})
        self.actas.append(a)
        self.cruces += [{"en": round(en - 0.5, 2), "dura": 1.0}, {"en": round(hasta - 0.5, 2), "dura": 1.0, "desde": "der"}]
        self.sfx += [{"en": round(en - 0.25, 2), "nombre": "carpeta", "volumen": 0.45}, {"en": round(hasta - 0.25, 2), "nombre": "carpeta", "volumen": 0.4}]
        return hasta

    # ── la cámara ──
    def _camara(self):
        P = {k: v[1] for k, v in EP.piezas.items()}
        ev = sorted(self.ev, key=lambda e: e["t"])
        grupos = []
        for e in ev:
            g = grupos[-1] if grupos else None
            cx = P[e["ids"][0]]["x"]
            if g and not e.get("fijo") and not g.get("fijo") and e["t"] - g["t1"] < 2.4 and abs(cx - g["cx"]) < 1500 and not (e.get("sale") and not g.get("sale")):
                g["ids"] += e["ids"]; g["t1"] = e["t"]
            else:
                grupos.append({**e, "ids": list(e["ids"]), "t1": e["t"], "cx": cx})
        tomas = []
        for v in self.vent:
            if v["a"] > 0:
                p = P[v["id"]]
                tomas.append({"en": v["a"], "dura": 0.04 if v.get("corte") else ENTRA_VENTANA, "x": p["x"], "y": p["y"] - (MARCO["pie"] - MARCO["lado"]) / 2, "escala": round(1920 / (p["ancho"] - 2 * MARCO["lado"]), 3), "peso": "pesado",
                              "motivo": (f"corte por coincidencia de forma a la foto «{p['pie']}» (transición 5)" if v.get("corte") else f"entra en la foto «{p['pie']}», que cobra vida (transición 1)"), "ano": EP.piezas[v["id"]][3], "ventana": True, "_ids": None})
        for g in grupos:
            ids = list(dict.fromkeys(g["ids"]))
            if not g.get("fijo"):   # lo que se nombró hace poco y está cerca sigue en cuadro
                for pid, (k, p, _, _) in EP.piezas.items():
                    if k == self.k and pid not in ids and 0 <= g["t"] - p["en"] < 9 and abs(p["x"] - g["cx"]) < 1200 and p["tipo"] != "recorte":
                        ids.append(pid)
            ids = [i for i in ids if P[i]["tipo"] != "fuera"] or ids
            enc, ids = self._abre(ids, g["t"], g.get("emax", 1.3), P)
            # piso de lectura en pantalla (auditoría tipográfica 2026-12-08): si lo que nombra la voz queda bajo 24 px por el
            # contexto que se sumó (lo nombrado hace poco y cerca), esta toma encuadra solo lo nombrado; el contexto vuelve
            # en la toma siguiente. Las tomas fijas (`plano`) y las vueltas de una foto se respetan.
            if not g.get("fijo") and not g.get("sale"):
                nombradas = [i for i in dict.fromkeys(g["ids"]) if C.cuerpo_mundo(P[i])]
                if nombradas and min(C.cuerpo_mundo(P[i]) for i in nombradas) * enc["escala"] < C.PISO_CUERPO:
                    solo = [i for i in dict.fromkeys(g["ids"]) if P[i]["tipo"] != "fuera"] or list(dict.fromkeys(g["ids"]))
                    enc2, ids2 = self._abre(solo, g["t"], g.get("emax", 1.3), P)
                    if enc2["escala"] > enc["escala"] * 1.03 and self._cortadas(enc2, g["t"]) <= self._cortadas(enc, g["t"]):
                        enc, ids = enc2, ids2
                        EP.cuenta["tomas_al_piso"] = EP.cuenta.get("tomas_al_piso", 0) + 1
            if g.get("sale"):
                tomas.append({"en": g["t"], "dura": 1.3, **enc, "peso": "solemne", "motivo": f"vuelve de la foto al corcho, a lo que se clava: {', '.join(ids[:3])}", "ano": g["ano"], "_ids": ids})
                # y si lo que se clava al volver no se lee (bajo 24 px), la cámara se acerca a eso después de asentarse (auditoría
                # tipográfica 2026-12-08: la síntesis CICLO quedaba 9 s a 17 px)
                leer = [i for i in dict.fromkeys(g["ids"]) if C.cuerpo_mundo(P[i]) and P[i].get("en", -1) >= 0]
                if leer and min(C.cuerpo_mundo(P[i]) for i in leer) * enc["escala"] < C.PISO_CUERPO:
                    enc2, ids2 = self._abre(leer, g["t"], g.get("emax", 1.3), P)
                    if enc2["escala"] > enc["escala"] * 1.03 and self._cortadas(enc2, g["t"]) <= self._cortadas(enc, g["t"]):
                        t2 = max(g["t"] + 1.6, max(P[i]["en"] for i in leer) - 0.2)
                        tomas.append({"en": round(t2, 2), "dura": 0.95, **enc2, "peso": "pesado", "motivo": f"se acerca a lo que hay que leer: {', '.join(ids2[:3])}", "ano": g["ano"], "_ids": ids2})
                        EP.cuenta["tomas_al_piso"] = EP.cuenta.get("tomas_al_piso", 0) + 1
            else:
                d = g.get("dura", 0.95)
                tomas.append({"en": round(g["t"] - (0.2 if g.get("fijo") else 0.75), 2), "dura": d, **enc, "peso": g.get("peso", "pesado"),
                              "motivo": g.get("motivo") or f"va a lo que nombra la voz: {', '.join(ids[:3])}", "ano": g["ano"], "_ids": ids})
        tomas += self.tomas_extra
        tomas.sort(key=lambda t: t["en"])
        out, prev, cur = [], dict(EP.cam, ano=EP.cursor), []
        for t in tomas:
            t["en"] = max(0.05, t["en"])
            dx = t["x"] - prev["x"]
            if abs(dx) > 2400 and not t.get("abre"):      # un salto largo se recorre: viaje por el riel (transición 2). `abre`: una vista que se abre (Ep. 2 A3) no inclina el tablero
                D = round(min(4.2, max(2.4, abs(dx) / 2600)), 2)
                llegada = t["en"] + (0 if t.get("ventana") else t["dura"])
                via = {"en": round(max(0.05, llegada - D), 2), "dura": D, "peso": "solemne", "viaje": 14 if dx > 0 else -14, "anticipa": 0.012, "ano": t["ano"],
                       "motivo": f"viaje por el riel de {round(prev['ano'] or 0)} a {round(t['ano'])}: el salto se recorre"}
                if prev["escala"] > 1.6:     # sale de una foto: primero sube a la cinta, después viaja
                    out.append({"en": round(max(0.05, via["en"] - 0.9), 2), "dura": 0.9, "x": prev["x"], "y": 540 / 0.8 - 110, "escala": 0.8, "peso": "pesado", "ano": prev["ano"],
                                "motivo": "sale de la foto y sube a la cinta antes de viajar"})
                if t.get("ventana"):
                    via.update({"x": t["x"], "y": 540 / 0.8 - 110, "escala": 0.8})
                    out.append(via)
                else:
                    t.update({k: via[k] for k in ("en", "dura", "peso", "viaje", "anticipa", "motivo")})
                n = int(min(8, abs((prev["ano"] or t["ano"]) - t["ano"]) // 10))
                self.sfx += [{"en": round(via["en"] + D * (0.22 + 0.58 * i / max(1, n - 1)), 2), "nombre": "tic", "volumen": 0.35} for i in range(n)]
            out.append(t)
            prev = {"x": t["x"], "y": t["y"], "escala": t["escala"], "ano": t["ano"]}
        out.sort(key=lambda t: t["en"])
        # empalmes dentro de la escena (§22.6): una toma que la siguiente interrumpe antes de 0,6 s no se hace (era un tirón de pocos
        # cuadros): la cámara va directo a la siguiente. Las entradas a una foto y los viajes no se tocan.
        i = 0
        while i < len(out) - 1:
            a, b = out[i], out[i + 1]
            if b["en"] < a["en"] + a["dura"] and b["en"] - a["en"] < 0.6 and not a.get("viaje") and not a.get("ventana") and a["dura"] > 0.1 and "x" in b:
                b["en"] = a["en"]
                if a.get("_ids") and b.get("_ids") is not None and not b.get("ventana"):
                    b["_ids"] = list(dict.fromkeys(b["_ids"] + a["_ids"]))
                out.pop(i)
                EP.cuenta["tomas_fundidas"] += 1
                continue
            i += 1
        for a, b in zip(out, out[1:]):
            if b["en"] < a["en"] + a["dura"]:
                if a.get("viaje") and b["en"] > a["en"] + 1.0:
                    b["en"] = round(a["en"] + a["dura"], 2)
                else:
                    a["dura"] = round(max(0.35, b["en"] - a["en"]), 2)
        if out and out[-1]["en"] + out[-1]["dura"] > self.fin - 0.1:      # la última toma termina antes del corte: la escena siguiente empieza donde esta quedó
            u = out[-1]
            u["dura"] = round(max(0.5, self.fin - 0.12 - u["en"]), 2)
            if u["en"] + u["dura"] > self.fin - 0.1:
                u["en"] = round(max(0.05, self.fin - 0.12 - u["dura"]), 2)
        self.lit_tomas = [(t["en"], t.get("_ids"), bool(t.get("ventana"))) for t in out]
        for t in out:
            cur.append({"en": t["en"], "dura": t["dura"], "ano": round(t.pop("ano"), 2), "peso": "solemne" if t.get("viaje") else "pesado"})
            t.pop("ventana", None)
            t.pop("abre", None)
            t.pop("_ids", None)
        return out, cur

    def _cortadas(self, enc, t):
        """Cuántas piezas con texto ya clavadas a `t` quedan a la vista pero cruzando la zona segura de la pantalla (x < 70,
        x > 1850, y > 1040: la de composicion_comprueba). Para no aceptar una toma más cerrada que corta más texto."""
        e, n = enc["escala"], 0
        for pid, (k, p, mods, _) in EP.piezas.items():
            if k > self.k or p["tipo"] not in C.CON_TEXTO or (k == self.k and p["en"] > t + 1.0):
                continue
            if any("sale" in kw and (km < self.k or kw["sale"] < t + 1.5) for km, kw in mods):
                continue
            x0, y0, x1, y1 = C.caja_pieza(p, MARCO)
            sx0, sx1, sy0, sy1 = 960 + (x0 - enc["x"]) * e, 960 + (x1 - enc["x"]) * e, 540 + (y0 - enc["y"]) * e, 540 + (y1 - enc["y"]) * e
            if sx1 < 0 or sx0 > 1920 or sy1 < 0 or sy0 > 1080:
                continue
            if sx0 < 70 or sx1 > 1850 or sy1 > 1040:
                n += 1
        return n

    def _abre(self, ids, t, emax, P):
        """El encuadre de un grupo, abierto hasta dejar ENTERA cualquier pieza con texto que el borde iba a cortar (si alejarse cuesta
        menos de un 18 %). Devuelve (encuadre, ids). §22.2."""
        def vivas():
            for pid, (k, p, mods, _) in EP.piezas.items():
                if k > self.k or p["tipo"] not in C.CON_TEXTO or pid in ids or (k == self.k and p["en"] > t + 1.0):
                    continue
                if any("sale" in kw and (km < self.k or kw["sale"] < t + 1.5) for km, kw in mods):
                    continue
                yield pid, C.caja_pieza(p, MARCO)
        ids = list(ids)
        enc = encuadre([caja(P[i]) for i in ids], emax)
        for _ in range(3):
            e = enc["escala"]
            m = 40 / e
            vista = (enc["x"] - 960 / e + m, enc["y"] - 540 / e, enc["x"] + 960 / e - m, enc["y"] + 540 / e - m)
            cortadas = []
            for pid, c in vivas():
                it = C.inter(c, vista)
                if it and 0.1 < it[0] * it[1] / C.area(c) < 0.985:
                    cortadas.append(pid)
            if not cortadas:
                break
            enc2 = encuadre([caja(P[i]) for i in ids + cortadas], emax)
            if enc2["escala"] < enc["escala"] * 0.78:
                break
            ids, enc = ids + cortadas, enc2
            EP.cuenta["encuadres_abiertos"] += 1
        # lo que ni así entra: la cámara se corre (sin sacar de sus márgenes a lo nombrado) hasta cortar lo menos posible; a los
        # lados siempre, y hacia arriba o abajo solo si la cinta ya no está en cuadro (con la cinta, la altura la fija ella)
        e = enc["escala"]
        cj = [C.caja_pieza(P[i], MARCO) for i in ids]
        x0, x1, y0, y1 = min(c[0] for c in cj), max(c[2] for c in cj), min(c[1] for c in cj), max(c[3] for c in cj)
        libx = (1920 - 2 * C.CUADRO["lado"]) / e - (x1 - x0)
        sin_cinta = enc["y"] > 540 / e - C.CUADRO["cinta"] + 5
        if sin_cinta and EP.bajo_riel:
            return _a_margen(self._bajo_riel(enc, cj, vivas, t), cj), ids
        dys = [0]
        if sin_cinta:
            ya, yb = y1 - (540 - C.CUADRO["abajo"]) / e - enc["y"], y0 + (540 - C.CUADRO["arriba"]) / e - enc["y"]
            dys = sorted({0} | {d for d in range(int(ya) // 40 * 40, int(yb) + 1, 40) if ya <= d <= yb and enc["y"] + d >= 540 / e - C.CUADRO["cinta"]})
        if libx > 40 or len(dys) > 1:
            otras = list(vivas())

            def corte(dx, dy):
                v = (enc["x"] + dx - 960 / e, enc["y"] + dy - 540 / e + (C.RIEL_CUADRO / e if sin_cinta else 0), enc["x"] + dx + 960 / e, enc["y"] + dy + 540 / e)
                tot = 0.0
                for _, c in otras:
                    it = C.inter(c, v)
                    f = it[0] * it[1] / C.area(c) if it else 0
                    if 0.03 < f < 0.97:
                        tot += min(f, 1 - f) * C.area(c)
                return tot
            mejor = min((round(corte(dx, dy)), abs(dx) + abs(dy), dx, dy) for dx in range(-int(max(0, libx) / 2) // 20 * 20, int(max(0, libx) / 2) + 1, 20) for dy in dys)
            if (mejor[2] or mejor[3]) and mejor[0] < corte(0, 0) - 400:
                enc = dict(enc, x=enc["x"] + mejor[2], y=round(enc["y"] + mejor[3]))
                EP.cuenta["encuadres_corridos"] += 1
        return _a_margen(enc, cj), ids

    def _bajo_riel(self, enc, cj, vivas, t):
        """Una toma del corcho con el riel de cuadro arriba (la cinta quedó fuera de cuadro). El riel tapa la franja de pantalla
        0–BAJO_RIEL: lo que asoma ahí (una pieza con texto, una foto, la etiqueta de un hito) queda medio tapado (auditoría del riel
        del Ep. 1, 2026-12-05, pedido de Gerson). Y lo enfocado va desde AIRE_RIEL, con aire bajo el riel. Se busca, de lo que menos
        cambia a lo que más: (1) recentrar (correr la cámara en x y en y sin sacar a lo nombrado de sus márgenes); (2) alejarse un
        poco (hasta un 14 %); (3) si algo sigue asomando, abrir la toma hasta dejarlo entero debajo del riel, si eso no cuesta más
        de un 22 % de escala (como `_abre` con lo que corta el borde). Penaliza: lo cortado por los bordes (como antes), lo que
        asoma bajo el riel y lo enfocado que sube de AIRE_RIEL. Un cambio se acepta solo si mejora."""
        otras = [c for _, c in vivas()]
        bajo = []           # las etiquetas de los hitos ya puestas, con su fila (como `Linea.tsx`: FRANJA y `fila * 108`)
        hs = [hid for hid, h in EP.hitos.items() if h["k"] < self.k or (h["k"] == self.k and h["en"] <= t + 1.0)]
        xs = {hid: X.x_de_ano(EP.linea, X.ano_de(EP.H[hid]["fecha"])) for hid in hs}
        for hid in hs:
            car = EP.H[hid].get("carril", "arriba")
            fila = sum(1 for o in hs if o != hid and EP.H[o].get("carril", "arriba") == car and 0 < xs[hid] - xs[o] < 120) % 2
            c = EP.hitos_caja[hid]
            yc = FRANJA_RIEL["cerca" if car == "arriba" else "lejos"] + fila * 108
            bajo.append((c[0], yc - 50, c[2], yc + 50))
        r = _busca_bajo_riel(enc, cj, otras, bajo)
        if r[1] > 2000:     # (3) lo que sigue asomando entra entero en la toma, si alejarse cuesta menos de un 22 %
            asoman = [c for c in otras + bajo if _franja_riel(r[0], c, BAJO_RIEL) > 0]
            enc2 = encuadre([((c[0] + c[2]) / 2, (c[1] + c[3]) / 2, c[2] - c[0], c[3] - c[1]) for c in cj + asoman], enc["escala"])
            if enc2["escala"] >= max(enc["escala"] * 0.78, min(enc["escala"], LEJOS_RIEL)):
                if enc2["y"] <= 540 / enc2["escala"] - C.CUADRO["cinta"] + 5:      # con la cinta en cuadro: ya no hay riel de cuadro
                    r = (enc2, 0)
                else:
                    r2 = _busca_bajo_riel(enc2, cj + asoman, [c for c in otras if c not in asoman], [c for c in bajo if c not in asoman])
                    if r2[1] < r[1] - 2000:
                        r = r2
        if r[0] != enc:
            EP.cuenta["encuadres_corridos"] += 1
        return r[0]

    def cierra(self):
        try:
            en, avisos = X.resolver_anclas(self.chequeo, None)
        except X.AnclaError as e:
            print(f"ERROR · {self.s} · {e}")
            sys.exit(1)
        EP.avisos += [f"{self.s}: {a}" for a in avisos]
        EP.n_anclas += len(self.chequeo)
        for r in self.rotulos:     # un rótulo dura lo que se tarda en leerlo (17 caracteres por segundo)
            if "hasta" in r:
                tx = r["texto"] if isinstance(r["texto"], str) else " ".join(r["texto"])
                r["hasta"] = round(max(r["hasta"], r["en"] + len(tx) / 17 + 1.3), 2)
        inicio = {k: EP.cam[k] for k in ("x", "y", "escala")}
        cursor0 = EP.cursor
        tomas, cur = self._camara()
        for m in cur:
            m["ano"] = self.cursor_mapa.get(round(m["ano"], 2), m["ano"])
        self.cur, self.cursor0 = cur, cursor0
        if tomas:
            EP.cam = {k: tomas[-1][k] for k in ("x", "y", "escala")}
            EP.cursor = cur[-1]["ano"]
        piezas = []
        for pid, (k, p, mods, _) in EP.piezas.items():
            if k > self.k:
                continue
            q = copy.deepcopy(p)
            if k < self.k:
                if q["tipo"] == "fuera":
                    continue
                q = _ya(q)
                for campo in ("apaga", "foco"):
                    q.pop(campo, None)
                if q["tipo"] == "ventana":   # una foto de otra escena queda quieta: la imagen aplanada de su escenario (§22.7)
                    q["mesa"] = _quieta(q["mesa"], pid)
            for km, kw in mods:
                if km <= self.k:
                    kw = copy.deepcopy(kw)
                    if km < self.k:
                        kw = _ya(kw)
                        if "mesa" in kw:
                            kw["mesa"] = _quieta(kw["mesa"], pid)
                    q.update(kw)
            if q.get("sale") == -1:
                continue
            ex = sorted(((km, d) for km, d in EP.expr.get(pid, []) if km <= self.k), key=lambda x: (x[0], x[1]["en"]))
            if ex:       # de las escenas anteriores queda la última cara; las de esta escena, con su segundo
                antes = [d for km, d in ex if km < self.k]
                lista = ([dict(antes[-1], en=-1)] if antes else []) + [d for km, d in ex if km == self.k]
                q["expresiones"] = [{c: d[c] for c in ("en", "src", "origen", "recorte", "fondo") if c in d} for d in lista]
            q.pop("reserva", None)
            if q.get("sello") and pid in EP.sello_ancho:
                q["selloAncho"] = EP.sello_ancho[pid]
            piezas.append(q)
        self._sellos_legibles(piezas, inicio, tomas)
        self._caras(piezas)
        self._utileria(piezas, inicio, tomas)
        # la fuente del hito va una sola vez (§25.6): si `fuente_en` la manda a una pieza, la pieza tiene que existir en el corcho
        for hid in EP.hitos:
            fe = EP.H[hid].get("fuente_en")
            if fe and EP.hitos[hid]["k"] == self.k and fe not in EP.piezas:
                EP.errores.append(f"{self.s}: el hito {hid} dice que su fuente está en {fe}, y esa pieza no está en el corcho")
        self._pausas_ciclos(piezas, tomas)
        self._compone_ventanas(piezas)
        self._abajo_en_ventanas()
        self._libra_rotulos_abajo(piezas)
        self._atenua(piezas)
        hitos = {}
        for hid, h in EP.hitos.items():
            if h["k"] > self.k:
                continue
            ya = h["k"] < self.k
            e = {"en": -1 if ya else h["en"], "etiqueta": h["etiqueta"], "foco": self.luces.get(hid, []) + (_arrastra(h["foco"], h["k"], self.k) if ya else h["foco"])}
            if h["barra"]:
                e["barra"] = {"en": -1, "dura": 1} if ya else h["barra"]
            if h.get("sale") and h["sale"][0] <= self.k:
                if h["sale"][0] < self.k:
                    continue
                e["sale"] = h["sale"][1]
            hitos[hid] = e
        memoria = self._memoria()
        for a, t in self.olvidar:          # `olvida`: la pestaña sale (con su fundido) en `t`
            for m in memoria["marcas"]:
                if m["ano"] == a and m.get("sale", 9e9) > t:
                    m["sale"] = t if t > m["en"] else round(m["en"] + 0.01, 2)
        memoria["marcas"] = [m for m in memoria["marcas"] if not (m["en"] >= 0 and m.get("sale", 9e9) - m["en"] < 0.05)] + self.marcas_extra
        luz = self._luz(piezas)
        props = {"linea": EP.linea, "inicio": inicio, "tomas": tomas, "cursor": {"ano": cursor0, "mueve": cur}, "hitos": hitos, "piezas": piezas, "memoria": memoria, "luz": luz,
                 "flechas": [(_ya(copy.deepcopy(f)) | {"foco": _arrastra(f["foco"], k, self.k)}) if k < self.k else f for k, f in EP.flechas if k <= self.k and f.get("sale", 0) != -1],
                 "hilos": [_ya(copy.deepcopy(h)) if k < self.k else h for k, h in EP.hilos if k <= self.k],
                 "mascotas": self.masc, "actas": self.actas, "cruces": self.cruces, "sorpresas": self.sorp,
                 "rielCuadro": {"oculto": self.oculto, "rotulos": self.rot_cuadro, **({"abajo": self.abajo} if self.abajo else {})},
                 "sfx": sorted(self.sfx, key=lambda x: x["en"]), "rotulos": self.rotulos}
        props["derivaFase"] = round(EP.t0, 3)      # la deriva sigue de una escena a la otra: sin salto en el empalme (§22.6)
        EP.t0 += -(-round(self.fin * 30, 3) // 1) / 30
        if self.tiende is not None:
            props["tiende"] = self.tiende
        if self.encima:
            props["encima"] = {"fondo": "transparent", "capas": self.encima, "grado": {"contraste": 1, "saturacion": 1, "brillo": 1, "calidez": 0, "negros": 0}}
            if self.encima_camara:
                props["encima"]["camara"] = self.encima_camara
        EP.fines[self.k] = self.fin
        # las comprobaciones de §20: el riel no tapa, las cajas no se pisan, los rótulos se leen, nadie se presenta dos veces, lo de atrás va atrás
        err, av, arr = riel_comprueba.comprobar(self, props, EP, caja, PZ.alto_de)
        EP.errores += err
        EP.avisos += av
        EP.arreglos += arr
        ESC.append((self, props))


def _esc_caras(self, piezas):
    """Una foto nunca muestra la imagen de otro personaje (§23.8, §25.1): ni su medallón de base mientras se ve, ni ninguna de
    sus expresiones. De quién es una imagen lo dice su archivo (`riel_piezas.dueno`) contra las personas que declaran las fotos."""
    conocidas = {p for p in EP.persona.values() if p}
    for q in piezas:
        per = EP.persona.get(q["id"])
        if q["tipo"] != "foto" or not per:
            continue
        ex = q.get("expresiones", [])
        cubre = bool(ex) and (ex[0]["en"] < 0 or (q["en"] >= 0 and ex[0]["en"] <= q["en"] + 0.01))
        vistas = ([] if cubre else [q.get("src")]) + [d["src"] for d in ex]
        for src in vistas:
            if not src:
                continue
            du = PZ.dueno(src, conocidas)
            if du is not None and du != per:
                EP.errores.append(f"{self.s}: la foto {q['id']} es de «{per}» y mostraría la imagen de «{du}» ({src.rsplit('/', 1)[-1]})")


TAPA_CARA = 0.3       # s: una utilería que tapa la cara cae al menos esto después del último gesto de la foto (§25.7)


def _caja_cara(img, aspecto):
    """La caja de la cara (frente a boca) en fracciones del ancho de la foto, a partir de los ojos del catálogo; sin catálogo, la
    de un busto de frente (Escena.tsx: ojos en [0,5, 0,36])."""
    c = PZ.cara(img.get("src")) if img else None
    if c:
        (x1, y1), (x2, y2) = [PZ.a_foto(x, y, img["origen"], img["recorte"], aspecto=aspecto) for x, y in c["ojos"]]
    else:
        x1, y1, x2, y2 = 0.4, 0.36, 0.6, 0.36
    d = max(0.12, abs(x2 - x1))
    mx, my = (x1 + x2) / 2, (y1 + y2) / 2
    return (mx - 1.3 * d, my - 1.1 * d, mx + 1.3 * d, my + 1.6 * d)


def _caja_puesta(u):
    """Caja de una pieza de utilería o pegado (centro y ancho en fracciones; el alto, por la proporción de su archivo)."""
    from riel_compone import medida_img
    try:
        if "cual" in u:
            w, h = {"reloj-oro": (649, 1134), "gorra": (947, 839), "fajo-billetes": (628, 956), "puro": (362, 1399)}[u["cual"]]
        else:
            w, h = medida_img(u["src"])
    except (KeyError, OSError):
        w, h = 1, 1
    a, b = u["ancho"] / 2, u["ancho"] * h / w / 2
    return (u["x"] - a, u["y"] - b, u["x"] + a, u["y"] + b)


def _cara_en_cuadro(q, cam):
    """True si la cara de la foto `q` (su centro y el ancho de la cara) cae dentro del cuadro de 1920 × 1080 con la cámara `cam`."""
    e = cam["escala"]
    dx, dy = abs(q["x"] - cam["x"]) * e, abs(q["y"] - q["ancho"] * 0.2 - cam["y"]) * e
    return dx + q["ancho"] * 0.25 * e < 960 and dy + q["ancho"] * 0.25 * e < 540


def _esc_utileria(self, piezas, inicio=None, tomas=None):
    """La utilería y los gestos (§25.7, tanda 4): (1) lo que tapa la cara (los lentes, y la utilería o el pegado cuya caja pisa la de
    la cara) cae después del último gesto de la foto: si un S.expresion lo sigue o coincide, es ERROR; (2) cada par de lentes se
    pone sobre los ojos de la cara activa, con la variante de su pose: si esa cara no tiene ancla de ojos, es ERROR."""
    for q in piezas:
        if q["tipo"] != "foto":
            continue
        ex = q.get("expresiones", [])
        asp = q.get("aspecto", 0.8)
        base = {"src": q.get("src"), "origen": q.get("origen", 2048), "recorte": q.get("recorte") or {"cx": 0.5, "cy": 0.42, "ancho": 0.5}}

        def activa(t):
            vis = [d for d in ex if d["en"] < 0 or d["en"] <= t]
            return vis[-1] if vis else base

        tapan = []
        exa = q.get("exagera")
        if exa:
            tapan.append(("los lentes", exa.get("lentesEn", exa["en"])))
        ut = q.get("utileria") or {}
        for i, u in enumerate(ut.get("piezas", [])):
            tu = u.get("en", ut["en"] + i * 0.22)
            if C.inter(_caja_puesta(u), _caja_cara(activa(tu), asp)):
                tapan.append((u["cual"], tu))
        for g in q.get("pegados", []):
            if C.inter(_caja_puesta(g), _caja_cara(activa(g["en"]), asp)):
                tapan.append((g["src"].rsplit("/", 1)[-1], g["en"]))
        for que, tu in tapan:
            for d in ex:
                if d["en"] >= 0 and d["en"] > tu - TAPA_CARA and not (tu < 0):
                    EP.errores.append(f"{self.s}: {que} de {q['id']} tapan la cara en {tu:.2f} s y después cambia el gesto "
                                      f"({d['src'].rsplit('/', 1)[-1]}, {d['en']:.2f} s): la utilería que tapa la cara cae después del último gesto (§25.7; `S.lentes`)")
        if inicio is not None:      # lo que cambia la cara se ve (§25.6.3 y §25.7): el gesto y los lentes caen con la cara en cuadro
            cambios = [(d["src"].rsplit("/", 1)[-1], d["en"]) for d in ex if d["en"] >= 0]
            if exa and exa.get("lentesEn", exa["en"]) >= 0:
                cambios.append(("los lentes", exa.get("lentesEn", exa["en"])))
            for que, t in cambios:
                if not any(_cara_en_cuadro(q, camara_en(inicio, tomas, t + d)) for d in (0.3, 0.8)):
                    # los lentes fuera de cuadro son ERROR (el chiste no existe si no se ve); un gesto, AVISO: la medida es por caja
                    # y no sabe si la cámara está dentro de una ventana (ahí el corcho no se ve de todos modos)
                    (EP.errores if que == "los lentes" else EP.avisos).append(
                        f"{self.s}: {que} de {q['id']} cambia la cara en {t:.2f} s con la cara fuera de cuadro: no se cambia una cara "
                        f"que no se ve (§25.6.3); para los lentes, un plano a la foto con motivo de la voz (§25.7)")
        if exa:
            tl = exa.get("lentesEn", exa["en"])
            img = activa(tl if tl >= 0 else 9e9)
            pu = PZ.puesta_lentes(img, asp)
            if isinstance(pu, str):
                if ex:      # una foto con expresiones necesita el ancla de ojos de la cara que queda bajo los lentes
                    EP.errores.append(f"{self.s}: {q['id']} lleva lentes sobre una expresión sin ancla de ojos: {pu} (§25.7)")
                continue
            pares = exa.get("lentes") or {1: 1, 2: 1, 3: 2}[exa["nivel"]]
            ojos = pu.pop("ojos")
            pose = pu.pop("pose")
            puestas = [pu]
            if pares > 1:       # el segundo par, subido a la frente: no tapa los ojos, se suma (Recorte.tsx)
                de = abs(ojos[1][0] - ojos[0][0])
                puestas.append({**pu, "x": round(pu["x"] + 0.02, 4), "y": round(pu["y"] - 1.45 * de, 4), "ancho": round(pu["ancho"] * 0.92, 4), "rot": round(pu["rot"] + 9, 2)})
            exa["puesta"] = puestas
            EP.lentes_puestos.append((self.s, q["id"], img.get("src"), pose, puestas[0]["src"].rsplit("/", 1)[-1], puestas[0]["espejo"], tl))


def _no_llega(f0, f1):
    """True si de la fecha `f0` a la `f1` (AAAA-MM[-DD] de linea.json) no se cumplen los años enteros que da la resta de los años
    (la cuenta se escribe «CASI N AÑOS»). None si alguna trae solo el año: no se puede medir y lo declara la escena (`casi=`)."""
    a, b = sorted([f0, f1])
    if len(a) < 7 or len(b) < 7:
        return None
    pa, pb = (tuple(int(x) for x in (f.split("-") + ["1"])[1:3]) for f in (a, b))
    return pb < pa


def _movimientos(tomas, minimo=0.0):
    """Los tramos [a, b] en que se mueve una cámara (Riel: sus tomas; Mesa: su `camara`)."""
    return sorted([round(m["en"], 2), round(m["en"] + m["dura"], 2)] for m in tomas if m.get("dura", 0) > minimo)


def _une(tramos):
    out = []
    for a, b in sorted(tramos):
        if out and a <= out[-1][1] + 0.05:
            out[-1][1] = max(out[-1][1], b)
        else:
            out.append([a, b])
    return out


def _esc_pausas_ciclos(self, piezas, tomas):
    """Los ciclos de cuadros (figuras, la lancha) se detienen mientras la cámara se mueve y siguen desde el mismo cuadro cuando
    para (CLAUDE.md, «Cámara»: si la cámara se mueve, los elementos quietos; §25.3). Dentro de una foto cuenta también la cámara
    del corcho. Además, dos figuras de un mismo cuadro no arrancan en el mismo cuadro ni en el mismo instante: error."""
    riel = _movimientos(tomas)

    def pone(cu, en, propias):
        t0 = cu.get("arranca", en)
        fin = cu.get("hasta", 9e9)
        cu["pausas"] = [[max(a, t0), min(b, fin)] for a, b in _une(riel + propias) if b > t0 and a < fin]
    for q in piezas:
        for f in q.get("figuras", []):
            tras = f.pop("arranca_tras", 0)
            if q.get("en", -1) >= 0:
                f["arranca"] = round(q["en"] + 0.7 + tras, 2)     # después de llegar (la entrada del recorte dura 0,7 s)
                pone(f, q["en"], [])
            else:
                f.pop("pausas", None)
        if q.get("en", -1) < 0:
            continue
        if q["tipo"] == "ventana":
            propias = _movimientos(q["mesa"].get("camara", []))
            figs = []
            for c in q["mesa"]["capas"]:
                if c.get("cuadros"):
                    pone(c["cuadros"], c.get("en", 0), propias)
                    if c.get("figura"):
                        figs.append(c)
            for i, a in enumerate(figs):
                for b in figs[i + 1:]:
                    if a["cuadros"].get("arranca") == b["cuadros"].get("arranca") and a["cuadros"].get("desfase") == b["cuadros"].get("desfase"):
                        EP.errores.append(f"{self.s}: en la foto {q['id']}, las figuras {a['figura']} y {b['figura']} se mueven a la vez (misma semilla): darles otra")


def camara_en(inicio, tomas, t):
    """La cámara (x, y, escala) en el segundo `t`, con avance lineal en cada toma (para medir, no para dibujar)."""
    c = dict(inicio)
    for m in sorted(tomas, key=lambda m: m["en"]):
        if m["en"] > t:
            break
        k = min(1.0, (t - m["en"]) / max(0.01, m["dura"]))
        for kk in ("x", "y", "escala"):
            if kk in m:
                c[kk] = c[kk] + (m[kk] - c[kk]) * k
    return c


def _esc_sellos_legibles(self, piezas, inicio, tomas):
    """La letra de un sello mide al menos C.LETRA_SELLO px de pantalla al caer y mientras se lee (1,5 s): si no llega, el sello se
    ensancha (hasta 1,1 × la foto, o 0,92 × la ficha); si ni así llega, es un error: hay que acercar la cámara (§24.1)."""
    for q in piezas:
        sl = q.get("sello")
        if not sl or sl.get("en") is None or sl["en"] < 0 or q["tipo"] not in ("foto", "ficha"):
            continue
        tam = C.sello_letra(sl["texto"], sl["clase"])
        esc = min(camara_en(inicio, tomas, sl["en"] + d)["escala"] for d in (0.3, 0.6, 1.0, 1.5))
        persp = 1600 / (1600 - q.get("z", 26))
        base, tope = (0.92, 1.1) if q["tipo"] == "foto" else (0.62, 0.92)
        frac = q.get("selloAncho", base)
        hace = C.LETRA_SELLO * 380 / (tam * q["ancho"] * esc * persp)
        if hace <= frac:
            continue
        if hace > tope:
            EP.errores.append(f"{self.s}: el sello «{sl['texto']}» de {q['id']} mide {tam * frac * q['ancho'] / 380 * esc * persp:.1f} px en pantalla al caer (cámara a {esc:.2f}); "
                              f"ni a {tope} × el ancho llega a {C.LETRA_SELLO} px: acercar la cámara cuando cae")
            continue
        q["selloAncho"] = EP.sello_ancho[q["id"]] = round(hace + 0.005, 3)
        EP.arreglos.append(f"{self.s}: el sello «{sl['texto']}» de {q['id']} se ensancha a {q['selloAncho']} × la pieza para que su letra mida {C.LETRA_SELLO} px (cámara a {esc:.2f})")


def _esc_memoria(self):
    """El riel con memoria (§24.6). Marcas: las dos fechas dichas antes de la más reciente (la del cursor), con el segundo en que
    entran y salen; las que ya estaban al empezar la escena, con −1. Cuentas: las que pidió la escena (`S.cuenta`)."""
    def memoria_de(lista):
        vistos, out = set(), []
        for ano, tx in reversed(lista):
            if ano not in vistos:
                vistos.add(ano)
                out.append((ano, tx))
        return out[1:3]
    estado = list(EP.dichas)
    abiertas = {a: [-1, tx] for a, tx in memoria_de(estado)}
    marcas, historia = [], [(-1, list(estado))]
    for t, ano, tx, hid in sorted(self.dichas):
        estado = [d for d in estado if d[0] != ano] + [(ano, tx)]
        historia.append((t, list(estado)))
        nueva = dict(memoria_de(estado))
        for a in list(abiertas):
            if a not in nueva:
                en0, tx0 = abiertas.pop(a)
                marcas.append({"ano": a, "texto": tx0, "en": en0, "sale": round(t, 2)})
        for a, tx2 in nueva.items():
            if a not in abiertas:
                abiertas[a] = [round(t, 2), tx2]
    marcas += [{"ano": a, "texto": tx, "en": en0} for a, (en0, tx) in abiertas.items()]
    EP.dichas = estado
    cuentas = []
    for c in self.cuentas:
        t0 = c["en"] if c["en"] is not None else self.A(c["ancla"]) if c["ancla"] else None
        if t0 is None:
            raise SystemExit(f"{self.s}: la cuenta desde {c['desde']} no tiene ancla ni `en`")
        de = EP.ano_de_hito[c["desde"]]
        # el ancla es la frase que dice la fecha: la cuenta espera a que la voz termine de decirla (hasta 2 s después del ancla)
        listo = [(tt, st) for tt, st in historia if tt <= t0 + 2.0 and de in [x for x, _ in st]
                 and (not c["hasta"] or EP.ano_de_hito[c["hasta"]] in [x for x, _ in st])]
        if listo:
            t0 = max(t0, listo[0][0])
        dicho = [st for tt, st in historia if tt <= t0 + 0.01][-1]
        anos = [a for a, _ in dicho]
        a = EP.ano_de_hito[c["hasta"]] if c["hasta"] else (anos[-1] if anos else None)
        if a is None or de not in anos or a not in anos:
            EP.errores.append(f"{self.s}: la cuenta {c['desde']} → {c['hasta'] or 'la última fecha'} pide una fecha que la voz todavía no dijo a los {t0:.1f} s (dichas: {anos[-4:]})")
            continue
        # entra cuando el cursor llega a una de sus dos fechas (si llega después del ancla, y no mucho después)
        llegadas = [m["en"] + m["dura"] for m in self.cur if min(abs(m["ano"] - de), abs(m["ano"] - a)) < 0.6 and t0 - 0.01 <= m["en"] + m["dura"] <= t0 + 4]
        en = round(max([t0] + llegadas[:1]), 2)
        sig = [tt for tt, _, _, _ in sorted(self.dichas) if tt > en + 0.05]
        sale = c["sale"] if c["sale"] is not None else (round(sig[0], 2) if sig else None)
        n = abs(a - de)
        casi = c.get("casi")
        if casi is None and c["hasta"]:
            casi = _no_llega(EP.H[c["desde"]]["fecha"], EP.H[c["hasta"]]["fecha"])
        cu = {"de": de, "a": a, "texto": f"{'CASI ' if casi else ''}{n} AÑO{'S' if n != 1 else ''}", "en": en}
        if sale is not None:
            cu["sale"] = sale
        cuentas.append(cu)
        nuevo = anos[-1]            # el extremo que no es la fecha del cursor queda marcado mientras dure la cuenta («o el hito del que parte»)
        for extremo in (de, a):
            if extremo != nuevo and not any(m["ano"] == extremo and m["en"] <= en and m.get("sale", 9e9) >= (sale or 9e9) for m in marcas):
                marcas.append({"ano": extremo, "texto": str(extremo), "en": en, **({"sale": sale} if sale is not None else {})})
    return {"marcas": marcas, "cuentas": cuentas}


def _esc_fechas_al_cursor(self, capas, a, b):
    """Una fecha en una ventana entra cuando el cursor del riel ya se detuvo, y desde el lado por donde vino el tiempo (§24.4)."""
    prev, movs = self.cursor0, []
    for m in self.cur:
        movs.append((m["en"], m["en"] + m["dura"], prev, m["ano"]))
        prev = m["ano"]
    for c in capas:
        if c.get("tipo") != "texto" or c.get("clase") != "fecha" or not (a - 0.05 <= c.get("en", 0) <= b):
            continue
        en = c["en"]
        andando = [mv for mv in movs if mv[0] <= en < mv[1]]
        if andando:
            c["en"] = round(andando[-1][1] + 0.05, 2)
            EP.arreglos.append(f"{self.s}: la fecha «{' '.join(C._lineas(c['texto']))[:30]}» espera al cursor: entra a los {c['en']} s, no a los {en}")
        previo = [mv for mv in movs if mv[0] <= c["en"]]
        if previo and previo[-1][2] is not None:
            c["desde"] = "izq" if previo[-1][3] >= previo[-1][2] else "der"


Esc._sellos_legibles = _esc_sellos_legibles
Esc._caras = _esc_caras
Esc._utileria = _esc_utileria
Esc._pausas_ciclos = _esc_pausas_ciclos
Esc._memoria = _esc_memoria
Esc._fechas_al_cursor = _esc_fechas_al_cursor


def _esc_compone_ventanas(self, piezas):
    """Compone el escenario de cada foto en la que entra la cámara en esta escena (riel_compone.componer_mesa, §22) y la anota
    para aplanarla: cuando la cámara ya no esté, la foto del corcho muestra esa imagen."""
    P = {p["id"]: p for p in piezas}
    for v in self.vent:
        p = P.get(v["id"])
        if not p or "mesa" not in p:
            continue
        paneo = any(abs(m.get("x", 960) - 960) > 300 for m in p["mesa"].get("camara", []))
        rot = any(isinstance(r, dict) and r.get("en", 0) < v["b"] and r.get("hasta", 9e9) > v["a"] for r in self.rotulos)
        # un concepto o una cita que llega mientras la cámara entra en la foto no deja ver su entrada en dos tiempos (§24.4; abierto
        # del A7, REPARTO): espera a que la cámara llegue (ENTRA_VENTANA s, la de `_camara`), si aun así queda tiempo para leerlo
        if v["a"] > 0 and not v.get("corte"):
            listo = round(v["a"] + ENTRA_VENTANA + 0.1, 2)
            for c in p["mesa"]["capas"]:
                lee = len(" ".join(c["texto"]) if isinstance(c.get("texto"), list) else c.get("texto", "")) / 17 + 1.3
                if (c.get("tipo") == "texto" and v["a"] - 0.6 <= c.get("en", -1) < listo and c.get("entra", "aparece") == "aparece"
                        and (c.get("clase") or C.clase_texto(c)) in ("concepto", "cita") and min(v["b"], c.get("sale", 9e9)) - listo >= lee):
                    EP.arreglos.append(f"{self.s}/{v['id']}: «{' '.join(c['texto']) if isinstance(c['texto'], list) else c['texto']}»"[:90] + f" espera a que la cámara entre ({c['en']} → {listo} s)")
                    c["en"] = listo
        err, arr, n = C.componer_mesa(p["mesa"]["capas"], v["a"], v["b"], f"{self.s}/{v['id']}", carpeta=EP.carpeta, hay_rotulo_abajo=rot, paneo=paneo)
        self._fechas_al_cursor(p["mesa"]["capas"], v["a"], v["b"])
        EP.errores += err
        EP.arreglos += arr
        for a, b in (("textos_movidos", "movidos"), ("carteles_apagados", "apagados"), ("cartelas", "respaldos"), ("tamanos", "tamanos"), ("etiquetas_de_lado", "lados"), ("bordes_igualados", "igualados")):
            EP.cuenta[a] += n[b]
        src = f"videos/{EP.carpeta.name}/imagenes/aplanadas/{v['id']}.jpg"
        fondo = next((c.get("src") for c in p["mesa"]["capas"] if c.get("id") == "fondo" and c["tipo"] == "imagen"), None)
        EP.aplanar = [j for j in EP.aplanar if j["id"] != v["id"]] + [{"escena": self.s, "id": v["id"], "t": round(v["b"] - 0.12, 2), "src": src, "fondo": fondo}]


def _esc_atenua(self, piezas):
    """Presupuesto de atención del corcho (§22.4): en cada plano quedan encendidas las piezas que nombra la voz (como mucho
    C.PRESUPUESTO, las más recientes), las dos puntas de una flecha encendida y los recortes que las acompañan; el resto baja de
    valor y saturación y se desenfoca apenas (`atenua`). Lo que se apaga no desaparece: el tablero acumula."""
    P = {p["id"]: p for p in piezas}
    orden = {pid: (k, p["en"]) for pid, (k, p, _, _) in EP.piezas.items()}
    tramos, lit, t_prev = [], (set(EP.lit) if EP.lit else None), 0.0
    for en, ids, vent in self.lit_tomas:
        if ids is None:
            continue
        tramos.append([t_prev, en, lit])
        lit, t_prev = C.encendidas([i for i in ids if i in orden], lambda i: orden[i]), en
    tramos.append([t_prev, self.fin + 1, lit])
    texto = [p for p in piezas if p["tipo"] in C.CON_TEXTO]
    vent = {}
    for t0, t1, lit in tramos:
        if lit is None or t1 - t0 < 0.3:
            continue
        lit = set(lit)
        for k, e0, e1, de, a in EP.fl_ids:
            if k == self.k and e0 < t1 and e1 > t0:
                lit |= {de, a}
        for p in piezas:
            if p["tipo"] in ("fuera",) or p.get("en", -1) > t1 or p["id"] in lit:
                continue
            if EP.piezas[p["id"]][0] == self.k and p["en"] > t0 - 9 and p["tipo"] != "ventana":      # recién clavada: sigue encendida
                continue
            if p["tipo"] == "recorte" and texto:              # un recorte acompaña a su pieza más cercana
                d = min(texto, key=lambda q: (q["x"] - p["x"]) ** 2 + (q["y"] - p["y"]) ** 2)
                if d["id"] in lit and abs(d["x"] - p["x"]) < 520:
                    continue
            vent.setdefault(p["id"], []).append([round(max(t0, p.get("en", -1)), 2), round(t1, 2)])
    ultimo = tramos[-1]
    fin_at = set()
    for pid, vs in vent.items():
        junt = [vs[0]]
        for a, b in vs[1:]:
            if a <= junt[-1][1] + 0.05:
                junt[-1][1] = b
            else:
                junt.append([a, b])
        for v in self.vent:                 # la foto en la que está la cámara nunca se atenúa
            if v["id"] == pid:
                a, b, nuevo = v["a"] - 1.6, v["b"] + 0.4, []
                for x0, x1 in junt:
                    if x1 <= a or x0 >= b:
                        nuevo.append([x0, x1])
                    else:
                        nuevo += [[x0, round(a, 2)]] * (x0 < a - 0.3) + [[round(b, 2), x1]] * (x1 > b + 0.3)
                junt = nuevo
        if not junt:
            continue
        if junt[0][0] <= 0.01 and pid in EP.atenuadas:
            junt[0][0] = -1
        P[pid]["atenua"] = junt
        EP.cuenta["atenuaciones"] += len(junt)
        if junt[-1][1] >= self.fin:
            fin_at.add(pid)
    EP.lit = set(ultimo[2]) if ultimo[2] is not None else set()
    EP.atenuadas = fin_at


Esc._compone_ventanas = _esc_compone_ventanas
Esc._atenua = _esc_atenua


def escribe_aplanar(ep=None):
    """Deja en `out/aplanar-<video>.json` las ventanas que `node scripts/aplanar.mjs <video>` tiene que aplanar a una imagen."""
    ep = ep or EP
    (HIST / "out").mkdir(exist_ok=True)
    (HIST / "out" / f"aplanar-{ep.carpeta.name}.json").write_text(json.dumps(ep.aplanar, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    ep.errores += aplanadas_repetidas(ep.aplanar)
    return [j for j in ep.aplanar if not (PUB / j["src"]).exists()]


def aplanadas_repetidas(tareas):
    """Dos ventanas distintas no pueden quedar con la misma imagen aplanada. En el Ep. 1 A6, `aplanar.mjs` reusaba la composición
    de la primera ventana de cada escena y 16 de 26 fotos del corcho mostraron otra ventana (bug_fotos_transicion_2026-12-03.md).
    Se comparan en gris a 64 × 36: con fondos distintos, una diferencia media menor de 8 (de 255) es la misma imagen (las copias
    del fallo daban 0,01–3,7; las ventanas sanas, 10 o más); con el mismo fondo (una playa que vuelve) solo se exige que no sean
    casi idénticas (< 1)."""
    from PIL import Image
    hay = [j for j in tareas if (PUB / j["src"]).exists()]
    peq = {}
    for j in hay:
        with Image.open(PUB / j["src"]) as im:
            peq[j["id"]] = list(im.convert("L").resize((64, 36)).getdata())
    err = []
    for i, a in enumerate(hay):
        for b in hay[i + 1:]:
            d = sum(abs(x - y) for x, y in zip(peq[a["id"]], peq[b["id"]])) / len(peq[a["id"]])
            mismo = a.get("fondo") and a.get("fondo") == b.get("fondo")
            if d < (1 if mismo else 8):
                err.append(f"aplanadas iguales: {a['id']} ({a['escena']}) y {b['id']} ({b['escena']}) difieren {d:.2f}/255; una foto del corcho "
                           f"mostraría la ventana equivocada: `node scripts/aplanar.mjs {a["src"].split("/")[1]} --solo {a['id']},{b['id']}`")
    return err


def _arrastra(foco, k, ahora):
    """El foco de una flecha o un hito que seguía encendido al terminar su escena: en la siguiente se apaga despacio, no de golpe
    (nota 5 de Gerson al Ep. 1 A4; §20.3). Lo de escenas más viejas ya estaba apagado."""
    if k != ahora - 1 or not foco or k not in EP.fines:
        return []
    resto = max(b for _, b in foco) - EP.fines[k]
    return [[-1, round(max(0.7, resto), 2)]] if resto > -0.6 else []


def _ya(x):
    """Lo de una escena anterior ya está: sus tiempos pasan a −1."""
    if isinstance(x, dict):
        return {k: (-1 if k in ("en", "sale", "tachaEn", "lentesEn") and isinstance(v, (int, float)) else _ya(v)) for k, v in x.items()}
    if isinstance(x, list):
        return [_ya(v) for v in x]
    return x


def _quieta(mesa, vid=None):
    """Una foto de otra escena: su escenario aplanado a una sola imagen (lo que se veía al salir la cámara). §22.7: antes
    quedaba solo el fondo, y la foto se veía vacía."""
    j = next((j for j in EP.aplanar if j["id"] == vid), None) if vid else None
    if j and (PUB / j["src"]).exists():
        return {"fondo": mesa["fondo"], "capas": [{"tipo": "imagen", "src": j["src"], "x": 960, "y": 540, "w": 1920, "en": 0, "id": "fondo", "sombra": False, "entra": "corte", "z": 0}]}
    if j and "--aplanar" not in sys.argv:
        EP.errores.append(f"falta la imagen aplanada de la ventana {vid} ({j['src']}): correr el constructor con --aplanar y después `node scripts/aplanar.mjs`")
    f = [c for c in mesa["capas"] if c.get("id") == "fondo" and c["tipo"] == "imagen"] or mesa["capas"][:1]
    return {"fondo": mesa["fondo"], "capas": [{**{kk: vv for kk, vv in c.items() if kk not in ("mueve", "etiqueta", "hijos")}, "en": 0} for c in f]}


def dentro(vid, dx, dy):
    """Punto del mundo que corresponde a (dx, dy) px de diseño (1920 × 1080) dentro de una ventana."""
    p = EP.piezas[vid][1]
    e = (p["ancho"] - 2 * MARCO["lado"]) / 1920
    return round(p["x"] + (dx - 960) * e, 1), round(p["y"] - (MARCO["pie"] - MARCO["lado"]) / 2 + (dy - 540) * e, 1)


def adentro(vid):
    """La escena empieza con la cámara dentro de esa ventana."""
    p = EP.piezas[vid][1]
    EP.cam = {"x": p["x"], "y": p["y"] - (MARCO["pie"] - MARCO["lado"]) / 2, "escala": round(1920 / (p["ancho"] - 2 * MARCO["lado"]), 3)}
    EP.cursor = EP.piezas[vid][3]
