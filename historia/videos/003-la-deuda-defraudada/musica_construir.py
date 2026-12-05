"""Música del Ep. 3 «La deuda defraudada» sobre la voz final de la v6 (4 de diciembre de 2026): las pistas de ElevenLabs Music v2.5 montadas
con spotting, escena por escena, por estados con ausencias.

    python3 historia/videos/003-la-deuda-defraudada/musica_construir.py            → monta todo y actualiza escenas.json
    python3 historia/videos/003-la-deuda-defraudada/musica_construir.py --aplicar  → solo vuelve a escribir el bloque `audio` de escenas.json
                                                                                     desde musica_v6.json (sin recalcular ni recodificar nada)
    python3 historia/videos/003-la-deuda-defraudada/musica_construir.py --medir    → además reconstruye la mezcla y la mide

ORDEN DE EJECUCIÓN (animatic_construir.py reescribe escenas.json entero y borra `audio`):
    1. animatic_construir.py      escenas.json con la voz real y los efectos genéricos del motor, sin música ni sonido propio
    2. musica_construir.py        MP3 de la música (`sNN-m6*.mp3`), musica_v6.json, `audio.musica`, `audio.silencio` y los beats `sil_*`
    3. sonido_construir.py        ambientes y efectos (`sonido_v6.json`); vuelve a correr 1 y `musica_construir.py --aplicar` por dentro,
                                  así que se puede correr solo y deja todo igual (es idempotente)
Si se regenera escenas.json con el animatic, hay que volver a correr 2 (`--aplicar` basta) y 3.

Es el plan de `musica_v5_2026-12-04.md` («música por estados con ausencias», decisión de Gerson del 4-dic), pasado a la voz real: las
anclas son TEXTO de la voz (una frase de `narracion_tiempos.json` o una palabra de `voz_palabras.json`), un respiro de montaje o una
pieza del motor; nunca un segundo escrito a mano. Si la voz se regraba, se vuelve a correr y todo cae en su sitio; si un texto ya no
está, el script falla en vez de adivinar. Qué entra en cada escena y por qué: `sonido_a1_2026-12-04.md`. El montaje (ducking por frase,
piezas de 2 MB o menos) está en `scripts/musica_spotting.py`, el mismo del Ep. 1.

Las pistas originales están fuera de git (`public/videos/003-…/musica/suno/`, CLAUDE.md §1.1·5; `npm run recursos:bajar`). Los recortes
`sNN-m5*.mp3` de `musica_recortar_v5.py` eran provisionales (anclas estimadas, sin ducking) y quedan solo como referencia.
"""
import json
import subprocess
import sys
from pathlib import Path

AQUI = Path(__file__).resolve().parent
HIST = AQUI.parent.parent
sys.path.insert(0, str(HIST / "scripts"))
import musica_spotting as MS  # noqa: E402
import sonido_spotting as SS  # noqa: E402
from musica_spotting import Capa  # noqa: E402

VIDEO = "003-la-deuda-defraudada"
PUB = HIST / "public" / "videos" / VIDEO
SALIDA = PUB / "musica"
SUNO = SALIDA / "suno"
VERSION = "m6"                       # sNN-m6.mp3 (o sNN-m6a.mp3, sNN-m6b.mp3 si la escena lleva varias piezas)
RESUMEN = AQUI / "musica_v6.json"
TEMA = HIST / "public" / "videos" / "001-el-hombre" / "musica" / "s07-tema.mp3"

TENSION, SALON_A, SALON_B, RECORRIDO, GOLPE, CIERRE, TEMA_P = ("ep3-tension-a", "ep3-respiro-a", "ep3-respiro-b", "ep3-recorrido-a",
                                                               "ep3-golpe-b", "ep3-cierre-a", "tema-provisional")
FU = MS.Fuentes(SUNO, {**{n: SUNO / f"{n}.mp3" for n in (TENSION, SALON_A, SALON_B, RECORRIDO, GOLPE, CIERRE)}, TEMA_P: TEMA})


def carga():
    """Reloj de cada escena (la voz real en su sitio) y los datos del escenas.json actual."""
    return MS.carga_escenas(AQUI, PUB), {e["id"]: e for e in json.loads((AQUI / "escenas.json").read_text(encoding="utf-8"))["escenas"]}


# ───────────────────────── anclas ─────────────────────────
def calla_en(esc, t, umbral=-45.0, sosten=0.2):
    """Primer instante después de `t` en que la voz calla de verdad (bajo `umbral` dBFS durante `sosten` s): el alineado de palabras
    corta la última sílaba antes de que se apague."""
    v = SS._n100(esc.voz_audio.mean(1))
    k, n = int(t / 0.05), int(sosten / 0.05)
    while k + n < len(v) and not (v[k:k + n] < umbral).all():
        k += 1
    return round(k * 0.05, 2)


def habla_en(esc, t, umbral=-40.0):
    """Primer instante después de `t` en que la voz vuelve a hablar (sobre `umbral` dBFS)."""
    v = SS._n100(esc.voz_audio.mean(1))
    k = int(t / 0.05)
    while k < len(v) and not v[k] > umbral:
        k += 1
    return round(k * 0.05, 2)


def plan_de(ESC, DATOS):
    """El plan de música de las 8 escenas, anclado a la voz de `ESC`. Devuelve (PLAN, MOTIVO, ESTADO, LIBRES, SILENCIO)."""
    PLAN, MOTIVO, ESTADO, LIBRES, SILENCIO = {}, {}, {}, {}, {}

    def F(s, texto, n=0):
        return ESC[s].frase(texto, n)

    def W(s, texto, n=0):
        return ESC[s].palabra(texto, n)

    def R(s, k):
        return ESC[s].respiro(k)

    # ESC 0 · ausente en el caso y en la pregunta; el motivo (piano y madera) entra bajo con «Y aquel reclamo no fue un caso suelto»;
    # la segunda pila se asienta con una nota grave en el respiro; la música sostiene el respiro y se apaga antes del corte
    s = "s00"
    caso = F(s, "Y aquel reclamo no fue un caso suelto")["desde"]
    pila = calla_en(ESC[s], W(s, "millones de pesos")["h"]) + 0.05        # donde cae la segunda pila (sonido_construir.py usa la misma cuenta)
    dur = ESC[s].dur
    PLAN[s] = [
        Capa(TENSION, 0.0, 0.3, [(0.3, None), (1.5, "bajo"), (caso - 0.4, "bajo"), (caso + 0.3, "presente"), (dur - 1.1, "presente"), (dur - 0.05, None)], None,
             "música continua (CLAUDE.md §6, Gerson 5 dic.): el motivo (piano y madera, sin cuerdas) suena bajo desde el palacio, bajo el caso y la "
             "pregunta, y sube a presente con la bisagra «no fue un caso suelto»; sostiene el respiro de las dos pilas y se apaga antes del corte"),
        Capa(GOLPE, 9.07, pila, [(pila - 0.04, None), (pila + 0.02, "nota"), (pila + 2.8, "nota"), (pila + 4.4, None)], None,
             "un golpe grave (el ataque de la pista está en 9,07 s) cuando la segunda pila se asienta: el peso, sin pisar la voz"),
    ]
    MOTIVO[s] = "El motivo del episodio suena bajo desde el palacio (sin cuerdas todavía) y sube con la bisagra; la única ausencia de música del episodio sigue siendo el silencio de Novoa."
    ESTADO[s] = "ausente (el caso y la pregunta) → presente (motivo) → nota grave en el respiro → se apaga antes del corte"

    # ESC 1 · ausente al abrir; el salón de piano y cello solo en la bonanza («Hasta que llegó el guano» → fin de la frase del guano),
    # ausente en Chincha; la tensión vuelve con la bisagra del 49, sube hasta «el guano les puso precio» y respira en el respiro;
    # sostiene las definiciones bajo la voz y se retira durante «Cada reclamo tenía un plazo oficial» (el único tic de reloj se oye solo)
    s = "s01"
    guano = F(s, "Hasta que llegó el guano")["desde"]
    abono = F(s, "en Gran Bretaña se compraba como abono")["hasta"]
    bisagra = F(s, "En mil ochocientos cuarenta y nueve, el Perú acordó")["desde"]
    precio = F(s, "Por eso el guano les puso precio")["hasta"]
    plazo = F(s, "Cada reclamo tenía un plazo oficial")["desde"]
    PLAN[s] = [
        Capa(SALON_A, 6.4, guano - 0.1, [(guano - 0.1, None), (guano + 1.6, "presente"), (abono - 0.2, "presente"), (abono + 0.7, None)], None,
             "la bonanza suena pulida y sin preguntas, como la casa que cobra; sale antes de que aparezcan los brazos de Chincha"),
        Capa(TENSION, 24.0, bisagra - 0.2, [(bisagra - 0.2, None), (bisagra + 1.8, "presente"), (plazo - 0.6, "presente"), (plazo + 0.9, None)], None,
             "la causa de la paradoja: el motivo vuelve con cuerdas en pizzicato y madera desde 1849, sube hasta «el guano les puso precio», respira en el respiro y se retira en «plazo oficial»"),
    ]
    MOTIVO[s] = "Página nueva sin música; el salón solo donde el guano enriquece; ausencia en Chincha (el trabajo forzoso suena a pala y saco, no a salón); la causa, con la tensión."
    ESTADO[s] = "ausente → presente (salón, la bonanza) → ausente en Chincha → presente creciendo (1849 → «puso precio») → se retira en «plazo oficial» → ausente (el vale, Midas, Echenique)"

    # ESC 2 · ausente en el valle (definiciones secas); la célula de proceso suma capas desde «Por esos huecos entró el especulador» hasta el
    # respiro de las cuatro manos; ausente en la definición; una nota grave tensa el cierre de la sección
    s = "s02"
    esp = F(s, "Por esos huecos entró el especulador")["desde"]
    r_manos = R(s, 1)
    entonces = F(s, "Entonces, el guano les puso precio")["desde"]
    previo = calla_en(ESC[s], F(s, "Es el mal uso del poder público")["hasta"]) + 0.1
    PLAN[s] = [
        Capa(RECORRIDO, 0.0, esp - 0.1, [(esp - 0.1, None), (esp + 2.4, "presente"), (r_manos[0] + 0.3, "presente"), (r_manos[1] - 0.5, "presente"), (r_manos[1] + 0.3, None)], None,
             "la célula de proceso suma una capa por mano (pizzicato, claves, madera): su crecimiento acompaña a «cuatro manos»; sale al terminar el respiro, antes de la definición"),
        Capa(GOLPE, 9.07, previo, [(previo - 0.04, None), (previo + 0.02, "nota"), (previo + 2.6, "nota"), (previo + 4.2, None)], None,
             "una nota grave tensa el cierre de la sección I: el caso del comienzo está cerca (sin pisar «Entonces…»)"),
    ]
    MOTIVO[s] = "El valle es de definiciones: ninguna nota. La música es el proceso (la célula que se multiplica) solo donde el reclamo cambia de manos."
    ESTADO[s] = "ausente → presente creciendo (cuatro manos) → ausente en la definición → nota grave en la pausa"

    # ESC 3 · ausente en los nombres y en las 500 personas; el cello y el tambor de marco (golpe) preparan el silencio desde «El intermediario
    # era Domingo Elías» y se CORTAN EN SECO al terminar «en vales»; 1,7 s de silencio total; la música NO vuelve con la carta ni con «menos de
    # uno»: vuelve solo con «El libro no dice adónde fue cada peso» (el motivo vacío)
    s = "s03"
    elias = F(s, "El intermediario era Domingo Elías")["desde"]
    vales_fin = W(s, "pesos en vales")["h"]
    sil_a = calla_en(ESC[s], vales_fin) + 0.05
    sil_b = round(habla_en(ESC[s], sil_a + 0.3) - 0.1, 2)
    SILENCIO[s] = (sil_a, sil_b)
    libro = F(s, "El libro no dice adónde fue cada peso")["desde"]
    r_fin = R(s, 4)
    PLAN[s] = [
        Capa(GOLPE, 70.4, elias - 0.5, [(elias - 0.5, None), (elias + 1.6, "presente"), (sil_a - 0.05, "presente"), (sil_a, None)], None,
             "el cello y el tambor preparan el silencio (BF30: la música tiene que estar presente justo antes de cortarse); corte en seco en «vales»"),
        Capa(TENSION, 132.0, libro - 0.1, [(libro - 0.1, None), (libro + 1.4, "bajo"), (r_fin[1] - 0.2, "bajo"), (r_fin[1] + 0.8, None)], None,
             "el motivo vacío, piano y madera, sin resolver: lo que el libro no dice"),
    ]
    MOTIVO[s] = ("El único silencio total del episodio es sobre los 948 500: la música estuvo presente (30 s de cello y tambor) y se retira con la voz, no antes; "
                 "la carta rompe el silencio y la música no vuelve hasta lo que el libro no dice.")
    ESTADO[s] = "ausente → presente (cello y tambor) → corte en seco + silencio total → ausente (carta, Torrico, Elías, «menos de uno») → bajo (el libro no dice) → se apaga en el respiro"

    # ESC 4 · ausente con las cartas dichas «en seco»; el salón irónico vuelve con «La Fuente regresó al gobierno» y sostiene hasta antes de
    # «Entonces»; se retira en las dos citas textuales (la palabra manda: «me los firmara de preferencia» y «me pertenecen a mí exclusivamente»)
    s = "s04"
    regreso = F(s, "Años después, La Fuente regresó al gobierno")["desde"]
    qa, qb = F(s, "me los firmara de preferencia"), F(s, "me pertenecen a mí exclusivamente")
    c1 = (W(s, "me los firmara de preferencia")["d"], W(s, "me los firmara de preferencia")["h"])
    c2 = (W(s, "me pertenecen a mí exclusivamente")["d"] - 2.4, W(s, "me pertenecen a mí exclusivamente")["h"])   # la cita empieza en «Estos cuarenta mil»
    fin = F(s, "Entonces, el caso de Novoa")["desde"]
    env = [(regreso - 0.2, None), (regreso + 2.0, "presente"),
           (c1[0] - 0.8, "presente"), (c1[0] - 0.1, None), (c1[1] + 0.3, None), (c1[1] + 1.8, "presente"),
           (c2[0] - 0.8, "presente"), (c2[0] - 0.1, None), (c2[1] + 0.3, None), (c2[1] + 1.8, "presente"),
           (fin - 1.3, "presente"), (fin - 0.2, None)]
    PLAN[s] = [Capa(SALON_B, 48.0 + (regreso - 15.0), regreso - 0.2, env, None,
                    "el salón vuelve, elegante, sobre el regreso de La Fuente (desfachatez); se retira en las dos citas textuales y sale antes de «Entonces…»")]
    MOTIVO[s] = "La elegancia irónica de quien cobra sin pudor; la palabra-texto manda en las citas (ahí la música se va)."
    ESTADO[s] = "ausente → presente (salón) → se retira en la cita de enero → presente → se retira en la de junio → presente (grabado) → sale antes de «Entonces…»"

    # ESC 5 · la célula de proceso crece desde «En los meses previos» (el reloj hacia cada plazo); protagonista en el respiro de la palabra del
    # episodio («los consolidados»); presente bajo Torrico; sale antes de la respuesta; el golpe-pico cae en el respiro final (pila, regla y
    # grabado juntos) y se apaga
    s = "s05"
    previos = F(s, "En los meses previos a esos plazos")["desde"]
    r_cuenta, r_palabra, r_final = R(s, 0), R(s, 2), R(s, 3)
    asi = F(s, "Así se infló la deuda")["desde"]
    voz_fin = F(s, "Y los especuladores, con ayuda de capitalistas")["hasta"]
    PLAN[s] = [
        Capa(RECORRIDO, 44.0 + 0.0, previos - 0.2, [(previos - 0.2, None), (previos + 1.8, "presente"), (r_palabra[0] - 0.3, "presente"), (r_palabra[0] + 0.9, "protagonista"),
                                                    (r_palabra[1] - 0.3, "protagonista"), (r_palabra[1] + 0.5, "presente"), (asi - 0.8, "presente"), (asi + 0.7, "bajo"),
                                                    (voz_fin - 0.3, "bajo"), (voz_fin + 0.4, None)], None,
             "el reloj: la célula se acelera hacia cada fecha; protagonista en el respiro de la palabra del episodio; baja con la respuesta («Así se infló la deuda») y se retira antes del golpe"),
        Capa(GOLPE, 104.0, r_final[0] - 0.4, [(r_final[0] - 0.4, None), (r_final[0] + 0.5, "pico"), (r_final[0] + 1.5, "pico"), (r_final[1] + 1.6, None)], None,
             "el pico explicativo: el peso de la pista cae en el respiro final, con pila, regla y grabado juntos; decae hasta el corte (no debe superar al silencio de la ESC 3 en importancia)"),
    ]
    MOTIVO[s] = "La secuencia de la cuenta: el reloj acelera hacia el plazo; la palabra del episodio sola con la música protagonista; la respuesta, con el golpe."
    ESTADO[s] = "ausente → presente (reloj) → protagonista («consolidados») → presente/bajo (Torrico, la respuesta) → se retira → pico en el respiro final → se apaga"

    # ESC 6 · ausente casi toda (la defensa, la «cínica pretensión», 13 800, la grava); la tensión entra en «Ese cálculo es provisional» y sostiene
    # la cifra de 65 de cada cien y el respiro; sale antes de «Entonces, la consolidación no repartió…»
    s = "s06"
    calculo = F(s, "Ese cálculo es provisional")["desde"]
    entonces = F(s, "Entonces, la consolidación no repartió")["desde"]
    r_cifra = R(s, 1)
    PLAN[s] = [Capa(TENSION, 88.5, calculo - 0.2, [(calculo - 0.2, None), (calculo + 1.6, "bajo"), (r_cifra[0] - 0.2, "presente"), (r_cifra[1] - 0.2, "presente"),
                                                  (r_cifra[1] + 1.0, "bajo"), (entonces - 1.3, "bajo"), (entonces - 0.3, None)], None,
                    "su tramo más tenso, solo para «sesenta y cinco de cada cien»: desprecio contenido; sale antes de «Entonces…»")]
    MOTIVO[s] = "Casi toda la escena seca (la defensa se contesta con vales, no con música); la tensión llega con el cálculo del costo y se va antes del cierre."
    ESTADO[s] = "ausente → bajo → presente en la cifra y el respiro → bajo → sale antes de «Entonces…»"

    # ESC 7 · ausente en la tesis; la elegía (cierre-a) entra con «Y los vales no se quedaron en Lima», sube con el cruce del mar y se adelgaza
    # a piano y cello bajo la pregunta; termina sola (su último sonido cae con el fin de la pregunta); el negro (1,5 s) sin música; el tema del
    # canal (provisional) entra con la tarjeta del próximo episodio y llega al último cuadro
    s = "s07"
    lima = F(s, "Y los vales no se quedaron en Lima")["desde"]
    preg = F(s, "¿Cómo podía un vale que se pagaba aquí")
    t_neg = max(c["en"] for c in DATOS[s]["props"]["encima"]["capas"] if c.get("tipo") == "velo")   # el último velo: el negro del cierre (la pregunta del Ep. 4 ya va en su propio negro)
    t_card = next(c["en"] for c in DATOS[s]["props"]["encima"]["capas"] if c.get("texto") == "PRÓXIMO EPISODIO")
    fin_pista = 137.5                                                  # el último sonido de ep3-cierre-a
    dur = ESC[s].dur
    PLAN[s] = [
        Capa(CIERRE, fin_pista - (preg["hasta"] - (lima - 0.1)) - 0.0, lima - 0.1,
             [(lima - 0.1, None), (lima + 1.6, "presente"), (preg["desde"] - 0.6, "presente"), (preg["desde"] + 0.5, "bajo"), (min(preg["hasta"] + 0.1, t_neg - 0.3), "bajo"), (t_neg - 0.05, None)], None,
             "la elegía sube con el viaje y se adelgaza a piano y cello para la pregunta (Mu4: ningún acorde fuerte sobre ella); su cola termina antes del negro"),
        Capa(TEMA_P, 0.0, t_card - 0.1, [(t_card - 0.1, None), (t_card + 1.2, "presente"), (t_card + 2.4, "protagonista"), (dur - 0.3, "protagonista"), (dur, None)], None,
             "el tema del canal (provisional) entra con la tarjeta del próximo episodio, 1,5 s después del negro, y cubre la tarjeta hasta el último cuadro"),
    ]
    MOTIVO[s] = "El viaje a Londres es una elegía que se adelgaza hasta la pregunta; el negro queda sin música y el tema llega como respuesta, anclado a la tarjeta."
    ESTADO[s] = "ausente → presente (viaje) → bajo (la pregunta) → negro sin música → tema protagonista hasta el último cuadro"

    # ventanas donde la música sube sin tope: por defecto, los respiros de montaje y lo de antes y después de la voz; en ESC 3 el respiro
    # final es del motivo vacío; en ESC 7 el negro y la tarjeta (el tema, protagonista) son libres
    LIBRES["s07"] = [(-ESC["s07"].j - 1.0, MS.bloques_voz(ESC["s07"])[0][0]), *ESC["s07"].respiros, (MS.bloques_voz(ESC["s07"])[-1][1], ESC["s07"].dur + ESC["s07"].l + 1.0)]
    return PLAN, MOTIVO, ESTADO, LIBRES, SILENCIO


# ───────────────────────── montaje ─────────────────────────
def monta(ESC, PLAN, MOTIVO, ESTADO, LIBRES, SILENCIO):
    SALIDA.mkdir(parents=True, exist_ok=True)
    for viejo in SALIDA.glob(f"s??-{VERSION}*.mp3"):
        viejo.unlink()
    resumen = {}
    for s, capas in PLAN.items():
        esc = ESC[s]
        if s in SILENCIO:
            esc.silencio = SILENCIO[s]
        mix, t0, inf = MS.render_escena(esc, capas, FU, LIBRES.get(s))
        ps = MS.piezas(esc, mix, t0, f"{s}-{VERSION}")
        for p in ps:
            MS.escribe_mp3(p["audio"], SALIDA / p["archivo"])
        resumen[s] = {"piezas": [{"archivo": p["archivo"], "desde_s": p["desde_s"], "dura_s": round(len(p["audio"]) / MS.SR, 2),
                                  "mb": round((SALIDA / p["archivo"]).stat().st_size / 1e6, 2)} for p in ps],
                      "capas": inf, "motivo": MOTIVO[s], "estado": ESTADO[s], "voz_lufs": round(esc.voz_lufs, 1), "dur": round(esc.dur, 2)}
        if s in SILENCIO:
            resumen[s]["silencio"] = {"sil_desde": SILENCIO[s][0], "sil_hasta": SILENCIO[s][1]}
        print(s, f"{esc.dur:6.1f} s", " · ".join(f"{p['archivo']} desde {p['desde_s']:.2f} ({len(p['audio']) / MS.SR:.1f} s, "
                                                 f"{(SALIDA / p['archivo']).stat().st_size / 1e6:.2f} MB)" for p in ps) or "(sin música)")
    RESUMEN.write_text(json.dumps(resumen, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    return resumen


def audio_de(s, resumen):
    """El bloque `audio` de una escena (música y silencio; los ambientes los pone sonido_construir.py)."""
    a = {}
    ps = resumen.get(s, {}).get("piezas", [])
    if ps:
        a["musica"] = [{"archivo": p["archivo"], "nivel": 1.0, "desde_s": p["desde_s"], "mezcla": "pista"} for p in ps]
    if "silencio" in resumen.get(s, {}):
        a["silencio"] = {"desde_beat": "sil_desde", "hasta_beat": "sil_hasta"}
    return a


DUCKING = ('música v6 mezclada en la pista (mezcla «pista», sonido_a1_2026-12-04.md): bajo la voz, la música queda a 21 dB por debajo (estado «presente»; «bajo», a 23; '
           '«protagonista» y «pico», a 21 y 18 solo en los respiros), como en el Ep. 1 (auditoria_sonido_2026-12-03.md §4), para que la voz mande sin que la música bombee; '
           'en las pausas no sube más de 5 dB sobre ese nivel salvo en los respiros que el plan da a la música (nota de Gerson del 3 de diciembre)')


def actualiza_escenas(resumen):
    """escenas.json lo escribe animatic_construir.py (sin audio); aquí se escribe `audio.musica`, `audio.silencio`, los beats `sil_*`, el
    `estado_musica` y la excepción de ducking. Conserva los ambientes si ya estaban (sonido_construir.py los repone igual)."""
    ruta = AQUI / "escenas.json"
    data = json.loads(ruta.read_text(encoding="utf-8"))
    for e in data["escenas"]:
        amb = (e.get("audio") or {}).get("ambientes")
        e["audio"] = audio_de(e["id"], resumen)
        if amb:
            e["audio"]["ambientes"] = amb
        if "silencio" in resumen.get(e["id"], {}):
            e.setdefault("beats", {}).update(resumen[e["id"]]["silencio"])
        e["estado_musica"] = resumen[e["id"]]["estado"]
    exc = [x for x in data.get("excepciones", []) if x["regla"] not in ("estados-musica", "ducking")]
    k = next((i for i, x in enumerate(exc) if x["regla"] == "camara-con-motivo"), len(exc))
    exc.insert(k, {"regla": "ducking", "motivo": DUCKING})
    data["excepciones"] = exc
    ruta.write_text(json.dumps(data, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")


if __name__ == "__main__":
    if "--aplicar" in sys.argv:
        actualiza_escenas(json.loads(RESUMEN.read_text(encoding="utf-8")))
        print("escenas.json: audio.musica y silencio aplicados desde musica_v6.json")
    else:
        ESC, DATOS = carga()
        plan = plan_de(ESC, DATOS)
        actualiza_escenas(monta(ESC, *plan))
        if "--medir" in sys.argv:
            subprocess.run([sys.executable, str(HIST / "scripts" / "mezcla_audio.py"), VIDEO, "--medir", "--exportar", str(HIST / "out" / "ep3-a2"), "--nombre", "medidas-musica"], check=True)
