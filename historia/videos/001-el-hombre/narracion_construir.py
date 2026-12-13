"""Arma narracion.json desde guion-v2.md (Prólogo, 29 de noviembre de 2026): frases, pausas y etiquetas de emoción.

    python3 historia/videos/001-el-hombre/narracion_construir.py

La voz y las pausas salen del guion (ESC n → sNN; una frase por oración o por marca de pausa). La
emoción de cada frase está aquí, en EMOCION, porque es dirección de locución y no texto del guion.
Si el guion cambia y una frase ya no coincide, el script avisa en vez de etiquetar a ciegas.
"""
import json
import re
from pathlib import Path

AQUI = Path(__file__).resolve().parent

# Etiquetas de audio de ElevenLabs (v3/v4), por escena y frase. Regla del canal: calma, no drama;
# lo fuerte se dice más bajo, no más alto (direccion-historia §3). Emociones de la tercera acta.
# Un tono base por escena y cambios suaves (Gerson, 29 de noviembre de 2026: «aplanar un poco la emoción,
# sin picos ni saltos de una frase a otra»). Solo tres familias: cálido, serio y bajo.
B, S, Q = "[calm] [warm]", "[calm] [serious]", "[serious] [softly]"
EMOCION = {
    "s00": [S, S, S, B, Q],
    "s01": [B, B, B, Q, B, B, Q, Q, B],
    "s02": [B, B, B, B, B, B, B],
    "s03": [B, B, S, S, B, B, B, B],
    "s04": [B, B, B, B, B, B, B, B, B, S, S],
    "s05": [B, B, B, B, S, S, S, S],
    "s06": [B, B, B, B, B, B, B, B, B, B, B, B, B],
    "s07": [S, S, S, S, S, S, Q, Q, S, S, S, S, S, S, S, S, Q],  # 2026-12-13: sin «Después del guano…», el prefacio tras la cuenta
    "s08": [S, B, B, B, B, B, B, Q, Q, B],  # sin las cinco preguntas (Gerson, 2026-12-08)
    "s09": [B, B, B, Q, Q],
    "s10": [B],
}

# Tomas aparte, donde el guion pide una pausa larga: la muerte (s01, 6 s sobre negro) y el silencio de
# «Ninguna de corrupción baja» (s07). {frase después de la cual se corta: aire en s}
CORTES = {"s07": {"6": 2.0}}  # el silencio de 6 s tras la muerte se quitó (Gerson, 29 nov. 2026): queda una pausa de 1,4 s


def frases_del_guion():
    t = (AQUI / "guion-v2.md").read_text(encoding="utf-8")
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
                    fr.append([s, (pausa if pausa is not None else 0.8) if ultima else 0.35])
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
        "nota": "Generado por narracion_construir.py desde guion.md; no se edita a mano. Una toma por escena "
                "(scripts/narracion.py); cada frase es [texto con etiquetas de emoción, pausa después en segundos]. "
                "Prólogo v2, con eleven_v4 (antes se hizo con eleven_v3).",
        "respiro_minimo": 1.0,
        "nota_respiro": "v4 encadena los párrafos (las pausas de 1 a 1,2 s salían de ~0,45 s): desde 1 s se garantizan con el aire de la toma, para que cada párrafo tenga su corte al editar.",
        "cortes": CORTES,
        "frases": frases,
    }
    (AQUI / "narracion.json").write_text(json.dumps(cfg, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print("narracion.json:", {s: len(f) for s, f in frases.items()})


if __name__ == "__main__":
    main()
