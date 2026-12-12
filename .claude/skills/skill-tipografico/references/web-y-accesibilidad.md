# Composición en HTML/CSS, accesibilidad e impreso

Léelo al construir una pieza en HTML o SVG, o cuando haya que justificar una cifra.

## Contenido

1. Base CSS de partida
2. La marca dice la función; el estilo, la apariencia
3. Espacios y signos que mantienen unido el sentido
4. Texto sobre imagen
5. Tablas y cifras
6. Umbrales WCAG 2.2 y cómo ensayarlos
7. Impreso y proyección
8. Otros soportes (SVG, Word, diapositivas)

## 1. Base CSS de partida

Valores iniciales, no leyes: cada uno se confirma mirando renglones completos al tamaño final.

```css
/* pega antes las reglas @font-face que genera scripts/fuentes_css.py */
:root{
  --texto:"EB Garamond", Georgia, serif;      /* familia de lectura */
  --rotulo:"Source Sans 3", Arial, sans-serif;/* solo si resuelve un trabajo nombrable */
  font-synthesis:none;                        /* que un corte ausente se note */
}
html{font-size:100%}                          /* respeta el tamaño que eligió el lector */
body{font:1.125rem/1.5 var(--texto); margin:0; padding:clamp(1rem,4vw,3rem)}
p,li{max-inline-size:65ch}                    /* ~66 caracteres; margen orientativo 45-90 */
p{margin:0 0 1em; hyphens:manual}             /* separación por margen… */
.relato p{margin:0} .relato p+p{text-indent:1.5em} /* …o por sangría: una de las dos */
h1,h2,h3{line-height:1.15; text-wrap:balance; margin:2em 0 .4em} /* cerca de lo que presentan, lejos de lo anterior */
h1{font-size:clamp(2rem,5vw,3.5rem)}
.versales{text-transform:uppercase; letter-spacing:.06em; font-size:.8em} /* rótulo corto en mayúsculas */
table{font-variant-numeric:tabular-nums lining-nums}
p{orphans:2; widows:2} h2,h3{break-after:avoid}
```

Notas:
- `ch` es el ancho del cero de la fuente: `65ch` aproxima la medida, pero el recuento real cambia con la familia
  (una frase llena de íes ocupa menos que una con muchas emes). Cuenta en la pieza.
- 18 px con altura de línea 1,5 da 27 px entre líneas de base. En títulos de dos líneas puedes cerrar hasta donde
  ambas se reconozcan como una frase y las tildes conserven aire.
- `letter-spacing: .02em` es el 2 % del cuerpo. En prosa, cero. En mayúsculas breves, un poco.
- Justificar pide tres cosas a la vez: columna ancha, `lang` correcto y `hyphens:auto`. Si aparecen calles blancas,
  cambia una sola cosa (ancho, partición o alineación al inicio) y relee el párrafo entero.
- No pongas alturas fijas a cajas con texto: al aumentar el interlineado, el contenido se recorta.
- En pantallas pequeñas, una sola columna: imagen, pie y comentario en ese orden.
- No reduzcas el cuerpo de lectura en el teléfono. GOV.UK lo hacía (19 px bajaba a 16) y en 2022 lo revirtió por
  accesibilidad: hoy el párrafo es de 19 px en todas las pantallas y no existe nada por debajo de 16. En la media
  query se encogen títulos y márgenes; el párrafo se queda. Detalle en `casos-practicos.md`, caso 6.

## 2. La marca dice la función; el estilo, la apariencia

| Lo que el texto hace | Marca | Apariencia habitual |
|---|---|---|
| Énfasis de voz («Yo pedí *dos* copias») | `em` | cursiva |
| Importancia, gravedad, urgencia | `strong` | negrita |
| Título de una obra dentro de la prosa | `cite` | cursiva |
| Pasaje pertinente ahora (búsqueda, repaso) | `mark` | fondo de color |
| Acción que se puede seguir | `a` | subrayado |

- Dos cursivas pueden cumplir funciones distintas aunque se dibujen igual: márcalas distinto.
- Si una instrucción debe conservar su importancia al oírla sin entonación, dilo también con palabras.
- El subrayado se reserva para enlaces. Ajusta `text-underline-offset` y `text-decoration-thickness` para que no
  choque con los descendentes de «g» y «p». Los enlaces deben distinguirse antes de recibir el foco.
- Si cada color significa una clase de anotación, añade el rótulo («Definición», «Excepción»). Prueba: la página en
  blanco y negro.
- Niveles de encabezado por relación entre secciones; la apariencia se ajusta aparte.
- El orden del código es un recorrido: con los estilos desactivados, cada pie debe seguir a su imagen y cada
  actividad conservar su sala.

## 3. Espacios y signos que mantienen unido el sentido

- Número y unidad: espacio indivisible (`&nbsp;`), «20 °C», «18 h», «12 kg». Grados de ángulo, pegados: «20°».
- Cifra y lo que cuenta («Fila 12», «pág. 7», «Sala 3»): espacio indivisible para que no se separen al final del renglón.
- En español, los signos de apertura y cierre van pegados a lo que enmarcan: «¿Vienes?».
- Título de libro en cursiva dentro de la prosa; título de capítulo entre comillas: «El regreso», de *Las ventanas
  del norte*. Mayúscula solo en la primera palabra y en los nombres propios.
- Para ortografía y puntuación más allá de esto, el criterio de redacción manda sobre el tipográfico.

## 4. Texto sobre imagen

En orden de seguridad:
1. **Zona reservada**: un panel liso para las palabras (láminas 10 y 15). Lo más estable.
2. **Placa** bajo el título: cubre la textura en toda la zona de lectura (`background` con `padding` en el propio texto).
3. **Halo**: sigue el contorno de cada letra. `text-shadow:0 0 .12em #000, 0 0 .3em #000` o `paint-order:stroke` con
   `-webkit-text-stroke`. Separa el borde del fondo inmediato.
4. **Sombra desplazada**: evoca relieve en un título breve, pero deja expuesto el borde opuesto de las letras claras.
5. `box-shadow` da relieve al recuadro, no a las letras.

Mide el contraste donde cada letra toca el fondo, sobre todo donde cambian las luces, y repite con el recorte del
teléfono: la misma palabra puede caer sobre otra zona de la foto.

## 5. Tablas y cifras

- Etiquetas alineadas al inicio; magnitudes comparables, al final, o por el separador decimal si mezclas precisiones.
- `font-variant-numeric: tabular-nums`: unidades, decenas y centenas quedan unas bajo otras. Comprueba en
  `fuentes_css.py --listar` que la familia las trae; si no, usa otra familia para las cifras.
- La unidad común va en la cabecera de la columna.
- Monoespaciada solo cuando reproduces un registro de ancho fijo o un código. Los datos van en `<table>` con `<th>`.

## 6. Umbrales WCAG 2.2 (nivel AA salvo indicación)

| Criterio | Qué pide | Ensayo |
|---|---|---|
| 1.4.3 Contraste | 4,5 a 1 en texto ordinario; 3 a 1 en texto grande (≥ 24 px, o ≥ 18,67 px en negrita). Exentos: logotipos y texto decorativo | `scripts/contraste.py`; revisa estados de enlace, texto dentro de un resaltado y la peor zona del fondo |
| 1.4.12 Espaciado | Con interlínea 1,5, párrafo 2, letras 0,12 y palabras 0,16 (× cuerpo), todo sigue visible y usable | `prueba_visual.py` lo aplica y busca recortes |
| 1.4.4 Tamaño | Texto al 200 % sin perder contenido ni función | zoom del navegador |
| 1.4.10 Reajuste | A 320 px CSS de ancho se lee sin desplazamiento lateral (salvo mapas o tablas que exigen dos dimensiones) | `estrecha.png` |
| 1.4.8 (AAA) | Mecanismo para ≤ 80 caracteres por línea (40 en CJK) y texto sin justificar | puede darlo el navegador |

Referencia de taller: carbón `#252525` sobre amarillo `#FFDE7A` da 11,67 a 1; blanco sobre ese amarillo, 1,31 a 1.
El resaltado depende de la pareja de colores, no del fondo solo.

## 7. Impreso y proyección

- Público general: parte de 12 pt; considera 14 pt si habrá lectores con pérdida de visión. Confirma con una muestra
  en el papel y la tinta previstos.
- Margen interior: pruébalo con dos hojas enfrentadas; la encuadernación se come papel.
- Evita la línea huérfana (comienzo de párrafo solo al pie) y la viuda (final solo en la cabecera siguiente);
  mantén el título junto a las primeras líneas que introduce.
- Cartel o diapositiva: decide qué debe leerse desde el asiento más lejano e imprime o proyecta al tamaño previsto.
  Intervienen la distancia, la luz ambiente y la superficie.
- Retícula: una guía para el borde de la imagen y otra para el comienzo del texto; repítelas en páginas de extensión
  desigual y mira si todavía sirven.

## 8. Otros soportes

- **SVG**: pega las `@font-face` dentro de `<style>` en el propio SVG. El texto en SVG no se ajusta solo: cada
  renglón es una decisión tuya, así que cuenta caracteres. Añade `<title>` y `<desc>`.
- **Word, PowerPoint, PDF generado con bibliotecas**: las fuentes del skill no viajan dentro de un .docx o .pptx.
  Usa familias que el destinatario tenga o dile cuáles instalar, y declara la limitación. Los criterios de espacio,
  jerarquía y énfasis valen igual.
- **Imagen final (PNG)**: el texto deja de ser texto. Entrega también el contenido en palabras (alt o descripción).
