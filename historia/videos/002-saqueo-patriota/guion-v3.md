# EPISODIO 2 — Saqueo patriota (versión 3)

**Serie:** Historia de la corrupción en el Perú (basada en Alfonso W. Quiroz, IEP/IDL, 2013) · episodio 2, 1777–1849
**Formato:** 100 % Remotion · 1920×1080 · 30 fps
**Pregunta central:** ¿Cómo nace endeudado un país que acaba de liberarse? Suena hacia los 0:29, al cierre del gancho, y se responde en dos tiempos: en la ESC 3 («lo que se tomó en nombre de la patria no desapareció: se volvió deuda») y en la ESC 5 (la deuda de Londres que quedó sin pagar).
**Pregunta de la segunda mitad** (nueva en el v3, recorte C4 de la auditoría): «¿Con qué iba a pagar el Perú esa deuda, y quién iba a cobrar por arreglarla?». Cierra la ESC 5, hacia los 5:55. La primera mitad se responde en la ESC 7 (el guano) y la segunda en la ESC 9 (los comisionados y su premio). La pregunta «¿alguien pagó por todo lo anterior?» abre el balance de la ESC 9, y la que deja el episodio («¿y qué pasó cuando se pagó la de adentro?») va solo en la tarjeta final.
**Palabra del episodio:** *saqueo patriota* (título de Quiroz, p. 130). Va a pantalla completa, quieta, al final de la ESC 2.
**Duración estimada:** 1861 palabras de voz y 104,7 s de pausas escritas. Con la velocidad medida en el Ep. 3 con `eleven_v4` (156 palabras por minuto con pausas, auditoría §4) dan **≈ 11 min 56 s** de narración; con la cuenta del v2 (3,2 palabras por segundo más pausas), ≈ 11 min 26 s; con la velocidad de habla del Ep. 3 sin pausas (3,06 palabras por segundo) más las pausas escritas, ≈ 11 min 52 s. El v2 tenía 1999 palabras (≈ 12 min 47 s a 156 por minuto). En pantalla se suman los respiros de montaje (los 54,9 s del storyboard v2 más unos 13 s por lo que el v3 pasó a pantalla sin voz): ≈ 13 min con la tarjeta. Son estimaciones: se mide con la voz.
**Estado:** versión 3 del 1 de diciembre de 2026, sobre el v2 con sus recortes R1–R9 (29 de noviembre) y la auditoría de YouTube del 1 de diciembre (`auditoria_youtube_guion_2026-12-01.md`). Revisada con `escribidor-escribano`, `experto-youtube`, `estructura-visual-motion` y `direccion-historia`. El v2 no se toca: es el historial, con el acta del Escribano. Qué cambió y por qué: `revision_manuscrito_v3.md`. **Falta la fe:** la da otra pasada del Escribano (no la que escribió) y después Gerson.
**Excepción declarada:** `pregunta-tardia`. La pregunta central suena hacia los 0:29 y no en los primeros 15 s (CLAUDE §13). Motivo: el bucle se abre a los 3 s («el Perú ya firma su primer préstamo extranjero») y la pregunta necesita antes la usura y el impago para no quedar abstracta.

Las marcas entre corchetes son de dirección: `[PAUSA 1s]` va a la voz; `[SILENCIO 2s]` quita también la música (una sola vez en el episodio, en la ESC 3). **Imagen** dice qué aparece con cada frase, con su peso de movimiento (`solemne`, `pesado`, `natural`, `ligero`, `tenso`) y qué hace la cámara y por qué. **Fuente** da la página: Q es Quiroz 2013 y V es Vizcarra 2011. Lo que va en pantalla no se lee en voz alta: nombres completos, cargos, fechas exactas, cifras exactas y su equivalente en soles de hoy. Lo marcado «sin voz desde el v3» salió de la voz en esta versión y queda en pantalla, en una pausa que alcance para leerlo; si no alcanza, lleva respiro de montaje.

**Formato para los scripts.** Cada escena es `## ESC n — Título` y su voz va entera bajo `**VO:**`, en párrafos separados por una línea en blanco, sin negritas ni comentarios dentro. `narracion_construir.py` parte la voz en frases por las marcas de pausa y por los puntos; `animatic_construir.py` busca las palabras de cada frase en `narracion_tiempos.json` para anclar las imágenes (por eso cada indicación de **Imagen** cita entre comillas angulares la palabra de la voz con la que entra).

**Sonido y LECCIONES n.º 20.** Los ambientes que nombra cada **Sonido** (lluvia de Londres, mar, campanas, bolsa) quedan en espera: no se sintetizan. Hasta que haya grabaciones reales, el animatic va con música continua por escena y efectos puntuales (papel, pluma, sello, tiza).

**Soles de hoy.** Gerson pidió que toda cifra en libras esterlinas, y las grandes cifras en pesos, lleven en pantalla su equivalente en soles, con asterisco y la nota fija `* conversión aproximada` al pie. Los valores salen de `fuentes.md` («Conversión aproximada a soles de hoy»); los que no están ahí van marcados.

Encadenamiento (prueba de «pero» y «por eso», `direccion-historia` §2.2):

```
ESC 0  Londres, 1822: el primer préstamo extranjero, nulo en la práctica por usura; llegó la mitad y se dejó de pagar.
       → PERO la deuda no empezó en Londres:
ESC 1  El país nace con dos deudas: la de adentro viene de la colonia y de la guerra.
       → POR ESO, con una guerra que pagar y sin dinero, los jefes tomaron lo que había:
ESC 2  San Martín y Monteagudo expropian; las haciendas terminan como premio de los oficiales.
       → POR ESO lo tomado dejó reclamos:
ESC 3  Bolívar sigue el camino; los préstamos forzosos se vuelven deuda que pagará la gente común.
       → POR ESO, sin crédito adentro, se pide afuera:
ESC 4  El primer préstamo lo negocian hombres con negocios propios en él.
       → PERO el segundo salió peor:
ESC 5  Llega la mitad, se deja de pagar, los diplomáticos terminan siendo acreedores.
       ¿Con qué iba a pagar el Perú, y quién iba a cobrar por arreglarlo?
       → PERO antes y después del impago, la plata seguía saliendo:
ESC 6  Barcos de guerra, contrabando de noche y autoridades que lo protegían.
       → PERO en las islas estaba con qué pagar:
ESC 7  El guano: el primer contrato va a un antiguo socio del banquero de los préstamos.
       → PERO el Estado no esperó a venderlo:
ESC 8  Los adelantos: el guano se gasta antes de venderse.
       → POR ESO, para volver a pedir afuera, había que arreglar Londres:
ESC 9  Se arregla Londres, los comisionados cobran, nadie paga por lo anterior y la deuda de adentro sigue ahí.
```

**Curva de intensidad:** `3 · 2 · 3 · 4 · 3 · 4 · 3 · 5 · 3 · 3`. Sube a 4 con el silencio (ESC 3) y con el impago y la pregunta nueva (ESC 5), llega al pico en la ESC 7 (el arco de Quirós de Londres a Lima) y cierra en voz baja.

**Sistema visual del episodio** (`diseno-y-animacion` y `estructura-visual-motion`: un foco a la vez, tableros que acumulan, la acción principal no se mueve):
- **La mesa de las dos deudas** es la firma de este episodio. Aparece en la ESC 1 y vuelve en la 3, la 5, la 8 y la 9: a la izquierda, la pila `ADENTRO`; a la derecha, la pila `AFUERA`. Nunca cambian de lado, y cada escena les suma papeles. Al cierre, la mesa es el resumen del episodio.
- **La ruta Londres–Lima** (mapa, no pizarra) se abre en la ESC 0 y se recorre en la 4, la 5 y la 9. La pregunta de la segunda mitad se escribe sobre su corte rojo (ESC 5) y el corte se cose en la ESC 9.
- **La pizarra de tiza** solo para los conceptos: deuda de adentro y de afuera (ESC 1), realistas (tira, ESC 2), bono y precio (ESC 4), el dólar y el quinto (ESC 6), consignatario y adelanto (ESC 8), peculado (tira) y el recuerdo del método de la cuenta (ESC 9).
- **El rojo** solo para la culpa (las 25 libras que se apartan, la deuda que crece, el premio no revelado) y para el corrector (tachar el decreto incumplido, subrayar una cifra).
- **Retratos.** Los medallones se redibujan desde retratos de dominio público (`fuentes.md`, «Retratos»). Kinder, Robertson, Tudor, Witt y Pickett van en silueta. Ninguna cara de persona real se genera con IA.

---

## ESC 0 — Gancho: Londres, 1822

**Cambio:** de «la independencia trajo libertad» a «también trajo una deuda mal hecha».
**Intensidad:** 3.
**Carga en la voz:** 1822, 1 200 000 libras, 75 de 100, la mitad (4 en unos 33 s). La pregunta suena hacia los 0:29.

**VO:**
Londres, octubre de mil ochocientos veintidós. [PAUSA 0,5s] La guerra de independencia todavía no termina, y el Perú ya firma su primer préstamo extranjero: un millón doscientas mil libras esterlinas. [PAUSA 0,8s]

Un abogado de la Corona británica opinó que ese contrato era nulo en la práctica, por usura. [PAUSA 0,5s] De cada cien libras contratadas, solo se entregaban setenta y cinco. [PAUSA 0,8s] Con un segundo préstamo, el Perú recibió la mitad de todo lo prestado, y casi de inmediato dejó de pagar. [PAUSA 1,2s]

¿Cómo nace endeudado un país que acaba de liberarse? [PAUSA 2s]

**Imagen:**
- Abren las pruebas de imprenta del libro (gramática de la serie). Corte a la mesa de un despacho londinense, de noche: el contrato, quieto. Ficha a máquina `LONDRES · OCTUBRE DE 1822` (`natural`). Cámara quieta: el espectador tiene que leer.
- «un millón doscientas mil libras»: la cifra se escribe sobre el contrato, `£1 200 000*`, y debajo, más chica, `≈ 690 MILLONES DE SOLES DE HOY*` (`solemne`). Es la única cifra que brilla.
- «libras esterlinas»: la voz ya no dice qué es la libra (recorte C1). Lo dicen la tira `£ = LIBRA ESTERLINA, MONEDA BRITÁNICA` y, al lado, una libra y cinco pesos de plata en una balanza que queda nivelada (`pesado`), con `£1 ≈ 5 PESOS`. Entran en la pausa de 0,8 s y se quedan hasta «Un abogado».
- «Un abogado de la Corona británica»: silueta del abogado y la cita textual en papel de periódico: `SOLICITOR GENERAL · LINCOLN'S SUN, 20 DE FEBRERO DE 1823` y, debajo, en otro papel y con su autor: `«virtualmente nulo por motivo de usura» · QUIROZ, P. 138` (son las palabras de Quiroz, no las del periódico, que estaba en inglés). Lo anterior se atenúa.
- «De cada cien libras»: una fila de cien monedas. Pausa quieta de medio segundo y, después, veinticinco se apartan hacia el borde y se tiñen de rojo apagado (`tenso`, en cascada de 2 a 4 cuadros). Rótulo: `SE ENTREGABAN 75 DE CADA 100 · 30 AÑOS · 6 % ANUAL`. Ya no dice «adelanto»: el término queda para la ESC 8 (recorte C8). Y `100 LIBRAS ≈ 57 500 SOLES DE HOY*`. Las monedas no se deforman: se trasladan.
- «Con un segundo préstamo»: la fila se duplica arriba con su ficha `+ 1825`; la mitad de todo se va del cuadro (`pesado`).
- «dejó de pagar»: un sello en rojo apagado (una pérdida) `IMPAGO · 1826` cae sobre el contrato (sello desde arriba: se pasa apenas de tamaño y vuelve; sin deformarse).
- La pregunta queda escrita sobre el contrato, sola. Cámara quieta durante la pausa de 2 s.

**Sonido:** sin música al abrir; papel, pluma y la lluvia de una ventana londinense. Un tic seco por cada moneda que se aparta (solo las primeras cinco; después, el grupo). La música entra muy baja con la pregunta (estado: ausente → presente).

**Fuente:** Q, p. 137 (préstamo de 1,2 millones de libras al 6 % anual, «negociado» por García del Río y Paroissien); p. 138 y n. 25 (firmado en octubre de 1822; la voz dice «se entregaban» por «adelantaba»; «virtualmente nulo por motivo de usura»; el *Solicitor General*, *Lincoln's Sun*, 20 de febrero de 1823; treinta años, 6 % y «solamente adelantaba 75 de 100 libras contratadas»); p. 139 («solamente recibió el 50 por ciento» de los dos préstamos); p. 136 (impagos «casi de inmediato»); V, p. 11 (moratoria de 1826); Q, p. 165 (90 000 pesos = 18 000 libras: 5 pesos por libra); Q, pp. 130 y 133 (la independencia definitiva llega con la campaña final de Bolívar). Soles: `fuentes.md`.

---

## ESC 1 — Nacer debiendo

**Cambio:** de «un país nuevo empieza de cero» a «empieza con deudas de la colonia y de la guerra».
**Intensidad:** 2.
**Carga en la voz:** catorce millones, siete millones (2). Presenta la deuda de adentro y la de afuera.

**VO:**
Ese préstamo era deuda de afuera: lo que un país les debe a acreedores extranjeros. [PAUSA 0,5s] La deuda de adentro es la que tiene con su propia gente, y esa venía de antes. [PAUSA 1s]

En el episodio anterior vimos el crédito público de la colonia: los préstamos con interés que la élite le hacía al tesoro del rey. [PAUSA 0,6s] Según Quiroz, el Perú independiente heredó más de catorce millones de pesos de deuda colonial, y aclara que era legítima: se debía de verdad. [PAUSA 1s]

Los primeros años de la república sumaron otros reclamos sin pagar, por unos siete millones de pesos más. [PAUSA 1s]

Entonces, el país nació con dos deudas. [PAUSA 0,4s] La de adentro venía de la colonia y de la guerra; la de afuera empezaba en Londres. [PAUSA 1,5s]

**Imagen:**
- Pizarra de tiza. Con «deuda de afuera», a la derecha: `DEUDA DE AFUERA (EXTERNA) · CON ACREEDORES EXTRANJEROS`. Con «de adentro», a la izquierda: `DEUDA DE ADENTRO (INTERNA) · CON SU PROPIA GENTE`. Brilla la que se nombra; la otra queda en tiza apagada (`ligero`).
- La pizarra se vuelve la mesa de las dos deudas: las dos columnas pasan a ser dos lugares vacíos sobre la madera (paneo corto hacia abajo, `natural`; el motivo es pasar de la idea al objeto que se va a llenar). El contrato de la ESC 0 ya está en el lugar `AFUERA`.
- «el crédito público de la colonia»: entra desde el borde izquierdo el legajo del Ep. 1 con su ficha `CRÉDITO PÚBLICO · 1777 · REESTRUCTURADO EN 1815`. Al lado, en chico, la cita textual: `«un legado prominente para el Perú republicano»` (p. 119).
- «más de catorce millones»: el legajo se apila en `ADENTRO` (`pesado`). Rótulo `+ 14 000 000 DE PESOS · DEUDA COLONIAL HEREDADA` y `≈ 1600 MILLONES DE SOLES DE HOY*`.
- «era legítima»: el corrector subraya en rojo dos palabras de la cita que entra debajo, `«legítimamente debida a acreedores locales»`. Es la semilla del Ep. 3, donde la deuda se infla.
- «Los primeros años de la república sumaron otros reclamos»: cuatro papeles caen en cascada sobre la pila (`pesado`, 3 cuadros de desfase), cada uno con su tipo escrito, porque la voz ya no los enumera (recorte C2): `SUELDOS IMPAGOS`, `PROVEEDORES`, `BIENES EXPROPIADOS`, `PAGOS QUE DEBÍAN SALIR DE LONDRES` (p. 135). El cuarto lleva una flecha fina hacia el contrato de `AFUERA`. Rótulo `≈ 7 000 000 DE PESOS` y `≈ 800 MILLONES DE SOLES DE HOY*`.
- «Entonces»: la cámara se abre lo justo para que se vean las dos pilas y se queda quieta durante la pausa. Es el primer estado del tablero.

**Sonido:** la tiza en la pizarra; un golpe sordo de legajo cuando cae la herencia colonial. La música sostiene la pausa final.

**Fuente:** Q, p. 115 (préstamos con interés al erario y crédito público establecido en 1777); p. 119 (sistema «introducido en 1777 y reestructurado en 1815», «un legado prominente para el Perú republicano»); p. 129 (préstamos «voluntarios o forzados» a los comerciantes y a la nobleza de Lima); p. 135 (salarios impagos, reclamos de proveedores y de propietarios expropiados, «pagos incumplidos originalmente respaldados por la deuda externa»: «aproximadamente siete millones de pesos»); p. 136 («más de catorce millones de pesos de la heredada deuda colonial legítimamente debida a acreedores locales»). Soles: `fuentes.md`.

---

## ESC 2 — Saqueo patriota

**Cambio:** de «los libertadores» a «los libertadores también expropiaron y repartieron».
**Intensidad:** 3.
**Carga en la voz:** 1821–1822, San Martín, Monteagudo, 1822, dos millones, Echenique (6). Presenta *realistas*.

**VO:**
Con una guerra que pagar y sin dinero, los jefes de la independencia tomaron lo que había. [PAUSA 0,5s] Según Quiroz, abusaron de la expropiación en nombre de la causa patriota. [PAUSA 1s]

Entre mil ochocientos veintiuno y mil ochocientos veintidós, San Martín y su ministro Bernardo Monteagudo expropiaron a la élite comercial de Lima. [PAUSA 0,6s] Algunos peruanos indignados protestaron. [PAUSA 0,3s] Según ellos, Monteagudo mandaba sacar los tesoros de las iglesias, no para salvar a la patria sino para pagar espías y obras inútiles. [PAUSA 0,8s] En mil ochocientos veintidós lo expulsaron de Lima. [PAUSA 1,2s]

A los realistas, los españoles y criollos fieles al rey, les confiscaron haciendas y casas que se valoraron en unos dos millones de pesos. [PAUSA 0,6s] Eran difíciles de vender, así que casi no le dejaron dinero al Estado. [PAUSA 0,8s] Con los años, la mayor parte se entregó a oficiales que pedían recompensa por la guerra. [PAUSA 1s]

En el episodio anterior, el premio era lo que se llevaba el virrey. [PAUSA 0,5s] Ahora el premio era una hacienda. [PAUSA 0,8s] Entre los oficiales premiados estuvo José Rufino Echenique. [PAUSA 1,5s]

Quiroz le puso un nombre a todo esto. [PAUSA 1s] Saqueo patriota. [PAUSA 2,5s]

**Imagen:**
- Mapa de Lima de la época, en papel. Ficha `LIMA · 1821–1822`. Medallones de San Martín y de Monteagudo, redibujados, con sus fichas de cargo (`natural`).
- «expropiaron»: las casas de los grandes comerciantes se marcan una por una con un sello de lacre (`ligero`, en cascada). Solo brilla la casa que se está marcando.
- Sin voz desde el v3 (la frase de los espías salió de la voz): con «expropiaron», hilos finos salen de la ficha de Monteagudo hacia puntos de la ciudad, con la tira `CAUDALES → REDES DE ESPÍAS · Q, P. 131`. Se quedan para que «pagar espías» tenga dónde caer. «Algunos peruanos indignados»: el folleto de la época sobre la mesa, con su título legible: `LIMA JUSTIFICADA EN EL SUCESO DEL 25 DE JULIO · MUNICIPALIDAD DE LIMA, 1822`, y la frase textual: `«no para salvar a la patria sino para pagar a espías y obras públicas inútiles»`.
- «lo expulsaron»: la ficha de Monteagudo sale del mapa por el borde norte (`tenso`) y queda fuera.
- «A los realistas»: tira `REALISTAS · ESPAÑOLES Y CRIOLLOS FIELES AL REY` (concepto nuevo; Q, p. 131, «españoles y criollos realistas»). «dos millones de pesos»: las haciendas de la costa central se marcan en el mapa y se suman en un rótulo `≈ 2 000 000 DE PESOS · ≈ 230 MILLONES DE SOLES DE HOY*` (`pesado`). Con «difíciles de vender», el letrero `SE VENDE` queda colgado sin moverse.
- «a oficiales»: las haciendas viajan en arco hacia una fila de fichas de oficiales (`natural`). Lista en pantalla, sin voz: `SUCRE · O'HIGGINS · ECHENIQUE · REYES · CERDEÑA · PLAZA, «ENTRE OTROS»` (p. 132). En la esquina, el antecedente colonial: `COMO EN LA VENTA DE LAS HACIENDAS JESUITAS, 1767–1780: «IRREGULARIDADES, FAVORITISMO Y PATRONAZGO»` (p. 131).
- «el premio»: la palabra del Ep. 1 vuelve en su tipografía de entonces, `PREMIO`, sobre la ficha de una hacienda. Se mueve poco: solo cambia lo que tiene debajo (del virrey a la hacienda).
- «José Rufino Echenique»: su medallón (el de la galería del 0·3) se ilumina en la fila y gana una flecha punteada que sale del cuadro: `→ PRESIDENTE EN 1851`. Bucle abierto hacia el Ep. 3.
- En provincias, sin voz y a un costado, un solo rótulo: `SAYÁN, OCTUBRE DE 1821 · CAPITÁN JUAN DELGADO · 58 TESTIGOS CONFIRMAN LOS CARGOS` (p. 132). Se lee en unos 4 s: la pausa de 1,2 s más un respiro de montaje. Cochrane y la plata en barras pasan a la descripción del video (recorte de pantalla del acta, M15).
- «Saqueo patriota»: todo se apaga. La palabra del episodio, a pantalla completa, quieta (`solemne`, entrada lenta y sin desplazamiento). Se queda los 2,5 s de la pausa.

**Sonido:** campanas de Lima lejos al abrir; un golpe de lacre por cada casa marcada, y solo en las tres primeras. Con la palabra del episodio, la música queda sola, en un acorde sostenido (estado: protagonista breve).

**Fuente:** Q, p. 130 (sin recursos, los líderes «abusaron de la expropiación […] en nombre de la causa patriota»; San Martín y Monteagudo, 1821–1822, «expropiaron y dilapidaron a la élite mercantil y económica de Lima»; el título «Saqueo patriota»); p. 130, n. 4 (Monteagudo, expulsado de Lima en 1822); p. 131 («Confiscó caudales y otros recursos para organizar redes locales de espionaje»; las propiedades «confiscadas a españoles y criollos realistas»; «Algunos peruanos indignados protestaron» y la frase de los tesoros de las iglesias; n. 5, el folleto municipal de 1822; las propiedades «valorizadas en aproximadamente dos millones de pesos», «difíciles de vender»; el paralelo con las haciendas jesuitas; «Eventualmente, la mayor parte de los bienes expropiados se otorgó a oficiales militares que pedían compensación y recompensa»); p. 132 (los oficiales de alto rango recompensados, Echenique entre ellos; Delgado y los 58 testigos, n. 8; Cochrane); p. 168 (Echenique asume el mando en 1851). El «premio» del virrey: Ep. 1 (Q, p. 122).

---

## ESC 3 — Lo tomado se vuelve deuda

**Cambio:** de «lo que se llevaron se perdió» a «lo pagará después la gente común, y más caro».
**Intensidad:** 4.
**Carga en la voz:** 1824, Bolívar, Callao, 1826, un millón, Sucre (6).

**VO:**
En mayo de mil ochocientos veinticuatro, el cónsul de Estados Unidos llamó invasores a los que vinieron a proclamar la libertad y la independencia. [PAUSA 1,2s]

Bolívar llegó para la campaña final y siguió el mismo camino. [PAUSA 0,5s] Confiscó los bienes de los que se habían refugiado en la fortaleza del Callao, el último bastión realista. [PAUSA 0,5s] Y ordenó tomar los adornos de plata de las iglesias para mantener al ejército. [PAUSA 0,8s] En mil ochocientos veintiséis, con el Estado en extrema penuria y endeudado, el Congreso lo recompensó con más de un millón de pesos. [PAUSA 1,2s]

Para Quiroz, Bolívar y su mariscal Sucre formaron a la primera generación de caudillos andinos en financiar al ejército con abusos. [PAUSA 1,2s]

Adentro, el Estado obligaba a los comerciantes a prestarle sin pagarles después, y emitía billetes sin respaldo: así perdió el crédito en su propio país. [PAUSA 0,8s] Quiroz ve ahí el primer ejemplo de una costumbre: tapar el saqueo con más deuda pública. [PAUSA 0,6s] Esa deuda la terminaría pagando la gente común, y más cara. [SILENCIO 2s]

Entonces, lo que se tomó en nombre de la patria no desapareció: se volvió deuda. [PAUSA 1,5s]

**Imagen:**
- La carta del cónsul, abierta, con su ficha `WILLIAM TUDOR · CÓNSUL DE EE. UU. · CALLAO, 3 DE MAYO DE 1824 · A JOHN QUINCY ADAMS`. Silueta, sin retrato. Sobre la carta, en tinta, `«los invasores…»`, y el corrector subraya en rojo «invasores» (`ligero`). Desde el v3 la voz ya no dice los adjetivos: en la pausa de 1,2 s entra debajo, textual, `«crueles, rapaces, carentes de principios e incapaces» · Q, P. 135` (unos 3 s de lectura: pide 2 s de respiro de montaje). La cita completa va en la descripción.
- «Bolívar»: medallón redibujado y ficha `SIMÓN BOLÍVAR · DICTADOR, 1824–1826`. Al lado, sin voz: `CON SU MINISTRO JOSÉ FAUSTINO SÁNCHEZ CARRIÓN, QUE «RECIBIÓ VARIAS PROPIEDADES»` (p. 133).
- «la fortaleza del Callao»: la silueta del Real Felipe; sus bienes se vuelven papeles que viajan en arco hacia la mesa de las dos deudas (`pesado`). La mesa vuelve a cuadro: la cámara retrocede de la fortaleza a la mesa (`pesado`; el motivo es que lo tomado llega a la cuenta).
- «adornos de plata de las iglesias»: un cáliz y un candelero, dibujados en grabado, pasan a la caja del ejército. No se dibuja a nadie arrancándolos.
- «más de un millón de pesos»: ficha `CONGRESO · 1826` y la cita textual `«un Congreso servil recompensó a Bolívar en 1826 con más de un millón de pesos»`. Rótulo `≈ 115 MILLONES DE SOLES DE HOY*`. Semilla del Ep. 4, sin voz: `LO QUE SE LE DEBÍA A BOLÍVAR SE COBRA EN 1853 →` (p. 176; el libro no dice que sea el mismo millón, así que la pantalla tampoco).
- A un costado, en el aire de la pausa: `GAMARRA, PREFECTO DEL CUZCO, LE PRESENTA 80 MEDALLAS DE ORO Y 500 DE PLATA · 12 DE SEPTIEMBRE DE 1825` (p. 134).
- «Sucre»: se suma su medallón al de Bolívar. Entre los dos, la ficha `LA PRIMERA GENERACIÓN DE CAUDILLOS` y, tenue detrás, el eco del Ep. 1: `«HEREDARON LA INFLUENCIA DE LOS OFICIALES MILITARES DEL TARDÍO SISTEMA COLONIAL»` (p. 127).
- «Adentro»: la cámara baja a la pila `ADENTRO`. Entran los préstamos forzosos, como recibos firmados que no se cobran, y un fajo de billetes que se decolora. Sin voz: `PRÉSTAMOS DE EMERGENCIA: ≈ 3 000 000 DE PESOS, 1821–1845; MUCHOS, IMPAGOS HASTA LOS AÑOS SESENTA` (V, p. 20).
- «tapar el saqueo»: los papeles de lo tomado (bienes del Callao, plata de las iglesias) se cubren con hojas nuevas de deuda que llevan el sello `DEUDA PÚBLICA` (`pesado`). La pila crece.
- `[SILENCIO 2s]`: la pila termina de crecer y todo queda quieto. Nada se mueve: ni cámara ni partículas.
- «Entonces»: la mesa completa, con las dos pilas. La de adentro ya es más alta que la de afuera.

**Sonido:** el mar del Callao al abrir; papel y pluma en la carta. La tensión sube con la pila; en la última frase antes del silencio, la música se corta en seco y queda el silencio sin ambiente (estado: tensión → silencio). Con «Entonces», vuelve el ambiente de la sala y la música entra baja (→ presente).

**Fuente:** Q, p. 135 y n. 18 (Tudor a John Quincy Adams, Callao, 3 de mayo de 1824, la cita textual; «Tudor no limitó sus críticas a los libertadores extranjeros»; préstamos obligatorios e impagos, billetes sin respaldo y «la rápida pérdida de fuentes de crédito interno»); p. 133 (Bolívar, «cabeza de la campaña final»; con Sánchez Carrión confisca a los refugiados del Real Felipe, «el último bastión desesperado de españoles y criollos»; «Bajo condiciones de extrema penuria fiscal y endeudamiento, un Congreso servil recompensó a Bolívar en 1826 con más de un millón de pesos»); p. 134 (los ornamentos de plata de las iglesias «como medio para financiar al ejército»; las medallas de Gamarra, n. 14; Bolívar y Sucre «formaron a la primera generación de caudillos militares andinos en el arte del financiamiento abusivo de las fuerzas armadas»); p. 127 (los caudillos «heredaron la influencia de los oficiales militares del tardío sistema colonial»); p. 136 (el «primer ejemplo de una tendencia recurrente de encubrir el saqueo […] con el incremento de obligaciones de deuda pública que los ciudadanos comunes debían […] pagar eventualmente a un costo mayor»); p. 176 (el millón se paga en 1853, según el expediente); V, p. 20 (préstamos de emergencia). Soles: `fuentes.md`.

---

## ESC 4 — El primer préstamo

**Cambio:** de «el préstamo era la salida» a «los que lo negociaron hacían negocio propio».
**Intensidad:** 3.
**Carga en la voz:** Paroissien, Kinder, 1823, Riva-Agüero, cien mil pesos, La Fuente (6; García del Río pasó a pantalla con el recorte R4). Presenta el bono y su precio.

**VO:**
Ya desde mil ochocientos veintidós, con el crédito arruinado adentro, se buscaba dinero afuera. [PAUSA 0,6s] El primer préstamo lo negociaron dos enviados y amigos de San Martín; uno era el médico británico James Paroissien. [PAUSA 0,6s] El contratista fue un banquero de Londres, Thomas Kinder. [PAUSA 1s]

Kinder vendía el préstamo en bonos. [PAUSA 0,4s] Un bono es un papel de deuda que se compra y se vende, y su precio se cuenta sobre cien. [PAUSA 1,2s]

Mientras negociaba con Kinder en nombre del Perú, Paroissien hacía negocios privados con el mismo Kinder. [PAUSA 0,6s] Quiroz llama a esos tratos impropios e incompatibles con su misión. [PAUSA 1,2s]

El Congreso aprobó el préstamo en mil ochocientos veintitrés, con José de la Riva-Agüero como primer presidente del Perú. [PAUSA 0,6s] A Riva-Agüero lo acusaron de presionar por una ley que le diera cien mil pesos del préstamo y valiosas tierras del Estado. [PAUSA 0,5s] Según la acusación, eran para él y para sus socios. [PAUSA 0,6s] Uno de sus acusadores fue el general La Fuente, el mismo que lo había depuesto. [PAUSA 1,5s]

**Imagen:**
- La ruta Londres–Lima, en el mapa (no en la pizarra: es un trayecto). El barco de los enviados recorre el Atlántico (`pesado`); la cámara lo sigue y frena en Londres. Ficha `LONDRES · 1822`. Al llegar, la cámara se abre para que se vea la ruta entera.
- «dos enviados»: medallones de García del Río (ficha `JUAN GARCÍA DEL RÍO · «EL COLOMBIANO»`; su nombre ya no va en la voz: recorte R4) y de Paroissien (`JAMES PAROISSIEN · MÉDICO BRITÁNICO`). Debajo, la carta de los propios enviados, en un fragmento textual que se lee en 4 s: `«ha inducido ya a varios especuladores a solicitarnos para facilitar la realización de un empréstito» · LONDRES, 7 DE SEPTIEMBRE DE 1822`. La frase completa, con «exceziva [sic]», va en la descripción. Y `SAN MARTÍN LES DIO 40 000 PESOS PARA SUELDOS Y LEGACIÓN` (n. 24).
- «Thomas Kinder»: silueta con ficha `BANQUERO · CONTRATISTA DE LA EMISIÓN`.
- «un bono»: pizarra de tiza a un lado del mapa. Un papel con `£100` arriba y, debajo, `PRECIO: __ DE CADA 100`, con el espacio en blanco. No se pone un precio inventado: el número llega en la ESC 5, con el dato real (`ligero`).
- «Paroissien hacía negocios privados»: un trazo une a Paroissien con Kinder por arriba (`EN NOMBRE DEL PERÚ`) y otro por abajo (`NEGOCIOS PRIVADOS`). Los dos trazos brillan a la vez: es una comparación. Con «Quiroz llama a esos tratos», a la ficha de Paroissien se le suma, sin voz, `GENERAL · PARTE DE UNA HACIENDA CONFISCADA` (la recompensa de San Martín salió de la voz: recorte R3).
- «Riva-Agüero»: medallón y ficha `JOSÉ DE LA RIVA-AGÜERO · PRIMER PRESIDENTE · 1823`. Sin voz: `«SE LE CONCEDIÓ […] EL MÁS ALTO RANGO MILITAR, A PESAR DE NO HABER PARTICIPADO EN BATALLA ALGUNA»` (p. 138).
- «cien mil pesos»: rótulo `100 000 PESOS + «VALIOSAS CONCESIONES DE TIERRAS DEL ESTADO» · ≈ 11 MILLONES DE SOLES DE HOY*` (`natural`). La ficha dice `ACUSACIÓN`, no `HECHO`.
- «el general La Fuente»: su medallón entra y se pone frente a Riva-Agüero. Ficha `ANTONIO GUTIÉRREZ DE LA FUENTE · LO DEPUSO EN 1823 · LO ACUSÓ EN SU MANIFIESTO, TRUJILLO, 1824`. Sin voz, la cita: `«la increíble y espantosa dilapidación de los caudales públicos»`. Esta ficha no se va: vuelve en la ESC 6.
- Semilla para la ESC 7, sin voz, en el borde de Londres: `FRANCISCO QUIRÓS (CON S) · SOCIO DE KINDER Y DE ROBERTSON EN LONDRES, 1822–1825` (p. 154, n. 69). Aparece en la pausa final y se atenúa.

**Sonido:** el mar del Atlántico durante el viaje, con un tic suave cuando el barco cruza cada meridiano marcado; al llegar, el ruido de la bolsa de Londres, bajo. La pluma con la carta de los enviados.

**Fuente:** Q, p. 136 («Los arrasados recursos privados y el arruinado crédito interno llevaron a […] contraer una costosa deuda pública externa»); p. 137 («dos cuestionables enviados y amigos del general San Martín, el colombiano Juan García del Río y el médico británico James Paroissien»; Kinder, «el emprendedor contratista de la emisión»; Paroissien, recompensado «con el rango militar de general y parte de una hacienda confiscada», con relaciones «impropias e incompatibles con su misión»; tratos privados con Kinder; n. 23, la carta del 7 de septiembre de 1822; n. 24, los 40 000 pesos); p. 138 (aprobado por el Congreso Constituyente en 1823; Riva-Agüero, «el primer presidente del Perú»; el rango militar; la acusación de los 100 000 pesos «y valiosas concesiones de tierras del Estado como compensación personal para sí mismo y para diversos contratistas asociados suyos»; n. 25, el contrato entre Kinder y «los suscriptores o compradores de los bonos»; n. 27, Márquez y La Fuente como acusadores, y el *Manifiesto* de Trujillo, 1824); p. 154, n. 69 (Quirós en Londres); V, p. 11 (los bonos emitidos en Londres). Soles: `fuentes.md`.

---

## ESC 5 — El segundo préstamo y el impago

**Cambio:** de «llegó el dinero» a «llegó la mitad, los diplomáticos terminaron siendo acreedores del Estado y la deuda quedó sin pagar»; cierra con la pregunta de la segunda mitad.
**Intensidad:** 4.
**Carga en la voz:** 1825, Robertson, dos por ciento, 1826, treinta, 1,8 millones de libras (6; los fusiles pasaron a pantalla en el v3). Abre la pregunta de la segunda mitad.

**VO:**
En enero de mil ochocientos veinticinco se firmó un segundo préstamo, otra vez con Kinder. [PAUSA 0,5s] Lo contrató, como agente del Perú, el comerciante John Parish Robertson, que cobraba una comisión del dos por ciento. [PAUSA 1s]

Kinder no entregó el dinero convenido, y el Estado no pudo cubrir los intereses. [PAUSA 0,6s] Ahí está la mitad que vimos al principio: la otra mitad se fue en comisiones, gastos e intereses cobrados de entrada. [PAUSA 0,6s] Y lo poco que llegó, según Quiroz, se malgastó en pagos exagerados a oficiales del ejército de Bolívar. [PAUSA 1,2s]

A fines de mil ochocientos veinticinco se desplomó la bolsa de Londres, y en mil ochocientos veintiséis el Perú dejó de pagar. [PAUSA 0,6s] Ese año, según los diplomáticos peruanos, sus bonos llegaron a caer a treinta: treinta libras por cada cien que prometían. [PAUSA 1,2s]

Sin sueldo, esos diplomáticos terminaron siendo acreedores del mismo Estado que representaban. [PAUSA 0,5s] Y según Quiroz, encontraron la forma de enriquecerse con comisiones y tratos impropios. [PAUSA 1,2s]

Entonces, quedó en Londres una deuda de cerca de un millón ochocientas mil libras. [PAUSA 0,5s] Y esa bolsa no volvió a abrirse para el Perú hasta fines de los años cuarenta. [PAUSA 1s]

¿Con qué iba a pagar el Perú esa deuda, y quién iba a cobrar por arreglarla? [PAUSA 2s]

**Imagen:**
- La misma ruta, de vuelta en Londres. Ficha `LONDRES · ENERO DE 1825`. Silueta de Robertson con `JOHN PARISH ROBERTSON · AGENTE DEL PERÚ · COMISIÓN: 2 %`. Un trazo lo une con la ficha `ROBERT PROCTOR · AGENTE DE KINDER EN LIMA` al otro lado del mapa (`natural`).
- Rótulo del préstamo: `£616 000* · 6 % · ≈ 354 MILLONES DE SOLES DE HOY*`.
- Sin voz desde el v3 (salió la frase de Bolívar y los fusiles), en la pausa de 1 s después de Robertson: `BOLÍVAR ESPERABA «ANSIOSAMENTE» LOS FONDOS` y `40 000 LIBRAS PARA 25 000 «RIFLES» · ≈ 23 MILLONES DE SOLES DE HOY*`. Los fusiles no se dibujan en fila heroica: solo el pedido escrito.
- «Kinder no entregó el dinero convenido»: el barco del dinero sale de Londres y se detiene a mitad del océano (`tenso`). Sin voz: `SEGÚN OLMEDO Y PAREDES, KINDER SE NEGÓ A DEVOLVER LOS BONOS NO VENDIDOS «POR HABER DISPUESTO [DE ELLOS] INDEBIDAMENTE» · 15 DE MAYO DE 1826` (n. 30).
- «la mitad que vimos al principio»: vuelven las cien monedas del gancho, ahora como suma de los dos préstamos: `£1 816 000* · ≈ 1040 MILLONES DE SOLES DE HOY*`. La mitad se queda en Londres, dividida en tres montones rotulados `COMISIONES`, `GASTOS` e `INTERESES COBRADOS DE ENTRADA` (`pesado`). Cierra el bucle de la ESC 0.
- «a oficiales»: la mitad que llegó a Lima se reparte hacia fichas de oficiales del ejército de Bolívar, sin nombres.
- «se desplomó la bolsa»: una línea de precios en el pizarrón de la bolsa cae (`tenso`) y la ruta Londres–Lima se corta en rojo. Ficha `IMPAGO · 1826`.
- «a treinta»: vuelve la pizarra del bono de la ESC 4 y el espacio en blanco se llena: `PRECIO: 30 DE CADA 100` (`solemne`). Sin voz, la cita: `«el abatido crédito que se hallan los fondos del Perú que algún día han descendido a 30» · OLMEDO Y PAREDES, LONDRES, 2 DE MARZO DE 1826`. Es la única cifra de los bonos en pantalla: el `«FRECUENTEMENTE POR DEBAJO DEL 20 %»` de V pasa a la descripción (recorte de pantalla del acta, M16).
- En la pausa de 1,2 s después de «a treinta», sin voz (el párrafo salió de la voz: recorte R1): entra el libro de 1826 con su portada legible, `NOTICIAS SECRETAS DE AMÉRICA · JORGE JUAN Y ANTONIO DE ULLOA · LONDRES, 1826 · ED. DAVID BARRY`. Es el «Discurso» de 1749 del Ep. 1. El libro y la ficha `IMPAGO · 1826` quedan lado a lado, separados por una línea fina sin flecha: coinciden en el año y nada más. Ninguna flecha los une. Necesita unos 4 s de lectura: la pausa más un respiro de montaje.
- «Sin sueldo»: ficha `JOSÉ J. OLMEDO Y JOSÉ GREGORIO PAREDES · LONDRES, 1826 · PAGABAN LOS GASTOS «CON SUS PROPIOS RECURSOS Y CON CRÉDITO PRIVADO»` (p. 140). Se atenúa antes de «enriquecerse»: a ellos el libro no los acusa. Con «acreedores», la palabra entre comillas, como la escribe Quiroz: `«ACREEDORES» DEL ESTADO · FINES DE LOS AÑOS VEINTE Y AÑOS TREINTA`. Con «enriquecerse», entra la ficha del caso que el libro nombra: `JUAN MANUEL ITURREGUI · LEGACIÓN EN LONDRES, 1827–1838`. Semilla del Ep. 4, sin voz, una sola cita: `JUAN MANUEL ITURREGUI, 1827: COMPRAR LOS BONOS «CONSULTANDO EL MAYOR SECRETO»` (n. 32). La de los gastos en Londres (n. 31) pasa a la descripción (recorte de pantalla del acta, M16).
- «Entonces»: la mesa de las dos deudas, con el contrato de afuera más grueso y la mitad de sus monedas en Londres. La cámara se abre y queda quieta. (El rótulo de Nueva Granada, Chile y México salió de la pantalla: recorte del acta, M16.)
- «Con qué iba a pagar» (nuevo en el v3, recorte C4): la pregunta de la segunda mitad queda escrita sobre la ruta cortada, sola, en dos líneas: `¿CON QUÉ IBA A PAGAR?` y `¿QUIÉN IBA A COBRAR POR ARREGLARLA?`. Cámara quieta durante la pausa de 2 s. La primera línea se responde en la ESC 7 (el guano) y la segunda en la ESC 9 (los comisionados). Si el canal llega a tener anuncios intermedios, el segundo corte va después de esta pausa, no antes (auditoría, §4).

**Sonido:** el ruido de la bolsa de Londres crece hasta «se desplomó» y se corta en un golpe grave (estado: tensión → golpe). Después, solo un reloj de pared en la legación vacía. La música vuelve con «Entonces» y queda baja, sostenida, bajo la pregunta.

**Fuente:** Q, p. 139 (segundo préstamo de 616 000 libras al 6 %, enero de 1825, con «el ubicuo Kinder»; Robertson y «la considerable comisión del 2 por ciento»; nombrado por sus conexiones con Proctor, «un agente de Kinder en Lima»; Bolívar «esperaba ansiosamente los fondos», 40 000 libras para 25 000 rifles; Kinder «no proporcionó el adelanto convenido» y el gobierno «fue incapaz de cubrir los intereses»; de 1 816 000 libras, «solamente recibió el 50 por ciento después de deducidas las elevadas comisiones, costos de transacción y pagos de interés por adelantado»; los fondos «dilapidados aún más en pagos exagerados o impropios a oficiales del victorioso ejército bolivariano»); p. 136 (caída de la bolsa a fines de 1825; mercados «efectivamente cerrados para el necesitado Estado peruano hasta finales del decenio de 1840»; Nueva Granada, Chile y México); p. 140 (Olmedo y Paredes pagan los gastos «con sus propios recursos y con crédito privado»; los diplomáticos, «"acreedores" del Estado debido a los salarios que se les debía», a fines de los años veinte y en los treinta; «encontraron la forma de conseguir comisiones y tratos impropios con los cuales enriquecerse»; n. 30, los bonos a 30 y la negativa de Kinder); pp. 140–141, n. 31 y 32 (Iturregui); p. 61 (en 1826, el «Discurso» se publica en Londres como *Noticias secretas de América*; Barry, «un comerciante inglés», lo publica «para advertir sobre las adversas condiciones políticas y de inversión heredadas en Hispanoamérica»); V, p. 11 (moratoria de 1826; bonos bajo el 20 %). La coincidencia de 1826 es nuestra [INF]: Quiroz no relaciona la publicación con el impago. Soles: `fuentes.md`.

---

## ESC 6 — La plata que se iba por mar

**Cambio:** de «el problema era la deuda» a «la riqueza también salía, con autoridades que lo protegían».
**Intensidad:** 3.
**Carga en la voz:** 1819–1825, veintisiete millones, Witt, 1825, sesenta mil, Gibbs, doscientos mil (7; el dólar se presenta en la pizarra, sin voz, recorte C5). Presenta *plata sin quintar*.

**VO:**
Antes y después del impago, la plata y el oro del país salían por mar. [PAUSA 0,6s] El cónsul británico en Lima hizo una cuenta. [PAUSA 0,4s] Entre mil ochocientos diecinueve y mil ochocientos veinticinco, los barcos de guerra británicos sacaron del Perú veintisiete millones de dólares en plata y oro. [PAUSA 0,6s] Según Quiroz, una parte salía de contrabando. [PAUSA 1s]

Un comerciante alemán, Heinrich Witt, lo dejó escrito en su diario. [PAUSA 0,5s] En julio de mil ochocientos veinticinco supervisó un despacho de sesenta mil dólares para la casa inglesa Antony Gibbs. [PAUSA 0,5s] Habló con el arriero que había traído plata piña desde Arequipa: plata sin quintar, que no había pagado el impuesto de la quinta parte. [PAUSA 0,5s] También conversó con un piloto que se había comprometido a subirla de contrabando a un barco de guerra. [PAUSA 0,4s] Se hizo esa noche, sin contratiempos. [PAUSA 1,2s]

En tierra, el contrabando tenía protectores. [PAUSA 0,5s] Según un diplomático francés, como prefecto de Arequipa, La Fuente protegía el contrabando y desvió fondos públicos hasta juntar al menos doscientos mil pesos. [PAUSA 0,6s] Era el mismo La Fuente que había acusado a Riva-Agüero de dilapidar los fondos. [PAUSA 1s]

Entonces, mientras el Perú dejaba de pagar en Londres, la plata salía por mar, protegida por las autoridades que debían detenerla. [PAUSA 1,5s]

**Imagen:**
- Pizarra, breve y sin voz (recorte C5: la voz ya no presenta el dólar), con «veintisiete millones de dólares»: `1 PESO = 1 DÓLAR (QUIROZ, CUADRO A.3, P. 546)`. Una moneda de un peso y una de un dólar, del mismo tamaño, se tocan (`ligero`). La pizarra se apaga y no vuelve en esta escena.
- El puerto del Callao de noche, desde el mar (es un lugar: no va en la pizarra). Un barco de guerra con bandera británica. Ficha `CALLAO · 1819–1825`.
- «veintisiete millones»: rótulo `27 000 000 DE DÓLARES EN PLATA Y ORO · ≈ 3100 MILLONES DE SOLES DE HOY*` y la ficha de su fuente: `CHARLES RICKETTS · CÓNSUL BRITÁNICO EN LIMA` (`solemne`). La voz no dice que todo fuera contrabando, y la imagen tampoco: las barras suben al barco a la luz de faroles, sin esconderse.
- «Heinrich Witt»: silueta y su diario abierto. La página del diario se ve entera, como imagen, sin transcribirse mientras habla la voz; al final de la frase queda escrito solo el remate textual: `«lo que se llevó a cabo sin contratiempos» · WITT, 4 DE JULIO DE 1825`. La entrada completa va en la descripción, sin cortar al arriero: «supervisé el despacho de $60,000 [para Antony Gibbs & Sons] en el "Mersey". También conversé un poco con el arriero que había transportado la plata piña desde Arequipa y con Turner, el piloto que se había comprometido a contrabandearla a bordo del buque de guerra […]» (p. 142, n. 33). Rótulo `60 000 DÓLARES · ≈ 7 MILLONES DE SOLES DE HOY*` (la conversión quedó anotada en `fuentes.md` el 1 de diciembre de 2026, con la tasa de 1825).
- «plata piña»: la ficha del Ep. 1, `PLATA PIÑA · SIN QUINTAR`, entra desde el borde, del mismo tamaño que entonces. Con «la quinta parte», debajo, la tira `QUINTO = IMPUESTO DE 1/5 (20 %) SOBRE LA PLATA` (Q, p. 545). Una línea punteada va de Arequipa al Callao en el mapa chico de la esquina (`natural`).
- «esa noche»: ahora sí, la carga sube a oscuras a un bote y del bote al barco de guerra (`tenso`; es el único movimiento en cuadro, la cámara quieta). La ficha `ANTONY GIBBS & SONS` queda en el borde, en ocre: vuelve en la ESC 8.
- «En tierra»: la cámara sube del mar al mapa del sur (`pesado`; el motivo es pasar del barco a quien lo protegía). Vuelve la ficha de La Fuente de la ESC 4, ahora con `PREFECTO DE AREQUIPA · FINES DE LOS AÑOS VEINTE`. Rótulo `≥ 200 000 PESOS · ≈ 23 MILLONES DE SOLES DE HOY*` y su fuente: `SEGÚN EL DIPLOMÁTICO FRANCÉS BARRÈRE, 4 DE ABRIL DE 1831`.
- «el mismo La Fuente»: su cita contra Riva-Agüero, `«espantosa dilapidación»`, reaparece en chico junto a la cifra. Las dos brillan a la vez: es una comparación.
- Sin voz desde el v3 (el párrafo de la ley salió de la voz), en la pausa de 1 s después de «el mismo La Fuente»: la ley impresa, `PENA DE MUERTE AL ADUANERO CÓMPLICE`, con su artículo subrayado por el corrector, y debajo `«ESTAS MEDIDAS RARA VEZ ERAN APLICADAS» · Q, P. 144`. Se archiva en un cajón que se cierra (`pesado`). Pide unos 4 s de respiro de montaje. La cita de Willimott pasa a la descripción.
- «Entonces»: plano general del puerto y el mapa del sur, con las tres fichas (Ricketts, Witt, La Fuente) a la vista.

**Sonido:** el mar del Callao de noche, cuerdas de barco, remos. Ningún efecto con la carga de contrabando: solo el agua (el silencio dice que es a escondidas). Un golpe seco cuando se cierra el cajón de la ley. La música, en tensión baja.

**Fuente:** Q, p. 546 (cuadro A.3, en «millones de pesos y soles» desde 1820–1829, con la nota «1 peso = 8 reales = 1 dólar americano»); p. 545 (el contrabando hacía perder la renta de la plata «a una tasa de 20 por ciento», y «En el temprano periodo republicano, tales tasas perduraron»: es la base de «sin quintar» en 1825); p. 141 (la exportación ilegal de plata piña «efectuada frecuentemente en naves de guerra británicas y de otras nacionalidades […] prosiguieron e, incluso, aumentaron después de la independencia»); p. 142, n. 33 (Witt, 4 de julio de 1825, cita textual; Ricketts, los 27 millones de dólares entre 1819 y 1825); pp. 142–143 y n. 36 (La Fuente, prefecto de Arequipa a fines de la década de 1820, «protegía las operaciones de contrabando y desvió fondos públicos hasta amasar una fortuna de al menos 200.000 pesos»; la nota da a Barrère como fuente); p. 138, n. 27 (la acusación de La Fuente contra Riva-Agüero); p. 160 (Castilla, subprefecto de Tarapacá en 1829, acusado «de complicidad en el contrabando de licor a través del puerto de Arica»); p. 144 (pena de muerte para los oficiales de aduanas; «Estas medidas rara vez eran aplicadas»; Willimott). La plata piña: Ep. 1 (Q, pp. 84 y 93). Soles: `fuentes.md`.

---

## ESC 7 — Un tesoro de excremento

**Cambio:** de «no hay con qué pagar» a «hay con qué, y el primer contrato va a un antiguo socio del banquero de los préstamos».
**Intensidad:** 5. Es el pico del episodio: el mismo círculo une 1822 con 1840.
**Carga en la voz:** 1840, Gamarra, Castilla, nueve años, noventa mil pesos, cincuenta por ciento, Vidal (7; Tarapacá pasó a la ficha de Castilla en el v3).

**VO:**
Lo que iba a pagar la deuda estaba en las islas de la costa: el guano, el excremento de las aves marinas. [PAUSA 0,6s] Unos experimentos de los años treinta mostraron que era un abono rico en nitrógeno y fósforo, con ventaja sobre otros. [PAUSA 1,2s]

En noviembre de mil ochocientos cuarenta, el presidente Agustín Gamarra y su ministro de Hacienda, Ramón Castilla, dieron el primer contrato del guano. [PAUSA 0,5s] Por nueve años, una sola sociedad podría vender en Europa todo el guano que quisiera. [PAUSA 0,5s] La formaban un capitalista peruano y tres franceses. [PAUSA 0,5s] El peruano había sido socio de Kinder y de Robertson en Londres. [PAUSA 1s] A cambio, la sociedad pagó solo noventa mil pesos, en cuotas. [PAUSA 0,6s] El Estado necesitaba dinero con urgencia, porque se acercaba una guerra con Bolivia. [PAUSA 1,2s]

Según un diplomático de Estados Unidos, en Inglaterra el guano dejaba una ganancia neta de al menos cincuenta por ciento. [PAUSA 1s]

Según Quiroz, fuentes independientes dan fe de sobornos a las más altas autoridades para conseguir estos contratos. [PAUSA 0,6s] El general Francisco de Vidal recordó en sus memorias el dinero que le ofrecía un agente de esa sociedad. [PAUSA 0,4s] Si lo hubiera aceptado, escribió, se habría convertido en el mayor millonario de la república. [PAUSA 1,2s]

Entonces, el Perú por fin tenía con qué pagar, y el primer contrato fue a parar a un antiguo socio del banquero de los préstamos. [PAUSA 1,5s]

**Imagen:**
- «Lo que iba a pagar la deuda»: la primera línea de la pregunta de la ESC 5, `¿CON QUÉ IBA A PAGAR?`, cruza en chico hacia la isla y se apaga al llegar. Se responde la mitad de la pregunta; la otra mitad espera a la ESC 9.
- Las islas, en el grabado del 0·3, con el mar azul de verdad (DIRECCION §2.13) y las aves. Ficha `ISLAS GUANERAS · COSTA DEL PERÚ`. La cámara entra despacio desde el mar hacia la isla (`solemne`; el motivo es presentar la riqueza nueva). Después, quieta.
- «el excremento de las aves marinas»: la cita textual en un papel de la época: `«generalmente se supone que el huano es el excremento de aves marinas […] y se le ha usado en la agricultura como abono desde tiempos inmemoriales»`.
- «nitrógeno y fósforo»: un frasco de laboratorio y las fichas `N` y `P` (`ligero`); al lado, el hueso y la sangre seca, más chicos y en gris. Ficha `EXPERIMENTOS · AÑOS 1830`.
- «noviembre de mil ochocientos cuarenta»: el contrato sobre la mesa, con los medallones de Gamarra y de Castilla (`natural`).
- Sin voz desde el v3 (la frase salió para bajar la duración), en la pausa de 0,5 s después de «el primer contrato del guano»: a la ficha de Castilla se le suma `SUBPREFECTO DE TARAPACÁ, 1829 · ACUSADO DE COMPLICIDAD EN EL CONTRABANDO DE LICOR POR ARICA` (p. 160). Pide unos 3 s de respiro de montaje.
- «un capitalista peruano y tres franceses»: fichas `FRANCISCO QUIRÓS (CON S)` y `AQUILES ALLIER · CARLOS BARROILHET · M. DUTEY` → `QUIRÓS, ALLIER & CO.`. La voz no dice el nombre, para que no se confunda con Quiroz.
- «socio de Kinder»: la ficha de Quirós que quedó en el borde de Londres en la ESC 4 cruza el mapa en arco y se encima sobre la del contrato (`pesado`). Por un instante, las dos brillan juntas: `LONDRES, 1822–1825` y `LIMA, 1840`. Es la yuxtaposición deliberada del episodio.
- «noventa mil pesos»: la cifra, sola y chica, al pie de la isla entera: `90 000 PESOS (18 000 LIBRAS) · EN CUOTAS, EN EFECTIVO Y EN BILLETES · NUEVE AÑOS · ≈ 10 MILLONES DE SOLES DE HOY*`. Sin voz, la palabra de Quiroz: `«EXTREMADAMENTE RENTABLE CONTRATO MONOPÓLICO»`.
- «un diplomático de Estados Unidos»: silueta y ficha `J. C. PICKETT · LIMA, 27 DE NOVIEMBRE DE 1841` (la fecha, «un año después», salió de la voz con el recorte R5). Cita: `«ganancia neta de al menos 50 [por ciento]»`. El precio de la tonelada no sale hasta resolverse [VERIFICAR].
- En la pausa después de «guerra con Bolivia», sin voz: el corrector tacha el contrato en rojo (`tenso`) y queda `RESCINDIDO EN 1841 · QUIRÓS, ALLIER & CO. SIGUIÓ EN EL NEGOCIO DEL GUANO` (pp. 165 y 167). «Consignataria» no se usa aquí: el concepto llega en la ESC 8.
- «fuentes independientes»: la frase textual, `«Fuentes independientes dan fe del pago de sobornos a las más altas autoridades»`. Con Vidal, solo su ficha: `GENERAL FRANCISCO DE VIDAL · MEMORIA ESCRITA EN 1855 · EL AGENTE: LUCAS FONSECA`. La frase del millonario no se escribe: la dice la voz, y son palabras de Quiroz que resumen a Vidal, no de Vidal.
- «Entonces»: la cámara se abre hasta que se ven, a la vez, Londres con Kinder (izquierda, apagado) y las islas con el contrato (derecha, en ocre). Quieta durante la pausa.

**Sonido:** el mar y las aves al abrir, con viento. La música pasa de presente a tensión cuando aparece el contrato, y llega a su punto más alto con el arco de Quirós de Londres a Lima. Un golpe de sello cuando el corrector tacha el contrato.

**Fuente:** Q, p. 165 (el informe de Pickett a Webster, Lima, 27 de noviembre de 1841: el guano «se le ha usado en la agricultura como abono desde tiempos inmemoriales» y «[se] vende en Inglaterra a diez dólares la tonelada dando una ganancia neta de al menos 50 [por ciento]»; noviembre de 1840, Gamarra y «su ministro de Hacienda Castilla» otorgan «el primer y extremadamente rentable contrato monopólico del guano» a Francisco Quirós y a Allier, Barroilhet y Dutey; 90 000 pesos (18 000 libras) «en cuotas en efectivo y billetes» por nueve años, «extracción y venta ilimitadas del guano en Europa»; la guerra con Bolivia; rescindido en 1841 y reemplazado por un consorcio con «una participación local y extranjera más amplia»; «Fuentes independientes dan fe del pago de sobornos a las más altas autoridades»; Vidal y Lucas Fonseca, «el mayor millonario de la república»); p. 154, n. 69 (Quirós, socio de Kinder, Robertson y otros en Londres, 1822–1825); p. 160 (Castilla, subprefecto de Tarapacá en 1829, acusado «de complicidad en el contrabando de licor a través del puerto de Arica»; pasó aquí desde la ESC 6 con el recorte R2); p. 167 (Quirós, Allier & Co., entre las consignatarias); V, p. 18 (los experimentos de los años treinta: «nitrógeno y fósforo», «hueso o sangre disecada»). Gamarra como presidente en noviembre de 1840 y Pickett como diplomático de EE. UU.: confirmados por Gerson el 21 de noviembre de 2026 (acta del guion v1). Soles: `fuentes.md`.

---

## ESC 8 — La década de los adelantos

**Cambio:** de «el guano es del Estado» a «el Estado lo empeña antes de venderlo».
**Intensidad:** 3.
**Carga en la voz:** uno por ciento, 1842, la quinta parte, Vizcarra, cinco millones y medio (5; la cuarta parte quedó solo en pantalla, recorte C7). Presenta el consignatario y el adelanto.

**VO:**
Pero el Estado no esperó a vender el guano para gastarlo. [PAUSA 0,6s] Siguió siendo el dueño, y encargó la venta a casas comerciales llamadas consignatarias. [PAUSA 0,5s] El consignatario vendía el guano en el extranjero y cobraba una comisión. [PAUSA 0,5s] Además le daba adelantos al gobierno: préstamos a cuenta del guano que todavía no se había vendido. [PAUSA 1s]

Según Quiroz, esos adelantos llegaron a cobrar hasta el uno por ciento de interés al mes. [PAUSA 0,5s] Y las consignaciones iban a casas dispuestas también a sobornar a funcionarios de sucesivos gobiernos. [PAUSA 1s]

Desde mil ochocientos cuarenta y dos, el consignatario más importante fue la casa Gibbs: la misma para la que Witt despachaba plata. [PAUSA 1,2s] Para Quiroz, así los consignatarios tenían pocos incentivos para ser honestos con las cuentas. [PAUSA 1s]

En uno de esos préstamos, según un diplomático de Estados Unidos, el gobierno aceptó cobrar en papeles de deuda una porción de su guano. [PAUSA 0,4s] Esos papeles valían alrededor de la quinta parte de lo que decían. [PAUSA 1s]

En los años cuarenta, según la investigadora Catalina Vizcarra, el guano le dejó al Estado unos cinco millones y medio de pesos. [PAUSA 0,4s] La mayor parte llegó como adelantos. [PAUSA 1,2s]

Entonces, el guano se gastaba antes de venderse, y el que lo vendía era también el que le prestaba al Estado. [PAUSA 1,5s]

**Imagen:**
- Pizarra de tiza, un esquema que acumula y no se borra: `ESTADO (DUEÑO)` → `CONSIGNATARIO (VENDE Y COBRA COMISIÓN)` → `COMPRADORES EN EL EXTRANJERO`. Con «adelantos», una flecha vuelve del consignatario al Estado, por debajo: `ADELANTO = PRÉSTAMO A CUENTA DEL GUANO QUE AÚN NO SE VENDE`. Cada pieza llega con su palabra y brilla mientras se nombra (`natural`).
- «uno por ciento»: sobre la flecha de vuelta se escribe `HASTA 1 % AL MES` (`solemne`). Con «sobornos», el corrector dibuja en rojo una flecha chica del consignatario a la ficha `FUNCIONARIOS`, sin dibujar ningún pago.
- «la casa Gibbs»: la ficha ocre de `ANTONY GIBBS & SONS` de la ESC 6 entra en el lugar del consignatario. Al lado, la página del diario de Witt, en chico. Ficha `CONSIGNATARIO PRINCIPAL · 1842–1861`. Sin voz: `1846: EL GOBIERNO ORDENA INVESTIGAR SUS COMISIONES` (p. 168).
- Junto a Gibbs, sin voz: `MONTANÉ & CO., SOCIO DE GIBBS EN EL GUANO EN LOS AÑOS CUARENTA` (V, n. 42). Semilla del Ep. 4.
- «un diplomático de Estados Unidos»: silueta y ficha `JOHN RANDOLPH CLAY · LIMA, 11 DE ENERO DE 1848 · PRÉSTAMO DE 850 000 DÓLARES DE GIBBS Y MONTANÉ`. Cita: `«Las condiciones de este contrato son tan extraordinarias…»`.
- «una porción de su guano»: una barra con lo que deja la venta del guano; su cuarta parte se colorea y se llena con papeles viejos (`pesado`), con la tira `1/4 DE LO QUE DEJÓ LA VENTA DEL GUANO`. La fracción va solo en pantalla: la voz dice una sola, la quinta parte (recorte C7). «la quinta parte»: los papeles no cambian; al lado de cada uno, una barra de valor baja a la quinta parte de su altura, en rojo apagado (una pérdida). Rótulo: `PAPELES CON «UN DESCUENTO DE ALREDEDOR DE 80 POR CIENTO DEL VALOR NOMINAL»`.
- «Catalina Vizcarra»: ficha `CATALINA VIZCARRA · INVESTIGADORA · ECONOMÍA (PUCP), 2011`. Rótulo `≈ 5 500 000 DE PESOS · AÑOS 1840 · LA MAYOR PARTE EN ADELANTOS` [VERIFICAR: equivalente en soles, la tasa de los años cuarenta no está en `fuentes.md`]. Sin voz: `CUBRIERON «UN DÉCIMO DE LOS REQUERIMIENTOS PRESUPUESTARIOS»`.
- «Entonces»: el esquema de la pizarra completo, quieto. Las flechas tienen el mismo grosor: no representan cantidades. La de vuelta (el adelanto) queda encendida.

**Sonido:** la tiza; un tic por cada pieza del esquema. Ambiente bajo de oficina. La música vuelve a presente: es el respiro después del pico.

**Fuente:** Q, p. 166 (el Estado, «único propietario de los depósitos de guano», paga «una comisión a los consignatarios»; adelantos «a un interés elevado que llegó hasta el uno por ciento mensual, aparte de pagar sobornos a funcionarios de sucesivos gobiernos»); pp. 166–167 («los consignatarios tenían pocos incentivos para reducir los costos de intermediación o para ser honestos con las cuentas del guano»); p. 167 (Gibbs, el consignatario más importante entre 1842 y 1861; n. 105, Clay a Buchanan, Lima, 11 de enero de 1848: el préstamo de 850 000 dólares de Gibbs y Montané, y el gobierno «aceptó sus depreciados papeles, que ahora tienen un descuento de alrededor de 80 por ciento del valor nominal, como pago de una cuarta parte de la suma producida por la venta del guano»); p. 168 (la investigación de 1846); p. 142, n. 33 (Witt y Gibbs, 1825); V, p. 23 (unos 5,5 millones de pesos en los años cuarenta, «la mayor parte bajo la forma de avances en efectivo», «un décimo de los requerimientos presupuestarios»); V, n. 42 (Montané, socio de Gibbs en los cuarenta).

---

## ESC 9 — El arreglo de 1849 y el balance

**Cambio:** de «se arregla Londres» a «se arregla, los comisionados cobran, nadie paga por lo anterior y la deuda de adentro sigue ahí».
**Intensidad:** 3. Sube con el arreglo y el balance, y baja en el puente al Ep. 3.
**Carga en la voz:** 1849, tres millones seiscientas mil libras, el doble, premio, 1831, La Mar, cuatro de diez, catorce de diez (8 en unos 140 s). Presenta *comisionados* y *peculado*.

**VO:**
Para que Londres volviera a prestar, había que arreglar la deuda vieja. [PAUSA 1s] Castilla, ya presidente, se lo encargó a dos comisionados peruanos. [PAUSA 0,4s] El acuerdo se firmó en enero de mil ochocientos cuarenta y nueve. [PAUSA 0,4s] A los dueños de los bonos les tocaría la mitad de lo que dejara el guano vendido en Gran Bretaña. [PAUSA 0,6s] Con los intereses atrasados, la deuda reconocida llegó a unos tres millones seiscientas mil libras: casi el doble de lo prestado. [PAUSA 1,2s]

Para canjear los bonos viejos, los comisionados eligieron una casa de Londres que Quiroz llama de dudoso prestigio. [PAUSA 0,5s] Ese contrato incluía un premio no revelado para ellos. [PAUSA 0,6s] Además recibieron su comisión en bonos nuevos, y según Quiroz más que duplicaron esa ganancia en poco tiempo. [PAUSA 1,5s]

Falta la cuenta: lo que costó la corrupción, comparado con lo que gastaba el Estado. [PAUSA 0,6s] Al final de la colonia, ese costo equivalía a unos cuatro de cada diez pesos del gasto. [PAUSA 0,6s] En la independencia temprana, por cada diez pesos que gastaba el Estado, equivalía a casi catorce. [PAUSA 1s] Pasa de diez porque Quiroz cuenta también costos indirectos: el contrabando y la inversión que no llegó. [PAUSA 1,5s]

Queda la última pregunta: ¿alguien pagó por todo lo anterior? [PAUSA 1s] A La Fuente lo sacaron de la vicepresidencia en mil ochocientos treinta y uno, acusado de conspiración y de peculado. [PAUSA 0,3s] Peculado es robar los fondos públicos que uno tiene a su cargo. [PAUSA 0,5s] Años después volvió al gobierno, y llegó a ministro de Hacienda. [PAUSA 1s]

Hubo una excepción. [PAUSA 0,4s] José de La Mar devolvió a su legítimo dueño la hacienda con que lo premiaron: según Quiroz, una acción correcta que otros líderes ignoraron. [PAUSA 1,5s]

Londres quedó arreglado. [PAUSA 0,5s] Pero adentro seguía la otra pila: lo tomado y lo prestado en nombre de la patria. [PAUSA 0,5s] Según Quiroz, en general esa deuda no se había reconocido, o se había garantizado con billetes muy depreciados. [PAUSA 0,8s] Esa deuda también se iba a pagar con el guano. [PAUSA 1,5s]

Próximo episodio: La deuda defraudada.

**Imagen:**
- «había que arreglar la deuda vieja»: la ruta Londres–Lima, con el corte rojo de 1826 todavía abierto. Ficha `DECRETO · ENERO DE 1842 · LA MITAD DEL GUANO PARA LOS BONISTAS`; el corrector lo tacha en rojo, `NUNCA FUE CUMPLIDO` (V, n. 22).
- «Castilla, ya presidente»: medallón de Castilla, ahora con `PRESIDENTE · 1845–1851`, y la ficha `DOS COMISIONADOS · NOMBRADOS EN DICIEMBRE DE 1848` (Q, p. 178). En la pausa siguiente, sin voz, su frase textual: `«revivir el crédito que la República perdió en Europa casi al mismo tiempo que ésta vino a la existencia»` (`solemne`). Con «se firmó», ficha `LONDRES · 31 DE ENERO DE 1849` y el corte rojo de la ruta se cose con una línea ocre (`pesado`; el motivo es que la ruta vuelve a abrirse).
- «la mitad de lo que dejara el guano»: del grabado de las islas sale una flecha que se parte en dos; una mitad va a `BONISTAS · GRAN BRETAÑA`.
- «tres millones seiscientas mil libras»: sobre la pila `AFUERA` de la mesa, la deuda crece en dos capas: `BONOS ACTIVOS (EL PRINCIPAL): £1 759 100` y `BONOS PASIVOS (INTERESES ATRASADOS): £1 854 700` → `TOTAL: £3 613 800*` [VERIFICAR: equivalente en soles, la tasa de 1849 no está en `fuentes.md`]. Al lado, en ocre, el contorno de lo que se prestó, `£1 816 000`: la pila nueva es casi el doble (`pesado`). La pila no se estira: se le suman papeles.
- «una casa de Londres»: ficha `CRISTÓBAL DE MURRIETA & CO. · «DE DUDOSO PRESTIGIO»`. Ficha de los comisionados (el mismo término que dice la voz): `COMISIONADOS: JOAQUÍN JOSÉ DE OSMA · FELIPE BARREDA · ASISTIDOS POR FRANCISCO DE RIVERO`.
- «un premio no revelado»: la palabra `«PREMIO»` vuelve en la tipografía del Ep. 1 y de la ESC 2, ahora en rojo, sobre el contrato de Murrieta. Es la tercera y última vez que aparece.
- «más que duplicaron»: sin voz, la versión de su rival: `SEGÚN MENDIBURU, EN 1871: LOS TOMARON «A 33 Y LOS VENDIERON A 108»` (n. 138). La ficha dice `ACUSACIÓN DE UN RIVAL`.
- «Falta la cuenta» (antes del balance desde la decisión de Gerson del 1 de diciembre de 2026): la pizarra deja lugar a dos barras sobre la misma base, `GASTO DEL ESTADO = 10`. La primera, `COLONIA TARDÍA, 1810–1820: 4` (41 %); la segunda, `INDEPENDENCIA TEMPRANA, 1821–1829: 14` (139 %), que pasa la línea del gasto (`solemne`; quietud de 1 s antes de que la segunda barra crezca). Las dos del cuadro A.7. La barra entera lleva `INCLUYE COSTOS INDIRECTOS: CONTRABANDO E INVERSIÓN PERDIDA`; la parte que sobresale no se rotula aparte, porque el cuadro no la descompone así.
- Debajo, en otra caja y con otro color, para que no se mezclen las series: `CUADRO A.3 · MILLONES DE PESOS POR DÉCADA: 1820–1829: 27 · 1830–1839: 22 · 1840–1849: 25`.
- «alguien pagó»: la pizarra se llena como un libro mayor de dos columnas, `CASO` y `CASTIGO`, que se completa fila por fila y no se borra. Con el recorte R9 el libro mayor va casi sin voz: las filas de los oficiales y de Kinder se escriben solas en la pausa después de la pregunta; la de La Fuente, con su frase; las de los aduaneros y de los negociadores, solas en la pausa siguiente. Esas filas mudas necesitan unos 6,5 s de lectura más que las pausas escritas: van como respiro de montaje. Las filas: `OFICIALES PREMIADOS · NINGUNO REGISTRADO`; `KINDER · SIN PLEITO EN 1826 («UN MAL MAYOR»)`; `LA FUENTE · VICEPRESIDENTE, DESTITUIDO EN 1831 → MINISTRO DE HACIENDA EN 1843 · «SE SOSPECHABA» QUE HUYÓ CON 23 000 DÓLARES (P. 158)`; con «Peculado es…», la tira `PECULADO = ROBAR FONDOS PÚBLICOS A SU CARGO`; `ADUANEROS · «RARA VEZ»`; `OSMA, BARREDA Y RIVERO · «CRECIENTE SOSPECHA», SIN SANCIÓN`. La columna `CASTIGO` queda casi vacía (`natural`, una fila por vez; solo brilla la fila que se escribe).
- «Hubo una excepción»: abajo, separada por una raya, una fila en ocre: `LA MAR · DEVOLVIÓ OCUCAJE · «UNA ACCIÓN CORRECTA IGNORADA POR OTROS LÍDERES REPUBLICANOS»`.
- «Londres quedó arreglado»: la cámara vuelve a la mesa de las dos deudas (`pesado`). La pila `AFUERA` lleva el sello ocre `ARREGLADO · 1849`. La pila `ADENTRO`, la más alta, queda sin sello, con los papeles de la ESC 1, la 2 y la 3 a la vista.
- «también se iba a pagar con el guano»: del grabado de las islas, una flecha punteada llega a la pila `ADENTRO` y se detiene sin tocarla. Cámara quieta durante los 2,5 s.
- Cierran las pruebas de imprenta (gramática de la serie). El índice de la serie, con el Ep. 2 encendido. Tarjeta: **`PRÓXIMO · 1850 · LA DEUDA DEFRAUDADA`** y, debajo, sin voz, la pregunta que deja el episodio: `¿Y QUÉ PASÓ CUANDO SE PAGÓ LA DE ADENTRO?` (auditoría, §2; LECCIONES n.º 1: la pregunta que no se responde aquí va solo en pantalla).

**Sonido:** la música en presente durante el arreglo; baja a un hilo durante el libro mayor (un tic de pluma por fila); queda sola en la pausa larga del final. El tema del canal (quena sobre bombo y charango) entra con la tarjeta y sigue de 4 a 6 s después del último plano (estado: protagonista → se apaga).

**Fuente:**
- **El arreglo.** V, p. 22, n. 22 (decreto de enero de 1842, «El decreto nunca fue cumplido»); V, pp. 22–23 (Castilla: «revivir el crédito que la República perdió en Europa casi al mismo tiempo que ésta vino a la existencia»); V, p. 26 y n. 40 (contratos firmados el 31 de enero de 1849; al principio, el 50 % del guano vendido en el mercado británico para la deuda); V, p. 11 y tabla 1, p. 13 (bonos activos por 1 759 100 libras y pasivos por 1 854 700; total, 3 613 800); [INF] 3 613 800 / 1 816 000 = 1,99.
- **Los comisionados.** Q, p. 178 (Osma y Barreda, nombrados por «el presidente Castilla» en diciembre de 1848 como agentes de la conversión; en la p. 179 Quiroz los llama «comisionados», y la voz usa solo ese término; asistidos por Rivero; Murrieta, «de dudoso prestigio»); p. 179 (el contrato con Murrieta «incluía un "premio" no revelado para los comisionados peruanos»; «creciente sospecha»; «recibieron una comisión en nuevos bonos cuyo beneficio inicial más que duplicaron en el corto plazo»; n. 138, Mendiburu, 1871, «a 33 y los vendieron a 108»).
- **El balance.** Q, p. 132 (oficiales recompensados); p. 140, n. 30 (Kinder: litigar «debe reputarse como un mal mayor»); p. 153 (el «vicepresidente La Fuente», obligado a dejar el cargo en abril de 1831, «acusándolo de conspiración y peculado»; la sociedad con Gamarra «fue reestablecida»); p. 158 (La Fuente, ministro de Hacienda en 1843, en el gobierno de Vidal; «se sospechaba» que «había huido con 23.000 dólares»); *peculado* se define con palabras nuestras, sin comillas (definición de diccionario, de memoria: por confirmar en el DLE); p. 144 (la pena de muerte, «rara vez»); p. 179 (Osma, Barreda y Rivero); p. 146, n. 48 (La Mar, recompensado «por sus servicios militares prestados» con Ocucaje, «pronto la devolvió a su legítimo propietario, una acción correcta ignorada por otros líderes republicanos»).
- **La cuenta.** Q, p. 122 y cuadro 1.2 (el método, Ep. 1); pp. 547–550 (el cuadro A.4 compara el costo con el gasto por década, y el A.7 sale de esos mismos cálculos por década, p. 550); cuadro A.7, p. 551 (colonia tardía, 1810–1820: 41 % del gasto; independencia temprana, 1821–1829: 139 %); cuadro A.3, p. 546 (27, 22 y 25 millones de pesos por década); pp. 545–546 (el contrabando y la inversión perdida, costos indirectos). [INF] Que la cifra pase del 100 % por los costos indirectos sale del cuadro A.3 de los años veinte: sin la inversión perdida, el costo sería de un 85 % del gasto (expediente, §5.7).
- **El puente.** Q, p. 169 (la deuda por expropiaciones y préstamos forzosos, «en general, no había sido reconocida, o había sido garantizada con billetes gubernamentales extremadamente depreciados»; la consolidación se pagó con «los recursos públicos del guano»).

---

## Las cinco preguntas, respondidas

- **¿Desde cuándo?** Desde la colonia (el crédito público de 1777 y los más de 14 millones heredados) y desde la guerra (1821–1825). El guano entra en 1840.
- **¿Quiénes?** San Martín y Monteagudo; Bolívar y Sucre; los enviados García del Río y Paroissien; Riva-Agüero; Kinder y Robertson; La Fuente y Castilla; el socio de Kinder en el guano; Gibbs; los comisionados Osma y Barreda, con Rivero.
- **¿Cómo robaron?** Expropiación y reparto, préstamos forzosos sin pago, contratos de préstamo con negocios propios, contrabando protegido, un monopolio vendido barato con sobornos atestiguados, adelantos caros y comisiones en bonos.
- **¿Cuánto?** Por cada diez pesos que gastaba el Estado en la independencia temprana, el equivalente a casi catorce, con el contrabando y la inversión perdida dentro de la cuenta.
- **¿Salieron impunes?** Sí, salvo La Fuente, a quien sacaron del cargo y después volvió. La única acción correcta registrada es la de La Mar.

---

## Qué cambió del v2 al v3

El detalle, con el antes y el después de cada cambio y la sección de cada skill, está en `revision_manuscrito_v3.md`. En corto:
- **Auditoría de YouTube aplicada:** C1 (sale «La libra esterlina era la moneda británica»), C2 (los reclamos de la ESC 1 sin inventario), C3 (la mitad de la ESC 5 como eco del gancho), **C4** (la pregunta de la segunda mitad al cierre de la ESC 5), C5 (el dólar pasa a la pizarra), C6 (el nitrógeno en una frase), C7 (una sola fracción en la voz de la ESC 8), C8 («adelanto» solo en la ESC 8) y C9 (*peculado* con su definición).
- **Términos:** «adelantaban» → «se entregaban»; «por adelantado» → «de entrada»; «negociadores» → «comisionados» en toda la ESC 9; *realistas*, *plata sin quintar* y *peculado* se explican antes de usarse; Castilla se dice «ya presidente» en 1849.
- **Duración:** 1999 → 1861 palabras. Pasaron a pantalla: los espías de Monteagudo, los adjetivos de Tudor, los fusiles de Bolívar, la ley de la pena de muerte y la acusación de Castilla en Tarapacá.
- **Nada nuevo sin fuente:** los únicos datos que no estaban en el v2 son de Quiroz, con página: Castilla presidente y los comisionados nombrados en diciembre de 1848 (p. 178), La Fuente vicepresidente (p. 153) y la sospecha de 1843 (p. 158, solo en pantalla), y la tasa del 20 % que perduró en la república (p. 545).

---

## Pendientes `[VERIFICAR]`

Quedan abiertos (ninguno bloquea la voz: los que tocan la voz están dichos sin la cifra dudosa):
- **El precio de Pickett** («diez dólares la tonelada», p. 165) contra las 9 libras por tonelada que da V para 1850–1851 (n. 33). La voz dice solo la ganancia; el precio no sale en pantalla. V no está en el repositorio: se coteja con el PDF de la revista.
- **Las conversiones a soles que faltan en `fuentes.md`:** las 3 613 800 libras de 1849 (índice del Reino Unido de 1849), los 5,5 millones de pesos de los años cuarenta (índice de EE. UU. de esa década) y las 30 libras de 1826 del storyboard (plano 5.8). Bloquean pantalla, no voz.
- **La deuda reconocida en 1849.** V da los intereses perdonados en un 25 %; Q, p. 179 (releída el 1 de diciembre de 2026), los da «recalculados a 65 por ciento de su valor». La voz no da porcentaje, pero «casi el doble» sale del total de V (3 613 800 / 1 816 000 = 1,99). Se coteja con Mathew 1970, que no está en el repositorio.
- **Witt:** si los 60 000 dólares del «Mersey» son la misma plata piña que el piloto subió de contrabando (n. 33). La voz cuenta los hechos uno por uno y no los da por la misma. Se confirma en Witt, *Diario*, vol. 1, pp. 82–83, que no está en el repositorio.
- **Las licencias de los retratos** de San Martín, Monteagudo, Bolívar, Sucre, García del Río, Paroissien, Riva-Agüero, La Fuente, Gamarra y La Mar. Castilla y Echenique ya están resueltos en `../003-la-deuda-defraudada/fuentes.md` (Commons, dominio público) y sus archivos están en disco.
- **La guerra con Bolivia, 1841** (rótulo del storyboard, plano 7.8): la p. 165 dice «la proximidad de una guerra con Bolivia» sin año. El guion v3 no da el año; el storyboard tiene que quitarlo o confirmarlo.
- **«Peculado»** se define con palabras nuestras («robar los fondos públicos que uno tiene a su cargo»), de memoria. Se confirma en el DLE antes de publicar (menor).

Resueltos el 1 de diciembre de 2026, con la bibliografía del repositorio (`bibliografia/quiroz-2013-texto/`):
- **1 peso = 1 dólar en la década de 1820.** El cuadro A.3 de Quiroz va «en millones de pesos y soles» desde la fila 1820–1829 y su nota dice «1 peso = 8 reales = 1 dólar americano» (p. 546). La equivalencia es de Quiroz y la usa desde 1820; en pantalla va atribuida («QUIROZ, CUADRO A.3, P. 546»). Si es exacta para la historia monetaria de 1825 es otra pregunta, que el episodio no hace.
- **Que el 139 % del cuadro A.7 use las mismas categorías que el A.3.** El A.7 se calcula «luego de calcular los costos de la corrupción en las décadas» (p. 550). El A.4 compara esos costos del A.3 con el gasto: para 1820–1829 da 135 % del gasto y 6,1 % del PBI (p. 548), y el A.7 da para la independencia temprana 139 % y el mismo 6,1 % del PBI (p. 551). Los costos indirectos (contrabando e inversión perdida) están dentro (p. 545).
- **Quién cobraba el 2 %.** La p. 139 dice «el comerciante John Parish Robertson, quien cobraba la considerable comisión del 2 por ciento»: el relativo va con Robertson.
- **Los 60 000 dólares de Witt en soles.** Con la tasa de 1825 que ya está en `fuentes.md` (1 dólar de 1825 ≈ 115 soles de hoy) dan unos 6,9 millones; quedó anotado allí.
- **Castilla presidente en 1849.** La p. 178 lo llama «el presidente Castilla» al nombrar a los comisionados en diciembre de 1848.
- **La libra y el peso en soles** (decisión de Gerson del 1 de diciembre de 2026): una sola vía para todo el episodio, la del peso. La libra pasa a pesos con la tasa de Quiroz (5 pesos por libra, p. 165) y el peso, a soles por el dólar (1 peso = 1 dólar, p. 546; ≈ 115 soles de hoy). Da £1 ≈ 575 soles, igual que la balanza de la ESC 0. Detalle en `fuentes.md`.
- Del acta del v2, que ya los daba por resueltos y seguían en esta lista: el millón de Bolívar (p. 176), «el último bastión realista» (p. 133) y las memorias de Vidal (n. 6 y n. 102).

---

## Decisiones de Gerson (2026-12-01)

Gerson aceptó las seis propuestas el 1 de diciembre de 2026. Quedan aplicadas en este guion, en la voz y en el animatic A1.

1. **La pregunta de la segunda mitad va dicha**, como está, al cierre de la ESC 5.
2. **La cuenta va antes del balance** en la ESC 9: «Falta la cuenta…» suena antes de «Queda la última pregunta…», y La Mar queda como el último detalle antes de la pila de adentro.
3. **El segundo «premio»** de Murrieta queda en la voz (es la palabra de la p. 179).
4. **La libra y el peso en soles:** `revision_manuscrito_v3.md` no propone una sola vía («es más decisión que verificación»), así que se usa una sola para todo el episodio, la del peso: la libra pasa a pesos con la tasa de Quiroz (5 pesos por libra, p. 165) y el peso, a soles por el dólar (Q, p. 546; ≈ 115 soles de hoy por peso). Resulta £1 ≈ 575 soles, coherente con la balanza `£1 ≈ 5 PESOS` de la ESC 0. Las cifras en libras de este guion se rehicieron con esa vía; el detalle está en `fuentes.md`.
5. **La ESC 4 sigue sin «entonces»**: cierra con La Fuente y la ESC 5 cierra por las dos.
6. **Lo que salió de la voz queda en pantalla** (los espías, los adjetivos de Tudor, los fusiles, la ley de la pena de muerte, Castilla en Tarapacá), con respiros de montaje.
