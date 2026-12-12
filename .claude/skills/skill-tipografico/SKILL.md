---
name: skill-tipografico
description: Skill Tipográfico. Criterio de tipografía y composición de Gerson, destilado de su cuaderno “Tipografía con criterio” (19 láminas históricas, 13 familias con sus fuentes incluidas, 8 capítulos y laboratorio de lectura) y ampliado con casos reales documentados. Usar SIEMPRE que haya que componer, elegir, justificar, auditar o corregir texto que se ve - carteles, portadas, miniaturas, invitaciones, afiches, flyers, diapositivas, cartas de menú, fichas, formularios, tablas, páginas web, artículos, lecciones, poemas y piezas artísticas; al elegir o combinar fuentes; al decidir tamaños, jerarquía, interlineado, ancho de columna, interletrado, márgenes, alineación, negritas, cursivas, resaltados o texto sobre imagen; al revisar contraste y accesibilidad del texto; y cuando digan que algo “no se lee”, “se ve apretado”, “se ve amateur”, “todo pesa igual”, “no sé qué fuente usar”, “el título no destaca” o “está recargado”. Usarlo también aunque solo pidan “hazlo bonito” para una pieza con texto.
---

# Skill Tipográfico

Dar forma a las palabras para que se entienda una idea, se encuentre un dato o se escuche una voz. Este skill
contiene el criterio del cuaderno de Gerson, trece familias listas para incrustar y tres scripts para comprobar la
pieza antes de entregarla.

## El criterio en cuatro frases

1. **La composición afirma relaciones.** Un lector puede reconocer todas las palabras y entender mal a qué taller
   pertenece una sala. Antes que la fuente, se decide qué va con qué, qué manda y qué se consulta.
2. **Cada decisión responde a una tarea del lector**: reconocer de lejos, leer de corrido, encontrar un dato, copiar
   un código, oír un tono. Tareas distintas piden decisiones distintas, y a veces opuestas.
3. **Las cifras son puntos de partida.** 66 caracteres, 1,5 de interlínea o 4,5 a 1 sirven para empezar o para
   cumplir una norma; la pieza se decide mirándola al tamaño y a la distancia de uso.
4. **Un cambio cada vez, y se comprueba.** Si mueves tres variables no sabrás cuál arregló el problema.

## Flujo de trabajo

Síguelo en orden. Los pasos 1 a 3 se resuelven pensando; no abras el editor antes.

### 1. Lee el texto antes de repartir el espacio

Lee el original completo sin pensar en fuentes y contesta por escrito, en dos o tres líneas:
- ¿Qué vino a buscar el lector y qué necesita saber primero?
- ¿Qué datos solo cobran sentido juntos? (taller + sala + hora; rótulo + valor; título + autor). Esas son las
  **unidades**: deben sobrevivir en cualquier ancho.
- ¿Qué hará después de leer: reconocer, consultar, seguir pasos, aplicar, sentir?
- ¿Por qué nombre buscaría alguien esta pieza? Ese nombre recibe el mayor cuerpo (láminas 18 y 19: «TOMO» frente a
  «DON QUIXOTE»).
- ¿Con qué pieza vecina podría confundirse (otra tarjeta, otra etiqueta, otro examen)? El dato que la distingue va
  arriba y grande; el logotipo del emisor, pequeño. En los Óscar de 2017 la categoría iba en letra chica al pie y se
  anunció la película equivocada.

Si el texto trae errores u ortotipografía dudosa, corrígelos o avisa: una composición impecable de un texto
descuidado sigue siendo descuidada.

### 2. Sitúa la pieza

Soporte, tamaño real, distancia y recorrido. Un cartel junto a dos puertas, un programa de mano y un pie de catálogo
piden primeras lecturas distintas. Anota el asiento más lejano, el ancho mínimo de pantalla o el papel. Si no lo
sabes y cambia la decisión, pregúntalo; si no, asume lo razonable y dilo.

### 3. Ordena con la herramienta más barata

Para distinguir niveles o agrupar, gasta en este orden y detente en cuanto funcione:

1. **Proximidad.** Acerca cada dato a lo que explica y abre el espacio entre grupos. Un encabezado va más cerca del
   texto que presenta que del bloque anterior.
2. **Alineación.** Un borde común deja recorrer una serie; un eje centrado resuelve dónde descansa cada bloque, no
   qué domina.
3. **Escala.** Decide qué se lee de lejos. Pocos tamaños y bien separados; dos cuerpos casi iguales parecen un error.
4. **Peso.** Una negrita por nivel, no por línea.
5. **Variante** (cursiva, versales, anchura diseñada).
6. **Otra familia**, solo si aporta una diferencia que puedas nombrar.
7. **Color, filetes, cajas, sombras.** Al final y de uno en uno: una caja oscura, una línea gruesa y una negrita
   intensa reclaman la misma mirada.

Señal de buen orden: cada grupo se reconoce por su contorno antes de leerlo.

Cuidado con los efectos secundarios: agrandar o mover algo puede romper una agrupación que ya funcionaba. La
papeleta mariposa del año 2000 nació de querer letra más grande, y separó cada nombre de su casilla. Tras cada
cambio, vuelve a comprobar que las unidades del paso 1 siguen juntas.

### 4. Elige la letra por su trabajo

- Compón primero una línea que de verdad se vaya a publicar, con sus apellidos, cifras, abreviaturas, tildes, eñes,
  comillas y signos monetarios. Dice más que un alfabeto en letras enormes.
- Compara familias por **tamaño aparente** (altura de x), no por puntos, y sobre el mismo eje de inicio.
- Mira contraformas y aperturas al tamaño final: un trazo fino desaparece antes de que el conjunto parezca pequeño.
- La familia debe traer las voces que le vas a pedir. No simules negritas, cursivas ni condensadas: declara
  `font-synthesis:none` y no uses `scaleX()` para estrechar.
- Una letra que la fuente no tiene activa otra fuente y altera la línea entera.
- Datos que se copian (códigos, precios, horas): prueba I/l/1, O/0, B/8 fuera de contexto.
- Nombres casi iguales en la misma pieza: destaca el tramo que los distingue, no el que comparten (predniSONE y
  predniSOLONE). Es un recurso, no una garantía.
- «Esta fuente es más legible» vale solo para la condición en que se probó. Al comparar, iguala tamaño aparente,
  fondo y espacio, y prueba aparte las cifras y el texto claro sobre oscuro (caso Clearview).

Lee `references/familias.md` para escoger entre las trece familias incluidas: trae una tabla «del trabajo a la
familia», los cortes disponibles de cada una y la prueba que la pone en riesgo.

### 5. Espacio y ritmo

| Decisión | Punto de partida | Ajusta si |
|---|---|---|
| Ancho de columna en prosa | ~66 caracteres (45-90) | pierdes el renglón al volver: acorta primero |
| Interlineado en prosa de pantalla | 1,5 | las tildes rozan el renglón anterior: abre |
| Interlineado en título de dos líneas | 1,05-1,2 | deben verse como una sola frase y los signos conservar aire |
| Cuerpo de lectura en pantalla | 18-19 px (piso: 16 px) | igual en móvil que en escritorio: en pantalla chica se reduce el título y el margen, no el párrafo. Nada que deba leerse bajo 14 px |
| Cuerpo según distancia | teléfono 17 pt (mín. 11), tele 29 pt (mín. 23) | más grande si el trazo es fino |
| Interletrado en prosa | 0 | nunca por estética. Excepción: primeros lectores y dislexia, donde ayuda abrir letras, palabras y líneas a la vez |
| Interletrado en mayúsculas breves | +0,04 a +0,08 em | rótulos cortos; no en caligráficas ni en árabe |
| Ajuste de pares | el de la fuente | un hueco aislado en un título grande (To, AV, Ty): corrige solo ese par |
| Párrafo nuevo | sangría **o** espacio vertical | relato: sangría; guía: margen. Nunca los dos |
| Alineación | al inicio | justifica solo con columna ancha, `lang` y partición; vigila calles blancas |
| Texto impreso general | 12 pt (14 pt con baja visión) | muestra en el papel y la tinta previstos |

Un título y su espaciado se deciden aparte del párrafo (lámina 04). Mantén unidos con espacio indivisible el número
y su unidad («20 °C», «18 h», «Fila 12»). Detalle de CSS, tablas e impreso en `references/web-y-accesibilidad.md`.

### 6. Énfasis: di qué función cumple

Lee «Yo pedí dos copias» acentuando «yo» y después «dos»: destacar cambia el sentido.

- **Cursiva**: matiz de voz dentro de la frase y títulos de obras. Perturba poco la lectura.
- **Negrita**: lo que alguien buscaría al recorrer la página. Resalta la condición completa («solo los domingos»),
  no una palabra suelta («gratuita»).
- **Subrayado**: solo enlaces. **Fondo de color**: pasajes a los que se vuelve, con rótulo si el color significa algo.
- Prueba obligada: lee seguidos solo los fragmentos destacados. Si prometen algo que el texto limita o desmiente,
  devuelve al destacado las palabras que faltan.
- Si todo un párrafo pide negrita, necesita un encabezado. Destacar la mitad equivale a no destacar nada.
- En una lección, destaca la relación que el lector debe aplicar y ponla junto al gráfico que la muestra; en una
  obra de consulta, destaca el término.
- Sobre imagen: zona reservada, placa, halo, sombra, en ese orden de seguridad. Mide el contraste en la peor zona.

### 7. Expresión: decide la voz antes que la fuente

«Quédate un momento» puede ser invitación, súplica u orden. No busques una fuente «romántica»: decide si la voz
insiste o apenas se atreve, y de ahí salen el corte de línea, el peso del verbo y el aire alrededor. El blanco puede
sonar como pausa (Mallarmé), ordenar sin simetría (Tschichold: grupos junto a un borde, más espacio hasta el
siguiente) o contar un acercamiento por la posición de las palabras (poesía concreta).

Límites: la letra comunica tono a primera vista, pero reconocer un tono no es sentirlo; no prometas emociones.
Comprueba que el marco concuerde con la acción que pides (lámina 08: un anuncio de venta vestido de esquela). En
piezas lúdicas, la firma y las instrucciones deben entenderse aunque el juego no se resuelva (lámina 07).

Para modelos de portada, cartel y cabecera, lee `references/laminas.md` y busca por el problema que tienes.

### 8. Si hay otra lengua u otra escritura

Declara `lang` siempre. Para francés, turco, japonés, chino, árabe o hindi, o para cualquier mezcla, lee
`references/lenguas.md` antes de componer: cambian los espacios de la puntuación, las mayúsculas, el lado del
énfasis, la dirección y lo que el interletrado puede romper.

### 9. Construye

- **HTML o SVG** (lo habitual): genera las fuentes incrustadas y pégalas en `<style>`. Sin esto, la pieza dependería
  de un servidor de fuentes que los visores suelen bloquear y se vería con un sustituto.
  ```bash
  python scripts/fuentes_css.py --listar
  python scripts/fuentes_css.py "EB Garamond" "Source Sans 3" --out fuentes.css
  ```
  Incluye solo las familias que uses. Pon siempre una pila de respaldo (`"EB Garamond", Georgia, serif`).
- Marca por función (`em`, `strong`, `cite`, `mark`, `a`, encabezados por relación) y da la apariencia aparte. El
  orden del código debe leerse bien sin estilos.
- Parte de la base CSS de `references/web-y-accesibilidad.md`. Sin alturas fijas en cajas con texto.
- **Word, PowerPoint u otros formatos**: las fuentes del skill no viajan dentro del archivo. Usa familias del
  destinatario o dile cuáles instalar. El criterio vale igual.
- Si el usuario trae sus propias fuentes o su marca, mandan ellas: aplica el flujo con su material.

### 10. Comprueba antes de entregar

```bash
python scripts/prueba_visual.py pieza.html                          # página que fluye
python scripts/prueba_visual.py cartel.html --ancho 1080 --alto 1350 --sin-estrecha   # tamaño fijo
python scripts/contraste.py "#252525" "#FFDE7A"
```

`prueba_visual.py` deja cinco imágenes y un informe: fuentes que no cargaron, glifos ausentes, cursivas o pesos
sintéticos, caracteres por renglón, interlineado, contraste sobre fondo liso, desbordes a 320 px y con el espaciado
de usuario. **Mira las imágenes**, no solo el informe:

- `miniatura.png`: ¿qué palabras sobreviven? Deben ser las del paso 1.
- `sello.png` (160 px de ancho): lo que identifica la pieza, ¿aún se reconoce? Decisivo en miniaturas e iconos.
- `entornada.png`: ¿qué masa domina? ¿Merece ese puesto?
- `final.png`: lee el párrafo más exigente; busca huecos en títulos, calles blancas, viudas, líneas de una palabra,
  un dato separado de su unidad.
- `estrecha.png`: ¿las unidades del paso 1 siguen juntas?

Corrige y vuelve a pasar la prueba hasta que cada síntoma esté resuelto o tenga una razón que puedas escribir. Si no
hay navegador disponible, haz la revisión a ojo con la ficha de abajo y dilo.

### 11. Entrega con una nota de decisión

Junto a la pieza, tres o cuatro líneas, sin jerga:
- qué necesitaba hacer el lector;
- qué decidiste (familia y por qué trabajo, qué manda, qué se agrupa);
- qué comprobaste aquí (miniatura, contraste, medida) y con qué resultado;
- qué falta probar con personas en el soporte final, con la prueba concreta.

No presentes como comprobado con lectores lo que solo midió una máquina. Cómo armar esas pruebas y qué sostiene cada
regla está en `references/evidencia.md`; léelo antes de decir que algo «está demostrado».

## Ficha: del síntoma a la primera prueba

| Si observas | Prueba primero | Compruébalo así |
|---|---|---|
| Un dato parece de dos grupos | Acércalo a lo que explica | ¿A quién corresponde? |
| Los renglones son una mancha | Abre la interlínea y conserva el ancho | Lee tres párrafos al tamaño final |
| Se pierde el renglón siguiente | Acorta la columna | Cuenta caracteres por línea |
| Hueco aislado en un título | Corrige ese par de letras | Compara la palabra completa |
| Todo pesa igual | Quita énfasis hasta dejar uno por nivel | Ojos entornados |
| La vista salta de marca en marca | Deja el énfasis en la condición decisiva | Que expliquen la condición sin verla |
| El título se pierde sobre la imagen | Placa o halo continuo | Contraste en los bordes difíciles |
| Destaca la palabra equivocada | Da el mayor cuerpo al nombre que se busca | Miniatura, tres segundos |
| Dos niveles se confunden | Escala o espacio antes que otra familia | Tapa uno y mira si el otro se sostiene |
| Parece fría o exagerada | Cambia un recurso: el peso o el corte de línea | Pregunta el tono sin nombrarlo |
| Calles blancas al justificar | Idioma y partición; luego ancho o alinear al inicio | Relee el párrafo entero |
| Un título no cabe | Busca un corte por sentido o una familia más estrecha | Que no encoja toda la pieza |
| Podría confundirse con la pieza vecina | Sube el dato que la distingue; baja el logotipo | Prueba de la tarjeta equivocada |
| En el teléfono el texto se ve diminuto | Devuelve el párrafo a 18-19 px y reduce título y márgenes | `estrecha.png` |
| Dos nombres se parecen demasiado | Destaca el tramo que difiere | Ponlos juntos y míralos de un vistazo |

## Según el tipo de pieza

- **Ensayo o relato**: familia que sostenga varias páginas; sangría o espacio para el párrafo; la cita larga se
  sangra en bloque y la cursiva conserva el uso que ya tenía.
- **Instrucciones**: numera si el orden cambia el resultado; la condición, junto al verbo que limita.
- **Tabla**: etiquetas al inicio, magnitudes al final o por el decimal; cifras tabulares; unidad en la cabecera.
- **Cartel, portada o diapositiva**: una zona para reconocer y otra para consultar (láminas 14 y 15); lo que se lee
  desde el asiento más lejano, decidido primero; una palabra corta gana presencia con aire, no solo con tamaño
  (lámina 13).
- **Miniatura de video o icono de lista**: se decide en `sello.png` (160 px de ancho). Tres a cinco palabras como
  máximo, gruesas y con contraste alto, que digan algo que el título no dice.
- **Tarjeta, etiqueta, credencial, comanda**: primero lo que la distingue de sus hermanas; prueba de la tarjeta
  equivocada.
- **Hoja de respuestas, boleta o encuesta**: cada opción con su casilla en la misma fila y en una sola columna de
  lectura; opciones del mismo rango, mismo cuerpo.
- **Lista de verificación o instrucciones bajo presión**: minúsculas, pocas marcas, contraste alto, caracteres
  inequívocos.
- **Carta de restaurante**: manda el nombre del plato; cada precio pegado a su plato; ensaya el precio sin símbolo
  de moneda y sin columna alineada a la derecha, y mide con las ventas propias.
- **Formulario o ficha**: cada valor pegado a su rótulo; el peso, en lo que se localiza.
- **Poema o pieza artística**: distingue los cortes del verso de los que produce el ancho; no justifiques; describe
  en palabras la disposición si da sentido al poema.
- **Lección**: destaca la relación que se aplicará, junto a su gráfico; letra clara, que el esfuerzo vaya al problema.

## Lo que delata una composición descuidada

Fuente que no cargó y nadie notó · negrita o cursiva sintética · letra estirada o comprimida · minúsculas con
interletrado · párrafo largo centrado o en mayúsculas · justificado con ríos · dos tamaños casi iguales · sangría y
espacio a la vez · encabezado equidistante de sus dos vecinos · tres recursos de énfasis sobre la misma palabra ·
subrayado que no es enlace · título que cruza claros y oscuros sin placa · número separado de su unidad al final del
renglón · línea final de una sola palabra en un título · más familias que trabajos.

## Recursos

| Archivo | Cuándo leerlo |
|---|---|
| `references/familias.md` | Al elegir o comparar fuentes |
| `references/laminas.md` | Portadas, carteles, cabeceras, texto con imagen: patrones por problema |
| `references/casos-practicos.md` | Tarjetas, formularios, miniaturas, cartas, listas de verificación, material para niños; o cuando haga falta un ejemplo real para convencer. Trae seis pruebas más |
| `references/web-y-accesibilidad.md` | Al escribir el CSS, tablas, texto sobre imagen, WCAG, impreso |
| `references/lenguas.md` | Si hay otra lengua o escritura |
| `references/evidencia.md` | Para justificar una regla o diseñar una prueba con lectores |
| `scripts/fuentes_css.py` | Incrustar las fuentes |
| `scripts/prueba_visual.py` | Capturas y auditoría de la pieza |
| `scripts/contraste.py` | Relación de contraste de un par de colores |
