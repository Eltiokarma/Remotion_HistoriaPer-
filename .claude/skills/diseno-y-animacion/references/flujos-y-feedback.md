# Flujos de botones, formularios y feedback

Leer antes de diseñar o revisar un envío a servidor, un formulario, un checkout, guardado automático, eliminar con deshacer, avisos (toasts), carga o foco. Cifras medidas con un servidor simulado de latencia configurable (50 ms, 400 ms, 3 s, fallo, timeout, fuera de orden) en un checkout de tres pasos (laboratorio de botones, 2026-11) y en una app con skeleton, spinner e íconos animados (laboratorio de SVG).

## Envío a un servidor

En el mismo cuadro del clic:
1. **Candado** contra repetición y tono de presionado (distinto del de hover). Con candado, doble clic, triple clic y tres Enter dieron 1 pedido; sin candado, 2, 3 y 3.
2. **Indicador con retraso.** «Enviando…» aparece solo si pasan 200 ms (`corto`); si aparece, se queda al menos 320 ms (`medio`). Ningún rótulo de estado dura menos de 300 ms (umbral de «destello»: hipótesis). Con 50 ms de latencia y el indicador inmediato, «Pagando…» destelló 3 cuadros; con la regla, 0. Costo máximo: +328 ms con latencia de 210 ms; 0 desde 520 ms.
3. **Ancho fijo.** Todos los rótulos ocupan la misma celda y el botón mide lo que el más largo (`min-width`, o los rótulos apilados en una grilla con `visibility`). Cambiar el rótulo cambió el ancho 57,8 px y corrió al vecino. Los rótulos de un botón miden parecido; lo largo va como texto junto al botón, no dentro.
4. **Al confirmar**, marca con la hora («Pagado · 03:24», cifras tabulares). Es la única prueba de que el resultado es nuevo cuando el texto se repite.
5. **Si falla** (respuesta de error), texto junto a la acción, qué pasó y qué hacer.
6. **Si no hay respuesta** (timeout), el resultado es desconocido: «No sabemos si se hizo». El reintento lleva la **misma clave de idempotencia** que el primer intento. Sin clave, reintentar tras un timeout creó 2 pedidos; con clave, 1.

Tono de «ocupado»: con el tono de hover, el botón pulsado con ratón se veía igual que antes de pulsar durante 117–167 ms; con el tono de presionado, 17 ms.

## Respuestas fuera de orden y guardado automático

- Cada petición lleva un turno. Al llegar, si su turno no es el último del contexto, se descarta. Sin la regla, una cotización tardía mostró $9,90 con «Estándar» marcado y cobró $47,90 en vez de $42,50.
- «Guardado» se muestra solo si guardó la **última** versión. Medido: el guardado automático mostró «Guardado» cuando la última versión había fallado.
- «Guardar» siempre disponible aunque ya esté guardado: pulsarlo vuelve a guardar y pone la hora. Cubre el «quiero estar seguro».

## Primario con datos incompletos

No lo deshabilites. Queda disponible; al pulsarlo:
- mensaje en cada campo pendiente;
- una línea junto al botón con lo que falta («Falta completar: correo, teléfono.»);
- foco en el primer campo pendiente.

Se deshabilita solo mientras procesa, con candado y sin pasar a gris. Medido: el primario deshabilitado quedaba fuera del teclado, no daba ninguna explicación, tenía 2,81:1 y cambió 3 veces de aspecto al teclear un teléfono. Para una acción que de verdad no existe ahora (permisos, fuera de horario), aspecto de deshabilitado de `color.md` y el motivo escrito al lado.

## Validación

- El error aparece al salir del campo o al enviar, nunca mientras se escribe. En campos de largo fijo (tarjeta, código), también al completar el largo.
- Una vez visible, se actualiza en cada pulsación y se va apenas el valor es válido.
- Medido: validando al teclear, un correo válido mostró error en 18 de 20 pulsaciones; al salir, en 0. Validar solo al enviar no avisó al salir de un correo mal escrito.
- **Espacio reservado** en el CSS desde la primera pintura, nunca puesto por un script (la reserva por script produjo su propio salto al cargar). El mensaje cabe en una línea en la pantalla más angosta: ≤ 40 caracteres a 360 px con texto de 14 px, o reserva dos. Un mensaje de 68 caracteres empujó 21 px pese a la reserva.

## Eliminar, deshacer y avisos

- **Deshacer vive donde estaba lo eliminado.** La fila deja un hueco del mismo alto con «"Trabajo" eliminada · Deshacer» hasta salir del paso, y el foco pasa a ese botón. Al deshacer, vuelve en el mismo orden y el foco regresa a su control.
- Un aviso flotante puede irse solo **solo** si lo que dice ya queda escrito en su sitio (marca con la hora, fila eliminada) y no lleva la única vía de una acción. Medido:
  - el aviso que no se va solo tapó el 100 % del primario en 360 px; tres avisos apilados ocuparon el 32 % de la pantalla y «Deshacer» quedó a 9 tabulaciones;
  - el aviso que se va solo a los 5 s borró la dirección en el servidor sin que nadie lo pidiera: era un límite de tiempo para deshacer.
- Una confirmación de una palabra sobre la acción recién hecha («Copiado», «Guardado») se queda hasta la siguiente interacción y se anuncia por `aria-live`. No vuelve por tiempo (hipótesis de lectura; implementado sin problemas).

## Foco y anuncios

- **Foco visible**: contorno de 2 px, separado 2 px del control (`outline-offset: 2px`), de 3:1 o más contra la superficie donde cae. Con separación 0, el anillo se fundió con el primario (1:1).
- El color del foco es un **token por superficie**: un solo color dio 2,23:1 sobre el aviso oscuro; por superficie, 11,14:1.
- Un contenedor con `overflow` deja 4 px de relleno: si no, el anillo se corta en 3 de 4 lados.
- Los cambios de estado se anuncian sin mover el foco, en una región `role="status"` que existe desde la carga, vacía.
- **Si lo que tenía el foco desaparece** (eliminar, descartar), el foco pasa a lo que ocupa su lugar (Deshacer) o al vecino siguiente, nunca al documento. Medido en dos laboratorios: sin la regla, el foco cayó en `body`.

## Zonas táctiles

Las terciarias tienen aspecto de enlace, no zona de enlace: un enlace que actúa mide 44 px de alto con relleno invisible. «Eliminar» con estilo de texto midió 52 × 21 px.

## La acción principal no se mueve

- Mismo lugar en todos los estados **y en todos los pasos** de un flujo.
- En celular, barra fija abajo (`position: fixed`), no `sticky`: sticky solo pega si el contenido desborda y el primario quedó en y = 635, 676 y 559 px en los tres pasos.
- Los vecinos que dejan de servir se esconden con `visibility: hidden`, no se quitan: quitar «Volver» tras pagar ensanchó el primario 82 px.
- En escritorio el primario siguió cambiando de posición entre pasos porque va después del contenido. No se decidió si la regla aplica ahí.
- Con teclado virtual abierto, una barra fija podría tapar el campo: no se probó en dispositivo real.

## Esperar un resultado: barra, skeleton o spinner

| Indicador | Cuándo | Regla |
|---|---|---|
| Barra determinada | El avance se mide (bytes, «2 de 6 fotos») | `lineal`, con la cifra al lado |
| Skeleton | Se conoce la forma de lo que llega | El mismo componente con relleno vacío y las mismas reglas de layout, con la cantidad conocida o una sola fila; nunca una cantidad inventada |
| Spinner | Dentro del control que disparó la acción, o en una región de forma desconocida | Tope de 5 s (abajo) |

- Desplazamiento del contenido de abajo al llegar los datos: skeleton con la cantidad correcta, 0 px; spinner, 104 px; skeleton con cantidad inventada, −144 y −216 px; skeleton de alto fijo cuya fila real se partía en dos líneas en celular, 255 px.
- Al llegar el resultado, el éxito empieza en ese mismo cuadro, sin esperar a que el giro termine su vuelta.
- **Tope de 5 s.** Un indicador puede girar sin tope solo si bloquea la única tarea posible (excepción «esencial» de WCAG 2.2.2; texto de WCAG citado de memoria, sin verificar en línea). Si convive con contenido usable, a los 5 s deja de moverse y lo reemplaza un texto fijo que diga qué pasa («Sigue cargando. Con poca señal puede tardar.»), con Cancelar o Reintentar. Un contador que se actualiza cada segundo también cuenta como movimiento.

## Verificación propia de este tema

- **Matriz de red.** Recorre cada transacción con el servidor en 50 ms, 400 ms, 3 s, fallo, timeout y fuera de orden, y cuenta los registros del servidor. Sin servidor de prueba, intercepta con Playwright `page.route`: espera antes de `route.fulfill(...)` para la latencia, `fulfill({ status: 503 })` para el fallo, no respondas para el timeout, y registra `route.request().postData()` para contar envíos y claves. El cobro doble y el «Guardado» falso solo aparecieron con timeout y fuera de orden; con 400 ms todo se veía bien.
- **Saltos medidos por cajas, no por CLS.** Mide la caja del control siguiente y de la acción principal antes y después de cada cambio de estado (`scripts/saltos.js`). El CLS estándar dio 0 para el salto de 21–42 px de un error, porque ignora lo que ocurre en los 500 ms posteriores a una entrada de la persona; con 216 px de salto de un skeleton dio solo 0,02–0,10.
- **Sin vista.** Revisa el árbol de accesibilidad (`locator.ariaSnapshot()` o `Accessibility.getFullAXTree` por CDP; `page.accessibility.snapshot()` ya no existe en Playwright reciente): roles, nombres, región `status` y dónde queda el foco tras cada acción.
- Clic doble, clic triple y Enter repetido en cada botón que envía.
