# Miniaturas · Prólogo · 1 de diciembre de 2026

Pedido de Gerson (2026-12-01): miniaturas de YouTube hechas con Higgsfield para la prueba A/B que recomienda
`auditoria_youtube_2026-12-01.md` (§2): **título B contra título C**, cada uno con su miniatura. El fondo lo
generó Higgsfield (`gpt_image_2_6`, 16:9, sin texto); el medallón, la ficha y las palabras se compusieron
después con PIL (fuentes del repo: Oswald e IBM Plex Mono SemiBold). Paleta del video: fondo `#1c1b19`,
papel `#ede4d3`, rojo `#b3261e`.

Archivos en `historia/public/videos/001-el-hombre/imagenes/miniaturas/` (fuera de git, como el resto de
`imagenes/`; subirlos a R2 cuando Gerson lo decida):

| Archivo | Qué es |
|---|---|
| `miniatura-a.png` | Final 1280×720 para el título B, con el medallón redibujado de Quiroz (`medallon-quiroz-b.png`) |
| `miniatura-a-silueta.png` | La misma, con `medallon-silueta-historiador.png` en lugar de la cara (ver «Bloqueo») |
| `miniatura-b.png` | Final 1280×720 para el título C |
| `hf-a-monedas-v2.png`, `hf-b-banda-vacia-v2.png` | Fondos de Higgsfield usados |
| `hf-a-monedas.png`, `hf-b-franja.png` | Primeros intentos descartados (ver abajo) |

## Miniatura A · para «¿Cuánto le costó la corrupción al Perú? Un historiador lo calculó»

- **Idea única:** diez monedas de plata en fila sobre la mesa; seis enteras, la séptima a medio teñir de rojo y
  tres rojas cayéndose del borde. Es la cifra del gancho (3 o 4 de cada 10) convertida en imagen: responde
  «cuánto» sin escribir un número, y el rojo es la culpa (CLAUDE §1.3).
- **Persona:** el medallón de Quiroz a la izquierda, pequeño, para el «un historiador».
- **Texto:** la ficha a máquina de la serie, `■ PERÚ · 1820–2000`. No repite el título; acota el periodo, que el
  título no dice. No dice «desde la colonia» (pendiente del cuadro 1.2, auditoría §2).
- **Qué promete:** una cifra visible y quién la calculó. El video la da en 0:00–0:15.
- **Rigor:** son exactamente 10 monedas (6 + 1 media + 3). El primer intento (`hf-a-monedas.png`,
  job `568f7571-3f8f-4047-8bb5-089838153a27`) tenía 11 y se descartó.
- **Generación usada:** job `fcf5311f-c77c-4d84-a73a-68f316a25e5c`.
- **Referencias de estilo subidas:** `005-…/obj-plata-pina.png` (media `352de3b6-8806-408f-a896-579ae6e4efa6`) y
  `obj-pruebas-imprenta.png` (media `cfcedae2-f577-4d1e-b25c-87398c987abc`).

## Miniatura B · para «Casi dos siglos de corrupción en el Perú, y ninguna época fue baja»

- **Idea única:** el gráfico de la ESC 7 en papel: una línea escalonada que sube y baja sobre las bandas ocre y
  roja, y abajo una banda ancha **vacía**, punteada, que la línea nunca toca. En la banda vacía, **«NI UNA»** en
  rojo de corrector.
- **Qué promete:** un hallazgo («nunca fue baja»). El video lo da en 5:37–5:45, con la cautela de «estimados
  preliminares» a las 6:11.
- **Rigor:** el gráfico es **cualitativo**: la línea es dibujo, no los datos de Quiroz (los cuadros A.4 y A.6 están
  en el gráfico del video). No tiene ejes ni cifras, así que no se puede leer un valor de ella. Si se quiere
  exactitud, se puede reemplazar la línea por la serie real de `escenas.json` (s08) antes de publicar.
- **Primer intento descartado:** `hf-b-franja.png` (job `16fe0380-53be-4987-a3c8-a67dbdae9d10`), una tira de 18
  celdas alternadas ocre y rojo: se leía como código de barras y no mostraba que «baja» falta.
- **Generación usada:** job `ec7789f9-f6d1-4378-8af7-af6964356dcb`. Referencia: `obj-pruebas-imprenta.png`.
- **Riesgo a mirar:** rojo arriba y amarillo al medio pueden recordar la bandera de España. Preguntar a alguien
  del público qué ve antes de publicar.

## Bloqueo

La auditoría (§1, punto 3) dice que el medallón de Quiroz **bloquea la publicación** hasta anotar en
`fuentes.md` (l. 130) quién tomó la foto original y con qué permiso. Mientras siga `[VERIFICAR]`, se publica
`miniatura-a-silueta.png`. A tamaño de teléfono se lee casi igual: la idea la cargan las monedas, no la cara.

## Qué probar en A/B

- Prueba nativa de Studio: **A (título B + `miniatura-a`) contra B (título C + `miniatura-b`)**. Son ideas realmente
  distintas: una cifra contra un hallazgo, una pregunta contra una afirmación, mesa oscura contra papel claro.
- Gana la que da más **tiempo de reproducción**, no la de más CTR; dura hasta 2 semanas y puede terminar sin ganador.
- Predicción anotada (auditoría §2): A, más CTR y más abandono después de 0:25; B, más satisfacción al terminar.
- No tocar título ni miniatura a mano durante la prueba (la detiene).
- Si no hay funciones avanzadas o hay pocas impresiones, la auditoría pide publicar con el título A («El historiador
  que le sacó la cuenta a la corrupción del Perú»). Para ese título sirve `miniatura-a` (la medición y quien la hizo).

## Comprobación de legibilidad

Vista a 320×180 junto a tres miniaturas simuladas en gris (solo para revisión, no se guardó en el repo). A: las
monedas rojas y la ficha se leen; la ficha se agrandó a 54 px después de esa prueba. B: «NI UNA» se lee primero y la
banda vacía se entiende sin texto.
