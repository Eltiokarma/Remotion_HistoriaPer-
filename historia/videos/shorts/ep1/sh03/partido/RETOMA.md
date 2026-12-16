# Retomar: sh03 partido en dos (2026-12-16)

> **Actualizado el 2026-12-16 (Claude Code):** los pasos 1 y 3 a 7 de «Falta» están hechos. Cotejo en `guiones.md`; voz en `voz/`;
> armado, render y lo que queda para Karma en `armado.md`. El paso 2 (la frase 9 en la parte 2) quedó puesto y es una de las
> preguntas para Karma.

Karma pidió partir sh03 (Ep. 1, «El sillón de 250 000 pesos», V4e de 3:16, aprobada el 2026-12-13) en dos TikToks que se
sostengan solos. El trabajo sigue en una sesión de Claude Code.

## Hecho

- **Guiones:** propuestos el 2026-12-15 y aprobados por Karma el 2026-12-16 con cambios. Están en `guiones.md`, que ya
  tiene los cambios.
  - **Parte 1 (~1:51):** sin tomas nuevas. Karma quitó «Debajo, en cada provincia, mandaba un corregidor» y «El corregidor
    cobraba el tributo». La frase 9 entra desde «y esa plata…».
  - **Parte 2 (~1:57, a medir de nuevo):** el gancho es el texto de Karma (N1) y el cierre es N2. Ninguna de las dos está grabada.
- **Rama:** `claude/project-thread-0jzble`. Ya fusionó la rama de shorts (`claude/busy-albattani-bi76pt`, sh03 V4e y sh10). El
  roadmap se resolvió por JSON y pasa `--comprobar`. La rama de shorts no se tocó.

## Falta

1. **Cotejar con Quiroz (2013)** antes de grabar N1:
   - **El año.** Karma escribió «Desde 1668». La biblia dice que el cargo de corregidor se vende desde **1678** (p. 70), y la voz
     reusada (frase 15) ya dice «mil seiscientos setenta y ocho». En la biblia, 1668 es el año del título de conde (p. 59).
   - **La cifra.** Karma escribió «4 de 9 pesos». La biblia da «de 4 a 9 pesos al año» (p. 67). En `guiones.md` ya va «de
     cuatro a nueve».
   - Si se cambia algo del texto de Karma por la fuente, hay que avisarle.
2. **Decidir con Karma** si la frase 9 entera se repone en la parte 2. Es una propuesta nuestra, marcada en `guiones.md`, porque
   el golpe nombra las «cajas reales» y el libro. Se quita sin tocar nada más.
3. **Grabar N1 y N2** con Joder Jolines B (`sku3dGbfu1taqEDqvHsQ`, `eleven_v4`, stability 0.35, similarity_boost 0.8, style
   0.35). Son tres tomas por tramo, empalmadas en el aire, con cotejo de Scribe. El procedimiento está en
   `../v4/voz/README.md` y en LECCIONES V3. La clave de ElevenLabs va como secreto de red del entorno: no se probó en esta
   sesión.
4. **Medir el aire antes de «y esa plata»** (frase 9, parte 1) en `../v4/voz/palabras.json`. Si no hay, buscar otro punto de
   corte.
5. **Montar la voz de cada parte** desde `../v4/voz/sh03_v4_voz.mp3`, con los tiempos de `../v4/voz/tiempos.json` y las pausas
   que indica `guiones.md`. Medir a −16 LUFS (ebur128).
6. **Remotion.** Hacer una composición por parte que reuse los planos de sh03. `ArbolSh03` toma su reloj de `retiempo.ts`, así
   que conviene mapear cada tramo de salida a su tramo de la V4. También falta:
   - la imagen de N1 (corregidor, indios y la cifra; la etiqueta gemela en «también se comprara»);
   - la del plano «ningún robo» de la parte 1, sin el arco rojo;
   - los cortes de la música de Suno.
   Todavía no se tocó código.
7. **Render** a 540 × 960 (`FLUJO_SHORTS.md` §5) y actualizar el roadmap.

## Archivos

| Qué | Dónde |
|---|---|
| Guiones de las dos partes | `historia/videos/shorts/ep1/sh03/partido/guiones.md` |
| Texto y voz de sh03 V4e | `../v4/voz_trabajo.txt`, `../v4/voz/` (`sh03_v4_voz.mp3`, `tiempos.json`, `palabras.json`) |
| Fuentes y decisiones | `../biblia.md` (Rigor y Registro) |
| Flujo y lecciones | `historia/videos/shorts/FLUJO_SHORTS.md`, `LECCIONES_SHORTS.md` |
| Código de sh03 | `historia/src/shorts/animatic/sh03v3/` (`ArbolSh03.tsx`, `retiempo.ts`, `planos/`) y `src/Root.tsx` |
| Música | `historia/public/shorts/ep1/sh03/animatic_v4/` y `historia/musica/BIBLIOTECA.md` |
