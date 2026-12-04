"""Comprueba linea.json contra la voz de guion-v6.md (o el que diga `linea.json`) (DIRECCION_EXPEDIENTE §17.2 y §17.3).

    python3 historia/videos/002-saqueo-patriota/linea_comprobar.py

Falla si: un `ancla_voz` no es una frase exacta de la voz de su escena; los hitos de una escena no están en el orden en
que la voz los dice; un hito no tiene fuente; un hito cae fuera de los tramos; o las mascotas retroceden de escalón.
Además lista los hitos con [VERIFICAR], que no entran a un render final. No escribe nada.
"""
import json
import re
import sys
from pathlib import Path

AQUI = Path(__file__).resolve().parent


def voz_por_escena(archivo="guion-v7.md"):
    t = (AQUI / archivo).read_text(encoding="utf-8")
    b = re.split(r"^## ESC (\d+) — (.+)$", t, flags=re.M)
    out = {}
    for i in range(1, len(b), 3):
        vo = re.search(r"\*\*VO:\*\*\n(.*?)(?:\n\n\*\*|\n---|\Z)", b[i + 2], flags=re.S).group(1)   # hasta el bloque siguiente (en v7, la ESC 0 sigue con «Imagen y aire»)
        vo = re.sub(r"<!--.*?-->", "", vo, flags=re.S)                 # los comentarios no se leen
        vo = re.sub(r"\[(PAUSA|SILENCIO)[^\]]*\]", " ", vo)            # ni las marcas de pausa
        out[f"s{int(b[i]):02d}"] = re.sub(r"\s+", " ", vo).strip()
    return out


def main():
    linea = json.loads((AQUI / "linea.json").read_text(encoding="utf-8"))
    voz = voz_por_escena(linea.get("guion", "guion-v7.md"))
    errores, pendientes, pos = [], [], {}
    desde, hasta = linea["desde"], linea["hasta"]
    for h in linea["hitos"]:
        esc, ancla = h["escena"], h["ancla_voz"]
        if ancla not in voz.get(esc, ""):
            errores.append(f"{h['id']}: el ancla no está en la voz de {esc}: «{ancla}»")
            continue
        p = voz[esc].index(ancla)
        if p < pos.get(esc, -1):
            errores.append(f"{h['id']}: va antes que el hito anterior en la voz de {esc}")
        pos[esc] = p
        if not h.get("fuente"):
            errores.append(f"{h['id']}: sin fuente")
        if h["fecha"] != "fuera":
            ano = int(h["fecha"][:4])
            if not desde <= ano <= hasta:
                errores.append(f"{h['id']}: {ano} está fuera de {desde}–{hasta}")
        if h.get("verificar"):
            pendientes.append(f"{h['id']} ({esc}): {h['verificar']}")
    previo = 0
    for m in linea.get("mascotas", []):
        if m["despues_de"] not in voz.get(m["escena"], ""):
            errores.append(f"{m['id']}: «{m['despues_de']}» no está en la voz de {m['escena']}")
        if m["escalon"] < previo:
            errores.append(f"{m['id']}: el escalón retrocede")
        previo = m["escalon"]
    print(f"{len(linea['hitos'])} hitos, {len(linea.get('mascotas', []))} mascotas, {len(pendientes)} hitos con [VERIFICAR].")
    for x in pendientes:
        print("  ·", x)
    if errores:
        print("\nERRORES:\n" + "\n".join("  " + e for e in errores))
        sys.exit(1)
    print("Anclas, orden, fuentes y escalones: sin errores.")


if __name__ == "__main__":
    main()
