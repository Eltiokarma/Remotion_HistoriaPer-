#!/usr/bin/env python3
"""Genera reglas @font-face con las fuentes del skill incrustadas en base64.

Uso:
  python fuentes_css.py --listar
  python fuentes_css.py "EB Garamond" "Source Sans 3" > fuentes.css
  python fuentes_css.py "Archivo" --pesos 700 --out fuentes.css

El CSS resultante se pega dentro de <style> en la pieza (HTML o SVG), de modo que
la composición no dependa de ningún servidor de fuentes. Incluye solo las familias
que la pieza usa: cada corte pesa entre 14 y 26 kB.
"""
import argparse, base64, json, sys
from pathlib import Path

FONTS = Path(__file__).resolve().parent.parent / "assets" / "fonts"


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("familias", nargs="*", help='Nombres de familia, p. ej. "EB Garamond"')
    ap.add_argument("--listar", action="store_true", help="Muestra familias, cortes y cifras tabulares")
    ap.add_argument("--pesos", default="", help="Limita a estos pesos, separados por coma (400,700)")
    ap.add_argument("--out", help="Archivo de salida (por defecto, salida estándar)")
    a = ap.parse_args()
    man = json.loads((FONTS / "manifest.json").read_text(encoding="utf-8"))

    if a.listar or not a.familias:
        fams = {}
        for m in man:
            corte = f"{m['peso']}{' cursiva' if m['estilo'] == 'italic' else ''}"
            fams.setdefault(m["familia"], {"cortes": [], "tnum": m["cifras_tabulares"]})["cortes"].append(corte)
        for f, d in fams.items():
            print(f"{f:24} cortes: {', '.join(d['cortes']):22} cifras tabulares: {'sí' if d['tnum'] else 'no'}")
        return

    pesos = {int(p) for p in a.pesos.split(",") if p.strip()}
    pedidas = {f.lower().replace(" ", "") for f in a.familias}
    conocidas = {m["familia"].lower().replace(" ", "") for m in man}
    falta = pedidas - conocidas
    if falta:
        sys.exit(f"Familia no incluida: {', '.join(sorted(falta))}. Usa --listar.")
    out = []
    for m in man:
        if m["familia"].lower().replace(" ", "") not in pedidas:
            continue
        if pesos and m["peso"] not in pesos:
            continue
        b64 = base64.b64encode((FONTS / m["archivo"]).read_bytes()).decode()
        out.append(
            f'@font-face{{font-family:"{m["familia"]}";font-style:{m["estilo"]};font-weight:{m["peso"]};'
            f'font-display:swap;src:url(data:font/woff2;base64,{b64}) format("woff2")}}'
        )
    css = "\n".join(out) + "\n"
    if a.out:
        Path(a.out).write_text(css, encoding="utf-8")
        print(f"{len(out)} cortes escritos en {a.out} ({len(css) // 1024} kB)", file=sys.stderr)
    else:
        sys.stdout.write(css)


if __name__ == "__main__":
    main()
