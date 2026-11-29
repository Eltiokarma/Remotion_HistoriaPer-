"""Ayudas para armar escenas `Mesa` desde los tiempos reales de la voz (narracion_tiempos.json).

Lo usan los `animatic_construir.py` de cada video. Cada capa entra con la palabra que la nombra: el segundo sale del
inicio y fin de la frase en la toma, y dentro de la frase, de la posición de la palabra (proporcional a las letras, ±0,3 s).
"""
import json
from pathlib import Path

CELDA = 2000  # cada «lugar» de una escena está a 2000 px del anterior: la cámara recorre la mesa


class Voz:
    def __init__(self, carpeta):
        self.T = json.loads((Path(carpeta) / "narracion_tiempos.json").read_text(encoding="utf-8"))

    def f(self, s, i):
        return self.T[s]["frases"][i]

    def W(self, s, i, palabra=None, n=1, antes=0.12):
        fr = self.f(s, i)
        if palabra is None:
            return round(fr["desde"], 2)
        txt = fr["texto"].lower()
        pos = -1
        for _ in range(n):
            pos = txt.find(palabra.lower(), pos + 1)
        if pos < 0:
            raise SystemExit(f"{s}[{i}]: no está «{palabra}» en «{fr['texto']}»")
        k = pos / max(1, len(txt))
        return round(max(0, fr["desde"] + (fr["hasta"] - fr["desde"]) * k - antes), 2)

    def FIN(self, s, i):
        return round(self.f(s, i)["hasta"], 2)

    def dur(self, s):
        return self.T[s]["duracion"]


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


def eti(texto, en, lado="abajo", hasta=None, size=24, margen=14):
    e = {"texto": texto, "en": round(en, 2), "lado": lado, "size": size, "margen": margen}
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


def vivo(src, cielo=None, mar=None, aves=None, luces=(), primer=(), nivel=0.78, en=0, z=-0.5, ajuste=None, **kw):
    """Un fondo vivo (collage animado): la ilustración quieta y, encima, copias recortadas con máscara que se mueven.

    cielo = (y0, y1, vx): franja del cielo, en % del alto, que deriva a vx px/s (las nubes).
    mar = (y0, y1, amp): franja del agua que ondula con esa amplitud en px.
    aves = (n, y, alto, vel, size): una bandada que cruza en esa franja (px del cuadro).
    luces = [(x, y, diámetro, color)]: luces que respiran (ventanas, lámparas).
    Todo va con id «fondo» (debajo de lo que se nombra) y con el mismo apagado que la base.
    """
    # cada plano lleva su profundidad: el cielo lejos, el lugar a media distancia, los recortes cerca (paralaje al entrar)
    base = fondo(src, en=en, nivel=nivel, z=z, **kw)
    if ajuste:
        base["ajuste"] = ajuste
    out = [base]
    ap = base["apaga"]
    if cielo:
        y0, y1, vx = cielo
        out.append(dict(base, mascara={"y0": y0, "y1": y1, "suave": 8}, deriva={"vx": vx}, apaga=ap, z=z - 0.6))
    if mar:
        y0, y1, amp = mar
        out.append(dict(base, mascara={"y0": y0, "y1": y1, "suave": 4}, ondula={"amp": amp, "bandas": 14, "vel": 0.22, "fase": 0.8}, apaga=ap, z=z + 0.15))
    if aves:
        n, y, alto, vel, size = aves
        out.append({"tipo": "aves", "id": "fondo", "x": 960, "y": y, "w": 1920, "h": alto, "n": n, "vel": vel, "size": size, "en": en, "entra": "corte",
                    "semilla": int(y + n), "z": z - 0.3})
    for (x, y, d, color) in luces:
        out.append({"tipo": "luz", "id": "fondo", "x": x, "y": y, "w": d, "color": color, "en": en, "entra": "corte", "opacidad": 0.55, "z": z})
    # recortes de la escenografía en primer plano (x0, x1, y0, y1 en %): crecen más rápido que el fondo al entrar
    for (x0, x1, y0, y1) in primer:
        out.append(dict(base, mascara={"x0": x0, "x1": x1, "y0": y0, "y1": y1, "suave": 1.5}, apaga=ap, z=0.18, sombra=False))
    return out


def ajustar_fuentes(capas, prefijo, ajuste):
    """Corrección de color por fuente: las imágenes de otra galería se llevan al tono de esta (no se ven mal pegadas)."""
    for c in capas:
        if str(c.get("src", "")).startswith(prefijo) and "ajuste" not in c:
            c["ajuste"] = ajuste
        ajustar_fuentes(c.get("hijos", []), prefijo, ajuste)
    return capas
