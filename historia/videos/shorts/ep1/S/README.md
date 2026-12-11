# Vuelta S · Hoja de estilo de tinta (shorts del Ep. 1)

Silla DIBUJO, con Color y Alineación, 2026-12-11. Lo pide `FLUJO_SHORTS.md` §2: se hace una vez por serie, y Karma decide si la tinta «es del mismo libro» que las láminas.

| Archivo | Qué muestra |
|---|---|
| `hoja_1_carta.jpg` | Valores, grosores, la rejilla 9:16, la luz con la sombra de contacto y la pluma |
| `hoja_2_pina.jpg` | La piña: lámina de R2 junto a la de tinta, en color, en grises y a 153 px |
| `hoja_3_mapa.jpg` | El Perú de 1750: lámina de R2 junto a la de tinta, en color, en grises y a 153 px |

Son stills de 1080×1920 (`hoja-tinta-1..3` en `src/Root.tsx`, carpeta shorts), exportados a JPG con calidad 85. Pesan entre 190 y 250 KB cada uno.

## Código

- `src/shorts/tinta/estilo.ts` define las constantes:
  - `TINTA`: los valores y el rojo.
  - `GROSOR`, `LUZ` y `PLUMA`.
  - `REJILLA`: área segura, columnas, tercios, bandas, separaciones, cuerpos de letra y escala mínima.
  - `gris()` y `contraste()`.
- `src/shorts/tinta/Pluma.tsx` tiene las herramientas de dibujo:
  - Curvas cerradas, remuestreo y punto dentro del polígono.
  - `DefsPluma`: el `FiltroTinta` de `svg.tsx` con fuerza 2,2, más el desenfoque del contacto.
  - `SombraContacto`.
- `src/shorts/tinta/piezas/PinaTinta.tsx`: `<PinaTinta id ancho semilla />`.
- `src/shorts/tinta/piezas/MapaTinta.tsx`: `<MapaTinta id w h encuadre lugares />`, con la costa de Natural Earth 1:10m (`world-atlas/land-10m.json`).
- `src/shorts/tinta/HojaEstilo.tsx` arma las tres hojas.
- `paleta.ts` no se tocó: lo siguen usando S06 v2 y v3. Las piezas nuevas importan de `estilo.ts`.

## Decisiones

**Valores.** Se midió el contraste WCAG contra el papel entregado, #E0D7C7:

| Nombre | Hex | Gris | Contraste |
|---|---|---|---|
| papel | #E0D7C7 | 216 | 1,00 |
| luz | #F1E9DA | 234 | 1,18 |
| medio | #B49B80 | 159 | 1,85 |
| sombra | #6B5646 | 90 | 4,83 |
| tinta | #2A231C | 36 | 10,85 |
| rojo | #B3261E | 93 | 4,58 |

- Luz, medio y sombra son los tres valores del dibujo. La tinta es la línea.
- La luz está por encima del papel: así el objeto se despega del fondo sin necesitar contorno.

**El rojo único.** En grises, el rojo (93) cae casi en la sombra (90). Por eso:
- nunca va pegado a la sombra;
- siempre lleva una forma que lo nombra (el disco con anillo de la ciudad principal).

En el mapa marca solo Huancavelica.

**Tres grosores.**
- Silueta de 8: 6 del lado de la luz y 10 del de la sombra. Es un trazo de 6 más uno de 14 enmascarado hacia abajo a la derecha y recortado hacia adentro.
- Arista de 4.
- Achurado de 2,5.

Siguen el estándar mínimo de `ep1/auditoria/S06v3_svg.md`.

**Una luz.**
- Viene de arriba a la izquierda, como en los grabados de R2.
- La sombra de contacto es una elipse desenfocada (desenfoque 9, alfa 0,5) corrida un 6 % hacia la derecha. Ancla el objeto a la mesa.
- Entre valores, aguada: capas desenfocadas recortadas a la silueta, en vez de bandas duras, que se leían como queso.

**Pluma.**
- Es `FiltroTinta` a fuerza 2,2, dentro del rango 1,5–3 del estándar.
- Se aplica al grupo del dibujo, nunca a los rótulos.

**Rejilla.** Copiada de `ep1/auditoria/S06v3_alineacion_color.md` §6:
- Área segura: x 96–936, y 216–1500. Eje en x 516.
- Cuatro columnas de 192 y tercios en y 644 y 1072.
- Mundo: y 480–1296. Subtítulo: y 1320–1480.
- Separaciones: ≤ 16 dentro de un grupo, ≥ 48 entre grupos.
- Cuerpos de letra: 64, 56, 40 y 36.
- Escala mínima del objeto: 350 en primer plano y 120 en plano general.

## Las piezas y su parentesco con R2

**Piña.** De la lámina `pina-esponjosa.png` toma:
- la silueta de cono abultado;
- la luz;
- los poros con distribución Pareto, con labio de luz;
- una textura vermiculada en lugar de puntos.

La semilla por defecto es 61.

Mi lectura es que **todavía se nota el cambio de mano**. La tinta tiene un contorno grueso y un contraste de sombra fuerte; la lámina es de línea fina y valor alto y parejo. A 153 px las dos se reconocen como la misma piña, pero no como el mismo grabado.

Si Karma quiere acercarlas:
- bajar la silueta a 4/6;
- aclarar la sombra hacia el medio;
- redondear más el ápice.

Son tres hipótesis para probar de a una, no aplicadas.

**Mapa.** De `mapa-virreinato-peru.jpg` toma:
- el mar achurado en horizontal;
- las líneas de agua, dos anillos en sombra a 12 y 23 px de la costa;
- el borde costero oscuro, con una banda interior de medio.

Lima va en tinta y Huancavelica en rojo. El parentesco se ve en el mar y la costa; la tierra queda vacía (ver rigor).

## Rigor del mapa

- Costa de Natural Earth (dominio público), con atribución en la pieza: «Costa: Natural Earth (dominio público) / Posiciones orientativas».
- **Sin cordillera ni fronteras.** La cordillera de la lámina la inventó el modelo (ARB2-5) y no se copia.
- La lámina es equirrectangular y la tinta Mercator: a esta latitud difieren cerca de un 3 % en alto. Las dos no salen juntas en un short, porque tinta y lámina nunca se superponen.
- Encuadre: lon −82,5…−69,5, lat −20…−4.

## Iteraciones y lecciones

1. Piña v1: se leía como cuña de queso. La silueta era recta, los valores en bandas duras, una franja de base parecía un plato y el punteado salía de pimienta. Se corrigió en ese orden:
   - silueta convexa de campana;
   - aguada desenfocada;
   - textura vermiculada;
   - más poros;
   - golpes del contorno con amplitud 0,06 y 64 nodos suavizados (1,2,1). Con 0,11 salían abolladuras.
2. Mapa v1: la tierra rellenaba toda la caja. d3 recorta mal el MultiPolygon de 10m cuando incluye polígonos lejanos y queda un relleno invertido. Se filtran los polígonos que caen a ±6° del encuadre antes de `geoPath`.
3. Mapa: las líneas de agua en medio se perdían contra el achurado. Pasaron a sombra.
4. La atribución dejaba ver el achurado entre palabras, porque el halo de `paint-order` no cubre los espacios. Ahora lleva una placa de papel debajo.
5. La hoja 1 tenía textos encimados (nota de grosor partida en dos líneas, título de luz sobre la rejilla). Se acortaron textos y se movió la nota de la luz.

## Pendiente para Karma

- Veredicto «mismo libro» en las dos piezas. Para la piña propongo probar las tres hipótesis de arriba.
- Decidir si la tierra del mapa lleva alguna textura de papel (no relieve).

## Comandos

```bash
cd historia
source /tmp/claude-0/s/461211486849/scratchpad/env.sh
npx remotion still src/index.ts hoja-tinta-1 out.png --browser-executable=$REMOTION_BROWSER   # también 2 y 3
npx tsc --noEmit     # verde
npm run reglas       # verde: 213 archivos sin violaciones
```

No se renderizó video, no se usó git y no se tocó el roadmap. Los tiempos no se midieron (`null`).

## Gate de la Vuelta S: aprobado por Karma (2026-12-11)

> «Estoy conforme. Sobre la hoja de estilo de tinta. No hay problema sobre la piña. Es un buen dibujo. Se puede alternar
> como dices, pero el dibujo está muy bien y yo lo apruebo.»

- La hoja de estilo queda congelada para la serie del Ep. 1: carta, piña y mapa de 1750.
- La piña de tinta y la lámina de R2 se pueden alternar en un mismo short.
- Los 3 ajustes de la piña que no se probaron quedan descartados: no hace falta otra vuelta.
