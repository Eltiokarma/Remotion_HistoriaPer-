"""Voz de ElevenLabs con scripts/narracion.py, cotejada con faster-whisper local (11 de diciembre de 2026).

    python3 historia/scripts/narracion_eleven.py 004-el-lavado            → todas las escenas
    python3 historia/scripts/narracion_eleven.py 004-el-lavado s02 s05    → solo esas
    python3 historia/scripts/narracion_eleven.py 004-el-lavado --completo → une las escenas en un solo MP3 para oír

Usa `narracion.py` sin modificarlo; cambia dos cosas, como los envoltorios de Higgsfield del Ep. 2 y del Ep. 3:

1. `palabras()`: faster-whisper `small` local en lugar de Scribe, para no gastar créditos en el cotejo.
2. La voz provisional: estos guiones no la tienen. Se arma desde las pausas de `narracion.json` (de ella `narracion.escena()`
   solo usa los huecos entre frases y la entrada de 0,3 s): las pausas de 1 s o más quedan garantizadas con el aire de la toma.

La toma (`narracion.toma()`) es la de siempre: ElevenLabs por la API, con la clave que pone el proxy. Las tomas brutas quedan en
public/videos/<video>/voz-pruebas/tomas/ y no se regeneran si existen (borrar una es pedir otra, y gasta créditos).
Salidas: public/videos/<video>/voz/sNN.mp3 y videos/<video>/narracion_tiempos.json.
`--completo` escribe public/videos/<video>/voz-pruebas/<video>_voz_completa.mp3: las escenas en orden, cada una seguida de su
cola del guion (`colas` en narracion.json), solo para escuchar.
"""
import json, re, subprocess, sys
from pathlib import Path
import numpy as np

AQUI = Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI))
import narracion as nar  # noqa: E402

_MODELO = []


def palabras_whisper(f):
    from faster_whisper import WhisperModel
    if not _MODELO:
        _MODELO.append(WhisperModel("small", device="cpu", compute_type="int8"))
    pcm = subprocess.run(["ffmpeg", "-v", "error", "-i", str(f), "-ac", "1", "-ar", "16000", "-f", "f32le", "-"],
                         capture_output=True, check=True).stdout
    segs, _ = _MODELO[0].transcribe(np.frombuffer(pcm, np.float32), language="es", word_timestamps=True,
                                    condition_on_previous_text=False)
    ws = [w for sg in segs for w in (sg.words or [])]
    nar.EVENTOS.clear()
    nar.PALABRAS[:] = [(w.start, w.end) for w in ws]
    return [(tk, w.start, w.end) for w in ws for tk in nar.tokens(re.sub(r"(?<=\d),(?=\d{3}(?!\d))", ".", w.word))]


def provisional(cfg):
    prov = {}
    for s, fr in cfg["frases"].items():
        t, out = 0.3, []
        for x in fr:
            out.append({"desde": round(t, 3), "hasta": round(t + 1, 3)})
            t += 1 + x[1]
        prov[s] = {"frases": out, "duracion": round(t, 3)}
    return prov


def completo(video, cfg):
    voz = nar.RAIZ / "public" / "videos" / video / "voz"
    partes = []
    for s in cfg["frases"]:
        partes += [nar.leer(voz / f"{s}.mp3"), np.zeros(int(cfg.get("colas", {}).get(s, 1.0) * nar.SR), np.float32)]
    dst = nar.RAIZ / "public" / "videos" / video / "voz-pruebas" / f"{video}_voz_completa.mp3"
    dst.parent.mkdir(parents=True, exist_ok=True)
    nar.escribir(np.concatenate(partes), dst, kbps=128)
    print(dst, f"{sum(len(p) for p in partes) / nar.SR:.1f} s")


def main(video, escenas):
    V = nar.RAIZ / "videos" / video
    cfg = json.loads((V / "narracion.json").read_text(encoding="utf-8"))
    if escenas == ["--completo"]:
        return completo(video, cfg)
    nar.palabras = palabras_whisper
    prov = provisional(cfg)
    salida = V / "narracion_tiempos.json"
    tiempos = json.loads(salida.read_text(encoding="utf-8")) if salida.exists() else {}
    for s in escenas or list(cfg["frases"]):
        tiempos[s] = nar.escena(video, s, cfg, prov)
        salida.write_text(json.dumps(tiempos, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2:])
