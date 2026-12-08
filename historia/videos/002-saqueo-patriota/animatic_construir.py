"""Arma escenas.json del Ep. 2, Saqueo patriota: **animatic A3** (2 de diciembre de 2026), sobre la línea de tiempo.

    python3 historia/videos/002-saqueo-patriota/animatic_construir.py            → escenas.json
    python3 historia/videos/002-saqueo-patriota/animatic_construir.py --probar-falla   → debe fallar (regla del ancla)
    python3 historia/videos/002-saqueo-patriota/musica_construir.py

Sigue `guion-v5.md` (con los recortes de la fe, ya aplicados) y la dirección v2 (`../DIRECCION_EXPEDIENTE.md` §17–§19). Usa el
motor compartido `historia/scripts/riel_motor.py` (el del Ep. 1 A4) y la escena del catálogo `src/escenas/Riel/`. El A2 (todo
en un corcho, escena `Mesa`) queda en `animatic_a2_construir.py`. Las diez escenas están en `animatic_escenas.py`.

Lo propio de este episodio:

- **Dos carriles** bajo la cinta: AFUERA · LONDRES (franja cercana y fila de arriba del corcho) y ADENTRO · EL PERÚ (franja
  lejana y fila de abajo). `linea.json` manda el carril de cada hito.
- **Escala por tramo** (ESCALAS). Para la escala, cada tramo se extiende hasta donde empieza el siguiente (en `linea.json` hay
  un año suelto entre tramo y tramo, y ahí caen octubre de 1822 y 1826).
- **Los hitos cuya fecha el libro no da** (INCIERTOS) se dibujan como barra punteada «POR ESOS AÑOS», sin año propio.
- **El tablero del Ep. 1** con que abre: son las piezas que quedaron en el último tramo del riel del Ep. 1 A4, leídas de su
  `escenas.json` (no reconstruidas), corridas en bloque a la izquierda de 1820 y en penumbra.
- Etiquetas del riel: solo se cuelga la que no pisa a otra (lo decide `libre`); las barras se reparten en filas solas.
- La Fuente: marco partido que se completa en pantalla (`completa`); Riva-Agüero: `acusado`, marco rayado.
"""
import copy
import json
import sys
from pathlib import Path

AQUI = Path(__file__).resolve().parent
HIST = AQUI.parent.parent
sys.path.insert(0, str(HIST / "scripts"))
import riel_motor as M  # noqa: E402
from riel_motor import FALTAN, MARCO, X, adentro, borde, caja, encuadre, rec  # noqa: E402,F401

# ───────── respiros de montaje: s05 y s07, que conservan su toma, y s08 (A4) (narracion.json, `respiros_montaje`) ─────────
RESP = {
    "s05": [(1, 2.5), (3, 2.4), (4, 0.8), (6, 2.8), (8, 1.8), (10, 1.0)],
    "s07": [(1, 1.8), (2, 2.0), (5, 4.0), (7, 1.3), (8, 2.0), (11, 0.8)],
    # A4 (3 dic): la toma de Higgsfield pega «unos cinco» con «Entonces» (0,0 s); el párrafo de la cuenta de Clay cierra con su
    # respiro (CLAUDE §8) y ahí va la mascota 8, que con la toma sola duraba −0,7 s
    "s08": [(14, 3.2)],
}
RET = {"s00": 0.0}     # guion v7 (gancho C): el primer cuadro es el mapa y la voz entra a los 0,3 s (antes, 1 s sin voz en la tarjeta del Ep. 1)
COLA = {"s00": 3.6, "s01": 3.8, "s02": 2.3, "s03": 3.8, "s04": 3.8, "s05": 5.6, "s06": 3.6, "s07": 4.3, "s08": 3.7, "s09": 9.0}
# escala por tramo (§17.2), px por año. Los años densos se abren; la colonia y los caudillos, comprimidos.
ESCALAS = {"t0": 80, "t1": 2300, "t2": 1600, "t3": 320, "t4": 640, "t5": 1900, "resto": 1500}
FRANJA = {"cerca": 300, "lejos": 440}      # a qué distancia de la cinta cuelgan las etiquetas (hay hasta cinco filas de barras)
YA, YA2 = 730, 1070          # AFUERA · LONDRES: fila de retratos y fila de tiras
YB, YB2 = 1500, 1820        # ADENTRO · EL PERÚ
YM = 2640                   # la franja de mar, por debajo del carril de adentro (ESC 6)
YVA, YVB, WV = 830, 1640, 620   # ventanas de cada carril y su ancho
# el libro no da la fecha (revision_manuscrito_v5_fe.md, §4): barra punteada «por esos años», sin año propio
INCIERTOS = {"h-prestamos-del-rey", "h-reclamos-7", "h-haciendas", "h-premiados", "h-echenique", "h-plata-iglesias", "h-la-fuente-prefecto", "h-aduaneros"}

# rótulos cortos de cada hito (lo que `linea.json` deja a la puesta en cuadro); `barra`: texto de su barra de duración
RIEL = {
    "h-contrato-1822": {"rotulo": "PRIMER PRÉSTAMO EXTRANJERO"}, "h-abogado-1823": {"rotulo": "NULO EN LA PRÁCTICA, POR USURA"},
    "h-segundo-anuncio": {"rotulo": "SEGUNDO PRÉSTAMO"}, "h-impago-anuncio": {"rotulo": "EL PERÚ DEJA DE PAGAR"},
    "h-san-martin-1820": {"rotulo": "DESEMBARCA SAN MARTÍN", "bando": "investigado"}, "h-pezuela-1816": {"barra": "PEZUELA, VIRREY · 1816-1821", "bando": "investigado"},
    "h-la-serna-1821": {"rotulo": "LA SERNA DEPONE A PEZUELA"}, "h-proclamacion-1821": {"rotulo": "SE PROCLAMA LA INDEPENDENCIA"},
    "h-guerra-1820-1824": {"barra": "LA GUERRA · 1820-1824"}, "h-erario": {"barra": "EL ERARIO, EN RUINAS"},
    "h-prestamos-del-rey": {"barra": "PRÉSTAMOS DE GUERRA DEL VIRREINATO · POR ESOS AÑOS"},
    "h-credito-1777": {"barra": "CRÉDITO PÚBLICO DE LA COLONIA · 1777-1815"}, "h-deuda-colonial": {"rotulo": "DEUDA HEREDADA: +14 MILLONES"},
    "h-reclamos-7": {"barra": "RECLAMOS SIN PAGAR: 7 MILLONES · POR ESOS AÑOS"},
    "h-expropiacion-1821": {"barra": "SAN MARTÍN Y MONTEAGUDO · 1821-1822", "bando": "investigado"}, "h-folleto-1822": {"rotulo": "FOLLETO CONTRA MONTEAGUDO", "bando": "denuncio"},
    "h-monteagudo-fuera": {"rotulo": "MONTEAGUDO, EXPULSADO", "bando": "investigado"}, "h-secuestro": {"rotulo": "JUZGADO DE SECUESTROS"},
    "h-haciendas": {"rotulo": "HACIENDAS SECUESTRADAS"}, "h-premiados": {"rotulo": "HACIENDAS COMO PREMIO"}, "h-cochrane": {"rotulo": "COCHRANE SE LLEVA LA PLATA", "bando": "investigado"},
    "h-tudor-1824": {"rotulo": "CARTA DEL CÓNSUL TUDOR", "bando": "denuncio"}, "h-bolivar": {"barra": "BOLÍVAR AL MANDO · 1823-1826", "bando": "investigado"},
    "h-callao": {"barra": "SITIO DEL CALLAO · 1824-1825"}, "h-plata-iglesias": {"rotulo": "PLATA DE LAS IGLESIAS"},
    "h-recompensa-1826": {"rotulo": "EL CONGRESO PREMIA A BOLÍVAR", "bando": "investigado"}, "h-reclamo": {"barra": "RECLAMOS Y BILLETES SIN PAGAR · 1821-1845"},
    "h-gente-comun": {"barra": "SE PAGARÁ MÁS CARO →"},
    "h-enviados-1822": {"rotulo": "LOS ENVIADOS LLEGAN A LONDRES", "bando": "investigado"}, "h-kinder-1822": {"rotulo": "CONTRATO CON KINDER", "bando": "investigado"},
    "h-usura": {"rotulo": "USURA"}, "h-riva-aguero-1823": {"rotulo": "RIVA-AGÜERO, PRESIDENTE"}, "h-la-fuente-1823": {"rotulo": "LA FUENTE LO DEPONE Y LO ACUSA", "bando": "denuncio"},
    "h-segundo-1825": {"rotulo": "SEGUNDO PRÉSTAMO: £616 000"}, "h-no-entrego": {"barra": "KINDER NO ENTREGA LO CONVENIDO"},
    "h-bolsa-1825": {"rotulo": "SE DESPLOMA LA BOLSA"}, "h-impago-1826": {"rotulo": "IMPAGO"}, "h-bonos-30": {"rotulo": "LOS BONOS, A 30", "bando": "denuncio"},
    "h-diplomaticos": {"barra": "DIPLOMÁTICOS SIN SUELDO · 1826-1838"}, "h-bolsa-cerrada": {"barra": "BOLSA CERRADA PARA EL PERÚ · 1826-1849"},
    "h-ricketts": {"barra": "LA CUENTA DEL CÓNSUL RICKETTS · 1819-1825"}, "h-plata-pina": {"rotulo": "PLATA PIÑA SIN SELLAR"},
    "h-witt-1825": {"rotulo": "DIARIO DE WITT"}, "h-barrere-1831": {"rotulo": "INFORME DE BARRÈRE", "bando": "denuncio"},
    "h-la-fuente-prefecto": {"rotulo": "LA FUENTE, PREFECTO DE AREQUIPA", "bando": "doble"}, "h-aduaneros": {"rotulo": "PENA DE MUERTE, «RARA VEZ»"},
    "h-islas": {"rotulo": "EL GUANO"}, "h-experimentos": {"barra": "EXPERIMENTOS CON EL GUANO · AÑOS 1830"},
    "h-contrato-1840": {"rotulo": "PRIMER CONTRATO DEL GUANO", "bando": "investigado"}, "h-monopolio": {"barra": "MONOPOLIO PACTADO · 1840-1849"},
    "h-quiros": {"barra": "QUIRÓS, SOCIO DE KINDER Y ROBERTSON · 1822-1825", "bando": "investigado"}, "h-guerra-bolivia": {"rotulo": "GUERRA CON BOLIVIA · RESCINDIDO"},
    "h-pickett-1841": {"rotulo": "INFORME DE PICKETT"}, "h-acta-quiros": {"rotulo": "QUIRÓS: SIN PENA REGISTRADA", "bando": "investigado"},
    "h-gibbs-1842": {"barra": "GIBBS, CONSIGNATARIO · 1842-1861 →", "bando": "investigado"}, "h-dos-sombreros": {"rotulo": "SE ORDENA INVESTIGAR A GIBBS"},
    "h-clay-1848": {"rotulo": "CARTA DE CLAY"}, "h-comisionados-1848": {"rotulo": "DOS COMISIONADOS", "bando": "investigado"},
    "h-arreglo-1849": {"rotulo": "ARREGLO DE LA DEUDA"}, "h-intereses": {"barra": "23 AÑOS DE INTERESES SIN PAGAR"},
    "h-murrieta-1849": {"rotulo": "ELIGEN A MURRIETA"}, "h-cuenta-colonia": {"barra": "1810-1820: 41 % DEL GASTO"}, "h-cuenta-independencia": {"barra": "1821-1829: 139 % DEL GASTO"},
    "h-kinder-sello": {"rotulo": "DENUNCIA CONTRA KINDER", "bando": "denuncio"}, "h-la-fuente-1831": {"rotulo": "LA FUENTE, DESTITUIDO", "bando": "doble"},
    "h-la-fuente-1843": {"rotulo": "LA FUENTE, MINISTRO DE HACIENDA", "bando": "doble"}, "h-la-mar-1827": {"rotulo": "LA MAR DEVUELVE LA HACIENDA", "bando": "denuncio"},
    "h-comisionados-sello": {"rotulo": "COMISIONADOS: SIN PENA REGISTRADA", "bando": "investigado"}, "h-reclamos-grises": {"barra": "RECLAMOS QUE CASI NO VALÍAN NADA · 1821-1849"},
    "h-ley-1850": {"rotulo": "LEY PARA PAGAR LA DEUDA INTERNA"},
}

# ───────── la línea: se prepara aquí porque `linea.json` del Ep. 2 trae extensiones (fecha «fuera», bando «ambos»/«acusado») ─────────
_L = json.loads((AQUI / "linea.json").read_text(encoding="utf-8"))
FUERA = {h["id"]: h for h in _L["hitos"] if h["fecha"] == "fuera"}
_tr = sorted(_L["tramos"], key=lambda t: t["desde"])
for _a, _b in zip(_tr, _tr[1:]):
    _a["hasta"] = _b["desde"]          # para la escala: cada tramo llega hasta el siguiente
_hitos = []
for h in _L["hitos"]:
    if h["fecha"] == "fuera":
        continue
    q = {k: h[k] for k in ("id", "fecha", "hasta", "carril", "piezas", "ancla_voz", "fuente")}
    if h["id"] in INCIERTOS:
        q["precision"] = "incierta"
        if q["hasta"] is None and h["id"] in ("h-haciendas", "h-la-fuente-prefecto"):
            q["hasta"] = int(h["fecha"][:4]) + 1      # la barra punteada cubre «por esos años»: un año desde la marca, sin afirmar más
    elif h.get("verificar"):
        q["verificar"] = h["verificar"][:60]
    if q["hasta"] is not None and isinstance(q["hasta"], str):   # «1848-12 → 1849-01»: la barra usa el año
        q["hasta"] = float(X.ano_de(q["hasta"]))
    _hitos.append(q)
LINEA = {"desde": _L["desde"], "hasta": _L["hasta"], "px_por_ano": ESCALAS["resto"], "tramos": _tr, "hitos": _hitos}

EP = M.Episodio(AQUI, RESP, ESCALAS, RIEL, linea=LINEA, a3=None)
EP.bajo_riel = True      # 8-dic (alineación G-4/G-10): las tomas del corcho no dejan nada asomando bajo el riel de cuadro (riel_motor.Esc._bajo_riel, como el Ep. 1)
for h in EP.linea["hitos"]:           # la barra dice lo que el rótulo no dice; sin texto, el rótulo
    if h.get("hasta") is not None and "barra" not in h:
        h["barra"] = h.get("rotulo", "")
V, T = EP.V, EP.T
M.iniciar(EP, COLA, YVB, WV, probar_falla="MONTEAGUDO")
MASCOTAS = M.MASCOTAS
capa_img, capa_txt, fondo_img, dentro, adentro = M.capa_img, M.capa_txt, M.fondo_img, M.dentro, M.adentro

P2 = "videos/002-saqueo-patriota/imagenes/higgsfield/"
FON, RCE, BAN = P2 + "fondos/", P2 + "recortes/", "videos/002-saqueo-patriota/imagenes/banderas/"
G3, RT = "videos/003-la-deuda-defraudada/imagenes/chatgpt/", "videos/003-la-deuda-defraudada/imagenes/retratos/"
H1 = "videos/001-el-hombre/imagenes/higgsfield/"
EXP = "compartido/imagenes/expediente/"
RC, UT, XP, BARCO = EXP + "recortes/", EXP + "utileria/", EXP + "expresiones/", EXP + "barcos/"
QUIROZ = H1 + "medallon-quiroz-b.png"

def encuadre_cerca(cajas, emax=1.3, emin=0.6):
    """Cámara cerca de lo que se nombra (§17.5): el grupo de cajas llena el cuadro. La cinta entra solo si casi no cuesta escala;
    si no, queda el riel de cuadro (lo pone la escena sola). Reemplaza al encuadre del motor: aquí los carriles cuelgan más abajo."""
    cajas = list(cajas)
    while True:           # si el grupo no cabe a una escala legible, sale lo más lejano a la pieza que se nombra (la primera)
        x0 = min(c[0] - c[2] / 2 for c in cajas); x1 = max(c[0] + c[2] / 2 for c in cajas)
        y0 = min(c[1] - c[3] / 2 for c in cajas) - 50; y1 = max(c[1] + c[3] / 2 for c in cajas)
        cabe = min(1700 / max(1, x1 - x0), 900 / max(1, y1 - y0))
        if cabe >= max(emin, 0.66) or len(cajas) == 1:
            break
        cajas.remove(max(cajas[1:], key=lambda c: abs(c[0] - cajas[0][0]) + 1.6 * abs(c[1] - cajas[0][1])))
    e = max(emin, min(emax, cabe))
    e2 = 1080 / (y1 + 150)
    if e2 >= e * 0.9:
        return {"x": round((x0 + x1) / 2), "y": round(540 / e2 - 110), "escala": round(e2, 3)}
    return {"x": round((x0 + x1) / 2), "y": round((y0 + y1) / 2 + 30 / e), "escala": round(e, 3)}


M.encuadre = encuadre_cerca

# ───────── etiquetas y barras del riel: nada se pisa ─────────
_etq, _barras = [], []


def _ancho_etq(h):
    fecha = "POR ESOS AÑOS" if h.get("precision") == "incierta" else (f"{h['fecha'][:4]}-{round(h['hasta'])}" if h.get("hasta") else h["fecha"][:4]) + (" [VERIFICAR]" if h.get("verificar") else "")
    return max(len(fecha) * 22, len(h.get("rotulo", "")) * 16.2, len(h["fuente"]) * 12.4) + 44


def libre(h):
    """¿Cabe la etiqueta de este hito en su franja sin pisar a otra ya colgada?"""
    if not h.get("rotulo"):
        return False
    x, w = EP.x(X.ano_de(h["fecha"])), _ancho_etq(h)
    if any(c == h["carril"] and abs(x - x2) < (w + w2) / 2 + 14 for c, x2, w2 in _etq):
        return False
    _etq.append((h["carril"], x, w))
    return True


def fila_barra(h):
    x0, x1 = EP.x(X.ano_de(h["fecha"])), EP.x(h["hasta"])
    for f in range(7):
        if not any(g == f and x0 < b + 30 and x1 > a - 30 for g, a, b in _barras):
            _barras.append((f, x0, x1))
            return f
    return 6


OCUP = []      # cajas ya ocupadas en el tablero: (id, x, y, ancho, alto)


CARRILES_Y = ((540, 1250), (1310, 2260), (2380, 3200))    # AFUERA · ADENTRO · la franja de mar (ESC 6)


def acomoda(pid, p, mx=26, my=30):
    """Cuánto hay que correr la pieza `p` (dx, dy) para que su caja no pise a ninguna otra: el hueco libre más cercano dentro de
    su carril (correrse a lo largo del riel cuesta menos que bajar de fila). La registra en su lugar final."""
    x, y, w, h = caja(p)
    if p["tipo"] == "foto":
        h += 70            # la pestaña del bando y el «según»
    y0, y1 = next((a, b) for a, b in CARRILES_Y if y < b + 40)

    def choca(xx, yy):
        return any(abs(xx - ox) < (w + ow) / 2 + mx and abs(yy - oy) < (h + oh) / 2 + my for _, ox, oy, ow, oh in OCUP)
    mejor = None
    for ddx in range(-1400, 3401, 40):
        for ddy in range(-900, 901, 50):
            yy = y + ddy
            if yy - h / 2 < y0 or yy + h / 2 > y1:
                continue
            costo = abs(ddx) + 1.5 * abs(ddy) + (60 if ddx < 0 else 0)
            if (mejor is None or costo < mejor[0]) and not choca(x + ddx, yy):
                mejor = (costo, ddx, ddy)
    _, ddx, ddy = mejor or (0, 0, 0)
    if mejor is None:
        print(f"  SIN LUGAR para {pid}: queda donde se pidió")
    OCUP.append((pid, x + ddx, y + ddy, w, h))
    return ddx, ddy


def hueco(pid, w, h, pref=("abajo", "der", "izq", "arriba")):
    """Un lugar libre de w × h pegado a la pieza `pid` (para una mascota): lo reserva y devuelve su centro."""
    o = next(o for o in OCUP if o[0] == pid)
    _, x, y, pw, ph = o
    y0, y1 = next((a, b) for a, b in CARRILES_Y if y < b + 40)
    cand = {"abajo": (x, y + ph / 2 + h / 2 + 20), "der": (x + pw / 2 + w / 2 + 30, y + ph / 2 - h / 2), "izq": (x - pw / 2 - w / 2 - 30, y + ph / 2 - h / 2), "arriba": (x, y - ph / 2 - h / 2 - 20)}

    def choca(xx, yy):
        return any(abs(xx - ox) < (w + ow) / 2 + 10 and abs(yy - oy) < (h + oh) / 2 + 10 for _, ox, oy, ow, oh in OCUP)
    for k in pref:
        xx, yy = cand[k]
        if not choca(xx, yy) and yy + h / 2 < y1 + 120:
            OCUP.append((pid + "/hueco", xx, yy, w, h))
            return xx, yy
    for d in range(40, 1600, 40):
        for sx, sy in ((1, 0), (-1, 0), (1, 1), (-1, 1), (0, 1)):
            xx, yy = cand["abajo"][0] + sx * d, cand["abajo"][1] + sy * d * 0.5
            if not choca(xx, yy):
                OCUP.append((pid + "/hueco", xx, yy, w, h))
                return xx, yy
    return cand["abajo"]


class Esc(M.Esc):
    """La escena del Ep. 2: tiempos corridos por `voz_retraso_s`, hitos con su ancla de `linea.json`, y el tablero del Ep. 1."""

    def __init__(self, s, seccion, intensidad, cambio, intencion=""):
        super().__init__(s, seccion, intensidad, cambio, intencion)
        self.ret = RET.get(s, 0)
        self.fin = round(self.fin + self.ret, 2)
        self.luz1 = {}          # piezas del Ep. 1 que se encienden en esta escena: {id: [a, b]}

    def A(self, texto):
        return round(EP.ancla(self.s, texto) + self.ret, 2)

    def F(self, texto):
        return round(EP.fin(self.s, texto) + self.ret, 2)

    def h(self, hid, barra=None, etiqueta=None, **kw):
        """Un hito de `linea.json` entra con su propia ancla. La etiqueta se cuelga solo si no pisa a otra; con duración, su barra."""
        h = EP.H[hid]
        if h.get("hasta") is not None:
            if "fila" not in h:
                h["fila"] = fila_barra(h)
            barra = barra or min(2.4, max(1.0, (EP.x(h["hasta"]) - EP.x(X.ano_de(h["fecha"]))) / 1500))
        et = libre(h) if etiqueta is None else (etiqueta and libre(h))
        return self.hito(hid, barra=barra, etiqueta=et, **kw)

    def p(self, pid, tipo, hid, dx, y, ancho, ancla=None, **kw):
        """Una pieza colgada del año de su hito; sin `ancla`, la del hito."""
        h = EP.H[hid]
        return self.pz(pid, tipo, X.ano_de(h["fecha"]), dx, y, ancho, ancla or h["ancla_voz"], **kw)

    def pz(self, pid, tipo, ano, dx, y, ancho, ancla=None, libre=False, **kw):
        """Como la del motor, pero ninguna pieza pisa a otra: si su lugar está ocupado, se corre a lo largo del riel hasta el primer hueco."""
        if not libre:
            ddx, ddy = acomoda(pid, {"tipo": tipo, "x": EP.x(ano) + dx, "y": y, "ancho": ancho, **kw})
            dx, y = dx + ddx, y + ddy
        return super().pz(pid, tipo, ano, dx, y, ancho, ancla, **kw)

    def foto(self, pid, hid, dx, y, src, pie, bando=None, w=200, ancla=None, **kw):
        kw.setdefault("origen", ori(src))
        return self.p(pid, "foto", hid, dx, y, w, ancla, src=src, pie=pie, bando=bando, **kw)

    def cambia(self, pid, **kw):
        """Un campo que cambia desde esta escena (sin tiempo propio)."""
        EP.piezas[pid][2].append((self.k, kw))

    def cierra(self):
        super().cierra()
        _, props = M.ESC[-1]
        props["franja"] = FRANJA
        for q in props["piezas"]:
            if q["id"].startswith("EP1/"):       # el tablero del Ep. 1, en penumbra salvo cuando la voz lo nombra
                a, b = self.luz1.get(q["id"], (self.fin + 9, self.fin + 9))
                q["apaga"] = [w for w in ([0, round(a, 2)], [round(b, 2), round(self.fin + 1, 2)]) if w[1] > w[0]]
            if "completa" in q and COMPLETA.get(q["id"], (99, 0))[0] < self.k:
                del q["completa"]              # ya se completó en una escena anterior
            elif "completa" in q and COMPLETA.get(q["id"], (99, 0))[0] > self.k:
                q["completa"] = 99999          # todavía no: solo la mitad añil


COMPLETA = {}      # {pieza: (escena en que se completa el marco partido, segundo)}

# ───────── el tablero del Ep. 1: lo que quedó en el último tramo de su riel (datos reales del A4) ─────────
_E1 = json.loads((HIST / "videos/005-la-plata-y-el-mercurio/escenas.json").read_text(encoding="utf-8"))["escenas"][-1]["props"]
_X1 = X.x_de_ano(_E1["linea"], 1814)                     # desde «el crédito público sigue» (1815) hasta la tarjeta PRÓXIMO
_derecha = max(q["x"] + q["ancho"] / 2 for q in _E1["piezas"])
DX1 = EP.x(1820) - 260 - _derecha                        # el bloque entero, corrido: su borde derecho queda a 260 px de 1820
EP1 = {}
for q in _E1["piezas"]:
    if q["x"] < _X1 or q["tipo"] == "fuera":
        continue
    q = copy.deepcopy(q)
    q["x"] = round(q["x"] + DX1)
    for campo in ("apaga", "foco", "sale"):
        q.pop(campo, None)
    pid = "EP1/" + q["id"]
    q["id"] = pid
    EP.piezas[pid] = (-1, q, [], 1819)
    EP1[pid] = q
    OCUP.append((pid, *caja(q)))
for f in _E1["flechas"]:
    if f["de"][0] >= _X1:
        f = copy.deepcopy(f)
        f["de"][0] += DX1; f["a"][0] += DX1
        f["de"][0], f["a"][0] = round(f["de"][0]), round(f["a"][0])
        EP.flechas.append((-1, f))
EP.cam = {"x": EP1["EP1/PROXIMO"]["x"], "y": EP1["EP1/PROXIMO"]["y"] - 60, "escala": 1.25}
EP.cursor = 1819


def fija(pid, tipo, ano, dx, y, ancho, **kw):
    """Una pieza de estructura que está desde antes (la costura con el Ep. 1): no entra, no se nombra."""
    EP.piezas[pid] = (-1, {"id": pid, "tipo": tipo, "x": EP.x(ano) + dx, "y": y, "ancho": ancho, "en": -1, **kw}, [], ano)
    OCUP.append((pid, *caja(EP.piezas[pid][1])))


fija("COSTURA_1", "tira", 1820, -330, 530, 300, texto="← EP. 1 · LA COLONIA", tam=26, filete="#6b5332")
fija("COSTURA_2", "tira", 1820, 250, 530, 300, texto="EP. 2 · LA REPÚBLICA →", tam=26, filete="#6b5332")

exec((AQUI / "animatic_escenas.py").read_text(encoding="utf-8"))

# ───────── comprobaciones de puesta en cuadro ─────────
if "--probar-falla" in sys.argv:
    print("(--probar-falla no llegó a fallar: revisar)")
    sys.exit(2)


def solapes():
    """Pares de piezas del tablero cuyas cajas se pisan (aviso: se mira el cuadro antes de aceptar uno)."""
    P = [(pid, caja(p), p) for pid, (k, p, mods, _) in EP.piezas.items() if p["tipo"] != "fuera" and not any(m.get("sale") is not None for _, m in mods) and p.get("sale") is None]
    out = []
    for i, (a, ca, pa) in enumerate(P):
        for b, cb, pb in P[i + 1:]:
            if {a, b} in [set(x) for x in SOLAPE_OK] or (a.startswith("EP1/") and b.startswith("EP1/")):
                continue
            ox = min(ca[0] + ca[2] / 2, cb[0] + cb[2] / 2) - max(ca[0] - ca[2] / 2, cb[0] - cb[2] / 2)
            oy = min(ca[1] + ca[3] / 2, cb[1] + cb[3] / 2) - max(ca[1] - ca[3] / 2, cb[1] - cb[3] / 2)
            if ox > 12 and oy > 12:
                out.append(f"{a} × {b}: {ox:.0f} × {oy:.0f} px")
    return out


# ───────── el video ─────────
escenas = []
# La anticipación de un viaje empieza 0,4 s antes de su `en` (`anticipa()` de direction/anim.ts, prep 0,4 en Camara3D). El motor deja
# viajes en 0,05 s al abrir una escena: la cámara ya va retrocediendo en el primer cuadro y el corte salta ~225 px (s02, s05 y s07;
# medido el 4 de diciembre en la vista previa, salto_cortes_2026-12-04.md). Hasta que se corrija en el motor, esos viajes van sin
# anticipación: la llegada sigue anclada a la voz.
PREP_ANTICIPA = 0.4
for S, props in M.ESC:
    for m in props.get("tomas", []):
        if m.get("anticipa") and m["en"] < PREP_ANTICIPA + 0.05:
            m.pop("anticipa")
            m["motivo"] = m.get("motivo", "") + " (sin anticipación: abre la escena)"
# música v3 (5 de diciembre de 2026, NIVEL_EP1): continua, de la biblioteca común, mezclada en la pista por musica_construir.py
# (musica_v3_2026-12-05.md): la voz queda de 20 a 24 dB sobre la música; el único hueco es el silencio deliberado de s03
# v4 (5-dic, pedido de Gerson): familia A y ep2-recorrido (musica_v4_2026-12-05.md); musica_v4_piezas.json tiene el formato de
# musica_v2.json. Sin la v4, la v3.
_m2 = AQUI / "musica_v4_piezas.json"
if not _m2.exists():
    _m2 = AQUI / "musica_v2.json"
MUSICA_V2 = json.loads(_m2.read_text(encoding="utf-8")) if _m2.exists() else None
for S, props in M.ESC:
    sec, intens, cambio, intencion = S.meta
    e = {"id": S.s, "seccion": sec, "componente": "Riel", "duracion_s": V.dur(S.s), "cola_s": COLA[S.s], "intensidad": intens, "cambio": cambio, "transicion_salida": "corte",
         "beats_ajustados": True, "beats": S.beats, "intencion": intencion, "props": props,
         "audio": {"musica": {"archivo": f"{S.s}-a3.mp3", "nivel": 0.34}, "duck_db": -15}}
    if S.ret:
        e["voz_retraso_s"] = S.ret
    if V.voz_respiros(S.s):
        e["voz_respiros"] = V.voz_respiros(S.s)
    if "sil_desde" in S.beats:
        e["audio"]["silencio"] = {"desde_beat": "sil_desde", "hasta_beat": "sil_hasta"}
    if MUSICA_V2 and S.s in MUSICA_V2:
        ps = MUSICA_V2[S.s].get("piezas", [])
        a = {"musica": [{"archivo": p["archivo"], "nivel": 1.0, "desde_s": p["desde_s"], "mezcla": "pista"} for p in ps], "duck_db": -22} if ps else {}
        if "sil_desde" in S.beats:
            a["silencio"] = {"desde_beat": "sil_desde", "hasta_beat": "sil_hasta"}
        e["audio"] = a
        e["estado_musica"] = MUSICA_V2[S.s]["estado"]
    escenas.append(e)
# ── Puentes entre lugares (Gerson, 2026-12-08; el patrón es `celdas_puente` del Prólogo). Cuando la cámara viaja por el riel de la
# ventana de un lugar a la de otro (Lima o el Callao ↔ Londres, Londres ↔ las islas del guano), entre las dos ventanas aparece una
# ilustración ancha que une los dos lugares, sin marco y con los bordes difuminados, por encima de las piezas del corcho que el viaje cruza y solo mientras dura el viaje: el espectador cruza
# el océano en vez de mirar corcho vacío. Cada imagen tiene su versión en el otro sentido (no se espeja: San Pablo no se invierte).
PUENTES = {("P", "L"): "puente-lima-londres.jpg", ("L", "P"): "puente-londres-lima.jpg",
           ("L", "I"): "puente-londres-islas.jpg", ("I", "L"): "puente-islas-londres.jpg"}


def _lugar(pie):
    pie = (pie or "").upper()
    if "LONDRES" in pie or "CITY" in pie:
        return "L"
    if "ISLAS" in pie:
        return "I"
    if any(k in pie for k in ("LIMA", "CALLAO", "COSTA", "PLAYA", "VALLE")):
        return "P"
    return None


def puentes(props, sid):
    vent = [p for p in props["piezas"] if p["tipo"] == "ventana"]

    def cerca_de(x, t):
        vv = [v for v in vent if v["en"] <= t + 0.5 and (v.get("sale") is None or v["sale"] >= t - 0.5)]
        v = min(vv, key=lambda v: abs(v["x"] - x)) if vv else None
        return v if v and abs(v["x"] - x) < 1800 else None     # la ventana tiene que estar donde la cámara sale o llega
    n, prev = 0, None
    for tm in props["tomas"]:
        if prev and str(tm.get("motivo", "")).startswith("viaje por el riel") and abs(tm["x"] - prev["x"]) > 2500:
            a, b = cerca_de(prev["x"], tm["en"]), cerca_de(tm["x"], tm["en"] + tm.get("dura", 0))
            la, lb = (_lugar(a["pie"]) if a else None), (_lugar(b["pie"]) if b else None)
            if la and lb and la != lb:
                izq, der = (la, lb) if prev["x"] < tm["x"] else (lb, la)
                src = PUENTES.get((izq, der))
                ancho = min(7000, abs(tm["x"] - prev["x"]) - 900)
                if src and ancho >= 1800:
                    n += 1
                    props["piezas"].append({"id": f"PUENTE_{sid}_{n}", "tipo": "imagen", "puente": True, "src": P2 + "puentes/" + src, "aspecto": round(21 / 9, 4),
                                            "x": round((prev["x"] + tm["x"]) / 2), "y": round((prev["y"] + tm["y"]) / 2), "ancho": round(ancho), "z": 58, "rot": 0,
                                            "en": round(tm["en"] - 0.15, 2), "sale": round(tm["en"] + tm.get("dura", 2.4) - 0.45, 2)})
        prev = tm
    return n


N_PUENTES = sum(puentes(e["props"], e["id"]) for e in escenas)
# el bono de Londres del tablero del Ep. 1 traía el Big Ben y el Parlamento neogótico (1840–70): en este episodio va la versión
# corregida, con la abadía de Westminster de 1820 (auditoria_imagenes_2026-12-08.md). El archivo compartido no se toca.
escenas = json.loads(json.dumps(escenas, ensure_ascii=False).replace("compartido/imagenes/expediente/recortes/bono-londres.png", P2 + "v10/bono-londres-1822.png"))
video = {
    "id": "002-saqueo-patriota", "titulo": "Ep. 2 · Saqueo patriota", "formato": "largo", "fps": 30, "ancho": 1920, "alto": 1080,
    "paleta": {"fondo": "#1c1b19", "papel": "#ede4d3", "ocre": "#c2a878", "rojo": "#b3261e", "verde": "#5e6b4e"},
    "pregunta_central": "¿Cuán endeudado nace un país que acaba de independizarse?",
    "atmosfera": {"grano": 0.08, "vineta": 0.4},
    "excepciones": [
        {"regla": "paleta", "motivo": "ilustraciones de Higgsfield y de la galería del Ep. 3; la paleta de relaciones del expediente (tintas de flecha, el ultramar del gato) y los "
                                      "dos bandos, almagre y añil, fijos para la serie (DIRECCION_EXPEDIENTE §8 y §17.4); las banderas de planos_v5 §3.1, desaturadas. Las definiciones neutras («VIRREINATO =», «BILLETE =», «PLATA PIÑA =», «PREFECTO =») llevan filete ocre; el rojo queda para la culpa y el corrector (auditoría de color del 8-dic). El almagre y el añil marcan además «adentro» y «afuera» en el gancho: son las dos orillas del episodio, no bandos"},
        {"regla": "texto-repite-voz", "escenas": ["s00", "s02", "s03", "s05"], "motivo": "la pregunta central, la pregunta de la segunda mitad, la respuesta y la palabra del episodio se escriben mientras se dicen"},
        {"regla": "intensidad-plana", "motivo": "la curva es la del guion v5 (3·2·3·4·3·4·3·5·3·3): sube, baja y tiene un solo pico en la ESC 7"},
        {"regla": "duraciones-parejas", "motivo": "las escenas duran lo que dura su voz (s03, s04 y s05 quedan a menos de 10 %); adentro de cada una los planos alternan ventanas largas y piezas cortas"},
        *([] if MUSICA_V2 else [{"regla": "estados-musica", "motivo": "animatic: música provisional de la biblioteca del canal, continua (LECCIONES_ANIMATIC, 21)"}]),
        {"regla": "camara-con-motivo", "motivo": "deriva lenta del punto de fuga y del giro en los planos quietos del corcho, para que se sienta la profundidad: decisión de Gerson al "
                                                 "aprobar la muestra 20 B (DIRECCION_EXPEDIENTE §19). Es lenta y no compite con la pieza que entra"},
    ],
    "escenas": escenas,
}
if not SOLO:
    (AQUI / "escenas.json").write_text(json.dumps(video, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
total = sum(S.fin for S, _ in M.ESC)
print(f"escenas.json del Ep. 2 (A3): {len(EP.piezas)} piezas ({len(EP1)} del tablero del Ep. 1), {len(EP.flechas)} flechas, {len(EP.hitos)} hitos en el riel "
      f"({sum(1 for h in EP.hitos.values() if h['etiqueta'])} con etiqueta); {EP.n_anclas} anclas comprobadas, ninguna entra antes de ser nombrada; ≈ {total:.1f} s ({int(total // 60)}:{total % 60:04.1f})")
for a in EP.avisos:
    print("AVISO ·", a)
for m in MASCOTAS:
    print("  mascota", m)
for f in sorted(set(FALTAN)):
    print("  FALTA", f)
sinh = [h["id"] for h in EP.linea["hitos"] if h["id"] not in EP.hitos]
if sinh:
    print("  hitos de linea.json sin entrar al riel:", ", ".join(sinh))
for x in solapes():
    print("  SOLAPE", x)
if "--lugares" in sys.argv:
    for pid, (k, p, _, ano) in EP.piezas.items():
        c = caja(p)
        o = next((o for o in OCUP if o[0] == pid), None)
        print(f"{k:2d} {pid:14s} {p['tipo']:8s} año {ano:7.2f} x {p['x']:6.0f} (dx {p['x'] - EP.x(ano):+6.0f}) y {p['y']:5.0f}  {c[2]:4.0f}×{c[3]:4.0f}" + ("" if o is None or abs(o[1] - p['x']) < 2 else f"  ¡OCUP x {o[1]:.0f}!"))
