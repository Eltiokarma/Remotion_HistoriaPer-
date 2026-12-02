"""Arma escenas.json del Ep. 1, La plata y el mercurio: **animatic A4** (1 de diciembre de 2026), sobre la línea de tiempo.

    python3 historia/videos/005-la-plata-y-el-mercurio/animatic_construir.py
    python3 historia/videos/005-la-plata-y-el-mercurio/musica_construir.py

Sigue `guion-v4.md` y la dirección v2 (`../DIRECCION_EXPEDIENTE.md` §17–§19; modelo: la muestra 20 B). El A3 (todo en un corcho)
queda en `animatic_a3_construir.py`; de él se conservan los lugares de afuera (`lugares_a3.json`), que aquí son **ventanas**:
fotos clavadas bajo su año que, al entrar la cámara, son un escenario de capas (una `Mesa` adentro). Lo nuevo:

- La columna es la cinta de `linea.json`, ARRIBA, con escala por tramo (ESCALAS) y rótulos cortos (RIEL). Riel de cuadro cuando
  la cinta sale de cuadro (lo decide la escena `Riel`, también en un acercamiento).
- Cada pieza declara su ancla de voz (texto exacto de la narración). `riel_lib` la convierte en segundos con las marcas por
  palabra y `expediente_lib.resolver_anclas` comprueba: si algo entra antes de ser nombrado, este script falla (ver `--probar-falla`).
  Lo que la voz nombra mientras la cámara está dentro de una foto se clava al volver, con su `tarde_motivo`.
- La cámara se arma sola: va a la caja de lo que se nombra, lo más cerca que entra, con la cinta arriba si cabe; un salto de
  más de 2400 px es un viaje por el riel (inclinación, tics, corredor). Deriva lenta en los planos quietos (excepción §19).
- Flechas de borde a borde, encendidas solo en su ventana de foco. Dos bandos con su palabra; `segun` dice de quién es la acusación.
"""
import copy
import json
import sys

from riel_lib import AQUI, FALTAN, MARCO, Episodio, X, borde, caja, encuadre, rec

# ───────── respiros de montaje (guion-v4, bloques «Aire»): (frase después de la cual va, segundos) ─────────
RESP = {
    "s00": [(3, 3.0)],                                   # la pregunta sola; debajo se traza el riel
    "s01": [(0, 2.0), (3, 4.0)],                         # viaje 1758 → 1735; la ruta y los papeles al mar
    "s02": [(0, 3.0), (7, 1.5)],                         # viaje 1749 → 1633; el sillón vacío y el cuervo
    "s03": [(4, 4.0), (5, 1.5), (9, 14.0)],               # los tres barcos; la sorpresa; el acta de Castelldosrius
    "s04": [(3, 2.0), (4, 4.0), (5, 2.0), (9, 2.0)],     # doble cuenta; collage del reparto; 1560; Guamán Poma
    "s05": [(5, 2.5), (7, 3.0), (13, 2.5), (18, 5.0), (20, 3.0)],
    "s06": [(4, 3.0), (10, 5.0)],                        # los sueltan; el premio sobre el sobre
    "s07": [(8, 3.0)],                                   # tres denunciantes en 165 años
    "s08": [(5, 1.5), (8, 19.5), (11, 2.0), (12, 1.5)],  # cuánto; el acta de Amat, el sello y la mascota 8; el polvo
    "s10": [(6, 2.5), (9, 2.0), (10, 3.5)],              # 77 años; el buque que zarpa
}
COLA = {"s00": 5.1, "s01": 9.0, "s02": 6.0, "s03": 2.0, "s04": 5.0, "s05": 5.6, "s06": 20.0, "s07": 6.0, "s08": 7.6, "s09": 5.6, "s10": 12.0}
# escala por tramo (§17.2): px por año. `resto` vale para los años entre tramos.
ESCALAS = {"t1": 40, "t2": 110, "t3": 110, "t4": 400, "t5": 150, "t6": 150, "resto": 120}
# rótulos cortos, franja y fila de cada hito (lo que `linea.json` deja a la puesta en cuadro). carril: arriba = franja cercana.
RIEL = {
    "h-corregidor-1560": {"rotulo": "SE CREA EL CARGO · YA HAY QUEJAS", "barra": "CORREGIDOR", "fila": 1, "bando": "investigado", "carril": "arriba"},
    "h-guaman-poma-1615": {"rotulo": "GUAMÁN POMA DIBUJA LOS ABUSOS", "bando": "denuncio", "carril": "abajo"},
    "h-aponte-1622": {"rotulo": "MEMORIAL DE APONTE", "bando": "denuncio", "carril": "arriba"},
    "h-venta-1633": {"rotulo": "EL REY VENDE CARGOS DEL TESORO", "barra": "LA VENTA DE CARGOS · 1633-1812", "fila": 0},
    "h-carta-1660": {"rotulo": "CARTA ANÓNIMA"}, "h-oidor-1687": {"rotulo": "YA SE VENDE EL CARGO DE JUEZ"},
    "h-canete-1690": {"rotulo": "CAÑETE COMPRA EL CARGO DE VIRREY", "barra": "", "fila": 1},
    "h-recompensa-1702": {"rotulo": "EL CARGO, EN RECOMPENSA"},
    "h-castelldosrius-1707": {"rotulo": "VIRREY CASTELLDOSRIUS", "barra": "SU GOBIERNO", "fila": 1, "bando": "investigado"},
    "h-separado-1709": {"rotulo": "SEPARADO DEL CARGO · MUERE EN 1710"}, "h-oficial-1711": {"rotulo": "UN OFICIAL DENUNCIA Y PIERDE SU PUESTO", "bando": "denuncio"},
    "h-residencia-1717": {"rotulo": "SU RESIDENCIA: SIN PENA"}, "h-corruptela-1729": {"rotulo": "«CORRUPTELA», EN EL DICCIONARIO"},
    "h-mision-1735": {"rotulo": "EL REY LOS MANDA A QUITO"}, "h-viaje-1736": {"barra": "EL VIAJE · 1736-1744", "fila": 1},
    "h-papeles-1744": {"rotulo": "PARTEN DE REGRESO"}, "h-discurso-1749": {"rotulo": "EL INFORME SECRETO", "bando": "denuncio"},
    "h-vega-1755": {"rotulo": "VEGA, GOBERNADOR INTERINO", "barra": "VEGA", "fila": 1, "bando": "investigado"},
    "h-monopolio-1758": {"rotulo": "EL MERCURIO, MONOPOLIO DEL REY"}, "h-pina-fraude-1758": {"rotulo": "PLATA PIÑA SIN QUINTAR"},
    "h-ulloa-llega-1758": {"rotulo": "ULLOA LLEGA A HUANCAVELICA", "barra": "ULLOA, GOBERNADOR · 1758-1764", "fila": 1, "bando": "denuncio"},
    "h-veedores-1760": {"rotulo": "PRESOS LOS VEEDORES"},
    "h-amat-1761": {"rotulo": "NUEVO VIRREY: AMAT", "barra": "AMAT, VIRREY · 1761-1776", "fila": 2, "bando": "investigado", "carril": "abajo"},
    "h-mesia-1761": {"fecha": "1761-11", "rotulo": "UN JUEZ DE LIMA LOS SUELTA"}, "h-carta-panama-1764": {"rotulo": "ÚLTIMA CARTA A AMAT"},
    "h-deja-peru-1764": {"rotulo": "ULLOA DEJA EL PERÚ"}, "h-alasta-preso": {"rotulo": "ALASTA, PRESO"},
    "h-areche-1777": {"rotulo": "ARECHE, VISITADOR", "barra": "ARECHE", "fila": 1, "bando": "denuncio"},
    "h-residencia-amat-1777": {"rotulo": "RESIDENCIA DE AMAT"}, "h-guirior-1780": {"rotulo": "GUIRIOR, RELEVADO", "carril": "abajo"},
    "h-rebelion-1780": {"rotulo": "REBELIÓN DE TÚPAC AMARU II", "bando": "denuncio"}, "h-intendencias-1784": {"rotulo": "INTENDENCIAS"},
    "h-recaudacion-1785": {"barra": "LA RECAUDACIÓN CRECE · 1785-1795", "fila": 1}, "h-derrumbe-1786": {"rotulo": "SE DERRUMBA LA MINA"},
    "h-escobedo-1787": {"rotulo": "LLAMAN A MADRID A ESCOBEDO", "carril": "abajo"}, "h-minero-1791": {"rotulo": "DECLARA UN VIEJO MINERO"},
    "h-abolida-1812": {"rotulo": "SE ABOLIÓ LA VENTA DE CARGOS"}, "h-credito-1815": {"rotulo": "EL CRÉDITO PÚBLICO SIGUE"},
    "h-pezuela-1821": {"rotulo": "PEZUELA, DEPUESTO", "bando": "investigado"}, "h-prestamo-1822": {"rotulo": "EL PERÚ YA DEBE A LONDRES"},
    "h-noticias-1826": {"rotulo": "EL INFORME SE PUBLICA EN LONDRES"}, "h-pina-britanicos": {"rotulo": "UN CASO: 4 DE JULIO DE 1825"},
}
EP = Episodio(RESP, ESCALAS, RIEL)
V, T = EP.V, EP.T
H1, H3, G3 = "videos/001-el-hombre/imagenes/higgsfield/", "videos/003-la-deuda-defraudada/imagenes/higgsfield/", "videos/003-la-deuda-defraudada/imagenes/chatgpt/"
RT = "videos/003-la-deuda-defraudada/imagenes/retratos/"
P5 = "videos/005-la-plata-y-el-mercurio/imagenes/higgsfield/"
LOC = P5 + "locaciones/"
EXP = "compartido/imagenes/expediente/"
RC, BARCO, ESCN = EXP + "recortes/", EXP + "barcos/", EXP + "escenarios/"
QUIROZ = H1 + "medallon-quiroz-b.png"
SIL = {"virrey": P5 + "medallon-silueta-virrey.png", "juez": P5 + "medallon-silueta-juez.png", "rey": P5 + "medallon-silueta-rey.png", "cacique": P5 + "medallon-silueta-cacique.png"}
ESC = []
MASCOTAS = []   # (n.º del guion, escena, escalón, qué hace)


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
        if "--probar-falla" in sys.argv and pid == "CORREG":    # la prueba de la regla: los corregidores, 0,7 s antes de que la voz los nombre (el defecto del A3)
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

    def ventana(self, vid, ano, dx, pie, capas, ancla=None, hasta=None, ya=False, y=None, w=None, empuje=(975, 545, 1.04), rot=None, fondo="#1c1b19"):
        """Una foto que es un escenario. La cámara entra apenas se clava (`ancla`) y vuelve en `hasta`. `ya`: la escena empieza adentro."""
        y, w = YV if y is None else y, WV if w is None else w
        e = -1 if ya else self._reg(vid, ancla, None, 0.05, None, None, difiere=False)
        a = 0 if ya else round(e + 0.5, 2)
        mesa = {"fondo": fondo, "capas": capas, "inicio": {"x": 960, "y": 540, "escala": 1.0},
                "camara": [{"en": a, "dura": max(4.0, hasta - a), "x": empuje[0], "y": empuje[1], "escala": empuje[2], "peso": "natural"}]}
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
        self.masc.append({"especie": especie, "alto": alto, "z": z, "detras": detras, "claves": claves, **({"sale": round(sale, 2)} if sale else {})})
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
                tomas.append({"en": v["a"], "dura": 1.25, "x": p["x"], "y": p["y"] - (MARCO["pie"] - MARCO["lado"]) / 2, "escala": round(1920 / (p["ancho"] - 2 * MARCO["lado"]), 3), "peso": "pesado",
                              "motivo": f"entra en la foto «{p['pie']}», que cobra vida (transición 1)", "ano": EP.piezas[v["id"]][3], "ventana": True})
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
            if abs(dx) > 2400:      # un salto largo se recorre: viaje por el riel (transición 2)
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
            e = {"en": -1 if ya else h["en"], "etiqueta": h["etiqueta"], "foco": self.luces.get(hid, []) + ([] if ya else h["foco"])}
            if h["barra"]:
                e["barra"] = {"en": -1, "dura": 1} if ya else h["barra"]
            if h.get("sale") and h["sale"][0] <= self.k:
                if h["sale"][0] < self.k:
                    continue
                e["sale"] = h["sale"][1]
            hitos[hid] = e
        props = {"linea": EP.linea, "inicio": inicio, "tomas": tomas, "cursor": {"ano": cursor0, "mueve": cur}, "hitos": hitos, "piezas": piezas,
                 "flechas": [(_ya(copy.deepcopy(f)) | {"foco": []}) if k < self.k else f for k, f in EP.flechas if k <= self.k],
                 "hilos": [_ya(copy.deepcopy(h)) if k < self.k else h for k, h in EP.hilos if k <= self.k],
                 "mascotas": self.masc, "actas": self.actas, "cruces": self.cruces, "sorpresas": self.sorp,
                 "rielCuadro": {"oculto": self.oculto, "rotulos": self.rot_cuadro},
                 "sfx": sorted(self.sfx, key=lambda x: x["en"]), "rotulos": self.rotulos}
        if self.tiende is not None:
            props["tiende"] = self.tiende
        if self.encima:
            props["encima"] = {"fondo": "transparent", "capas": self.encima, "grado": {"contraste": 1, "saturacion": 1, "brillo": 1, "calidez": 0, "negros": 0}}
        ESC.append((self, props))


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


FOTO = {"origen": 2048}
YP, YV, WV = 630, 900, 640   # fila de retratos y fichas; fila de ventanas y su ancho
exec((AQUI / "animatic_escenas.py").read_text(encoding="utf-8"))

# ───────── el video ─────────
if "--probar-falla" in sys.argv:
    print("(--probar-falla no llegó a fallar: revisar)")
    sys.exit(2)
escenas = []
for S, props in ESC:
    sec, intens, cambio, intencion = S.meta
    e = {"id": S.s, "seccion": sec, "componente": "Riel", "duracion_s": V.dur(S.s), "cola_s": COLA[S.s], "intensidad": intens, "cambio": cambio, "transicion_salida": "corte",
         "beats_ajustados": True, "beats": S.beats, "intencion": intencion, "props": props,
         "audio": {"musica": {"archivo": f"{S.s}-a4.mp3", "nivel": 0.34}, "duck_db": -15}}
    if V.voz_respiros(S.s):
        e["voz_respiros"] = V.voz_respiros(S.s)
    if "sil_desde" in S.beats:
        e["audio"]["silencio"] = {"desde_beat": "sil_desde", "hasta_beat": "sil_hasta"}
    escenas.append(e)
video = {
    "id": "005-la-plata-y-el-mercurio", "titulo": "Ep. 1 · La plata y el mercurio", "formato": "largo", "fps": 30, "ancho": 1920, "alto": 1080,
    "paleta": {"fondo": "#1c1b19", "papel": "#ede4d3", "ocre": "#c2a878", "rojo": "#b3261e", "verde": "#5e6b4e"},
    "pregunta_central": "Si los que debían corregir el abuso eran los mismos que abusaban, ¿quién podía pararlo?",
    "atmosfera": {"grano": 0.08, "vineta": 0.4},
    "excepciones": [
        {"regla": "paleta", "motivo": "ilustraciones de Higgsfield y de la galería del Ep. 3; la paleta de relaciones del expediente (tintas de flecha, el ultramar del gato) y los "
                                      "dos bandos, almagre y añil, fijos para la serie (DIRECCION_EXPEDIENTE §8 y §17.4)"},
        {"regla": "texto-repite-voz", "escenas": ["s00", "s01", "s02", "s06", "s08"], "motivo": "la pregunta central, las citas textuales y la palabra del episodio se escriben mientras se dicen"},
        {"regla": "estados-musica", "motivo": "animatic: música provisional de la biblioteca del canal, continua (LECCIONES_ANIMATIC, 21)"},
        {"regla": "camara-con-motivo", "motivo": "deriva lenta del punto de fuga y del giro en los planos quietos del corcho, para que se sienta la profundidad: decisión de Gerson al "
                                                 "aprobar la muestra 20 B (DIRECCION_EXPEDIENTE §19). Es lenta y no compite con la pieza que entra"},
    ],
    "escenas": escenas,
}
(AQUI / "escenas.json").write_text(json.dumps(video, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
total = sum(S.fin for S, _ in ESC)
print(f"escenas.json del Ep. 1 (A4): {len(EP.piezas)} piezas, {len(EP.flechas)} flechas, {len(EP.hitos)} hitos en el riel; {EP.n_anclas} anclas comprobadas, ninguna entra antes de ser nombrada; ≈ {total:.1f} s")
for a in EP.avisos:
    print("AVISO ·", a)
for m in MASCOTAS:
    print("  mascota", m)
for f in sorted(set(FALTAN)):
    print("  FALTA", f)
