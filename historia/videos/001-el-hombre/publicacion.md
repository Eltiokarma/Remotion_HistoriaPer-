# Publicación en YouTube · Prólogo (P6, 8:00)

Hoja de subida del Prólogo, preparada el 1 de diciembre de 2026 a partir de
`auditoria_youtube_2026-12-01.md`. Todo lo que va al público tiene su fuente en `fuentes.md`; lo que
depende de YouTube se reconfirma en Studio el día de la subida, porque las funciones cambian.

**Resuelto el 2026-12-01:** la frase «Ni una, en toda la historia que estudió»
(5:45) se sostiene: p. 532 («No ha habido ningún periodo o ciclo histórico de poca o baja corrupción»), p. 554
(«no se detectaron evidencias de periodos de corrupción baja o muy baja») y el cuadro 1.2 (p. 125), donde
ninguna década colonial (1680–1819) baja del 28 % del gasto, contra el umbral de «moderada» de la p. 554
(menos del 20 %). 

**Antes de subir, sigue abierto un punto:** la música es provisional y `fuentes.md` todavía pide los términos vigentes de Suno y de ElevenLabs.

## Título

| Uso | Título | Por qué |
|---|---|---|
| **Recomendado** (variante 1 de la prueba A/B) | ¿Cuánto le costó la corrupción al Perú? Un historiador lo calculó | Promete una cifra y quién la calculó, y el video la da en los primeros 15 s (0:00–0:15) |
| **Alternativo** (variante 2 de la prueba A/B) | Casi dos siglos de corrupción en el Perú, y ninguna época fue baja | Promete un hallazgo, que llega a las 5:37–5:45, con la cautela «estimados preliminares» a las 6:11 |
| Si el canal no tiene pruebas A/B o tiene pocas impresiones | El historiador que le sacó la cuenta a la corrupción del Perú | Es la finalista A de la auditoría: se entiende sin saber quién es Quiroz |

La prueba se gana por tiempo de reproducción, no por clics, y puede terminar sin ganador. Cada
variante va con su miniatura (auditoría, §2). Predicción anotada en la auditoría: la variante 1 gana
en clics y la 2 en tiempo de reproducción.

## Descripción

Lista para copiar. Los capítulos salen de los tiempos de la voz (ver abajo) y se comprueban sobre el
MP4 final antes de pegarlos.

```text
Desde 1820, la corrupción le costó al Perú entre el 3 y el 4 % de todo lo que producía, el equivalente a 3 o 4 de cada 10 soles que gastaba el Estado.
Lo calculó Alfonso W. Quiroz, un historiador limeño que murió en enero de 2013, cuatro meses antes de que su libro saliera en español.

Este prólogo cuenta quién fue, cómo aprendió a medir el pasado con cifras y qué encontró al calcular la corrupción década por década: desde la colonia hasta el año 2000, ninguna época fue de corrupción baja. Él mismo presentó esas cifras como estimados preliminares, sujetos a revisión.

Es el comienzo de la serie «Historia de la corrupción en el Perú», que sigue su libro en orden. Próximo episodio: «La plata y el mercurio» (Huancavelica, 1758).

0:00 La cifra
0:27 Nueva York: los días extra
1:00 Inagotable
1:28 En contra del gobierno militar
2:05 La larga duración
3:01 El primer caso: el guano
3:48 Aprender a medir
4:49 Ninguna época de corrupción baja
6:31 La serie
7:28 Huancavelica, 1758

FUENTES
- Alfonso W. Quiroz, «Historia de la corrupción en el Perú», traducción de Javier Flores Espinoza. Lima: IEP / IDL, 2013. Prólogo de Marcos Cueto, pp. 15–29; agradecimientos, pp. 33–35; introducción, p. 57; epílogo, pp. 531–532; apéndice, pp. 535–554 (cuadros A.4 y A.6, pp. 548 y 550). Edición en inglés: «Corrupt Circles», Woodrow Wilson Center Press, 2008.
- Fernand Braudel, «Histoire et sciences sociales: la longue durée», Annales E.S.C. 13-4, 1958. Reimpreso en Réseaux 5-27, 1987: https://doi.org/10.3406/reso.1987.1320
- Carlos Contreras Carranza, reseña del libro en Economía (PUCP) XXXVI, n.º 72, 2013, pp. 212–214: https://revistas.pucp.edu.pe/index.php/economia/article/download/7707/7953
- Carla López Medina, reseña del libro en Histórica (PUCP) XXXVII.1, p. 158: https://revistas.pucp.edu.pe/index.php/historica/article/download/7648/7898
- «Alfonso Quiroz: el hombre que estudió la corrupción del Perú», El Comercio, 2019, reproducido por el IEP el 17 de enero de 2019: https://iep.org.pe/noticias/alfonso-quiroz-el-hombre-que-estudio-la-corrupcion-del-peru/

CÓMO ESTÁ HECHO
Guion e investigación propios, a partir de las fuentes de arriba.
Narración: voz sintética de ElevenLabs, clonada de la voz de Gerson, autor del canal, con su permiso.
Imágenes: ilustraciones generadas con IA (Higgsfield y ChatGPT) a partir de referencias, y gráficos dibujados en código. Ninguna es una fotografía ni un documento de archivo. El retrato de Quiroz es un boceto redibujado con IA a partir de una fotografía.
Música provisional: pistas de la biblioteca del canal, generadas por Gerson con Suno y compuestas en código para el canal.
Animación y montaje: Remotion.
```

### De dónde salen los capítulos

Cada capítulo empieza donde empieza su escena, tal como la arma Remotion
(`src/direction/timing.ts`): la escena dura su voz (MP3 medido con ffprobe) más `voz_retraso_s` y
`cola_s` de `escenas.json`, redondeada a cuadros enteros de 30 fps. Los tiempos se redondean al
segundo más cercano. El video dura 481,1 s según este cálculo y el validador (8:01); Remotion da 14 421 cuadros, 480,7 s. En la P7 (1 dic. 2026) la cola de s04 pasó de 2,3 a 3,0 s: desde s05, todo empieza 0,7 s más tarde.

| Capítulo | Escena | Empieza la escena | Primera frase de la voz |
|---|---|---|---|
| La cifra | s00 | 0:00,0 | 0:00,3 |
| Nueva York: los días extra | s01 | 0:26,6 | 0:26,9 «Nueva York.» |
| Inagotable | s02 | 1:00,1 | 1:00,4 |
| En contra del gobierno militar | s03 | 1:28,0 | 1:28,3 |
| La larga duración | s04 | 2:04,6 | 2:04,9 |
| El primer caso: el guano | s05 | 3:00,7 | 3:01,0 |
| Aprender a medir | s06 | 3:47,9 | 3:48,2 |
| Ninguna época de corrupción baja | s07 | 4:48,8 | 4:49,1 |
| La serie | s08 | 6:31,0 | 6:31,3 |
| Huancavelica, 1758 | s09 y s10 | 7:28,2 | 7:28,5 |

YouTube pide que el primer capítulo esté en 0:00, que haya al menos tres y que cada uno dure 10 s o
más. El más corto es «La cifra», de 27 s.

## Lista de reproducción de la serie

- **Nombre:** Historia de la corrupción en el Perú
- **Descripción:** «La historia de la corrupción en el Perú, desde la colonia, contada a partir del libro de Alfonso W. Quiroz (IEP / IDL, 2013). Cada episodio sigue un tramo del libro y responde cinco preguntas: desde cuándo, quiénes, cómo, cuánto y si hubo castigo.»
- **Orden:** el Prólogo primero y después los episodios en el orden del libro (Ep. 1 · La plata y el mercurio, y los que sigan). La lista se ordena a mano, no por fecha.
- **Visibilidad:** pública desde que el Prólogo esté publicado, aunque tenga un solo video.

Las cinco preguntas de la descripción son las que la voz promete a las 7:07.

## Pantalla final

La tarjeta «Próximo episodio» del `Cierre` (s10) queda en pantalla desde las 7:51 hasta el final
(8:01,1; 8:00,7 según Remotion), unos 10 s. Los elementos de pantalla final pueden durar de 5 a 20 s.

- **Mientras el Ep. 1 no esté publicado:** un elemento de **lista de reproducción** con la lista de
  la serie y el botón de suscripción. No se enlaza a un video que todavía no existe.
- **Cuando el Ep. 1 esté publicado:** se cambia el elemento de lista por el **video del Ep. 1**, que
  es lo que la voz y la tarjeta anuncian. El botón de suscripción se queda.
- Los elementos van fuera del texto de la tarjeta, para no taparlo.

## Subtítulos

`subtitulos.es.srt`, generado con `python3 -I historia/scripts/subtitulos.py 001-el-hombre`: 128
bloques, el texto idéntico a la narración, líneas de 42 caracteres o menos y bloques de 1 a 5,4 s. Se
sube como pista propia en español, no como subtítulos automáticos. Los cortes dentro de una frase son
estimados, así que antes de subirlo se revisa contra el MP4 final (CLAUDE.md §10).

## Cuestionario de uso de IA

**Se marca que el video tiene contenido sintético realista, por la voz.** La narración es un clon de
la voz de Gerson: suena como una persona real que dice frases que no grabó con su boca. YouTube pide
declarar lo sintético que parece real, y la voz es lo único del video que lo parece. Si el cuestionario
pregunta el tipo, se elige el de voz o audio generado; la redacción exacta de la casilla se confirma en
Studio el día de la subida.

Las imágenes no entran en la declaración, porque son ilustraciones estilizadas que nadie confunde con
fotografías ni con material de archivo. Eso incluye el medallón de Quiroz, que es un boceto y no una
foto. Declarar no limita la audiencia ni la monetización; omitirlo deja que YouTube ponga la etiqueta
por su cuenta.

## Lista de la subida

1. Resolver o acotar «Ni una, en toda la historia que estudió» (auditoría, §1).
2. Revisar `subtitulos.es.srt` contra el MP4 final.
3. Comprobar los capítulos sobre el MP4 final.
4. Título y miniatura de cada variante; prueba A/B si el canal la tiene.
5. Pegar la descripción y crear la lista de la serie.
6. Pantalla final con la lista, y con el Ep. 1 cuando exista.
7. Cuestionario de IA: voz sintética realista.
8. Si el canal monetiza y el video queda en 8:00 o más: pausa para anuncio en 3:43–3:47 (antes de la P7, 3:42–3:46), nunca entre 5:31 y 6:03 (auditoría, §3, corrido 0,7 s).
