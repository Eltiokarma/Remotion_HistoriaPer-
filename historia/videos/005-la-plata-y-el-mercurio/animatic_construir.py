"""Arma escenas.json del Ep. 1, La plata y el mercurio: **animatic A6** (3 de diciembre de 2026), sobre la línea de tiempo.

El A6 responde a §21 de `../DIRECCION_EXPEDIENTE.md` con el **sistema de composición** de §22 (`scripts/riel_compone.py`): este
archivo y `animatic_escenas.py` dicen qué va y cuándo; dónde cabe lo resuelve el motor (colocación con resolución de choques,
flechas enrutadas, presupuesto de atención, tres niveles tipográficos, contraste medido). Si algo no tiene sitio, este script
falla. Las ventanas ya visitadas se aplanan a una imagen: la primera vez (o si cambió una ventana) se corre así:

    python3 animatic_construir.py --aplanar && (cd ../.. && node scripts/aplanar.mjs 005-la-plata-y-el-mercurio) && python3 animatic_construir.py

Qué falló en el A5 y qué cambió: `auditoria_composicion_A5_2026-12-03.md` y `revision_A6_2026-12-03.md`. Lo que sigue es del A5:

El A5 aplica las 45 notas de Gerson al A4 (`revision_gerson_A4_2026-12-02.md`; qué se hizo con cada una, en
`revision_A5_2026-12-03.md`) con la voz de `guion-v5.md`. Las comprobaciones de §20 (`scripts/riel_comprueba.py`) corren al
cerrar cada escena: un texto bajo el riel, dos rótulos encimados o un rótulo que no se alcanza a leer detienen este script.

    python3 historia/videos/005-la-plata-y-el-mercurio/animatic_construir.py
    python3 historia/videos/005-la-plata-y-el-mercurio/musica_construir.py

Sigue `guion-v5.md` (la v4 del guion con la voz nueva de seis escenas) y la dirección v2 (`../DIRECCION_EXPEDIENTE.md` §17–§19; modelo: la muestra 20 B). El A3 (todo en un corcho)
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
import os
import sys

from riel_lib import AQUI, FALTAN, MARCO, Episodio, X, borde, caja, encuadre, rec

# ───────── respiros de montaje (guion-v4, bloques «Aire»): (frase después de la cual va, segundos) ─────────
RESP = {
    "s00": [(3, 3.0)],                                   # la pregunta sola; debajo se traza el riel
    "s01": [(0, 2.0)],                                   # viaje 1758 → 1735 (v6.2, H4: el regreso de 1744 ya tiene voz y no necesita respiro)
    "s02": [(0, 3.0), (7, 1.5)],                         # viaje 1749 → 1633; el sillón vacío y el cuervo
    "s03": [(9, 4.5), (10, 2.6), (16, 14.0)],              # los barcos y la lancha; el gato del negocio redondo; el acta de Castelldosrius (v6.2b: la voz de s03 tiene 19 frases)
    "s04": [(3, 2.0), (4, 4.5), (5, 2.0), (9, 2.0)],     # doble cuenta; las monedas por una mula; 1560; Guamán Poma
    "s05": [(0, 4.5), (5, 2.5), (7, 3.0), (13, 2.5), (18, 5.0), (20, 3.0)],   # (0): el recorrido de la mina al almacén (nota 24)
    "s06": [(2, 3.0), (8, 5.0)],                        # los sueltan; el premio sobre el sobre
    "s07": [(9, 3.0)],                                   # tres denunciantes en 165 años (v6.3: la frase sube un puesto)
    "s08": [(5, 1.5), (8, 19.5), (11, 2.0), (12, 1.5)],  # cuánto; el acta de Amat, el sello y la mascota 8; el polvo
    "s09": [(14, 2.0)],                                  # v6: «los mismos dos millones… de tamaño muy distinto»: las dos medidas quietas, sin voz (voz ≤ 80 %)
    "s10": [(9, 2.5), (12, 2.0), (13, 3.5)],              # 77 años; el buque que zarpa
}
COLA = {"s00": 5.1, "s01": 9.0, "s02": 6.0, "s03": 2.0, "s04": 5.0, "s05": 5.6, "s06": 20.0, "s07": 6.0, "s08": 7.6, "s09": 5.6, "s10": 9.0}
# escala por tramo (§17.2): px por año. `resto` vale para los años entre tramos.
ESCALAS = {"t1": 40, "t2": 110, "t3": 110, "t4": 480, "t5": 150, "t6": 150, "resto": 120}
# rótulos cortos, franja y fila de cada hito (lo que `linea.json` deja a la puesta en cuadro). carril: arriba = franja cercana.
RIEL = {
    "h-corregidor-1560": {"rotulo": "SE CREA EL CARGO · YA HAY QUEJAS", "barra": "CORREGIDOR", "fila": 1, "bando": "investigado", "carril": "arriba"},
    "h-guaman-poma-1615": {"rotulo": "GUAMÁN POMA DIBUJA LOS ABUSOS", "bando": "denuncio", "carril": "abajo"},
    "h-aponte-1622": {"rotulo": "MEMORIAL DE APONTE", "bando": "denuncio", "carril": "arriba"},
    "h-venta-1633": {"rotulo": "SE VENDEN LOS CARGOS DEL TESORO", "barra": "LA VENTA DE CARGOS · 1633-1812", "fila": 0},
    "h-carta-1660": {"rotulo": "CARTA ANÓNIMA"}, "h-oidor-1687": {"rotulo": "YA SE VENDE EL CARGO DE JUEZ"},
    "h-canete-1690": {"rotulo": "CAÑETE COMPRA EL CARGO DE VIRREY", "barra": "", "fila": 1},
    "h-recompensa-1702": {"rotulo": "EL VIRREINATO, EN RECOMPENSA"},
    "h-castelldosrius-1707": {"rotulo": "LLEGA A LIMA UN NUEVO VIRREY", "barra": "1707-1710", "fila": 1, "bando": "investigado"},
    "h-separado-1709": {"rotulo": "SEPARADO DEL CARGO · MUERE EN 1710"}, "h-oficial-1711": {"rotulo": "UN OFICIAL DENUNCIA Y PIERDE SU PUESTO", "bando": "denuncio"},
    "h-residencia-1717": {"rotulo": "SU RESIDENCIA: SIN PENA"}, "h-corruptela-1729": {"rotulo": "«CORRUPTELA», EN EL DICCIONARIO"},
    "h-mision-1735": {"rotulo": "FELIPE V LOS MANDA A QUITO"}, "h-viaje-1736": {"barra": "EL VIAJE · 1736-1744", "fila": 1},
    "h-papeles-1744": {"rotulo": "BARCOS SEPARADOS · CAPTURAN A ULLOA"}, "h-discurso-1749": {"rotulo": "EL INFORME SECRETO", "bando": "denuncio"},
    "h-vega-1755": {"rotulo": "VEGA, GOBERNADOR INTERINO", "barra": "VEGA", "fila": 1, "bando": "investigado"},
    "h-monopolio-1758": {"rotulo": "EL MERCURIO, MONOPOLIO DEL REY"}, "h-pina-fraude-1758": {"rotulo": "PLATA PIÑA SIN QUINTAR"},
    "h-ulloa-llega-1758": {"rotulo": "ULLOA LLEGA A HUANCAVELICA", "barra": "ULLOA, GOBERNADOR · 1758-1764", "fila": 1, "bando": "denuncio"},
    "h-veedores-1760": {"rotulo": "PRESOS LOS VEEDORES"},
    "h-amat-1761": {"rotulo": "NUEVO VIRREY: AMAT", "barra": "AMAT, VIRREY · 1761-1776", "fila": 2, "bando": "investigado", "carril": "abajo"},
    "h-mesia-1761": {"fecha": "1761-11", "rotulo": "UN JUEZ DE LIMA LOS SUELTA"}, "h-carta-panama-1764": {"rotulo": "ÚLTIMA CARTA A AMAT"},
    "h-deja-peru-1764": {"rotulo": "ULLOA DEJA EL PERÚ"},
    # Alasta, sin año (Gerson, 2026-12-05): el libro no lo da; lo verificado es que fue tras la carta del 5 de diciembre de 1764 (Q, p. 90 y n. 74).
    # La línea grande no lleva fecha (`fecha_texto`): ni «HACIA 1765» ni [VERIFICAR]. La orden de julio de 1764 baja a la franja lejana: en la
    # cercana, a 240 px, la etiqueta de Alasta la tapaba («176…»)
    "h-alasta-preso": {"fecha_texto": "ALASTA, PRESO", "rotulo": "TRAS LA CARTA DE DICIEMBRE DE 1764"}, "h-orden-madrid-1764": {"carril": "abajo"},
    "h-areche-1777": {"rotulo": "ARECHE, VISITADOR", "barra": "ARECHE", "fila": 1, "bando": "denuncio"},
    "h-residencia-amat-1777": {"rotulo": "RESIDENCIA DE AMAT"}, "h-guirior-1780": {"rotulo": "GUIRIOR, RELEVADO", "carril": "abajo"},
    "h-rebelion-1780": {"rotulo": "REBELIÓN DE TÚPAC AMARU II", "bando": "denuncio"}, 
    "h-amat-deja-1776": {"rotulo": "AMAT DEJA EL CARGO"},
    # la fuente externa de la fecha va una sola vez: en la tira junto a la foto de Túpac Amaru (FUENTE_1781), no en la etiqueta (§25.6)
    "h-ejecucion-1781": {"rotulo": "EJECUTAN A TÚPAC AMARU II", "fuente_en": "FUENTE_1781", "bando": "denuncio"},
    "h-intendencias-1784": {"rotulo": "INTENDENCIAS"},
    "h-recaudacion-1785": {"barra": "LA RECAUDACIÓN CRECE · 1785-1795", "fila": 1}, "h-derrumbe-1786": {"rotulo": "SE DERRUMBA LA MINA"},
    "h-escobedo-1787": {"rotulo": "LLAMAN A MADRID A ESCOBEDO", "carril": "abajo"}, "h-minero-1791": {"rotulo": "DECLARA UN VIEJO MINERO"},
    "h-abolida-1812": {"rotulo": "SE ABOLIÓ LA VENTA DE CARGOS"}, "h-credito-1815": {"rotulo": "LA REPÚBLICA HEREDA LA DEUDA"}, "h-credito-1777": {"rotulo": "PRÉSTAMOS CON INTERÉS AL TESORO"},
    "h-pezuela-1821": {"rotulo": "PEZUELA, DEPUESTO", "bando": "investigado"}, "h-prestamo-1822": {"rotulo": "PRIMER PRÉSTAMO EN LONDRES"},
    "h-noticias-1826": {"rotulo": "EL INFORME SE PUBLICA EN LONDRES"}, "h-pina-britanicos": {"rotulo": "UN CASO: 4 DE JULIO DE 1825"},
}
EP = Episodio(RESP, ESCALAS, RIEL)
EP.bajo_riel = True      # las tomas del corcho no dejan nada asomando bajo el riel de cuadro (auditoría del riel, 2026-12-05; `riel_motor.Esc._bajo_riel`)
V, T = EP.V, EP.T
H1, H3, G3 = "videos/001-el-hombre/imagenes/higgsfield/", "videos/003-la-deuda-defraudada/imagenes/higgsfield/", "videos/003-la-deuda-defraudada/imagenes/chatgpt/"
RT = "videos/003-la-deuda-defraudada/imagenes/retratos/"
P5 = "videos/005-la-plata-y-el-mercurio/imagenes/higgsfield/"
LOC = P5 + "locaciones/"
EXP = "compartido/imagenes/expediente/"
RC, BARCO, ESCN = EXP + "recortes/", EXP + "barcos/", EXP + "escenarios/"
QUIROZ = H1 + "medallon-quiroz-b.png"
SIL = {"virrey": P5 + "medallon-silueta-virrey.png", "juez": P5 + "medallon-silueta-juez.png", "rey": P5 + "medallon-silueta-rey.png", "cacique": P5 + "medallon-silueta-cacique.png"}


import riel_motor  # noqa: E402  (el motor compartido: `historia/scripts/riel_motor.py`)

riel_motor.iniciar(EP, COLA, 900, 640)
from riel_motor import ESC, MASCOTAS, Esc, _quieta, _ya, adentro, capa_img, capa_txt, dentro, fondo_img  # noqa: E402,F401
import riel_piezas as PZ  # noqa: E402  (fondos vivos, mascotas con ciclos, cifras hechas cantidad, mapa y cierre: §20)

MED5 = json.loads((AQUI / "medidas_v5.json").read_text(encoding="utf-8")) if (AQUI / "medidas_v5.json").exists() else {}

FOTO = {"origen": 2048}
YP, YV, WV = 630, 900, 640   # fila de retratos y fichas; fila de ventanas y su ancho
exec((AQUI / "animatic_escenas.py").read_text(encoding="utf-8"))

# ───────── el video ─────────
if "--probar-falla" in sys.argv:
    print("(--probar-falla no llegó a fallar: revisar)")
    sys.exit(2)
# música v2 (3 de diciembre de 2026): las piezas que montó musica_construir.py, con su mezcla hecha en el archivo; sin ese montaje,
# la música continua del A5 con el ducking del motor
_m2 = AQUI / "musica_v2.json"
MUSICA_V2 = json.loads(_m2.read_text(encoding="utf-8")) if _m2.exists() else None
DUCKING_V2 = 'música v2 mezclada en la pista (mezcla «pista», musica_v2_2026-12-03.md): bajo la voz, la música queda de 21 a 23 dB por debajo, como pidió auditoria_sonido_2026-12-03.md §4, para que la voz mande sin que la música bombee; en las pausas no sube más de 5 dB sobre ese nivel salvo en los respiros que el plan da a la música (nota de Gerson del 3 de diciembre)'
# sonido v2 (3 de diciembre de 2026): efectos reales y ambientes que montó sonido_construir.py (sonido_v2_2026-12-03.md)
_s2 = AQUI / "sonido_v2.json"
SONIDO_V2 = json.loads(_s2.read_text(encoding="utf-8")) if _s2.exists() and os.environ.get("SIN_SONIDO_V2") != "1" else None  # sonido_construir.py parte de los genéricos
if SONIDO_V2:
    import sonido_spotting as SS  # noqa: E402  (historia/scripts/sonido_spotting.py)
_previo_sfx: dict = {}
escenas = []
for S, props in ESC:
    sec, intens, cambio, intencion = S.meta
    e = {"id": S.s, "seccion": sec, "componente": "Riel", "duracion_s": V.dur(S.s), "cola_s": COLA[S.s], "intensidad": intens, "cambio": cambio, "transicion_salida": "corte",
         "beats_ajustados": True, "beats": S.beats, "intencion": intencion, "props": props,
         "audio": {"musica": {"archivo": f"{S.s}-a5.mp3", "nivel": 0.34}, "duck_db": -15}}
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
        try:
            SS.aplica(e, SONIDO_V2, _previo_sfx)   # efectos y ambientes del sonido v2 (sonido_construir.py): solo props.sfx, beats amb* y audio.ambientes
        except SystemExit as _x:   # la voz de la escena cambió (v6.2) y su plan de sonido sigue en los tiempos viejos: queda con los efectos genéricos hasta rehacer sonido_construir.py
            EP.avisos.append(f"{S.s}: plan de sonido v2 desactualizado ({_x}); la escena queda con los efectos genéricos hasta correr sonido_construir.py")
    escenas.append(e)
video = {
    "id": "005-la-plata-y-el-mercurio", "titulo": "Ep. 1 · La plata y el mercurio", "formato": "largo", "fps": 30, "ancho": 1920, "alto": 1080,
    "paleta": {"fondo": "#1c1b19", "papel": "#ede4d3", "ocre": "#c2a878", "rojo": "#b3261e", "verde": "#5e6b4e"},
    "pregunta_central": "¿Hasta qué nivel había llegado la corrupción durante el virreinato?",
    "atmosfera": {"grano": 0.08, "vineta": 0.4, "grano_ventana": 0.03},
    "excepciones": [
        {"regla": "paleta", "motivo": "ilustraciones de Higgsfield y de la galería del Ep. 3; la paleta de relaciones del expediente (tintas de flecha, el ultramar del gato) y los "
                                      "dos bandos, almagre y añil, fijos para la serie (DIRECCION_EXPEDIENTE §8 y §17.4)"},
        {"regla": "texto-repite-voz", "escenas": ["s00", "s01", "s02", "s06", "s08"], "motivo": "la pregunta central, las citas textuales y la palabra del episodio se escriben mientras se dicen"},
    ] + ([{"regla": "ducking", "motivo": DUCKING_V2}] if MUSICA_V2 else [
        {"regla": "estados-musica", "motivo": "animatic: música provisional de la biblioteca del canal, continua (LECCIONES_ANIMATIC, 21)"}]) + [
        {"regla": "camara-con-motivo", "motivo": "deriva lenta del punto de fuga y del giro en los planos quietos del corcho, para que se sienta la profundidad: decisión de Gerson al "
                                                 "aprobar la muestra 20 B (DIRECCION_EXPEDIENTE §19). Es lenta y no compite con la pieza que entra"},
    ],
    "escenas": escenas,
}
(AQUI / "escenas.json").write_text(json.dumps(video, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
faltan_aplanar = riel_motor.escribe_aplanar(EP)
# Composición en pantalla (videos/COMPOSICION_PANTALLA.md): AVISOS, nunca errores; se apagan con --sin-composicion
import composicion_comprueba  # noqa: E402
AVISOS_COMP = [] if "--sin-composicion" in sys.argv else composicion_comprueba.comprobar_episodio([(S.s, props, S.fin) for S, props in ESC])[0]
(AQUI.parent.parent / "out" / "ep1-a6").mkdir(parents=True, exist_ok=True)
(AQUI.parent.parent / "out" / "ep1-a6" / "constructor.json").write_text(json.dumps({"cuenta": EP.cuenta, "arreglos": EP.arreglos, "avisos": EP.avisos, "errores": EP.errores}, ensure_ascii=False, indent=1), encoding="utf-8")
total = sum(S.fin for S, _ in ESC)
print(f"escenas.json del Ep. 1 (A6): {len(EP.piezas)} piezas, {len(EP.flechas)} flechas, {len(EP.hitos)} hitos en el riel; {EP.n_anclas} anclas comprobadas, ninguna entra antes de ser nombrada; ≈ {total:.1f} s")
print("composición (§22):", ", ".join(f"{k.replace('_', ' ')} {v}" for k, v in EP.cuenta.items()), f"· {len(EP.arreglos)} arreglos en out/ep1-a6/constructor.json")
if faltan_aplanar:
    print(f"faltan {len(faltan_aplanar)} imágenes aplanadas: node scripts/aplanar.mjs 005-la-plata-y-el-mercurio, y volver a correr este script")
for a in (EP.arreglos if "--arreglos" in sys.argv else []):
    print("ARREGLO ·", a)
for a in EP.avisos:
    print("AVISO ·", a)
for a in AVISOS_COMP[:15]:
    print("AVISO ·", a[:260])
if len(AVISOS_COMP) > 15:
    print(f"AVISO · composición · … y {len(AVISOS_COMP) - 15} más: python3 scripts/composicion_comprueba.py videos/<video>/escenas.json --todo")
for a in EP.errores:
    print("ERROR ·", a)
for m in MASCOTAS:
    print("  mascota", m)
for f in sorted(set(FALTAN)):
    print("  FALTA", f)
if EP.errores and "--tolera" not in sys.argv:
    sys.exit(f"{len(EP.errores)} errores de las comprobaciones de §20: escenas.json se escribió, pero no se renderiza hasta corregirlos")
