"""Puente al motor compartido (`historia/scripts/riel_motor.py`, desde el 2 de diciembre de 2026): ayudas del animatic A4 del Ep. 1 (la línea de tiempo; DIRECCION_EXPEDIENTE §17–§19, muestra 20 B). Las usa `animatic_construir.py`.

Qué hace: lee `linea.json` y le pone la escala por tramo; convierte cada `ancla_voz` en segundos de la escena (marcas por
palabra de `voz_palabras.json`); guarda las piezas del tablero de todo el episodio (lo clavado queda); calcula flechas de borde
a borde; arma la cámara sola («cerca de lo que se nombra») y comprueba, con `expediente_lib.resolver_anclas`, que nada entre
antes de ser nombrado: si algo entra antes, el constructor termina con error y no escribe `escenas.json`.
"""
import sys
from pathlib import Path

AQUI = Path(__file__).resolve().parent
HIST = AQUI.parent.parent
sys.path.insert(0, str(HIST / "scripts"))
import riel_motor  # noqa: E402
from riel_motor import FALTAN, MARCO, PUB, X, borde, caja, encuadre, rec  # noqa: E402,F401


class Episodio(riel_motor.Episodio):
    def __init__(self, respiros, escalas, riel):
        super().__init__(AQUI, respiros, escalas, riel)
