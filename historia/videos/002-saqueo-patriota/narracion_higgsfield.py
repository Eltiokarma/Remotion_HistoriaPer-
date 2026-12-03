"""Voz provisional del Ep. 2 con Higgsfield (guion v6, 3 de diciembre de 2026). Prueba, no la narración final.

    python3 historia/videos/002-saqueo-patriota/narracion_higgsfield.py --tramos           → lista de tramos a generar
    python3 historia/videos/002-saqueo-patriota/narracion_higgsfield.py --tramos-json      → la misma lista en JSON
    python3 historia/videos/002-saqueo-patriota/narracion_higgsfield.py [s00 s01 …]        → arma las escenas

Usa `scripts/narracion.py` tal cual (una toma por escena, cortes, aire de la toma, nivelado, respiros, entrada),
sin modificarlo, con tres cambios hechos aquí:

1. `toma()`: no llama a ElevenLabs; copia el MP3 ya bajado de Higgsfield desde
   public/videos/002-saqueo-patriota/voz-pruebas/higgsfield-v6/tomas/{s}-toma{n}.mp3 (si falta, se detiene).
2. `palabras()`: la transcripción por palabra la hace faster-whisper local (modelo `small`, como
   `scripts/marcas_voz.py`) en lugar de Scribe de ElevenLabs, para no gastar créditos de ElevenLabs. Whisper no marca
   carraspeos: `limpiar_eventos` no tiene nada que limpiar.
3. Rutas: `narracion.RAIZ` apunta a una raíz temporal donde `voz-pruebas/tomas` es una carpeta de trabajo y `voz/` es
   un enlace a `voz-pruebas/higgsfield-v6/`. Así el MP3 de cada escena sale en higgsfield-v6/sNN.mp3 y nunca se toca
   `voz/` ni la caché de tomas de ElevenLabs (`voz-pruebas/tomas/`). Los tiempos van a
   `narracion_tiempos_higgsfield_v6.json`, no a `narracion_tiempos.json`.
"""
import json, re, shutil, sys, tempfile
from pathlib import Path

AQUI = Path(__file__).resolve().parent
RAIZ = AQUI.parent.parent
VIDEO = AQUI.name
sys.path.insert(0, str(RAIZ / "scripts"))
import narracion as nar  # noqa: E402

PUB = RAIZ / "public" / "videos" / VIDEO
HF = PUB / "voz-pruebas" / "higgsfield-v6"
HF_TOMAS = HF / "tomas"
SALIDA = AQUI / "narracion_tiempos_higgsfield_v6.json"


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


def main(escenas):
    cfg = json.loads((AQUI / "narracion.json").read_text(encoding="utf-8"))
    prov = json.loads((PUB / "voz-provisional" / "tiempos.json").read_text(encoding="utf-8"))
    for s, fr in cfg["frases"].items():
        if len(prov[s]["frases"]) != len(fr):
            raise SystemExit(f"{s}: la provisional tiene {len(prov[s]['frases'])} frases y narracion.json {len(fr)}")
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
