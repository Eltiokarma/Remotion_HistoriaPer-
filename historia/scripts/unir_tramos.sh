#!/bin/bash
# Une los tramos de scripts/render_tramos.sh. El audio de cada tramo se pasa a WAV con su duración exacta (cuadros / fps)
# para que no queden huecos ni se corra la voz; luego se pega al video concatenado. Con [crf] deja además una vista liviana.
#   scripts/unir_tramos.sh <carpeta> <salida.mp4> [crf] [fps=30]
# Para una muestra de < 40 MB de 2 min a 960×540: crf 28–30 (el A7 completo de 19:44 quedó en 45,8 MB con crf 30).
set -eu
D=$(realpath "$1"); OUT=$(realpath -m "$2"); CRF=${3:-}; FPS=${4:-30}
cd "$D"; rm -f lista.txt alist.txt
for f in t??.mp4; do
  n=$(ffprobe -v error -count_frames -select_streams v:0 -show_entries stream=nb_read_frames -of csv=p=0 "$f" | tr -dc 0-9)   # algunas versiones de ffprobe dejan una coma al final
  d=$(python3 -c "print($n/$FPS)")
  ffmpeg -v error -y -i "$f" -vn -ac 2 -ar 48000 -af apad -t "$d" "${f%.mp4}.wav"
  echo "file '$f'" >> lista.txt; echo "duration $d" >> lista.txt; echo "file '${f%.mp4}.wav'" >> alist.txt
done
ffmpeg -v error -y -f concat -safe 0 -i alist.txt -c copy audio.wav
ffmpeg -v error -y -f concat -safe 0 -i lista.txt -i audio.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k "$OUT"
if [ -n "$CRF" ]; then
  ffmpeg -v error -y -i "$OUT" -fps_mode passthrough -c:v libx264 -crf "$CRF" -preset veryfast -threads 3 -c:a aac -b:a 128k "${OUT%.mp4}-vista.mp4"
fi
rm -f t??.wav audio.wav
ls -la "$OUT" "${OUT%.mp4}-vista.mp4" 2>/dev/null
