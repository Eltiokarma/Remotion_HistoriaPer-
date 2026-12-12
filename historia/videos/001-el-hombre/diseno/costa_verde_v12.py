"""El puente Miraflores → Costa Verde → piscina de s02, v12 (Gerson, 2026-12-12: «el acantilado sale dos veces»; aprobó el
retoque en fal.ai).

v11 cortaba por la costura más barata, pero las dos imágenes dibujan costas distintas: el malecón deja el acantilado lejos y
la Costa Verde lo trae cerca, así que en el paneo el acantilado salía dos veces y la playa quedaba como una culebra. Aquí:
1. se compone el tramo tal como se ve en reposo (malecón v11, Costa Verde v11, la piscina y su cielo), mundo x 4480–6400;
2. ese montaje se retocó en fal.ai (nano-banana/edit, 2026-12-12): «une las dos juntas en un solo dibujo»; el resultado
   (1344 × 768) está en fal/costa-verde-retoque.png (R2);
3. del retoque se toma solo la franja de la junta (x 4740–5300 de mundo), con su color igualado al de los vecinos y bordes
   suaves; todo lo demás queda con los píxeles originales.
4. la piscina se extendió a la izquierda en fal.ai (bria/expand, 2026-12-12; fal/piscina-expand.png): la tribuna termina en
   un muro de concreto. v12/piscina-recinto-ext.png = 510 px de mundo nuevos (x 5430–5940) + la piscina original, con su
   cielo transparente desde donde empieza el cielo vivo (el lugar, 5960); el puente llega hasta la esquina del muro (5440)
   con borde duro, y en el cielo con una rampa de 120 px.
La piscina pasa a z = 0 en s02 (sin paralaje): con paralaje se corría por debajo del puente y ninguna junta quedaba fija.
Salida: v12/puente-costa-verde.png (mismo lugar y ancho que el de v11: x 4300–6900) y v12/piscina-recinto-ext.png.
Uso: python3 videos/001-el-hombre/diseno/costa_verde_v12.py
"""
import sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter

sys.path.insert(0, str(Path(__file__).resolve().parent))
from costuras_s02 import PUB, carga, compone  # noqa: E402

X0, W, Y0, H = 4300, 2600, -17, 1114                    # el puente de v11: centro 5600, 2600 de ancho, 2688 × 1152 px
RX0, RX1 = 4480, 6400                                   # lo que se mandó a retocar (1920 × 1080 de mundo)
A0, A1, RAMPA = 4740, 5300, 60                          # la junta que se toma del retoque
OP0, OP1 = 4480, 5440                                   # opaco: de donde el malecón ya cubre hasta la esquina del muro
EXT, KP = 640, 2560 / 2040                              # la extensión: px nuevos a la izquierda; px de la piscina por px de mundo
CIELO_Y = 200                                           # por encima (mundo), cielo: ahí la junta con la extensión va en rampa


def piscina_ext():
    """La piscina con su extensión: RGB de bria a la izquierda, el original (sobre su cielo) a la derecha; alfa 1 hasta que
    empieza el cielo vivo del lugar y después el del original."""
    ori = Image.open(PUB / "capas/piscina-recinto.png").convert("RGBA")
    cie = Image.open(PUB / "capas/cielo-lima.png").convert("RGBA")
    cw = round(2700 * KP); ch = round(cie.height * cw / cie.width)
    plano = Image.new("RGBA", ori.size)
    plano.alpha_composite(cie.resize((cw, ch), Image.LANCZOS), (round((ori.width - cw) / 2), round((ori.height - ch) / 2)))
    plano.alpha_composite(ori)
    bria = np.asarray(Image.open(PUB / "fal/piscina-expand.png").convert("RGB")).astype(np.float32)
    P = np.zeros_like(bria); P[:, EXT:] = np.asarray(plano)[..., :3]
    cols = np.arange(bria.shape[1])
    w = np.clip((cols - EXT) / 40, 0, 1)[None, :, None]                # 640 → 680: del retoque al original
    rgb = bria * (1 - w) + P * w
    a_ori = np.zeros(bria.shape[:2], np.float32); a_ori[:, EXT:] = np.asarray(ori)[..., 3] / 255
    lugar = EXT + round((5960 - 5940) * KP)                            # donde empieza el cielo vivo
    r = np.clip((cols - lugar - 10) / 50, 0, 1)[None, :]
    a = (1 - r) + r * a_ori
    Image.fromarray(np.dstack([rgb, a[..., None] * 255]).round().astype(np.uint8), "RGBA").save(PUB / "v12/piscina-recinto-ext.png", optimize=True)


def main():
    cie, pis = carga("capas/cielo-lima.png"), carga("capas/piscina-recinto.png")
    mir, cos = carga("v11/puente-miraflores.png"), carga("v11/puente-costa-verde.png")
    base = compone([(cie, 6960, 2700), (pis, 6960, 2040), (mir, 3960, 2600), (cos, 5600, 2600)], X0, Y0, W, H, 1.0)[..., :3]
    ret = Image.open(PUB / "fal/costa-verde-retoque.png").convert("RGB").resize((RX1 - RX0, 1080), Image.LANCZOS)
    ret = ret.filter(ImageFilter.UnsharpMask(radius=2, percent=60, threshold=2))
    R = base.copy()
    R[-Y0:-Y0 + 1080, RX0 - X0:RX1 - X0] = np.asarray(ret).astype(np.float32) / 255
    # el color del retoque, igualado por columnas vecinas de la junta (fuera de ella los dos deberían coincidir)
    vec = np.r_[A0 - 140:A0, A1:A1 + 140] - X0
    filas = slice(-Y0, -Y0 + 1080)
    g = base[filas][:, vec].reshape(-1, 3).mean(0) / np.maximum(R[filas][:, vec].reshape(-1, 3).mean(0), 1e-3)
    R = np.clip(R * g, 0, 1)
    xs = np.arange(W) + X0
    w = np.clip(np.minimum(xs - A0, A1 - xs) / RAMPA, 0, 1)
    w = (w * w * (3 - 2 * w))[None, :, None]
    w = np.broadcast_to(w, (H, W, 1)).copy()
    w[:-Y0], w[-Y0 + 1080:] = 0, 0                       # fuera del alto del retoque, el original
    out = base * (1 - w) + R * w
    der = np.where((np.arange(H) + Y0)[:, None] < CIELO_Y, np.clip((OP1 + 120 - xs[None, :]) / 120, 0, 1),
                   np.clip((OP1 + 6 - xs[None, :]) / 10, 0, 1))
    al = np.minimum(np.clip((xs - OP0) / 40, 0, 1)[None, :], der)
    rgba = np.dstack([out, al])
    (PUB / "v12").mkdir(exist_ok=True)
    Image.fromarray((rgba * 255).round().astype(np.uint8), "RGBA").save(PUB / "v12/puente-costa-verde.png", optimize=True)
    print("ganancia de color del retoque", np.round(g, 3))
    piscina_ext()


if __name__ == "__main__":
    main()
