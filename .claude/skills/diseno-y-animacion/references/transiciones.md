# Transiciones y continuidad

Leer antes de animar un cambio de pantalla, lista → detalle, menú, modal, pestañas, listas que aparecen o cualquier relevo de contenido. Cifras medidas en Chromium 153 sin GPU, a 390×844 y 1280×800 (laboratorio de transiciones, 2026-11).

## Duración por recorrido, no por pantalla

Elige el escalón por el recorrido en px del objeto que más se mueve:

| Recorrido | Token | Velocidad media |
|---|---|---|
| ≤ 200 px | `corto` | ≤ 1000 px/s |
| ≤ 320 px | `medio` | ≤ 1000 px/s |
| ≤ 480 px | `largo` | ≤ 1000 px/s |
| > 480 px | Fundido: sale `micro` `irse` donde está, entra `corto` `llegar` en el destino con 64 px de desplazamiento como máximo, a mitad de la salida (sin medir en cambios de pantalla: hipótesis) | — |

- La regla vieja («hasta un tercio de pantalla») daba resultados opuestos: el mismo panel de 320 px caía en `largo` en celular y en `medio` en escritorio. Una transición a pantalla completa en `largo` llega a 2222 px/s de pico en 390 y a 7292 px/s de pico en 1280 (120 px por cuadro).
- El objeto compartido (lista → detalle) es la excepción: su recorrido lo fija el layout. Usa `largo` y no subas a `paso`.
- Los umbrales salen del ancla del propio sistema (panel de 320 px en `medio` ≈ 1000 px/s). Las velocidades están medidas; que 1000 px/s sea el límite percibido es hipótesis.

## Lista → detalle

- El marco crece desde la tarjeta como **superficie vacía**. El texto de la tarjeta no viaja ni se escala: se va al empezar. (Si el texto va dentro del marco que crece, se escala ×3,5 en escritorio.)
- La imagen viaja solo con traslado y **escala uniforme**. Con la misma relación de aspecto en lista y detalle; si cambia, recórtala con `clip-path: inset(… round r)`, nunca con `scale` por eje (con escala por eje, el círculo de prueba llegó a razón 0,75).
- El radio de un marco que cambia de proporción tampoco se anima con `scale` por eje: a escala (0,24; 0,52), 16 px se ven como 3,8 × 8,3 px. Usa `clip-path` con `round`.
- La **acción principal del destino no espera al texto**: entra `corto` desde `largo − corto` (280 ms) para terminar con el marco. Así es visible y clicable a ≈ 350 ms en vez de 610–685 ms.
- No aceptes clics en un control con opacidad menor a 0,5: con FLIP el botón aceptaba clics desde 1 ms siendo invisible.
- **Volver a media carrera** invierte la animación desde donde va (`animation.reverse()`), sin salto.
- Con movimiento reducido se pierde el recorrido y la atención salta (729 px en escritorio): al volver, devuelve el foco a la tarjeta de origen con `focus({ preventScroll: true })` y que se vea.

### View Transitions frente a FLIP

| | View Transitions (por defecto) | FLIP con Web Animations |
|---|---|---|
| Puntero durante la transición | Bloqueado hasta el final (primer clic a 535–611 ms; `pointer-events: none` no lo cambia). Teclado sí responde | Libre |
| Interrumpir | Salta al estado final (370–484 px) | `reverse()` sin salto |
| Cambio de relación de aspecto | Dos imágenes de distinto tamaño durante 160 ms | Recorte con `clip-path` |
| Recorte del padre | El elemento con nombre lo pierde (la esquina redondeada pasa a recta en el cuadro 0) | Se conserva |

Usa View Transitions solo si no se espera actuar ni volver durante la transición, y con la misma relación de aspecto en origen y destino. Si no, FLIP:

```js
// FLIP con escala uniforme y recorte centrado (como object-fit: cover).
// El elemento ya está en su lugar final; `de` y `a` son DOMRect de origen y destino.
// Comprobado: el cuadro 0 coincide con el rectángulo de origen y el último con el de destino.
function flip(el, de, a, ms = 480, curva = 'cubic-bezier(0.4, 0, 0.2, 1)', radio = 12) {
  const s = Math.max(de.width / a.width, de.height / a.height);
  const iw = (a.width - de.width / s) / 2, ih = (a.height - de.height / s) / 2;
  const dx = de.left - a.left - iw * s, dy = de.top - a.top - ih * s;
  return el.animate([
    { transformOrigin: '0 0', transform: `translate(${dx}px, ${dy}px) scale(${s})`,
      clipPath: `inset(${ih}px ${iw}px round ${radio / s}px)` },
    { transformOrigin: '0 0', transform: 'none', clipPath: 'inset(0px 0px round 0px)' },
  ], { duration: ms, easing: curva, fill: 'both' });
}
// Volver a media carrera: anim.reverse()
```

## Escalonado

- **Lista de una columna**: escalona los seis primeros con Δ = 40 ms; los siguientes entran con el sexto, nunca antes ni sin animar. Sin animar, los siguientes aparecen antes que el segundo (30 inversiones de orden).
- **Grilla**: escalona por filas, Δ = 40 ms por fila, cada fila entera a la vez. Por elemento, la fila 2 arranca en dos tiempos. Por filas: 0 inversiones y 240 ms visibles en vez de 400.
- Si el total pasa de 500 ms, escalona solo los primeros (o las primeras filas) o por grupos.

## Relevo en el mismo lugar

Pestañas, copiar → copiado, un rótulo que cambia, un ícono que reemplaza a otro:

- La entrada empieza a mitad de la salida: sale en `micro` `irse` y entra en `corto` `llegar` con 60 ms de retardo.

| Arreglo | Dos textos sobre 30 % | Sin nada legible | Legible a los |
|---|---|---|---|
| A la vez | 80 ms | 0 ms | 120 ms |
| En serie | 0 ms | 40 ms | 240 ms |
| Entrada a mitad de la salida | 20 ms | 0 ms | 180 ms |

- En serie, el lugar queda vacío un instante y parece un fallo (el ícono de copiar llegó a 0 % de tinta en el ms 120).
- Si los separa una superficie opaca que tapa (un marco), pueden solaparse desde el inicio (hipótesis, sin medir).

## Curva de la opacidad

La opacidad que acompaña a un desplazamiento usa la curva de ese desplazamiento; `lineal` es para cambios que son solo de opacidad o de color. Es una **convención** para que el sistema decida siempre igual, no un resultado medido. Lo medido es que la elección cambia el resultado: con la entrada a mitad de la salida, la curva del movimiento dio 20 ms de doble exposición y `lineal` dio 30 ms sin texto legible; con entrada simultánea, 80 ms frente a 20 ms de doble exposición.

## Lo que funcionó tal cual

- Panel `medio` `llegar` al abrir y `corto` `irse` al cerrar, como transición CSS de `transform`: cinco toques rápidos terminan en la última intención, sin salto, y asienta 133–150 ms después del último toque. Una curva simétrica responde peor.
- Movimiento reducido con fundidos `corto` `lineal` y los mismos retardos: 0 px de desplazamiento, mismo orden, estados finales idénticos píxel a píxel.

## Verificación propia de este tema

- **Cuadro 0.** Lo que muestra el origen al empezar debe ser igual al origen en reposo (radio, texto, recorte). En las tres técnicas literales el cuadro 0 cambiaba.
- **Cuadros intermedios densos** (cada 40 ms) en lista → detalle: el doble contorno de View Transitions solo existe entre 160 y 320 ms; con cuadros a 0, 120 y 480 ms pasa inadvertido.
- Mide la razón de aspecto de lo que identifica al objeto en cada cuadro: debe quedar en 1,00 ± 0,02.
- Mide los tres relojes: primer cambio visible, primer clic efectivo sobre un control visible (opacidad ≥ 0,5) y final visual.
- Interrumpe: volver a media carrera y alternar cinco veces rápido.
