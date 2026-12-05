#!/bin/bash
# Render por tramos de una composición (conserva la mezcla y los cortes J/L). Se puede relanzar: salta los tramos ya completos.
#   scripts/render_tramos.sh <composición> <cuadro_desde> <cuadro_hasta> <carpeta> [escala=0.5] [paso=2500]
# Ej.: scripts/render_tramos.sh v005-la-plata-y-el-mercurio 0 35508 out/ep1-a7r
# Después: scripts/unir_tramos.sh <carpeta> <salida.mp4> [crf]
# Aprendido en el Ep. 1 A7: un render entero se cae (reinicio del contenedor, exit 137) y se pierde todo; por tramos se
# retoma. Concurrencia 3: con 4 el contenedor se queda sin memoria. Con REMOTION_CHROME usa ese Chrome (en la nube no se puede bajar el de Remotion).
set -u
cd "$(dirname "$0")/.."
COMP=$1; DESDE=$2; HASTA=$3; D=$4; ESC=${5:-0.5}; PASO=${6:-2500}
mkdir -p "$D"; i=0; a=$DESDE
while [ $a -le $HASTA ]; do
  b=$(( a + PASO - 1 )); [ $b -gt $HASTA ] && b=$HASTA
  f=$(printf "$D/t%02d.mp4" $i); n=$(( b - a + 1 )); ok=0
  if [ -f "$f" ]; then
    c=$(ffprobe -v error -count_frames -select_streams v:0 -show_entries stream=nb_read_frames -of csv=p=0 "$f" 2>/dev/null)
    [ "$c" = "$n" ] && ok=1
  fi
  if [ $ok -eq 0 ]; then
    pgrep -f "remotion render" >/dev/null && { echo "ya hay un render en curso"; exit 1; }
    t0=$(date +%s)
    npx remotion render "$COMP" "$f.parcial.mp4" --scale=$ESC --concurrency=3 --frames=$a-$b ${REMOTION_CHROME:+--browser-executable="$REMOTION_CHROME"} > "$D/t$(printf %02d $i).log" 2>&1 && mv "$f.parcial.mp4" "$f"
    echo "t$(printf %02d $i) $a-$b $(( $(date +%s) - t0 )) s" >> "$D/tiempos.txt"
  fi
  i=$(( i + 1 )); a=$(( b + 1 ))
done
echo FIN >> "$D/tiempos.txt"
