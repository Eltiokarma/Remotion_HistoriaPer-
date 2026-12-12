#!/usr/bin/env bash
# Cuadros de la V1 (Ep. 2): un cuadro fijo por fila del tablero, del motor actual (voz v7), en grises a 360 px.
#   bash videos/002-saqueo-patriota/flujo/vueltas/V1-episodio/cuadros_v1.sh      (desde historia/)
# 1. tiempos_v1.py escribe tiempos_v1.json (cuadro_frame_episodio por fila).
# 2. cuadros_episodio.mjs con «cada» = 1/30 s (paso de 1 cuadro) y --n con esos cuadros: salen como t<frame+1>.jpg a 640 px.
# 3. Se pasan a grises a 360 px de ancho y se guardan como cuadros/<fila>.png.
set -euo pipefail
AQUI="$(cd "$(dirname "$0")" && pwd)"
CRUDOS="${CRUDOS:-$(mktemp -d)}"
python3 "$AQUI/tiempos_v1.py"
N=$(python3 -c "import json;d=json.load(open('$AQUI/tiempos_v1.json'));print(','.join(str(f['motor_v7']['cuadro_frame_episodio']) for f in d['filas']))")
node scripts/cuadros_episodio.mjs 002-saqueo-patriota "$CRUDOS" 0.0333333 --escala 0.33334 --n "$N" ${REUSAR:+--reusar}
python3 - "$AQUI" "$CRUDOS" <<'EOF'
import json, sys
from pathlib import Path
from PIL import Image, ImageOps
aqui, crudos = Path(sys.argv[1]), Path(sys.argv[2])
(aqui / "cuadros").mkdir(exist_ok=True)
falta = []
for f in json.load(open(aqui / "tiempos_v1.json"))["filas"]:
    p = crudos / f"t{f['motor_v7']['cuadro_frame_episodio'] + 1:04d}.jpg"
    if not p.exists():
        falta.append(f["id"]); continue
    im = ImageOps.grayscale(Image.open(p).convert("RGB"))
    im.resize((360, round(im.height * 360 / im.width)), Image.LANCZOS).save(aqui / "cuadros" / f"{f['id']}.png")
print("cuadros:", 61 - len(falta), "faltan:", falta)
EOF
