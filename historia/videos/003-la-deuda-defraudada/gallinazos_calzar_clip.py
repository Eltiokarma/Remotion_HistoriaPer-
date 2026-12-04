"""Calza un clip generado a la readaptacion: el modelo reencuadra el primer cuadro unos pixeles;
se calcula el afin del cuadro 0 contra la imagen fija (ECC) y se aplica a todo el clip, que sale
a 30 fps (cuadros repetidos, sin interpolar: en linea de grabado la interpolacion deja fantasmas).
Los primeros 0,4 s funden desde la imagen fija para que el empalme con la transicion no salte.
Uso: python3 -I calzar_clip.py CLIP.mp4 READAPT_1080.png SALIDA.mp4"""
import cv2, numpy as np, sys, subprocess
clip, ref_p, out_p = sys.argv[1:4]
W, H, FPS = 1920, 1080, 30
ref = cv2.imread(ref_p)
cap = cv2.VideoCapture(clip); fps_in = cap.get(cv2.CAP_PROP_FPS)
fr = []
while True:
    ok, f = cap.read()
    if not ok: break
    fr.append(cv2.resize(f, (W, H), interpolation=cv2.INTER_LANCZOS4) if f.shape[:2] != (H, W) else f)
g = lambda im: cv2.GaussianBlur(cv2.cvtColor(im, cv2.COLOR_BGR2GRAY).astype(np.float32) / 255, (0, 0), 2)
A = np.eye(2, 3, dtype=np.float32)
cc, A = cv2.findTransformECC(g(ref), g(fr[0]), A, cv2.MOTION_AFFINE, (3, 300, 1e-7), None, 5)
print(f"{len(fr)} cuadros a {fps_in:.2f} fps; ECC {cc:.4f}; afin {A.tolist()}", file=sys.stderr)
n_out = int(round(len(fr) / fps_in * FPS))
proc = subprocess.Popen(["ffmpeg", "-loglevel", "error", "-y", "-f", "rawvideo", "-pix_fmt", "bgr24", "-s", f"{W}x{H}",
                         "-r", str(FPS), "-i", "-", "-c:v", "libx264", "-preset", "slow", "-crf", "16",
                         "-pix_fmt", "yuv420p", "-movflags", "+faststart", out_p], stdin=subprocess.PIPE)
FUNDE = int(0.4 * FPS)
for i in range(n_out):
    src = fr[min(len(fr) - 1, int(i * fps_in / FPS))]
    w = cv2.warpAffine(src, A, (W, H), flags=cv2.INTER_LANCZOS4 + cv2.WARP_INVERSE_MAP, borderMode=cv2.BORDER_REPLICATE)
    if i < FUNDE:
        k = i / FUNDE; k = k * k * (3 - 2 * k)
        w = cv2.addWeighted(ref, 1 - k, w, k, 0)
    proc.stdin.write(w.tobytes())
proc.stdin.close(); proc.wait()
