"""Muestra 21 · fondos vivos, cifras hechas cantidad y mascotas con ciclo (DIRECCION_EXPEDIENTE §20; Ep. 1 A5).

    python3 historia/laboratorio/muestras/21-fondos-vivos/construir.py     # escribe plan.json

Cada variante es una `Mesa` de 5 s armada con `scripts/riel_piezas.py` (las mismas funciones que usa el episodio). Las variantes
`*-quieta`, `*-ondula` y `*-filtro` son el mismo cuadro con y sin vida, para medir cuánto cuesta cada forma de mover el agua.
"""
import json
import sys
from pathlib import Path

AQUI = Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI.parents[2] / "scripts"))
import riel_piezas as P  # noqa: E402

LOC = "videos/005-la-plata-y-el-mercurio/imagenes/higgsfield/locaciones/"
EXP = "compartido/imagenes/expediente/"
RC = EXP + "recortes/"
PLAYA, LONDRES, FUND, PUNA, BOCA, NOCHE, VILLA, ALM = (LOC + f for f in ("playa-noche.jpg", "londres-imprenta.jpg", "casa-fundicion.jpg", "pueblo-puna.jpg", "bocamina-santa-barbara.jpg", "refinacion-noche.jpg", "villa-huancavelica.jpg", "almacen-azogue.jpg"))
CAM = [{"en": 0.2, "dura": 4.6, "x": 975, "y": 545, "escala": 1.04, "peso": "natural"}]


def mesa(capas, camara=None, fondo="#1c1b19"):
    return {"fondo": fondo, "capas": capas, "camara": CAM if camara is None else camara}


def rot(t, y=980):
    return {"tipo": "texto", "texto": t, "x": 960, "y": y, "w": 1700, "size": 30, "color": "papel", "fuente": "mono", "respaldo": True, "fija": True, "en": 0.3}


PL = {}
# el mar de noche: quieto, por franjas y con filtro (la medida de costo)
PL["a-playa-quieta"] = mesa(P.fondo_vivo(PLAYA, nivel=1.0) + [rot("A · QUIETA (REFERENCIA DE COSTO)")])
PL["b-playa-ondula"] = mesa(P.fondo_vivo(PLAYA, nivel=1.0, cielo=(0.0, 0.5), mar=(0.56, 0.88), luna=(0.49, 0.52, 0.9, 0.09), agua="ondula", opacidad_nubes=0.2) + [rot("B · NUBES + MAR POR FRANJAS + REFLEJO DE LUNA")])
PL["c-playa-filtro"] = mesa(P.fondo_vivo(PLAYA, nivel=1.0, cielo=(0.0, 0.5), mar=(0.56, 0.88), luna=(0.49, 0.52, 0.9, 0.09), agua="filtro", opacidad_nubes=0.2) + [rot("C · NUBES + MAR CON FILTRO DE DESPLAZAMIENTO + REFLEJO")])
# Londres: una imagen plana con máscara de horizonte
PL["d-londres"] = mesa(P.fondo_vivo(LONDRES, cielo=(0.0, 0.36), mar=(0.5, 0.72), agua="ondula", opacidad_nubes=0.32, vx=14) + [rot("D · LONDRES: CIELO Y AGUA SOBRE UNA IMAGEN PLANA")])
# fuego: la fundición y la refinación de noche
PL["e-fuego"] = mesa(P.fondo_vivo(FUND) + P.fuego(*[round(v) for v in (960 + (0.305 - 0.5) * 2640, P.y_de(FUND, 2640, 0.47))], radio=430, chispas=7) + [rot("E · LUZ DE FUEGO QUE VIBRA (AZAR CON SEMILLA)")])
PL["f-fuego-noche"] = mesa(P.fondo_vivo(NOCHE, nivel=1.0, cielo=(0.0, 0.3), opacidad_nubes=0.12) + P.fuego(*[round(v) for v in (960 + (0.345 - 0.5) * 2640, P.y_de(NOCHE, 2640, 0.69))], radio=620, chispas=9, fuerza=1.15) + [rot("F · HORNO DE NOCHE")])
# viento en la pampa
PL["g-viento"] = mesa(P.fondo_vivo(PUNA, cielo=(0.0, 0.3), sombras=(0.45, 1.0), opacidad_nubes=0.3) + P.viento(en=0.2) + [rot("G · VIENTO: POLVO Y BRIZNAS POR RACHAS; SOMBRAS DE NUBE")])
# la mina: piedritas y tierra
PL["h-caida"] = mesa(P.fondo_vivo(BOCA) + P.caida(1010, 330, 520, 800, rachas=[2.6], n=18) + P.caida(1010, 250, 900, 860, n=8, hilos=1, semilla=9, z=0.3) + [rot("H · PIEDRITAS Y TIERRA QUE CAEN; UNA RACHA EN 2,6 s")])
# cifras hechas cantidad
PL["i-muro"] = mesa([{"tipo": "velo", "color": "#231a12", "opacidad": 1}] + P.muro(RC + "barra-plata.png", 960, 1010, 1500, 0.4, dura=3.6, cols=14, filas=10) + [rot("I · «CERCA DE CIEN MILLONES»: EL MURO NO DEJA DE CRECER", 90)], [])
mula = {"tipo": "imagen", "src": EXP + "escenarios/reparto/mula-telas.png", "x": 620, "y": 700, "w": 560, "piso": True, "en": 0}
PL["j-monedas"] = mesa(P.fondo_vivo(PUNA, cielo=(0.0, 0.3)) + [mula] + P.monedas((1560, 420), (1280, 880), 0.6, n=80, dura=3.0) + [rot("J · MUCHAS MONEDITAS POR UNA MULA", 90)])
m2 = dict(mula, x=560, y=560, w=420)
P.gris(m2, 1.2, vuelve=3.6)
PL["k-equis"] = mesa([{"tipo": "velo", "color": "#3b2c1c", "opacidad": 1}, m2] + P.equis(560, 560, 420, 330, 1.2, quita=3.4)
                     + P.suma([(RC + "frasco-azogue.png", "MERCURIO"), (RC + "moneda-plata.png", "PLATA")], (RC + "plata-pina-cono.png", "AMALGAMA"), 1330, 540, [0.5, 1.3, 2.3], w=180)
                     + [rot("K · X DE RECORTE (COLOR → GRIS → COLOR) · SUMA GRÁFICA", 960)], [])
# recorrido panorámico
caps, cam = P.panoramica([BOCA, VILLA, ALM], 0.3, 4.2, rotulos=[("LA MINA DEL REY", 0), ("EL ALMACÉN REAL DE AZOGUE", 2)])
PL["l-panoramica"] = mesa(caps, cam)
# mascotas con ciclo: el cuervo llega de derecha a izquierda (mirando a la izquierda), se posa, y sale; el gato camina y sale
cv = P.vuelo(1800, 250, 700, 760, 0.3, 1.5) + [{"en": 2.6, "x": 700, "y": 760, "pose": "ladeado"}] + P.se_va(700, 760, -150, 300, 3.4, 1.4)
gt = [{"en": 0.2, "x": 2050, "y": 1000, "pose": "maleta"}, {"en": 0.25, "dura": 4.6, "x": 900, "y": 1000, "pose": "maleta"}]
PL["m-mascotas"] = mesa([{"tipo": "velo", "color": "#3b2c1c", "opacidad": 1}, P.animal("cuervo", cv, 230), P.animal("gato", gt, 330), rot("M · CICLOS: VUELO CON DIRECCIÓN, ATERRIZAJE, SALIDA; CAMINAR", 90)], [])
# apertura con mapa y cierre en negro
LUG = [{"nombre": "LIMA", "lon": -77.04, "lat": -12.05, "en": 0.5, "lado": "izq", "sub": "CAPITAL DEL VIRREINATO"}, {"nombre": "CUZCO", "lon": -71.97, "lat": -13.52, "en": 0.8}, {"nombre": "POTOSÍ", "lon": -65.75, "lat": -19.58, "en": 1.0, "sub": "LA PLATA"},
       {"nombre": "HUANCAVELICA", "lon": -74.97, "lat": -12.79, "en": 1.4, "principal": True, "lado": "abajo", "sub": "LA MINA DE MERCURIO"}]
caps, cam, _ = P.apertura_mapa(LUG, "HUANCAVELICA", 2.6, 2.0, titulo="VIRREINATO DEL PERÚ · 1758", imagen={"src": "videos/005-la-plata-y-el-mercurio/imagenes/higgsfield/mapas/mapa-virreinato-peru.jpg", "tam": [3312, 2480]}, encuadre=(-92.0, -25.0, -53.0, 4.25), w_mapa=2400, medallon={"src": "videos/003-la-deuda-defraudada/imagenes/retratos/medallon-ulloa.png", "rotulo": ["ANTONIO DE ULLOA", "GOBERNADOR"], "w": 170, "dx": 190, "dy": -150}, t_medallon=1.9)
PL["n-mapa"] = mesa([{"tipo": "imagen", "src": VILLA, "x": 960, "y": 540, "w": 2040, "id": "fondo", "sombra": False}] + caps, cam)
gt2 = [{"en": 0.6, "x": -200, "y": 960, "pose": "maleta"}, {"en": 0.65, "dura": 4.6, "x": 2150, "y": 960, "pose": "maleta"}]
cv2 = [{"en": 0.9, "x": -260, "y": 700, "pose": "vuela-cono"}, {"en": 0.95, "dura": 4.2, "x": 2200, "y": 640, "pose": "vuela-cono"}]
PL["o-cierre"] = mesa(P.fondo_vivo(PLAYA, nivel=1.0) + P.cierre_negro(0.3, 5.0, "SAQUEO PATRIOTA", sub="LONDRES, 1822 · ¿QUIÉN PAGÓ LA GUERRA DE LA INDEPENDENCIA?", mascotas=[P.animal("gato", gt2, 250, fija=True), P.animal("cuervo", cv2, 150, fija=True)], funde=0.8))

(AQUI / "plan.json").write_text(json.dumps(PL, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
print(len(PL), "variantes:", ", ".join(PL))
