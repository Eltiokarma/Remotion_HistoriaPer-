"""Transicion de 8 s: litografia de 1855 -> readaptacion. La tinta pinta de izquierda a derecha
(primero la linea, despues el color), mientras la camara empuja hasta que la litografia calza
con la readaptacion. Uso: python3 -I transicion.py ORIGINAL READAPT_1080 SALIDA.mp4 gallinazos_calce.json"""
import cv2, numpy as np, sys, subprocess
orig_p, adap_p, out_p = sys.argv[1:4]
W, H, FPS, DUR = 1920, 1080, 30, 8.0
N = int(FPS * DUR)
O = cv2.imread(orig_p, cv2.IMREAD_COLOR)
D = cv2.imread(adap_p, cv2.IMREAD_COLOR)
assert D.shape[:2] == (H, W)

# 1) Calce litografia -> readaptacion: afin de calce.py (SIFT + RANSAC + refinamiento ECC), en gallinazos_calce.json
import json; M1 = np.array(json.load(open(sys.argv[4]))["M"], np.float64)
oh, ow = O.shape[:2]; c = np.array([ow / 2, oh / 2])
c1 = M1[:, :2] @ c + M1[:, 2]; L1 = M1[:, :2]
# Encuadre inicial: la litografia entera, con su pie, sobre la mesa
s0 = (H - 70) / oh; th0 = 0.0; c0 = np.array([W / 2, H / 2])

L0 = np.eye(2) * s0
def afin(k):
    L = L0 + (L1 - L0) * k; cc = c0 + (c1 - c0) * k
    return np.hstack([L, (cc - L @ c)[:, None]])

def suave(x):  # peso "solemne": arranca y frena despacio
    x = np.clip(x, 0, 1); return x * x * x * (x * (6 * x - 15) + 10)

# Mesa tabaco con vineta
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
r = np.hypot((xx - W / 2) / (W / 2), (yy - H / 2) / (H / 2))
mesa = np.zeros((H, W, 3), np.float32); mesa[:] = (24, 32, 43)  # BGR ~ #2b2018
mesa *= (1.0 - 0.35 * np.clip(r - 0.4, 0, 1))[..., None]
# sombra de la hoja
sombra_base = np.zeros((oh, ow), np.float32) + 1

# Capa de linea: la tinta de la readaptacion sobre papel crema
Df = D.astype(np.float32)
papel = np.median(Df[40:200, 1300:1880].reshape(-1, 3), axis=0)
g = cv2.cvtColor(D, cv2.COLOR_BGR2GRAY).astype(np.float32) / 255
tinta = np.clip((0.80 - g) / 0.55, 0, 1) ** 1.1
sepia = np.array([30, 45, 70], np.float32)  # BGR tinta sepia oscura
lineas = papel[None, None] * (1 - tinta[..., None]) + sepia[None, None] * tinta[..., None]

# Borde del pincel: ondulacion lenta + trazos horizontales finos
rng = np.random.default_rng(1855)
def ruido(h, w, sh, sw):
    n = rng.standard_normal((sh, sw)).astype(np.float32)
    return cv2.resize(n, (w, h), interpolation=cv2.INTER_CUBIC)
borde = 70 * ruido(H, 1, 6, 1)[:, 0] + 28 * ruido(H, 1, 90, 1)[:, 0]
grano = 30 * ruido(H, W, 60, 24)
def mascara(frente, ancho=110):
    d = frente + borde[:, None] + grano - xx
    return np.clip(d / ancho + 0.5, 0, 1)[..., None]

Of = O.astype(np.float32)
proc = subprocess.Popen(["ffmpeg", "-loglevel", "error", "-y", "-f", "rawvideo", "-pix_fmt", "bgr24", "-s", f"{W}x{H}",
                         "-r", str(FPS), "-i", "-", "-c:v", "libx264", "-preset", "slow", "-crf", "16",
                         "-pix_fmt", "yuv420p", "-movflags", "+faststart", out_p], stdin=subprocess.PIPE)
for f in range(N):
    t = f / FPS
    k = suave((t - 1.2) / 3.0)                       # empuje 1,2 -> 4,2 s
    M = afin(k)
    hoja = cv2.warpAffine(Of, M, (W, H), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_CONSTANT)
    alfa = cv2.warpAffine(sombra_base, M, (W, H), flags=cv2.INTER_LINEAR)[..., None]
    som = cv2.GaussianBlur(cv2.warpAffine(sombra_base, M, (W, H)), (0, 0), 18)[..., None]
    base = (mesa * (1 - k) + papel[None, None] * k) * (1 - 0.55 * som * (1 - k))
    cuadro = base * (1 - alfa) + hoja * alfa
    fl = -300 + 2500 * suave((t - 2.8) / 3.4)          # la linea: 2,8 -> 6,2 s
    fc = -300 + 2500 * suave((t - 3.6) / 3.4)          # el color, 0,8 s detras: 3,6 -> 7,0 s
    ml, mc = mascara(fl), mascara(fc, 160)
    cuadro = cuadro * (1 - ml) + lineas * ml
    cuadro = cuadro * (1 - mc) + Df * mc
    proc.stdin.write(np.clip(cuadro, 0, 255).astype(np.uint8).tobytes())
proc.stdin.close(); proc.wait()
