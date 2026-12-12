# sh03 · v3e · guion de planos de los bloques 9 y 10 (120–150 s, cuadros 3600–4499)

Mismo método que `b1b2_v3e_planos.md` y `b3b4_v3e_planos.md`: una oración o idea por plano, corte duro en la palabra que lo
dispara, la acción dentro del plano (no la cámara). Lienzo 1080 × 1920, 30 fps, cuadro = round(s × 30), palabras de
`voz/palabras.json`. Código: `src/shorts/animatic/sh03v3/planos/PlanosB9B10.tsx` (planos `T1`–`T11`, tiempos `PLANOS910` y
`BT`, sonido `SonidoB9B10`). Plan de beats que se respeta: `plan_animacion_v3.md` F15–H8 (tramos F, G y H).

**Bordes.** El tramo empieza en 3600, dentro de «a los | indios que cobraban» (la frase empezó en 3565, en el bloque 8), y
termina en 4499, dentro de «Antes ya había comprado un | título» (4502 es «título», del bloque 11). Por eso T1 es un plano
de detalle que funciona como corte duro desde cualquier plano del libro o de la fila, y T11 deja al comerciante de medio
cuerpo, con el cuello a la vista y la bolsa subiendo a la palma, listo para que en «título» le cuelgue la etiqueta chica (H8).

## 1. Tabla de planos

Peso: `so` solemne · `pe` pesado · `na` natural · `li` ligero · `te` tenso. Tamaño: G general · PM plano medio · PP primer
plano · D detalle.

| Plano | Cuadros (s) | Frase / palabra que lo dispara | Tamaño | Qué se mueve (peso) | Motivo del corte (Murch: dónde queda el ojo) | Rótulos | Sonido |
|---|---|---|---|---|---|---|---|
| T1 | 3600–3648 (1,60) | «…indios que cobraban» | D: la página de la izquierda | las rayas 8–11 de la columna se terminan (li, cascada 0–9 c); la pluma va a la cabecera y escribe «COBRÓ» en «cobraban» 3618 (na 12) | corte duro de entrada: la página entera llena el cuadro y el ojo cae en la punta de la pluma (centro) | «COBRÓ» (cabecera en la página) | pluma en 3618 |
| T2 | 3648–3757 (3,63) | «En la otra, a los que declaraban ante las cajas reales» | PM: el libro abierto, las dos páginas | «otra» 3657: la pluma cruza el lomo (na 14); «declaraban» 3685: escribe «DECLARÓ» (na 10) y copia las rayas una por fila (li 5 c, 2 c entre filas); «cajas» 3715: cae el sello de la coronita al pie de DECLARÓ (te 6 + impacto 0,05); en 3740 (fin de «reales») la copia **se detiene** en la fila 5 y la pluma se levanta | «la otra» es la otra página: el cuadro se abre para que se vean las dos; el ojo sigue a la pluma de izquierda a derecha | «COBRÓ», «DECLARÓ» | pluma de 3685 a 3740 y después nada; sello bajo en 3721 |
| T3 | 3757–3817 (2,00) | «La segunda era más corta» | D: el pie de las dos columnas | «más» 3781: la raya de cierre se traza bajo la fila 5 de DECLARÓ (pe 10) y sigue **punteada** a través de COBRÓ (li 14); «corta» 3788: lo que no sobra baja a 45 % (na 20); quedan enteras las 6 rayas de abajo de COBRÓ | «corta» es una medida: el cuadro baja al pie de las columnas, donde se compara el largo | — (las cabeceras «COBRÓ» y «DECLARÓ» siguen a la vista, ya escritas en T1–T2: no son nuevas) | — |
| **T4 (pico)** | 3817–3948 (4,37, con el silencio) | «La diferencia se la quedaba el corregidor» + **SILENCIO 1,6** | PM: el corregidor (tinta) detrás de su mesa, arriba a la derecha; el libro abajo a la izquierda | «diferencia» 3821: el trazo **rojo** rodea las 6 rayas que sobran (so 32 c) y el fondo baja un escalón (na 12); «se la quedaba» 3853: sin levantar la pluma, el rojo sale en arco hacia el corregidor (so 24) mientras su mano sale de la capa y se tiende (pe 20, pose `cobra`); «corregidor» 3877: la punta toca la palma y la cabeza de flecha se cierra en 3895. **Desde 3895 nada se mueve** | el ojo ya estaba en las rayas que sobran (T3): T4 las deja abajo a la izquierda y agrega a quien se queda con ellas; el rojo lleva el ojo de la diferencia al culpable | «COBRÓ», «DECLARÓ» (en el libro) | roce de pluma 3821–3877; desde 3895, **nada** |
| T5 | 3948–4049 (3,37) | «La venta de cargos duró hasta 1812» | G: la regla de tinta sobre ocre liso | el sitial chico ya está en el disco de 1696; «cargos» 3965: un marcador recorre la línea hasta 1812 (so 60) y detrás de él cuelgan etiquetas en blanco, una a una (li + asienta); «1812» se escribe en 3995, antes de que llegue el marcador (el destino se anuncia) | después del silencio, otra idea (el tiempo): corte duro del rojo quieto al ocre liso; el ojo empieza a la izquierda, en el sitial, y la recorre | «1696», «1812» | tic al llegar a 1812 (4025) |
| T6 | 4049–4136 (2,90) | «más de cien años después del conde de Cañete» | PM: el principio de la regla y el comerciante | «100» 4061: una llave cubre de 1696 hacia la derecha (sale del cuadro) y se escribe «116 años» (li 14); «conde» 4097: el comerciante entra de medio cuerpo a la izquierda (aguada, na 12) y su rótulo | «después del conde de Cañete»: el cuadro vuelve al principio de la regla y pone a la persona junto a su año | «1696», «116 años», «el conde de Cañete» | — |
| T7 | 4136–4210 (2,47) | «¿Y el comerciante que compró el virreinato?» | PM: el comerciante y el sitial con su etiqueta | «compró» 4165: la etiqueta «250 000 pesos» se mece (asienta 3°); «virreinato» 4176: el tapiz del sitial pasa de tinta a luz (na 10) | la pregunta vuelve al principio del short: el comerciante queda del mismo lado (izquierda) y el sitial entra a la derecha | «250 000 pesos» (la etiqueta) | — |
| T8 | 4210–4299 (2,97) | «Se llamaba Francisco Núñez de Villavicencio» | PP: la cara del comerciante | el único empuje lento del tramo (1 → 1,04, na, motivo: nombrar a la persona); su nombre se escribe con la voz, de «Francisco» 4228 a «Villavicencio» 4286 | el nombre es la persona: corte a la cara; la cabeza queda donde estaba el ojo en T7 (tercio izquierdo alto) | «Francisco Núñez / de Villavicencio» | — |
| T9 | 4299–4375 (2,53) | «Su fortuna venía de la familia de su madre» | D: la mano con la bolsa | «fortuna» 4304: la bolsa vacía se vuelve a llenar (na 14); «familia» 4336: de la bolsa sale un hilo de tinta hacia arriba a la izquierda, fuera del cuadro (li 16) | «fortuna» es la plata: corte a la bolsa; el hilo saca el ojo hacia donde viene (el plano siguiente) | — | bolsa llena, bajo (4306) |
| T10 | 4375–4465 (3,00) | «comerciantes flamencos asentados en Sevilla» | PM: la ficha clavada y la bolsa | «comerciantes» 4375: la ficha cae y se clava arriba a la izquierda (te 6 + impacto 0,025), el hilo de T9 llega a ella (li 10); «Sevilla» 4432: se escribe la segunda línea | el hilo de T9 sale arriba a la izquierda y la ficha está arriba a la izquierda: el ojo llega donde lo dejó el hilo | «comerciantes flamencos / Sevilla» | chinche (4375) |
| T11 | 4465–4500 (1,17) | «Antes ya había comprado un» | PM: el comerciante en el salón | «comprado» 4487: la bolsa llena sube a la palma (pe 14, de `quieto` a `paga`); en 4499 el gesto va por la mitad | «Antes»: otra compra; vuelve a la persona, de medio cuerpo, con el cuello a la vista para el bloque 11 | — | bolsa (saco) bajo en 4489 |

Duraciones (s): 1,60 · 3,63 · 2,00 · 4,37 · 3,37 · 2,90 · 2,47 · 2,97 · 2,53 · 3,00 · 1,17. No hay tres seguidas dentro de
± 10 % (la terna más pareja es 2,90 · 2,47 · 2,97: 2,47 queda 15 % por debajo). El plano más largo es el del pico (T4), con el
silencio adentro.

## 2. Fondos (planos, y por qué)

| Plano | Fondo | Por qué |
|---|---|---|
| T1, T2, T3 | el muro del salón arriba y la mesa (plaza) abajo, liso | el libro es de la misma casa que el arca y el libro de Q12; nada detrás compite con las rayas |
| T4 | el muro del salón, liso, que baja un escalón hacia la sombra en «diferencia» | el corregidor está en su mesa; el escalón concentra el ojo antes del rojo (Block: el contraste sube hacia el clímax) |
| T5, T6 | ocre liso | el tiempo es abstracto: un paisaje competiría con la línea |
| T7, T11 | `FondoSalon` (muro, arco, zócalo) | el sitial y su comprador, en el salón donde estaba el sitial en P2–P3 (rima con el principio) |
| T8 | muro del salón liso | primer plano: nada detrás de la cabeza |
| T9 | muro del salón liso | detalle de la bolsa: sin nada que mirar |
| T10 | muro del salón liso | la ficha va clavada al muro, como las fichas de P9 |

## 3. Revisión contra las reglas (antes de programar)

- **Color:** el corregidor en tinta (T4); el comerciante en luz (T6–T11: pagó, no cobra). El rojo `#B3261E` aparece **solo**
  en T4: rodea la diferencia y llega al culpable. ✔
- **Pico:** el dato más fuerte del tramo es «La diferencia se la quedaba el corregidor» (es el golpe del guion y la reflexión
  del short). T4 es el plano más largo y tiene que ser el más activo (rojo grueso, el brazo de una figura en tinta que se
  tiende y el fondo que baja). Se mide en el MP4.
- **Silencio:** 3895–3948 (129,84–131,60): la imagen queda quieta y terminada (todo T4 se calcula con el cuadro topado en
  3895). Sin efectos. ✔
- **Rótulos** (nunca más de 2 nuevos a la vez ni más de 4 encendidos): «COBRÓ · DECLARÓ» (listo, Q p. 68), «Francisco Núñez /
  de Villavicencio» (listo) y «250 000 pesos» ya estaban en `ROTULOS2`. Nuevos, con su fuente (se agregan al final de `ROTULOS2`
  y de `rotulos.md`, marcados B9B10): «1696» y «1812» en la regla (Q p. 71 y p. 72), «116 años» (cálculo: 1812 − 1696, Q p. 72),
  «el conde de Cañete» (Q p. 71, n. 25; guion_resto §9.3: siempre «el conde de», nunca «Cañete» solo), «comerciantes flamencos /
  Sevilla» (TEMPUS p. 59). Lectura a 17 c/s: «1812» 1,0 s → en pantalla 3995–4049 = 1,8 s; «116 años» 1,0 s → 4061–4136 = 2,5 s;
  «el conde de Cañete» 1,1 s → 4099–4136 = 1,2 s; «Francisco Núñez de Villavicencio» 1,9 s → 4228–4299 = 2,4 s; «comerciantes
  flamencos Sevilla» 1,7 s → 4378–4465 = 2,9 s. ✔
- **No se usa «la diferencia» como rótulo** (el plan G1 lo proponía): el recuadro rojo ya dice cuál es, y la voz lo nombra en
  el mismo instante. Un texto más le quitaría al rojo ser lo único que cambia.
- **Fidelidad:** 11 rayas contra 5 es esquemático (plan §2.9: «no hay cifras porque las fuentes no dan una cuenta real»). Las
  etiquetas en blanco que cuelgan de la regla son cualitativas (la venta siguió), no una por año ni una por cargo. La llave sale
  del cuadro en T6 porque llega a 1812, que está fuera. El año del título de conde ([VERIFICAR] 1668/1688) no se dibuja.
- **Regla 18:** «COBRÓ» en «cobraban», «DECLARÓ» en «declaraban», el sello en «cajas», la raya de cierre en «más», el rojo en
  «diferencia», la mano en «quedaba», el contacto en «corregidor», «1812» en «1812», «116 años» en «100», el comerciante y su
  título en «conde», el tapiz en «virreinato», el nombre en «Francisco», la bolsa en «fortuna», la ficha en «comerciantes»,
  «Sevilla» en «Sevilla», el gesto de pagar en «comprado». Nada antes de su palabra.
- **Cámara:** un solo empuje lento (T8). Ningún otro movimiento de cámara.
- **Cambio visible cada ≤ 3 s:** el hueco previsto más largo es T10 4395–4432 (1,2 s) y T6 4061–4097 (1,2 s); el silencio queda
  fuera del cómputo por decisión del guion.
- **Sonido:** acentos de acción bajos (pluma, sello, roce del rojo, tic, bolsa, chinche); ninguno encima de una cifra ni en el
  silencio. La música de `ArbolSh03` ya está en −60 dB desde el cuadro 2620: este tramo no tiene música (fuera del alcance de
  este archivo; queda anotado en el informe).

## Cambios después de la primera revisión a tamaño real (2026-12-12)

- T2: el libro sube de escala 2,6 a 3,0 (había mucha pared vacía); la pluma, 0,8 → 0,9.
- Cabeceras: 22 → 20 de cuerpo; la tilde de «DECLARÓ» se perdía contra el borde negro de la tapa (observado en 3757).
- T5: regla más baja (y 1120) y más gruesa; sitial 0,5 → 0,95; etiquetas ×1,6; años a 72 px. Estaba chico y vacío.
- T6: comerciante 1,25 → 1,9; regla a y 400; «116 años» y «1696» a 72 px; rótulo del conde a y 600.
- T10: ficha 640 × 150 → 860 × 190, letra 40 → 56; bolsa 2,2 → 3,2.
- T4: orla de luz (26 u) bajo el trazo rojo: sobre la pared con el escalón de sombra el rojo daba 2,0:1 (medido); contra la
  orla, 5,4:1.
