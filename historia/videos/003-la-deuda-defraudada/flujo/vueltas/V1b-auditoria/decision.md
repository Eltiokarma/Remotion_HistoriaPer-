# Decisión de Dirección · V1b · auditoría conjunta de la fusión

- **Pieza:** `guion-fusion-v1.md` (2427 palabras, fe en los cinco actos), la tira V1 y la biblia. Diez notas: Texto, Escribano,
  Enseñar, Plataforma, Estructura, Animación, Imagen, Pantalla, Sonido y Constructor, cada una con su skill y su frase textual.
- **Proyección:** nueve sillas dicen que el texto de voz se puede grabar; Texto dice que se puede pero que no es definitivo, y
  Constructor, que el motor no está listo para pedir las tomas. Las dos tienen razón: hay retoques de voz baratos ahora y caros
  después (cada uno obliga a regrabar la escena), y la preparación técnica de la toma no está hecha.
- **Pase de equilibrio:** las notas cargan hacia la imagen (22 uniones, 14 piezas, rótulos); la voz pide poco. Se cierra la voz
  primero, con un solo paquete de cambios, y la imagen sigue en V2 sin tocarla.

## La voz: el paquete final (nota 6 a Texto; después, fe del Escribano)

| Origen | Cambio | Decisión |
|---|---|---|
| Texto 1 | s09 ¶2: el sujeto es el Estado («Pero, para Quiroz, el Estado comprometía así su crédito público en Londres…») | **Entra** (referente roto en el piloto) |
| Texto 2 | s15: la frase del monopolio antes de los accionistas; terminar en «el viejo consolidado» y una última frase con referente claro | **Entra**, salvo que la última frase actual sea una aprobada por Gerson (se comprueba en las tablas de la v7 y la v3) |
| Texto 3 | s14 ¶4: la última palabra antes del silencio es «absolvía» | **Entra** con fe (Q, p. 185) |
| Texto 4 | s01: la primera frase, tres palabras menos («…que el reclamo que mueve está fuera de plazo») | **Entra**. La pregunta aprobada no se toca |
| Texto 5 | s12: cierre «…favores del Estado para un grupo pequeño. Y esta vez Elías estaba de los dos lados…» | **Entra** solo con fe del Escribano (inferencia sobre Q, p. 182) |
| Texto, menores | s11 «En un libro publicado ese mismo año…»; s10 «Pero alguien ya había hablado»; s02 la vuelta al caso del gancho («El que movía aquel intermediario no lo cumplió.», también de Plataforma) | **Entran** con fe; la que no la tenga, sale |
| Enseñar | s13 «algo más de doce millones»; s09 «cuando subió el precio de los vales» (solo con fe); s07 pausa de 0,4 s → 1 s | **Entran** |
| Escribano V2–V6 | comas tras el año (s02, s05, s11); «incluyeron» (s12); «En esa época» (s06); «uno de los que los pedían» (s05); «que, al salir, encabezó» (s10) | **Entran** |
| Sonido | s04 `[PAUSA 0,8s]` → `[PAUSA 1s]` | **Entra** |
| Escribano | Anclas «Al oír» que ya no están en la voz (s09, s11, s12, s15); cabecera «sin fe»; «canje» en la biblia | **Entra** (no es voz) |

Techo: 2500 palabras. Con todo, ≈ 2440.

## Antes de pedir las tomas (bloquea la grabación, no el texto)

1. **Archivar la voz vieja** con sufijo (`-v7`) y sus tiempos; ninguna toma nueva puede pisar o heredar una vieja.
2. **Rehacer `narracion.json`** desde el VO de la fusión: clon `sku3dGbfu1taqEDqvHsQ`, `eleven_v4`, quince escenas, cortes de los
   dos silencios (s04 y s14), y `tiempos.json`; apuntar los constructores al guion fusionado.
3. **Corrida en seco** con voz estimada: las anclas de las tablas están en el texto de voz.
4. **Prueba de una frase** con «Joseph Hegan» y «Dreyfus»: si suena mal, la forma fonética va solo en el texto que se manda a
   ElevenLabs.
5. Orden de las tomas: s01 (la pregunta antes de los 15 s), s08 (Hegan), s04 y s14 (silencios), las once restantes.

## Imagen, pantalla y montaje (V2; no tocan la voz)

- **Uniones:** manda la regla de Animación y Estructura (contra el error del prólogo): entre una superficie plana (corcho, Mesa,
  mapa, papel) y un paisaje o imagen con perspectiva nunca hay paneo ni fundido; corte seco en un golpe de la voz, entrada en un
  objeto, giro de tarjeta o un objeto que cruza. Un paneo entre imágenes vecinas solo si se calzan antes (como los gallinazos).
  El viaje a Londres va sobre una sola imagen. El corcho va por hojas de 1920 × 1080 con el listón del marco tapando la unión.
- **s07:** la postal del Támesis entra en ¶2 y se vuelve mapa con un giro de tarjeta. **s14 ¶2:** el Chincha limpio de s02, no el
  de los veleros (verdad). **s08:** el vale se detiene al 40 % del camino; agujas sin rebote; la pila nunca se deforma.
- **Pregunta y eco sobre negro** a 96–120 px (NIVEL_EP1 A7); la nota de la franja queda con «?».
- **El grabado de s05 sigue en blanco y negro** (color script del acto II): sin brasa roja.
- **Sello del acta:** `CONDENA: NO CONSTA EN EL LIBRO` (NIVEL_EP1 A4). Sale `NO SE SUMAN` de s06.
- **Pausa de anuncios 2** al final de s13. Los respiros de montaje del gancho bajan a ≈ 2 s y ≈ 3 s.
- **Imágenes:** la lista de 14 piezas de Imagen. Primero una hoja de prueba en `historia/laboratorio/` con fal.ai (postal y libro
  junto a sus parientes, con las medidas del Ep. 1) y su fila en `docs/HERRAMIENTAS.md`; después el resto. Lo que se puede hacer
  por programa se hace por programa. El **bono de Londres** de R2 se corrige (lleva la torre de 1859). Los barcos de 1857 solo si
  se verifica el vapor; si no, los que ya existen. Todo se sube a R2 con su manifiesto en la misma sesión.
- **`fuentes.md`:** sección «Guion de la fusión v1» antes del render final (Escribano, en V2).

## Puerta

- **¿Está cuadrado para generar la voz?** Todavía no: **pasa con condición**. Cuando Texto aplique la nota 6, el Escribano dé fe
  a los cambios y Constructor deje lista la preparación (1–4), Dirección genera la voz sin volver a preguntar, como dijo Gerson.
