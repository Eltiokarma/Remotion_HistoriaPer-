"""[ARCHIVO: música v2, con estado «ausente». Se conserva para reconstruir las piezas `sNN-m2*.mp3`; la música vigente es la v3 de `musica_construir.py`.
Correrlo reescribe `musica_v2.json`, que `animatic_construir.py` lee: no correrlo sin querer volver a la v2.]

Música v2 del Ep. 1 (3 de diciembre de 2026): las pistas de Suno de Gerson, montadas con spotting escena por escena.

    python3 historia/videos/005-la-plata-y-el-mercurio/musica_construir.py            → monta todo y actualiza escenas.json
    python3 historia/videos/005-la-plata-y-el-mercurio/musica_construir.py --medir    → además reconstruye la mezcla y la mide

Es el plan de §4 de `auditoria_sonido_2026-12-03.md`, aprobado por Gerson («música con spotting, no continua»), con las pistas
reales. Cada escena es una lista de capas: un fragmento de una pista (o de sus stems), dónde entra, dónde sale y en qué estado
(ausente, presente, bajo, protagonista, pico, nota). Las anclas son TEXTO de la voz (una frase de `narracion_tiempos.json` o
una palabra de `voz_palabras.json`), un respiro de montaje o la clave de una mascota: si la voz se regraba, se vuelve a correr
este script y todo cae en su lugar; si un texto ya no está, falla en vez de adivinar. Qué entra en cada escena y por qué, en
`musica_v2_2026-12-03.md`. El montaje (ducking por frase, piezas de 2 MB o menos) está en `scripts/musica_spotting.py`.

Las pistas están fuera de git (`historia/musica/suno/drive/`, CLAUDE.md §1.1·5). El tema del canal sigue siendo el provisional
del Prólogo (`001/musica/s07-tema.mp3`) hasta que exista `tema-canal.wav`. La música v1 (biblioteca continua, `sNN-a5.mp3`)
queda en git para reconstruir los animatics anteriores.
"""
import json
import subprocess
import sys
from pathlib import Path

import numpy as np

AQUI = Path(__file__).resolve().parent
HIST = AQUI.parent.parent
sys.path.insert(0, str(HIST / "scripts"))
import musica_spotting as MS  # noqa: E402
from musica_spotting import Capa  # noqa: E402

VIDEO = "005-la-plata-y-el-mercurio"
PUB = HIST / "public" / "videos" / VIDEO
SALIDA = PUB / "musica"
VERSION = "m2"                      # sNN-m2.mp3 (o sNN-m2a.mp3, sNN-m2b.mp3 si la escena lleva varias piezas)
DRIVE = HIST / "musica" / "suno" / "drive"
TEMA = HIST / "public" / "videos" / "001-el-hombre" / "musica" / "s07-tema.mp3"

TENSION, RESPIRO, RECORRIDO = "ep1-tension_v2", "ep1-respiro_v1", "ep1-recorrido_v1"
GOLPE, REBELION, CIERRE, MASCOTAS, TEMA_P = "ep1-golpe_v1", "ep1-rebelion_v1", "ep1-cierre_v1", "serie-mascotas_v1", "tema-provisional"
# stems de ep1-tension (inferido por espectro, `musica_v2_2026-12-03.md` §1): «Keyboard» es el pedal grave en mi (el violone);
# el resto, sumado, completa la mezcla
PEDAL = ("Keyboard",)
RESTO = ("Bass", "Guitar", "Strings", "Synth", "Woodwinds")

ESC = MS.carga_escenas(AQUI, PUB)
FU = MS.Fuentes(DRIVE, {TEMA_P: TEMA})
DATOS = {e["id"]: e for e in json.loads((AQUI / "escenas.json").read_text(encoding="utf-8"))["escenas"]}


def F(s, texto, n=0):
    return ESC[s].frase(texto, n)


def W(s, texto, n=0):
    return ESC[s].palabra(texto, n)


def R(s, k):
    return ESC[s].respiro(k)


def mascota(s, especie):
    """Primer segundo en que la mascota está a la vista (su primera clave con opacidad 1)."""
    for m in DATOS[s]["props"].get("mascotas", []):
        if m["especie"] == especie:
            for c in m["claves"]:
                if c.get("opacidad", 1) > 0:
                    return c["en"]
    raise SystemExit(f"{s}: no hay {especie}")


def golpes_graves(pista, desde, hasta):
    """Ataques fuertes bajo 150 Hz (el frame drum) en un tramo de la pista: lista de (segundo, fuerza)."""
    x = FU.audio(pista).mean(1)
    sr = MS.SR
    seg = x[int(desde * sr):int(hasta * sr)]
    from scipy.signal import butter, sosfilt
    lo = sosfilt(butter(4, 150, "lowpass", fs=sr, output="sos"), seg)
    hop = sr // 100
    n = len(lo) // hop
    e = np.sqrt((lo[: n * hop].reshape(n, hop) ** 2).mean(1))
    d = np.maximum(0, np.diff(20 * np.log10(e + 1e-6)))
    picos = [(desde + i / 100, float(d[i])) for i in range(1, len(d) - 1) if d[i] > d[i - 1] and d[i] >= d[i + 1] and d[i] > 6]
    return sorted(picos, key=lambda p: -p[1])


# ───────────────────────── el plan, escena por escena (§4 de la auditoría) ─────────────────────────
PLAN, MOTIVO, ESTADO = {}, {}, {}
LIBRES = {}  # escena → ventanas donde la música sube sin tope (si no está, los respiros de montaje y lo de antes y después de la voz)
CONT = {}   # lo que sigue de largo por un corte: (pista, stems, segundo de pista que suena en el segundo 0 de la escena siguiente)

# ESC 0 · ausente hasta la pregunta; el pedal entra con el final de la pregunta («durante el virreinato?»); sale antes del corte (puente s00 → s01)
s = "s00"
q = W(s, "durante el virreinato")   # v6.2 (H1): el final de la pregunta nueva; antes «eran los corruptos»
r0 = R(s, 0)
fin = F(s, "De cada persona de esta historia").get("hasta")
t_ped = 20.8                                  # el pedal de ep1-tension (stem «Keyboard») empieza a sonar en el segundo 21,0 de la pista
PLAN[s] = [
    Capa(TENSION, t_ped, q["d"] - 0.3, [(q["d"] - 0.3, None), (q["d"] + 1.5, "presente"), (fin + 0.3, "presente"), (ESC[s].dur - 0.6, None)], PEDAL,
         "el pedal de mi entra solo con la pregunta central; en la cola se apaga despacio y termina antes del corte"),
    Capa(TENSION, t_ped, q["d"] - 0.3, [(r0[1] - 0.6, None), (r0[1] + 1.4, "presente"), (fin - 0.2, "presente"), (fin + 1.2, None)], RESTO,
         "después del respiro de la pregunta, la tensión completa y contenida bajo las cuentas"),
]
MOTIVO[s] = "La pregunta cae en un espacio limpio; la primera nota es un hecho. La música termina antes del corte: s01 abre página nueva."
ESTADO[s] = "ausente hasta la pregunta → presente (pedal, luego tensión) → sale antes del corte"

# ESC 1 · abre sin música (el arranque 3 st más abajo se lee como párrafo nuevo); entra en el primer respiro; baja al pedal en la
# cita; sale antes de la cola, y en la cola el gato tiene su motivo (serie-mascotas, presente)
s = "s01"
r0 = R(s, 0)
cita_a = F(s, "Hacia el final, lo dijeron en una línea")["desde"]
cita_b = F(s, "Empieza el abuso del Perú")["hasta"]
fin = F(s, "Antes de volver a Huancavelica")["hasta"]
t1 = 72.0 - r0[0]                              # la pista en el segundo 0 de la escena: el respiro cae en el segundo 72 de la pista
gato = mascota(s, "gato")
PLAN[s] = [
    Capa(TENSION, t1, 0, [(r0[0], None), (r0[0] + 1.5, "presente"), (fin, "presente"), (fin + 1.5, None)], PEDAL, "pedal desde el viaje a 1735"),
    Capa(TENSION, t1, 0, [(r0[0], None), (r0[0] + 1.5, "presente"), (cita_a - 0.2, "presente"), (cita_a + 0.8, None), (cita_b + 0.3, None),
                          (cita_b + 1.8, "presente"), (fin - 0.5, "presente"), (fin + 1.0, None)], RESTO,
         "la tensión completa; se retira en la cita (queda el pedal) y vuelve después"),
    Capa(MASCOTAS, 0.0, gato - 0.1, [(gato - 0.1, None), (gato + 0.15, "presente"), (gato + 5.0, "presente"), (gato + 5.8, None)], None,
         "el gato roba y come el pescado: el motivo pícaro de las mascotas, una vez, en su aire propio"),
]
MOTIVO[s] = "Página nueva sin música; la tensión entra con el viaje a 1735; en la cita, la palabra-texto manda y queda el pedal."
ESTADO[s] = "ausente al abrir → presente → pedal en la cita → presente → sale; mascotas presente en la cola"

# ESC 2 · ausente; una sola nota en «premio» (la quinta del final de ep1-golpe), que se apaga
s = "s02"
p = W(s, "su premio")
PLAN[s] = [Capa(GOLPE, 140.0, p["h"] + 0.1, [(p["h"] + 0.1, None), (p["h"] + 0.3, "nota"), (p["h"] + 3.2, "nota"), (p["h"] + 5.4, None)], None,
                "la palabra del episodio se oye sobre un sonido solo")]
MOTIVO[s] = "Escena de mecanismo, de mesa: ausencia larga para que «premio» pese."
ESTADO[s] = "ausente → una nota en «premio» → ausente"

# ESC 3 · tensión con Lima; la chacona se oye por primera vez con los barcos de Pisco; se corta en seco en el gato «thug»; vuelve la
# tensión en Madrid; protagonista en el respiro de 14 s (la chacona); cae y se apaga con «Lo grueso se sacaba más abajo»
s = "s03"
lima = F(s, "llegó a Lima el virrey")["desde"]
r0, r1, r2 = R(s, 0), R(s, 1), R(s, 2)
grueso = F(s, "Lo grueso se sacaba más abajo")
dur = ESC[s].dur
PLAN[s] = [
    Capa(TENSION, 0.2, lima - 0.3, [(lima - 0.3, None), (lima + 1.2, "presente"), (r0[0] - 0.2, "presente"), (r0[0] + 1.0, None)], None,
         "la tensión vuelve con el primer virrey (el comienzo quieto de la pista)"),
    Capa(RECORRIDO, 0.0, r0[0] - 0.2, [(r0[0] - 0.2, None), (r0[0] + 0.8, "presente"), (r1[0], "presente"), (r1[0] + 0.2, None)], None,
         "la chacona entra con los barcos de Pisco (primera aparición del tema del episodio); se corta en seco en el gato «thug»"),
    Capa(TENSION, 30.0, r1[1], [(r1[1] - 0.1, None), (r1[1] + 1.0, "presente"), (r2[0] - 0.3, "presente"), (r2[0] + 1.2, None)], None,
         "Madrid: la tensión vuelve con la denuncia"),
    Capa(RECORRIDO, 24.0, r2[0] - 0.5, [(r2[0] - 0.5, None), (r2[0] + 1.0, "protagonista"), (r2[1] - 0.4, "protagonista"), (r2[1] + 0.3, "presente"),
                                        (grueso["desde"], "presente"), (grueso["desde"] + 1.0, "bajo"), (dur - 0.3, None)], None,
         "protagonista en el respiro de 14 s: la chacona cuenta el tablero sin la voz; cae con «Lo grueso…» y se apaga antes del corte"),
]
MOTIVO[s] = "La chacona se planta en Pisco; el gag del gato lo sostiene la suspensión, no la música; el respiro largo es de la música."
ESTADO[s] = "ausente → presente (tensión) → chacona → suspensión en el gato → presente → protagonista (14 s) → se apaga"

# ESC 4 · el arpa (ep1-respiro) presente desde el comienzo; se despide en el respiro de 1560; la mita y la lámpara sin música; vuelve
# muy baja con Guamán Poma y cierra en su propio final antes del corte (puente s04 → s05)
s = "s04"
r2 = R(s, 2)
gp = F(s, "el cronista indígena Guamán Poma")["desde"]
juicio = F(s, "Al terminar su mandato")["desde"]
dur = ESC[s].dur
fin_pista = 136.7                                  # donde deja de oírse ep1-respiro (−30 dB de su nivel)
t_fin = dur - 0.8                                  # y cae 0,8 s antes del corte
PLAN[s] = [
    Capa(RESPIRO, 0.6, 0.0, [(-0.3, None), (1.5, "presente"), (r2[0] + 0.2, "presente"), (r2[1] - 0.2, None)], None,
         "el arpa sola, un hilo bajo la voz; se despide en el respiro de 1560, antes de la mita"),
    Capa(RESPIRO, fin_pista - (t_fin - gp), gp, [(gp - 0.3, None), (gp + 2.0, "bajo"), (juicio, "bajo"), (juicio + 1.5, "presente"), (t_fin - 0.5, "presente"), (t_fin + 0.2, None)], None,
         "vuelve muy baja con Guamán Poma y termina en su propio acorde final antes del corte"),
]
MOTIVO[s] = "En la mita, solo el mundo de la mina (cuando llegue): la música sale antes, nunca dentro. Final que se oye como final."
ESTADO[s] = "presente (arpa) → ausente en la mita y la lámpara → bajo → presente → termina antes del corte"

# ESC 5 · arranque limpio; la chacona entra protagonista con la boca de la mina; presente bajo la voz y protagonista en los respiros del
# recorrido; se corta con «Ahí entraba el fraude»; la tensión desde «vendían mercurio por su cuenta»; muy baja en la playa; pedal en el
# respiro de «el rey perdía dos veces»; ausente en la roca; el pedal vuelve con «Entonces…» y sigue de largo por el corte
s = "s05"
rs = [R(s, k) for k in range(6)]
fraude = F(s, "Ahí entraba el fraude")["desde"]
vend = W(s, "vendían mercurio")["d"]
deudas = F(s, "las deudas de los mineros pasaron años")["desde"]
entonces = F(s, "el virrey cobraba su premio, el corregidor")["desde"]
playa_desde = F(s, "Y una piña sin quintar servía para comprar")["hasta"]
dur = ESC[s].dur
env = [(rs[0][0] - 0.3, None), (rs[0][0] + 1.0, "protagonista"), (rs[0][1] - 0.3, "protagonista"), (rs[0][1] + 0.3, "presente")]
for k in (1, 2, 3):
    a, b = rs[k]
    env += [(a - 0.1, "presente"), (a + 0.8, "protagonista"), (b - 0.3, "protagonista"), (b + 0.3, "presente")]
env += [(fraude - 0.4, "presente"), (fraude, None)]
t5 = 40.0 - (rs[0][0] - 0.3)
t_ten = 50.0 - (vend - 0.2)
t_ped = 100.0 - (entonces - 0.6)
PLAN[s] = [
    Capa(RECORRIDO, t5 + (rs[0][0] - 0.3), rs[0][0] - 0.3, env, None,
         "el camino del mercurio: la chacona protagonista en los respiros (boca de mina, la piña, el horno, la barra) y presente bajo la voz"),
    Capa(TENSION, 50.0, vend - 0.2, [(vend - 0.2, None), (vend + 0.8, "presente"), (playa_desde, "presente"), (playa_desde + 1.5, "bajo"), (rs[4][1], "bajo"),
                                     (rs[4][1] + 1.0, "presente"), (rs[5][0], "presente"), (rs[5][0] + 1.0, None)], RESTO,
         "la tensión desde el desvío del mercurio; muy baja en la playa; se retira y deja el pedal"),
    Capa(TENSION, 50.0, vend - 0.2, [(vend - 0.2, None), (vend + 0.8, "presente"), (playa_desde, "presente"), (playa_desde + 1.5, "bajo"), (rs[4][1], "bajo"),
                                     (rs[4][1] + 1.0, "presente"), (deudas - 0.8, "presente"), (deudas - 0.1, None)], PEDAL,
         "el pedal solo en el respiro de «el rey perdía dos veces»; sale antes de la roca"),
    Capa(TENSION, 100.0, entonces - 0.6, [(entonces - 0.6, None), (entonces + 1.4, "presente"), (dur, "presente"), (dur + 0.5, None)], PEDAL,
         "el pedal vuelve con «Entonces…» y sigue de largo por el corte (s06 empieza con «Por eso»: es continuación)"),
]
CONT["s06"] = (TENSION, PEDAL, 100.0 + (dur - (entonces - 0.6)))
MOTIVO[s] = "La secuencia propia del episodio: el tema del sistema con el camino del mercurio; la rama que se desvía corta la música."
ESTADO[s] = "ausente → protagonista (chacona) → presente/protagonista en los respiros → se corta → presente (tensión) → bajo → pedal → ausente en la roca → pedal que pasa el corte"

# ESC 6 · el pedal sigue y se completa la tensión; el golpe entra cuando el juez suelta a los presos; un golpe del tambor cae con
# «lo acusaron»; sube en el respiro del soborno; PICO bajo la cita de Quiroz y corte en seco en «y perdió» (silencio); ausente;
# el arpa muy baja con «una última carta»; sostiene 4 s en la cola de Alasta y sale
s = "s06"
pista, stems, t0 = CONT["s06"]
solto = W(s, "soltó a los presos")["d"]
acus = W(s, "lo acusaron")["d"]
r0, r1 = R(s, 0), R(s, 1)
cita = F(s, "Quiroz lo resume así")["desde"]
sil_a, sil_b = ESC[s].silencio
carta = W(s, "una última carta")["d"]
ultima = ESC[s].frases[-1]["hasta"]
# el golpe: su zona más pesada (78-90 s de la pista) bajo la cita; dentro de ±3 s, el desfase que pone un golpe grave sobre «acusaron»
base = 82.0 - cita
cands = golpes_graves(GOLPE, acus + base - 3, acus + base + 3)
tg = base if not cands else cands[0][0] - acus      # segundo de la pista en el segundo 0 de la escena
PLAN[s] = [
    Capa(pista, t0, 0.0, [(-0.4, None), (0.0, None), (0.5, "presente"), (solto + 1.0, "presente"), (solto + 3.0, None)], stems,
         "el pedal de s05 sigue por el corte"),
    Capa(pista, t0, 0.0, [(0.0, None), (2.0, "presente"), (solto + 0.5, "presente"), (solto + 2.5, None)], RESTO, "la tensión completa debajo del arresto de los veedores"),
    Capa(GOLPE, tg + solto - 0.5, solto - 0.5, [(solto - 0.5, None), (solto + 2.0, "bajo"), (r0[1] + 0.3, "bajo"), (r0[1] + 2.0, "presente"), (cita - 0.6, "presente"), (cita + 0.4, "pico"),
                                               (sil_a, "pico"), (sil_a + 0.01, None)], None,
         "el veredicto acumula peso desde la reja; golpe del tambor con «lo acusaron»; presente en el respiro del soborno (con tope); pico bajo la cita y corte en seco"),
    Capa(RESPIRO, 0.6, carta - 0.3, [(carta - 0.3, None), (carta + 2.0, "bajo"), (ultima + 3.0, "bajo"), (ultima + 5.0, None)], None,
         "después del silencio, nada; el arpa muy baja con la última carta; sostiene 4 s en la cola de Alasta y sale"),
]
# nota de Gerson (extracto del clímax): en las pausas la música subía demasiado. En s06 ningún respiro es de la música: todos con tope
bl6 = MS.bloques_voz(ESC[s])
LIBRES[s] = [(-ESC[s].j - 1.0, bl6[0][0]), (bl6[-1][1], ESC[s].dur + ESC[s].l + 1.0)]
MOTIVO[s] = "Para que el silencio de «y perdió» se sienta, la música tiene que estar presente justo antes; lo que se corta tiene que oírse."
ESTADO[s] = "presente (tensión) → golpe → presente en el respiro → pico → silencio → ausente → bajo (arpa) → ausente"

# ESC 7 · ausente con Areche; la rebelión entra con «estalló» y sube; protagonista en el respiro de los denunciantes; después de
# «Fue apresado y ejecutado», el derrumbe (el golpe final de la pista con el tambor y el bajo solos); lo abolido, muy bajo; sale
s = "s07"
est = F(s, "estalló una gran rebelión")["desde"]
r0 = R(s, 0)
ejec = F(s, "La ejecución fue en mayo")["hasta"]            # v6.3: la pausa larga quedó tras la frase de la fecha, no tras «ejecutado»
abol = F(s, "la Corona abolió dos de las cosas")["desde"]
fin = F(s, "Los reformadores tampoco duraron")["hasta"]
tr = 138.0 - (ejec + 0.15)                         # el golpe final de ep1-rebelion (138 s) cae en la pausa larga tras «en la plaza del Cuzco»
PLAN[s] = [
    Capa(REBELION, tr + est - 0.3, est - 0.3, [(est - 0.3, None), (est + 1.5, "presente"), (r0[0] - 0.1, "presente"), (r0[0] + 0.8, "protagonista"),
                                             (r0[1] - 0.2, "protagonista"), (r0[1] + 0.2, "presente"), (ejec, "presente"), (ejec + 0.1, "protagonista"),
                                             (ejec + 3.0, "protagonista"), (ejec + 4.2, None)], None,
         "sube con la rebelión; protagonista en el respiro; el tutti se derrumba en el golpe final, en la pausa tras la fecha de la ejecución"),
    Capa(REBELION, 1.5, abol - 0.5, [(abol - 0.5, None), (abol + 2.0, "bajo"), (fin, "bajo"), (fin + 1.5, None)], None,
         "lo abolido: el comienzo quieto de la pista, muy bajo; sale antes de la cola"),
]
LIBRES[s] = MS.libres_por_defecto(ESC[s]) + [(ejec, ejec + 4.2)]   # el derrumbe en la pausa tras la fecha de la ejecución es decisión del plan
MOTIVO[s] = "No es un triunfo: la vía legal terminó en una ejecución. El protagonismo es un derrumbe, no una fanfarria."
ESTADO[s] = "ausente → presente → protagonista → derrumbe (protagonista) → bajo → sale"

# ESC 8 · ausente: la máquina que no castiga; una nota grave del violone sostenida en el respiro largo del gato (la seriedad sostiene
# el absurdo); otra nota grave (ep1-cierre) bajo la cita final; en la cola, ep1-respiro entra muy bajo y pasa el corte hacia s09
s = "s08"
r1 = R(s, 1)
qcita = F(s, "Alfonso Quiroz lo dice así")
dur = ESC[s].dur
d9 = ESC["s09"].dur
t_resp = 136.7 - (dur + d9 + 0.2 - (qcita["hasta"] + 0.5))   # ep1-respiro deja de oírse 0,2 s después del corte s09 → s10
PLAN[s] = [
    Capa(TENSION, 102.0, r1[0] + 0.5, [(r1[0] + 0.5, None), (r1[0] + 2.5, "nota"), (r1[1] - 3.0, "nota"), (r1[1] - 0.3, None)], PEDAL,
         "una nota grave y seria mientras el gato estira las patas y el cuervo se tapa los ojos", ref_lufs=None),
    Capa(CIERRE, 138.0, qcita["desde"] - 0.2, [(qcita["desde"] - 0.2, None), (qcita["desde"] + 0.6, "nota"), (qcita["hasta"], "nota"), (qcita["hasta"] + 1.6, None)], None,
         "la nota grave de ep1-cierre bajo la cita final, que se apaga en la pausa"),
    Capa(RESPIRO, t_resp, qcita["hasta"] + 0.5, [(qcita["hasta"] + 0.5, None), (qcita["hasta"] + 2.5, "bajo"), (dur, "bajo"), (dur + 0.5, None)], None,
         "en la cola, ep1-respiro muy bajo, que pasa el corte (tapa el hueco del corte s08 → s09)"),
]
PLAN[s][0].ref = "propio"
CONT["s09"] = (RESPIRO, None, t_resp + (dur - (qcita["hasta"] + 0.5)))
MOTIVO[s] = "Casi sin música: los sellos secos son la anempatía de la máquina. Dos notas graves y la entrada del remanso en la cola."
ESTADO[s] = "ausente → nota (respiro del gato) → ausente → nota en la cita → bajo en la cola, que pasa el corte"

# ESC 9 · ep1-respiro presente toda la escena (remanso: la cuenta se entiende mejor sin tensión); termina en su propio final
s = "s09"
pista, stems, t0 = CONT["s09"]
dur = ESC[s].dur
PLAN[s] = [Capa(pista, t0, 0.0, [(-0.4, None), (0.0, None), (0.5, "bajo"), (3.0, "presente"), (dur, "presente"), (dur + 0.5, None)], None,
                "remanso bajo la cuenta; termina el bloque en el corte, donde empalma con ep1-cierre")]
MOTIVO[s] = "Remanso: la cifra la dice la voz; la música no comenta."
ESTADO[s] = "presente"

# ESC 10 · ep1-cierre presente (la chacona cansada); con «Para ese año» se apaga en su último bloque, muy bajo; el negro; el motivo de las
# mascotas (su final en la) con el gato, que se funde en el tema del canal (provisional), protagonista hasta el último cuadro
s = "s10"
anio = F(s, "Para ese año, el Perú ya se había prestado")["desde"]
r2 = R(s, 2)
negro = r2[0] + 2.4
falta = F(s, "Falta saber quién pagó")
prox = F(s, "Próximo episodio")
dur = ESC[s].dur
PLAN[s] = [
    Capa(CIERRE, 0.5, -0.3, [(-0.4, None), (1.5, "presente"), (anio - 1.0, "presente"), (anio + 1.0, None)], None, "la chacona cansada: el sistema sigue"),
    Capa(CIERRE, 148.0 - (negro - (anio - 1.5)), anio - 1.5, [(anio - 1.5, None), (anio + 1.0, "bajo"), (negro - 1.5, "bajo"), (negro, None)], None,
         "con «Para ese año» se apaga y queda su último bloque, muy bajo (la pista termina de sonar con el negro)"),
    Capa(MASCOTAS, 81.0, negro - 0.8, [(negro - 0.8, None), (negro, "protagonista"), (falta["desde"] + 1.5, "presente"), (falta["desde"] + 3.0, None)], None,
         "el gato cruza en negro: el final del motivo de las mascotas (la grave), que se funde con la entrada del tema"),
    Capa(TEMA_P, 0.0, falta["desde"] - 0.3, [(falta["desde"] - 0.3, None), (falta["desde"] + 1.2, "presente"), (prox["hasta"], "presente"),
                                            (prox["hasta"] + 1.2, "protagonista"), (dur - 0.2, "protagonista"), (dur, None)], None,
         "el tema del canal (provisional) entra con el gato y la última pregunta; protagonista en la tarjeta final hasta el último cuadro"),
]
MOTIVO[s] = "El tema llega como respuesta, anclado por texto a «Falta saber…» y «Próximo episodio», y cubre la tarjeta hasta el final."
ESTADO[s] = "presente → bajo → mascotas protagonista (breve) → tema protagonista hasta el final"


# ───────────────────────── montaje ─────────────────────────
def monta():
    SALIDA.mkdir(parents=True, exist_ok=True)
    for viejo in SALIDA.glob(f"s??-{VERSION}*.mp3"):
        viejo.unlink()
    resumen = {}
    for s, capas in PLAN.items():
        esc = ESC[s]
        mix, t0, inf = MS.render_escena(esc, capas, FU, LIBRES.get(s))
        ps = MS.piezas(esc, mix, t0, f"{s}-{VERSION}")
        for p in ps:
            MS.escribe_mp3(p["audio"], SALIDA / p["archivo"])
        resumen[s] = {"piezas": [{"archivo": p["archivo"], "desde_s": p["desde_s"], "dura_s": round(len(p["audio"]) / MS.SR, 2),
                                  "mb": round((SALIDA / p["archivo"]).stat().st_size / 1e6, 2)} for p in ps],
                      "capas": inf, "motivo": MOTIVO[s], "estado": ESTADO[s], "voz_lufs": round(esc.voz_lufs, 1), "dur": round(esc.dur, 2)}
        print(s, f"{esc.dur:6.1f} s", " · ".join(f"{p['archivo']} desde {p['desde_s']:.2f} ({len(p['audio']) / MS.SR:.1f} s, "
                                                 f"{(SALIDA / p['archivo']).stat().st_size / 1e6:.2f} MB)" for p in ps))
    (AQUI / "musica_v2.json").write_text(json.dumps(resumen, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    actualiza_escenas(resumen)


def audio_de(s, resumen, silencio):
    """El bloque `audio` de una escena (lo usa también animatic_construir.py, para que regenerar escenas.json dé lo mismo)."""
    a = {}
    ps = resumen.get(s, {}).get("piezas", [])
    if ps:
        a["musica"] = [{"archivo": p["archivo"], "nivel": 1.0, "desde_s": p["desde_s"], "mezcla": "pista"} for p in ps]
    if silencio:
        a["silencio"] = {"desde_beat": "sil_desde", "hasta_beat": "sil_hasta"}
    return a


DUCKING_V2 = 'música v2 mezclada en la pista (mezcla «pista», musica_v2_2026-12-03.md): bajo la voz, la música queda de 21 a 23 dB por debajo, como pidió auditoria_sonido_2026-12-03.md §4, para que la voz mande sin que la música bombee; en las pausas no sube más de 5 dB sobre ese nivel salvo en los respiros que el plan da a la música (nota de Gerson del 3 de diciembre)'


def actualiza_escenas(resumen):
    """escenas.json es generado por animatic_construir.py, que lee musica_v2.json; aquí se reescribe solo el audio y el estado de la
    música para que un solo comando deje todo montado sin regenerar el resto (mismo resultado que regenerar)."""
    ruta = AQUI / "escenas.json"
    data = json.loads(ruta.read_text(encoding="utf-8"))
    for e in data["escenas"]:
        amb = (e.get("audio") or {}).get("ambientes")   # los ambientes del sonido v2 (sonido_construir.py) no son de la música: se conservan
        e["audio"] = audio_de(e["id"], resumen, (e.get("audio") or {}).get("silencio"))
        if amb:
            e["audio"]["ambientes"] = amb
        e["estado_musica"] = resumen[e["id"]]["estado"]
    exc = [x for x in data.get("excepciones", []) if x["regla"] not in ("estados-musica", "ducking")]
    # la misma excepción que escribe animatic_construir.py (DUCKING_V2), después de las de paleta y texto, como allá
    k = next((i for i, x in enumerate(exc) if x["regla"] == "camara-con-motivo"), len(exc))
    exc.insert(k, {"regla": "ducking", "motivo": DUCKING_V2})
    data["excepciones"] = exc
    ruta.write_text(json.dumps(data, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")


if __name__ == "__main__":
    monta()
    if "--medir" in sys.argv:
        subprocess.run([sys.executable, str(HIST / "scripts" / "mezcla_audio.py"), VIDEO, "--medir", "--exportar", str(HIST / "out" / "ep1-a7")], check=True)
