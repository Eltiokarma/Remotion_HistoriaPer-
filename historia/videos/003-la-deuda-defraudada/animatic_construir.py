"""Arma escenas.json del Ep. 3, La deuda defraudada: **animatic A1 en el motor Riel** (4 de diciembre de 2026), sobre la línea de tiempo.

Reemplaza al animatic de motor viejo del 1 de diciembre, que queda en `animatic_v4_construir.py` (con `narracion_tiempos_v4.json`). Sigue el
patrón del Ep. 1 (`../005-la-plata-y-el-mercurio/`): este archivo y `animatic_escenas.py` dicen **qué** va y **cuándo** (cada pieza lleva su
ancla: texto EXACTO de la voz); dónde cabe lo resuelve el motor compartido (`historia/scripts/riel_motor.py`, `riel_compone.py`,
`riel_piezas.py`, `riel_comprueba.py`), y la escena es `src/escenas/Riel/`. Si algo entra antes de ser nombrado o no tiene sitio, este
script falla.

    python3 historia/videos/003-la-deuda-defraudada/voz_estimada.py                       # solo mientras no exista la voz nueva
    python3 historia/videos/003-la-deuda-defraudada/animatic_construir.py --aplanar && (cd historia && node scripts/aplanar.mjs 003-la-deuda-defraudada) && python3 animatic_construir.py

Fuente de las escenas: `guion-v5.md` (las ocho escenas y sus tablas «Imagen y anclas» / «Piezas y anclas»); cuando exista `guion-v6.md`, se
cambia `GUION` en `voz_estimada.py` (o llega la voz real) y se pasan las anclas, que son texto de la voz. Recursos: los de `recursos_v5.md`
(expresiones v7, figuras v7, siluetas, utilería y fondos v5) y los de la secuencia de los gallinazos (`gallinazos_2026-12-04.md`).

Lo propio del episodio: el riel arranca en 1831 (La Fuente), se amplía entre 1849 y 1856 y pliega el salto a 1980; el hueco del sello `APROBADO`
que se llena con 948 500; las actas de Novoa, Torrico y Echenique con `CONTINÚA`; el grabado de los gallinazos (ESC 4: la litografía de
1855, su readaptación y el video, con `RECREACIÓN` sobre lo generado y el pie histórico en la litografía); y la tarjeta del Ep. 4.
"""
import json
import os
import sys

from riel_lib import AQUI, FALTAN, MARCO, Episodio, X, borde, caja, encuadre, rec

GUION = "guion-v5.md"


def _norm(t):
    return " ".join(X._norma(t))


def _k(s, texto):
    """El índice de la frase de la escena `s` que contiene `texto` (los respiros se declaran por frase de la voz, no por número)."""
    T = json.loads((AQUI / "narracion_tiempos.json").read_text(encoding="utf-8"))
    for i, f in enumerate(T[s]["frases"]):
        if _norm(texto) in _norm(f["texto"]):
            return i
    raise SystemExit(f"respiro de {s}: no hay ninguna frase con «{texto}»")


# ───────── respiros de montaje (guion-v5, «respiro de montaje +n s»): (frase después de la cual va, segundos) ─────────
_RESP = {
    "s00": [("con el dinero del guano", 1.0), ("a veinticuatro millones de pesos", 2.0)],
    "s01": [("sometidos a trabajo forzoso", 2.5), ("les puso precio a esos reclamos viejos", 2.5), ("plazo oficial para aprobarse", 1.0), ("toque de Midas de la consolidación", 2.0), ("se volvieron cobrables", 2.0)],
    "s02": [("traspasarlos de una persona a otra", 1.5), ("un funcionario lo aprobaba", 3.0), ("quienes sabían cobrarlos", 2.0)],
    "s03": [("se abolió recién en mil ochocientos cincuenta y cuatro", 1.0), ("entre quinientos mil y seiscientos mil pesos", 1.5), ("En la segunda contó el caso de Novoa", 1.5), ("también en vales", 2.5), ("la trama que denunció Elías", 1.5)],
    # s04 (v6): la voz del grabado se parte en dos frases con ≈6 s sin voz en medio: el viaje de la cámara por la fila de gallinazos (la litografía
    # y su transición de 8 s corren sobre la primera frase y el respiro; el recorrido de 15 s sigue hasta «cigarro»)
    "s04": [("reclamaba como suyo el resto de ese expediente", 3.0), ("en una carroza tirada por gallinazos", 8.0), ("tramas corruptas de la consolidación", 3.0), ("al suegro del presidente", 2.0)],
    # s05 (nivel Ep. 1, 5 dic.): más aire donde la pantalla lo pide: la regla de 10 × 10 (4,5 s), la palabra clave con su definición en negro (4 s, se lee
    # en 4,2 s), la respuesta a la pregunta del gancho (1,5 s tras «reclamos viejos») y el cierre de la sección; también rompe s05-s07 parejos
    "s05": [("pasó de cinco a veinticuatro millones de pesos en vales", 1.0), ("funcionarios corruptos y a sus secuaces", 4.5), ("los consolidados", 4.0), ("el guano les puso precio a esos reclamos viejos", 1.5), ("por sumas muy superiores a lo que habían costado", 3.5)],
    "s06": [("trece mil ochocientos pesos en vales", 2.5), ("sesenta y cinco de cada cien pesos que gastaba el Estado", 2.0), ("el crédito que debía levantar", 2.0)],
    "s07": [("el título de este episodio", 2.0), ("le pidió firmar", 1.0), ("acreedores de fuera", 1.5)],
}
RESP = {s: [(_k(s, t), d) for t, d in lista if d > 0] for s, lista in _RESP.items()}
COLA = {"s00": 2.0, "s01": 2.0, "s02": 2.0, "s03": 3.0, "s04": 2.0, "s05": 2.0, "s06": 2.0, "s07": 9.0}   # s07: la tarjeta del próximo episodio (§20.13)
# escala por tramo (§17.2): px por año. `resto` vale para los años entre tramos (el pliegue de 1856 a 1980).
ESCALAS = {"t1": 20, "t2": 240, "t3": 60, "resto": 4}
# la puesta en cuadro de cada hito (rótulos de linea.json; `fila`: la de su barra; `carril`: el de linea.json)
RIEL = {
    "h-salida-la-fuente": {"rotulo": "ACUSACIÓN DE LA FUENTE", "bando": "investigado"},
    "h-arreglo-londres": {"rotulo": "ARREGLO"},
    "h-ley-consolidacion": {"rotulo": "LEY"},
    "h-saldo-1851": {"rotulo": "5 MILLONES"},
    "h-echenique-asume": {"rotulo": "ECHENIQUE ASUME", "bando": "investigado"},
    "h-gobierno-echenique": {"rotulo": "COSTO DE LA CORRUPCIÓN", "barra": "GOBIERNO DE ECHENIQUE · 1851-1855", "fila": 0, "bando": "investigado"},
    "h-testimonio-clay": {"rotulo": "CLAY"},
    "h-saldo-1852": {"rotulo": "24 MILLONES"},
    "h-reclamo-novoa": {"rotulo": "RECLAMO DE NOVOA"},
    "h-aviso-plazo-novoa": {"rotulo": "FUERA DE PLAZO"},
    "h-aprobacion-novoa": {"rotulo": "APROBADO"},
    "h-intervencion-torrico": {"rotulo": "INTERVIENE TORRICO", "bando": "investigado"},
    "h-carta-la-fuente-enero": {"rotulo": "ENERO · CARTA"},
    "h-plazo-junio": {"rotulo": "JUNIO · PLAZO"},
    "h-carta-la-fuente-junio": {"rotulo": "JUNIO · CARTA"},
    "h-carta-murrieta": {"rotulo": "CARTA A MURRIETA"},
    "h-plazo-octubre": {"rotulo": "OCTUBRE · PLAZO"},
    "h-mision-mendiburu": {"rotulo": "A LONDRES"},
    "h-primera-carta-elias": {"rotulo": "AGOSTO · EL COMERCIO"},
    "h-segunda-carta-elias": {"rotulo": "AGOSTO · CARTA"},
    "h-abolicion": {"rotulo": "ABOLICIÓN"},
    "h-grabado-torrico": {"rotulo": "GRABADO DE TORRICO"},
    "h-defensa-echenique": {"rotulo": "DEFENSA DE ECHENIQUE"},
    "h-tesis-quiroz": {"rotulo": "TESIS DE QUIROZ"},
    "h-libro-quiroz": {"rotulo": "LA DEUDA DEFRAUDADA"},
}
EP = Episodio(RESP, ESCALAS, RIEL)
EP.bajo_riel = True      # A17 (NIVEL_EP1): las tomas del corcho no dejan nada asomando bajo el riel de cuadro (`riel_motor.Esc._bajo_riel`)
EP.presupuesto = 4       # A13: como mucho 4 piezas con texto encendidas a la vez (COMPOSICION_PANTALLA §5); el motor guarda 5 para los otros episodios
V, T = EP.V, EP.T
H1 = "videos/001-el-hombre/imagenes/higgsfield/"
V5 = "videos/003-la-deuda-defraudada/imagenes/v5/"
GAL = "videos/003-la-deuda-defraudada/imagenes/gallinazos/"
RT = "videos/003-la-deuda-defraudada/imagenes/retratos/"
EXP = "compartido/imagenes/expediente/"
RC, ESCN = EXP + "recortes/", EXP + "escenarios/"
QUIROZ = H1 + "medallon-quiroz-b.png"

import riel_motor  # noqa: E402  (el motor compartido: `historia/scripts/riel_motor.py`)
# la nota larga de este episodio (arbitraje v6, decisión de Gerson: los soles de hoy se dan por sueldos): es la misma que la corta de los otros episodios
riel_motor.C.NOTA_EQUIV["larga"] = ["* EQUIVALENCIA APROXIMADA, POR SUELDOS · CÁLCULO NUESTRO"]

riel_motor.iniciar(EP, COLA, 900, 640)
from riel_motor import ESC, MASCOTAS, Esc, _quieta, _ya, adentro, capa_img, capa_txt, dentro, fondo_img  # noqa: E402,F401
import riel_piezas as PZ  # noqa: E402

FOTO = {"origen": 2048}
YP, YV, WV = 640, 900, 640   # fila de retratos y fichas; fila de ventanas y su ancho
exec((AQUI / "animatic_escenas.py").read_text(encoding="utf-8"))

# ───────── el video ─────────
if "--probar-falla" in sys.argv:
    print("(--probar-falla no llegó a fallar: revisar)")
    sys.exit(2)
# música y sonido: pendientes de la voz (musica_construir.py y sonido_construir.py del Ep. 3 aún no existen); sin ellos, el motor deja los
# efectos genéricos (hoja, pluma, tic, sello, carpeta) y ninguna música. `usa_video` ya elige las familias del Ep. 3 cuando se construya el sonido.
_m2, _s2 = AQUI / "musica_v2.json", AQUI / "sonido_v2.json"
MUSICA_V2 = json.loads(_m2.read_text(encoding="utf-8")) if _m2.exists() else None
SONIDO_V2 = json.loads(_s2.read_text(encoding="utf-8")) if _s2.exists() and os.environ.get("SIN_SONIDO_V2") != "1" else None
if SONIDO_V2:
    import sonido_spotting as SS  # noqa: E402
    SS.usa_video("003-la-deuda-defraudada")
_previo_sfx: dict = {}
escenas = []
for S, props in ESC:
    sec, intens, cambio, intencion = S.meta
    e = {"id": S.s, "seccion": sec, "componente": "Riel", "duracion_s": V.dur(S.s), "cola_s": COLA[S.s], "intensidad": intens, "cambio": cambio, "transicion_salida": "corte",
         "beats_ajustados": True, "beats": S.beats, "intencion": intencion, "props": props, "audio": {}}
    if V.voz_respiros(S.s):
        e["voz_respiros"] = V.voz_respiros(S.s)
    if "sil_desde" in S.beats:
        e["audio"]["silencio"] = {"desde_beat": "sil_desde", "hasta_beat": "sil_hasta"}
    if MUSICA_V2 and S.s in MUSICA_V2:
        ps = MUSICA_V2[S.s].get("piezas", [])
        a = {"musica": [{"archivo": p["archivo"], "nivel": 1.0, "desde_s": p["desde_s"], "mezcla": "pista"} for p in ps]} if ps else {}
        if "sil_desde" in S.beats:
            a["silencio"] = {"desde_beat": "sil_desde", "hasta_beat": "sil_hasta"}
        e["audio"] = a
        e["estado_musica"] = MUSICA_V2[S.s]["estado"]
    if SONIDO_V2:
        SS.aplica(e, SONIDO_V2, _previo_sfx)
    escenas.append(e)
video = {
    "id": "003-la-deuda-defraudada", "titulo": "Ep. 3 · La deuda defraudada", "formato": "largo", "fps": 30, "ancho": 1920, "alto": 1080,
    "paleta": {"fondo": "#1c1b19", "papel": "#ede4d3", "ocre": "#c2a878", "rojo": "#b3261e", "verde": "#5e6b4e"},
    "pregunta_central": "¿Cómo se enriquecieron los primeros gobernantes con el dinero del guano?",
    "atmosfera": {"grano": 0.08, "vineta": 0.4},
    "excepciones": [
        {"regla": "paleta", "motivo": "ilustraciones de Higgsfield y de ChatGPT; la paleta de relaciones del expediente (tintas de flecha) y los dos bandos, almagre y añil, fijos para la serie (DIRECCION_EXPEDIENTE §8 y §17.4)"},
        {"regla": "texto-repite-voz", "escenas": ["s00", "s02", "s04", "s05", "s06"], "motivo": "la pregunta central, las citas textuales («me los firmara de preferencia») y la palabra del episodio se escriben mientras se dicen"},
        {"regla": "estados-musica", "motivo": "animatic sin música: llega con la voz nueva (musica_construir.py del Ep. 3, pendiente)"},
        {"regla": "camara-con-motivo", "motivo": "deriva lenta del punto de fuga y del giro en los planos quietos del corcho, para que se sienta la profundidad: decisión de Gerson al aprobar la muestra 20 B (DIRECCION_EXPEDIENTE §19)"},
    ],
    "escenas": escenas,
}
(AQUI / "escenas.json").write_text(json.dumps(video, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
faltan_aplanar = riel_motor.escribe_aplanar(EP)
# M7 (arbitraje visual): rótulos por ventana de 60 s, visibles y encendidas por cuadro, tomas de mapa y letra chica; son avisos, no bloquean
import riel_comprueba  # noqa: E402
AVISOS_EP, MEDIDAS_EP = riel_comprueba.comprobar_episodio(ESC, riel_motor.caja)
# Composición en pantalla (videos/COMPOSICION_PANTALLA.md): AVISOS, nunca errores; se apagan con --sin-composicion
import composicion_comprueba  # noqa: E402
AVISOS_COMP = [] if "--sin-composicion" in sys.argv else composicion_comprueba.comprobar_episodio([(S.s, props, S.fin) for S, props in ESC])[0]
(AQUI.parent.parent / "out" / "ep3-a1").mkdir(parents=True, exist_ok=True)
(AQUI.parent.parent / "out" / "ep3-a1" / "constructor.json").write_text(json.dumps({"cuenta": EP.cuenta, "arreglos": EP.arreglos, "avisos": EP.avisos, "errores": EP.errores, "avisos_episodio": AVISOS_EP, "medidas_episodio": MEDIDAS_EP}, ensure_ascii=False, indent=1), encoding="utf-8")
total = sum(S.fin for S, _ in ESC)
print(f"escenas.json del Ep. 3 (A1, voz estimada): {len(EP.piezas)} piezas, {len(EP.flechas)} flechas, {len(EP.hitos)} hitos en el riel; {EP.n_anclas} anclas comprobadas, ninguna entra antes de ser nombrada; ≈ {total:.1f} s")
print("composición (§22):", ", ".join(f"{k.replace('_', ' ')} {v}" for k, v in EP.cuenta.items()), f"· {len(EP.arreglos)} arreglos en out/ep3-a1/constructor.json")
if faltan_aplanar:
    print(f"faltan {len(faltan_aplanar)} imágenes aplanadas: node scripts/aplanar.mjs 003-la-deuda-defraudada, y volver a correr este script")
for a in (EP.arreglos if "--arreglos" in sys.argv else []):
    print("ARREGLO ·", a)
for a in EP.avisos:
    print("AVISO ·", a)
for a in AVISOS_EP:
    print("AVISO (M7) ·", a)
for a in AVISOS_COMP[:15]:
    print("AVISO ·", a[:260])
if len(AVISOS_COMP) > 15:
    print(f"AVISO · composición · … y {len(AVISOS_COMP) - 15} más: python3 scripts/composicion_comprueba.py videos/<video>/escenas.json --todo")
print("medidas (M7):", json.dumps(MEDIDAS_EP, ensure_ascii=False))
for a in EP.errores:
    print("ERROR ·", a)
for m in MASCOTAS:
    print("  mascota", m)
for f in sorted(set(FALTAN)):
    print("  FALTA", f)
if EP.errores and "--tolera" not in sys.argv:
    sys.exit(f"{len(EP.errores)} errores de las comprobaciones de §20: escenas.json se escribió, pero no se renderiza hasta corregirlos")
