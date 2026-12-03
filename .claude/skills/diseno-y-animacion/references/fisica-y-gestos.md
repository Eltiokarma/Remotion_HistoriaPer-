# Física y gestos

Leer antes de implementar algo que sigue al dedo: hojas (bottom sheets), tarjetas que se descartan deslizando, carruseles, deslizadores con inercia, o cualquier panel con resorte. Cifras medidas en Chromium con gestos sintéticos de Playwright a 60 Hz (laboratorio de física, 2026-11). Lo marcado «hipótesis» no se probó con personas.

## Resortes

Todos con **masa 1** y posición en px. Si la herramienta usa otra masa, multiplica la amortiguación por √masa: con masa 2 y amortiguación 34, `asentar` rebota un 5 %.

| Token | Rigidez · amortiguación | ζ | Desde reposo | Al 95 % | Quieto (±0,5 px) |
|---|---|---|---|---|---|
| `asentar` | 300 · 34 | 0,98 | sin rebote | ≈ 270 ms | 410–520 ms (100–600 px) |
| `rebotar` | 180 · 12 | 0,45 | sobrepasa 21 % | — | 0,87 / 1,08 / 1,14 s (100 / 300 / 600 px) |

- `asentar` se siente como `medio` (llega al 95 % en ≈ 270 ms), pero no se queda quieto hasta los 410–520 ms. No lo cuentes como 320 ms para el reloj de disponibilidad: la acción siguiente no espera al resorte.
- Con velocidad heredada mayor que 20 × la distancia restante (px/s), `asentar` sobrepasa: 7–8 px con 100 px restantes a 3000 px/s. Es correcto (lo lanzó la persona) y no se corrige.
- `rebotar` es solo oficio «Carácter», en un gesto suelto de 100 px o menos. Más allá rompe el tope de un `paso` (900 ms), y ni a 100 px cabe junto con anticipación y acción.
- **Integración.** Subpasos de 1 ms o la solución exacta; nunca un paso por cuadro. Con un paso por cuadro (Euler semiimplícito) el recorrido se desvía 61 px a 30 Hz, 23 px a 60 Hz y 10,8 px a 120 Hz (600 px, 3000 px/s). Está en reposo cuando queda a menos de 0,5 px y por debajo de 10 px/s: ahí se fija en el destino.

```js
// Resorte con subpasos de 1 ms. dtMs es el tiempo real del cuadro (16,67 a 60 Hz):
// el resto fraccionario se acumula en s.resto para no adelantar el reloj.
// Devuelve true cuando quedó en reposo.
function pasoResorte(s, destino, dtMs, k = 300, c = 34, m = 1) {
  s.resto = (s.resto || 0) + dtMs;
  const n = Math.floor(s.resto); s.resto -= n;
  for (let i = 0; i < n; i++) {
    const a = (-k * (s.x - destino) - c * s.v) / m;
    s.v += a * 0.001; s.x += s.v * 0.001;
  }
  if (Math.abs(s.x - destino) < 0.5 && Math.abs(s.v) < 10) { s.x = destino; s.v = 0; return true; }
  return false;
}
```

`scripts/resorte.js` simula cualquier par rigidez/amortiguación y da ζ, sobrepaso y tiempos.

## El gesto, paso a paso

1. **Mientras se arrastra**, sigue al dedo uno a uno: `transform` en el mismo `pointermove`, sin transición ni curva. Medido: 0 px de error.
2. **Velocidad de salida**: regresión o diferencia sobre los últimos 100 ms hasta soltar. Si el dedo estuvo quieto ese tiempo, es 0. Con solo los dos últimos eventos queda una velocidad vieja (1437–1645 px/s tras 300 ms quieto) y la hoja sale lanzada.
3. **Destino**: proyecta dónde se detendría, `reposo = posición + velocidad × 0,2 s` (desaceleración 0,995 por ms), y elige el estado más cercano a ese reposo. Acertó 7 de 7 gestos sintéticos, con intenciones supuestas por quien los diseñó. Con «siguiente estado si v > 500 px/s» acertó 6 de 7. Con 0,99 se pierden los toques rápidos; con 0,998 un arrastre lento sube y un lanzamiento se salta el estado medio (hipótesis: calibrado con gestos sintéticos).
4. **Hacia el destino** va con `asentar`, heredando la velocidad.
5. **Más allá del límite** resiste con `d·0,55·L/(L + 0,55·d)`, donde d es lo que el dedo pasó el límite y L el espacio libre hasta el borde de la pantalla. Así nunca sale ni desaparece (con L = alto de pantalla, la hoja se sale por arriba o desaparece entera por abajo). Al soltar fuera del límite vuelve con velocidad 0.
6. **Siempre hay otra forma** de hacerlo sin arrastrar: botones de estado, flechas y Esc en el agarre, Suprimir en lo descartable, «Deshacer».

```js
function goma(d, L, c = 0.55) { return (d * c * L) / (L + c * d); }
function destino(y, v, estados) {             // v en px/s
  const reposo = y + v * 0.2;
  return estados.reduce((a, b) => Math.abs(b - reposo) < Math.abs(a - reposo) ? b : a);
}
```

## Descartar deslizando

- Se descarta si `|x + v·0,2 s|` pasa de medio ancho; si no, vuelve con `asentar`.
- El resorte apunta justo fuera de la pantalla (ancho + margen), no más lejos: sale en ≈ 250 ms con 14–15 cuadros visibles. Apuntar al doble del ancho lo saca en 81 ms con un salto de 218 a 4064 px/s.
- Lo descartado deja «Deshacer» en su hueco, disponible desde que se suelta, aunque el resorte siga.
- Lo que se aleja conserva su opacidad. Una capa translúcida con texto sobre otra con texto deja leer las dos a la vez (4 de 6 cuadros con «Deshacer» visible a través del aviso).

## Hojas (bottom sheets)

- La hoja es más alta que su estado más abierto: deja bajo el borde inferior al menos lo que puede subir con la goma. Sin reserva se ven 40,5 px de fondo al tirar.
- Agarre de 44 px de alto como mínimo (el típico de 24 px falla «Acceso»).
- **Un solo motor.** Si el panel también se arrastra o queda asomado, botones y teclado usan el mismo `asentar` que el gesto. Con la receta de panel (`corto` `irse` al cerrar) la hoja llegó a 2564–3868 px/s y paró en seco; con resorte, el último cuadro va a 35 px/s. Cuesta 509 ms en vez de 232, y vale la pena.
- Conflicto entre arrastrar la hoja y desplazar su lista: no se probó.

## Interrupción

- Obedece la última intención desde la **posición pintada**, leída del `transform` calculado (`getComputedStyle(el).transform` o el estado del motor), nunca del estado de destino. Leído del destino, la hoja salta 157–279 px bajo el dedo.
- Agarrar algo en movimiento lo detiene bajo el dedo, sin salto y con velocidad 0. Un botón pulsado a media carrera parte de ahí, con la velocidad que lleva.

## Movimiento reducido

- El arrastre sigue al dedo: lo mueve la persona.
- Al soltar, el resto del recorrido se resuelve sin traslado: el objeto pasa al destino en un cuadro y su contenido se funde `corto` `lineal`.
- Si sale una capa con texto y entra otra en el mismo lugar, nunca fundido cruzado completo: dejó dos textos encimados 200 ms. Usa el relevo del SKILL.md solo con opacidad: la entrada empieza a mitad de la salida. (En el laboratorio se resolvió en serie, que también evita el cruce pero deja el lugar vacío un instante.)

## Verificación propia de este tema

- Muestrea la posición con `requestAnimationFrame` durante una liberación simulada (Playwright: `mouse.down`, `mouse.move` cada 16 ms, `mouse.up`) y grafica posición y velocidad contra tiempo. El sobrepaso y la parada en seco se ven en la gráfica antes que en la tira.
- Prueba al menos: arrastre lento, toque rápido, lanzamiento largo, arrastrar y detenerse, tirar más allá del límite, agarrar a media carrera, y lo mismo con teclado.
- Si sigues un objeto por color en las capturas (`estructura-visual-motion/references/revision-video.md`), acota la región: el antialias del texto contaminó el centroide hasta 376 px.
