"""Ayudas para armar escenas `Mesa` desde los tiempos reales de la voz (narracion_tiempos.json).

Lo usan los `animatic_construir.py` de cada video. Cada capa entra con la palabra que la nombra: el segundo sale del
inicio y fin de la frase en la toma, y dentro de la frase, de la posición de la palabra (proporcional a las letras, ±0,3 s).
"""
import json
from pathlib import Path

CELDA = 2000  # cada «lugar» de una escena está a 2000 px del anterior: la cámara recorre la mesa


class Voz:
    """Los tiempos de la voz, en segundos de la escena.

    `respiros` (A3, DIRECCION_EXPEDIENTE §12): {escena: [(k, segundos), …]} intercala un respiro de montaje sin voz en la pausa
    que sigue a la frase k de la toma ya grabada (la toma no se regraba: el motor la parte, `voz_respiros` de escenas.json).
    Todo lo que devuelven W y FIN ya está corrido por los respiros de antes; `respiro(s, k)` da la ventana sin voz.
    """

    def __init__(self, carpeta, respiros=None):
        self.T = json.loads((Path(carpeta) / "narracion_tiempos.json").read_text(encoding="utf-8"))
        self.R = {s: sorted(v) for s, v in (respiros or {}).items()}

    def f(self, s, i):
        return self.T[s]["frases"][i]

    def corre(self, s, i):
        """Segundos de respiro que hay antes de la frase i."""
        return sum(d for k, d in self.R.get(s, []) if k < i)

    def W(self, s, i, palabra=None, n=1, antes=0.12):
        fr = self.f(s, i)
        c = self.corre(s, i)
        if palabra is None:
            return round(fr["desde"] + c, 2)
        txt = fr["texto"].lower()
        pos = -1
        for _ in range(n):
            pos = txt.find(palabra.lower(), pos + 1)
        if pos < 0:
            raise SystemExit(f"{s}[{i}]: no está «{palabra}» en «{fr['texto']}»")
        k = pos / max(1, len(txt))
        return round(max(0, fr["desde"] + (fr["hasta"] - fr["desde"]) * k - antes) + c, 2)

    def FIN(self, s, i):
        return round(self.f(s, i)["hasta"] + self.corre(s, i), 2)

    def dur(self, s):
        """Duración del MP3 (sin respiros)."""
        return self.T[s]["duracion"]

    def total(self, s):
        """La voz con sus respiros intercalados (sin la cola)."""
        return round(self.T[s]["duracion"] + sum(d for _, d in self.R.get(s, [])), 2)

    def en_voz(self, s, k):
        """Segundo del MP3 donde se intercala el respiro de la pausa que sigue a la frase k: el centro de la pausa."""
        fr = self.T[s]["frases"]
        a = fr[k]["hasta"]
        b = fr[k + 1]["desde"] if k + 1 < len(fr) else self.T[s]["duracion"]
        return round((a + b) / 2, 3)

    def respiro(self, s, k):
        """(desde, hasta) en segundos de la escena: de que termina la frase k a que empieza la siguiente (pausa + respiro)."""
        fr = self.T[s]["frases"]
        hasta = self.W(s, k + 1) if k + 1 < len(fr) else round(self.total(s), 2)
        return self.FIN(s, k), hasta

    def voz_respiros(self, s):
        """Para escenas.json: [{en (segundo del MP3), dura}]."""
        return [{"en": self.en_voz(s, k), "dura": d} for k, d in self.R.get(s, [])]


def img(src, x, y, w, en=0, **kw):
    return {"tipo": "imagen", "src": src, "x": x, "y": y, "w": w, "en": en, **kw}


def fondo(src, en=0, nivel=0.78, **kw):
    """Ilustración a cuadro completo de un lugar (va debajo de todo). Va un poco apagada (`nivel`) para que lo que se
    nombra encima gane la atención: primero se baja la competencia, después se sube el énfasis (diseño y animación, B)."""
    apaga = kw.pop("apaga", [{"en": 0, "nivel": nivel, "dura": 0.01}])
    return {"tipo": "imagen", "src": src, "x": 960, "y": 540, "w": 2040, "en": en, "id": "fondo", "sombra": False,
            "entra": kw.pop("entra", "corte"), "apaga": apaga, **kw}


def txt(texto, x, y, w=600, en=0, size=34, color="tinta", fuente="libro", **kw):
    return {"tipo": "texto", "texto": texto, "x": x, "y": y, "w": w, "en": en, "size": size, "color": color, "fuente": fuente, **kw}


def tiza(texto, x, y, w=1400, en=0, size=40, **kw):
    return {"tipo": "tiza", "texto": texto, "x": x, "y": y, "w": w, "en": en, "size": size, "color": "tiza", "fuente": "imprenta", **kw}


def eti(texto, en, lado="abajo", hasta=None, size=24, margen=14, estilo=None):
    e = {"texto": texto, "en": round(en, 2), "lado": lado, "size": size, "margen": margen}
    if estilo:
        e["estilo"] = estilo
    if hasta is not None:
        e["hasta"] = round(hasta, 2)
    return e


def medallon(src, x, y, w=150, en=0, **kw):
    return img(src, x, y, w, en, entra=kw.pop("entra", "crece"), peso="ligero", dura=0.45, **kw)


def mover(capas, dx=0, dy=0):
    for c in capas:
        c["x"] = c.get("x", 960) + dx
        c["y"] = c.get("y", 540) + dy
        for m in c.get("mueve", []):
            if "x" in m:
                m["x"] += dx
            if "y" in m:
                m["y"] += dy
        if c.get("tipo") == "flecha":
            c["puntos"] = [[p[0] + dx, p[1] + dy] for p in c["puntos"]]
            c["x"], c["y"] = 960, 540
    return capas


def celdas(*grupos):
    """Pone cada grupo de capas en su lugar de la mesa (el primero en 0, el segundo a 2000 px…)."""
    out = []
    for k, g in enumerate(grupos):
        out += mover(g, CELDA * k)
    return out


def cam(en, celda=0, dura=1.4, x=960, y=540, escala=1, peso="pesado"):
    return {"en": round(en, 2), "dura": dura, "x": x + CELDA * celda, "y": y, "escala": escala, "peso": peso}


def rot(en, forma, texto, x, y, hasta=None, **kw):
    r = {"en": round(en, 2), "forma": forma, "texto": texto, "x": x, "y": y, **kw}
    if hasta is not None:
        r["hasta"] = round(hasta, 2)
    return r


def vivo(lugar, cielo=None, aves=None, luces=(), extras=(), nivel=0.8, en=0, z=-0.35, cielo_z=-1.2, cielo_vx=5, ajuste=None, **kw):
    """Un lugar vivo, armado con capas separadas (Gerson, 29 nov. 2026: «cada cosa se genera aparte; nada se corta»).

    lugar: la ilustración del lugar (si tiene el cielo transparente, el cielo va detrás como capa propia).
    cielo: una imagen ancha de cielo, lejos (cielo_z), que se corre despacio (cielo_vx px/s) detrás del lugar.
    aves = (n, y, alto, vel, size): bandada procedural en esa franja.
    luces = [(x, y, diámetro, color)]: luces que respiran.
    extras: capas ya armadas (muebles, un auto) que van delante del lugar, cada una con su profundidad.
    Nada usa máscaras ni copias de la misma imagen.
    """
    out = []
    ap = [{"en": 0, "nivel": nivel, "dura": 0.01}]
    if cielo:
        out.append({"tipo": "imagen", "src": cielo, "x": 960, "y": 540, "w": 2700, "en": en, "id": "fondo", "sombra": False, "entra": "corte",
                    "z": cielo_z, "apaga": ap, "mueve": [{"en": 0, "dura": 70, "x": 960 - cielo_vx * 70, "peso": "natural"}]})
    if aves:
        n, y, alto, vel, size = aves
        out.append({"tipo": "aves", "id": "fondo", "x": 960, "y": y, "w": 1920, "h": alto, "n": n, "vel": vel, "size": size, "en": en, "entra": "corte",
                    "semilla": int(y + n), "z": (cielo_z + z) / 2})
    base = fondo(lugar, en=en, nivel=nivel, z=z, **kw)
    if ajuste:
        base["ajuste"] = ajuste
    out.append(base)
    for (x, y, d, color) in luces:
        out.append({"tipo": "luz", "id": "fondo", "x": x, "y": y, "w": d, "color": color, "en": en, "entra": "corte", "opacidad": 0.5, "z": z})
    for c in extras:
        c.setdefault("id", "fondo")
        c.setdefault("apaga", ap)
        out.append(c)
    return out


def ajustar_fuentes(capas, prefijo, ajuste):
    """Corrección de color por fuente: las imágenes de otra galería se llevan al tono de esta (no se ven mal pegadas)."""
    for c in capas:
        if str(c.get("src", "")).startswith(prefijo) and "ajuste" not in c:
            c["ajuste"] = ajuste
        ajustar_fuentes(c.get("hijos", []), prefijo, ajuste)
    return capas


def a_carriles(rotulos, fin):
    """Rótulos de fondo oscuro (ficha, tira, pie) al carril de abajo, a la izquierda o a la derecha si coinciden en el tiempo:
    no tapan lo escrito arriba (LECCIONES_ANIMATIC, 12). Las citas van arriba, al centro."""
    ocupado = {"izq": [], "der": []}
    for r in sorted(rotulos, key=lambda r: r["en"]):
        if r["forma"] == "cita":
            r.setdefault("x", 960)
            r["y"], r["alinea"], r["caja"] = 70, "centro", True
            r.setdefault("ancho", 1400)
            continue
        if r["forma"] not in ("ficha", "tira", "pie"):
            continue
        hasta = r.get("hasta", fin)
        carril = "izq" if all(h <= r["en"] for (_, h) in ocupado["izq"]) else "der"
        ocupado[carril].append((r["en"], hasta))
        n = len(r["texto"]) if isinstance(r["texto"], list) else 1
        r["y"] = 1040 - 44 * n - (6 if r["forma"] == "tira" else 0)
        r["x"], r["alinea"] = (110, "izquierda") if carril == "izq" else (1810, "derecha")
        r["caja"] = r["forma"] != "tira"
    return rotulos


def libro(src, cx, cy, x, y, w, en, titulo, pie=None, **kw):
    """Un libro real con su portada (de frente, sin texto) y su título grande en tinta sobre la etiqueta clara.
    (cx, cy): centro de la etiqueta en fracción de la portada (3:4)."""
    h = w * 4 / 3
    lineas = titulo if isinstance(titulo, list) else [titulo]
    size = w * (0.095 if len(lineas) <= 2 else 0.075)
    hijos = [txt(lineas, w * cx, h * cy - (size * 0.2 if pie else 0), w * 0.72, en + 0.2, round(size), "tinta", "titulo", dura=0.4)]
    if pie:
        hijos.append(txt(pie, w * cx, h * cy + size * 0.62 * len(lineas) + size * 0.15, w * 0.72, en + 0.4, round(size * 0.5), "#6b4a2e", "mono", dura=0.4))
    return img(src, x, y, w, en, hijos=hijos + kw.pop("hijos", []), **kw)
