# Personaje o mascota

Leer cuando el proyecto tiene mascota o el encargo pide un personaje. Movido sin cambios desde el skill. Para dibujarla, carga `arte-generativo-svg` (esqueleto, masas, auditoría); para su actuación en una lección, ver también `ensenanza.md`.

Si el proyecto tiene mascota, es parte del sistema: se usa, no se discute. Es marco, y es donde el oficio de animador se aplica completo: aquí sí valen compresión y estiramiento, anticipación, arrastre de orejas o cola, arcos y resorte. Trátala como un actor con hoja de modelo, no como un adorno.

- **Hoja de modelo.** Se escribe una vez en el proyecto y manda: rasgos que la identifican, proporciones, paleta propia, grosor de contorno y tres adjetivos de actitud. Los rasgos de identidad no cambian en ninguna pose ni con la luz de la escena, que la tiñe apenas. Sus colores pueden sembrar los acentos de la paleta.
- **Legible.** Reconocible a 40 px, con sus rasgos de identidad visibles a ese tamaño. La silueta se separa de cualquier fondo con contorno o base propia.
- **Repertorio cerrado de poses**, escrito por proyecto. Base: `reposo`, `saluda`, `señala`, `espera`, `celebra`, `acompaña` (ante un error), `ayuda`, `hito`. Cada pose cambia pocos rasgos (ojos, orejas, cola, postura). Una pose nueva se agrega al repertorio; no se improvisa.
- **Actuación.** Cada reacción tiene tres golpes: anticipación (`micro`), acción (`corto`) y asentamiento (`medio`); en total, como máximo un `paso`. Cola, orejas y brazos salen un escalón (40 ms) después del cuerpo. Un miembro entra y sale moviéndose desde detrás del cuerpo; no aparece ni se desvanece. La pose se queda mientras su mensaje siga en pantalla y vuelve a `reposo` cuando empieza la tarea siguiente.
- **Cuándo actúa.** Al llegar, cuando el sistema responde, entre tareas y en hitos. Mientras la persona lee, razona o manipula, está en `reposo`: ahí el protagonista es el contenido.
- **Vida en reposo.** Uno o dos gestos breves (parpadeo, oreja) en los cinco segundos que siguen a una reacción; después, quieta. Vida continua solo con un control para pausarla. Con movimiento reducido, cambia de pose sin animación.
- **Tono.** Celebra más lo difícil que lo rutinario. Ante un error acompaña y orienta; no se burla ni se entristece.
- **Lo que dice va también en texto.** La mascota pone voz y gesto; la información vive en el texto junto a ella.
- **Lugar fijo**, junto a los mensajes y fuera de figuras y datos. El texto de un error va junto a donde ocurrió aunque ella quede lejos: reacciona desde su sitio.
- **Resorte `rebotar`**: sobrepasa un 21 % y se asienta en ≈ 0,87 s con 100 px (medido, laboratorio de física 2026-11). No cabe en los tres golpes dentro de un `paso`: en la actuación, el asentamiento usa la curva `resorte` en `medio`; `rebotar` queda para un gesto suelto de ≤ 100 px.
