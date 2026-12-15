"""Une los tres clips del estudio de Quiroz (s01, 0:26–0:51) y les da el grado de la Mesa.

    python3 historia/videos/001-el-hombre/estudio_video.py          # arma estudio-quiroz.mp4
    python3 historia/videos/001-el-hombre/estudio_video.py --mide   # mide el color antes y después

Entrada (en R2, `imagenes/higgsfield/v10/`):
- estudio-clip1-escritorio.mp4 (14 s): corrige las pruebas y, al final, levanta la cabeza hacia la ventana;
- estudio-clip2-ventana.mp4 (5 s): la cámara va del escritorio a la ventana. Empieza en el último cuadro clave del clip 1
  (encadenados): al unirlos se quita su primer cuadro, que repetiría el último del clip anterior y se vería como un tirón;
- estudio-clip3-amanecer.mp4 (6 s): la ventana quieta y el amanecer que gana el cielo.

Del clip 2 al 3 hay un fundido de `FUNDE` segundos, no un encadenado: el acercamiento se generó solo con su cuadro inicial
(con cuadro final impuesto, el modelo fundía dos vistas de la ciudad: dos torres a la vez) y termina en una vista de la
ventana que no es idéntica a la del amanecer. El fundido entre dos vistas casi iguales de la misma ventana se lee como
tiempo que pasa, que es lo que cuenta el plano. El clip 3 va a `LENTO` de su velocidad: la luz gana el cielo más despacio
(Gerson: «lentamente») y el video alcanza hasta que el velo de «Murió» cierra.

v23 (Gerson, 2026-12-15: «hay un cambio de la imagen que él ve por la ventana a la imagen que nosotros ponemos en la
ventana… parece que eres tú mismo viendo desde otra ventana»): el clip 3 era otra ventana y otra ciudad, y se deja. El amanecer
se pinta sobre el último cuadro del clip 2, la misma vista que él mira (`diseno/alba_ventana.py`): la luz nace a la derecha y gana
el cielo mientras la noche cede arriba a la izquierda. Clip 1 + clip 2 + alba, encadenados, sin fundidos; dura lo mismo que en v20
(`ALBA` s de alba).

Antes, v22 (Gerson, 2026-12-15: «hazlo con las imágenes, sin gastar»; el clip puente de fal de v21 se descartó): el paso del
acercamiento al amanecer ya no es un fundido de 1 s sino uno de `TRANS` s armado aquí con los cuadros de los dos clips
(`transicion()`): el último cuadro del acercamiento se sostiene `SOSTIENE` s; la mezcla va en luz lineal (en sRGB codificado la
mitad del cruce se oscurece y se ensucia: teoria-del-color §1) con una curva suave; los dos cuadros se desenfocan hasta
`DESENFOQUE` px a mitad del cruce, para que nunca se vean dos ciudades nítidas a la vez; y la cámara sigue el empuje del
acercamiento (escala 1 → `EMPUJE`) y se asienta al llegar al amanecer (`EMPUJE` → 1), sin salto de escala en los bordes del cruce.
El color del amanecer es el del clip 3, sin tocar.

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
CLIPS = ["estudio-clip1-escritorio.mp4", "estudio-clip2-ventana.mp4", "estudio-clip3-amanecer.mp4"]  # v23: el 3 ya no se usa
SALIDA = V10 / "estudio-quiroz.mp4"

TINTA = (0x1C, 0x1B, 0x19)  # paleta.fondo
PAPEL = (0xED, 0xE4, 0xD3)  # paleta.papel
SATURACION = 0.90
FUNDE = 1.0  # segundos de fundido entre el acercamiento y la ventana del amanecer
LENTO = 0.85  # velocidad del clip 3
ALBA = 6.2  # v23: segundos del amanecer pintado sobre el último cuadro del clip 2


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
    import tempfile

    faltan = [c for c in CLIPS[:2] if not (V10 / c).exists()]
    if faltan:
        sys.exit(f"faltan clips (bajar de R2 con `node scripts/recursos.mjs bajar --video 001-el-hombre`): {faltan}")
    fps = fps_de(V10 / CLIPS[0])
    base = f"fps={fps},scale=1920:1080:flags=lanczos,setsar=1"
    with tempfile.TemporaryDirectory() as tmp:
        tmp = Path(tmp)
        ultimo, alba = tmp / "ultimo.png", tmp / "alba.mp4"
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-sseof", "-0.1", "-i", str(V10 / CLIPS[1]), "-update", "1", "-frames:v", "1", str(ultimo)], check=True)
        subprocess.run([sys.executable, str(Path(__file__).parent / "diseno" / "alba_ventana.py"), str(ultimo), str(alba), str(ALBA)], check=True)
        # clip 1 + clip 2 + alba, encadenados: cada uno empieza en el último cuadro del anterior, así que se le quita el primero
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(V10 / CLIPS[0]), "-i", str(V10 / CLIPS[1]), "-i", str(alba), "-filter_complex",
                        f"[0:v]setpts=PTS-STARTPTS,{base},format=yuv444p[a];[1:v]trim=start_frame=1,setpts=PTS-STARTPTS,{base},format=yuv444p[b];"
                        f"[2:v]trim=start_frame=1,setpts=PTS-STARTPTS,{base},format=yuv444p[c];[a][b][c]concat=n=3:v=1:a=0,{GRADO},format=yuv420p[v]",
                        "-map", "[v]", "-an", "-c:v", "libx264", "-crf", "21", "-preset", "medium", "-movflags", "+faststart", str(SALIDA)], check=True)
    d12 = dur_de(V10 / CLIPS[0]) + dur_de(V10 / CLIPS[1]) - 1 / fps
    print(f"{SALIDA.name}: {dur_de(SALIDA):.2f} s a {fps:g} cuadros/s, {SALIDA.stat().st_size / 1e6:.1f} MB · el amanecer en la misma ventana va de {d12:.2f} s al final")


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

    d1, d2 = (dur_de(V10 / c) for c in CLIPS[:2])
    for c, t_in, t_out in ((CLIPS[0], d1 / 2, d1 / 2), (CLIPS[1], d2 - 0.1, d1 + d2 - 0.15)):
        print(f"{c} a {t_in:.1f} s\n  antes:   {resumen(cuadro(V10 / c, t_in))}\n  después: {resumen(cuadro(SALIDA, t_out))}")
    print(f"alba al final\n  después: {resumen(cuadro(SALIDA, dur_de(SALIDA) - 0.1))}")


if __name__ == "__main__":
    if "--mide" in sys.argv:
        mide()
    else:
        unir()
