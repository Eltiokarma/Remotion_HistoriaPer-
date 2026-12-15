# sh10 · El virrey endeudado (1707) · V2 · imágenes propuestas

**2026-12-13 · estado: propuesta del agente, sin ver por Karma.** Son cuadros fijos, no la animación: una lámina por frase de la
voz del guion V1 (`../../v1/guion.md`, que todavía espera la aprobación de Karma). Sirven para decidir la imagen antes de animar.

- **Composición de Remotion:** `sh10-propuestas` (540 × 960, el lienzo de 1080 × 1920 escalado, como sh03), registrada en
  `src/Root.tsx`. Cada lámina es una `Sequence` de 10 cuadros: la lámina n.º *i* (en el orden de la tabla) empieza en el cuadro
  10·(*i* − 1). Props: `lamina` (el id, para ver una sola) y `rejilla` (los tercios y el área segura encima).
- **Código:** `src/shorts/animatic/sh10/` (`Laminas10.tsx`, `mapas10.ts`, `Sh10Propuestas.tsx`).
- **Sacar un cuadro:** `npx remotion still sh10-propuestas salida.png --frame=N --browser-executable=$REMOTION_BROWSER`.
- **Archivos:** un JPG por lámina (calidad 88) y `hoja.jpg` con las diez.

## Estilo y lo que se reusa de sh03

El estilo aprobado de sh03 (V4e): tinta plana y luz, un contorno, el ocre del canal, los fondos de `FONDO3` y los rótulos `Rotulo3`.
El virrey va en NEGRO (manda y cobra). Todo es SVG por código: nada generado con IA, azar solo con semilla y sin casitas ni
polígonos de relleno.

Lo que se reusa, sin reescribirlo:

- **Figuras y objetos:**
  - la figura `virrey` y sus poses (`personajes2/elenco.ts`), con `armar`, `Plana` y `Rotulo3` (`elenco3.tsx`);
  - la corona y el sitial (`objetos2.ts`);
  - la coronita (`PlanosB3B4`).
- **Fondos:** `FondoSalon`, `Con` y `R` (`planos/fondos.tsx`).
- **Mapas:**
  - el mapa del virreinato (`MapaVirreinato`), sin su cartela de 1696;
  - el fondo de mapa de `MapaCorregimientos` (`FondoMapaCorr`).
- **Piezas de los planos de sh03:**
  - la nave (`PlanosB5B6`);
  - la etiqueta, la cédula real y el fardo (`PlanosVirreyV4e`);
  - la cinta de plata y el peso (`PlanosB3B4`);
  - la tira de la conversión y la nota del asterisco (`PlanosB1B2`).

Para reusarlas hubo tres cambios mínimos en sh03, sin efecto en su render:

- se exportaron `Tag`, `Cedula`, `Fardo`, `ROJO_APAGADO`, `Nave` y `BANDERA`;
- `Nave` acepta otra tela (`pabellon`);
- `Conversion` acepta otro texto (`texto`).

Lo único dibujado de nuevo:

- los pagarés;
- la tranca de la aduana;
- la carta de la denuncia;
- el pabellón blanco;
- las barras del cuadro 1.1.

Los mapas usan solo costas reales de Natural Earth (`world-atlas`, dominio público; paquete ISC):

- `land-10m` para la costa de Lima a Pisco;
- `land-50m` y `countries-50m` para el resto.

## Las láminas

| # | Archivo | Frase de la voz | Qué se ve (afirmación) | Rótulos |
|---|---|---|---|---|
| 1 | `01-lima-1707.jpg` | «Lima, mil setecientos siete. Llega un nuevo virrey…» | Sudamérica con el virreinato en ocre (el mapa de sh03) y un medallón de Lima y el Callao (costa 1:10 m), con la nave que llega al Callao | «Virreinato del Perú / límites aproximados» · «Lima · 1707» |
| 2 | `02-premio.jpg` | «se lo dieron como premio» | El marqués (virrey, negro) con la cédula del nombramiento en la mano; un hilo punteado baja hasta ella desde la Corona | «el marqués de / Castelldosrius» · «1702 / el cargo, como recompensa» |
| 3a | `03a-barcelona.jpg` | «la guerra le quitó sus propiedades en Barcelona» | España y Francia en ocre. La corte de Francia (Versalles, con la coronita) arriba; Barcelona abajo, en rojo apagado con un aspa (la pérdida) | «corte de Francia» · «Barcelona / perdió sus propiedades» |
| 3b | `03b-endeudado.jpg` | «fuertemente endeudado» | El marqués con el ceño de los tributarios de sh03, la mano abierta hacia una pila de 14 pagarés (con semilla) a la que llegan dos más | «deudas / y favores por devolver» |
| 4 | `04-contra-bando.jpg` | «contrabando… ir contra un bando, una orden del rey» | La palabra partida «CONTRA · BANDO» (el punto en rojo apagado); el bando (la cédula de sh03 con la coronita) clavado en el poste de la aduana; bajo la tranca, el peso que se paga; el fardo ya pasó por el costado, por el suelo, con su rastro punteado | «aduana» (la palabra grande cuenta como el otro texto) |
| 5 | `05-pisco.jpg` | «barcos franceses que llegaban a Pisco, un puerto al sur de Lima» | La costa real de Lima a Pisco (1:10 m) y tres naves con pabellón blanco que llegan a Pisco, con sus estelas | «Lima» · «Pisco / puerto al sur de Lima» |
| 6 | `06-un-cuarto.jpg` | «de cada cuatro pesos de esa carga, uno era del virrey» | Un tablero que acumula. Arriba, las tres naves; la carga es un bloque de 2 × 2 fardos iguales (cuartos de área fiel); el cuarto de abajo a la derecha deja su hueco punteado y está en la mano del virrey, en tinta, con «1 de cada 4» | «≈ 3 000 000 pesos» · etiqueta «≈ 750 000 pesos*» con la tira «≈ S/ 93 millones*» · nota «*valor de su plata al precio de hoy (dic. 2026)» |
| 7 | `07-consejo-indias.jpg` | «lo denunciaron ante el Consejo de Indias, que desde Madrid…» | El Atlántico: de Lima a Madrid (con la coronita); la carta de la denuncia, con su lacre, va por el camino punteado | «Consejo de Indias / Madrid» · «Lima» |
| 8 | `08-separado.jpg` | «En mil setecientos nueve… lo separaron del cargo» (el golpe) | El sillón vacío, apagado, en el salón del palacio, con su sombra en el piso. Nada se mueve | «1709 / separado del cargo» |
| 9 | `09-era-corrupto.jpg` | «¿Era corrupto?» | El cuadro 1.1 de Quiroz (p. 124), columna I: ocho barras (0,1 · 0,2 · 0,1 · 0,4 · 0,1 · 0,3 · 0,1 · 0,3 millones al año). La cuarta, la suya, va en tinta con la coronita; sin nombres | «≈ 400 000 pesos al año*» · eje «8 virreyes · millones de pesos al año» · «*cálculo de Quiroz, «de modo conservador»» |

**Conversión de la lámina 6.** Sigue el método del short (`LECCIONES_SHORTS.md`, «Contradicciones resueltas»). En sh03, 250 000
pesos dan ≈ S/ 31 millones; así, 750 000 pesos dan ≈ S/ 93 millones (×3). La cuenta es nuestra (25 % de unos 3 000 000, Q p. 94).

## Revisión visual del agente (observado, a 540 × 960 y con la rejilla)

Lo que se corrigió en las pasadas:

- **Mar pintado de tierra (láminas 1 y 5).** La tierra en ocre cubría también el mar. Eurasia cruza el antimeridiano y su
  proyección barría la pantalla. Se filtran los polígonos de `land-10m` (la caja del Perú, nada que dé la vuelta al mundo) y la
  costa va sin `clipExtent`.
- **Lámina 2:** el rótulo de 1702 salía del área segura (y 1560); subió.
- **Lámina 4:** el fardo flotaba en el aire; ahora pasa por el suelo.
- **Lámina 5:** el rótulo de Pisco tapaba una nave.
- **Lámina 6:** la cinta dibujaba una «V» rara; se rehízo.
- **Lámina 9:** las cifras del eje salían del margen izquierdo.

Lo que no quedó bien (pendiente):

1. **Lámina 1.**
   - El medallón queda en parte fuera del área segura por la izquierda (x 115); es imagen, no texto.
   - A la escala del medallón la costa de Lima es casi una recta: se lee «costa», pero no la bahía del Callao.
   - La nave del medallón lleva la Cruz de Borgoña de sh03. Ver [VERIFICAR] 2.
2. **Lámina 2.** El rótulo «1702» va encima de la túnica (luz sobre tinta, se lee) y su hilo cruza el brazo.
3. **Lámina 4.** El rodeo se lee en vista lateral: el rastro pasa por delante del pie de la tranca. Que «pasó por el costado sin
   pagar» depende del peso bajo la tranca. Una vista cenital lo diría mejor, pero se perdería el bando clavado.
4. **Lámina 6.**
   - La banda de la nota cruza la túnica del virrey.
   - Hay cuatro piezas con texto, justo el tope.
   - Las naves de arriba son decorado de la carga (de dónde viene), no un mapa.
5. **Lámina 7.** El camino Lima → Panamá → España es **esquemático**, no una ruta documentada.
6. **Lámina 8.** La biblia (Encargo, V1) pide «evitar repetir el sillón de sh03». Esta lámina lo repite porque así lo pidió el
   encargo: **lo decide Karma**. Una alternativa es el palacio vacío sin sillón, la puerta abierta.
7. **Lámina 9.** El texto del eje y la nota son chicos (36 y 33 px del lienzo, ≈ 17 px a 540): están en el límite de lectura en el
   celular.
8. **Comprobaciones.**
   - No se corrieron `rejilla_cuadros.py` ni `composicion_comprueba.py`: están hechos para 16:9 (`LECCIONES_SHORTS.md` CO4).
   - La rejilla se revisó a ojo con la prop `rejilla`.

## [VERIFICAR]

1. **Pabellón de las naves francesas (láminas 5 y 6).** Se dibujó blanco liso, el de la marina real francesa de fines del
   s. XVII. Las naves que llegaban a Pisco eran mercantes (Quiroz p. 94 dice «capitanes de naves francesas»), y su tela no está
   confirmada.
2. **La nave del virrey (lámina 1).** No hay fuente leída sobre en qué nave llegó en 1707. Se usó la de sh03 (Cruz de Borgoña,
   rojo bajado). Si no se confirma, conviene una nave sin bandera.
3. **Coordenadas** de Lima, el Callao, Pisco, Barcelona, Versalles y Madrid: puestas de memoria y redondeadas a 0,01°. Falta
   cotejarlas con un nomenclátor.
4. **Corte de Francia = Versalles.** La voz dice «la corte de Francia» (Q p. 94: «la corte de Luis XIV»). El punto va en
   Versalles, no en París; no se rotula el nombre de la ciudad.
5. **Fronteras.**
   - Lámina 3a: la de los Pirineos es la de hoy, casi la de 1659. El ocre de España y Francia sigue sus fronteras modernas.
   - Láminas 1 y 7: el virreinato es el de sh03 (unión de países de hoy, «límites aproximados»).
   - Lámina 7: España va en ocre con su frontera de hoy.
6. **Barras de la lámina 9: cotejadas, no es [VERIFICAR].** Los ocho valores y su orden coinciden con la ficha
   `bibliografia/quiroz-2013-texto/Cuadros_estadisticos.md` (cuadro 1.1, columna I, «promedios anuales en millones de pesos
   corrientes»). El orden es cronológico, de 1584 a 1821, y el marqués de Castelldosrius (1707-1710) es el cuarto. Los otros siete
   nombres no salen en pantalla, porque el guion no los dice.
7. **Vestuario del virrey:** el mismo pendiente de sh03 (peluca y golilla genéricas de fines del XVII).
