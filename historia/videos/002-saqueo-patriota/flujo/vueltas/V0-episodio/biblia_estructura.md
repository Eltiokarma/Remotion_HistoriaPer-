# Biblia · apartados de Estructura · Ep. 2 «Saqueo patriota» (`videos/002-saqueo-patriota`)

<!-- Silla Estructura, V0 de diagnóstico, 2026-12-11. Para pegar en flujo/biblia.md (plantilla historia/videos/largos/plantilla/biblia.md): el apartado «Curva declarada» va
     dentro de «Dirección»; el apartado «Estructura» va tal cual. Solo Dirección cambia lo decidido: lo marcado «propuesta» espera su firma.
     Skill: .claude/skills/estructura-visual-motion — «Movimiento constante no equivale a progresión. Acelerar no construye ritmo.» (SKILL.md, «Brutal facts»);
     «antes de añadir algo, identifica el problema que resolverá.» (SKILL.md, «Jerarquía de corrección»). -->

## Curva declarada (para «Dirección»)

**Propuesta:** `3 · 1 · 3 · 4 · 2 · 4 · 3 · 5 · 2 · 3` · media 3,0 · desviación **1,10** (mínimo 1) · pico en s07, al 62–71 % del tiempo en pantalla · el cierre baja (en s09 la fila final es 1).
**Vigente** en el guion v7 y en `escenas.json` (son idénticas): `3 · 2 · 3 · 4 · 3 · 4 · 3 · 5 · 3 · 3` · desviación 0,78: no llega a 1 y por eso el episodio declara `intensidad-plana`. Cambian tres escenas: s01 (2→1), s04 (3→2) y s08 (3→2).
**Convención:** la intensidad de escena es la de su beat principal; las filas (párrafos) del tablero suben o bajan 1. Solo hay una fila 5 (s07.p2, el cruce de carril de la ficha de Quirós).

| Escena | Acto | Intensidad (propuesta) | Vigente | Cambio (de X a Y, del guion v7) | Razón |
|---|---|---|---|---|---|
| s00 | 1 | 3 | 3 | de «la independencia trajo libertad» a «también trajo una deuda mal hecha, pedida afuera y tomada adentro» | gancho: contraste de yuxtaposición (100 / 75; Londres / Lima) |
| s01 | 1 | **1** | 2 | de «un préstamo raro en Londres» a «una guerra que ya venía sin plata de los dos lados, y un país que nace con dos deudas» | exposición: afinidad; se fija la regla del riel y las dos deudas |
| s02 | 2 | 3 | 3 | de «los libertadores» a «los libertadores también tomaron, y lo tomado no llenó la caja: terminó de premio» | primer mecanismo; primera palabra clave a pantalla completa |
| s03 | 2 | 4 | 4 | de «lo que se llevaron se perdió» a «quedó escrito como reclamo, y lo pagará después la gente común, más caro» | primer golpe: ráfaga de tomas y silencio; cierra el acto 2 |
| s04 | 3 | **2** | 3 | de «el préstamo era la salida» a «el préstamo dejaba una deuda de cien y entregaba setenta y cinco, y los que lo negociaron hacían negocio propio» | segunda pasada; la cifra ya se oyó en el gancho; valle de explicación |
| s05 | 3 | 4 | 4 | de «llegó el dinero» a «llegó la mitad, los diplomáticos terminaron siendo acreedores del Estado y la deuda quedó sin pagar» | la mitad, la bolsa y la pregunta de la segunda mitad; cierra el acto 3 abierto |
| s06 | 4 | 3 | 3 | de «el problema era la deuda» a «la riqueza que sí había también salía, sin pagar, y con autoridades que lo protegían» | desvío antes de responder; sube en el prefecto («el mismo La Fuente») |
| s07 | 4 | **5** | 5 | de «no hay con qué pagar» a «hay con qué, y el primer contrato va a un antiguo socio del banquero de los préstamos» | pico: el único cruce de carril; cierra el acto 4 |
| s08 | 5 | **2** | 3 | de «el guano es del Estado» a «el Estado lo empeña antes de venderlo, con el mismo que lo vende» | mecanismo de adelantos; valle posterior al pico |
| s09 | 5 | 3 | 3 | de «se arregla Londres» a «se arregla, la deuda se duplica, los comisionados cobran, caen los sellos y casi ninguno es una pena; adentro quedan los papeles» | balance y respuesta a la pregunta central; sube a 4 en «llegó a ministro de Hacienda», baja en La Mar y en la tarjeta |

**Curva por fila de s09** (propuesta): p1 3 · p2 3 · p3 3 · p4 3 · p5 3 · p6 4 · p7 2 · p8 3 · p9 1. La del resto de las escenas está en `tablero_estructura.json`.

**Pico y golpe (propuesta, decide Dirección, ver `notas_estructura.md`, nota 2):** pico = s07.p2, el arco de la ficha de Quirós (≈ 36–45 s de la escena). El único silencio sin música (2,08 s) está hoy en s03.p4, tras «y más cara»: recomiendo pasarlo al arco de s07 para que golpe y pico coincidan; la alternativa es declarar dos pesos distintos (golpe emocional s03, pico estructural s07).

**Cambios de `cambio` en `escenas.json`:** los de s04–s09 no son los del guion v7 (el de s07 parte de la respuesta). Manda el guion; se corrige en `animatic_escenas.py` en la vuelta de cada acto.

## Estructura

- **Constantes:**
  1. El corcho con el riel de fechas: derecha = después, arriba = Londres, abajo = el Perú; cada pieza cuelga de su año.
  2. La cámara viaja con peso (`solemne` o `pesado`, nunca lineal) y está quieta cuando no se anuncia un viaje (≈ 80 % del tiempo sin toma); las pasadas sobre los mismos años se anuncian con la voz.
  3. El vocabulario de pieza: ficha a máquina, foto con marco de bando (almagre = investigado, añil = denunciante, partido = ambos), acta con las tres preguntas, sello.
  4. Un esquema de composición por plano (A, B o C) sobre la rejilla de tercios; como mucho 2 rótulos nuevos a la vez.
  5. El párrafo de voz: planteo, prueba, sentido, respiro; cada escena cierra con «Entonces,»; una toma de voz por escena.
  6. La paleta de la escena (tinta, papel, ocre, rojo, verde) con la excepción `paleta` ya declarada para los bandos y el gato.
- **Progresiones (dos):**
  1. **Densidad del riel:** piezas 30 → 134 y flechas 2 → 28 de s00 a s09 (de `escenas.json`). El riel se llena como se llena la deuda.
  2. **Distancia entre carriles:** abajo solo (s02–s03) → arriba solo (s04–s05) → franja de mar bajo el carril de adentro (s06) → una pieza cruza de un carril al otro (s07) → los dos conviven (s08) → vista de tramo con todo a la vez (s09). Afinidad creciente: lo de afuera y lo de adentro dejan de ser dos historias. (Secundaria, declarada en el guion: los escalones de las mascotas 1 → 2 → 3.)
- **Lo que se reserva para el golpe** (nada de esto aparece en otra escena):
  1. El **cruce de carril**: solo la ficha de Quirós (s07).
  2. La **sorpresa del gato sobre fondo ocre, 1,4 s, corte seco de ida y de vuelta**: única (s07).
  3. El **silencio sin música**, 1,5–3 s: una sola vez (ver arriba dónde).
  4. La **tarjeta negra a pantalla completa con una palabra, quieta**: solo «SAQUEO PATRIOTA» (s02) y la tarjeta final (s09).
  5. (Propuesta) **un viaje de cámara de 6 s o más acompañando a la ficha** solo en s07; el resto de las travesías, en ≤ 4,2 s, y s09 con un solo retorno (La Mar).
  6. El **rojo**: corrector y culpa; apagado para pérdida. Pantalla lo reparte; aviso: el filete rojo de la tira `G50` cae en el pico.
- **Qué debe verse:** en s07, que el Quirós de 1840 es el socio de Kinder de 1822–1825 (una sola ficha que cruza); en s06, que el acusador y el acusado son la misma cara (La Fuente); en s09, las dos pilas a la vez (afuera arreglada con comisión, adentro los reclamos). *Se comprueba* con la voz tapada y la prueba de escala de grises sobre el cruce.
- **Actos (tentativos, confirmados):** 1 s00–s01 · 2 s02–s03 · 3 s04–s05 · 4 s06–s07 · 5 s08–s09 (para la curva y el color script, el acto 5 se lee en dos movimientos: 5a = s08–s09.p4; 5b = s09.p5–p9). Cada acto cierra en un hecho o pregunta propia: «dos deudas» · «la pagará la gente común» · la pregunta de la segunda mitad · «antiguo socio del banquero» · el balance.
  **Acto piloto** (propuesta de Estructura; decide Dirección en V1): el acto 4 (s06–s07, 208 s, 19 % del tiempo): contiene el pico, la excepción de movimiento y el único cruce; el gancho (s00, 43 s) se verifica aparte porque está lejos del pico.
- **Color script por acto** (en palabras; leído de guion, `DIRECCION_EXPEDIENTE` y `escenas.json`; el color final lo mide Pantalla):
  - **Acto 1 · s00–s01, afinidad:** gama contenida de tinta y papel; mapa sin fronteras con Londres encendida en ocre y Lima apagada; las cien monedas son el único objeto en ocre; el sello del impago cierra el acto con el único acento. En s01 se presenta el riel (marco almagre para Pezuela y San Martín) sin ningún sello: nada brilla más que lo demás.
  - **Acto 2 · s02–s03, adentro:** el ocre se reparte en cinco haciendas con lacre y en la fragata de Cochrane que cruza y tapa. Bandos: almagre (San Martín, Monteagudo, Cochrane, Bolívar); añil solo el folleto contra Monteagudo y la carta del cónsul Tudor. La tarjeta negra «SAQUEO PATRIOTA» es el primer contraste máximo. En s03 los billetes pierden color a medida que se multiplican: el gris que no se recupera hasta 1850.
  - **Acto 3 · s04–s05, afuera:** se llena el carril de arriba. Primer añil de peso (La Fuente con medio marco añil) frente al almagre de Kinder, Paroissien y Robertson; Riva-Agüero pasa a gris de acusado a propósito. Las cien monedas vuelven y la mitad se queda en tres montones en Londres. La barra BOLSA CERRADA corre sola hasta 1849: el acto cierra con un grave, no con un acento.
  - **Acto 4 · s06–s07, el contraste sube y se reserva:** s06 abre una franja de mar de noche bajo el carril de adentro (corte por forma: volcán a velas) y completa el marco de La Fuente con su otra mitad en almagre: la comparación del episodio. s07: islas y aves en el ocre más claro del episodio; **fondo ocre liso solo para la sorpresa del gato**; la ficha de Quirós es lo único que cruza el riel y la cámara la sigue.
  - **Acto 5 · s08–s09, convergencia:** s08 pone la cuenta de Clay en una barra (100; 75 en moneda; 25 en papel que se encoge a 5: el mismo gris encogido de los reclamos). 5a: el canje, la cuenta de Quiroz en barras y el acta de los comisionados. 5b: los sellos en orden de años (almagre INVESTIGADO, SIN PENA REGISTRADA); La Mar es el único añil con la pestaña CUIDÓ y la única hacienda que vuelve a color (sin lacre); en 1850 la hoja con lacre devuelve el color a los papeles grises; vista de tramo de 1777 a 1849 con todos los bandos; tarjeta final negra y quieta. La moneda del gancho sobre el riel (coda opcional, D5) sería el único regreso al encuadre inicial con algo cambiado: se recomienda hacerla.
