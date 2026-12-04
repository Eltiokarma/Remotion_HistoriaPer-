"""Arma narracion.json desde la voz de guion-v6.md para el episodio 3 (ElevenLabs v4 en Higgsfield, toma B).

Cada escena corresponde a una toma continua de Higgsfield. El silencio del expediente
de Novoa se conserva como una pausa dentro de la toma. Las marcas de dirección se
guardan en segundos y se envía al generador únicamente el texto de la voz.

v6 (4 de diciembre de 2026): cada párrafo lleva delante sus etiquetas de ElevenLabs v4 (las del comentario
`<!-- {tono: … | etiquetas: [calm] …} -->` que abre el párrafo) y una `[PAUSA]` de 1 s o más se dice `[pause]`
(guion-v6, «Formato para los scripts y para la voz»). narracion.py quita todo lo que va entre corchetes antes
de cotejar la toma con el guion.
"""
import json
import re
from pathlib import Path

AQUI = Path(__file__).resolve().parent


def frases_del_guion():
    t = (AQUI / "guion-v6.md").read_text(encoding="utf-8")
    b = re.split(r"^## ESC (\d+) — (.+)$", t, flags=re.M)
    out = {}
    for i in range(1, len(b), 3):
        v = re.search(r"\*\*VO:\*\*\n(.*?)(?:\n\n\*\*|\n---|\Z)", b[i + 2], re.S)
        fr = []
        for p in [p.strip() for p in v.group(1).split("\n\n") if p.strip()]:
            et = re.search(r"etiquetas:\s*((?:\[[a-z ]+\]\s*)+)", p)
            et = " ".join(re.findall(r"\[[a-z ]+\]", et.group(1))) + " " if et else ""
            p = re.sub(r"<!--.*?-->", "", p, flags=re.S).strip()
            if not p:
                continue
            inicio = len(fr)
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
                    pa = (pausa if pausa is not None else 0.8) if ultima else 0.35
                    fr.append([s.replace("*", "") + (" [pause]" if pa >= 1 else ""), pa])
            if et and len(fr) > inicio:
                fr[inicio][0] = et + fr[inicio][0]
        if fr and not fr[0][0].startswith("Sin voz"):
            out[f"s{int(b[i]):02d}"] = fr
    return out


def main():
    cfg = {
        "voz": "c46b4749-6c40-4424-9fd2-ce02afcbb0aa",
        "nombre": "Joder Jolines",
        "tipo": "element",
        "nombre_en_higgsfield": "Gerson prueba (de la toma s02 del Ep. 2)",
        "plataforma": "Higgsfield",
        "modelo": "elevenlabs_v4",
        "variante": "toma B (calmado y lento), voz_eleven_v4_prueba_2026-12-04.md",
        "voice_settings": {},
        "nota": "Guion v6. Leer todas las frases de cada escena en una sola toma, en su orden. "
                "Las duraciones efectivas se consultan en narracion_tiempos.json.",
        "respiro_minimo": 1.0,
        "nota_respiro": "Las marcas de pausa del guion van en segundos. Las pausas sin marca "
                        "conservan los valores de referencia del formato de narración del canal.",
        "cortes": {},
        "frases": frases_del_guion(),
    }
    (AQUI / "narracion.json").write_text(json.dumps(cfg, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print("narracion.json:", {s: len(f) for s, f in cfg["frases"].items()})


if __name__ == "__main__":
    main()
