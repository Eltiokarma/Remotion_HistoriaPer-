# Miniaturas · Ep. 1 «La plata y el mercurio» · 1 de diciembre de 2026

Pedido de Gerson (2026-12-01): miniaturas de YouTube hechas con Higgsfield para la prueba A/B que recomienda
`auditoria_youtube_2026-12-01.md` (§2): **título A contra título B**. El fondo lo generó Higgsfield
(`gpt_image_2_6`, 16:9, sin texto); el sello y las palabras se compusieron después con PIL (Oswald, fuente del
repo). Paleta del video: fondo `#1c1b19`, papel `#ede4d3`, rojo `#b3261e`. Ninguna cara: solo siluetas.

Archivos en `historia/public/videos/005-la-plata-y-el-mercurio/imagenes/miniaturas/` (fuera de git; subir a R2
cuando Gerson lo decida): `miniatura-a.png` y `miniatura-b.png` (finales 1280×720), y los fondos de Higgsfield
`hf-a-mina.png` y `hf-b-ciclo.png`.

## Miniatura A · para «Llegó a limpiar la mina del rey y terminó acusado» (con «Perú, 1758» si cabe)

- **Idea única:** dentro de la mina, mirando hacia la boca iluminada, una silueta pequeña y sola de marino del
  siglo XVIII (Ulloa, sin rasgos). Arriba a la derecha, una hoja de expediente con el sello rojo **«ACUSADO»**.
- **Qué promete:** una historia con giro: el que vino a limpiar termina marcado. El gancho la plantea en 0:40–0:47
  y la ESC 6 la resuelve (6:13–7:42).
- **Texto:** «ACUSADO» no repite el título: es la palabra final del título hecha objeto (un sello), y el rojo es el
  de la culpa y el corrector (CLAUDE §1.3).
- **Ajuste de composición:** el sello directo sobre la roca rojiza se perdía; se puso sobre una hoja de papel.
- **Generación:** job `ec4766a1-0656-4949-ab96-d45542957a17`.
- **Referencias subidas:** `bg-mina-interior.png` (media `642dbf13-a062-41f3-b58f-1288fc24fab6`) y
  `001-el-hombre/…/medallon-silueta-marino.png` (media `b8949cac-c882-44b7-bf82-d8af530777b4`).

## Miniatura B · para «Cómo funcionaba la corrupción en el Virreinato del Perú»

- **Idea única:** el ciclo sobre el pergamino del expediente: la bolsa de monedas (el cargo comprado) → las mulas
  del reparto → la silueta del juez → de vuelta a la bolsa, unidos por tres flechas rojas en círculo. A la
  derecha, **«3 PASOS»**.
- **Qué promete:** un mecanismo explicado en pasos, a quien busca. El video lo dice textual a las 4:59 («pagar el
  cargo, exprimir a los indios, comprar al juez»).
- **Texto:** «3 PASOS» no repite el título; anuncia la estructura que el título no dice.
- **Generación:** job `a43a481a-ba00-42f9-88e5-1b9aa29f615b`.
- **Referencias subidas:** `obj-mulas.png` (media `48b0f428-a1cc-4d5e-b173-45423add7ee8`),
  `medallon-silueta-juez.png` (media `4c0eea33-8e61-452b-818a-b9c108c654a8`) y `obj-plata-pina.png`
  (media `352de3b6-8806-408f-a896-579ae6e4efa6`).

## Qué probar en A/B

- Prueba nativa de Studio: **A (relato con persona) contra B (mecanismo para búsqueda)**. Son realmente distintas
  también en imagen: túnel oscuro con una figura contra pergamino claro con tres objetos.
- Gana la que da más **tiempo de reproducción**; hasta 2 semanas; puede no haber ganador.
- Predicción anotada (auditoría §5): A gana en Inicio y Sugeridos; B, en Búsqueda.
- El título C de la auditoría («Pagar el cargo, exprimir a los indios, comprar al juez») no se prueba contra B (es
  el mismo mecanismo); si se usa, `miniatura-b` le sirve igual.
- Si no hay funciones avanzadas o hay pocas impresiones, se publica con **A** y `miniatura-a`.

## Comprobación de legibilidad

Vista a 320×180 junto a tres miniaturas simuladas en gris (solo para revisión, no se guardó en el repo). A: el sello
se lee y la figura en la luz se distingue, aunque pequeña (es la intención: sola). B: el círculo rojo y «3» se leen
primero; «PASOS» queda justo. Riesgo de A: la hoja con el sello se ve pegada encima (efecto calcomanía), no dentro
de la escena.
