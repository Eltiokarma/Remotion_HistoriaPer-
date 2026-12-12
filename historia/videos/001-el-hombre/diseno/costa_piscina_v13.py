"""La junta Costa Verde → piscina de s02, v13 (Gerson, 2026-12-12: «Sí, tápalas a mano», sin gastar créditos).

El puente de la Costa Verde (v12) termina en un borde vertical contra el muro de la piscina (mundo x ≈ 5435): con la cámara
en movimiento se leía como dos dibujos pegados. Igual que el pilar de piedra de s05, la junta se esconde con un objeto que
tapa: una columna de concreto en primer plano, del mismo concreto encofrado del muro de la piscina (se toma su textura de
v12/piscina-recinto-ext.png, sin generar nada). Cara de frente con la luz del muro, cara derecha en sombra, juntas de
vaciado horizontales y el trazo marrón de las ilustraciones en las aristas.
Uso: python3 videos/001-el-hombre/diseno/costa_piscina_v13.py
"""
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter

PUB = Path(__file__).resolve().parents[3] / "public/videos/001-el-hombre/imagenes/higgsfield"
ANCHO = 150                                # ancho de la columna en el mundo (px)
K = 3200 / 2550                            # px de imagen por px de mundo (los de la piscina)
TINTA = np.array([78, 56, 38], np.float32)  # el trazo de las ilustraciones


def main():
    pis = np.asarray(Image.open(PUB / "v12/piscina-recinto-ext.png").convert("RGB")).astype(np.float32)
    alto = pis.shape[0]
    fw = round(ANCHO * K)                  # 188 px de imagen
    lado = round(fw * 0.22)                # la cara derecha, en sombra
    frente = fw - lado
    tira = pis[300:880, 40:40 + frente]   # el concreto encofrado del muro izquierdo, bajo el cielo y sobre el piso
    # en altura: la tira y su espejo alternados (sin estirar la veta); cada empalme cae en una junta de vaciado
    reps = [tira if i % 2 == 0 else tira[::-1] for i in range(alto // tira.shape[0] + 1)]
    cara = np.concatenate(reps)[:alto]
    lateral = np.asarray(Image.fromarray(cara[:, :lado].astype(np.uint8)).transpose(Image.FLIP_LEFT_RIGHT)).astype(np.float32)
    col = np.concatenate([cara, lateral * 0.68], axis=1)
    # luz: un poco más clara arriba, como el muro; la arista de la izquierda, apenas más oscura (volumen)
    y = np.linspace(1.04, 0.95, alto)[:, None, None]
    x = np.ones(fw); x[:14] = np.linspace(0.85, 1, 14)
    col *= y * x[None, :, None]
    # juntas de vaciado (sombra fina y luz debajo), una por empalme de la tira
    for j in range(tira.shape[0], alto, tira.shape[0]):
        col[j - 2:j + 1] = col[j - 2:j + 1] * 0.55 + TINTA * 0.45
        col[j + 1:j + 4] *= 1.06
    # trazo en las aristas, con un temblor leve como el resto de la ilustración
    rng = np.random.default_rng(13)
    tiembla = np.convolve(rng.normal(0, 1, alto + 60), np.ones(60) / 60, "same")[30:30 + alto] * 3
    for xa in (0, frente, fw - 1):
        for r in range(alto):
            c = int(np.clip(xa + tiembla[r], 0, fw - 1))
            for d, a in ((-1, 0.5), (0, 0.85), (1, 0.5)):
                cc = c + d
                if 0 <= cc < fw:
                    col[r, cc] = col[r, cc] * (1 - a) + TINTA * a
    rgba = np.zeros((alto, fw, 4), np.uint8)
    rgba[..., :3] = np.clip(col, 0, 255).round()
    rgba[..., 3] = 255
    im = Image.fromarray(rgba, "RGBA")
    im.save(PUB / "v13/columna-costa-piscina.png", optimize=True)
    print(f"columna {fw} × {alto} px de imagen = {ANCHO} px de mundo")


if __name__ == "__main__":
    main()
