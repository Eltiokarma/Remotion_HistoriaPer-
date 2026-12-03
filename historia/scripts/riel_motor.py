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
import riel_comprueba  # noqa: E402
import riel_piezas as PZ  # noqa: E402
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
                h["fuente"] = h["fuente"].split(" (")[0].split(". ")[0].split(";")[0][:40]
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

    def pz(self, pid, tipo, ano, dx, y, ancho, ancla=None, en=None, desfase=0.1, motivo=None, tras=None, cam=True, **kw):
        if "--probar-falla" in sys.argv and pid == PROBAR_FALLA:    # la prueba de la regla: los corregidores, 0,7 s antes de que la voz los nombre (el defecto del A3)
            en = round(self.A(ancla) - 0.7, 2)
        e = self._reg(pid, ancla, en, desfase, motivo, tras)
        p = {"id": pid, "tipo": tipo, "x": EP.x(ano) + dx, "y": y, "ancho": ancho, "en": e, **kw}
        if tipo in ("ficha", "imagen"):
            p["alto"] = round(caja(p)[3])
        EP.piezas[pid] = (self.k, p, [], ano)
        if cam:
            self.ev.append({"t": e, "ids": [pid], "ano": ano})
        return e

    def mod(self, pid, ancla=None, en=None, desfase=0.1, motivo=None, **kw):
        """Algo que le pasa después a una pieza ya clavada (un sello, la utilería): `kw` lleva el campo con `en` = None."""
        e = self._reg(f"{pid}+{'+'.join(kw)}", ancla, en, desfase, motivo, None)
        for v in kw.values():
            for d in (v if isinstance(v, list) else [v]):
                if isinstance(d, dict) and d.get("en", 0) is None:
                    d["en"] = e
        EP.piezas[pid][2].append((self.k, kw))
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
        return e

    def luz(self, hid, a, b):
        self.luces.setdefault(hid, []).append([round(a, 2), round(b, 2)])

    def fl(self, de, a, tipo, texto, ancla=None, en=None, foco=8.0, desfase=0.1, motivo=None, tras=None, curva=None, lado=1, **kw):
        e = self._reg(f"fl:{de}>{a}:{texto}", ancla, en, desfase, motivo, tras)
        ca, cb = caja(EP.piezas[de][1]), caja(EP.piezas[a][1])
        f = {"de": borde(ca, cb[:2]), "a": borde(cb, ca[:2], 24), "tipo": tipo, "texto": texto, "en": e, "lado": lado, "foco": [[e, round(e + foco, 2)]], **kw}
        if curva is not None:
            f["curva"] = curva
        EP.flechas.append((self.k, f))
        self.sfx.append({"en": e, "nombre": "pluma", "volumen": 0.25, "dura": 0.9})
        return e

    def hilo(self, hid, pid):
        h, p = EP.H[hid], EP.piezas[pid][1]
        c = caja(p)
        fr = EP.linea
        yh = (262 if h["carril"] == "arriba" else 404) + 52
        EP.hilos.append((self.k, {"de": [EP.x(X.ano_de(h["fecha"])), yh], "a": [round(c[0]), round(c[1] - c[3] / 2 + 8)], "en": round(max(p["en"], EP.hitos[hid]["en"] if EP.hitos[hid]["k"] == self.k else 0) + 0.5, 2)}))

    def ventana(self, vid, ano, dx, pie, capas, ancla=None, hasta=None, ya=False, y=None, w=None, empuje=(975, 545, 1.04), rot=None, fondo="#1c1b19", camara=None):
        """Una foto que es un escenario. La cámara entra apenas se clava (`ancla`) y vuelve en `hasta`. `ya`: la escena empieza adentro."""
        y, w = YV if y is None else y, WV if w is None else w
        e = -1 if ya else self._reg(vid, ancla, None, 0.05, None, None, difiere=False)
        a = 0 if ya else round(e + 0.5, 2)
        mesa = {"fondo": fondo, "capas": capas, "inicio": {"x": 960, "y": 540, "escala": 1.0},
                "camara": camara if camara is not None else [{"en": a, "dura": max(4.0, hasta - a), "x": empuje[0], "y": empuje[1], "escala": empuje[2], "peso": "natural"}]}   # `camara`: un recorrido propio (panorámica)
        EP.piezas[vid] = (self.k, {"id": vid, "tipo": "ventana", "x": EP.x(ano) + dx, "y": y, "ancho": w, "en": e, "pie": pie, "mesa": mesa}, [], ano)
        self.entra(vid, a, hasta, rot)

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

    def acta(self, en, bando, sub, foto, campos, sello=None, cps=28, lee=17.0):
        """Un acta a cuadro: entra y sale detrás de la carpeta que cruza. Se escribe a `cps` y se queda lo que tarda en leerse (17 por s)."""
        s, cs, n = en + 0.4, [], 0
        for etq, val in campos:
            cs.append({"etiqueta": etq, "valor": val, "en": round(s, 2)})
            s += len(val) / cps + 0.15
            n += len(val) + len(etq)
        hasta = round(max(s + 1.2, en + 0.4 + n / lee + 0.8), 2)
        a = {"en": round(en, 2), "hasta": hasta, "bando": bando, "sub": sub, "foto": {"src": foto}, "campos": cs, "cps": cps}
        if sello:
            a["sello"] = {"texto": sello[0], "tono": sello[1], "en": round(s + 0.3, 2)}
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
                tomas.append({"en": v["a"], "dura": 0.04 if v.get("corte") else 1.25, "x": p["x"], "y": p["y"] - (MARCO["pie"] - MARCO["lado"]) / 2, "escala": round(1920 / (p["ancho"] - 2 * MARCO["lado"]), 3), "peso": "pesado",
                              "motivo": (f"corte por coincidencia de forma a la foto «{p['pie']}» (transición 5)" if v.get("corte") else f"entra en la foto «{p['pie']}», que cobra vida (transición 1)"), "ano": EP.piezas[v["id"]][3], "ventana": True})
        for g in grupos:
            ids = list(dict.fromkeys(g["ids"]))
            if not g.get("fijo"):   # lo que se nombró hace poco y está cerca sigue en cuadro
                for pid, (k, p, _, _) in EP.piezas.items():
                    if k == self.k and pid not in ids and 0 <= g["t"] - p["en"] < 9 and abs(p["x"] - g["cx"]) < 1200 and p["tipo"] != "recorte":
                        ids.append(pid)
            enc = encuadre([caja(P[i]) for i in ids], g.get("emax", 1.3))
            if g.get("sale"):
                tomas.append({"en": g["t"], "dura": 1.3, **enc, "peso": "solemne", "motivo": f"vuelve de la foto al corcho, a lo que se clava: {', '.join(ids[:3])}", "ano": g["ano"]})
            else:
                d = g.get("dura", 0.95)
                tomas.append({"en": round(g["t"] - (0.2 if g.get("fijo") else 0.75), 2), "dura": d, **enc, "peso": g.get("peso", "pesado"),
                              "motivo": g.get("motivo") or f"va a lo que nombra la voz: {', '.join(ids[:3])}", "ano": g["ano"]})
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
        for a, b in zip(out, out[1:]):
            if b["en"] < a["en"] + a["dura"]:
                if a.get("viaje") and b["en"] > a["en"] + 1.0:
                    b["en"] = round(a["en"] + a["dura"], 2)
                else:
                    a["dura"] = round(max(0.35, b["en"] - a["en"]), 2)
        for t in out:
            cur.append({"en": t["en"], "dura": t["dura"], "ano": round(t.pop("ano"), 2), "peso": "solemne" if t.get("viaje") else "pesado"})
            t.pop("ventana", None)
            t.pop("abre", None)
        return out, cur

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
                if q["tipo"] == "ventana":   # una foto de otra escena queda quieta: solo su fondo
                    q["mesa"] = _quieta(q["mesa"])
            for km, kw in mods:
                if km <= self.k:
                    kw = copy.deepcopy(kw)
                    if km < self.k:
                        kw = _ya(kw)
                        if "mesa" in kw:
                            kw["mesa"] = _quieta(kw["mesa"])
                    q.update(kw)
            if q.get("sale") == -1:
                continue
            piezas.append(q)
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
        props = {"linea": EP.linea, "inicio": inicio, "tomas": tomas, "cursor": {"ano": cursor0, "mueve": cur}, "hitos": hitos, "piezas": piezas,
                 "flechas": [(_ya(copy.deepcopy(f)) | {"foco": _arrastra(f["foco"], k, self.k)}) if k < self.k else f for k, f in EP.flechas if k <= self.k and f.get("sale", 0) != -1],
                 "hilos": [_ya(copy.deepcopy(h)) if k < self.k else h for k, h in EP.hilos if k <= self.k],
                 "mascotas": self.masc, "actas": self.actas, "cruces": self.cruces, "sorpresas": self.sorp,
                 "rielCuadro": {"oculto": self.oculto, "rotulos": self.rot_cuadro},
                 "sfx": sorted(self.sfx, key=lambda x: x["en"]), "rotulos": self.rotulos}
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
        return {k: (-1 if k in ("en", "sale", "tachaEn") and isinstance(v, (int, float)) else _ya(v)) for k, v in x.items()}
    if isinstance(x, list):
        return [_ya(v) for v in x]
    return x


def _quieta(mesa):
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
