# Imagen · V0b-episodio · Ep. 3 fusionado (*La deuda defraudada* + *El lavado*)

**Skills:** `arte-generativo-svg` y `arte-vectorial`, cargados con la herramienta Skill. Frases textuales:

> «**La composición afirma.** Distancias, escalas y posiciones dicen cosas: una separación grande entre competidores afirma una
> ventaja amplia aunque el texto diga que es reñida.» (`arte-generativo-svg`, sección «Del encargo a la idea»)

> «Una pieza generativa es un sistema de reglas, y cada regla debe poder decirse en una frase y comprobarse con un número.»
> (`arte-vectorial`, sección «Método: una pieza que se pueda explicar y probar»)

**Fecha:** 2026-12-11. **No se generó nada, no se bajó nada de R2 y no se gastaron créditos.** El inventario es el de
`historia/recursos/manifiesto.json` (2218 entradas; 434 del Ep. 3; **0 del Ep. 4**), leído como JSON. No miré ningún píxel:
los veredictos de estilo salen de las medidas ya escritas en `auditoria_chatgpt_2026-12-04.md` y `recursos_v5.md`, no de
medidas nuevas.

**Leí:** `../../biblia.md` entera; `guion-v7.md` (los ocho bloques «Piezas y anclas»); la v3 del Ep. 4
(`/tmp/claude-0/s/494919041999/scratchpad/ep4v3.md`, los nueve bloques «Imagen»); `docs/recursos_serie/ep04_el-lavado.md`
(inventario y rutas); `DIRECCION_EXPEDIENTE.md` §1, §4, §5 y §11; `auditoria_chatgpt_2026-12-04.md`; `pendientes_2026-12-05.md`
§3–4; `recursos_v5.md`; `fuentes.md` (retratos de época y medallones); `linea.json` (hitos y recorrido); `animatic_escenas.py`
(qué archivo usa cada pieza del animatic de s00–s07).

## Cómo leer las tablas

- **Estado:** `EXISTE` (está en el manifiesto, con su ruta) · `FALTA` (no hay nada que sirva en R2) · `REHACER` (hay algo, pero no
  sirve, con el motivo). Una pieza que **vuelve** en otra escena no se cuenta dos veces: se escribe «vuelve (sNN)».
- **Sin imagen:** fichas, tiras, flechas, tiza, sellos de acta, barras, riel y rótulos los dibuja el motor (`S.pz`, `S.acta`).
  Van en una línea aparte en cada escena y no entran en la cuenta.
- **Rutas abreviadas** (todas bajo `public/`):
  `E3:` = `videos/003-la-deuda-defraudada/imagenes/` · `CX:` = `compartido/imagenes/expediente/` ·
  `P0:` = `videos/001-el-hombre/imagenes/higgsfield/` · `E2:` = `videos/002-saqueo-patriota/imagenes/higgsfield/` ·
  `E1:` = `videos/005-la-plata-y-el-mercurio/imagenes/higgsfield/` (el Ep. 1, *La plata y el mercurio*, que da las medidas).
- **Medidas del Ep. 1** (auditoría, §7): detalle de trazo ≥ 45, b\* de sombras ≥ 8, busto ≥ 900 px, alfa limpio, grabado con trama
  y borde de sticker, nada posterior a 1860.

## Cuenta

| Estado | Piezas | Cuáles |
|---|---|---|
| **EXISTE** | **60** | 56 del Ep. 3, de compartido o de otros episodios; 4 de ellas con reserva (ver abajo) |
| **FALTA** | **5** | postal del Támesis hacia 1853 · libro de cuentas en plano cercano · dos balanzas de mercado · barcos de guerra de 1857 · vale de manumisión |
| **REHACER** | **5** | informe de la junta · hojas de ley de 1856 y 1857 · vale endosado (las tres: la v3 cita archivos del lote de noviembre; ya hay sustituto en R2, **sin generar**) · las cuatro manos anónimas de s03 (cambio de pieza, sin generar) · Elías sin banda (programación primero; si no alcanza, lote D) |

**Con reserva** (existen y se usan, pero llevan una condición): Mendiburu (retrato de hacia 1879), los dos llaves de s03 (verificar
que no lleven corona), los trabajadores de Chincha de ChatGPT v4 (solo reescalados) y la sorpresa del gato sin levita.

**Corrección a la biblia, apartado «Imagen»:** de las diez piezas que da por faltantes, **siete ya tienen con qué hacerse en R2** sin
generar: el informe de la junta, las dos hojas de ley, el recorte de *El Comercio*, los fajos de Hegan, el cuadro A.3 de dos pilas
y la lista de acciones de Dreyfus. Faltan de verdad cinco (tabla de arriba). Los nombres `obj-17-informe-junta.png`,
`obj-18-hoja-ley.png`, `obj-19-carta-echenique-murrieta.png` y `obj-21-vale-reverso.png` que cita la v3 **sí están en R2**
(`E3:chatgpt/`), pero son del lote de noviembre que la auditoría manda rehacer (detalle 30,7 contra 69,0; paleta durazno, «filtro
sepia»): no se usan, y sus sustitutos ya existen (`recursos_v5.md` §1.2).

---

## 1. Escena por escena

### s01 · Fuera de plazo (E3·0 + E4·0)

| Pieza | De | Estado | Ruta o motivo |
|---|---|---|---|
| Pruebas de imprenta que se apartan | v7 y v3 | EXISTE | `P0:obj-pruebas-imprenta.png` |
| Corcho y chinches | v7 | EXISTE | `CX:corcho/corcho-fondo-1920.jpg`, `CX:corcho/chinches/` |
| Foto de Echenique | v7 | EXISTE | `E3:retratos/medallon-echenique.png`; gesto `CX:expresiones/v7/echenique/echenique-defensa-01-plazo-vencido.png` |
| Silueta del intermediario, sin nombre | v7 | EXISTE | `E3:retratos/medallon-silueta-civil-1830-chistera.png` (la usa el animatic, `ELI0`) |
| Reloj de bolsillo | v7 | EXISTE | `CX:recortes/reloj-bolsillo.png` |
| Carpeta atada con el sello `APROBADO` y el hueco | v7 | EXISTE | `E3:v5/utileria/carpeta-cerrada.png` |
| Saco de guano | v7 | EXISTE | `E3:v5/utileria/saco-guano-abierto.png` |
| Pila de vales (5 y 24, misma escala) | v7 y v3 | EXISTE | `E3:v5/utileria/pila-vales.png` |
| Informe de la junta | v3 | REHACER | La v3 pide `E3:chatgpt/obj-17-informe-junta.png`: lote de noviembre, fuera de las medidas del Ep. 1. Se compone sin generar con `E3:v5/utileria/carpeta-abierta.png` + `E3:v5/utileria/folio-reclamo.png` y la ficha de la junta encima (`ep04_el-lavado.md`, `informe-junta`) |
| Lupa | v3 | EXISTE | `CX:recortes/lupa.png` |
| Hojas de ley de 1856 y de 1857 | v3 | REHACER | La v3 pide `E3:chatgpt/obj-18-hoja-ley.png` (lote de noviembre). Sustituto: `E3:v5/utileria/hoja-ley.png` dos veces, con escudo de 1825 (correcto para 1856–1857) y la fecha en ficha |
| Nota de la pregunta | v3 (la v7 la pone en la pizarrita) | EXISTE | `CX:corcho/papeles/nota-amarilla.png`. Ver conflicto n.º 6 |
| Postal del Támesis «en blanco» | v3 | FALTA | Lote B. `E2:fondos/city-tamesis-1822.jpg` es de 1822: Westminster ardió en 1834 y en 1853 estaba en obra; usarla diría otra ciudad |
| Recorte de periódico sin cabecera | v3 | EXISTE | `E3:v5/utileria/periodico.png` (sin texto legible; la cabecera llega en s10, por motor) |
| Borde del libro de cuentas con un renglón encerrado | v3 | FALTA | Lote C. Base posible `CX:recortes/libro-abierto.png`: probar antes si al tamaño del plano cercano pasa detalle ≥ 45; si pasa, no se genera |

**Sin imagen:** riel en `LIMA · 1852`; ficha `FUERA DE PLAZO`; flecha `PEDIDO → APROBADO`; pregunta en tiza; subrayado rojo del 24;
`12 200 000 PESOS` en el margen de las pruebas; marca roja sobre la mitad de la pila; hilo ocre a Londres; flecha `castigo` `PRESO`.
**La foto del revés de la v3 sale** (conflicto n.º 1): en el fusionado el intermediario del gancho ya es la silueta.

### s02 · Papeles viejos (E3·1)

| Pieza | De | Estado | Ruta o motivo |
|---|---|---|---|
| Ganado que sale del cuadro | v7 | EXISTE | `CX:figuras/v7/ganado-camina/` (buey criollo; la vaca lechera de `E3:chatgpt-v4/ciclos/ganado/` ya quedó descartada por anacronismo) |
| Papel `RECLAMO` | v7 | EXISTE | `E3:v5/utileria/folio-reclamo.png` |
| Billete gastado | v7 | EXISTE | `CX:recortes/billete-gobierno.png` |
| Islas de Chincha | v7 | EXISTE | `E3:v5/fondos/fondo-chincha-limpio.jpg` |
| Muchos brazos | v7 | EXISTE (reserva) | `E3:chatgpt-v4/ciclos/chincha-pala/`, `chincha-carga/`, `chincha-embarque/` (solo reescalados, auditoría) + `CX:figuras/v7/chino-carga/`, `esclavizado-barreta/`, `preso-carretilla/` |
| Guanay (si entra) | v7 | EXISTE | `CX:figuras/v7/guanay/` |
| Castilla con su ficha | v7 | EXISTE | `E3:retratos/medallon-castilla.png`; `CX:expresiones/v7/castilla/castilla-ley-02-lee-ley.png` |
| Vale | v7 | EXISTE | `E3:v5/utileria/vale.png` |
| Medallón de Quiroz | v7 | EXISTE | `P0:medallon-quiroz-b.png`; gestos en `CX:expresiones/v7/quiroz/` |
| Clay | v7 | EXISTE | `E3:retratos/medallon-clay.png` (Commons). Ver conflicto n.º 7 |
| Levita y chistera de las casas del guano | v7 | EXISTE | `CX:recortes/cuerpo-levita.png` |

**Sin imagen:** ficha de la guerra de independencia; tizas (deuda interna, consolidar, Midas); hito de 1849; folios de gris a ocre;
ley de 1850 (vuelve la `hoja-ley` de s01); carpeta y reloj (vuelven de s01); flecha `PRÉSTAMOS PERSONALES`; cita de Clay.

### s03 · Los dos huecos (E3·2)

| Pieza | De | Estado | Ruta o motivo |
|---|---|---|---|
| Dos llaves | v7 | EXISTE (reserva) | `CX:recortes/llave-caja-real.png`. [VERIFICAR] que no lleve corona ni armas reales: es de la serie colonial; en 1850 sería anacronismo |
| Plata chica del primer dueño | v7 | EXISTE | `CX:recortes/bolsa-monedas.png` |
| Las cuatro manos anónimas | v7 | REHACER | El animatic usa `E3:v5/siluetas/medallon-silueta-coz-erguido.png` para «COMPRA», la de Saco para «MUEVE» y la de Rivas para «APRUEBA». **Afirma más que la fuente**: la mano anónima que compra es la misma figura que en s05 se llama Coz. Sin generar: `CX:figuras/v7/vende-reclamo/`, `compra-reclamo/`, `intermediario-tramite/`, `funcionario-aprueba/` (sin el cuadro 08, el de la nota musical) |

**Sin imagen:** circuito del crédito; las dos fichas de los huecos; tiza del especulador; sello que crece; pizarra de la corrupción.

### s04 · El expediente de Novoa (E3·3)

| Pieza | De | Estado | Ruta o motivo |
|---|---|---|---|
| Novoa (silueta) | v7 | EXISTE | `E3:v5/siluetas/medallon-silueta-novoa-presenta.png` y `-recibe-poco.png`; acta con `E3:retratos/medallon-novoa.png` |
| Elías con nombre, medallón **sin banda** | v7 (decisión n.º 5) | REHACER | `E3:retratos/medallon-elias.png` lleva la banda roja y blanca de su retrato de Commons (jefe supremo en 1844). En 1852–1857 **afirma más que la fuente**: lo hace leer como presidente junto a Echenique. El medallón sin banda que decidió Gerson **no existe**. Lote D |
| Torrico | v7 | EXISTE | `E3:retratos/medallon-torrico.png`; `CX:expresiones/v7/torrico/torrico-04-yo-intervengo.png` |
| Las cartas de Elías como anuncio (sin fecha ni periódico) | biblia | EXISTE | `E3:v5/utileria/carta-elias.png` (el periódico pasa a s10) |
| Tercer papel: lo que recibió Novoa | v7 | EXISTE | `E3:v5/utileria/recibo-novoa.png` |

**Sin imagen:** carpeta y sello del gancho (vuelven); renglón `500 PERSONAS ESCLAVIZADAS`; hito de Huancayo; `PEDIDO` y la nota a
18 px; comisión; ficha `FUERA DE PLAZO` (vuelve); `948 500` en el hueco; `1,58 VECES`; acta de Novoa con `CONTINÚA`.

### s05 · «Me los firmara de preferencia» (E3·4)

| Pieza | De | Estado | Ruta o motivo |
|---|---|---|---|
| La Fuente en 1852 | v7 | EXISTE | `CX:expresiones/v7/la-fuente/la-fuente-1852-02-escribe.png` (y `E3:retratos/medallon-la-fuente.png`). Ver conflicto n.º 8 |
| Mendiburu | v7 | EXISTE (reserva) | `E3:retratos/medallon-mendiburu.png`; `CX:expresiones/v7/mendiburu/mendiburu-04-firma.png`. Foto de Courret de hacia 1879: tiene 74 años y en 1852 tenía 47. **No se rehace** (una cara más joven sería una cara inventada): se rotula `RETRATO DE HACIA 1879` desde aquí. Licencia [VERIFICAR] (`fuentes.md`) |
| Cartas de enero y de junio | v7 | EXISTE | `E3:higgsfield/obj-19-carta-1852.png` (el texto lo escribe el motor) |
| Carrión y Albertini | v7 | EXISTE | `E3:v5/siluetas/medallon-silueta-carrion-entrega.png`, `medallon-silueta-albertini-recibe.png` |
| Tristán | v7 | EXISTE | `E3:retratos/medallon-tristan.png`; `CX:expresiones/v7/tristan/` |
| Saco | v7 | EXISTE | `E3:v5/siluetas/medallon-silueta-saco-entrega.png` |
| Coz (ficha sin voz) | v7 | EXISTE | `E3:v5/siluetas/medallon-silueta-coz-erguido.png` |
| Rivas (cadenas por monto) | v7 | EXISTE | `E3:v5/siluetas/medallon-silueta-rivas-erguido.png` |
| Grabado de los gallinazos | v7 | EXISTE | `E3:grabado-1855-gratitud-de-los-gallinazos.png`; `E3:gallinazos/gallinazos-completo-23s.mp4`; `E3:gallinazos/gallinazos-readaptacion-1080.png` |
| Cadena de oro y lentes (tabla D5) | v7 | EXISTE | `CX:recortes/cadena-oro.png`, `CX:recortes/lentes-oscuros-34.png` |

**Sin imagen:** acta de La Fuente con `ABRIL DE 1831` (sale de la voz, queda en el acta); pizarra del peculado; subrayados; las dos
cartas lado a lado; flecha `SOBRINO`; vales de 98 000 (vuelve el `vale`).

### s06 · Los consolidados (E3·5 + una frase de E3·6)

| Pieza | De | Estado | Ruta o motivo |
|---|---|---|---|
| Recortes `DOCUMENTACIÓN DE LA CONSOLIDACIÓN` y `REGISTROS NOTARIALES` | v7 | EXISTE | `CX:corcho/papeles/cartulina-a.png` (texto del motor) |
| Los vales en pocas manos (la frase de E3·6) | biblia | EXISTE | `CX:figuras/v7/tenedor-vales/` (o `CX:figuras/v7/consolidado-cuenta/`) |

**Sin imagen:** plazos de junio y octubre; pilas, reloj y grabado (vuelven); regla de cien casillas en tinta con filete rojo;
`MÁS DEL 30 %`; **los consolidados** a pantalla completa; acta de Torrico con `CONTINÚA`.

### s07 · Hacia Londres (E3·7 + E4·1)

| Pieza | De | Estado | Ruta o motivo |
|---|---|---|---|
| Ruta de Lima a Londres | v7 y v3 | EXISTE | `E3:v5/fondos/fondo-mapa-ruta-1825.jpg` (ruta sin nombres por el cabo de Hornos) o el mapa del motor (plano 4.3a, Natural Earth) |
| Dos sobres, uno cerrado con un vale asomando | v7 | EXISTE | `E3:v5/utileria/sobre-pago.png` |
| Bono | v3 | EXISTE | `CX:recortes/bono-londres.png` |

**Sin imagen:** hito de 1849 (vuelve, sin voz); carta a Murrieta (vuelve `obj-19-carta-1852`; la v3 cita el archivo de ChatGPT);
Mendiburu (vuelve; gestos `mendiburu-06-recibe-encargo` y `-08-parte`); postal que se vuelve mapa (vuelve, falta); saco de guano
(vuelve); `≈ 50 %`; vale y bono quietos en el Atlántico. **Sale** todo lo de la tesis de Quiroz de 1980 y el libro de 1987 (biblia,
«Descartado»).

### s08 · Un vale de mil pesos (E4·2, 1.ª mitad)

| Pieza | De | Estado | Ruta o motivo |
|---|---|---|---|
| La Mesa | v3 | EXISTE | `E3:v5/fondos/fondo-mesa-expediente.jpg` |
| Dos balanzas de mercado | v3 | FALTA | Lote A. `E3:chatgpt/obj-31-balanza.png` existe pero es del lote de noviembre (pintura lisa, detalle 30,7) |
| Sello de lacre del canje | v3 | EXISTE | `CX:recortes/sello-lacre.png` |
| Hegan (silueta, sin rasgos) | v3 | EXISTE | `E3:retratos/medallon-silueta-hegan.png` |
| Dos fajos de `2 000 000` | v3 | EXISTE | Se arman sin generar: `E3:v5/utileria/pila-vales.png` (vales) y `CX:recortes/bono-londres.png` apilado por programa (bonos); o `CX:utileria/fajo-clip.png` |

**Sin imagen:** vale y bono de `1 000 PESOS` (vuelven); `CÁLCULO NUESTRO…`; canje en el mapa; viaje desigual; trazo a Tacna–Arica;
flecha `contrato`.

### s09 · El lavado (E4·2, 2.ª mitad)

| Pieza | De | Estado | Ruta o motivo |
|---|---|---|---|
| Contratos de Uribarren y Montané | v3 | EXISTE | `CX:recortes/pliego-lacrado.png` (firmado en Londres), `CX:recortes/pliego-abierto.png` (firmado en Lima) |
| Cuervo que roba la moneda | v3 | EXISTE | `CX:mascotas/cuervo/cuervo-ladeado.png`, `CX:mascotas/cuervo/cuervo-moneda.png` y `cuervo-vuela-moneda*`; bolsa `CX:recortes/bolsa-monedas.png` |

**Sin imagen:** cartulinas de Uribarren, Montané e Iturregui (`cartulina-a`, si Texto deja a Iturregui); flujos; línea de la firma;
la mitad de la pila en ocre; `6 %` y `4,5 %`; cordel a la ruta; carpeta `INVESTIGACIÓN` (vuelve `carpeta-cerrada`); mancha roja del
vale; *lavar* en tiza (decisión de la biblia); medallón de Quiroz (vuelve).

### s10 · La denuncia (E4·3)

| Pieza | De | Estado | Ruta o motivo |
|---|---|---|---|
| Signo de exclamación | v3 | EXISTE | `CX:recortes/exclamacion.png` |
| Carpeta de los herederos de Bolívar (sin voz) | v3 | EXISTE | `CX:recortes/legajo-secuestro.png` |

**Sin imagen:** Elías (vuelve, lote D); el periódico de s01 recibe cabecera y fecha **por motor**, con `RECREACIÓN` (una cabecera
generada que imite *El Comercio* pasaría por facsímil); las flechas de Novoa y Torrico brillan (vuelven de s04); flecha `castigo`
tachada; `LO APRESA`; flecha de la revolución; subrayado; contrato del carguío (vuelve `pliego-abierto`) con su línea quieta; borde
del libro de cuentas (vuelve). **Salen** la pizarra percibida/sistémica y el diferencial de Vizcarra (biblia, «Descartado»).

### s11 · Cae Echenique (E4·4, 1.ª mitad + defensa de E3·6)

| Pieza | De | Estado | Ruta o motivo |
|---|---|---|---|
| Folio del manifiesto de 1855 | v3 | EXISTE | `E1:v8/copia-con-nota.png` (cita y `RECREACIÓN` por motor) |
| Libro de la defensa de 1855 | v7 | EXISTE | `E3:higgsfield/obj-18-libro-1855.png` (el animatic usaba `CX:recortes/libro-cuero.png`) |

**Sin imagen:** reloj, Castilla, Echenique que queda colgando, decreto de Huancayo (vuelven); mapa de la guerra civil **por motor**
(no `E1:mapas/mapa-virreinato-peru-original.png`: es un mapa del virreinato, anacronismo en 1855); flecha `MINISTRO DE HACIENDA`;
acta de Echenique con 13 800.

### s12 · La lista de pagos (E4·4, 2.ª mitad)

| Pieza | De | Estado | Ruta o motivo |
|---|---|---|---|
| Vale de manumisión | v3 | FALTA | Lote C. Reusar `E3:v5/utileria/vale.png` **afirmaría más que la fuente**: el decreto de Huancayo distingue los billetes de la indemnización de los vales de consolidación, y el plano los pone lado a lado para que se vea la diferencia |

**Sin imagen:** la Mesa (vuelve); libro de cuentas entero (vuelve de s01, lote C); renglón `DOMINGO ELÍAS · 370 · 111 000`; marcas
`?`; `1860–1861`; vale de consolidación (vuelve); flechas `dinero` y `favor`; Montemar y Carrillo de Albornoz (cartulina, si se
quedan); la yuxtaposición (todo vuelve). Respeto: sin figuras, cadenas ni cuerpos; sin cameos.

### s13 · La junta (E4·5, 1.ª mitad)

Ninguna pieza nueva. Vuelven el informe, la pila con su marca, la ley de 1856 y las fotos de Torrico, Echenique y Mendiburu.
**Sin imagen:** `«EXHAUSTIVA»`; los cuatro huecos punteados; flechas `castigo` tachadas. Ver conflicto n.º 9 (las fotos no pueden salir
del cuadro).

### s14 · Tabla rasa (E4·5, 2.ª mitad + E4·7)

| Pieza | De | Estado | Ruta o motivo |
|---|---|---|---|
| Vale endosado | v3 | REHACER | La v3 pide `E3:chatgpt/obj-21-vale-reverso.png` (lote de noviembre). Sustituto: `E3:v5/utileria/vale-reverso.png` |
| Manos que se pasan el vale | v3 | EXISTE | `CX:utileria/mano-tendida.png` (o `tenedor-vales`, que vuelve) |
| Islas con barcos en el horizonte | v3 | EXISTE | `E3:v5/fondos/fondo-chincha-plano.jpg`; o `E3:v5/fondos/fondo-callao-noche.jpg`, quitando antes la cordillera nevada (`pendientes` §4) |
| Barcos de guerra ingleses y franceses, 1857 | v3 | FALTA | Lote B. `E2:recortes/barcos/fragata-guerra-britanica.png` es de los años 1820, solo vela; `CX:barcos/fragata-francesa-*` es de la serie colonial; `E3:chatgpt/obj-52-fragata-guerra.png` es del lote de noviembre. La v3 pide «vela y vapor»: tal cual, cualquiera es **anacronismo** |
| Gato: entra con el pescado y sorpresa en ocre | v3 | EXISTE (reserva) | `CX:mascotas/gato/gato-roba-pescado-der-*.png`; `CX:mascotas/gato-sorpresa-ocre.png` (aprobado por Gerson). Sin la levita que pide la v3: no hay gato de levita y §4 dice que «puede» vestirse; no se genera |

**Sin imagen:** petición de los tenedores (vuelve `pliego-lacrado`); Hegan, Castilla, ley de 1857 y nota de la pregunta (vuelven);
Huet y Sulivan en cartulina sin foto; Vivanco en ficha; nota de Ugarte (vuelve `copia-con-nota`); sello `ABSUELTO`; el rojo que se
borra; tachado de la flecha `MINISTRO DE HACIENDA` de Elías.

### s15 · El viejo consolidado (E4·8 + E4·7)

| Pieza | De | Estado | Ruta o motivo |
|---|---|---|---|
| Apretón de manos en un sobre | v3 | EXISTE | `CX:recortes/sobre-apreton.png` (o `CX:recortes/apreton-manos.png`) |
| Lista de acciones de Dreyfus | v3 y biblia | EXISTE | `E1:v8/carta-lista-abierta.png`; los cuatro renglones y `RECREACIÓN` los escribe el motor (la hoja la retoma el Ep. 4) |
| Accionistas: Casós, Joaquín Torrico, Juan Martín Echenique, Nicanor González | v3 | EXISTE | `E3:retratos/medallon-silueta-casos.png`, `-joaquin-torrico.png`, `-juan-martin-echenique.png`, `-nicanor-gonzalez.png` |
| Osma en el acta de Mendiburu (quién lo denunció) | v3 | EXISTE | `E3:retratos/medallon-osma.png` |

**Sin imagen:** las dos pilas del cuadro A.3 a la misma escala (la `pila-vales` vuelve, o barras del motor, con la cautela
«estimado»); hilo de la ley de 1857; ficha del contrato de 1869; riel que se estira a 1869; subrayado rojo de González e hilo rojo a
*los consolidados*; `CONTINÚA`; actas de Mendiburu y Elías con `SIN PENA REGISTRADA` y `ASCENDIDO`; pizarra de la prueba del
historiador; medallón de Quiroz y pruebas de imprenta (vuelven). Tarjeta: `PRÓXIMO · EPISODIO 4 · EL CONTRATO DREYFUS`.

---

## 2. Lo que falta del Ep. 4, en lotes, y lo que sale del Ep. 3 sin generar

### Lotes (nada se encarga hasta que Dirección lo pida; antes, el costo en créditos)

| Lote | Piezas | Escenas | Pariente para medir el estilo | Nota |
|---|---|---|---|---|
| **A · Mesa del canje** | 2 balanzas de mercado (el mismo modelo, con plato y fiel separados para que el motor las mueva) | s08 | Ep. 1: `E1:v8/pila-pesos-plata.png`; Ep. 3: hoja `util-vales` (`E3:v5/utileria/vale.png`, `pila-vales.png`) | La v3 la pide «dibujada en tinta, del mismo mundo»: **primero un SVG propio en tinta** (`arte-vectorial`, sin créditos). Si no llega al grabado de la Mesa, Higgsfield |
| **B · Londres y el mar, 1853–1857** | postal del Támesis hacia 1853 · fragata británica y fragata francesa de vela y vapor, hacia 1857 | s01, s07, s09, s14 | Ep. 1: `E1:locaciones/originales/londres-imprenta.png`; Ep. 2: `E2:fondos/city-tamesis-1822.jpg`, `E2:recortes/barcos/fragata-guerra-britanica.png` | [VERIFICAR] antes del prompt: perfil de Londres en 1853 (el Parlamento en obra) y aparejo de los buques de la estación del Pacífico en 1857 (Q, p. 184 no da nombres) |
| **C · Papeles de la manumisión** | libro de cuentas abierto en plano cercano (renglones sin texto legible) · vale o billete de manumisión, distinto del vale de consolidación | s01, s10, s12 | Ep. 3: hoja `util-vales` (`vale.png`); compartido: `CX:recortes/libro-abierto.png`, `CX:recortes/pagare.png` | Sin cuerpos, cadenas ni figuras. El libro se prueba antes con `libro-abierto` ampliado: si pasa detalle ≥ 45 al tamaño del plano, no se genera |
| **D · Elías sin banda** | busto o medallón de Elías sin la banda | s01→s15 (desde s04 con nombre) | Ep. 3: `E3:retratos/medallon-elias.png`, `E3:retratos/commons-Domingo_Elias.jpg`; `CX:expresiones/v7/elias/` | **Programación primero** (§5): recortar a cabeza y cuello, que la banda quede fuera del marco de la foto. Si el recorte come la cara o no da resolución, se regenera con el retrato de Commons como identidad |

### Piezas del Ep. 4 que salen de lo que ya hay (sin generar)

| Pieza del Ep. 4 | Sale de |
|---|---|
| Informe de la junta | `E3:v5/utileria/carpeta-abierta.png` + `folio-reclamo.png` + ficha |
| Hojas de ley de 1856 y 1857; decreto de Huancayo | `E3:v5/utileria/hoja-ley.png` (tres instancias, fecha en ficha) |
| Recorte de *El Comercio* | `E3:v5/utileria/periodico.png` + `carta-elias.png`, cabecera por motor |
| Pila de vales con la marca, la mitad en ocre y la pila de 50 millones | `E3:v5/utileria/pila-vales.png` |
| Vale y bono de 1 000; fajos de 2 000 000 | `E3:v5/utileria/vale.png`, `pila-vales.png`; `CX:recortes/bono-londres.png` |
| Vale endosado | `E3:v5/utileria/vale-reverso.png` |
| Carta a Murrieta | `E3:higgsfield/obj-19-carta-1852.png` |
| Sobres, carpeta `INVESTIGACIÓN` | `E3:v5/utileria/sobre-pago.png`, `carpeta-cerrada.png` |
| La Mesa, las islas | `E3:v5/fondos/fondo-mesa-expediente.jpg`, `fondo-chincha-plano.jpg` |
| Rostros y siluetas: Elías (con lote D), Echenique, Torrico, Mendiburu, Castilla, Quiroz, Novoa, Hegan, Osma, Casós, Joaquín Torrico, Juan Martín Echenique, Nicanor González | `E3:retratos/` y `CX:expresiones/v7/` (y `P0:` para Quiroz) |
| Libro de la defensa (ahora en s11) | `E3:higgsfield/obj-18-libro-1855.png` |

De compartido o del Ep. 1 (tampoco se genera): lupa, exclamación, reloj, nota amarilla, cartulinas, pliegos, sello de lacre, apretón,
cuervo y gato (`CX:`); folio del manifiesto y nota de Ugarte (`E1:v8/copia-con-nota.png`); lista de Dreyfus
(`E1:v8/carta-lista-abierta.png`); pruebas de imprenta (`P0:`).

---

## 3. Hojas del corcho y conflictos de reparto

### Qué pasa de hoja por la fusión

El corcho es uno de punta a punta y nada se borra (v7, decisión n.º 1; `DIRECCION_EXPEDIENTE.md` §1). Propuesta para Pantalla: **una
hoja por acto** (I s01–s03 · II s04–s06 · III s07–s09 · IV s10–s12 · V s13–s15) y, en el borde derecho, **una franja de las promesas
del gancho** que viaja de hoja en hoja hasta que se pagan. Lo que la fusión mueve:

| Pieza | Antes | En el fusionado |
|---|---|---|
| Informe de la junta y hojas de ley de 1856–1857 | Abrían el Ep. 4 «sobre el corcho como lo dejó el Ep. 3» | Nacen en s01 (franja de promesas) y vuelven en s13–s15 (hoja V) |
| Periódico sin cabecera | Gancho del Ep. 4 | Nace en s01 (franja); en s04 solo la carta, como anuncio; recibe cabecera en s10 (hoja IV) |
| Periódico de agosto de 1853 y `CARTA DEL 16 DE AGOSTO` | v7, ESC 3 (hoja de Novoa) | **Pasa de la hoja II a la IV** (s10), donde la biblia pone el hecho con fecha |
| Borde del libro de cuentas | Gancho del Ep. 4 | s01 (franja) → s10 → s12 (Mesa, fuera del corcho) → se clava cerrado en la hoja IV |
| Postal del Támesis | Gancho y ESC 1 del Ep. 4 | s01 (franja) → s07–s09 (hoja III, se vuelve mapa) → s14 (eco) |
| Nota de la pregunta | Gancho del Ep. 4; en la v7, la pizarrita | s01 → s14 (eco). Ver conflicto n.º 6 |
| Pila de vales | v7 ESC 0 y 5; v3 gancho, ESC 2 y 5 | La misma pieza en las cinco hojas: s01, s06, s09 (mitad ocre), s13 (marca roja), s14 (marca borrada), s15 (A.3) |
| Carpeta con el sello `APROBADO` | v7 ESC 0 y 3 | s01 → s04 → s14, junto al `ABSUELTO` (el final vuelve al inicio, biblia «Estructura») |
| Acta de Echenique y libro de la defensa | v7 ESC 6 | **Pasan a la hoja IV** (s11) |
| Mendiburu y la carta a Murrieta | v7 ESC 4 y 7; v3 ESC 1 («ya clavada») | s05 (hoja II) → s07 (hoja III) → s13 → acta en s15 |
| Elías | v7 ESC 0 y 3; v3 ESC 0, 3, 4, 7 | s01 → s04 (II) → s10, s11, s12 (IV) → s14, s15 (V): la pieza que más hojas cruza |
| Novoa y sus flechas | v7 ESC 3 | s04 (II) → brillan en s10 (IV): la cámara vuelve a la hoja II o la flecha cruza de hoja; lo decide Pantalla |
| Recorte *los consolidados* | v7 ESC 5 | s06 (II) → hilo rojo en s15 (V) |
| Hegan | v3 ESC 2 y 5 | s08 (III) → s14 (V) |
| Castilla | v7 ESC 1; v3 ESC 4 y 5 | s02 (I) → s11 (IV) → s14 (V) |
| Tarjeta `PRÓXIMO EPISODIO · EL LAVADO` y el último vale en negro | v7 ESC 7 | Salen. El último vale pasa a ser el de la Mesa de s08 |
| Medallón de Quiroz | arriba del corcho | No pasa de hoja: es constante |

### Conflictos de reparto

1. **Elías, cinco versiones.** (a) silueta `medallon-silueta-civil-1830-chistera` sin nombre (v7, gancho); (b)
   `E3:retratos/medallon-elias.png` **con banda** (animatic, `ELI1`); (c) medallón **sin banda** (v7, n.º 5): **no existe**; (d) foto
   del revés que gira en s10 (v3); (e) ocho gestos `CX:expresiones/v7/elias/`, seis de ellos con banda (`recursos_v5.md`), que la v3
   y `ep04_el-lavado.md` quieren reusar. También hay cuatro de ChatGPT v4 (`E3:chatgpt-v4/retratos/elias/`), que la auditoría manda
   rehacer. **Propuesta:** silueta sin nombre en s01; desde s04, una sola cara sin banda (lote D) para foto, acta y gestos; de los
   ocho gestos, solo los que no muestren la banda dentro del marco. [VERIFICAR] cuáles son los dos sin banda. La foto del revés sale:
   en el fusionado Elías tiene nombre desde s04 y el revés no tendría qué pagar en s10.
2. **Mendiburu, tres versiones.** (a) silueta de coronel con quepí (`E3:higgsfield/medallon-silueta-coronel.png`, la que dejó la v4
   por la licencia); (b) medallón de Courret (v7 y animatic); (c) «foto de Courret con `RETRATO DE HACIA 1879`» y ocho gestos v7 (v3).
   (b) y (c) son la misma cara. **Propuesta:** la cara de Courret con el rótulo de la v3 desde s05, y retirar la silueta de coronel.
   No se rehace para rejuvenecerla: sería una cara inventada. La licencia sigue [VERIFICAR].
3. **Echenique y Torrico.** La cara es la misma en las dos (medallón y gestos v7). Lo que cambia: la v3 les pegaba cadena y lentes
   en E4·6, que sale entera. La cadena y los lentes de la tabla D5 de la v7 (s05) quedan; no hay otro lugar para ellos. Joaquín
   Torrico (s15) es otra silueta: nunca la cara de su hermano.
4. **Novoa.** `E3:retratos/medallon-novoa.png` (silueta sin rasgos) y las cuatro siluetas v5 son coherentes. Las de ChatGPT v4 no se
   usan. Queda el aviso de «doble presentación de NOVOA» (`pendientes` §3).
5. **Las manos anónimas de s03 y los coroneles de s05.** Hoy son la misma figura (conflicto de s03, arriba): se cambian las manos.
6. **La pregunta: pizarrita de tiza (v7) o nota amarilla clavada (v3).** El eco de s14 necesita que la pregunta esté *en el corcho*
   («la pregunta queda contestada en el mismo papel donde se escribió»). Propuesta: nota amarilla en s01, con la letra de tiza de la
   v7 si Pantalla quiere conservar la pizarrita para las definiciones.
7. **Clay.** La v7 dice «silueta de Clay (testigo)»; el animatic usa su foto (`medallon-clay.png`, Commons). Hay retrato de dominio
   público: vale la foto (§5, «su cara si se conoce»). Hay que corregir la tabla de la v7.
8. **La Fuente.** Hay tres: `medallon-la-fuente.png`, `medallon-la-fuente-1825.png` (joven, del Ep. 2) y los gestos
   `la-fuente-1852-*`. Para 1852, los de 1852.
9. **La huida de s13.** La v3 hace salir del cuadro las fotos de Torrico, Echenique y Mendiburu. Choca con «nada se borra». Propuesta:
   que queden colgando de una chinche, torcidas, con su contorno claro detrás, el mismo gesto que la v3 usa para Echenique en s11.

---

## 4. Afirmación por escena (qué dice la imagen que la voz no dice)

| Escena | Afirmación (≤ 25 palabras) |
|---|---|
| s01 | El sello `APROBADO` de 1852 y la ley de 1857 se clavan en el mismo corcho: lo aprobado y lo restaurado son el mismo papel. |
| s02 | Los folios grises se vuelven ocre al lado del guano: el precio no salió del reclamo, salió de la riqueza nueva del Estado. |
| s03 | La plata chica se queda con el primer dueño y la carpeta engorda en otras manos: el que perdió y el que ganó son distintos. |
| s04 | El hueco del sello lo llena 948 500, y al lado queda el papel chico de Novoa: la diferencia se ve sin decirse. |
| s05 | Las dos cartas del mismo mariscal, lado a lado, se contradicen solas; el grabado muestra que en 1855 ya se burlaban en la calle. |
| s06 | Las dieciséis casillas caen sobre la misma pila de 24 millones: lo desviado es una parte del total, no otra cuenta aparte. |
| s07 | La misma foto que recibió las cartas de La Fuente es la que sale a Londres: el favor de Lima y el viaje van juntos. |
| s08 | El mismo papel de mil pesos pesa distinto en dos balanzas: lo que cambia es el mercado, no la suma escrita. |
| s09 | La mitad de la misma pila se va en ocre hacia Londres: lavar es mover el mismo papel, no emitir uno limpio. |
| s10 | El recorte y la flecha de castigo nacen juntos: el que habla queda preso y los denunciados quedan sin flecha. |
| s11 | Dos flechas a la misma altura, la cárcel y el ministerio: entre una y otra caben solo dos años y una guerra. |
| s12 | El recorte de 1853 y el libro de 1855, con la foto de Elías entre los dos: el que denuncia y el que cobra son el mismo. |
| s13 | Las fotos de los acusados quedan colgando y ninguna flecha de castigo las alcanza: encontrar el fraude no alcanzó a nadie. |
| s14 | La marca roja se borra de la pila bajo la ley de 1857: es la única vez que el corrector pierde. |
| s15 | Un hilo rojo une el renglón de González con *los consolidados*: los de 1852 siguen firmando en 1869. |

**Cuidado con lo que afirman las composiciones** (`arte-generativo-svg`, «La composición afirma»):

- **s08:** las dos balanzas se miden con la misma escala y el mismo cero. Si la del bono es más grande o está más cerca, afirma una
  ganancia mayor que 400 contra casi 1000.
- **s09:** la mitad en ocre es «cerca de la mitad», no el 46 %, que sigue con [VERIFICAR]. El trazo no puede pasar de 12 de los 24
  vales.
- **s15:** las dos pilas del A.3 van a la misma escala, con la cautela «estimado» al pie.
