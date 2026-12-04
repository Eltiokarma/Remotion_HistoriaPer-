# Ep. 3 · Recursos v5 (4 de diciembre de 2026)

Este documento rehace lo que la auditoría `auditoria_chatgpt_2026-12-04.md` marcó para rehacer y suma más cuadros por personaje,
en el estilo del Ep. 1: grabado coloreado a mano, trama visible, sombras tabaco y borde blanco en los recortes.

Gerson pidió revisar todo lo que ya había antes de generar, así que primero va el inventario (§1). Solo se generó lo que
el inventario marca como **rehacer** o **falta**.

Todas las imágenes salieron de Higgsfield `gpt_image_2_6`, en calidad `high`. Las licencias de Higgsfield siguen
[VERIFICAR] (ver `fuentes.md`).

En `prompts_v5.json` está el pedido completo de cada job: prompt, referencias y parámetros. El corte lo hace
`recortar_v5.py` y las medidas quedan en `medidas_v5.json`. Todo lo que está en `public/` se guarda en R2, no en git;
la subida (`npm run recursos:subir`) la hace Gerson.

## 1. Inventario de lo existente (368 piezas en R2, más lo compartido)

Los veredictos se marcan así:

- **usar**: sirve como está.
- **retocar**: sirve con un ajuste por programa.
- **rehacer**: no es el estilo o tiene un error.
- **falta**: el guion lo pide y no existía.
- **superado**: lo reemplaza una pieza v5.

Un veredicto con «(A)» viene de la auditoría; uno con «(R)» es de esta revisión.

### 1.1 `imagenes/chatgpt-v4/` (187 piezas, hechas con ChatGPT)

| Pieza | Origen | Veredicto | Qué se hizo |
|---|---|---|---|
| `retratos/` de Torrico, Elías, Mendiburu, Tristán, Quiroz y La Fuente (4 cada uno) | ChatGPT v4 | **rehacer** (A: detalle 248–336, b* 0,6–1,6) | Nuevas hojas v7 de 8 gestos cada una (§3) |
| `retratos/` de Echenique, Castilla y Clay (4 cada uno) | ChatGPT v4 | **superado** (R): ya había 4 v7 de cada uno del Ep. 2 | Se usan los del Ep. 2 y se suman las hojas nuevas (Echenique 8, Castilla 4, Clay 4) |
| `siluetas/` de Novoa, Carrión, Albertini, Rivas, Saco y Coz (4 cada uno, sin disco) | ChatGPT v4 | **rehacer** (A: fuera del disco; Rivas y Coz no se distinguen) | `sil-novoa` y `sil-coroneles`: 16 medallones en disco (§3) |
| `ciclos/tenedores-vales` | ChatGPT v4 | **rehacer** (A: 1−IoU 0,029) | `figuras/v7/tenedor-vales` |
| `ciclos/reclamantes-espera` | ChatGPT v4 | **rehacer** (A) | `reclamante-anciano-espera` y `reclamante-mujer-espera` |
| `ciclos/reclamante` | ChatGPT v4 | **rehacer** (A: estilo) | `vende-reclamo` |
| `ciclos/comprador` | ChatGPT v4 | **rehacer** (A) | `compra-reclamo` |
| `ciclos/intermediario` | ChatGPT v4 | **rehacer** (A) | `intermediario-tramite` |
| `ciclos/funcionario` | ChatGPT v4 | **rehacer** (A: 1−IoU 0,092) | `funcionario-aprueba` |
| `ciclos/chincha-pala`, `chincha-carga`, `chincha-embarque` | ChatGPT v4 | **retocar** (A: el movimiento sirve, 0,315) | No se regeneran: se usan reescalados. Faltaban el culí, el esclavizado y el preso: se hicieron `chino-carga`, `esclavizado-barreta` y `preso-carretilla` |
| `ciclos/ganado` | ChatGPT v4 | **rehacer** (A: vaca lechera, detalle 69) | `ganado-camina`: buey criollo, sin ubre |
| `ciclos/aves-chincha` | ChatGPT v4 | **rehacer** (A: especie dudosa) | `guanay`: anillo ocular rojo, pecho blanco |
| `ciclos/cuervo-lapiz`, `cuervo-migaja` | ChatGPT v4 | **usar** (R) con reescala | — |
| `ciclos/cuervo-salida`, `gato-salida` | ChatGPT v4 | **superado** (R) | Ya existen en `compartido/…/mascotas` |
| `ciclos/gato-asombro` | ChatGPT v4 | **rehacer** (A) | Se reusa `compartido/imagenes/expediente/mascotas/gato-sorpresa-ocre.png` (no se generó nada) |
| `hojas/` (31 hojas originales) | ChatGPT v4 | Registro | — |

### 1.2 `imagenes/chatgpt/`: lote de noviembre (68 piezas)

| Pieza | Veredicto | Qué se hizo o qué se usa |
|---|---|---|
| `fondo-archivo`, `fondo-mesa-expediente`, `fondo-mesa-historiador` (con lámpara moderna), `fondo-limpio-chincha`, `plano-completo-chincha`, `fondo-callao-noche`, `fondo-mapa-ruta-1825`, `obj01-06-mar` | **rehacer** (A: pintura lisa, «filtro sepia») | Ocho fondos v5 en `v5/fondos/` (§5) |
| `obj01-06-islas` | **rehacer** (A) | Sticker `v5/utileria/isla-guano.png` |
| `obj01-08-estado` | **rehacer** (A) | Sticker `v5/utileria/estado-edificio.png` |
| `obj-01` saco abierto, `obj-03` folio de reclamo, `obj-04` vale, `obj-21` vale (reverso), `obj-05` pila de vales, `obj-06` sobre de pago, `obj-07` carpeta abierta y cerrada, `obj-09` folio, `obj-11` periódico, `obj-13` carta de Elías, `obj-14` oficio de Echenique, `obj-15` recibo de Novoa, `obj-16` papel sellado, `obj-18` hoja de la ley, `obj-22` contrato de empréstito, `obj-50` cofre de caudales | **rehacer** (A) | 18 stickers v5 en `v5/utileria/` (§5). El folio sencillo (`obj-09`) lo cubre `folio-reclamo` |
| `obj-12` monedas, `obj-27` moneda de plata, `obj-29` barra, `obj-30` piña, `obj-43` moneda de oro, `obj-51` fajo de billetes, `obj-52` fragata, `obj-53` bote, `obj01-07` barco, `obj-02` saco cerrado, `obj-10` bono, `obj-26` legajo, `obj-25` y `obj-08` cuadernos | **superado** (R) | Se usa el equivalente de `compartido/`: `monedas-plata-monton`, `moneda-plata`, `barra-plata`, `plata-pina-cono`, `moneda-oro-*`, `utileria/fajo-billetes`, barcos, `lancha-fardos`, `buque-britanico-1825`, `saco-guano`, `bono-londres`, `legajo-secuestro`, `libro-abierto` |
| `obj-17` informe de la junta, `obj-19` carta a Murrieta, `obj-23` folleto | **superado** (R) | Ya existen en `imagenes/higgsfield/`: `obj-17-reclamos-viejos`, `obj-19-carta-1852` y `obj-18-libro-1855` |
| `obj-31` balanza, `obj-49` cáliz, `obj-54` frasco, `obj-59` farol, `obj-60` hueso, `obj-61` letrero, `obj-65` cajón | **no se usan** (R): no aparecen en el guion v4 | No se rehacen |
| `reclamante-a/b`, `comprador-a/b`, `intermediario`, `funcionario`, `reclamante-recibe-vale` | **superado** (R) | Figuras v7 (§4) |
| `trabajador-*`, `trabajadores-grupo-*` | **superado** (R) | Figuras v7 de Chincha (§4) y `chincha-*` v4 |
| `textura-papel-grabado` | **usar** (R) | — |

### 1.3 Otras piezas

| Pieza | Origen | Veredicto |
|---|---|---|
| `imagenes/retratos/` (104): retratos de Commons, medallones y siluetas genéricas de Higgsfield | Commons (dominio público) e Higgsfield | **usar** (A) |
| `imagenes/higgsfield/` (7): `hacendado-reclama`, siluetas de anciano, coronel y mariscal, `obj-17`, `obj-18`, `obj-19` | Higgsfield | **usar** |
| `grabado-1855-gratitud-de-los-gallinazos`, `grabado-1859-zamacueca-politica-44` | Grabados de época | **usar** |
| `diseno/recursos-escena01..03` (SVG de VectorCraft) | Vectorial propio | Solo como referencia de composición: no es grabado |
| Expresiones v7 del Ep. 2: Echenique, Castilla, Clay y La Fuente joven (4 cada uno) | Higgsfield | **usar**. La Fuente del Ep. 2 es más joven; para 1852 se hizo `la-fuente-1852` |

## 2. Método

Cada generación produce una hoja: una cuadrícula de 4 × 2 o 6 × 2 sobre fondo transparente. La hoja se pide con dos
referencias:

- la del **Ep. 1**, para el estilo. Para los bustos, `ulloa-firme` (`ec95f7e1…`) y `castelldosrius` (`ce29cef2…`, que
  sirve de modelo de hoja); para las figuras, `criollo-papel` (`0333ca8c…`), `mula` (`bf32056c…`), `mitayo-carga`
  (`0e9cfcaa…`) y `mitayo-barreta` (`67529861…`); para los fondos, `pueblo-puna` (`264c6724…`);
- la del **propio personaje**, para la identidad: el retrato que se subió como media.

Los prompts piden expresiones de caricatura de prensa de mediados del siglo XIX, manos que actúan, grabado con trama,
sombras tabaco («never grey, never blue») y ningún texto. `recortar_v5.py` importa sin tocarlo el corte del Ep. 1
(`recortar_v7.py` y `recortar_ciclos_v6.py`).

Las medidas, en la escala propia de `recortar_v5.py`, son estas:

- **Detalle:** varianza del laplaciano en lo opaco, con la caja visible normalizada a 1000 px de alto.
- **b\*:** CIELAB del 35 % más oscuro de la figura.
- **Cambio de cabeza:** diferencia media en el 45 % superior entre gestos.
- **1−IoU:** se mide entre cuadros vecinos.

> **Nota de escala.** Las unidades de detalle y de cambio de cabeza **no son las de la auditoría**: esta mide de otra
> forma. Por eso cada número se compara con el Ep. 1 medido con **este mismo script**.
>
> | Ep. 1 | Detalle | b\* | Cambio de cabeza | 1−IoU |
> |---|---|---|---|---|
> | `amat-venganza` | 955 | 16,1 | 28,8 | — |
> | `ulloa-firme` | 2384 | 14,5 | 38,5 | — |
> | `castelldosrius` | 1081 | 11,6 | 27,7 | — |
> | `criollo-papel` | 3403 | 10,1 | — | 0,139 |
> | `mula` | 517 | 14,6 | — | 0,197 |
>
> Con el mismo script, ChatGPT v4 da: Echenique 248 / 1,6 / 18,2; Torrico 336 / 0,6 / 18,9; tenedores 108 / 6,2 / 0,029;
> funcionario 113 / 3,5 / 0,092; ganado 69 / 25,1.
>
> Umbrales que se fijaron con eso:
> - detalle ≥ 900 en bustos y ≥ 500 en figuras;
> - b\* ≥ 8;
> - cambio de cabeza ≥ 28;
> - 1−IoU ≥ 0,15 en los ciclos que hacen bucle;
> - busto ≥ 900 px de alto.

## 3. Expresiones (bustos) y siluetas

Los bustos van en `public/compartido/imagenes/expediente/expresiones/v7/<personaje>/<pref>-NN-<gesto>.png`, todos los de
una hoja en un lienzo común registrado al corte del busto. Las hojas originales están en
`public/compartido/imagenes/expediente/hojas/v7/ep3-<clave>-hoja.png`.

| Hoja | Personaje | Cuadros (gestos) | Job | Lienzo | Detalle | b\* | Cabeza | Alto (px) |
|---|---|---|---|---|---|---|---|---|
| `torrico` | Torrico | 8: neutral, confidencia, insiste, yo-intervengo, dinero, aferra-vales, satisfecho, desden | `ecec50b9-8b7e-4cb1-8d0a-432f99c3fa32` | 940 × 994 | 1197 | 10,8 | 58,8 | 932–970 |
| `elias` | Elías | 8: atento, pide, calcula, sorpresa, indignado, escribe, denuncia, senala | `a8e68fbd-1180-4a18-9e4d-595708548234` | 979 × 1017 | 1387 | 10,9 | 37,6 | 978–993 |
| `mendiburu` | Mendiburu | 8: neutral, lee-carta, duda, firma, favor, recibe-encargo, decidido, parte | `a1ec4895-2011-4958-b4f1-0c26aa2183c6` | 930 × 1034 | 1915 | 16,1 | 35,1 | 1003–1010 |
| `tristan` | Pío Tristán | 8: neutral, escucha, recibe, cuenta, satisfecho, complice, guarda, serio | `923e88ec-1a4d-4672-ba83-01a88ee96e32` | 948 × 1013 | 1404 | 10,7 | 35,2 | 968–989 |
| `quiroz` | Quiroz (historiador) | 8: neutral, lee, anota, hallazgo, cuenta, lupa, grave, explica | `6cf43f8b-0d4f-4f82-a942-0ef6511bc5f9` | 965 × 1030 | 2686 | 15,3 | 34,7 | 995–1006 |
| `la-fuente-1852` | La Fuente, ya mayor | 8: neutral, escribe, pide-favor, ofendido, reclama, mio, astuto, satisfecho | `df2df5d6-6270-40ff-a9ce-dad4d48b4892` | 943 × 1018 | 1610 | 11,6 | 56,5 | 965–994 |
| `echenique-defensa` | Echenique | 8: plazo-vencido, firma, incomodo, defiende, jamas, indignado, escribe-carta, envia | `08ce7d03-1cdf-4fe0-9846-cae2c7325b3c` | 954 × 1009 | 2807 | 12,5 | 49,9 | 972–985 |
| `castilla-ley` | Castilla | 4: anuncia, lee-ley, ordena, satisfecho (hoja 2k) | `719ee80e-f7e3-460d-be9d-cf65152a294f` | 967 × 984 | 2500 | 13,4 | 55,9 | 954–960 |
| `clay-carta` | Clay | 4: observa, sospecha, confia, sella (hoja 2k) | `0785d057-a3d2-4d41-99ad-a21165a825c5` | 944 × 943 | 1598 | 13,6 | 59,5 | 897–919 |

Todos los bustos pasan los umbrales. La única excepción es Clay, que mide **897–919 px** de alto, un poco por debajo de los 900
porque su hoja es de 2k. Revisados a ojo: las manos tienen cinco dedos y actúan, la identidad se mantiene en los ocho
gestos y no hay anacronismos.

Las **siluetas** van en `public/videos/003-la-deuda-defraudada/imagenes/v5/siluetas/medallon-silueta-<quien>-<gesto>.png`.
Cada una queda en un lienzo cuadrado y dentro del disco crema con doble anillo, como las del Ep. 1.

| Hoja | Medallones | Job | Detalle | b\* | Nota |
|---|---|---|---|---|---|
| `sil-novoa` | Novoa: presenta, espera, recibe-poco, mira-papel. Carrión: firma, entrega. Albertini: recibe, guarda | `e3e80b64-b1e1-45d8-818f-b4f6c365f87a` | 562 | 13,7 | Carrión lleva chistera y Albertini barba y lentes, así que los tres se distinguen. |
| `sil-coroneles` | Rivas: erguido, recibe-vales, saluda. Coz: erguido, abraza-vales, satisfecho. Saco: escribe, entrega | `181b4797-2b29-4438-a18b-84f813010123` | 591 | 16,2 | Rivas lleva chacó con pompón, Saco bicornio y Coz va sin sombrero y corpulento. **Coz retocado** (ver abajo). |

El detalle bajo de las siluetas se espera, porque son manchas planas a propósito; no se compara con los bustos.

**Coz.** En la hoja, la patilla crema en medio de la cabeza lo hacía leerse «de espaldas». Se regeneró una hoja propia
(`sil-coz`, job `dfcd574b-47d6-4390-b10e-6dd167b0c49d`) y salió casi igual, así que **se descartó**: queda como
`hojas/v7/ep3-sil-coz-descartada-1.png`. Lo que se hizo fue un retoque por programa, `rellena_cabeza()` en
`recortar_v5.py`: se rellenan de sepia los huecos claros encerrados en la cabeza. Con eso queda el perfil (frente, nariz,
bigote y mentón) mirando a la derecha. Conviene que Gerson lo mire a ojo; si todavía no se lee de perfil, la salida es
otra silueta con sombrero.

## 4. Figuras colectivas (ciclos)

Van en `public/compartido/imagenes/expediente/figuras/v7/<accion>/<accion>-NN.png`, en un lienzo común registrado a los pies
o a la masa. El espejo se hace por programa. El GIF de prueba y la cebolla de cada ciclo están en `out/cuadros/ep3-v5-ciclos/`.

| Acción | Quién | Cuadros | Bucle | Job | Lienzo | Detalle | b\* | 1−IoU (mediana) | Alto (px) |
|---|---|---|---|---|---|---|---|---|---|
| `tenedor-vales` | Tenedor de vales (consolidado menor) | 8 | sí | `a13da700-f1f7-42d8-ae78-e28b717f63c3` | 740 × 1043 | 3911 | 11,6 | 0,234 | 951–1019 |
| `reclamante-anciano-espera` | Reclamante anciano en la fila | 8 | sí | `cc5454f0-ae5d-47ca-a7dd-66b1a8e09d36` | 860 × 1025 | 2213 | 16,2 | 0,331 | 964–1001 |
| `reclamante-mujer-espera` | Viuda reclamante en la fila | 8 | sí | `306db7d8-17fe-4d16-bfcf-21e261a63bcf` | 845 × 1011 | 3297 | 9,8 | 0,228 | 963–987 |
| `vende-reclamo` | Dueña original que vende su reclamo | 8 | no (acción) | `1262fb27-308f-40c0-bf11-35e0c1f48a68` | 734 × 1046 | 4469 | **6,9** | **0,132** | 1010–1022 |
| `compra-reclamo` | Comprador de reclamos | 8 | no | `8d276360-ae56-424a-9ee8-8294a085da6e` | 1095 × 1057 | 4269 | 10,9 | 0,323 | 1014–1033 |
| `intermediario-tramite` | Intermediario | 8 | no | `464a7e2f-7266-4dcf-9a78-8ffd16d07a54` | 843 × 1055 | 5937 | 10,6 | 0,257 | 973–1031 |
| `funcionario-aprueba` | Funcionario de Hacienda | 8 | no | `9510fdfb-b94a-4d86-8289-170276e6e841` | 852 × 1054 | 3582 | 9,8 | 0,267 | 979–1030 |
| `consolidado-cuenta` | Consolidado rico con sus vales | 8 | no | `2f149eb6-1c9a-494d-9384-f8c24c98532b` | 842 × 1044 | 3794 | 9,4 | **0,106** | 980–1020 |
| `escribano-copia` | Escribano | 8 | sí | `8db48dcd-4652-4b42-9dc8-b2aa92fc296e` | 845 × 1061 | 3261 | 8,2 | 0,201 | 925–1037 |
| `chino-carga` | Culí chino con carga (Chincha) | 12 | sí | `46c7bba9-0ea1-4ccf-8866-4d464152ffe5` | 658 × 1038 | 3480 | 15,9 | 0,195 | 868–1014 |
| `esclavizado-barreta` | Esclavizado afroperuano con barreta (Chincha) | 8 | sí | `5ed1003b-a447-4ade-9dfb-2b36ccdeebb4` | 999 × 1059 | 5425 | 19,5 | 0,423 | 819–1035 |
| `trabajador-barreta` | Jornalero con barreta (Chincha) | 8 | sí | `7aaa8db1-0752-4cce-8cf7-1a88e3d7c55d` | 994 × 1032 | 3534 | 19,1 | 0,373 | 768–1008 |
| `preso-carretilla` | Presidiario con carretilla y grillete (Chincha) | 8 | sí | `3af95d10-6b7d-4092-bf4f-f0ad26e3fe51` | 926 × 786 | 1168 | 15,6 | 0,290 | 673–762 |
| `ganado-camina` | Buey criollo (de época, sin ubre) | 12 | sí | `902ed256-0841-4a46-876c-2d4d6b6cd44c` | 629 × 507 | **307** | 18,9 | 0,197 | 451–483 |
| `guanay` | Pareja de guanayes en su roca | 8 | sí | `5b2132cb-35d8-4efe-93ab-6e94418b2ddf` | 850 × 900 | 2658 | 9,2 | 0,214 | 727–876 |

Lo que no pasa un umbral, y por qué se deja:

- **`vende-reclamo`: b\* 6,9 y 1−IoU 0,132.** No es un bucle sino una secuencia de gestos, y el gris de la falda baja el
  b\*. Se queda como **usar**, con la nota de calentar las sombras en el montaje si se ve fría junto a las demás.
- **`consolidado-cuenta`: 1−IoU 0,106.** La mesa es fija y ocupa mucho de la máscara, así que lo que cambia (los brazos y
  la cabeza) pesa poco en el IoU. A ojo, el gesto cambia mucho entre cuadros. Se queda.
- **`ganado-camina`: detalle 307, por debajo de 500.** El pelaje del buey es liso y la figura es chica en una hoja de
  6 × 2. El ciclo de paso funciona bien. Si se usa en primer plano, conviene una hoja de 4 × 2 más grande.
- **Alto bajo de las figuras horizontales** (buey, carretilla, guanay, el jornalero agachado): en ellas manda el ancho; no
  es un problema.

Revisión a ojo, con los arreglos que hubo:

- **Consolidado y escribano.** La primera versión de los dos (jobs `6cfbc518-a302-4eb3-8873-291efbc79cee` y
  `7e79aed3-7acc-48ed-849c-1be4cfac2752`) salió con calzón corto, medias, chorrera de encaje y peluca, ropa del siglo
  XVIII. **Se descartó** y quedó como `hojas/v7/ep3-*-descartada-1.png`. Se regeneró con ropa de los años 1850:
  pantalón largo, corbatín y sin encaje.
- **Esclavizado.** El primer pedido (job `7aaa8db1…`) dibujó a un jornalero mestizo. Se conserva como `trabajador-barreta`,
  porque sirve como jornalero, y se regeneró el esclavizado afroperuano, con dignidad y sin caricatura (job `5ed1003b…`).
- **`funcionario-aprueba`.** En los cuadros 01, 06 y 07 entra una mano suelta desde la derecha: es quien entrega o recibe
  fuera de cuadro, y queda pegada a la figura. El cuadro 08 trae una notita musical junto a la boca (está silbando).
  **Retocar** si estorba: borrar ese componente.
- **`compra-reclamo`.** En el cuadro 04 la bolsa vuela suelta y va pegada a su celda.
- **Anacronismos.** No hay ningún vapor, ni lámpara moderna, ni ganado lechero.

## 5. Utilería (stickers) y fondos

Los stickers van en `public/videos/003-la-deuda-defraudada/imagenes/v5/utileria/<nombre>.png`. Las referencias de estilo
fueron los recortes compartidos `billete-gobierno`, `pliego-lacrado` y `bolsa-monedas`. Todos tienen borde blanco y trama,
y no llevan texto legible: solo garabatos.

| Hoja | Piezas | Job | Detalle | b\* |
|---|---|---|---|---|
| `util-vales` | `folio-reclamo`, `vale`, `vale-reverso`, `pila-vales`, `sobre-pago`, `recibo-novoa` | `ab0f05a6-50e8-4810-aec3-f633a62e8fa0` | 2219 | 30,5 |
| `util-carpetas` | `carpeta-abierta`, `carpeta-cerrada`, `papel-sellado`, `periodico`, `carta-elias`, `oficio-echenique` | `dec1442c-4fc3-4e07-bcd3-532620c6319c` | 3163 | 27,5 |
| `util-estado` | `hoja-ley`, `contrato-emprestito`, `cofre-caudales`, `saco-guano-abierto`, `estado-edificio`, `isla-guano` | `8e5e0640-264a-4bf5-b4d6-af430d6f359d` | 4166 | 25,0 |

El vale y la hoja de la ley llevan el escudo del Perú de 1825, que es correcto para 1852. Si el guion pide texto en el
vale (`OBLIGACIÓN DEL ESTADO`, con el rótulo `RECREACIÓN`), se pone en Remotion encima del sticker.

Los fondos son opacos y de 3840 × 2160. El original está en `hojas/v7/ep3-<fondo>.png` y el JPG (calidad 90) en
`public/videos/003-la-deuda-defraudada/imagenes/v5/fondos/<fondo>.jpg`.

| Fondo | Job | Detalle | b\* | Nota |
|---|---|---|---|---|
| `fondo-archivo` | `d7c0a21b-d107-45f5-a755-c560daf5e3c9` | 4144 | 18,9 | Estantes de legajos, ventana con reja y escalera; piso libre para las figuras |
| `fondo-mesa-expediente` | `64e89eb8-d05a-4041-be43-8c3f9547deaa` | 919 | 28,7 | Paño verde oliva visto desde arriba, con el centro vacío |
| `fondo-mesa-historiador` | `4ca621bf-f6e1-489f-bc17-2cb69668fc63` | 1827 | 24,4 | Escritorio con vade de cuero; **sin lámpara** ni nada moderno |
| `fondo-chincha-limpio` | `86669e47-b438-4a05-ba4c-f912b02f17cf` | 2342 | 26,0 | Meseta de guano con suelo libre; islas y un velero al fondo |
| `fondo-chincha-plano` | `2d0e6f01-733c-4508-a63c-2a757366b54c` | 3128 | 18,4 | Isla Norte con mangueras, galpones y decenas de veleros |
| `fondo-callao-noche` | `303b45f5-4b5a-4a30-b02c-47b99007e7ff` | 1747 | 14,4 | Real Felipe, muelle y faroles de aceite. Le puso cordillera nevada al fondo, licencia menor (de noche no se ve desde el Callao): retocar si molesta |
| `fondo-mapa-ruta-1825` | `41ebf92c-2cca-4553-aa80-372774353382` | 4110 | 34,9 | Ruta punteada de Londres al Callao por el cabo de Hornos; cartela vacía y sin nombres |
| `fondo-mar` | `55ead472-82f2-4c08-90bf-476f4ea259df` | 2460 | 24,7 | Mar abierto con garúa, sin barcos |

## 6. Hojas de contacto

En cada hoja de contacto, la primera fila es la referencia del Ep. 1 o de los stickers compartidos, medida y mostrada con
el mismo script.

- En la carpeta del episodio, de menos de 1 MB: `contactos_v5_expresiones.jpg`, `contactos_v5_ciclos.jpg`,
  `contactos_v5_utileria.jpg` y `contactos_v5_fondos.jpg`.
- En tamaño grande: `out/cuadros/ep3-v5-{expresiones,ciclos,utileria,fondos}.jpg`, más GIF y cebolla por ciclo en
  `out/cuadros/ep3-v5-ciclos/`.

## 7. Inventario por personaje (lo nuevo de v5 y lo que ya había en v7)

| Personaje | Nuevo en v5 | Total v7 utilizable |
|---|---|---|
| Torrico | 8 | 8 |
| Elías | 8 | 8 |
| Mendiburu | 8 | 8 |
| Pío Tristán | 8 | 8 |
| Quiroz | 8 | 8 |
| La Fuente (1852) | 8 | 8 (más 4 del Ep. 2, de joven) |
| Echenique | 8 | 12 (4 del Ep. 2) |
| Castilla | 4 | 8 (4 del Ep. 2) |
| Clay | 4 | 8 (4 del Ep. 2) |
| Novoa | 4 siluetas | 4 |
| Carrión, Albertini | 2 siluetas cada uno | 2 y 2 |
| Rivas, Coz | 3 siluetas cada uno | 3 y 3 |
| Saco | 2 siluetas | 2 |
| Figuras colectivas | 15 ciclos: 128 cuadros | — |
| Utilería | 18 stickers | — |
| Fondos | 8 | — |

En total hay **64 bustos nuevos**, **16 medallones**, **128 cuadros de figura**, **18 stickers** y **8 fondos**.

## 8. Créditos y tiempo

Los créditos salen de las líneas «GPT Image 2.6» de `transactions` de Higgsfield con hora de estos envíos:

| Envío | Hora (UTC) | Jobs | Créditos |
|---|---|---|---|
| Prueba | 07:34:54 | 1 hoja 4k | 3,25 |
| Lote 1 | 07:39:37–39 | 10 hojas 4k y 2 de 2k | 36,50 |
| Lote 2 | 07:42:49–53 | 12 hojas 4k | 39,00 |
| Lote 3 | 07:59:36–54 | 15 hojas 4k | 48,75 |

El total es de **127,50 créditos** en 40 jobs. Tres de esos jobs se descartaron (9,75 cr): `sil-coz`, el primer
consolidado y el primer escribano. El saldo de la cuenta bajó más que eso en el mismo rato (de 2629,92 a 1882,31), pero el
resto son otros modelos (Kling, Seedance, sonido, voz) de otras sesiones, no de esta tarea.

Tiempos: el de agente, el humano y el de render **no se midieron** (`null`).

## Revisión del orquestador (4 de diciembre)

Revisé a ojo `contactos_v5_expresiones.jpg`, `contactos_v5_ciclos.jpg` y la hoja de los gallinazos. El estilo es el del Ep. 1
(grabado con trama, sombras tabaco, gestos marcados, identidad estable). Retoques pendientes:
- **Elías lleva banda bicolor de presidente** en 6 de 8 gestos. En 1853 escribía como particular (su mando supremo fue en
  1844): quitar la banda (retoque por programa o regenerar) o no usar esos gestos. [VERIFICAR] si hay fuente de época.
- `funcionario-aprueba` 08 (la nota musical) y las manos sueltas; `fondo-callao-noche` (cordillera nevada): ya anotados arriba.
- Silueta de Coz arreglada por programa: mirarla en el animatic.
