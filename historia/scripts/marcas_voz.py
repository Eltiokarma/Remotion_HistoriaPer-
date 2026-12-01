"""Marcas por palabra de la narración (para las anclas de voz, DIRECCION_EXPEDIENTE §17.3).

    python3 scripts/marcas_voz.py 005-la-plata-y-el-mercurio            → todas las escenas con voz
    python3 scripts/marcas_voz.py 005-la-plata-y-el-mercurio s04 s06    → solo esas
    python3 scripts/marcas_voz.py 005-la-plata-y-el-mercurio s04 --salida laboratorio/muestras/20-linea-de-tiempo/voz_palabras.json

Escribe `videos/<id>/voz_palabras.json` (o `--salida`): {escena: [{p: palabra, d: desde, h: hasta}]}, en segundos de la toma.
Lo lee `expediente_lib.tiempo_de_ancla()`, que busca la primera palabra de cada `ancla_voz` cerca de donde cae su frase.

Usa faster-whisper (modelo `small`, CPU, `word_timestamps`). No va en `requirements`: `pip install faster-whisper`.
El audio se decodifica con ffmpeg a 16 kHz mono y se pasa como arreglo (el lector de audio de faster-whisper 1.2 falla con
versiones nuevas de PyAV: `open() got an unexpected keyword argument 'metadata_errors'`).

Límites, medidos en la muestra 20: whisper escribe las cifras con números («diez mil» → «10 000») y los nombres como los
oye («Ulloa» → «Uyoa»); un ancla que empieza por una de esas palabras no se encuentra y `tiempo_de_ancla()` reparte la
frase por letras (error de ~0,2 s). La primera palabra de una toma suele salir en 0,0 s aunque empiece 0,3 s después.
Si ya existe el archivo de salida, las escenas que no se pidan se conservan.
"""
import argparse
import json
import subprocess
import sys
from pathlib import Path

HISTORIA = Path(__file__).resolve().parents[1]


def audio(ruta):
    import numpy as np
    crudo = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(ruta), '-f', 's16le', '-ac', '1', '-ar', '16000', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(crudo, np.int16).astype(np.float32) / 32768


def main():
    ap = argparse.ArgumentParser(description='Marcas por palabra de la voz de un video (faster-whisper).')
    ap.add_argument('video')
    ap.add_argument('escenas', nargs='*')
    ap.add_argument('--modelo', default='small')
    ap.add_argument('--idioma', default='es')
    ap.add_argument('--salida')
    a = ap.parse_args()
    voz = HISTORIA / 'public' / 'videos' / a.video / 'voz'
    escenas = a.escenas or sorted(p.stem for p in voz.glob('s[0-9][0-9].mp3'))
    if not escenas:
        sys.exit(f'No hay voz en {voz}')
    try:
        from faster_whisper import WhisperModel
    except ImportError:
        sys.exit('Falta faster-whisper: pip install faster-whisper')
    salida = Path(a.salida) if a.salida else HISTORIA / 'videos' / a.video / 'voz_palabras.json'
    datos = json.loads(salida.read_text(encoding='utf-8')) if salida.exists() else {}
    modelo = WhisperModel(a.modelo, device='cpu', compute_type='int8')
    glosario = HISTORIA / 'videos' / a.video / 'glosario.txt'
    pista = ' '.join(glosario.read_text(encoding='utf-8').split())[:800] if glosario.exists() else None
    for s in escenas:
        mp3 = voz / f'{s}.mp3'
        if not mp3.exists():
            print(f'{s}: no hay {mp3.name}; se salta')
            continue
        segs, _ = modelo.transcribe(audio(mp3), language=a.idioma, word_timestamps=True, vad_filter=False, initial_prompt=pista)
        datos[s] = [{'p': w.word.strip(), 'd': round(float(w.start), 2), 'h': round(float(w.end), 2)} for sg in segs for w in sg.words]
        print(f'{s}: {len(datos[s])} palabras')
    salida.write_text(json.dumps(datos, ensure_ascii=False) + '\n', encoding='utf-8')
    print(f'→ {salida}')


if __name__ == '__main__':
    main()
