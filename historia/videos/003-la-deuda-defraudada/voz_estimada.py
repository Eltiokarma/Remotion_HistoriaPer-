"""Tiempos de voz ESTIMADOS para el Ep. 3 mientras no exista la voz nueva (4 de diciembre de 2026).

    python3 historia/videos/003-la-deuda-defraudada/voz_estimada.py [guion-v5.md | guion-v6.md]

Lee el `**VO:**` de cada escena del guion (con sus `[PAUSA n s]` y `[SILENCIO n s]`) y escribe `narracion_tiempos.json` (frases con
`desde`/`hasta`) y `voz_palabras.json` (una marca por palabra) con el mismo formato que los reales, así `animatic_construir.py` puede
armar las anclas **a frases** ya, y cuando llegue la voz solo hay que regenerar los dos archivos con ella (`narracion.py` y
`tiempos_desde_narracion.py`; las marcas por palabra, con whisper) y volver a correr el constructor: las anclas no cambian.

El método es un reloj de pulsera, no una medida: ≈ 12,5 caracteres por segundo hablando (la voz nueva es «más calmada y lenta»: la v5
cuenta 138 palabras por minuto con pausas) y las pausas del guion tal cual; una oración que termina sin marca lleva 0,8 s y la que no
cierra el párrafo, 0,35 s (los valores de `narracion_construir.py`). Marca `"_estimado": true` en el JSON: este script se niega a pisar
un archivo que no la lleve (la voz real) salvo con `--fuerza`, y guarda aparte el de la voz v4 en `narracion_tiempos_v4.json`.
"""
import json
import re
import sys
from pathlib import Path

AQUI = Path(__file__).resolve().parent
CPS = 12.5


def frases_del_guion(archivo):
    t = (AQUI / archivo).read_text(encoding="utf-8")
    b = re.split(r"^## ESC (\d+) — (.+)$", t, flags=re.M)
    out = {}
    for i in range(1, len(b), 3):
        v = re.search(r"\*\*VO:\*\*\n(.*?)(?:\n\n\*\*|\n---|\Z)", re.sub(r"<!--.*?-->", "", b[i + 2], flags=re.S), re.S)
        if not v:
            continue
        fr = []
        for p in [p.strip() for p in v.group(1).split("\n\n") if p.strip()]:
            trozos = re.split(r"\[(?:PAUSA|SILENCIO) ([\d,]+)s[^\]]*\]", p)
            for k in range(0, len(trozos), 2):
                txt = trozos[k].strip()
                pausa = float(trozos[k + 1].replace(",", ".")) if k + 1 < len(trozos) else None
                if not txt:
                    if fr and pausa:
                        fr[-1][1] = pausa
                    continue
                sents = [s for s in re.split(r"(?<=[.?!])\s+", txt) if s]
                for n, s in enumerate(sents):
                    ultima = n == len(sents) - 1
                    fr.append([s.replace("*", ""), (pausa if pausa is not None else 0.8) if ultima else 0.35])
        if fr:
            out[f"s{int(b[i]):02d}"] = fr
    return out


def main():
    archivo = next((a for a in sys.argv[1:] if a.endswith(".md")), "guion-v5.md")
    destino = AQUI / "narracion_tiempos.json"
    if destino.exists() and "--fuerza" not in sys.argv and not json.loads(destino.read_text(encoding="utf-8")).get("_estimado"):
        sys.exit("narracion_tiempos.json no es estimado (¿ya llegó la voz?): no lo piso. Con --fuerza sí (después de guardar el de la voz).")
    T, PAL = {}, {}
    for s, frases in frases_del_guion(archivo).items():
        t, fr, pal = 0.0, [], []
        for txt, pausa in frases:
            palabras = txt.split()
            dur = len(txt) / CPS
            pesos = [len(w) + 1 for w in palabras]
            a = t
            for w, pw in zip(palabras, pesos):
                d = dur * pw / sum(pesos)
                pal.append({"p": w, "d": round(a, 3), "h": round(a + d, 3)})
                a += d
            fr.append({"texto": txt, "desde": round(t, 3), "hasta": round(t + dur, 3), "cubre": 1.0})
            t += dur + pausa
        T[s] = {"duracion": round(t, 3), "frases": fr}
        PAL[s] = pal
    T["_estimado"] = True
    T["_guion"] = archivo
    destino.write_text(json.dumps(T, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    (AQUI / "voz_palabras.json").write_text(json.dumps(PAL, ensure_ascii=False) + "\n", encoding="utf-8")
    for s in sorted(k for k in T if k.startswith("s")):
        print(s, f"{T[s]['duracion']:.1f} s", len(T[s]["frases"]), "frases")


main()
