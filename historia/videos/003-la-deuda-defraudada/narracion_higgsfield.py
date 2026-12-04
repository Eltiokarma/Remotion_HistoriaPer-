"""Voz del Ep. 3 con ElevenLabs v4 en Higgsfield (guion v6, toma B: calmado y lento; 4 de diciembre de 2026).

    python3 historia/videos/003-la-deuda-defraudada/narracion_higgsfield.py --tramos           → lista de tramos a generar
    python3 historia/videos/003-la-deuda-defraudada/narracion_higgsfield.py --tramos-json      → la misma lista en JSON
    python3 historia/videos/003-la-deuda-defraudada/narracion_higgsfield.py [s00 s01 …]        → arma las escenas

Copia del envoltorio del Ep. 2 (`002-saqueo-patriota/narracion_higgsfield.py`). Usa `scripts/narracion.py` sin
modificarlo, con cuatro cambios hechos aquí:

1. `toma()`: copia el MP3 ya bajado de Higgsfield (`elevenlabs_v4`, voz «Joder Jolines») desde
   public/videos/003-la-deuda-defraudada/voz-pruebas/eleven-v4-v6/tomas/{s}-toma{n}.mp3 (si falta, se detiene).
2. `palabras()`: faster-whisper local (`small`) en lugar de Scribe.
3. La voz provisional: la v6 no tiene una. Se arma aquí desde las pausas de `narracion.json` (lo único que
   `narracion.escena()` usa de ella son los huecos entre frases y la entrada de 0,3 s): así los respiros de 1 s o
   más del guion quedan garantizados con el aire de la toma.
4. Rutas: el MP3 de cada escena sale en voz-pruebas/eleven-v4-v6/sNN.mp3 y los tiempos en
   `narracion_tiempos_v6.json`. Cuando la voz se apruebe, se copian a voz/ y a narracion_tiempos.json.
"""
import json, re, shutil, sys, tempfile
from pathlib import Path

AQUI = Path(__file__).resolve().parent
RAIZ = AQUI.parent.parent
VIDEO = AQUI.name
sys.path.insert(0, str(RAIZ / "scripts"))
import narracion as nar  # noqa: E402

PUB = RAIZ / "public" / "videos" / VIDEO
HF = PUB / "voz-pruebas" / "eleven-v4-v6"
HF_TOMAS = HF / "tomas"
SALIDA = AQUI / "narracion_tiempos_v6.json"


def tramos(cfg):
    """(escena, n.º de toma, texto exacto): el mismo corte y el mismo texto que pediría narracion.escena()."""
    out = []
    for s, fr in cfg["frases"].items():
        textos = [x if isinstance(x, str) else x[0] for x in fr]
        cortes = sorted(cfg.get("cortes", {}).get(s, {}).items(), key=lambda kv: int(kv[0]))
        ini = 0
        for n, fin in enumerate([int(k) for k, _ in cortes] + [len(textos) - 1]):
            out.append((s, n, " ".join(textos[ini:fin + 1])))
            ini = fin + 1
    return out


def toma_higgsfield(cfg, texto, destino):
    origen = HF_TOMAS / destino.name
    if not origen.exists() or origen.stat().st_size < 3000:
        raise SystemExit(f"falta la toma de Higgsfield {origen}")
    shutil.copyfile(origen, destino)


_MODELO = []


def palabras_whisper(f):
    from faster_whisper import WhisperModel
    import numpy as np, subprocess
    if not _MODELO:
        _MODELO.append(WhisperModel("small", device="cpu", compute_type="int8"))
    pcm = subprocess.run(["ffmpeg", "-v", "error", "-i", str(f), "-ac", "1", "-ar", "16000", "-f", "f32le", "-"],
                         capture_output=True, check=True).stdout
    segs, _ = _MODELO[0].transcribe(np.frombuffer(pcm, np.float32), language="es", word_timestamps=True,
                                    condition_on_previous_text=False)
    ws = [w for sg in segs for w in (sg.words or [])]
    nar.EVENTOS.clear()
    nar.PALABRAS[:] = [(w.start, w.end) for w in ws]
    # whisper escribe «1,200,000» con comas de miles; tokens() espera puntos («1.200.000»)
    return [(tk, w.start, w.end) for w in ws for tk in nar.tokens(re.sub(r"(?<=\d),(?=\d{3}(?!\d))", ".", w.word))]


def provisional(cfg):
    """Una voz provisional de mentira: cada frase dura 1 s y la separa de la siguiente su pausa del guion."""
    prov = {}
    for s, fr in cfg["frases"].items():
        t, out = 0.3, []
        for x in fr:
            pausa = x[1] if not isinstance(x, str) else 0.35
            out.append({"desde": round(t, 3), "hasta": round(t + 1, 3)})
            t += 1 + pausa
        prov[s] = {"frases": out, "duracion": round(t, 3)}
    return prov


def main(escenas):
    cfg = json.loads((AQUI / "narracion.json").read_text(encoding="utf-8"))
    prov = provisional(cfg)
    HF.mkdir(parents=True, exist_ok=True)
    raiz = Path(tempfile.mkdtemp(prefix="narracion-hf-"))
    h = raiz / "public" / "videos" / VIDEO
    (h / "voz-pruebas" / "tomas").mkdir(parents=True)
    (h / "voz").symlink_to(HF, target_is_directory=True)
    nar.RAIZ = raiz
    nar.toma = toma_higgsfield
    nar.palabras = palabras_whisper
    tiempos = json.loads(SALIDA.read_text(encoding="utf-8")) if SALIDA.exists() else {}
    try:
        for s in escenas or list(cfg["frases"]):
            tiempos[s] = nar.escena(VIDEO, s, cfg, prov)
            SALIDA.write_text(json.dumps(tiempos, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    finally:
        shutil.rmtree(raiz)


if __name__ == "__main__":
    args = sys.argv[1:]
    if args[:1] in (["--tramos"], ["--tramos-json"]):
        cfg = json.loads((AQUI / "narracion.json").read_text(encoding="utf-8"))
        t = tramos(cfg)
        if args[0] == "--tramos-json":
            print(json.dumps([{"escena": s, "toma": n, "archivo": f"{s}-toma{n}.mp3", "texto": x} for s, n, x in t],
                             ensure_ascii=False, indent=1))
        else:
            for s, n, x in t:
                print(f"{s} toma{n} ({len(x)} car.): {x}\n")
    else:
        main(args)
