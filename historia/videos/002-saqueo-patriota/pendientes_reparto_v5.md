# Ep. 2 «Saqueo patriota» · lo que el guion v5 le pide al reparto

1 de diciembre de 2026. `../expediente/reparto.json` **no se tocó** (otros agentes trabajan con él). Aquí queda lo que el guion v5 necesita de él, para que quien lo edite lo integre de una vez. Q es Quiroz 2013; las páginas se cotejaron en `historia/bibliografia/quiroz-2013-texto/`.

## 1. Un campo nuevo: `bando` (§17.4)

Valores: `investigado` (almagre), `denuncio` (añil; palabra en pantalla `DENUNCIÓ` o `CUIDÓ`), `ambos` (marco partido), `acusado` (propuesta: almagre rayado, ver n.º 5) y `null` (sin color: testigos, autoridades y perjudicados). **Regla:** el bando sale solo de lo que el libro dice; sin página, sin color.

### Personas con acta

| id | Bando | Por qué | Página |
|---|---|---|---|
| `monteagudo` | investigado | «expropiaron y dilapidaron a la élite mercantil y económica de Lima»; «Confiscó caudales y otros recursos para organizar redes locales de espionaje» | Q, pp. 130–131 |
| `bolivar` | investigado | «también tomó parte en las dañinas prácticas de expropiación local y abuso de autoridad»; ordenó despojar los ornamentos de plata de las iglesias | Q, pp. 133–134 |
| `kinder` | investigado | Contratista de un préstamo que «solamente adelantaba 75 de 100 libras»; «no proporcionó el adelanto convenido» | Q, p. 138, n. 25; p. 139 |
| `la_fuente` | **ambos** | **Denunció:** acusó a Riva-Agüero de «la increíble y espantosa dilapidación de los caudales públicos» (p. 138, n. 27). **Investigado:** «protegía las operaciones de contrabando y desvió fondos públicos hasta amasar una fortuna de al menos 200.000 pesos» (pp. 142–143); destituido en 1831, «acusándolo de conspiración y peculado» (p. 153) | Q, pp. 138, 142–143, 153, 158 |
| `quiros` | investigado | El «extremadamente rentable contrato monopólico»; el agente de su sociedad ofreció dinero a Vidal | Q, p. 165 |
| `osma`, `barreda` | investigado | Pidieron a Gibbs «una comisión personal de 0,5 por ciento» (p. 178); el contrato con Murrieta «incluía un "premio" no revelado para los comisionados peruanos»; «creciente sospecha» de que se beneficiaron (p. 179) | Q, pp. 178–179 |
| `la_mar` | denuncio, con la palabra `CUIDÓ` | Devolvió la hacienda Ocucaje «a su legítimo propietario, una acción correcta ignorada por otros líderes republicanos»; «uno de los pocos oficiales de alto rango honestos» | Q, p. 146 y n. 48 |
| `ulloa` (acta del Ep. 1) | denuncio | Ep. 1 | Q, pp. 59–60, 83–88 |

### Personas con foto o ficha, sin acta

| id | Bando | Por qué | Página |
|---|---|---|---|
| `san_martin` | investigado | Con Monteagudo, «expropiaron y dilapidaron» | Q, p. 130 |
| `cochrane` (nuevo, n.º 2) | investigado | «se apropió de las reservas de plata en barras» | Q, p. 132 |
| `sucre` | investigado | Premiado con bienes expropiados (p. 132); con Bolívar formó a los caudillos «en el arte del financiamiento abusivo» (p. 134) | Q, pp. 132, 134 |
| `echenique` | investigado | Premiado con bienes expropiados | Q, p. 132 |
| `paroissien` | investigado | «relaciones de negocios impropias e incompatibles con su misión» | Q, p. 137 |
| `garcia_del_rio` | investigado | Uno de los «dos cuestionables enviados». El libro no le atribuye a él los tratos privados: sin utilería | Q, p. 137 |
| `robertson` | investigado | «la considerable comisión del 2 por ciento» (p. 139); las «transacciones especulativas» se las atribuyen Olmedo y Paredes (p. 140): sin utilería | Q, pp. 139–140 |
| `riva_aguero` | **acusado** | «fue acusado de presionar al Congreso…»: el libro no lo da por probado | Q, p. 138 y n. 27 |
| `gamarra` | investigado | Reportó haber cumplido los decretos de «expropiar y gravar las propiedades eclesiásticas»; los «excesos y el caos fiscal atribuidos a Gamarra» (p. 134); dio el contrato de 1840 (p. 165) | Q, pp. 134, 165 |
| `castilla` | investigado (**dudoso**: ver n.º 5) | Dio con Gamarra el contrato de 1840 (p. 165); en 1829 fue «acusado de complicidad» en el contrabando (p. 160, según el reparto) | Q, pp. 160, 165 |
| `fonseca` | investigado | Las «generosas ofertas de dinero» a Vidal | Q, p. 165 |
| `tudor` | denuncio | La carta de mayo de 1824 | Q, p. 135 y n. 18 |
| `vecinos_lima` (el folleto) | denuncio | La protesta de 1822 | Q, p. 131 y n. 5 |
| `olmedo_paredes` | denuncio | La carta del 15 de mayo de 1826 contra Kinder | Q, p. 140, n. 30 |
| `barrere` | denuncio (**dudoso**: ver n.º 5) | El informe de 1831 a su ministro | Q, pp. 142–143, n. 36 |
| `vidal` | denuncio | Lo que cuenta en su memoria de 1855 | Q, p. 165 |
| `mendiburu` | denuncio en el Ep. 2; **ambos** en la serie | En el Ep. 2 solo aparece el borrador de 1871 contra Osma y Rivero (p. 179, n. 138); el reparto lo tiene como investigado por los Ep. 3 y 4 | Q, p. 179, n. 138 |
| `pezuela` | investigado (Ep. 1) | «venalidad»; depuesto | Q, pp. 120–121 |
| `ricketts`, `witt`, `pickett`, `clay` | `null` (testigo) | Dejaron escrito lo que vieron | Q, pp. 142, n. 33; 165; 167, n. 105 |
| `la_serna`, `congreso` | `null` (autoridad) | — | Q, pp. 121, 133 |
| `realistas`, `iglesias`, `elite_comercial_lima`, `bonistas`, `gente_comun`, `estado` | `null` (perjudicados) | Sin marco, sin exageración y sin mascota cerca | — |

Los colectivos investigados (`oficiales_premiados`, `diplomaticos_londres`, `contrabandistas`, `aduaneros`, `funcionarios`, `casas_consignatarias`, `gibbs`, `murrieta`, `socios_franceses_guano`) no tienen foto: el bando va solo en la pestaña de su nota.

## 2. Personas que faltan o que cambian de episodio

- **`cochrane`** (nueva): Thomas Cochrane, almirante, «comandante de la flota "libertadora" chilena». `que_hizo`: «se apropió de las reservas de plata en barras que habían sido penosa y prepotentemente acumuladas durante el gobierno de San Martín»; «también se vio beneficiado con la captura y secuestro de naves mercantes peruanas». `cuanto`: null (el libro no da cifra). `que_le_paso`: `sin_dato`. Fuente: Q, p. 132 y n. 9. Entra en la ESC 2 con la voz. Retrato: por buscar en Commons `[VERIFICAR]`; sin retrato, silueta.
- **`pezuela`** y **`la_serna`**: sumar `ep2` a `episodios`. Entran en la ESC 1 con la voz (el marco). Fuente: Q, pp. 120–121.

## 3. Relaciones nuevas o que cambian

| De → a | Tipo | Texto | Estado | Escena | Fuente | Nota |
|---|---|---|---|---|---|---|
| `la_serna` → `pezuela` | cargo | `LO DEPONE, 1821` | — | ESC 1 | Q, p. 121 | Ya existe en el Ep. 1: sumar `ep2`; cruza la costura de 1821 |
| las autoridades del virreinato → `elite_comercial_lima` | despojo | `PRÉSTAMOS DE GUERRA` (y debajo, chico, `DEL VIRREINATO`) | — | ESC 1 | Q, p. 129 | Nueva. El libro dice «las autoridades»; no nombra a Pezuela |
| `estado` → la caja (no llega) | flujo | `CASI NADA A LA CAJA` | `no_paso` | ESC 2 | Q, p. 131 | Nueva: las haciendas secuestradas que no se vendieron |
| `cochrane` → `estado` | despojo | `SE COBRA EN PLATA` | — | ESC 2 | Q, p. 132 | Nueva |
| `gente_comun` → `estado` | dinero | `SE PAGARÁ MÁS CARO` (antes `PAGARÁN MÁS CARO`) | — | ESC 3, y llega a 1850 en la ESC 9 | Q, p. 136 | Cambia el texto y se vuelve una flecha larga sobre el riel |
| `olmedo_paredes` → `kinder` | denuncia | `NO DEVUELVE LOS BONOS` | — | **ESC 9** (antes ESC 5) | Q, p. 140, n. 30 | Se muda por la regla del ancla: la voz lo dice en la ESC 9 |
| `quiros` — `kinder`, `quiros` — `robertson` | parentesco_negocio | `SOCIOS EN LONDRES` | — | **ESC 7** (la pieza ya no se clava en la ESC 4) | Q, p. 154, n. 69 | Igual |
| `osma`, `barreda`, `rivero` → `gibbs` | dinero | `PIDEN 0,5 % PARA ELLOS` | `no_paso` | ESC 9 | Q, p. 178 y n. 136 | Nueva. El libro dice que la pidieron y que Gibbs solo la habría pagado con justificación; no dice que se pagara |
| `estado` → `bonistas` | flujo | `MITAD DEL GUANO` (y debajo, chico, `VENDIDO EN GRAN BRETAÑA`) (antes `MITAD DEL GUANO`) | — | ESC 9 | V, p. 26 y n. 40 | El rótulo dice dónde: la mitad no era de todo el guano |

## 4. Campos que el v5 llena

- **Fechas para el riel.** `linea.json` da la fecha de cada hito. Las que el libro no da van marcadas `[VERIFICAR]` allí (18 hitos después de la pasada de fe y de los recortes del A3; ocho de ellos se dibujan como barra punteada «por esos años»); conviene un campo `fecha_riel` por persona cuando se resuelvan.
- **`exageracion`** de `la_fuente`: suma un **reloj de oro** a la cadena mediana y los lentes (misma base: Q, pp. 142–143). `quiros`: lentes en la esquina de arriba de la cartulina (pendiente 6 del A2). `osma` y `barreda`: suman **dos puros**, con Murrieta (Q, p. 179).
- **`expresiones`** (campo nuevo, §17.7), cada una con su hecho: `la_fuente`: `acusador` (p. 138, n. 27) y `mañoso` (pp. 142–143); `paroissien`: `cerrando_un_trato` (p. 137); `bolivar`: `ansioso` (p. 139: «esperaba ansiosamente los fondos del préstamo»); `vidal`: `firme` (p. 165, según su propia memoria).
- **Puros** (utilería de negociación, §17.7): `paroissien` y `kinder` (p. 137).

## 5. Dudas para quien edite el reparto (las decide Gerson)

1. **Riva-Agüero, `acusado`.** El reparto lo tiene como `investigado`, pero el libro solo registra una acusación, y la flecha ya va con «?» (§15). Recomendación: un valor `acusado` con marco almagre rayado y la palabra `ACUSADO`, para que el color no afirme más que la flecha.
2. **Barrère, ¿denunciante o testigo?** Es un diplomático que informa a su ministro, igual que Pickett y Clay, a quienes el reparto llama testigos. Recomendación: pasarlo a `testigo` (sin color) y dejar su informe como documento; el campo «lo denunció» del acta de La Fuente diría `SEGÚN EL INFORME DE BARRÈRE, 1831`. El guion v5 lo deja como está en el reparto hasta que se decida.
3. **Castilla.** Aparece en el Ep. 2 como el ministro que dio el contrato de 1840 y como el presidente que encargó el arreglo de 1849; en el libro es también el que inicia reformas. La acusación de 1829 es una acusación. Recomendación: marco almagre solo en la ESC 7 (el contrato es un acto suyo, p. 165) y sin exageración; revisar con los Ep. 3 y 4.
4. **Witt.** El reparto lo llama testigo, pero su diario dice que él mismo supervisó el despacho y acordó el contrabando con el piloto (Q, p. 142, n. 33). Recomendación: dejarlo sin color, y que su ficha diga `SUPERVISÓ EL DESPACHO` para no presentarlo como alguien que solo miraba.
5. **Pickett → Quirós** figura como relación de tipo `denuncia` (`GANANCIA ≥ 50 %`), y Pickett es testigo. Recomendación: que la flecha no sea de denuncia: el dato va en la ficha del informe, sin flecha.
6. **`que_le_paso: "impune"`** en `contrabandistas`, `aduaneros` y `gibbs`: la regla de §3 pide `SIN PENA REGISTRADA` cuando el libro no registra una pena. Los aduaneros llevan en pantalla `PENA «RARA VEZ» APLICADA` (p. 144). Para Gibbs el libro sí usa la palabra: una comisión de 1856 «dejó a Gibbs sin castigo» (p. 168), pero eso es del Ep. 4.
7. **Mendiburu** con marco partido en la serie: en el Ep. 2 denuncia y en los Ep. 3 y 4 es investigado. Hay que decidir si en el Ep. 2 ya se le pone el marco partido o solo el añil.
