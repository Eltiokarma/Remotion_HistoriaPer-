# Color en interfaz

Leer antes de crear o corregir una paleta, un tema oscuro, estados de control o colores de gráfico. Cifras medidas sobre los 104–105 pares texto/fondo y control/fondo extraídos del DOM renderizado de un panel real, en claro y oscuro (laboratorio de color, 2026-11). `scripts/color.js` tiene OKLCH↔sRGB con recorte de gama, WCAG 2, APCA, ΔE OK y simulación de daltonismo (Machado 2009).

## La regla que más rinde: L por oficio

En OKLCH, la L sola predice el contraste WCAG casi sin importar el matiz (con C ≤ 0,14). Reparte L por oficio, no por número de tono:

| Oficio | Sobre blanco | Sobre superficie oscura (L ≈ 0,2) |
|---|---|---|
| Texto, enlaces, relleno con texto blanco encima (4,5:1) | L ≤ 0,55 | texto de cuerpo L ≥ 0,85; metadatos cortos desde L 0,70 (4,5:1 WCAG desde L 0,605) |
| Bordes de campo, anillo de foco, marcas de gráfico (3:1) | L ≤ 0,64 | L ≥ 0,55 |
| Fondos suaves (insignias, selección, aviso) | L ≥ 0,95 | L ≈ 0,28, C 0,045 |

- Límites medidos para 4,5:1 sobre blanco: L 0,58 (matices 27, 45, 300), 0,57 (75), 0,565 (250), 0,555 (200), 0,55 (150). Para 3:1: L 0,64 en todos.
- La lectura natural del skill viejo (nueve tonos con L uniforme y «el color» en el tono central, L 0,61) dejó 21 de 104 pares en falla: texto blanco sobre el primario 3,96:1, insignias 3,20–3,46:1, texto terciario 3,81:1, bordes de campo 2,02:1. A la vista se veía bien. Con la regla de L: 0 fallos.
- El nombre de un color no dice su claridad: el «amarillo» de aviso necesitó L 0,48 (un ocre, `#7e5400`) para llegar a 4,5:1 como texto.

## Neutros teñidos

- C 0,01 en texto, bordes y en todo el tema oscuro; C 0,005 en superficies claras grandes (L ≥ 0,9). Nunca más de 0,02.
- Con un primario de h 0–60 (rojos, terracotas), un fondo claro con C 0,01 se ve rosado: bájalo a C 0,005 o tíñelo hacia h ≈ 75, que se ve como papel. Comprobado con h 45; el resto del rango es hipótesis.
- A L 0,97 la gama sRGB no admite más de C 0,016 con h 45: pedir 0,02 o 0,04 da el mismo color. Anota en el token cuándo se recortó.
- En oscuro, C 0,02 ya se ve chocolate.

## Primario frente a semánticos

El matiz del dominio cae a menudo cerca de un semántico: terracota junto al rojo de error, verde de marca junto al de éxito. Si están a menos de 30° de matiz, sepáralos por L: ΔL ≥ 0,10 y ΔE OK ≥ 0,10, también al simular deuteranopía. Medido: terracota h 45 y error h 27 a la misma L quedaban a ΔE 0,040 (botones «Reservar» y «Cancelar» del mismo color a la vista). Con el destructivo en L 0,40 (claro) y 0,62 (oscuro): 0,111 normal, 0,100 deuteranopía, 0,129 protanopía. El rótulo sigue siendo la señal principal.

## Estados de un control

| Estado | Regla |
|---|---|
| Hover | ΔL 0,05 del reposo, C fija. En claro oscurece; en oscuro aclara |
| Presionado y ocupado | ΔL 0,10 del reposo, sin pasar de L 0,85 en oscuro (más arriba se recorta a un pastel y pierde el matiz). «Ocupado» usa el tono de presionado, nunca el de hover |
| Foco | Anillo de 2 px separado 2 px, ver `flujos-y-feedback.md` |
| Deshabilitado | Relleno neutro (no el primario con opacidad), texto entre 2,5 y 3:1 sobre ese relleno, sin borde ni sombra, mismo tamaño y rótulo |

- ΔL 0,03 desaparece en grises (Δluma 8/255); 0,05 se distingue (13–15/255); 0,08 sin duda, pero el presionado en oscuro se recorta.
- La opacidad mezcla con lo que haya debajo: en oscuro, el primario al 40 % se ve marrón y parece otro botón.
- Los umbrales de ΔL se juzgaron en capturas lado a lado, no en el tiempo real de un hover: hipótesis para la percepción. Lo mismo el umbral de series ΔE 0,10.

## Tema oscuro: se reconstruye, nunca se invierte

- Invertir L hizo fallar 55 de 104 pares; fondo, tarjeta y capa elevada colapsaron a `#000` y la elevación se invirtió.
- Reconstruido pasa los 105 pares:
  - superficies en L 0,17 / 0,21 / 0,26, más claras cuanto más elevadas;
  - texto principal L 0,94, cuerpo secundario L 0,85, metadatos cortos L 0,72 (el laboratorio usó 0,80 para el secundario: pasa WCAG 9,5:1 pero da Lc −66 en APCA);
  - primario con C × 0,8 y L ≈ 0,72, con texto oscuro encima;
  - fondos semánticos en L 0,28, C 0,045.
- Un tema, salvo que el proyecto ya tenga dos o el encargo pida respetar `prefers-color-scheme`. Que compense su costo en una web cualquiera (otros ~24 pares de color que verificar) es decisión de producto, no de este skill.
- **Cambiar de tema es instantáneo** en todo lo que lleva texto. Interpolar en `medio` `lineal` hizo pasar los 95 pares de texto por ≈ 1:1 cerca de los 160 ms (Chromium interpola en sRGB codificado: 1,03:1 medido). Además, `* { transition }` no alcanza a `::before` y el cambio queda a medias. Un fundido de pantalla completa también pasa por grises medios.

## Métrica de contraste

- WCAG 2 es el criterio de aprobación: 4,5:1 texto, 3:1 desde 24 px (o 18,67 px en negrita) y para controles y estados.
- En tema oscuro mide y reporta también APCA. WCAG y APCA discreparon en 18 de 24 combinaciones: el texto secundario en L 0,80 sobre L 0,21 da 9,5:1 WCAG y Lc −66 APCA. Sobre L 0,21: L 0,85 da Lc −75 y L 0,72 da Lc −52 (calculado con `scripts/color.js`). Por eso el cuerpo de texto va en L ≥ 0,85. Que L 0,80 se lea peor es hipótesis (en captura se lee bien), y los umbrales APCA usados son una versión simplificada.
- La prueba de grises **no** aprueba contraste. 40/255 de diferencia equivale a 1,4–1,9:1; un control necesita 73–107/255 para llegar a 3:1. El umbral de 40/255 de `arte-generativo-svg` sirve para ver qué domina en una ilustración, no para aprobar una UI: aprobó los bordes de campo de 2,02:1.
- En grises, mira también qué masa es la más oscura o la más clara. Una serie de gráfico casi negra (`#7e0330`) le ganó en peso al botón primario.

## Colores de datos (series)

- Las series que salen juntas quedan a **ΔE OK ≥ 0,10** entre cada par, en visión normal y al simular deuteranopía y protanopía.
- No las derives girando el matiz con L y C fijas: con matices a 90° y misma L, la deuteranopía dejó dos pares a ΔE 0,005 y 0,016, y en grises las cuatro eran idénticas. Escalona L en ≥ 0,08 entre series vecinas.
- Con cuatro series o más sobre blanco y 3:1 de contraste, L solo da para ΔL ≈ 0,09: ordena la leyenda igual que las barras o rotula directo.
- Ninguna serie va a menos de 30° del primario: una barra del color del botón parece pulsable.
- En oscuro, una serie muy clara (L 0,87) domina el gráfico; baja su techo (hipótesis, no medido).
- El umbral 0,10 se calibró con una escalera de pares en capturas a 1×, no con personas.

## Tokens

Escribe los tokens en hex, con su OKLCH de origen en un comentario y la marca «recortado» cuando la gama no admitió el C pedido. Ejemplo de estructura (paleta completa probada en el laboratorio, terracota h 45):

```css
:root {
  --primario: #954c28;            /* oklch(0.50 0.11 45) · texto blanco encima 6,28:1 */
  --primario-hover: #853e19;      /* oklch(0.45 0.11 45) · ΔL −0,05 */
  --primario-presionado: #762f06; /* oklch(0.40 0.11 45) · ΔL −0,10 · también «ocupado» */
  --superficie: #faf8f5;          /* oklch(0.98 0.005 75) */
  --texto: #2b2522;               /* oklch(0.27 0.01 45) · 14,26:1 sobre superficie */
  --borde-campo: #8c8481;         /* oklch(0.62 0.01 45) · 3,45:1 sobre superficie */
}
[data-tema="oscuro"] {
  --superficie: #1c1715;          /* oklch(0.21 0.01 45) */
  --texto: #f1e9e6;               /* oklch(0.94 0.01 45) · 14,85:1 */
  --primario: #d39376;            /* oklch(0.72 0.088 45) · C × 0,8 · 6,95:1 sobre superficie */
  --texto-sobre-primario: #1c1715;/* 6,95:1 */
}
```

Valores y contrastes calculados con `scripts/color.js`. Son un ejemplo de estructura: genera los tuyos desde el matiz del dominio y mide cada par en la pantalla renderizada.
