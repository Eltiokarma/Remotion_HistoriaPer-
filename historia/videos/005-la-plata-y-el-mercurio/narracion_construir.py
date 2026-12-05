"""Arma narracion.json desde guion-v6.md (Ep. 1: la carta de Panamá y la cuenta, notas de Gerson al A6, 3 de diciembre de 2026; el A6 leía guion-v5.md): frases, pausas y emoción.

    python3 historia/videos/005-la-plata-y-el-mercurio/narracion_construir.py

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


def _escena(n, base, cambios=None):
    """n frases con el tono base de la escena; `cambios` = {índice: etiqueta} para las pocas que bajan."""
    out = [base] * n
    for i, tag in (cambios or {}).items():
        out[i] = tag
    return out


# Ep. 1 (29 de noviembre de 2026). Tono parejo por escena (Gerson: «aplanar la emoción, sin picos»); solo bajan las
# muertes de la mita, la derrota de Ulloa, la locura de Alasta, la ejecución de Túpac Amaru y la frase que responde la pregunta.
EMOCION = {
    "s00": _escena(18, S, {3: Q}),  # v6.2 (5 dic., apuntes H de Gerson): la pregunta nueva (frase 4) baja; cinco frases nuevas con el expediente de Vega
    "s01": _escena(16, B),  # v6.2: la entrada «corruptela» de 1729 (frases 13-14, apunte I1); cinco frases nuevas, el regreso de 1744 (barcos separados, captura, papeles al mar, Royal Society)
    "s02": _escena(12, B),  # v5: Felipe IV y «la Corona» en tres frases; mismo número
    "s03": _escena(19, B),  # v6.2b: los puntos de Castelldosrius (séquito, intermediario, Pisco, facción de Espinosa); v6.2 (apunte I5): por qué el virreinato fue recompensa (embajador, Guerra de Sucesión, 1702, 1706, Barcelona); v5: la frase del contrabando se parte en dos (5 y 6); Felipe V en la 3
    "s04": _escena(13, S, {7: Q}),
    "s05": _escena(24, S),  # A4: se reescribe (el proceso del mercurio, la piña y el quinto)
    "s06": _escena(25, S, {12: Q, 13: Q, 24: Q}),  # v6.1: la cola aprobada por Gerson, 12 frases; bajan «y perdió», la frase que sigue al silencio (para no saltar de tono) y la locura de Alasta
    "s07": _escena(17, S, {10: Q, 11: Q}),  # v6.3: abre con «Amat dejó el cargo…»; bajan la ejecución y su fecha
    "s08": _escena(17, S, {13: Q, 16: Q}),  # A3 (guion-v3, B2 y B3): Amat con la voz de Quiroz, el derrumbe de 1786
    "s09": _escena(17, B),  # v6: la cuenta, sobre una sola década y dos medidas
    "s10": _escena(16, B, {14: Q}),  # v5 (notas 40, 41, 42 y 44): tres frases más; baja la pregunta que queda («Falta saber…»)
}
# El único silencio del episodio: después de «y perdió» (s06). Toma aparte para garantizarlo.
CORTES = {"s06": {"12": 2.0}}
# v6.1 (3 de diciembre de 2026): la cola de s06 es más suave que el tramo de la v5 que se conserva, y la nivelación por escena subía
# ese tramo 1,8 dB (de −16,0 a −14,2 LUFS). Se devuelve el tramo viejo a su nivel y la cola se sube lo justo: sin escalón en el silencio.
GANANCIA = {"s06": {**{str(i): -1.8 for i in range(13)}, **{str(i): 0.6 for i in range(13, 25)}}}


def frases_del_guion():
    t = (AQUI / "guion-v6.md").read_text(encoding="utf-8")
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
        "nota": "Generado por narracion_construir.py desde guion-v6.md; no se edita a mano. Una toma por escena "
                "(scripts/narracion.py); cada frase es [texto con etiquetas de emoción, pausa después en segundos]. "
                "Ep. 1, con eleven_v4.",
        "respiro_minimo": 1.0,
        "nota_respiro": "v4 encadena los párrafos (las pausas de 1 a 1,2 s salían de ~0,45 s): desde 1 s se garantizan con el aire de la toma, para que cada párrafo tenga su corte al editar.",
        "cortes": CORTES,
        "ganancia_frases": GANANCIA,
        "frases": frases,
    }
    (AQUI / "narracion.json").write_text(json.dumps(cfg, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print("narracion.json:", {s: len(f) for s, f in frases.items()})


if __name__ == "__main__":
    main()
