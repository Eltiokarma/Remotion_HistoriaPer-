"""Ayudas del animatic A4 del Ep. 1 (la línea de tiempo; DIRECCION_EXPEDIENTE §17–§19, muestra 20 B). Las usa `animatic_construir.py`.

Qué hace: lee `linea.json` y le pone la escala por tramo; convierte cada `ancla_voz` en segundos de la escena (marcas por
palabra de `voz_palabras.json`); guarda las piezas del tablero de todo el episodio (lo clavado queda); calcula flechas de borde
a borde; arma la cámara sola («cerca de lo que se nombra») y comprueba, con `expediente_lib.resolver_anclas`, que nada entre
antes de ser nombrado: si algo entra antes, el constructor termina con error y no escribe `escenas.json`.
"""
import copy
import difflib
import json
import sys
from pathlib import Path

AQUI = Path(__file__).resolve().parent
HIST = AQUI.parent.parent
sys.path.insert(0, str(HIST / "scripts"))
import expediente_lib as X  # noqa: E402
from mesa_lib import Voz  # noqa: E402

PUB = HIST / "public"
MARCO = {"lado": 14, "pie": 46}   # el marco de papel de una ventana (igual que MARCO_VENTANA en src/escenas/Riel/Escena.tsx)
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
    def __init__(self, respiros, escalas, riel):
        self.V = Voz(AQUI, respiros)
        self.T = self.V.T
        self.PAL = json.loads((AQUI / "voz_palabras.json").read_text(encoding="utf-8"))
        self.linea = X.leer_linea(AQUI / "linea.json")
        for t in self.linea["tramos"]:
            t["px_por_ano"] = escalas[t["id"]]
        self.linea["px_por_ano"] = escalas["resto"]
        for h in self.linea["hitos"]:
            h.update(riel.get(h["id"], {}))
            if len(h["fuente"]) > 34:      # en la etiqueta va la página; la cita completa queda en linea.json
                h["fuente"] = h["fuente"].split(" (")[0].split(". ")[0].split(";")[0][:40]
            for k in ("escena", "tramo", "nota"):
                h.pop(k, None)
        self.linea = {k: self.linea[k] for k in ("desde", "hasta", "px_por_ano", "tramos", "hitos")}
        self.H = {h["id"]: h for h in self.linea["hitos"]}
        self.piezas, self.hitos, self.flechas, self.hilos = {}, {}, [], []   # lo que queda en el tablero, con su escena
        self.cam = None             # dónde quedó la cámara al terminar la escena anterior
        self.cursor = None
        self.A3 = json.loads((AQUI / "lugares_a3.json").read_text(encoding="utf-8"))
        self.avisos, self.n_anclas = [], 0

    def x(self, ano):
        return round(X.x_de_ano(self.linea, ano))

    def ancla(self, s, texto):
        """Segundo de la escena en que la voz empieza a decir `texto` (con los respiros de montaje ya contados)."""
        fr = self.T[s]["frases"]
        t, metodo, frase = X.tiempo_de_ancla(texto, fr, self.PAL.get(s))
        i = next(k for k, f in enumerate(fr) if f["texto"] == frase)
        t = min(max(t, fr[i]["desde"]), fr[i]["hasta"])
        return round(t + self.V.corre(s, i), 2)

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


def caja(p):
    """(x, y, ancho, alto) aproximados de una pieza, para flechas y encuadres."""
    w, t = p["ancho"], p["tipo"]
    if t == "foto":
        return p["x"], p["y"], w * 1.12, w * 0.88 / p.get("aspecto", 0.8) + w * 0.26 + 30
    if t == "ventana":
        return p["x"], p["y"], w, (w - 2 * MARCO["lado"]) * 9 / 16 + MARCO["lado"] + MARCO["pie"]
    if t == "tira":
        ls = p["texto"] if isinstance(p["texto"], list) else [p["texto"]]
        tam = p.get("tam", 28)
        return p["x"], p["y"], max(len(l) for l in ls) * tam * 0.62 + tam * 1.5, len(ls) * tam * 1.14 + tam * (1.2 if p.get("sub") else 0.6)
    if t == "ficha":
        tam = p.get("tam", 28)
        ls = p.get("texto", [])
        ls = ls if isinstance(ls, list) else [ls]
        n = sum(max(1, -(-len(l) * tam * 0.5 // (w - tam))) for l in ls)
        nt = max(1, -(-len(p.get("titulo", "")) * tam * 0.6 // (w - tam))) if p.get("titulo") else 0
        return p["x"], p["y"], w, tam * (0.8 + (1.0 if p.get("bando") or p.get("segun") else 0) + nt * 1.17 + n * 0.94 + (0.9 if p.get("sub") else 0))
    if t == "imagen":
        return p["x"], p["y"], w, w / p.get("aspecto", 1.0) + (w * 0.15 if p.get("pie") else 0)
    return p["x"], p["y"], w, w * p.get("prop", 1.0)


def borde(c, hacia, margen=16):
    """Punto del borde de la caja `c` en dirección al punto `hacia`."""
    x, y, w, h = c
    dx, dy = hacia[0] - x, hacia[1] - y
    if dx == 0 and dy == 0:
        return [x, y]
    k = min((w / 2 + margen) / abs(dx) if dx else 9e9, (h / 2 + margen) / abs(dy) if dy else 9e9)
    return [round(x + dx * k), round(y + dy * k)]


def encuadre(cajas, emax=1.3, emin=0.6):
    """Cámara que mira un grupo de cajas: lo más cerca posible, con la cinta arriba si entra (y = 540/e − 110)."""
    x0 = min(c[0] - c[2] / 2 for c in cajas); x1 = max(c[0] + c[2] / 2 for c in cajas)
    y0 = min(c[1] - c[3] / 2 for c in cajas); y1 = max(c[1] + c[3] / 2 for c in cajas)
    e = max(emin, min(emax, 1760 / max(1, x1 - x0)))
    con_riel = 540 / e - 110
    if y1 > 1080 / e - 150:                       # no entra con la cinta: ¿entra alejándose un poco?
        e2 = 1080 / (y1 + 150)
        if e2 >= max(emin, e * 0.72):
            e, con_riel = e2, 540 / e2 - 110
        else:                                      # la cinta sale de cuadro: queda el riel de cuadro
            e = max(emin, min(e, 900 / max(1, y1 - y0)))
            return {"x": round((x0 + x1) / 2), "y": round(max(con_riel, (y0 + y1) / 2 + 40 / e)), "escala": round(e, 3)}
    return {"x": round((x0 + x1) / 2), "y": round(con_riel), "escala": round(e, 3)}
