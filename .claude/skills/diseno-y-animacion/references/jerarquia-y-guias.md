# Jerarquía, intención y guías visuales

Leer antes de diseñar o revisar una landing, una página larga, un estado vacío, un onboarding o un recorrido guiado, y siempre que la queja sea «no sé dónde mirar», «se ve plano», «no destaca» o «todo compite». Es el puente con `estructura-visual-motion` (Block): aquí va lo que de esa teoría se comprobó en UI. Cifras de una landing con 15 variantes y una app con recorrido de 3 pasos, a 1440×900 y 390×844 (laboratorio de intención, 2026-11).

Las cuotas y órdenes de atención salen de `scripts/prominencia.py`, un modelo de contraste visual que no está validado con personas ni con seguimiento ocular y subestima el texto. Sirve para comparar variantes de una misma pantalla, no para afirmar dónde mira alguien.

## Una acción principal por vista

- En una página con scroll, el «contexto» es lo que entra en la pantalla, no la sección.
- Si en celular hay barra fija con la acción principal, escóndela mientras otra instancia de la misma acción esté a la vista. Sin esa regla, el 40 % de las posiciones de scroll mostraba dos acciones principales idénticas; con ella, el 2 %, y la cuota de la acción subió de 13,1 % a 20,4 %.
- Lo que se esconde porque su duplicado entró en la vista, o porque la persona hizo scroll, no cuenta como «desaparecer solo». Sí cuentan los mensajes, los pasos y las pistas (hipótesis de lectura de la regla).

## Bajar la competencia antes de subir el énfasis

Comprobado: sin tocar el botón, la acción pasó del 3.º al 1.er lugar en el orden predicho.
- Quitar el primario de todo lo que no es la acción (un canal de agua turquesa, íconos) la subió del 3.º al 2.º lugar.
- **Agrupar los valores de la ilustración** en un tercio de la escala de grises la subió al 1.º. Las masas oscuras y compactas (una figura, sombras) le ganan a la acción en el primer vistazo: con la figura en `#1b3332` el primer lugar del orden predicho era la figura; en `#6f8080`, el botón.
- Para el peso de una ilustración junto a un botón, la cifra está en `iconos-y-svg.md`: pico de la ilustración ≤ 0,5 del pico del botón.

## Tres pasadas, no solo grises

| Pasada | Pregunta |
|---|---|
| Grises | ¿Se entiende qué hacer sin color? |
| 1/8 del tamaño, ampliado sin suavizar | ¿Qué masa domina? |
| Color | ¿Algo más saturado compite con la acción? |

Una excepción de saturación solo se juzga en la tercera: en grises, dos variantes dieron la misma cuota (8,3 y 8,4 %) aunque en color una ganaba claramente porque había quitado un turquesa que competía.

## Plan de página (constantes, progresión, excepción)

La idea de Block (contraste sube la intensidad, afinidad la baja) es lo único que dio un clímax medible: intensidad del cierre 1,01× la mediana siguiendo solo las reglas de UI, 2,07× con el plan.

Antes del color, en una página larga:
1. **Constantes**: tipo, rejilla, radios, paleta, tratamiento de tarjetas.
2. **Una sola variable que progresa** hacia el cierre, por ejemplo el valor del fondo de claro a oscuro.
3. **Una sola excepción reservada, del tamaño de lo que hay que mirar**: un control, no una sección. Con toda la sección final en oscuro, la sección se volvió prominente y el botón no: su cuota bajó de 12,1 % a 6,1 %.
4. Si la sección de cierre cambia de valor, ese valor sigue hasta el pie. El borde entre un cierre oscuro y un pie claro se llevó el 21,6 % de la vista; con el pie oscuro, 4,5 %.
5. No uses el mismo tratamiento de excepción dos veces en una vista: el plan recomendado oscuro y el cierre oscuro, juntos, se repartieron la prominencia.
6. Si el fondo progresa, la acción conserva **un solo color** que pase 3:1 contra los dos extremos y con texto a 4,5:1. Cambiar el relleno de la acción entre secciones la convierte en dos acciones (hipótesis: los contrastes se calcularon, el efecto en prominencia no se midió).

**Gráfico de intensidad.** Captura la vista cada 40 px de scroll (`window.scrollTo` y `screenshot`). Para cada captura, en L de OKLab: C = desviación estándar de L / 0,35; D = fracción de píxeles con |∇L| > 0,08 a media resolución / 0,12; S = mayor masa conexa a 1/8 cuyo L se separa más de 0,25 de la mediana / 0,50; I = media de C, D y S (el laboratorio sumó además el movimiento entre capturas). Las referencias son arbitrarias: sirven para comparar variantes de la misma página, no entre páginas. Grafica I contra la posición. Una curva plana significa que nada se reserva; el máximo debe caer donde está la decisión. Los revelados al hacer scroll reparten picos en cada bloque y hunden el cierre (0,95× la mediana).

## Guías: líneas, miradas, flechas

- Una línea guía o la mirada de una figura **no** subieron la prominencia de la acción: la línea sumó su propia masa (14,5–16,6 % de la vista) y la cuota del botón bajó 1,5 puntos. La mirada de la figura no cambió nada medible.
- Úsala solo si su valor queda agrupado con el fondo, termina pegada a la acción y no cruza texto. Mide la cuota de la acción con y sin ella.
- Que la dirección oriente la mirada de una persona es hipótesis: el modelo solo ve masa, no dirección.

## Recorrido guiado (coach marks, spotlight)

Oficio «Atención». Receta comprobada:
- El foco aparece `corto` `lineal`. Entre pasos, traslado `trasladar` con el token de su recorrido (≤ 200 px `corto`, ≤ 320 px `medio`, ≤ 480 px `largo`); si es mayor, **fundido** (sale `micro` `irse` donde está, entra `corto` `llegar` en el destino a mitad de la salida). Un foco que viaja abierto ilumina contenido ajeno 317–350 ms de cada 480; fundido, 0 ms. Aun en `largo`, cruzar 1465 px iba a 2949 px/s.
- El texto vive en una **bandeja fija** que no tapa el objetivo (reserva su alto) y cambia en `micro` `lineal`. Con bandeja, texto legible y «Siguiente» usable a 92–145 ms; con el globo anclado al objetivo, a 465–640 ms, y el botón saltaba 638–1163 px entre pasos.
- «Siguiente» es **secundario** y no se mueve. La acción del paso es la principal, y hacerla también avanza. Con «Siguiente» sólido, el primer lugar del orden predicho era «Siguiente» y no el objetivo; como secundario, el objetivo pasó a 1.º.
- Nada avanza por tiempo. Un latido doble al llegar, como máximo: a los 5,5 s no queda ninguna animación viva.
- Movimiento reducido: el foco aparece en el destino.
- Que fundir el foco desoriente menos que trasladarlo no se probó con personas.

## Revelar al hacer scroll

- Cumple un oficio solo si lo que aparece explica un orden o una relación que el scroll recorre (un proceso por pasos, una línea que une partes). Va ligado a la posición, no al tiempo, y es reversible. Títulos, tarjetas, precios y botones no se revelan: ya están. (La mitad negativa está comprobada; que un revelado con oficio ayude es hipótesis.)
- `animation-timeline: view()` deja el contenido a medio revelar mientras la página está quieta, y al final de la página para siempre: el botón final quedó en opacidad 0,579 (2,46:1, se veía deshabilitado). Si lo usas, el rango termina al entrar (`entry 100%`), nunca en `cover`, y no lo apliques a acciones, cifras ni al último tramo.
- Con IntersectionObserver, oculta solo bajo `html.js` y con `prefers-reduced-motion: no-preference`. Sin eso, sin JS la página quedó en blanco. Tras un salto por ancla, lo pedido está legible al instante (los planes tardaban 500 ms en verse enteros).

## Tipografía y texto en ilustraciones

- `system-ui` resuelve a la fuente instalada, que puede ser Inter (lo era en este Chromium de Linux). Comprueba en qué fuente cae (`CDP CSS.getPlatformFontsForNode`) y anótalo como decisión del sistema, no como costumbre.
- El texto dentro de una ilustración SVG se mide en pantalla, al ancho más angosto: 12 px o más. Los rótulos de 14 px de un `viewBox` se veían a 8,9 px en celular. Si no llega, quítalo de la ilustración o pásalo a HTML.

## Costumbres en las que se cayó por inercia (aun con la lista a la vista)

Inter vía `system-ui`; todas las tarjetas con el mismo radio y la misma sombra; tres tarjetas de funciones iguales; ícono dentro de un cuadrado tintado encima de cada tarjeta; antetítulo sobre el titular; fila de nombres como «logos» de prueba social. Revisa la lista contra la pantalla terminada, no de memoria.
