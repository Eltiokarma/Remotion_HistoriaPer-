#!/bin/bash
# Muestra de ~50 MB de un episodio entero, en 720p (los mismos pasos que la vista-previa de .github/workflows/render.yml).
#   scripts/muestra_50mb.sh <carpeta-del-video> <salida.mp4>
# Ej.: scripts/muestra_50mb.sh 005-la-plata-y-el-mercurio out/muestra-ep1/ep1-v8-muestra.mp4
# Aprendido el 2026-12-05 (Ep. 1, v8): la escala va con todas sus cifras (0.6666666666666666) o Remotion se cae por alto no
# entero; antes de lanzar, borrar los /tmp/remotion-* de renders viejos o la mezcla de audio se queda sin disco. Con 4 núcleos
# tardó 4494 s de render y 5035 s en total. Si el piso de 300 kb/s manda (episodios de más de ~20 min), sale de más de 50 MB.
set -euo pipefail
cd "$(dirname "$0")/.."
VIDEO=$1; SAL=$2; D=$(dirname "$SAL"); mkdir -p "$D"
inicio=$(date +%s)
npx remotion render src/index.ts "v$VIDEO" "$D/intermedio.mp4" --scale=0.6666666666666666 --crf=16 --audio-bitrate=192k --concurrency=4
echo "remotion: $(( $(date +%s) - inicio )) s"
dur=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$D/intermedio.mp4")
kbps=$(python3 -c "print(min(2500, max(300, int(50e6*8/float('$dur')/1000*0.97) - 96)))")
ffmpeg -y -v error -i "$D/intermedio.mp4" -c:v libx264 -preset slow -b:v ${kbps}k -pass 1 -passlogfile "$D/p2" -an -f mp4 /dev/null
ffmpeg -y -v error -i "$D/intermedio.mp4" -c:v libx264 -preset slow -b:v ${kbps}k -pass 2 -passlogfile "$D/p2" -af "alimiter=limit=0.891:attack=5:release=50:level=disabled" -c:a aac -b:a 96k -movflags +faststart "$SAL"
rm -f "$D/intermedio.mp4" "$D"/p2*
echo "total: $(( $(date +%s) - inicio )) s · $(du -h "$SAL" | cut -f1)"
