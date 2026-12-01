"""Arma narracion.json desde guion-v3.md (Ep. 2, 1 de diciembre de 2026): frases, pausas y etiquetas de emoción.

    python3 historia/videos/002-saqueo-patriota/narracion_construir.py

La voz y las pausas salen del guion (ESC n → sNN; una frase por oración o por marca de pausa). La
emoción de cada frase está aquí, en EMOCION, porque es dirección de locución y no texto del guion.
Si el guion cambia y una frase ya no coincide, el script avisa en vez de etiquetar a ciegas.
"""
import json
import re
from pathlib import Path

AQUI = Path(__file__).resolve().parent

# Etiquetas de audio de ElevenLabs (v3/v4), por escena y frase. Regla del canal: calma, no drama;
# lo fuerte se dice más bajo, no más alto (direccion-historia §3). Como el Ep. 1 (29 nov. 2026): un tono base por
# escena, sin picos (LECCIONES n.º 2); solo tres familias: cálido, serio y bajo.
B, S, Q = "[calm] [warm]", "[calm] [serious]", "[serious] [softly]"


def _escena(n, base, cambios=None):
    """n frases con el tono base de la escena; `cambios` = {índice: etiqueta} para las pocas que bajan."""
    out = [base] * n
    for i, tag in (cambios or {}).items():
        out[i] = tag
    return out


# Guion v3 con las decisiones de Gerson del 1 de diciembre de 2026 (la cuenta antes del balance en la ESC 9).
# Solo bajan la frase de la gente común que paga más caro (s03, antes del silencio) y la deuda de adentro que
# también se pagará con el guano (s09, el cierre). «Próximo episodio» va cálido y en toma aparte.
EMOCION = {
    "s00": _escena(6, S),
    "s01": _escena(7, B),
    "s02": _escena(14, S),
    "s03": _escena(10, S, {8: Q}),
    "s04": _escena(11, S),
    "s05": _escena(12, S),
    "s06": _escena(13, S),
    "s07": _escena(13, S),
    "s08": _escena(13, S),
    "s09": _escena(23, S, {21: Q, 22: B}),
}

# El único silencio del episodio (después de «y más cara», s03) y «Próximo episodio» sola (s09), en tomas aparte.
CORTES = {"s03": {"8": 2.0}, "s09": {"21": 1.5}}   # s09: 1,5 s y no 2,5 (LECCIONES n.º 3)


def frases_del_guion():
    t = (AQUI / "guion-v3.md").read_text(encoding="utf-8")
    b = re.split(r"^## ESC (\d+) — (.+)$", t, flags=re.M)
    out = {}
    for i in range(1, len(b), 3):
        v = re.search(r"\*\*VO:\*\*\n(.*?)(?:\n\n\*\*|\n---|\Z)", re.sub(r"<!--.*?-->", "", b[i + 2], flags=re.S), re.S)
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
        if fr and not fr[0][0].startswith("Sin voz"):
            out[f"s{int(b[i]):02d}"] = fr
    return out


def main():
    frases = frases_del_guion()
    for s, fr in frases.items():
        if len(EMOCION[s]) != len(fr):
            raise SystemExit(f"{s}: el guion tiene {len(fr)} frases y EMOCION {len(EMOCION[s])}: revisar las etiquetas")
        for f, tag in zip(fr, EMOCION[s]):
            f[0] = f"{tag} {f[0]}"
    cfg = {
        "voz": "sku3dGbfu1taqEDqvHsQ",
        "nombre": "Joder Jolines",
        "tipo": "clon de la voz de Gerson",
        "modelo": "eleven_v4",
        "voice_settings": {"stability": 0.65, "similarity_boost": 0.8},
        "nota": "Generado por narracion_construir.py desde guion-v3.md; no se edita a mano. Una toma por escena "
                "(scripts/narracion.py); cada frase es [texto con etiquetas de emoción, pausa después en segundos]. "
                "Ep. 2, con eleven_v4 (como el Ep. 1).",
        "respiro_minimo": 1.0,
        "nota_respiro": "v4 encadena los párrafos (las pausas de 1 a 1,2 s salían de ~0,45 s): desde 1 s se garantizan con el aire de la toma, para que cada párrafo tenga su corte al editar.",
        "cortes": CORTES,
        "frases": frases,
    }
    (AQUI / "narracion.json").write_text(json.dumps(cfg, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print("narracion.json:", {s: len(f) for s, f in frases.items()})


if __name__ == "__main__":
    main()
