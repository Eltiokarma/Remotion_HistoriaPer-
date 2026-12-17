# sh05 · La plata sin sello · dónde quedó (2026-12-17)

Karma pasó este short a una conversación de Claude Code. La sesión se detuvo en la lectura: **todavía no hay biblia nueva,
guion, planos ni animatic.** Lo que sigue es lo que se encontró, para no repetir la búsqueda.

- **Rama:** `claude/project-thread-a3h25p`, creada desde `claude/pensive-hawking-svg2mb` (flujo con reglas 1–28). El encargo
  pedía `claude/short-sh05`; esta sesión solo podía empujar a su rama asignada.
- **Leído:** `CLAUDE.md`, `FLUJO_SHORTS.md` (reglas 1–28), la lista corta de `LECCIONES_SHORTS.md`, `SERIE_V0.md`,
  `ep1/sh05/biblia.md` (V0), `ep1/sh03/partido/guiones.md` y el s05 del Ep. 1 largo (`banco_tomas.md`, `005-…/fuentes.md`).
- **Restricción de Karma (17 dic):** no generar audio; no gastar créditos de Higgsfield sin decir cuántos.
- **Bloqueo para el animatic:** `historia/node_modules` no está instalado. `npm install` instala lo que lista el proyecto y
  necesita el sí de Karma. Para no tocar `Root.tsx` (compartido), registrar la composición con un `index.ts` propio en
  `src/shorts/animatic/sh05/` y renderizar con `npx remotion render src/shorts/animatic/sh05/index.ts …`.

## Fuentes encontradas (con página)

**Quiroz 2013** (`bibliografia/quiroz-2013-texto/Parte_01_PDF_001-103.md`):
- p. 92: el tesoro real daba azogue a crédito a los mineros de plata; «los oficiales corruptos de las cajas reales en
  provincias» especulaban con el precio del mercurio, en complicidad con mineros privilegiados; «Estos oficiales reales también
  exigían el pago del mercurio con plata piña, es decir, plata sin sellar ni quintar»; el quinto se pagaba «al momento de
  fundirla en barras selladas oficialmente». Fuente de Quiroz: «Informes de D. Antonio de Ulloa dirigidos a Carlos III», Cádiz,
  1771 (n. 77, también Rodríguez Ovalle 1776).
- p. 93: «La plata piña era el medio preferido para la adquisición de artículos de importación de contrabando»; «Los
  comerciantes de Lima eran los principales beneficiarios del contrabando, al sobornar a los oficiales de aduana y a los jueces
  del Tribunal del Consulado»; contrabando francés, inglés y holandés.
- p. 84: plata piña «no registrada ni gravada, destinada al contrabando»; Ulloa «tuvo que dejar el Perú en 1764».
- p. 85: sueldo de un oficial de caja real, 400 pesos al año. p. 70: los puestos de las cajas reales se vendían desde 1633.
- p. 122 (en `Historia_corrupcion_Peru_partes_2_a_6.md`): «rentas no recabadas (el quinto real y la alcabala), perdidas debido
  al comercio de contrabando de bienes extranjeros adquiridos a cambio de plata piña no gravada».
- p. 141: la exportación ilegal de plata piña siguió después de la independencia (posible epílogo en pantalla, regla 28).

**Contreras (ed.) 2020, tomo 3** (`bibliografia/contreras-2020-tomo3-texto/`), cap. 5 de Flores Guzmán:
- **p. 336 (clave):** el minero llevaba sus piñas a la caja real; ahí se fundían en barras, se marcaban con el «sello real» tras
  pagar el impuesto, «desde ese momento» servían como medio de pago «pues se trataba de metales de curso legal». El impuesto se
  llamó quinto real por ser la quinta parte; **«En 1735, la Corona rebajó esa tasa a la mitad para estimular la minería y evitar
  el contrabando»** (el diezmo). Esto resuelve con fuente de la casa el «sin tasa» de la V0: se puede decir el nombre y la
  rebaja (propuesta, a decidir por Karma).
- pp. 302-303: en cada caja, cuatro oficiales reales (contador, tesorero, factor, veedor); con la venta de cargos de Hacienda
  desde 1633, «su acceso pagado al cargo les daba cierto sentido de propiedad sobre el mismo y, por lo tanto, carta libre para
  realizar negocios privados a costa del dinero del Estado» (es el **puente** dicho por la fuente, regla 2).
- cap. 2, p. 111: cajas mineras Potosí, Oruro y **Chucuito (minas del futuro Puno)**; Cailloma (Arequipa), Pasco. Sirve para el
  mapa de la regla 22: Cerro de Pasco, Lima, Arequipa, Puno, Potosí, más Huancavelica (el mercurio).
- Proceso (moler, mezclar, exprimir, calentar, piña): ya cerrado con Barba, DLE y Bakewell en `005-…/fuentes.md` filas 511-517.

## Guion que se iba a escribir (esqueleto, sin medir)

1. Ancla y gancho aprobado: «Minas del Perú, siglo dieciocho. Así nacía la plata que el rey nunca vio.» + promesa: los que más la
   querían trabajaban para el rey.
2. El mercurio era del rey y se adelantaba a crédito (Q pp. 59, 92). 3. El proceso hasta la piña. 4. La caja real, la barra, el
   sello y el impuesto; quinto → rebajado a la mitad en 1735 para evitar el contrabando (Contreras p. 336). 5. Una piña sin sello
   no estaba en ningún libro (Q p. 84). 6. Puente: los oficiales reales compraban el cargo y lo sentían suyo (Contreras p. 303).
7. **Golpe:** algunos exigían el pago del mercurio con plata piña (Q p. 92), silencio después. 8. Para qué servía: el
   contrabando (Q p. 93); honestidad: no se sabe qué hizo cada oficial con su piña. 9. El rey perdía dos veces (Q p. 122).
10. Remate (regla 23): «¿Y a alguien lo castigaron?» → los comerciantes de Lima sobornaban a aduaneros y jueces (p. 93); el marino
   Antonio de Ulloa, que lo denunció, tuvo que irse en 1764 y lo escribió al rey en 1771 desde Cádiz (pp. 84, 92). Anillo: «Era la
   plata que el rey nunca vio.» Epílogo en pantalla: siguió después de la independencia (p. 141).

Cadena de actores (rey, oficiales reales, minero, comerciantes de Lima, contrabandistas extranjeros, Ulloa) con qué paga, qué
cobra y qué gana: con las páginas de arriba. Imágenes ya en R2 del Ep. 1 largo: piña, pella en paño, barra marcada, lanchas con
piñas, retrato redibujado de Ulloa (dominio público).
