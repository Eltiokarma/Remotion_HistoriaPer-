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

v22 (Gerson, 2026-12-15: «hazlo con las imágenes, sin gastar»; el clip puente de fal de v21 se descartó): el paso del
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
import math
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
FUNDE = 1.0  # segundos de fundido entre el acercamiento y la ventana del amanecer
LENTO = 0.85  # velocidad del clip 3
TRANS = 2.0  # v22: segundos del cruce del acercamiento al amanecer
SOSTIENE = 0.5  # v22: el último cuadro del acercamiento se sostiene este tiempo (el cruce termina 0,5 s después que el de v20)
DESENFOQUE = 9.0  # v22: radio gaussiano máximo (px a 1920) a mitad del cruce
EMPUJE = 1.06  # v22: escala máxima del empuje de cámara durante el cruce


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


def transicion(ab, c, n, carpeta):
    """Los `n` cuadros del cruce: los últimos `n` de `ab` (acercamiento) sobre los primeros `n` de `c` (amanecer)."""
    import numpy as np
    from PIL import Image, ImageFilter

    def cuadros(video, desde_final):
        d = carpeta / video.stem
        d.mkdir(parents=True, exist_ok=True)
        pos = ["-sseof", f"-{n / 24 + 0.02:.3f}"] if desde_final else []
        subprocess.run(["ffmpeg", "-y", "-v", "error", *pos, "-i", str(video), "-frames:v", str(n) if not desde_final else "9999", str(d / "%04d.png")], check=True)
        f = sorted(d.glob("*.png"))
        return f[-n:] if desde_final else f[:n]

    fa, fc = cuadros(ab, True), cuadros(c, False)
    assert len(fa) == n and len(fc) == n, (len(fa), len(fc))
    lin = lambda a: np.where(a <= 0.04045, a / 12.92, ((a + 0.055) / 1.055) ** 2.4)  # noqa: E731
    cod = lambda a: np.where(a <= 0.0031308, 12.92 * a, 1.055 * np.clip(a, 0, 1) ** (1 / 2.4) - 0.055)  # noqa: E731

    def preparar(p, escala, radio):
        im = Image.open(p).convert("RGB")
        if escala > 1.0005:
            w, h = im.size
            W, H = round(w * escala), round(h * escala)
            im = im.resize((W, H), Image.LANCZOS).crop(((W - w) // 2, (H - h) // 2, (W - w) // 2 + w, (H - h) // 2 + h))
        if radio > 0.05:
            im = im.filter(ImageFilter.GaussianBlur(radio))
        return lin(np.asarray(im, dtype=np.float64) / 255)

    salida = carpeta / "cruce"
    salida.mkdir(exist_ok=True)
    for k in range(n):
        t = k / (n - 1)
        m = t * t * (3 - 2 * t)  # curva suave: arranca y llega sin golpe
        radio = DESENFOQUE * math.sin(math.pi * t)
        a = preparar(fa[k], 1 + (EMPUJE - 1) * t, radio)        # el acercamiento sigue empujando
        b = preparar(fc[k], EMPUJE - (EMPUJE - 1) * t, radio)   # el amanecer llega empujado y se asienta
        Image.fromarray((cod(a * (1 - m) + b * m) * 255 + 0.5).astype(np.uint8)).save(salida / f"{k:04d}.png")
    return salida


def unir():
    import tempfile

    faltan = [c for c in CLIPS if not (V10 / c).exists()]
    if faltan:
        sys.exit(f"faltan clips (bajar de R2 con `node scripts/recursos.mjs bajar --video 001-el-hombre`): {faltan}")
    fps = fps_de(V10 / CLIPS[0])
    n = round(TRANS * fps)
    base = f"fps={fps},scale=1920:1080:flags=lanczos,setsar=1"
    sin_perdida = ["-c:v", "libx264", "-qp", "0", "-preset", "ultrafast", "-pix_fmt", "yuv444p"]
    with tempfile.TemporaryDirectory() as tmp:
        tmp = Path(tmp)
        ab, c = tmp / "ab.mp4", tmp / "c.mp4"
        # el acercamiento: clip 1 + clip 2 encadenados (el primer cuadro del 2 repite el último del 1) y su último cuadro sostenido
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(V10 / CLIPS[0]), "-i", str(V10 / CLIPS[1]), "-filter_complex",
                        f"[0:v]setpts=PTS-STARTPTS,{base}[a];[1:v]trim=start_frame=1,setpts=PTS-STARTPTS,{base}[b];"
                        f"[a][b]concat=n=2:v=1:a=0,tpad=stop_mode=clone:stop_duration={SOSTIENE}[v]", "-map", "[v]", *sin_perdida, str(ab)], check=True)
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(V10 / CLIPS[2]), "-vf", f"setpts={1 / LENTO:.4f}*(PTS-STARTPTS),{base}",
                        *sin_perdida, str(c)], check=True)
        cruce = transicion(ab, c, n, tmp)
        n_ab = int(subprocess.run(["ffprobe", "-v", "error", "-count_frames", "-select_streams", "v:0", "-show_entries", "stream=nb_read_frames",
                                   "-of", "csv=p=0", str(ab)], capture_output=True, text=True, check=True).stdout)
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(ab), "-framerate", str(fps), "-i", str(cruce / "%04d.png"), "-i", str(c),
                        "-filter_complex",
                        f"[0:v]trim=end_frame={n_ab - n},setpts=PTS-STARTPTS,format=yuv444p[x];[1:v]setpts=PTS-STARTPTS,format=yuv444p[y];"
                        f"[2:v]trim=start_frame={n},setpts=PTS-STARTPTS,format=yuv444p[z];[x][y][z]concat=n=3:v=1:a=0,{GRADO},format=yuv420p[v]",
                        "-map", "[v]", "-an", "-c:v", "libx264", "-crf", "21", "-preset", "medium", "-movflags", "+faststart", str(SALIDA)], check=True)
        fin = (n_ab) / fps
    print(f"{SALIDA.name}: {dur_de(SALIDA):.2f} s a {fps:g} cuadros/s, {SALIDA.stat().st_size / 1e6:.1f} MB · el cruce al amanecer va de {fin - TRANS:.2f} a {fin:.2f} s")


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
    for c, t_in, t_out in ((CLIPS[0], d1 / 2, d1 / 2), (CLIPS[2], d3 * 0.2, d1 + d2 + SOSTIENE + d3 * 0.2 / LENTO - TRANS), (CLIPS[2], d3 * 0.9, d1 + d2 + SOSTIENE + d3 * 0.9 / LENTO - TRANS)):
        print(f"{c} a {t_in:.1f} s\n  antes:   {resumen(cuadro(V10 / c, t_in))}\n  después: {resumen(cuadro(SALIDA, t_out))}")


if __name__ == "__main__":
    if "--mide" in sys.argv:
        mide()
    else:
        unir()
