# Pasada de fe del manuscrito v5 · Ep. 2 «Saqueo patriota» · 1 de diciembre de 2026

Otra pasada, de otro agente, sobre `guion-v5.md` (el autor ya dejó la suya en `revision_manuscrito_v5.md` y dijo, con razón, que no podía darse fe a sí mismo). Se leyó toda la voz y todo texto de pantalla escrito en el guion, se abrieron fuentes para lo que estaba de memoria y se corrigió directamente. **No se generó voz ni imagen, no se tocó nada fuera de esta carpeta y no se hizo commit.**

## 1. Resultado

**Doy fe de la voz y de los textos de pantalla del v5**, con las correcciones de abajo ya hechas: quedan cero altas y cero medias en lo que se dice y en lo que se escribe. **No doy fe todavía de tres imágenes** (el pabellón de los barcos de guerra británicos, la sala de «la bolsa» y la lista de precios), que siguen marcadas y no deben generarse como están descritas.

Lo que esa fe cubre y lo que no:

- **Cubre** que cada dato de la voz tiene página o fuente abierta, que las seis definiciones coinciden con un diccionario y que las cuentas dan.
- **No cubre** los 20 hitos de `linea.json` que siguen con `[VERIFICAR]`. Ninguno es una frase de la voz: son posiciones en el riel de cosas que el libro no fecha, conversiones a soles heredadas y recursos por buscar. Bloquean un render final, no la grabación.
- **No reemplaza** al lector en frío ni el visto bueno de Gerson.
- Dos límites de las fuentes, dichos: las fechas salen de **un solo libro**, del siglo XIX (Markham, 1892); y el diccionario se leyó en la edición impresa de 2014, porque el DLE en línea y la *Britannica* devolvieron error 403. Son suficientes para fechas de calendario y para definiciones generales; si alguien tiene a mano a Basadre, conviene un segundo cotejo, pero ya no hay motivo para frenar la toma.

## 2. Acta

**ACTA · `guion-v5.md` (voz de las diez escenas y textos de pantalla) · 1 de diciembre de 2026**
Frases de voz leídas: 176 · Altas: 4 · Medias: 6 · Bajas: 5 (las altas y las medias, corregidas)
Frase más larga de la voz: 25 palabras (ESC 7, el «entonces»). El mínimo de diez palabras no se aplica a la voz: manda `CLAUDE.md` §8, como en el v4.
Total después de la pasada: 2565 palabras de voz y 260,7 s de pausas escritas; la estimación de unos 18 minutos no cambia.

| # | Escala | Gravedad | Dónde | Decía | Vicio | Dice ahora | Tipo |
|---|---|---|---|---|---|---|---|
| 1 | 1 · Verdad | Alta | ESC 1, voz | Tres fechas con `<!-- VERIFICAR -->` (desembarco de 1820, proclamación de 1821, fin de la guerra en 1824) | Sin fuente abierta | Las mismas frases, ya con página: Markham 1892, pp. 245, 250 y 278–279. Se quitaron las marcas | Comprobable |
| 2 | 1 · Verdad | Alta | ESC 6, voz y pantalla | «debía pagarle al Estado un impuesto de la quinta parte antes de venderse»; `IMPUESTO: 1/5 PARA EL ESTADO` | La fuente no da la tasa de 1825, y otra fuente la contradice: en el Perú el quinto de la plata bajó al diezmo en 1736 | «Antes de venderse, debía pagarle un impuesto al Estado.»; `IMPUESTO A LA PLATA` y, chico, `PAGARLO ERA «QUINTAR»`; la parte que se desprende no se dibuja como un quinto | Comprobable |
| 3 | 1 · Verdad | Alta | `linea.json`, ESC 2 | Cochrane y la plata, en 1822 | El año era una suposición; fue en 1821 | 1821 (Markham, pp. 250–251: después de la proclamación y antes de la rendición del Callao, el 21 de septiembre de 1821) | Comprobable |
| 4 | 1 · Verdad | Alta | ESC 4, voz y pantalla | «pero debía las cien completas, y pagaba interés sobre las cien»; una llave une el 6 % con la barra de cien, «no con la de setenta y cinco» | Afirma una base de cálculo que la nota 25 no dice | «pero quedaba debiendo las cien completas, al seis por ciento»; el rótulo `6 % AL AÑO` cuelga de la barra de cien, «la contratada». La cuenta del 8 % queda en `fuentes.md`, fuera de la voz | Comprobable |
| 5 | 1 · Verdad | Media | ESC 1, voz y tira | «el virreinato: el gobierno del rey de España en el Perú» | No es lo que la palabra significa (DLE: «Distrito gobernado por un virrey») y borra al virrey, que la frase siguiente nombra | «el virreinato: el Perú gobernado por un virrey, en nombre del rey de España»; `VIRREINATO = TERRITORIO QUE GOBIERNA UN VIRREY EN NOMBRE DEL REY` | Comprobable |
| 6 | 1 · Verdad | Media | ESC 4, voz y tira | «usura: cobrar por un préstamo más de lo que la ley permite» | Definía por la ley; el DLE define por el exceso («Interés excesivo en un préstamo») | «usura: un interés excesivo, mayor que el que la ley permitía»; `USURA = INTERÉS EXCESIVO EN UN PRÉSTAMO` | Comprobable |
| 7 | 1 · Verdad | Media | ESC 6, voz | «La plata en bruto, la plata piña» | La piña no es plata en bruto: ya pasó por el beneficio (DLE, *piña*, acep. 6); lo que le falta es la barra y el sello | «La plata piña era la plata recién sacada del mineral, todavía sin sellar.» (frase aparte: una idea por frase) | Comprobable |
| 8 | 1 · Verdad | Media | ESC 1, voz | «el virrey Joaquín de la Pezuela, el último que vimos en el episodio anterior» | Al oído, «el último» se entiende como el último virrey; Quiroz lo llama «el penúltimo» (p. 120) | «…con quien cerró el episodio anterior» | Criterio |
| 9 | 6 · Campo | Media | ESC 2, tira | `SECUESTRO = EL ESTADO SE QUEDA CON LOS BIENES DE UN ENEMIGO POLÍTICO` | Faltaba el acto que la palabra nombra (DLE, *secuestrar*: «Embargar judicialmente algo») | `SECUESTRO = EL ESTADO EMBARGA LOS BIENES DE UN ENEMIGO Y SE QUEDA CON ELLOS` | Casa |
| 10 | 1 · Verdad | Media | ESC 4, imagen | Panorama «sin Parlamento ni torre del reloj»; «posteriores a 1834» | El Parlamento viejo existía (se quemó en 1834); lo que no existía era la torre del reloj (1859) ni el Tower Bridge (1894) | «el puente viejo de Londres (el medieval, ya sin casas encima) y la cúpula de San Pablo; sin la torre del reloj del Parlamento (1859) ni el Tower Bridge (1894)» | Comprobable |
| 11 | 4 · Oración | Baja | ESC 1, voz | «Pero proclamarla no era ganarla» | Compartía molde con la tesis («no desapareció: se volvió deuda»); lo señaló el autor | «Pero faltaba ganarla: la guerra duró…» | Criterio |
| 12 | 5 · Palabra | Baja | ESC 4, «Cambio» y resumen | «cobraba sobre cien», «cobra sobre 100» | Arrastraban la inferencia del n.º 4 | «dejaba una deuda de cien» | Casa |
| 13 | 6 · Campo | Baja | ESC 6, ids | `caja-impuesto-quinta-parte`, `quinta-parte-punteada` | El nombre de la pieza afirmaba la tasa | `caja-impuesto-plata`, `impuesto-punteado` (guion y `linea.json`) | Casa |

Bajas que **se dejan**, y por qué: «Falta ver qué pasó con los que perdieron algo» y «El contrabando funcionaba así» solo anuncian, pero en la voz son señales de estructura (`CLAUDE.md` §8). «Usura» suena en el gancho antes de definirse en la ESC 4: en un gancho de 40 s es un riesgo aceptado, y el recorte del periódico vuelve con la definición.

**Vicio que más se repitió:** la definición dicha de memoria, que queda parecida a la del diccionario y no igual. Regla: la definición que va a pantalla se copia con el diccionario abierto, y si se acorta, se acorta desde ahí.

**Qué se verificó y cómo.** Fechas: en el texto completo de Markham (Internet Archive), con la página del encabezado impreso. Definiciones: DLE, 23.ª ed. (2014), y *Diccionario de americanismos* (ASALE, 2010) para *prefecto*, que el DLE no trae con el sentido peruano. El quinto: K. W. Brown, «Quinto Real», *Encyclopedia of Latin American History and Culture*. Banderas y Londres: artículos de enciclopedia con sus notas (lista en `fuentes.md`). Citas de Quiroz tocadas: releídas en el libro del repositorio (p. 129, n. 2; p. 134; p. 138, n. 25; p. 545). Las cuentas: 6 ÷ 75 = 0,08; 1849 − 1826 = 23. **Qué no se verificó:** Vizcarra (no está en el repositorio), las conversiones a soles y todo lo que sigue en la lista de abajo.

## 3. Las siete pendientes del autor, una por una

| Pendiente | Cómo quedó |
|---|---|
| Alta · desembarco de 1820 | **Cerrada.** Markham, p. 245: la expedición fondea en Paracas el 7 de septiembre y empieza a desembarcar el 8; San Martín baja el 12. La voz dice solo el año |
| Alta · proclamación de 1821 | **Cerrada.** Markham, p. 250: entra en Lima el 9 de julio; la independencia se proclama el 28 de julio de 1821 |
| Alta · fin de la guerra | **Cerrada.** Markham, pp. 278–279: Ayacucho, 9 de diciembre de 1824; «It ended the war». El Callao capitula en enero de 1826 (p. 283, que da el 19; otras fuentes, el 22 o el 23): el guion no dice el día y así debe seguir |
| (pedida aparte) Pezuela depuesto | **Cerrada.** Markham, p. 248: Aznapuquio, 29 de enero de 1821. Va en `linea.json`; la voz dice solo el año |
| Media · las seis definiciones | **Cerrada.** Tres se sostienen (*erario*, *secuestro*, *prefecto*) y tres se reescribieron (*virreinato*, *usura*, *plata piña*). De paso se cerraron *peculado*, *litis* y *acreedor* |
| Media · «interés sobre las cien» | **Reescrita:** la voz dice solo lo que dice la nota 25 |
| Media · «más de veinte años» | **Se sostiene:** 1826 y 1849 tienen página (V, pp. 11 y 26); son 23 años |
| Media · la quinta parte en 1825 | **Reescrita:** ni el edicto de 1824 ni la p. 545 dan la tasa, y Brown la contradice |

## 4. Los `[VERIFICAR]` de `linea.json`: de 30 a 20

`python3 -I linea_comprobar.py`: 137 hitos, 10 mascotas, 20 hitos con `[VERIFICAR]`; anclas, orden, fuentes y escalones, sin errores.

**Cerrados (10):** `h-san-martin-1820` (ahora 1820-09-08), `h-la-serna-1821` (1821-01-29), `h-proclamacion-1821`, `h-guerra-1820-1824`, `h-monteagudo-fuera` (Markham, p. 255: el pueblo de Lima pidió su destitución y Torre Tagle cedió), `h-bolivar` (San Martín renuncia el 20 de septiembre de 1822 y zarpa; Bolívar desembarca en el Callao el 1 de septiembre de 1823), `h-usura`, `h-plata-pina` (con ancla nueva), `h-guerra-bolivia` (1841: Markham, pp. 333–334, y Q, p. 158) y `h-peculado`. Además, `h-cochrane` cambió de año (1821) y solo conserva la marca por el retrato.

**Siguen marcados (20)**, por clase:

- *El libro no da la fecha y no se encontró otra fuente* (9): `h-prestamos-del-rey`, `h-reclamos-7`, `h-haciendas`, `h-premiados`, `h-echenique`, `h-plata-iglesias`, `h-sucre`, `h-la-fuente-prefecto`, `h-aduaneros`. Propuesta: no buscar una fecha que quizá no exista; dibujarlos como **barra de duración punteada** o sin marca de año, y entonces la marca se puede quitar.
- *Heredados del v3* (5): `h-witt-1825` (el «Mersey»), `h-pickett-1841` (el precio por tonelada), `h-vizcarra` y `h-doble` (conversiones a soles), `h-intereses` (25 % perdonado según Vizcarra, «recalculados a 65 por ciento» según Quiroz).
- *Fecha aproximada con motivo* (2): `h-vidal` (el libro no fecha el ofrecimiento) y `h-la-mar-1827` (año de su elección, no de la devolución).
- *Imagen* (3): `h-ricketts` (el color del pabellón de guerra británico), `h-bolsa-1825` (cómo se publicaban los precios) y `h-cochrane` (retrato y licencia).
- *Traducción* (1): `h-abogado-1823`. La voz dice «un abogado de la Corona británica», que no traduce el cargo; la marca solo cuida que la pantalla no escriba «Procurador General» sin fuente.

## 5. Banderas y Londres, para generar las imágenes

La tabla completa, con el diseño de cada bandera, está en `planos_v5.md`, sección 3.1, y las fuentes en `fuentes.md`, «Pasada de fe del guion v5». En corto:

- **Perú:** cuatro banderas en cinco años. 21 de octubre de 1820, en cuatro campos por diagonales, blancos y encarnados, con el sol sobre sierras; 15 de marzo de 1822, franja blanca horizontal entre dos encarnadas, con sol; mediados de 1822, tres franjas verticales con sol; 25 de febrero de 1825, verticales con el escudo, y la mercante sin escudo.
- **España:** la roja y amarilla de 1785 con escudo para la guerra; desde 1793 también en castillos de la costa (vale para el Real Felipe).
- **Reino Unido:** mercantes, pabellón rojo. De guerra, rojo, blanco o azul según la escuadra, hasta 1864: **cuál llevaban en el Pacífico sigue abierto**, y por eso la tabla de banderas pide dibujarlo recogido o de canto.
- **Chile:** la estrella solitaria, de octubre de 1817. Abierto si la escuadra de la expedición llevaba esa.
- **Francia:** blanca hasta 1830. **Estados Unidos:** 24 estrellas desde julio de 1822.
- **La City hacia 1822–1825:** el puente viejo de piedra, sin casas (el nuevo se abre en 1831); San Pablo; el Royal Exchange de 1669 (se quema en 1838). Sin torre del reloj (1859), sin Tower Bridge (1894), sin ferrocarril. **Abierto:** los bonos extranjeros no se negociaban en el Royal Exchange sino en la bolsa de Capel Court; el plano 5.6 queda rotulado `LA CITY DE LONDRES, 1825` hasta tener fuente de esa sala y de la lista de precios.

## 6. Qué se puede apretar sin perder mecanismo

El v5 mide unos 18:08. Ninguno de los seis mecanismos tiene una frase de más: cada paso tiene su imagen. Lo que sí se puede soltar, en este orden, suma **entre 45 y 55 segundos** y deja el episodio cerca de los 17:15. **No se aplicó nada**: son decisiones de Gerson.

| # | Qué | Dónde | Ahorro | Qué se pierde |
|---|---|---|---|---|
| 1 | Bajar a 4–4,5 s las pausas de 5 y 6 s que no son un viaje (las actas de Monteagudo, Bolívar, Quirós y los comisionados; las vistas de tramo). Se conservan enteros los 6 s del muelle de noche y los 5 s del arco de Quirós | ESC 1, 2, 3, 6, 8, 9 | ≈ 15 s | Nada que enseñe; un acta se lee en 4 s si no lleva más de cuatro campos |
| 2 | La frase de Sucre («Para Quiroz, Bolívar y su mariscal Sucre formaron a la primera generación de caudillos andinos…») y su hilo a La Serna | ESC 3 | ≈ 9 s | Un nombre que no vuelve en el episodio. La idea (el abuso se vuelve costumbre) la dice mejor el cierre: «tapar el saqueo con más deuda pública» |
| 3 | El párrafo de Vizcarra («unos cinco millones y medio de pesos… La mayor parte llegó como adelantos») | ESC 8 | ≈ 10 s | Una cifra. El «entonces» que sigue dice lo mismo sin número. **Mejor este recorte que el de «Son doce al año»**, que propone D7: el doce contra el seis es mecanismo |
| 4 | «Los contratos de los comisionados se criticaron después, por la sospecha de que ellos mismos se habían beneficiado con el canje.» | ESC 9 | ≈ 9 s | Repite como sospecha lo que la voz ya contó como hecho con página (el premio no revelado y la comisión). El sello cae igual |
| 5 | «Lo llamaron un mal mayor, porque allí los pleitos eran lentos y muy caros.» | ESC 9 | ≈ 6 s | Color. Queda «vieron un solo remedio: un juicio en Inglaterra», y el sello dice el resto |
| 6 | «La de adentro venía de lejos.» y medio segundo de la pausa de Echenique | ESC 1 y 2 | ≈ 3 s | Nada |

Las ESC 5 y 7 no se tocan: conservan su toma, y un recorte ahí obliga a regrabar. Bajar de 17 minutos ya pide sacar un mecanismo entero (el candidato sería la comisión pedida a Gibbs, ESC 9), y no lo recomiendo: es el más concreto del final.

## 7. Qué queda abierto

**Para Gerson**

1. Las ocho dudas del autor (D1 a D8) siguen en pie, salvo **D1**, que queda resuelta: las tres fechas se quedan en la voz, con su página.
2. Sobre **D4** (el orden de los sellos): coincido con poner los sellos en orden de años. El zigzag 1826 → 1849 → 1831 → 1843 → 1827 es el único lugar donde la voz contradice la regla que el episodio enseña («a la derecha es después»).
3. Los recortes de la sección 6.

**Hallazgos que salen de este encargo**

4. **Ep. 1, el quinto.** Su guion v4 dice «De cada cinco partes, una era para el rey» para el siglo XVIII. Según Brown, en el Perú eso vale hasta 1736; después, la plata pagaba el diezmo. Hay que cotejarlo con Q, p. 92, antes de grabar ese episodio. No se tocó.
5. **El precio al público.** Un artículo que no se pudo abrir (Mathew, 1970) dice que los bonos de 1822 salieron al público a 88 y que el millón doscientas mil se colocó en dos partes (1822 y 1824). No contradice a Quiroz, pero conviene leerlo antes de afirmar algo más sobre el precio del bono.
6. `pendientes_reparto_v5.md` («Fechas para el riel») todavía dice «30 hitos»: ahora son 20. `revision_manuscrito_v5.md` no se editó: es el acta del autor.

**Para el paso de código** (sin cambio): lo que lista el autor en su sección 6.

## 8. Archivos tocados

| Archivo | Qué cambió |
|---|---|
| `guion-v5.md` | Siete frases de voz (ESC 1, 4 y 6; la del impuesto se partió en dos), cuatro tiras, los pasos de imagen del bono y del contrabando, el panorama de Londres, las filas afectadas de las tablas «Línea», los párrafos «Fuente» de las ESC 1, 4, 6, 7 y 9, y el conteo de palabras (2565). Ya no queda ningún `<!-- VERIFICAR -->` en la voz |
| `linea.json` | Diez `verificar` cerrados, tres fechas afinadas, un ancla nueva, dos piezas renombradas, fuentes con página |
| `tomas_v5.md` | Las seis frases cambiadas; la ESC 6 pasa a 20 frases (9 nuevas o cambiadas); 2565 palabras, 960 en frases nuevas; la advertencia sobre las fechas, levantada |
| `planos_v5.md` | Planos 1.3, 4.6, 6.4 y 6.5; cuidados de N16, N17 y N19; la tabla de banderas, con diseño cotejado y lo que sigue abierto |
| `fuentes.md` | Sección nueva, «Pasada de fe del guion v5»: Markham con sus páginas, el diccionario entrada por entrada, las tres inferencias con su cuenta, banderas y Londres con URL; y el estado de la tabla del marco |
| `revision_manuscrito_v5_fe.md` | Este archivo |

No se actualizó `roadmap/roadmap.json` (fuera del encargo): queda para quien integre el paso 2c, igual que lo dejó el autor.
