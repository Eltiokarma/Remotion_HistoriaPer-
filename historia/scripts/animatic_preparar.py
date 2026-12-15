"""
Prepara los recursos de un animatic de short (FLUJO_SHORTS.md §3, V2) a partir de las miniaturas de V1.

    python3 scripts/animatic_preparar.py sh03      (o sh06; sin argumento, los dos)

Lee el bloque `preparar` de src/shorts/animatic/<id>.json y escribe en public/<carpeta>/:
  - cada SVG de V1, sin la guía de la zona segura (es de dibujo, no de la imagen), con sus fuentes embebidas como
    subconjunto (un SVG cargado con <Img> no puede pedir archivos de fuera: sin esto, la letra caería en otra);
  - las variantes que pide el movimiento: `base` (sin las piezas que se animan) y `capa` (solo esas piezas, sobre
    transparente), y los `reemplazar` (p. ej. el anillo cerrado pasa a abierto, para que el sello lo cierre);
  - el audio que exista (voz, música temp, efectos). Lo que todavía no existe se avisa y no se copia.

Necesita fontTools (pip install fonttools). No toca las miniaturas de V1.
"""
from __future__ import annotations

import base64
import html
import io
import json
import re
import shutil
import sys
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont

RAIZ = Path(__file__).resolve().parent.parent
FUENTES = RAIZ / 'public' / 'compartido' / 'fuentes'

# familia del SVG -> (archivo, estilo)
FAMILIAS = {
    'HA Maquina': [('SpecialElite-Regular.ttf', 'normal')],
    'HA Mono': [('IBMPlexMono-Regular.ttf', 'normal')],
    'HA Garamond': [('EBGaramond-VF.ttf', 'normal'), ('EBGaramond-Italic-VF.ttf', 'italic')],
}
GUIA = re.compile(r'<rect x="96" y="216" width="840" height="1284" fill="none"[^>]*/>\n?')


def subconjunto(archivo: str, texto: str) -> str:
    """Subconjunto WOFF de la fuente con los caracteres del texto, en base64."""
    fuente = TTFont(FUENTES / archivo)
    op = subset.Options()
    op.flavor = 'woff'
    op.layout_features = ['*']
    op.name_IDs = ['*']
    s = subset.Subsetter(op)
    s.populate(text=texto + ' 0123456789')
    s.subset(fuente)
    buf = io.BytesIO()
    fuente.flavor = 'woff'
    fuente.save(buf)
    return base64.b64encode(buf.getvalue()).decode('ascii')


def texto_de(svg: str) -> str:
    return html.unescape(''.join(re.findall(r'<text[^>]*>([^<]*)</text>', svg)))


def con_fuentes(svg: str) -> str:
    """Quita los @font-face con rutas relativas y embebe las familias usadas."""
    svg = re.sub(r"@font-face\{[^}]*\}\n?", '', svg)
    usado = texto_de(svg)
    reglas = []
    for familia, archivos in FAMILIAS.items():
        if familia not in svg or not usado:
            continue
        for archivo, estilo in archivos:
            if estilo == 'italic' and 'font-style="italic"' not in svg:
                continue
            b64 = subconjunto(archivo, usado)
            reglas.append(f"@font-face{{font-family:'{familia}';font-style:{estilo};src:url(data:font/woff;base64,{b64}) format('woff')}}")
    if not reglas:
        return svg
    return re.sub(r'(<svg[^>]*>)', lambda m: m.group(1) + '<style>' + ''.join(reglas) + '</style>', svg, count=1)


def tramo(svg: str, desde: str, hasta: str) -> tuple[int, int]:
    i = svg.find(desde)
    if i < 0:
        raise SystemExit(f'no encontré «{desde[:60]}»')
    j = svg.find(hasta, i)
    if j < 0:
        raise SystemExit(f'no encontré el final «{hasta[:60]}» después de «{desde[:60]}»')
    return i, j + len(hasta)


def cabecera(svg: str) -> str:
    """Todo hasta </defs> (la etiqueta svg, el estilo y las definiciones), sin los fondos que vienen después."""
    k = svg.find('</defs>')
    return svg[: k + len('</defs>')]


def preparar(sid: str) -> None:
    datos = json.loads((RAIZ / 'src' / 'shorts' / 'animatic' / f'{sid}.json').read_text(encoding='utf-8'))
    p = datos['preparar']
    origen = RAIZ / p['svg_de']
    destino = RAIZ / 'public' / datos['carpeta']
    destino.mkdir(parents=True, exist_ok=True)
    escritos = []

    def escribir(nombre: str, svg: str) -> None:
        (destino / nombre).write_text(con_fuentes(svg), encoding='utf-8')
        escritos.append(nombre)

    for a in p['archivos']:
        svg = GUIA.sub('', (origen / a['de']).read_text(encoding='utf-8'))
        for de, a_ in a.get('reemplazar', []):
            if de not in svg:
                raise SystemExit(f"{a['de']}: no encontré «{de[:60]}» para reemplazar")
            svg = svg.replace(de, a_, 1)
        capas = a.get('capas') or ([{'capa': a['capa'], 'piezas': a['piezas']}] if 'capa' in a else [])
        base = svg
        for c in capas:
            piezas = []
            for desde, hasta in c['piezas']:
                i, j = tramo(svg, desde, hasta)
                piezas.append(svg[i:j])
                base = base.replace(svg[i:j], '', 1)
            escribir(c['capa'], cabecera(svg) + ''.join(piezas) + '</svg>')
        for desde, hasta in a.get('quitar', []):
            i, j = tramo(base, desde, hasta)
            base = base[:i] + base[j:]
        escribir(a.get('base', a['de']), base)

    faltan = []
    for nombre, ruta in p.get('audio_de', {}).items():
        src = RAIZ / ruta
        if src.exists():
            shutil.copyfile(src, destino / nombre)
            escritos.append(nombre)
        else:
            faltan.append(ruta)
    print(f'{sid}: {len(escritos)} archivos en public/{datos["carpeta"]}')
    for n in escritos:
        print(f'  {n:28} {(destino / n).stat().st_size / 1024:7.1f} KB')
    for r in faltan:
        print(f'  falta (todavía no existe): {r}')


if __name__ == '__main__':
    for sid in sys.argv[1:] or ['sh03', 'sh06']:
        preparar(sid)
