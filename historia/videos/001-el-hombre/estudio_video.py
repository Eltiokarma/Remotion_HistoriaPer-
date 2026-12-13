"""Une los tres clips del estudio de Quiroz (s01, 0:26–0:51) y les da el grado de la Mesa.

    python3 historia/videos/001-el-hombre/estudio_video.py          # arma estudio-quiroz.mp4
    python3 historia/videos/001-el-hombre/estudio_video.py --mide   # mide el color antes y después

Entrada (en R2, `imagenes/higgsfield/v10/`):
- estudio-clip1-escritorio.mp4 (14 s): corrige las pruebas y, al final, levanta la cabeza hacia la ventana;
- estudio-clip2-ventana.mp4 (5 s): la cámara va del escritorio a la ventana. Empieza en el último cuadro clave del clip 1
  (encadenados): al unirlos se quita su primer cuadro, que repetiría el último del clip anterior y se vería como un tirón;
- estudio-clip3-amanecer.mp4 (6 s): la ventana quieta y el amanecer que gana el cielo.

v21 (Gerson, 2026-12-13: «hay un cambio de plano un poco brusco hacia la ventana»): entre el clip 2 y el 3 va
`estudio-clip-puente.mp4` (fal, Happy Wan, 4 s, 720p, cuadro inicial = el último del clip 2, cuadro final = el primero del
clip 3): la cámara se abre de la ventana cerrada de noche a la ventana entera con las cortinas mientras el cielo aclara. Va a
`RAPIDO` de su velocidad (2,5 s) para que el amanecer siga llegando con «celebra» (19,8 s), y encadenado a los dos lados (se
quita el primer cuadro del puente y el del clip 3). Reemplaza el fundido de 1 s.

Antes (hasta v20): del clip 2 al 3 había un fundido de `FUNDE` segundos, no un encadenado: el acercamiento se generó solo con su cuadro inicial
(con cuadro final impuesto, el modelo fundía dos vistas de la ciudad: dos torres a la vez) y termina en una vista de la
ventana que no es idéntica a la del amanecer. El fundido entre dos vistas casi iguales de la misma ventana se lee como
tiempo que pasa, que es lo que cuenta el plano. El clip 3 va a `LENTO` de su velocidad: la luz gana el cielo más despacio
(Gerson: «lentamente») y el video alcanza hasta que el velo de «Murió» cierra.

Color (skill `teoria-del-color`; ESTILO_VIDEO §1): el clip no se despega del cuadro que lo rodea.
- negros levantados al tono de la tinta de la paleta (`fondo` #1c1b19) y altas luces bajadas al papel (#ede4d3): una
  curva por canal que lleva 0 → tinta y 1 → papel, en vez de dejar negro y blanco puros;
- saturación contenida (×0,90 aquí; la Mesa le aplica encima su grado: contraste 1,06, saturación 0,86, brillo 0,97);
- un poco de grano, como el papel de las ilustraciones.

Salida: estudio-quiroz.mp4 (1920 × 1080, H.264, sin audio), lo que lee la capa `video` de s01.
"""
import subprocess
import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[2]
V10 = RAIZ / "public/videos/001-el-hombre/imagenes/higgsfield/v10"
CLIPS = ["estudio-clip1-escritorio.mp4", "estudio-clip2-ventana.mp4", "estudio-clip3-amanecer.mp4"]
SALIDA = V10 / "estudio-quiroz.mp4"

TINTA = (0x1C, 0x1B, 0x19)  # paleta.fondo
PAPEL = (0xED, 0xE4, 0xD3)  # paleta.papel
SATURACION = 0.90
FUNDE = 1.0  # (hasta v20) segundos de fundido entre el acercamiento y la ventana del amanecer
PUENTE = "estudio-clip-puente.mp4"
RAPIDO = 1.6  # velocidad del puente: 4,04 s → 2,5 s
LENTO = 0.85  # velocidad del clip 3


def curva(c):
    """0 → tinta, 1 → papel, recta entre los dos (por canal)."""
    return f"0/{TINTA[c] / 255:.4f} 1/{PAPEL[c] / 255:.4f}"


GRADO = (f"curves=r='{curva(0)}':g='{curva(1)}':b='{curva(2)}',"
         f"eq=saturation={SATURACION},noise=alls=2:allf=t")


def fps_de(p):
    r = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=r_frame_rate", "-of", "csv=p=0", str(p)],
                       capture_output=True, text=True, check=True).stdout.strip()
    n, d = r.split("/")
    return float(n) / float(d)


def dur_de(p):
    return float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(p)], capture_output=True, text=True, check=True).stdout)


def unir():
    faltan = [c for c in CLIPS if not (V10 / c).exists()]
    if faltan:
        sys.exit(f"faltan clips (bajar de R2 con `node scripts/recursos.mjs bajar --video 001-el-hombre`): {faltan}")
    fps = fps_de(V10 / CLIPS[0])
    entradas = [x for c in (CLIPS[0], CLIPS[1], PUENTE, CLIPS[2]) for x in ("-i", str(V10 / c))]
    base = f"fps={fps},scale=1920:1080:flags=lanczos,setsar=1"
    d12 = dur_de(V10 / CLIPS[0]) + dur_de(V10 / CLIPS[1]) - 1 / fps  # los dos primeros, encadenados
    dp = dur_de(V10 / PUENTE) / RAPIDO
    # todos encadenados: cada uno empieza en el último cuadro del anterior, así que se le quita el primero
    filtro = (f"[0:v]setpts=PTS-STARTPTS,{base}[a];"
              f"[1:v]trim=start_frame=1,setpts=PTS-STARTPTS,{base}[b];"
              f"[2:v]trim=start_frame=1,setpts={1 / RAPIDO:.4f}*(PTS-STARTPTS),{base}[p];"
              f"[3:v]trim=start_frame=1,setpts={1 / LENTO:.4f}*(PTS-STARTPTS),{base}[c];"
              f"[a][b][p][c]concat=n=4:v=1:a=0,{GRADO},format=yuv420p[v]")
    subprocess.run(["ffmpeg", "-y", "-v", "error", *entradas, "-filter_complex", filtro, "-map", "[v]", "-an",
                    "-c:v", "libx264", "-crf", "21", "-preset", "medium", "-movflags", "+faststart", str(SALIDA)], check=True)
    print(f"{SALIDA.name}: {dur_de(SALIDA):.2f} s a {fps:g} cuadros/s, {SALIDA.stat().st_size / 1e6:.1f} MB · el puente a la ventana del amanecer va de {d12:.2f} a {d12 + dp:.2f} s")


def mide():
    """Percentiles de luminancia (Y de BT.709 sobre sRGB lineal) y saturación media, de un cuadro por tramo."""
    import io

    import numpy as np
    from PIL import Image

    def cuadro(p, t):
        png = subprocess.run(["ffmpeg", "-v", "error", "-ss", str(t), "-i", str(p), "-frames:v", "1", "-f", "image2pipe", "-vcodec", "png", "-"], capture_output=True, check=True).stdout
        return np.asarray(Image.open(io.BytesIO(png)).convert("RGB"), dtype=np.float64) / 255

    def resumen(a):
        lin = np.where(a <= 0.04045, a / 12.92, ((a + 0.055) / 1.055) ** 2.4)
        y = 0.2126 * lin[..., 0] + 0.7152 * lin[..., 1] + 0.0722 * lin[..., 2]
        mx, mn = a.max(-1), a.min(-1)
        sat = np.where(mx > 0, (mx - mn) / np.maximum(mx, 1e-6), 0)
        p = np.percentile(a.reshape(-1, 3), [1, 99], axis=0)
        hexa = lambda v: "#" + "".join(f"{round(x * 255):02x}" for x in v)  # noqa: E731
        return f"Y p1 {np.percentile(y, 1):.4f} · p50 {np.percentile(y, 50):.4f} · p99 {np.percentile(y, 99):.4f} · negro {hexa(p[0])} · blanco {hexa(p[1])} · saturación media {sat.mean():.3f}"

    d1, d2, d3 = (dur_de(V10 / c) for c in CLIPS)
    for c, t_in, t_out in ((CLIPS[0], d1 / 2, d1 / 2), (CLIPS[2], d3 * 0.2, d1 + d2 + dur_de(V10 / PUENTE) / RAPIDO + d3 * 0.2 / LENTO), (CLIPS[2], d3 * 0.9, d1 + d2 + dur_de(V10 / PUENTE) / RAPIDO + d3 * 0.9 / LENTO)):
        print(f"{c} a {t_in:.1f} s\n  antes:   {resumen(cuadro(V10 / c, t_in))}\n  después: {resumen(cuadro(SALIDA, t_out))}")


if __name__ == "__main__":
    if "--mide" in sys.argv:
        mide()
    else:
        unir()
