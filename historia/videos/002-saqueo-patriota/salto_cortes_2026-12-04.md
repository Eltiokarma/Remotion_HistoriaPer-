# Ep. 2 · Saltos de cuadro en los cortes (4 de diciembre de 2026)

Gerson, al ver la vista previa con la voz de Higgsfield: «el [corte] de 2:40 se siente gráficamente, no en el audio. Hay
como un salto de frames y eso sucede mucho en el video. La música parcha muy bien».

## Por qué la música sí parcha y la imagen no

`src/templates/VideoLargo.tsx` monta el **audio** de cada escena con cortes J/L (se adelanta 12 cuadros y se queda 15),
pero la **imagen** va con corte seco: la escena nueva empieza en su cuadro exacto. El riel disimula ese corte porque la
cámara de la escena siguiente arranca en la última pose de la anterior (`EP.cam` encadena `inicio`). Cuando esa
continuidad se rompe, el corte seco se ve como un salto.

## Lo que se midió

Método: cuadros sueltos alrededor de cada corte (`renderStill`, escala 0,5). Se calculan la diferencia media cuadro a
cuadro (a 160×90, sobre 255) y el desplazamiento por correlación de fase.

| Causa | Dónde | Medida |
|---|---|---|
| **1. Anticipación cortada al abrir la escena** | s02 (2:40), s05 (7:35), s07 (10:59) | La cámara salta unos 225 px a 1080p en el cuadro del corte |
| 2. La tapa del acta cruza el cuadro en unos 6 cuadros | 3:11, 5:10, 12:29 | Se lee como un salto, aunque es una barrida |
| 3. Corte seco de la tarjeta «SAQUEO PATRIOTA» al corcho | 4:31 | Corte de golpe, sin fundido |
| A propósito (declarados) | 10:16 (corte por coincidencia de forma), 12:02–12:03 (sorpresa del gato) | — |
| Pendiente de mirar | 12:36, dentro de s08 | Salto chico |

**Mecanismo de la causa 1.** Las tomas de viaje llevan `anticipa: 0.012`. En `src/direction/anim.ts`, `anticipa()` empieza
la preparación (retroceso) 0,4 s antes de `en`, y `Camara3D` usa `prep` = 0,4. Cuando la toma abre la escena, el motor
fija `en = max(0.05, …)`. La preparación tendría que haber empezado 0,35 s antes del inicio de la escena, que no existe.
Por eso, en el cuadro 0 la cámara ya está retrocediendo: es un 0,96 % del ancho del riel (23 368 px), unos 225 px.

## Arreglo provisional, en los datos del episodio (aplicado)

En `animatic_construir.py`, antes de construir las escenas, se quita `anticipa` a toda toma con `en` menor que 0,45 s.
Queda anotada en su `motivo` como «sin anticipación: abre la escena». No se tocó el motor.

Resultado, medido en el corte (cuadro anterior → primer cuadro de la escena):

| Corte | Diferencia media | Desplazamiento |
|---|---|---|
| s02 (4811 → 4812) | 0,03 | 0 px |
| s05 (13663 → 13664) | 5,9 (Riva-Agüero pasa a gris de acusado, a propósito) | 0 px |
| s07 (19781 → 19782) | 0,29 | 0 px |

Los movimientos fuertes de 3 a 6 cuadros después del corte, en s05 y s07, son la cámara que arranca, no un salto.

## Para la sesión del motor (no se toca desde aquí)

1. **`anticipa` con `en` menor que `prep`:** el motor debería recortar la preparación al tiempo que hay (o anularla) y
   avisar. Hoy deja la cámara a mitad de su retroceso en el cuadro 0. **El Ep. 1 probablemente tiene el mismo salto**
   en toda escena que abre con un viaje anticipado. Conviene buscarlo con la misma medida.
2. **La barrida de la tapa del acta** (componente del acta en `src/`): que dure unos 12–15 cuadros con peso `pesado`, o
   que deje estela. En 6 cuadros se ve como un corte.
3. **Palabra clave → corcho** (4:31): un fundido corto (6–8 cuadros) o un corte por luz en lugar del corte seco. Puede
   ser una opción `transicion_salida` de la tarjeta.

En los tres casos decide Gerson y lo hace la sesión del motor.
