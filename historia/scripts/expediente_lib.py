"""El corcho del expediente dentro de la Mesa (DIRECCION_EXPEDIENTE §1–§16; Ep. 1 A3, 1 de diciembre de 2026).

Lo usan los `animatic_construir.py` de los episodios con corcho (Ep. 1 en adelante). Las capas las dibuja
`src/escenas/Mesa/expediente.tsx`; aquí se arman los datos.

Cómo funciona:
- Un solo `Expediente` por episodio (o por serie: el Ep. 2 puede abrir con el corcho como lo dejó el Ep. 1). Todo lo que se
  clava queda: `escena(k)` fija la escena en curso y cada pieza nueva guarda sus tiempos como «tiempo global» (k·G + t).
- `capa(k, ...)` devuelve el corcho tal como está al final de armar la escena k, con los tiempos de esa escena: lo de escenas
  anteriores sale con tiempos negativos (ya estaba, ya se dibujó, ya cayó el sello) y lo de esta escena, con su segundo.
- Las piezas guardan su caja aproximada: las flechas salen del borde de una y llegan al borde de la otra.
- La cámara entra en una pieza (salida) y vuelve de ella (vuelta) con `entrar()` y `volver()`; las coordenadas de cámara son
  las de la Mesa (`cam` de mesa_lib), y el corcho está en la celda `celda`.
- `sonidos(k)` da los efectos de la escena k: chinche al clavar, sello al caer, pluma al trazar una flecha, máquina en el acta.
"""
import copy
import math

G = 100000.0
MARCO = 34
ANCHO, ALTO = 1920 - 2 * MARCO, 1080 - 2 * MARCO  # el tablero, sin el marco
TIEMPOS = {"en", "tachaEn", "tacha", "pega", "hasta", "rotuloEn", "sale"}
CELDA = 2000


def _mover_tiempos(x, d):
    if isinstance(x, dict):
        return {k: (v + d if k in TIEMPOS and isinstance(v, (int, float)) else _mover_tiempos(v, d)) for k, v in x.items()}
    if isinstance(x, list):
        return [_mover_tiempos(v, d) for v in x]
    return x


def alto_de(forma, ancho, datos=None):
    """Alto aproximado de una pieza (para anclar flechas y no pisar)."""
    datos = datos or {}
    if forma == "foto":
        asp = datos.get("aspecto", 0.8)
        b = ancho * 0.06
        return (ancho - 2 * b) / asp + b + ancho * (0.2 if datos.get("pie") else 0.14)
    if forma == "cartulina":
        return ancho * (643 / 990 if datos.get("variante", "a") == "a" else 610 / 806)
    if forma == "nota":
        return ancho * 647 / 666
    if forma == "tarjeta":
        n = len(datos["texto"]) if isinstance(datos.get("texto"), list) else 1
        u = ancho / 300
        return u * (26 + (datos.get("tamTitulo", 26) * 1.15 if datos.get("titulo") else 0) + n * datos.get("tam", 19) * 1.22 + (22 if datos.get("pie") else 0))
    if forma == "acta":
        return ancho * 1080 / 1920
    if forma == "imagen":
        return ancho * datos.get("proporcion", 1.0)
    return ancho


class Expediente:
    def __init__(self, celda=0):
        self.k = 0
        self.celda = celda
        self.piezas = {}     # id → capa (con tiempos globales)
        self.orden = []      # orden de dibujo (lo de abajo primero)
        self.cajas = {}      # id → (x, y, w, h) en el tablero
        self.extra = []      # capas de una sola escena (mascotas): [(k, capa)]
        # las piezas leen sus imágenes desde public/ (staticFile): una ruta del episodio («imagenes/…») necesita su prefijo
        self.ruta = lambda r: r
        self.alta = {}       # id → escena en que se clavó

    # ── tiempos ──
    def escena(self, k):
        self.k = k

    def g(self, t):
        return self.k * G + t

    def _global(self, capa):
        return _mover_tiempos(capa, self.k * G)

    # ── piezas ──
    def pieza(self, id, forma, x, y, ancho, en, rot=0.0, chinche=("roja", 0, None), **datos):
        """Clava una pieza en (x, y) del tablero. `chinche` = (color, dx, dy) desde el centro (dy None: arriba del todo) o None."""
        h = alto_de(forma, ancho, datos)
        ch = None
        if chinche:
            color, dx, dy = chinche
            ch = {"color": color, "dx": dx, "dy": -h / 2 + 10 if dy is None else dy, "tam": max(26, min(46, ancho * 0.22))}
        if datos.get("src"):
            datos["src"] = self.ruta(datos["src"])
        capa = {"tipo": "pieza", "id": id, "x": round(x, 1), "y": round(y, 1), "w": ancho, "en": round(en, 2), "rot": rot,
                "datos": {"forma": forma, "chinche": ch, **datos}}
        self.piezas[id] = self._global(capa)
        self.orden.append(id)
        self.cajas[id] = (x, y, ancho, h)
        return id

    def foto(self, id, src, x, y, ancho, en, pie=None, origen=2048, recorte=None, rot=0.0, chinche=("roja", 0, None), **kw):
        rc = recorte or {"cx": 0.5, "cy": 0.42, "ancho": 0.5}
        return self.pieza(id, "foto", x, y, ancho, en, rot, chinche, src=src, origen=[origen, origen], recorte=rc, pie=pie, **kw)

    def silueta(self, id, x, y, ancho, en, pie=None, rot=0.0, chinche=("roja", 0, None), **kw):
        """Foto sin archivo: busto sin rasgos (FotoExpediente sin `src`)."""
        return self.pieza(id, "foto", x, y, ancho, en, rot, chinche, src=None, pie=pie, **kw)

    def cartulina(self, id, nombre, cargo, x, y, ancho, en, variante="a", rot=0.0, chinche=("ocre", None, None)):
        h = alto_de("cartulina", ancho, {"variante": variante})
        ch = chinche
        if chinche and chinche[1] is None:
            ch = (chinche[0], -ancho * 0.38, -h / 2 + 14)
        return self.pieza(id, "cartulina", x, y, ancho, en, rot, ch, nombre=nombre, cargo=cargo, variante=variante)

    def tarjeta(self, id, texto, x, y, ancho, en, titulo=None, pie=None, rot=0.0, chinche=("crema", 0, None), **kw):
        return self.pieza(id, "tarjeta", x, y, ancho, en, rot, chinche, texto=texto, titulo=titulo, pie=pie, **kw)

    def nota(self, id, texto, x, y, ancho, en, rot=0.0, chinche=("verde", 0, None)):
        return self.pieza(id, "nota", x, y, ancho, en, rot, chinche, texto=texto)

    def imagen(self, id, src, x, y, ancho, en, proporcion, rot=0.0, chinche=("roja", 0, None), **kw):
        return self.pieza(id, "imagen", x, y, ancho, en, rot, chinche, src=src, proporcion=proporcion, **kw)

    def acta(self, id, x, y, ancho, en, datos, chinche=("negra", 0, None)):
        """El acta chica, clavada (sin rotación: la cámara entra en ella y corta al acta grande de su celda)."""
        h = alto_de("acta", ancho)
        ch = None
        if chinche:
            ch = {"color": chinche[0], "dx": chinche[1], "dy": -h / 2 + 8, "tam": 36}
        if datos.get("foto", {}).get("src"):
            datos = {**datos, "foto": {**datos["foto"], "src": self.ruta(datos["foto"]["src"])}}
        capa = {"tipo": "acta", "id": id, "x": round(x, 1), "y": round(y, 1), "w": ancho, "en": round(en, 2), "rot": 0, "datos": {**datos, "chinche": ch}}
        self.piezas[id] = self._global(capa)
        self.orden.append(id)
        self.cajas[id] = (x, y, ancho, h)
        return id

    def acta_grande(self, id, x_mundo):
        """La misma acta, a cuadro completo, para leerla en su celda (con su mesa). Mismo estado que la chica."""
        a = copy.deepcopy(self.piezas[id])
        a["x"], a["y"], a["w"], a["en"] = x_mundo, 540, 1920, -1
        a["id"] = f"{id}-grande"
        a["datos"] = {**a["datos"], "chinche": None, "mesa": True}
        return _mover_tiempos(a, -self.k * G)

    def campo(self, id, i, valor, en):
        """Llena el campo i de las filas de un acta (o 'nombre' / 'cargo')."""
        d = self.piezas[id]["datos"]
        c = d[i] if isinstance(i, str) else d["filas"][i]
        c["valor"], c["en"] = valor, self.g(en)

    def sello(self, id, texto, tono, en, **kw):
        """Sello sobre una pieza (en el acta: su sello de «qué le pasó»)."""
        p = self.piezas[id]
        if p["tipo"] == "acta":
            sel = p["datos"].get("sello")
            nuevo = {"texto": texto, "tono": tono, "en": self.g(en)}
            p["datos"]["sello"] = nuevo if not sel else ([sel] if isinstance(sel, dict) else sel) + [nuevo]
        else:
            p["datos"].setdefault("sellos", []).append({"texto": texto, "tono": tono, "en": self.g(en), **kw})

    def continua(self, id, texto, en):
        self.piezas[id]["datos"]["continua"] = {"texto": texto, "en": self.g(en)}

    def exagera(self, id, en, nivel, **kw):
        self.piezas[id]["datos"]["exagera"] = {"en": self.g(en), "nivel": nivel, **kw}

    def tacha(self, id, en):
        self.piezas[id]["datos"]["tacha"] = self.g(en)

    def foco(self, id, en, hasta=None):
        self.piezas[id].setdefault("foco", []).append({"en": self.g(en), **({"hasta": self.g(hasta)} if hasta is not None else {})})

    def apaga(self, id, en, nivel, dura=0.5):
        self.piezas[id].setdefault("apaga", []).append({"en": self.g(en), "nivel": nivel, "dura": dura})

    def levita(self, id, en, hasta):
        self.piezas[id]["datos"].setdefault("levita", []).append({"en": self.g(en), "hasta": self.g(hasta)})

    # ── relaciones ──
    def borde(self, id, hacia, margen=12):
        """Punto del borde de la caja de `id` en dirección a `hacia` (x, y)."""
        x, y, w, h = self.cajas[id]
        dx, dy = hacia[0] - x, hacia[1] - y
        if dx == 0 and dy == 0:
            return [x, y]
        sx = (w / 2 + margen) / abs(dx) if dx else math.inf
        sy = (h / 2 + margen) / abs(dy) if dy else math.inf
        s = min(sx, sy)
        return [round(x + dx * s, 1), round(y + dy * s, 1)]

    def centro(self, id):
        return self.cajas[id][:2]

    def flecha(self, id, de, a, tipo, texto, en, dura=0.9, lado=1, curva=None, estado=None, tachaEn=None, escala=0.42, de_pt=None, a_pt=None, escalaRotulo=0.6, **kw):
        """Flecha de relación entre dos piezas (de borde a borde), o entre puntos (`de_pt`, `a_pt`)."""
        ca = de_pt or self.centro(de)
        cb = a_pt or self.centro(a)
        p0 = de_pt or self.borde(de, cb)
        p1 = a_pt or self.borde(a, ca)
        datos = {"de": p0, "a": p1, "tipo": tipo, "texto": texto, "dura": dura, "lado": lado, "escala": escala, "escalaRotulo": escalaRotulo, **kw}
        if curva is not None:
            datos["curva"] = curva
        if estado:
            datos["estado"] = estado
        if tachaEn is not None:
            datos["tachaEn"] = tachaEn
        capa = {"tipo": "relacion", "id": id, "en": round(en, 2), "datos": datos}
        self.piezas[id] = self._global(capa)
        self.orden.append(id)
        self.alta[id] = self.k
        return id

    def tachar_flecha(self, id, en):
        d = self.piezas[id]["datos"]
        d["estado"], d["tachaEn"] = "tachada", self.g(en)

    def hilo(self, id, de, a, en, crudo=False):
        p0, p1 = self.borde(de, self.centro(a), -6), self.borde(a, self.centro(de), -6)
        capa = {"tipo": "hilo", "id": id, "en": round(en, 2), "datos": {"de": p0, "a": p1, "dura": 0.9, "crudo": crudo, "chinches": "crema"}}
        self.piezas[id] = self._global(capa)
        self.orden.insert(0, id)   # el hilo va debajo de las piezas
        return id

    def recorte(self, id, src, x, y, ancho, en, pega, rot=0.0, desde=(0, -220), flota=5):
        capa = {"tipo": "recorte", "id": id, "x": x, "y": y, "w": ancho, "en": round(en, 2), "rot": rot,
                "datos": {"src": self.ruta(src), "pega": round(pega, 2), "desde": list(desde), "flota": flota}}
        self.piezas[id] = self._global(capa)
        self.orden.append(id)
        self.cajas[id] = (x, y, ancho, ancho * 0.8)
        return id

    def mascota(self, especie, x, y, alto, poses, en=-1.0, **datos):
        """Una mascota solo para esta escena (no se queda clavada): poses = [(en, pose, {voltea, giro, salto, …})]."""
        ps = [{"en": round(t, 2), "pose": p, **(extra or {})} for t, p, *rest in poses for extra in [rest[0] if rest else None]]
        self.extra.append((self.k, {"tipo": "mascota", "x": x, "y": y, "w": alto, "en": en, "datos": {"especie": especie, "poses": ps, **datos},
                                    **({"mueve": datos.pop("mueve")} if "mueve" in datos else {})}))

    # ── salida ──
    def capa(self, k, x_mundo=960, lectura="todo", atenuar_antes=None, vivas=(), restaurar=None, nivel=0.28):
        """El corcho al final de armar la escena k, con los tiempos de la escena k.

        `atenuar_antes` (índice de escena): las flechas clavadas antes de esa escena (otras secciones) se ven apagadas, salvo las
        `vivas`; nada se despega (§1). Es la regla de §11 para un corcho con mucha información: lo de antes queda como tablero y
        lo nuevo se lee. `restaurar` (segundo de la escena): el corcho completo de la sección, todo encendido otra vez."""
        hijos = []
        for i in self.orden:
            c = _mover_tiempos(copy.deepcopy(self.piezas[i]), -k * G)
            if atenuar_antes is not None and c["tipo"] == "relacion" and self.alta.get(i, k) < atenuar_antes and i not in vivas:
                c.setdefault("apaga", []).append({"en": -1, "nivel": nivel, "dura": 0.01})
                if restaurar is not None:
                    c["apaga"].append({"en": round(restaurar, 2), "nivel": 0.6, "dura": 1.0})
            elif restaurar is not None and c["tipo"] == "relacion":
                # en el corcho completo, también las flechas de esta sección bajan un poco: se leen las piezas y los sellos
                c.setdefault("apaga", []).append({"en": round(restaurar, 2), "nivel": 0.6, "dura": 1.0})
            hijos.append(c)
        hijos += [copy.deepcopy(c) for kk, c in self.extra if kk == k]
        return {"tipo": "corcho", "x": x_mundo, "y": 540, "w": 1920, "h": 1080, "en": 0, "datos": {"lectura": lectura}, "hijos": hijos}

    def snapshot(self, k, x_mundo):
        return copy.deepcopy(self.capa(k, x_mundo))

    def sonidos(self, k):
        """Un efecto por golpe de esta escena: chinche, sello, flecha, campo de acta (nunca dos en el mismo cuadro)."""
        out = []
        lo, hi = k * G, (k + 1) * G
        for i in self.orden:
            p = self.piezas[i]
            en = p.get("en", 0)
            if lo < en < hi:
                t = en - k * G
                if p["tipo"] in ("pieza", "acta"):
                    out.append({"en": round(t + 0.1, 2), "nombre": "tic", "volumen": 0.28})
                elif p["tipo"] == "relacion":
                    out.append({"en": round(t, 2), "nombre": "lapiz", "volumen": 0.3, "dura": 0.9})
                elif p["tipo"] == "hilo":
                    out.append({"en": round(t, 2), "nombre": "hoja", "volumen": 0.2})
            d = p.get("datos", {})
            sellos = d.get("sellos", []) + ([d["sello"]] if isinstance(d.get("sello"), dict) else d.get("sello") or [])
            if d.get("continua"):
                sellos.append(d["continua"])
            for s in sellos:
                if lo < s["en"] < hi and not s.get("mudo"):
                    out.append({"en": round(s["en"] - k * G, 2), "nombre": "sello", "volumen": 0.4})
            if p["tipo"] == "acta":
                for c in [d.get("nombre"), d.get("cargo"), *d.get("filas", [])]:
                    if c and c.get("valor") and lo < c["en"] < hi:
                        out.append({"en": round(c["en"] - k * G, 2), "nombre": "golpe-tecla", "volumen": 0.18})
            ex = d.get("exagera")
            if ex and lo < ex["en"] < hi:
                out.append({"en": round(ex["en"] - k * G, 2), "nombre": "hoja", "volumen": 0.3})
        out.sort(key=lambda s: s["en"])
        limpio = []
        for s in out:
            if limpio and s["en"] - limpio[-1]["en"] < 0.07:
                s["en"] = round(limpio[-1]["en"] + 0.07, 2)
            limpio.append(s)
        return limpio


# ── cámara sobre el corcho ──
def a_mundo(bx, by):
    """Punto del tablero → coordenadas de la Mesa dentro de la celda del corcho (sin el corrimiento de la celda)."""
    return bx + MARCO, by + MARCO


def vista(bx, by, escala):
    """Centro de cámara que no se sale del tablero (marco incluido) a esa escala."""
    x, y = a_mundo(bx, by)
    mx, my = 960 / escala, 540 / escala
    return min(max(x, mx), 1920 - mx), min(max(y, my), 1080 - my)


def cam_corcho(en, celda, bx, by, escala, dura=1.2, peso="solemne"):
    x, y = vista(bx, by, escala)
    return {"en": round(en, 2), "dura": dura, "x": round(x + CELDA * celda, 1), "y": round(y, 1), "escala": escala, "peso": peso, "log": True}


def corte(en, celda, x=960, y=540, escala=1.0):
    """Corte seco a otra celda (un cuadro)."""
    return {"en": round(en, 2), "dura": 0.034, "x": x + CELDA * celda, "y": y, "escala": escala, "peso": "natural"}


def entrar(ex, en, id, destino, dura=1.1, cuanto=0.9):
    """Salida del corcho: la cámara entra `pesado` en la pieza hasta que la pieza llena el cuadro y corta a `destino` (celda,
    x, y, escala). Devuelve las tomas y el segundo del corte."""
    x, y, w, h = ex.cajas[id]
    esc = min(1920 / w, 1080 / h) * cuanto
    toma = cam_corcho(en, ex.celda, x, y, esc, dura, "pesado")
    toma["x"], toma["y"] = round(a_mundo(x, y)[0] + CELDA * ex.celda, 1), round(a_mundo(x, y)[1], 1)  # dentro de la pieza, aunque se salga del tablero
    c = destino
    return [toma, corte(en + dura + 0.02, c[0], c[1], c[2], c[3])], en + dura + 0.02


def volver(ex, en, id, zona, dura=1.3, cuanto=0.9):
    """Vuelta al corcho: corte a la pieza llenando el cuadro y la cámara se abre `solemne` a la zona (bx, by, escala)."""
    x, y, w, h = ex.cajas[id]
    esc = min(1920 / w, 1080 / h) * cuanto
    wx, wy = a_mundo(x, y)
    toma0 = {"en": round(en, 2), "dura": 0.034, "x": round(wx + CELDA * ex.celda, 1), "y": round(wy, 1), "escala": esc, "peso": "natural"}
    return [toma0, cam_corcho(en + 0.08, ex.celda, zona[0], zona[1], zona[2], dura, "solemne")]


# ══ Dirección v2 (DIRECCION_EXPEDIENTE §17, 2026-12-01): línea de tiempo y «nada entra antes de ser nombrado» ══════════
#
# Estas funciones no dependen del `Expediente` de arriba (el corcho de 1920 × 1080 del A3): sirven a cualquier constructor.
# La forma de `linea.json` está en `src/components/expediente/Linea.tsx` (esquema zod); aquí va el mismo cálculo de
# posiciones, para que el constructor de un episodio y el componente pongan cada hito en el mismo px.
import difflib
import json
import re
import unicodedata


class AnclaError(Exception):
    """Una pieza entra antes de que la voz la nombre, o su ancla no está en la narración."""


def leer_linea(ruta):
    """Lee y comprueba un `linea.json` (§17.2). Devuelve el dict. Falla si la forma no es la del esquema."""
    with open(ruta, encoding="utf-8") as f:
        linea = json.load(f)
    for campo in ("desde", "hasta", "px_por_ano", "tramos", "hitos"):
        if campo not in linea:
            raise ValueError(f"{ruta}: falta «{campo}»")
    ids = set()
    for h in linea["hitos"]:
        for campo in ("id", "fecha", "hasta", "carril", "piezas", "ancla_voz", "fuente"):
            if campo not in h:
                raise ValueError(f"{ruta}: al hito {h.get('id', '?')} le falta «{campo}»")
        if h["id"] in ids:
            raise ValueError(f"{ruta}: hito repetido, {h['id']}")
        ids.add(h["id"])
        if not re.fullmatch(r"\d{4}(-\d{2})?(-\d{2})?", h["fecha"]):
            raise ValueError(f"{ruta}: fecha mal escrita en {h['id']}: {h['fecha']}")
        if h["carril"] not in ("arriba", "abajo"):
            raise ValueError(f"{ruta}: carril de {h['id']}: arriba | abajo")
        a = ano_de(h["fecha"])
        if not linea["desde"] <= a <= linea["hasta"] or (h["hasta"] is not None and not a <= h["hasta"] <= linea["hasta"]):
            raise ValueError(f"{ruta}: {h['id']} cae fuera de la línea ({linea['desde']}–{linea['hasta']})")
    return linea


def ano_de(fecha):
    """«1760-10» → 1760,75; «1758» → 1758."""
    p = [int(x) for x in fecha.split("-")]
    return p[0] + ((p[1] - 1) / 12 if len(p) > 1 else 0)


def segmentos_de(linea):
    """La línea partida en segmentos de escala constante: [(desde, hasta, px_por_ano, x0)] (como `segmentosDe` en Linea.tsx)."""
    cortes = {linea["desde"], linea["hasta"]}
    for t in linea["tramos"]:
        cortes.add(min(max(t["desde"], linea["desde"]), linea["hasta"]))
        cortes.add(min(max(t["hasta"], linea["desde"]), linea["hasta"]))
    anos = sorted(cortes)
    segs, x = [], 0.0
    for a, b in zip(anos, anos[1:]):
        tr = next((t for t in linea["tramos"] if t["desde"] <= a and t["hasta"] >= b), None)
        ppa = (tr or {}).get("px_por_ano", linea["px_por_ano"])
        segs.append((a, b, ppa, x))
        x += (b - a) * ppa
    return segs


def x_de_ano(linea, ano):
    """x del mundo (px desde `linea.desde`) de un año."""
    segs = segmentos_de(linea)
    a, b, ppa, x0 = next((s for s in segs if ano <= s[1]), segs[-1])
    return x0 + (ano - a) * ppa


def hitos_por_verificar(linea):
    """Hitos sin fuente o marcados `verificar`: no entran a un render final (§17.2)."""
    return [h for h in linea["hitos"] if not h.get("fuente", "").strip() or h.get("verificar")]


def _norma(s):
    s = unicodedata.normalize("NFD", s.lower())
    s = "".join(c for c in s if unicodedata.category(c) != "Mn")
    return re.sub(r"[^a-z0-9ñ ]+", " ", s).split()


def tiempo_de_ancla(ancla, frases, palabras=None):
    """Segundo (de la toma) en que la voz empieza a decir `ancla`.

    `frases`: las de `narracion_tiempos.json` de la escena ([{texto, desde, hasta}]): el texto es el del guion.
    `palabras`: opcional, marcas por palabra de whisper ([{p, d, h}]). Con ellas, el tiempo es el de la primera palabra
    del ancla (método «palabra»); sin ellas, o si whisper la oyó de otra forma, se reparte la frase por letras (método
    «proporcional», con un error de unas décimas). Devuelve (segundo, método, texto de la frase). Falla si el ancla no
    está en ninguna frase: un ancla tiene que ser texto EXACTO de la narración.
    """
    na = " ".join(_norma(ancla))
    for f in frases:
        nf = " ".join(_norma(f["texto"]))
        i = (" " + nf + " ").find(" " + na + " ")
        if i < 0:
            continue
        r = i / max(1, len(nf))
        aprox = f["desde"] + r * (f["hasta"] - f["desde"])
        if palabras:
            primera = _norma(ancla)[0]
            cerca = [w for w in palabras if f["desde"] - 0.4 <= w["d"] <= f["hasta"] + 0.2]
            buenas = [w for w in cerca if _norma(w["p"]) and difflib.SequenceMatcher(None, _norma(w["p"])[0], primera).ratio() >= 0.8]
            if buenas:
                w = min(buenas, key=lambda w: abs(w["d"] - aprox))
                if abs(w["d"] - aprox) <= 1.5:
                    return w["d"], "palabra", f["texto"]
        return round(aprox, 2), "proporcional", f["texto"]
    raise AnclaError(f"el ancla «{ancla}» no está en la narración de esa escena (tiene que ser texto exacto)")


def resolver_anclas(piezas, a_video, tolerancia=0.5, margen=0.04):
    """La regla «nada entra antes de ser nombrado» (§17.3). Devuelve {id: en} y la lista de avisos; falla con `AnclaError`.

    `piezas`: [{id, ancla: segundo del video en que la voz la nombra (o None si es previa), desfase?, en?, previa?,
    tarde_motivo?}]. `a_video` no se usa si `ancla` ya viene en segundos del video (se deja por si el constructor pasa
    segundos de la toma: entonces es la función que los convierte).

    - Sin `en`: entra en `ancla + desfase` (desfase por defecto 0,1 s; tiene que estar entre 0 y `tolerancia`).
    - Con `en` (puesto a mano): se comprueba. Si cae antes del ancla (con `margen` de un cuadro), ERROR: no se construye.
      Si cae más de `tolerancia` después, aviso, salvo que declare `tarde_motivo` (una pieza que espera a que termine la frase).
    - `previa`: la pieza es de una escena anterior (ya fue nombrada): entra en `en` o está desde antes (−1). Tiene que decir
      en qué escena se nombró.
    """
    en, avisos, errores = {}, [], []
    for p in piezas:
        pid = p["id"]
        if p.get("previa"):
            en[pid] = p.get("en", -1)
            continue
        if p.get("ancla") is None:
            errores.append(f"{pid}: no tiene ancla de voz ni está marcada como previa")
            continue
        t0 = a_video(p["ancla"]) if a_video else p["ancla"]
        if "en" in p and p["en"] is not None:
            e = p["en"]
            if e < t0 - margen:
                errores.append(f"{pid}: entra en {e:.2f} s y la voz la nombra en {t0:.2f} s ({t0 - e:.2f} s antes)")
            elif e > t0 + tolerancia and not p.get("tarde_motivo"):
                avisos.append(f"{pid}: entra {e - t0:.2f} s después de ser nombrada (más de {tolerancia} s) y no dice por qué")
        else:
            d = p.get("desfase", 0.1)
            if d < 0:
                errores.append(f"{pid}: desfase negativo ({d}): entraría antes de ser nombrada")
            elif d > tolerancia and not p.get("tarde_motivo"):
                avisos.append(f"{pid}: desfase de {d} s (más de {tolerancia} s) sin motivo")
            e = t0 + d
        en[pid] = round(e, 3)
    if errores:
        raise AnclaError("Nada entra antes de ser nombrado (DIRECCION_EXPEDIENTE §17.3):\n  - " + "\n  - ".join(errores))
    return en, avisos
