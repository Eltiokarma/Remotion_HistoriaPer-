# Pendientes para `../expediente/reparto.json` · pedidos del Ep. 1 v4 (1 de diciembre de 2026)

`reparto.json` **no se tocó**: es de todos los episodios y otros agentes trabajan con él. Esto es lo que el guion v4 del Ep. 1 necesita que cambie, con su página. Ningún dato va sin respaldo; lo que no lo tiene está marcado.

## 1. Un campo nuevo: `bando` (§17.4)

Hoy el reparto tiene `papel` (investigado, cómplice, denunciante, perjudicado, autoridad, testigo). El bando es más grueso y decide el color del marco. Pedido: un campo `bando` con tres valores, `investigado`, `denuncio` o `null` (sin color), y `bando_fuente` con la página. Opcional: `bando_segun`, cuando la acusación es de un tercero (el acta lo escribe bajo la pestaña).

Criterio propuesto, para toda la serie: `investigado` es aquel a quien Quiroz, con su voz o citando una acusación con nombre, pone tomando parte en una corruptela; `denuncio`, quien la denunció o intentó corregirla; sin página, `null`.

| `id` | `papel` actual | `bando` pedido | `bando_segun` | `bando_fuente` |
|---|---|---|---|---|
| `ulloa` | denunciante | `denuncio` | — | Q, p. 60; p. 72; pp. 83-88 |
| `jorge_juan` | denunciante | `denuncio` | — | Q, p. 60; p. 72 |
| `vega` | investigado | `investigado` | Ulloa | Q, pp. 84-85 y n. 59 |
| `veedores_huancavelica` | investigado | `investigado` | Ulloa | Q, p. 86; p. 87 |
| `mineros_azogue` | investigado | `investigado` | Ulloa | Q, pp. 85-87 |
| `compradores_azogue` | cómplice | `investigado` | — | Q, p. 84 |
| `comerciantes_lima` | cómplice | `investigado` | — | Q, p. 93 |
| `amat` | investigado | `investigado` | — | Q, p. 106; p. 123 |
| `castelldosrius` | investigado | `investigado` | — | Q, pp. 94-95; p. 123 |
| `socios_castelldosrius` | cómplice | `investigado` | — | Q, p. 94 |
| `espinosa` | denunciante | `denuncio` | — | Q, p. 95 (facción rival: la ficha lo dice) |
| `fiscal_rios` | autoridad | `denuncio` | — | Q, p. 95 y n. 81 |
| `corregidores` | investigado | `investigado` | Ulloa y Juan | Q, pp. 67-68 |
| `caciques_curas` | cómplice | `investigado` | Ulloa y Juan | Q, p. 68 |
| `jueces_residencia` | cómplice | `investigado` | Ulloa y Juan | Q, p. 68; p. 69 |
| `aponte` | denunciante | `denuncio` | — | Q, p. 78 y n. 43; p. 80 |
| `guaman_poma` | denunciante | `denuncio` | — | Q, p. 77 |
| `tupac_amaru` | denunciante | `denuncio` | — | Q, p. 112 |
| `areche` | autoridad | `denuncio` | — | Q, p. 110; p. 112 |
| `oficial_consulado_1711` | denunciante | `denuncio` | — | Q, p. 96 |
| `intendentes` | investigado | `investigado` | — | Q, p. 117 |
| `empleados_mina_1780` | investigado | `investigado` | — | Q, p. 118, n. 142 |
| `guirior` | investigado | `investigado` | — | Q, p. 111; p. 112 (absuelto) |
| `pezuela` | investigado | `investigado` | — | Q, p. 121; p. 123 |
| `aguirre` | cómplice | `investigado` | Ulloa | Q, p. 87; p. 88, n. 67. Recotejado con la parte 1: según Ulloa, se benefició con la administración de Vega (cobraba de más por los entierros); Quiroz le atribuye la campaña contra Ulloa y las quejas «con misivas deshonestas» |
| `mesia` | cómplice | `null` | — | Q, pp. 87-88. Recotejado: el libro solo cuenta su visita de fines de 1761 y cómo terminó; no le atribuye una corruptela. Conviene revisar su `papel`: «cómplice» dice más que el libro |
| `holgado` | autoridad | `investigado` | Mendiolaza | Q, p. 88; p. 89 y n. 70. Recotejado: Gaspar de Mendiolaza lo acusó en su juicio de residencia (1769) de abusar del cargo al favorecer a otro postor del transporte del azogue. Acusación de parte interesada: si Gerson no quiere colgársela, queda en `null` |
| `canete`, `escobedo`, `la_serna`, `corona` | autoridad | `null` | — | — |
| `alasta`, `indios_tributarios`, `mitayos`, `acreedores_credito_publico` | perjudicado | `null` | — | — |
| `viejo_minero_1791` | testigo | `null` | — | — |
| `demandantes_amat` | denunciante | `null` | — | Demandaron por dinero propio (Q, pp. 108-109); no es una denuncia de corrupción. A decidir |

Lo mismo hará falta para los Ep. 2 a 4; aquí solo va el Ep. 1.

## 2. Relaciones que cambian de escena (§17.3: nada entra antes de ser nombrado)

| Relación | Hoy | Pedido | Por qué |
|---|---|---|---|
| `corona → corregidores`, `CARGO VENAL, 1678` | `ESC 2` | `ESC 4` | La voz nombra al corregidor recién en la ESC 4 |
| `veedores ↔ mineros`, `YERNO Y CONCUÑADO` | `ESC 5` | `ESC 6` | La voz nombra a los veedores en la ESC 6 |
| `la_serna → pezuela`, `LO DEPONE, 1821` | `ESC 10` | sin cambio | Ya está bien en el reparto. Lo adelantado era del guion v3 (la ficha apagada de Pezuela en la ESC 8), y la v4 lo corrige |

Pedido general: que cada relación lleve su `ancla_voz` (la frase exacta), como los hitos de `linea.json`, y su `hito` (el id del hito del que sale la flecha).

## 3. Relaciones nuevas

| De | A | Tipo | Texto | Episodio y escena | Fuente |
|---|---|---|---|---|---|
| `acreedores_credito_publico` | (sale del tablero, `1822 →`) | deuda | `CRÉDITO PÚBLICO, 1777` | ep1, ESC 10 | Q, p. 115; p. 119 (ya la pedía la v3; sigue faltando) |
| `comerciantes_lima` | (barcos extranjeros) | flujo | `PLATA PIÑA` | ep1, ESC 5; y ep2 | Q, pp. 92-93; p. 141 |
| `corona` | `mineros_azogue` | castigo, **tachada** | `QUINTO NO COBRADO` | ep1, ESC 5 | Q, p. 84; p. 122. Propuesta: es el quinto que la piña no pagó. A decidir si es flecha o solo las casillas vacías |

Falta una persona colectiva si la relación de la piña cruza al Ep. 2: `barcos_britanicos` (testigos: Ricketts y Witt ya están en el reparto, Q, p. 141, n. 33). No se pide crearla sin ver el guion v5 del Ep. 2.

## 4. Campos que cambian

| `id` | Campo | Hoy | Pedido | Fuente |
|---|---|---|---|---|
| `comerciantes_lima` | `que_hizo` | pagaban el contrabando con plata piña | «Principales beneficiarios del contrabando, al sobornar a los oficiales de aduana y a los jueces del Tribunal del Consulado; la plata piña era el medio preferido para pagarlo» | Q, p. 93 (recotejado con la parte 1: las dos mitades de la frase son del libro, en otro orden) |
| `comerciantes_lima` | `cuanto.monto` | «quinto real del 20 % sobre la plata, perdido en la plata piña» | añadir «y la alcabala de la mercancía que entraba de contrabando» | Q, p. 122 |
| `amat` | `utileria` (nuevo) | — | cadena grande, un par de lentes, anillos y cofre de joyas (`CARGOS DE SU RESIDENCIA`) | Q, p. 106; p. 123; p. 124 |
| `amat` | `expresiones` (nuevo) | — | furioso y mano extendida, las dos `SEGÚN ULLOA` | Q, p. 88 y n. 68 |
| `castelldosrius` | `utileria` (nuevo) | — | cadena grande, dos lentes, gorra, fajo, puro | Q, p. 94; p. 123; p. 124 |
| `pezuela` | `utileria` (nuevo) | — | cadena grande, un par de lentes | Q, p. 121; p. 123; p. 124 |
| `ulloa` | `expresiones` (nuevo) | — | firme; agobiado | Q, p. 83 y n. 54 |

## 5. Lo que **no** se pide

- No se pide el valor `ambos` para nadie del Ep. 1. El marco partido es para quien, según el libro, robó y denunció. Ulloa fue acusado, no hallado culpable en lo que el libro cuenta; Amat acusó, pero como parte de su represalia. Si Gerson quiere el marco partido para Ulloa («investigado» en sentido literal: le abrieron residencia), es una decisión suya: ver `revision_manuscrito_v4.md`.
- No se cambia ningún `que_le_paso` ni ningún sello.
