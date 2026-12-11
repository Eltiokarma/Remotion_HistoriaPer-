# Decisión de Dirección · V0-episodio (Ep. 2 «Saqueo patriota»)

- **Pieza:** el guion `guion-v7.md` (v7b, commit `f2030151`), la voz grabada (10 tomas de Higgsfield), el animatic Riel con la
  música v4 y `escenas.json`. Es una V0 de diagnóstico: no se renderizó nada.
- **Proyección** (leída sola, antes de las notas): el episodio se cae en dos lugares.
  - Entre 0:43 y 2:39: Londres desaparece y la segunda mitad de s01 explica sin escena.
  - En s09 (3:32 de voz): cuatro cierres seguidos y cinco sellos en 36 s.

  Plataforma predijo las mismas dos caídas sin leer esta línea.
- **Pase de equilibrio:** la carga está en el texto. Hay mucha voz (77 %, s01 82 %) y pocas pausas de párrafo en s03 y s09.
  La imagen está completa (144 tomas con motivo); la música, pareja y bien bajo la voz.

## Notas

| Silla y n.º | Se aplica / se rechaza | Regla | Quién lo hace |
|---|---|---|---|
| Escribano · alta (Castilla «firmó» la ley de 1850) | **Pregunta a Gerson**, sin tocar el texto. La línea es suya (G18) | `historia/CLAUDE.md` §1.1·2; G18 | Gerson |
| Escribano · 10 medias (de texto) | Se aplican en la v8: préstamo/contrato, «sin respaldo adecuado», «libras contratadas», La Fuente depuesto/vicepresidente, «otro diplomático» y la base de «el doble» | §1.1·2; G5 | Texto → v8 (hecho) |
| Escribano · [VERIFICAR] plata piña (s06.p2) | Queda abierto. Se resuelve en V1 con página o se baja a «la plata salía» | §1.1·2 | Escribano |
| Texto · s01: repetición del cierre y la cabeza de p1 | Se aplica (s01.p1 y p5) | G13; taller | v8 (hecho) |
| Texto · eco con «casi cuatro veces» | Se rechaza: es una cuenta nuestra sobre una mitad aproximada | §1.1·2 (cautelas) | — |
| Texto · Bolívar comparado con lo secuestrado | Para V1, en pantalla | lista corta para Gerson | Texto, V1 |
| Enseñar · «reclamo» usado antes de presentarlo | Se aplica: s01.p7 lo presenta | §8 «presentar antes de usar» | v8 (hecho) |
| Enseñar · «entonces» en voz en s09 | Se aplica: s09.p3 y s09.p6 | G13 | v8 (hecho) |
| Enseñar · el eco no devuelve la cifra de adentro | Se rechaza como bloqueo. Quiroz da lo de adentro sin cifra; el eco lo dice en calidad («casi no valían nada») | §1.1·2 | — |
| Enseñar · tramos de 29 s (s03.p2, s09.p8) | s09.p8 lleva 1,5 s después de «casi no valían nada». s03.p2 se parte con la toma nueva | §8 | v8 + Sonido, V2 |
| Plataforma · títulos y miniaturas | Pasan 3 a la prueba de promesa (A' recomendado) | FLUJO §11: decide Gerson | Gerson |
| Plataforma · bucle «¿quién iba a cobrar?» sin respuesta en voz | Se aplica: s09.p3 | §7 preguntas abiertas | v8 (hecho) |
| Plataforma · bucle Londres 0:43–6:02 | Para V1: un recordatorio en pantalla (el riel), no en la voz | §5 | Estructura, V1 |
| Estructura · curva `3·1·3·4·2·4·3·5·2·3` | Se aplica; sale `intensidad-plana` | §5 | Constructor, V3 |
| Estructura · mudar el silencio a s07 | Se rechaza por ahora; se mide en V2 (biblia, Dirección) | §6 | — |
| Estructura · `cambio` de s04 a s09 viejos (de la v5) | Se aplica: van los de la biblia | §7 | Constructor, V3 |
| Animación · viaje de cámara largo reservado para s07 | Se aplica | Block (excepción reservada) | Animación, V2 |
| Animación · M13b, corte seco de la tarjeta | Se queda como está | — | — |
| Pantalla · rojo como letra sobre lo oscuro (1,97–2,63:1) | Se aplica: letra en papel y filete rojo | WCAG 4,5:1; Gerson 4-dic | Pantalla, V2 |
| Pantalla · 14 filetes rojos sobran | Se aplica. Vuelve el ocre de §22.5 | §1.3 (el rojo) | Pantalla, V2 |
| Pantalla · subtítulos | Nativos en Remotion (§10); el `.srt` se rehace en V4 | §10 | V4 |
| Sonido · salto de tono s06→s07 | Se aplica: s07 se regraba (ya cambia con la v8) | §1.1·1; F0 < 2 st | Sonido, V2 (con permiso) |
| Sonido · 129 de 195 efectos son la misma hoja; 5 sellos en 36 s en s09 | Se aplica en el acto piloto: se fija el presupuesto de golpes | Chion; §6 | Sonido, V2 |
| Imagen · La Fuente, Echenique, Monteagudo, Osma | Se aplica: medallón de 1825, rótulo de año, rótulo de póstumo, silueta. No se genera ningún rostro | §1.1·2; FLUJO §6 | Imagen, V1 |
| Imagen · bandera chilena de 1817 | Se queda con fuente; si no hay fuente, la nave va sin enseña | §1.1·2 | Imagen, V1 |
| Constructor · `musica_construir.py` pisa la v4 con la v3; la v4 no se reconstruye sin los WAV de Suno (Drive) | Se aplica como bloqueo de V3/V4: nadie corre el constructor de música hasta que los WAV estén en R2 | §1.1·5 (R2 única fuente) | Gerson sube o autoriza; Constructor |
| Constructor · `bajar --video` se salta 52 + ~950 archivos | Se anota para la cuenta `flujo` (motor): avisar por buzón | FLUJO §8 | Dirección |
| Imagen · licencias [VERIFICAR] (8) | Se resuelven antes de V4; no bloquean la tira | §1.1·3 | Imagen |

## Puerta

- **Pregunta de la V0:** ¿el episodio sabe qué dice, en qué orden y por qué, y cuánto de lo hecho se queda?
  → **pasa, con condiciones.**
  - Se queda casi todo: la voz de s00 y s06, la música v4, las ~180 piezas y el riel.
  - Cambian 17 frases, que ya están en la v8 con cotejo.
  - Se regraban 8 escenas (s01–s05, s07–s09).
- **Si no pasa, se vuelve a:** no aplica.
- **Para Gerson:** la lista corta, abajo.
- **Siguiente encargo, V1 · tira:**
  - La tira del episodio sobre la v8, con las piezas que ya existen.
  - Los cinco retratos y la bandera resueltos (filas s01.p2, s02.p2, s02.p6, s02.p7, s09.p1 y s09.p6).
  - El recordatorio de Londres en pantalla y la plata piña con página.
  - Dirección elige el acto piloto en esa puerta; el tentativo es el acto 1.

## Para Gerson (solo lo que decide él)

1. **Aprobar la puerta V0 y la v8.** Es la curva, los cinco actos y las 17 frases cambiadas (marcadas `<!-- CAMBIA v8 -->`).
2. **Tres frases que son tuyas** (están en la v8 como `PREGUNTA A GERSON`; el texto sigue igual):
   - s09: «Castilla firmó una ley». Quiroz dice «dación de la ley del 16 de marzo de 1850» y no nombra quién firmó. Propuesta:
     «siendo Castilla presidente, una ley abrió el camino para pagarlos».
   - s09: «Hubo excepciones, pero pocas» contra tu «Hubo una excepción» de la v3 (Q, p. 146). Después de la línea de Kinder
     puede sonar a excepciones a la impunidad.
   - s09: la cautela de Echenique. Propuesta: «… estuvo, otra vez, … oficialmente le concedieron…» (Q, p. 176, n. 126).
3. **El título** entre A', B' y C', y quiénes son las 3 personas de la prueba de promesa (y las del piloto).
4. **Permiso para regrabar** las 8 escenas de la v8 en V2, y la muestra del acto piloto (FLUJO §11).
5. **Escuchar la música v4 y la vista m4.** Nadie las escuchó todavía (`escucha.md`). Además: los WAV de Suno de la v4 están solo en Drive; sin ellos en R2, la v4 no se puede reconstruir.
6. **Fusionar la rama a `main`.** Queda esperando tu visto bueno.
