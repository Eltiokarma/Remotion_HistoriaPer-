# sh03 V3e · Correcciones de imagen de Karma (2026-12-12)

Constructor: agente de construcción, rama `claude/busy-albattani-bi76pt`. Solo cambia la imagen; voz y tiempos siguen en la V3.
Hoja antes/después: `correcciones_karma_1212.jpg` (6 filas, 540×960 por cuadro). Fuentes de los datos nuevos: `../biblia.md`,
«Registro de decisiones · 2026-12-12».

Etiquetas: **medido** = número sacado del código, del render o de una cuenta. **Observado** = lo vi en un still a tamaño real.
**Inferido** = deducción mía, sin prueba.

## Qué se cambió

| # | Pedido | Plano (cuadros V3) | Cambio |
|---|---|---|---|
| 1 | Mapa del virreinato 1696 | 0–74 | Se ve Sudamérica entera (k0 960) durante 1,33 s y después el zoom (34 cuadros, ×1,9) llega a la misma escala y posición de antes (iris en f80 igual al render viejo: **observado**). El virreinato va relleno en ocre, como unión de Panamá, Colombia, Ecuador, Perú, Bolivia, Paraguay, Chile, Argentina y Uruguay (Natural Earth 1:50 m). La frontera norte (Venezuela) va punteada en tinta. La frontera con Brasil va punteada y difuminada. La cartela «Virreinato del Perú · 1696 · límites aproximados» queda en el Atlántico Sur, con una línea de anclaje al interior del virreinato. |
| 2 | Sin bolsa del comerciante en «Pagar por ese cargo tenía su lógica» | P4, 264–316 | El brazo pasa a mano relajada, sin bolsa. La bolsa punteada hipotética se queda. «inversión» se ancla al sitial. |
| 3 | Cruz de Borgoña en la nave | R5, 2063–2137 | Bandera blanca con aspa roja de troncos nudosos en el palo mayor, ondeando. Mide 130×90 en el lienzo de 1080, o sea 65×45 px a 540×960: se lee (**observado**). |
| 4 | Látigo del corregidor, primero la amenaza y después el tributo | R3 2785–2850 · R4 2850–2906 | La vara se cambió por un látigo negro (mango y tralla) en la mano del corregidor. R3: el látigo cuelga, en «amenazas» se levanta y queda en el aire sin tocar a nadie. R4: entran por la izquierda la manga, el puño y el mango; en «fuerza» la tralla golpea el suelo lejos del tributario (C4.x−400), por detrás de él, y vuelve. Recién después (fuerza+6) entra la flecha llena del tributo. Se quitaron la flecha punteada inicial y la vara. El tributario no se toca: no agacha la cabeza, no hay sangre ni sonido nuevo. |
| 5 | «virrey del Perú · título comprado» bajo «Conde de Cañete» | R9, 5170–5235 | Segundo título colgado, en el mismo estilo, a 410 px bajo el primero. Entra en `titulo2 + 2` y solo él entra en ese momento. |
| 6 | 250 000 pesos ≈ US$ 9 millones* | P2/P3 158–264 · R10 5250–5379 | Una tira de papel bajo la etiqueta del precio dice «≈ US$ 9 millones*». La nota es «*valor de su plata al precio de hoy (dic. 2026)». En P2 la tira entra en BE.conversion (158) y la nota 14 cuadros después, para que no entren dos rótulos juntos. En P3 quedan quietas. En el cierre R10 la nota suma «: ≈ S/ 31 millones» y queda quieta hasta el final. |

Rótulos nuevos agregados a `ROTULOS2` (`personajes2/Rotulo2.tsx`) y a `personajes2/rotulos.md`, con su fuente.

**No se tocaron** los planos de «Era un cargo que se podía conseguir de más de una forma» (P9/P9b, 628–763, fichas «Premio del
rey / Comprado a la Corona»). Esa frase sale del guion en la V4 y el reajuste a la voz nueva los quitará. Queda anotado aquí.

## Medidas

- **Conversión (medido; la cuenta está en la biblia).** Un peso de a ocho tiene 25,561 g de plata fina (talla de 67 reales por
  marco de 230,0465 g, ley de 0,93056). 250 000 pesos dan 6 390 kg, o sea 205 449 oz troy.
  - Con la plata a 43,7 USD/oz son 8,98 M; a 45,10, 9,27 M. Se redondea a «≈ US$ 9 millones».
  - En soles (3,472 S/ por dólar) son 31,2–32,2 M. Se redondea a «≈ S/ 31 millones».
- **Lectura (medido, a 17 c/s).**
  - Nota de 50 caracteres: necesita 2,9 s. En P2 y P3 queda unos 3,5 s (de 172 a 264) y en el cierre queda quieta.
  - Conversión de 19 caracteres: necesita 1,1 s y tiene 3,5 s o más.
  - «virrey del Perú / título comprado» (32 c): necesita 1,9 s y tiene cerca de 1,8 s antes del corte. Está **al límite**.
  - Cartela del mapa (≈ 40 c con «límites aproximados»): necesita 2,4 s. Está completa unos 1,1 s quieta y después sigue
    visible durante el zoom. **No llega a quieta.**
- **Rótulos a la vez (medido en el código).** En ningún plano entran más de 2 juntos. El máximo encendido es 4, en P2.
- **Comprobaciones.** `npx tsc --noEmit` sin errores y `npm run reglas` «244 archivos sin violaciones (1 excepción declarada)».
  Se corrieron después de los últimos cambios.

## Qué no convence (para Karma y el árbitro)

1. **Zoom rápido.** El mapa hace ×1,9 en 34 cuadros (1,1 s) para llegar a tiempo al iris en f74. Como la voz no cambió, no
   hay más tiempo. Con la V4 conviene dar al virreinato entero 2,5 s quieto, para que la cartela se lea quieta.
2. **Contorno con fronteras de hoy.** Es una aproximación honesta, rotulada «límites aproximados», pero no es un mapa histórico.
   - Patagonia, el Chaco y la Amazonía aparecen como del virreinato y eran jurisdicción reclamada, no ocupada.
   - Uruguay entra entero, y la Colonia del Sacramento era portuguesa.
   - Queda **[VERIFICAR]** contra un mapa histórico con fuente.
3. **Rojo en la bandera.** Es el rojo de la Cruz de Borgoña, no el de culpa o corrector: es una excepción a la regla de paleta.
   Debería declararse si se queda (la propuesta es declararla como «paleta · el aspa es la bandera real»).
4. **Bandera no documentada para esta nave.** La Cruz de Borgoña es la convención más citada para naves españolas. No hay
   fuente sobre la bandera de una nave concreta de 1696 (ver la cautela en la biblia).
5. **Fuentes no leídas.** Esta sesión no pudo abrir las páginas: fotw.info y wikipedia no resuelven desde el contenedor. Todo
   se citó desde los resúmenes del buscador. Antes de publicar hay que leer al menos una fuente académica para el mapa y una
   numismática para la ley del peso.
6. **Peso y ley [VERIFICAR] (aviso a Karma).**
   - El estándar de 67 por marco y 11 dineros 4 granos tiene respaldo, pero solo de fuentes secundarias vistas en el buscador.
   - No está confirmado que los 250 000 pesos de TEMPUS sean pesos de a ocho y no pesos ensayados o escudos. Si fueran
     ensayados (450 maravedís contra 272), la cifra subiría a unos 15 millones de dólares.
   - Es el valor de la plata metálica, no su poder de compra en 1696.
7. **«título» del virrey.** El virreinato era un cargo, no un título nobiliario. Se dejó «título comprado» porque es la palabra
   de la voz y lo pidió Karma; el árbitro decide.
8. **Látigo colgado en R3.** Quieto, puede leerse como bastón o cuerda hasta que se levanta (**observado** en f2830).
9. **Puño simple en R4.** El puño de R4 es un círculo con manga. A 540 px funciona, pero es esquemático.
10. **P2 cargado.** P2 es el plano más cargado en su pico: precio, conversión, nota y pila. La tira de conversión es más ancha
    que la etiqueta del precio, así que pesa casi igual que la cifra que traduce (**observado**). Una opción es reducirla a 0,85.
11. **`BR.conversion = 5250` estimado.** En R10 lo puse a ojo en «doscientos», sin medir la palabra en la onda. Se medirá con
    el reajuste.
12. **Tiempos por remapear a la V4.** Todos los tiempos nuevos (BE.conversion 158, BR.conversion 5250, BR.titulo2, el zoom
    40/34) están en cuadros de la voz V3 y hay que pasarlos por `v4/voz/mapa_v3_a_v4.json`.

## Archivos

- `src/shorts/animatic/sh03v3/MapaVirreinato.tsx`, `beats.ts` (mapa).
- `planos/PlanosB1B2.tsx` (P4 sin bolsa; `Conversion`, `NotaPlata`, P2/P3) y `planos/tiempos.ts` (`BE.conversion`).
- `planos/PlanosB5B6.tsx` (bandera).
- `planos/PlanosB7B8.tsx` (látigo R3/R4).
- `planos/PlanosB11B12.tsx` (R9 virrey, R10 conversión).
- `personajes2/Rotulo2.tsx` y `v3/personajes2/rotulos.md` (rótulos).
- `videos/shorts/ep1/sh03/biblia.md` (fuentes y cuentas).

Parte de esto (mapa, beats, bandera y látigo) quedó en el commit de punto de control del orquestador (2fc38141). El resto va en
commits por idea.
