"""Ep. 3 · Música v5 (4 de diciembre de 2026): recorta las piezas de ElevenLabs Music v2.5 a cada escena y escribe musica_v5.json.

    python3 historia/videos/003-la-deuda-defraudada/musica_recortar_v5.py

Lee los originales de `public/videos/003-la-deuda-defraudada/musica/suno/` (fuera de git; ver `fuentes_musica_v5.md`) y escribe
`public/videos/003-la-deuda-defraudada/musica/sNN-m5*.mp3` (128 kb/s, ≤ 2 MB). Cada recorte lleva fundido de entrada y de salida
y una ganancia fija por pista (todas las pistas a ≈ −18 LUFS integrados, para que los estados se midan entre sí). El ducking bajo
la voz NO va dentro del archivo: la voz de la v5 no está grabada todavía, así que los `desde_s` son estimados (cambios_guion_v5
§2.1) y las anclas son TEXTO del guion. Cuando exista la voz, `scripts/musica_spotting.py` pone cada recorte en su ancla y aplica
el ducking por frase, como en el Ep. 1.
"""
import json
import subprocess
from pathlib import Path

import librosa
import numpy as np

AQUI = Path(__file__).resolve().parent
HIST = AQUI.parent.parent
PUB = HIST / "public" / "videos" / "003-la-deuda-defraudada" / "musica"
SUNO = PUB / "suno"
OBJETIVO_LUFS = -18.0

# pista → (archivo, job_id de Higgsfield, tempo detectado ya corregido a la mitad si venía doblado)
PISTAS = {
    "tension-a":   ("ep3-tension-a.mp3",   "a6d0176d-8f8b-46ad-b0b5-e65bb61031f1"),
    "respiro-a":   ("ep3-respiro-a.mp3",   "d4efbdee-6661-4a40-94b0-43471dd2252e"),
    "respiro-b":   ("ep3-respiro-b.mp3",   "d48bc747-d303-4455-b74e-63f39074fef0"),
    "recorrido-a": ("ep3-recorrido-a.mp3", "3310d7c4-c5ae-44f3-8921-55b6ab30d92a"),
    "golpe-b":     ("ep3-golpe-b.mp3",     "2cf1db42-ce37-463c-9254-e93600992571"),
    "cierre-a":    ("ep3-cierre-a.mp3",    "d93a5c0a-8df3-4561-9dc2-f392232f0fe8"),
}

# Cada corte: escena, archivo, pista, [desde, hasta] en segundos de la pista, fundidos, estado, dónde entra (texto de la v5,
# segundo estimado de la escena), motivo. `snap`: ajusta los extremos al mínimo de energía más cercano (±0,6 s).
CORTES = [
    dict(esc="s00", arch="s00-m5.mp3", pista="tension-a", extra=3, a=0.3, b=16.2, fin=1.5, fout=1.0, snap=False,
         estado="presente (bajo): el motivo solo, piano y madera",
         entra="Y aquel reclamo no fue un caso suelto.", est=24.8,
         sale="antes del corte: la pista cae en su propio silencio (hueco en 15 s)",
         motivo="La música no llega hasta que el caso y la pregunta se oyeron en seco; entra con la bisagra «no fue un caso suelto» y es el motivo del episodio, "
                "la voz interna que baja sobre un acorde quieto, sin cuerdas todavía."),
    dict(esc="s00", arch="s00-m5-nota.mp3", pista="golpe-b", extra=10, a=9.0, b=14.5, fin=0.02, fout=1.8, snap=False,
         estado="nota",
         entra="De cinco a veinticuatro millones de pesos (la segunda pila se asienta)", est=33.0,
         sale="se apaga sola",
         motivo="Un solo golpe grave (ataque de la pista en 9,07 s) cuando la segunda pila se asienta; marca el peso sin pisar la voz."),
    dict(esc="s01", arch="s01-m5a.mp3", pista="respiro-a", a=6.0, b=24.0, fin=1.5, fout=2.0, snap=True,
         estado="presente (bajo): salón de piano y cello",
         entra="Hasta que llegó el guano.", est=31.0,
         sale="antes de «Sacarlo exige muchos brazos.»",
         motivo="La bonanza suena elegante y sin preguntas, como la casa que cobra; sale antes de que aparezcan los brazos de Chincha, "
                "que van sin música (mar, aves, pala)."),
    dict(esc="s01", arch="s01-m5b.mp3", pista="tension-a", a=24.0, b=84.0, fin=2.0, fout=3.0, snap=True,
         estado="presente (bajo, creciendo)",
         entra="En mil ochocientos cuarenta y nueve, el Perú había acordado reanudar los pagos…", est=72.0,
         sale="durante «Cada reclamo tenía un plazo oficial para aprobarse.»",
         motivo="La causa de la paradoja: el motivo vuelve con cuerdas en pizzicato y madera desde la bisagra del 49 y crece hasta «el guano les puso precio»; "
                "se retira antes del vale y de Midas, que quedan con el papel."),
    dict(esc="s02", arch="s02-m5a.mp3", pista="recorrido-a", a=0.0, b=46.0, fin=1.0, fout=1.5, snap=True,
         estado="presente (bajo, creciendo)",
         entra="Por esos huecos entró el especulador…", est=29.0,
         sale="antes de «Para Quiroz, eso tiene un nombre: corrupción.»",
         motivo="La célula de proceso suma una capa por mano: la pista crece justo cuando el reclamo pasa por las cuatro manos; "
                "sale para que la definición se lea sola, con el último papel quieto."),
    dict(esc="s02", arch="s02-m5-nota.mp3", pista="golpe-b", extra=10, a=9.0, b=17.0, fin=0.02, fout=2.0, snap=False,
         estado="nota",
         entra="Entonces, el guano les puso precio a los reclamos viejos…", est=86.0,
         sale="se apaga sola",
         motivo="El valle se cierra en 3 (auditoría de dirección H5): una nota grave tensa de nuevo la escena y avisa que el caso del comienzo está cerca."),
    dict(esc="s03", arch="s03-m5a.mp3", pista="golpe-b", a=70.0, b=106.0, fin=2.5, fout=0.03, snap=False,
         estado="presente → corte en seco (prepara el silencio)",
         entra="El intermediario era Domingo Elías…", est=36.0,
         sale="corta en seco en «…en vales.» (silencio de 2 s)",
         motivo="Mu5: la música tiene que estar presente justo antes del silencio para que el silencio se sienta. Cello grave y tambor de marco suben de "
                "−19 a −14 dB de nivel propio; se corta en la palabra «vales» y nada entra durante los 2 s."),
    dict(esc="s03", arch="s03-m5b.mp3", pista="tension-a", a=132.0, b=145.5, fin=1.0, fout=2.0, snap=False,
         estado="presente (bajo): piano y madera, sin resolver",
         entra="El libro no dice adónde fue cada peso de la diferencia.", est=120.0,
         sale="antes del corte, con el final sin resolver de la pista",
         motivo="La música no vuelve con la carta ni con «menos de uno»: vuelve solo aquí, con lo que el libro no sabe; el motivo, vacío y sin cierre."),
    dict(esc="s04", arch="s04-m5.mp3", pista="respiro-b", a=60.0, b=139.0, fin=2.0, fout=3.0, snap=True,
         estado="presente (bajo) → presente",
         entra="Años después, La Fuente volvió al gobierno.", est=30.0,
         sale="antes de «Entonces, el caso de Novoa no era una excepción»",
         motivo="Desfachatez: el salón vuelve, pulido, sobre las cartas de «me los firmara de preferencia»; la elegancia es la ironía, y el desahogo de la pista "
                "da el asombro local del grabado de los gallinazos. Sale para que la frase de cierre vaya con la voz sola."),
    dict(esc="s05", arch="s05-m5a.mp3", pista="recorrido-a", a=44.0, b=104.0, fin=1.5, fout=2.0, snap=True,
         estado="presente → protagonista (en «Les decían los consolidados.»)",
         entra="En mil ochocientos cincuenta y dos hubo dos fechas límite…", est=8.0,
         sale="después de «Les decían los consolidados.» y su respiro",
         motivo="El reloj: la célula se acelera hacia cada fecha límite y es protagonista cuando la voz calla en la palabra del episodio."),
    dict(esc="s05", arch="s05-m5b.mp3", pista="golpe-b", a=104.0, b=126.5, fin=0.4, fout=4.0, snap=False,
         estado="pico (el golpe de la respuesta) → se apaga",
         entra="La cuenta creció casi cinco veces, y parte de esos vales acabó en manos de los consolidados.", est=80.0,
         sale="se apaga con la última hoja",
         motivo="Pico explicativo, no el emocional: el peso de la pista cae en el respiro de «cinco veces» y decae hasta la hoja de papel que cierra la escena."),
    dict(esc="s06", arch="s06-m5.mp3", pista="tension-a", a=88.0, b=110.0, fin=2.0, fout=3.0, snap=True,
         estado="bajo → presente (4 local en «sesenta y cinco de cada cien»)",
         entra="La cuenta abarca todo el gobierno de Echenique, no solo la consolidación.", est=63.0,
         sale="antes de «Entonces, la consolidación no repartió…»",
         motivo="Desprecio contenido: casi toda la escena sin música (la defensa y la cínica pretensión se oyen secas); el motivo vuelve en su tramo más tenso "
                "solo para la cifra y sale antes de la conclusión."),
    dict(esc="s07", arch="s07-m5.mp3", pista="cierre-a", a=88.5, b=137.5, fin=3.0, fout=0.3, snap=False,
         estado="presente → bajo (elegía que se adelgaza hasta piano y cello)",
         entra="Pero estos vales no se quedaron en Lima.", est=40.0,
         sale="termina con su propia cola (último sonido 137,5 s); luego 1,5 s de negro y el tema del canal",
         motivo="El viaje a Londres: la elegía sube con el cruce del mar y se adelgaza para la pregunta; Mu4: ningún acorde fuerte sobre la pregunta, "
                "queda piano y cello. El final suspendido entrega al tema del canal en re menor."),
]


def snap_a_minimo(y, sr, t, ancho=0.6):
    """Mínimo de energía (ventanas de 25 ms) a ±ancho s de t."""
    w = int(0.025 * sr)
    i0, i1 = max(0, int((t - ancho) * sr)), min(len(y) - w, int((t + ancho) * sr))
    mejor, mt = 1e9, t
    for i in range(i0, i1, w // 2):
        e = float(np.sqrt(np.mean(y[i:i + w] ** 2)))
        if e < mejor:
            mejor, mt = e, i / sr
    return round(mt, 3)


def lufs_pico(ruta):
    r = subprocess.run(["ffmpeg", "-nostats", "-i", str(ruta), "-af", "ebur128=peak=true", "-f", "null", "-"],
                       capture_output=True, text=True).stderr
    li = [l for l in r.splitlines() if l.strip().startswith(("I:", "Peak:"))]
    I = float(li[-2].split()[1]) if len(li) >= 2 else None
    P = float(li[-1].split()[1]) if li else None
    return I, P


def main():
    # ganancia fija por pista: la que lleva sus LUFS integrados a OBJETIVO_LUFS
    ganancia = {}
    for k, (arch, _) in PISTAS.items():
        I, _p = lufs_pico(SUNO / arch)
        ganancia[k] = round(OBJETIVO_LUFS - I, 2)
    cache = {}
    salida = {}
    for c in CORTES:
        arch = PISTAS[c["pista"]][0]
        if arch not in cache:
            cache[arch], _ = librosa.load(SUNO / arch, sr=22050, mono=True)
        y = cache[arch]
        a, b = c["a"], c["b"]
        if c["snap"]:
            a, b = snap_a_minimo(y, 22050, a), snap_a_minimo(y, 22050, b)
        dur = round(b - a, 3)
        fo = min(c["fout"], dur / 2)
        fi = min(c["fin"], dur / 2)
        af = (f"volume={ganancia[c['pista']] + c.get('extra', 0)}dB,afade=t=in:st=0:d={fi},afade=t=out:st={dur - fo:.3f}:d={fo},"
              f"alimiter=limit=0.89:level=disabled")
        dest = PUB / c["arch"]
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-ss", f"{a}", "-t", f"{dur}", "-i", str(SUNO / arch),
                        "-af", af, "-ar", "44100", "-ac", "2", "-b:a", "128k", str(dest)], check=True)
        I, P = lufs_pico(dest)
        mb = round(dest.stat().st_size / 1e6, 2)
        assert mb <= 2.0, (c["arch"], mb)
        esc = salida.setdefault(c["esc"], {"piezas": [], "capas": []})
        esc["piezas"].append({"archivo": c["arch"], "desde_s": c["est"], "desde_estimado": True, "dura_s": dur, "mb": mb})
        esc["capas"].append({
            "pista": f"ep3-{c['pista']}", "job_id": PISTAS[c["pista"]][1],
            "pista_desde": a, "pista_hasta": b, "ganancia_db": round(ganancia[c["pista"]] + c.get("extra", 0), 2),
            "estados": [c["estado"]], "ancla_entra": c["entra"], "desde_s_estimado": c["est"], "sale": c["sale"],
            "motivo": c["motivo"], "lufs_fragmento": I, "pico_dbfs": P})
        print(f"{c['arch']:18s} {dur:6.1f}s  {mb:4.2f} MB  {I} LUFS  pico {P}")
    return salida, ganancia


if __name__ == "__main__":
    salida, ganancia = main()
    print("listo: los recortes están en public/videos/003-la-deuda-defraudada/musica/; musica_v5.json se escribió a mano con estas medidas")
