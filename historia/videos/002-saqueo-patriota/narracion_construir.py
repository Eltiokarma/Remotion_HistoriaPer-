"""Arma narracion.json desde guion-v7.md (Ep. 2; v5 del 2 de diciembre, v6 del 3 y v7 —gancho C— del 4 de diciembre de 2026): frases, pausas y etiquetas de emoción.

    python3 historia/videos/002-saqueo-patriota/narracion_construir.py
    python3 historia/scripts/tiempos_desde_narracion.py 002-saqueo-patriota
    python3 historia/scripts/narracion.py 002-saqueo-patriota s00 s01 s02 s03 s04 s06 s08 s09

La voz y las pausas salen del guion (ESC n → sNN; una frase por oración o por marca de pausa). La
emoción de cada frase está aquí, en EMOCION, porque es dirección de locución y no texto del guion.
Si el guion cambia y una frase ya no coincide, el script avisa en vez de etiquetar a ciegas.

v5 (A3): se regeneran ocho escenas (`tomas_v5.md`), ya con los recortes de la fe del escribano. s05 y s07 conservan su toma
(el texto es el del v3): en narracion.json llevan la pausa de la toma y lo que el v5 alarga va a `respiros_montaje`
({escena: {frase: segundos de más}}), que `animatic_construir.py` pasa a `voz_respiros` de escenas.json. En las escenas
regrabadas las pausas largas van dentro de la toma (narracion.py las garantiza con el aire de la propia toma).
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
EMOCION = {  # v5 (A3, con recortes): frases por escena; baja la gente común (s03, antes del silencio) y la ley de 1850 (s09)
    "s00": _escena(8, S),
    "s01": _escena(20, B),
    "s02": _escena(21, S),
    "s03": _escena(15, S, {13: Q}),
    "s04": _escena(17, S),
    "s05": _escena(12, S),
    "s06": _escena(20, S),
    "s07": _escena(13, S),
    "s08": _escena(16, S, {15: "[serious] [slowly]"}),   # 5-dic: el cierre de s08 baja (salto de tono a s09: −3,5 → −1,1 semitonos)
    "s09": _escena(34, S, {31: Q, 32: Q, 33: B}),
}

# El único silencio del episodio (después de «y más cara», s03) y «Próximo episodio» sola (s09), en tomas aparte.
CORTES = {"s03": {"13": 2.0}, "s09": {"32": 5.0}}   # s09: el corte antes de «Próximo episodio» es el riel completo (5 s)
REGRABA = {"s00", "s01", "s02", "s03", "s04", "s06", "s08", "s09"}   # s05 y s07 conservan su toma: el texto es el del v3


def frases_del_guion(archivo="guion-v7.md"):
    t = (AQUI / archivo).read_text(encoding="utf-8")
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
    viejas = frases_del_guion("guion-v3.md")
    respiros = {}
    for s, fr in frases.items():
        if s in REGRABA:
            continue
        v3 = viejas[s]
        if [f[0] for f in fr] != [f[0] for f in v3]:
            raise SystemExit(f"{s}: el texto del v5 no es el del v3, y esta escena no se regraba: revisar")
        extra = {str(i): round(a[1] - b[1], 2) for i, (a, b) in enumerate(zip(fr, v3)) if a[1] - b[1] > 0.05}
        if extra:
            respiros[s] = extra
        for a, b in zip(fr, v3):
            a[1] = b[1]   # la pausa de la toma; lo de más va al montaje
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
        "nota": "Generado por narracion_construir.py desde guion-v7.md; no se edita a mano. Una toma por escena "
                "(scripts/narracion.py); cada frase es [texto con etiquetas de emoción, pausa después en segundos]. "
                "Ep. 2, con eleven_v4 (como el Ep. 1).",
        "respiro_minimo": 1.0,
        "nota_respiro": "v4 encadena los párrafos (las pausas de 1 a 1,2 s salían de ~0,45 s): desde 1 s se garantizan con el aire de la toma, para que cada párrafo tenga su corte al editar.",
        "cortes": CORTES,
        "nota_respiros_montaje": "Pausas que el v5 alarga sin regrabar (s05 y s07): segundos de más después de cada frase; se resuelven en el montaje (voz_respiros).",
        "respiros_montaje": respiros,
        "frases": frases,
    }
    (AQUI / "narracion.json").write_text(json.dumps(cfg, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print("narracion.json:", {s: len(f) for s, f in frases.items()})
    print("respiros de montaje:", sum(len(v) for v in respiros.values()), {s: v for s, v in respiros.items()})


if __name__ == "__main__":
    main()
