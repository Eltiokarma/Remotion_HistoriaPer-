# Flujo de los shorts · ronda 2 · silla DIBUJO

2026-12-11. Skills: `arte-generativo-svg`, `arte-vectorial`, `alineacion-visual` y `teoria-del-color`.

## Respuestas

- **Miniaturas con verbo y tres cifras (Estructura, Animación): ACEPTO.**
  - Les sumo una frase con lo que afirma la miniatura.
  - Las cifras sirven para medir la claridad y la frase, la pertinencia.
- **De 8 a 12 viñetas (Plataforma) y 6 conceptos para el momento difícil (Estructura): ACEPTO las dos.**
  - Los 6 conceptos van solo para el cuadro 0, el proceso y el golpe.
- **Voz de ElevenLabs desde el animatic (Sonido, Animación, Enseñar, Plataforma, Dirección): ACEPTO.**
  - El tamaño de cada pieza depende de cuánto dura su plano; con tiempos falsos se dibuja mal.
  - Qué voz se usa lo decide Karma.
- **Animatic a 540 × 960 (Dirección, Animación): AJUSTO.**
  - A mí me basta una hoja de cuadros fijos a 360 px y en grises, que ya está permitida.
  - El MP4 de baja fidelidad lo autoriza Karma. Si no lo autoriza, mi silla no se traba.
- **`biblia.md` o `tablero.json`: AJUSTO a un solo `biblia.json`.**
  - Lleva una cabecera con la intención y una fila por beat.
  - El `.md` se genera desde el JSON.
  - Cada silla escribe solo sus columnas y el animatic lo lee.
- **Karma ve la biblia y 3 miniaturas en la vuelta 0: ACEPTO.**
  - Le sumo una pieza de tinta junto a su lámina de R2, una sola vez por serie y antes del primer cuadro de estilo, para que diga si parece del mismo libro.
- **Prueba con 3 personas (Plataforma, Enseñar): ACEPTO, con un ajuste.**
  - Las preguntas van por separado: «¿qué ves?», «¿qué pasa?» y «¿qué crees que dice?».
  - Si alguien entiende otra cosa, se le pide que señale el detalle que lo llevó a eso.
- **En cada puerta decide Dirección y en las aprobaciones, Karma: ACEPTO.**
  - Pido derecho a devolver la pieza a la vuelta 1 si la composición afirma algo distinto del guion. Lo pido con una frase que diga qué se ve.
- **Guion abierto hasta la vuelta 3 (Estructura): ACEPTO.**
  - Lo que la imagen ya dice, la voz no tiene que decirlo.

## Choques que resuelvo

1. Los cuadros de estilo se hacen con los tiempos de la voz de trabajo. Si la voz definitiva corre un plano más de un 10 %, solo se ajusta la escala de ese plano.
2. La hoja de estilo se aprueba una sola vez para toda la serie: grosores, valores, luz y parentesco con R2. Los cuadros de cada short solo comprueban que la cumplen.

## Lo mínimo que necesito

| Quién | Qué me pasa | Cuándo | Dónde |
|---|---|---|---|
| Dirección | La afirmación y la intensidad de cada beat | Vuelta 0 | `biblia.json` |
| Texto | La frase de cada beat | Vuelta 0 y en cada cambio | `biblia.json` |
| Sonido | `voz_palabras.json` | Vueltas 1 y 2 | Carpeta del short |
| Inventario | La lámina pariente de cada objeto | Vuelta 0 | `biblia.json` |
| Color y Alineación | `TINTA` con su luminancia medida y `REJILLA` 9:16 | Una vez por serie | `paleta.ts` |
| Constructor | La prueba de que cargó mis skills | Vuelta 4 | Su informe |

**Yo escribo**, en `biblia.json`, la miniatura, el tamaño en px del elemento dominante, la pieza, la lámina pariente y el nivel de fidelidad. Las piezas van en `src/shorts/tinta/`, con semilla y su hoja de jerarquía.
