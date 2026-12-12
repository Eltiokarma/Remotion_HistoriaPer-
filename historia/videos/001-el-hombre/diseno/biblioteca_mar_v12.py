"""El puente biblioteca → mar de s05, v12 (Gerson, 2026-12-12; retoque aprobado en fal.ai).

El mar que se ve desde el balcón del puente tiene el horizonte ~130 px más alto que el mar abierto, y la baranda terminaba
cortada contra el mar. Con la biblioteca (z −0,35) y el mar (z −0,8) con paralaje no hay junta fija que alinee los dos
horizontes, así que la junta se esconde: el balcón termina en un pilar de piedra en primer plano, y el mar abierto aparece
detrás de él (un objeto que tapa, no dos dibujos pegados).
El pilar sale de un retoque en fal.ai (nano-banana/edit, 2026-12-12: fal/biblioteca-mar-retoque.png, 1792 × 576, que cubre
el mundo x 1400–4700). Se toma solo el pilar (x 1607–1792 del retoque) y se pone con su borde derecho en el borde derecho del
puente (3992, justo fuera de la vista del mar en reposo); el resto del puente queda como en v11.
Uso: python3 videos/001-el-hombre/diseno/biblioteca_mar_v12.py
"""
from pathlib import Path
import numpy as np
from PIL import Image

PUB = Path(__file__).resolve().parents[3] / "public/videos/001-el-hombre/imagenes/higgsfield"
XC, W = 2960, 2600                         # el puente en el mundo
R0, R1 = 1400, 4700                        # lo que cubre el retoque
P0 = 1607                                  # el borde izquierdo del pilar en el retoque (su cornisa)
BORDE = 3992                               # el borde derecho del puente (BANDA de costuras_s05_s06.py: 4960 − 968)


def main():
    v11 = Image.open(PUB / "v11/puente-biblioteca-mar.png").convert("RGBA")
    k = v11.width / W                      # px del puente por px de mundo
    ux, uy = XC - W / 2, 540 - v11.height / k / 2
    ret = Image.open(PUB / "fal/biblioteca-mar-retoque.png").convert("RGB")
    q = ret.width / (R1 - R0)              # px del retoque por px de mundo
    pilar = ret.crop((P0, 0, ret.width, ret.height))
    pw = (ret.width - P0) / q              # ancho del pilar en el mundo
    x0 = BORDE - pw
    # el pilar en px del puente: alto = 1080 de mundo, desde y = 0 de mundo
    pp = pilar.resize((round(pw * k), round(1080 * k)), Image.LANCZOS)
    P = np.asarray(pp).astype(np.float32)
    top = round((0 - uy) * k)
    alto = v11.height
    col = np.zeros((alto, P.shape[1], 3), np.float32)
    col[top:top + P.shape[0]] = P[:max(0, min(P.shape[0], alto - top))]
    col[:top] = P[0]; col[top + P.shape[0]:] = P[-1]    # más allá del cuadro: la última fila (nunca se ve)
    # la cara de la derecha, un poco en sombra: se lee como la esquina del pilar y no como un corte
    sombra = np.clip((np.arange(P.shape[1]) - (P.shape[1] - 24)) / 24, 0, 1) * 0.25
    col *= (1 - sombra)[None, :, None]
    U = np.asarray(v11).astype(np.float32)
    c0 = round((x0 - ux) * k)
    c1 = min(c0 + P.shape[1], U.shape[1])
    U[:, c0:c1, :3] = col[:, :c1 - c0]
    U[:, c0:c1, 3] = 255
    U[:, c1:, 3] = 0                       # del pilar a la derecha, nada: detrás está el mar abierto
    (PUB / "v12").mkdir(exist_ok=True)
    Image.fromarray(U.round().astype(np.uint8), "RGBA").save(PUB / "v12/puente-biblioteca-mar.png", optimize=True)
    print(f"pilar de {pw:.0f} px de mundo, de x {x0:.0f} a {BORDE}")


if __name__ == "__main__":
    main()
