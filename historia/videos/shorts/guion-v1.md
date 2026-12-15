# Guion v1 de los 9 shorts (manuscrito)

Base: `gancho_youtube_2026-12-11.md` (agente de YouTube). Este documento corrige esa propuesta, fija la voz (ids del banco, sin cambiar palabras salvo las [NUEVA]), el plano de pantalla (piezas de `src/shorts/piezas.tsx`) y el sonido. Un agente no oye: música y entradas marcadas como «inferido, no oído»; la duración se cuenta con los tiempos del banco (`banco_tomas.json`) y 2,6 palabras/s para las [NUEVA].

| Short | Episodio | Duración estimada | Frases nuevas | Palabra clave | Pieza propia |
|---|---|---|---|---|---|
| sh01 | Prólogo | 45,0 s | 1 | 0 / NI UNA | serie (PIEZA NUEVA) |
| sh02 | Prólogo | 44,4 s | 0 | INAGOTABLE | ninguna (todo del catálogo) |
| sh03 | Ep. 1 | 51,3 s | 0 | PERDIÓ | sello (PIEZA NUEVA, también usada en otros) |
| sh04 | Ep. 1 | 45,0 s | 0 | PREMIO | ninguna |
| sh05 | Ep. 1 | 50,9 s | 1 | NO LEGAL (sello) | camino y sello (PIEZAS NUEVAS) |
| sh06 | Ep. 1 | 57,5 s | 0 | 2,0 M | ninguna (barras) |
| sh07 | Ep. 2 | 51,7 s | 0 | 75 | sello |
| sh08 | Ep. 2 | 44,7 s | 1 | SIN PAGAR NADA | sello |
| sh09 | Ep. 2 | 47,4 s | 0 | 25 → ≈ 5 | ninguna |

Total: 9 shorts, 438,0 s; 3 frases [NUEVA]; 3 [PIEZA NUEVA] (serie, sello, camino).

**Convenciones.** Voz desde 0,3 s; cola de tarjeta final 1,5 s sin voz (incluida en la duración); pausa por defecto 0,4 s salvo respiros marcados; una pieza entra en su palabra o hasta 0,5 s después; ≤ 2 rótulos nuevos a la vez, ≤ 4 encendidos; rojo solo corrector y culpa (sellos en tinta negra sobre parche de papel); una palabra clave quieta por short. Las pistas `s00-tajadas` (33,6 s), `s03-pais-nuevo` (39,1) y `s06-la-deuda` (34,8) son más cortas que cualquier short y no se usan; `s06-puente` (40 s) tampoco alcanza.

## Qué se cambió de la propuesta de YouTube, y por qué

- **ep1·s00·f2 y f3 «de toma vieja».** Contrastado con `videos/005-la-plata-y-el-mercurio/voz_palabras.json`: tienen el texto v6.2 vigente y los tiempos del banco. Se usan, marcado [CONFIRMAR TOMA] por si Gerson regraba la escena s00 (plan B: recortar de la toma nueva, mismo texto).
- **Gasto 3 500 000.** En pantalla va 3,4 M (cuadro 1.2, p. 125); la voz dice «unos tres millones y medio».
- **sh01 (Prólogo).** El sujeto «publicó/calculó» no tenía nombre: se agrega una [NUEVA] pregunta y `prologo·s00·f3`. La serie por década sí está en fuentes (cuadros A.4/A.6).
- **sh02.** «Piscina» sin nadador y «Según Cueto» sin presentar: se rehace con s00·f4 + s01 f0–f8 + s02 f0, f3, f5, f6, con respiro de 2,2 s tras la muerte.
- **sh03.** Sin [NUEVA]; el sello ACUSADO solo cae cuando la voz lo afirma; el «y perdió» queda en su hueco natural de 0,68 s.
- **sh04.** Dos «Entonces» seguidos y «recuperarlo desde abajo / comprar al juez» sin presentar: se cierra en s02·f11 y se suman f9 y f10 («premio» como palabra clave).
- **sh05.** «Piña» sin definir: [NUEVA] de definición; no se usa f12 (décima) ni se pinta 1/5.
- **sh06.** «Esa década» sin referente: se agrega ep1·s09·f3.
- **sh07.** «Nulo» seguido de «dejó de pagar» sugería causa (G9): se cierra con ep2·s05·f5; título «Prometió devolver 100 y recibió 75».
- **sh08.** La [NUEVA] «Así se llevaban la plata del Perú…» generalizaba: ahora es una pregunta y la cautela «según Quiroz, una parte» va dicha en voz; cierre en f14.
- **sh09.** s08·f1 tenía sujeto ambiguo: se usa f2 (consignatario) después del gancho f8.

## sh01 · Ninguna época de corrupción baja (Prólogo)

**La idea.** Una pregunta que el espectador no sabe contestar («¿cuántas épocas de corrupción baja?»), un historiador con nombre que la respondió con cuentas, y la respuesta más dura posible: cero. El dato más fuerte («ni una») se deja quieto en silencio; después, la cautela del autor (son estimados) para que el cero no se lea como sentencia.

**Duración:** 45,0 s (voz desde 0,3 s; cola de tarjeta final 1,5 s). **Palabra clave:** 0 / NI UNA. **Frases nuevas:** 1.

**Cama musical:** `s04-capas` entra en el segundo 0 de la pista (dura 71.1 s; alcanza hasta 45,0 s). Las capas entran de a una: acumula, como las décadas que Quiroz fue sumando. Corte de música a 0 en «ni una» (SILENCIO 1,6 s) y vuelve con fundido de 0,6 s en la cita de los estimados. Inferido, no oído.

| # | Voz (id o [NUEVA]) | t (s) | Pausa después | Plano | Beats | Rótulos | Sonido |
|---|---|---|---|---|---|---|---|
| 1 | **[NUEVA]** «¿Cuántas épocas de corrupción baja tuvo el Perú?» [serious][calm] | 0,3–3,4 | 0,5 s | portada {sobre:"PRÓLOGO · HISTORIA DE LA CORRUPCIÓN EN EL PERÚ", texto:"¿Cuántas épocas de corrupción BAJA?", acento:"BAJA"}. Entrada: corte. | acento «BAJA» en la palabra «baja» | sin rótulo nuevo (el texto de la portada es la pregunta) | nada: la cama entra bajo la pregunta |
| 2 | `prologo·s00·f3` «Esa cuenta la hizo un historiador limeño.» | 3,9–5,8 | 0,4 s | persona {nombre:"Alfonso W. Quiroz", cargo:"Historiador", anios:"1956–2013", rotulo:"QUIROZ · LIMA", nota:null}; sin cara. Entrada: empuje desde la portada. | nombre: «historiador» | QUIROZ · LIMA, 1956–2013 | sfx hoja al entrar la ficha (separa la pregunta de la respuesta) |
| 3 | `prologo·s07·f4` «En el año dos mil publicó un ensayo con una pregunta en el título: ¿es factible su estudio?» | 6,2–11,2 | 0,4 s | cita {texto:"Historia de la corrupción en el Perú: ¿es factible su estudio?", fuente:"Quiroz, ensayo del año 2000 · Prólogo, p. 23", subrayado:"¿es factible su estudio?"}. Entrada: corte. | subraya: «factible» | AÑO 2000 · ENSAYO | - |
| 4 | `prologo·s07·f6` «Ese mismo año cayó el régimen de Fujimori y Montesinos, y dejó abundantes pruebas.» | 11,6–16,3 | 0,4 s | ficha {lineas:["LIMA","NOVIEMBRE 2000","CAE EL RÉGIMEN DE FUJIMORI Y MONTESINOS"], nota:"«abundantes fuentes históricas» · prefacio, p. 32"}. Entrada: corte. | línea 3: «cayó» | NOV. 2000 · CAE EL RÉGIMEN | sfx carpeta (el material que quedó) |
| 5 | `prologo·s07·f7` «Con todo ese material calculó la corrupción del Perú década por década, desde la colonia hasta el año dos mil.» | 16,7–22,6 | 0,4 s | linea {hitos:[{anio:"COLONIA",texto:"fin del virreinato"},{anio:"1820",texto:"primera década"},{anio:"2000",texto:"última"}], escala:0}. Entrada: empuje. | h0 «colonia», h1 «década», h2 «dos mil» | COLONIA → 2000 | - |
| 6 | `prologo·s07·f8` «Halló épocas de corrupción moderada, alta y muy alta.» | 23,0–26,6 | 0,4 s | cadena {titulo:"NIVELES DE CORRUPCIÓN · p. 554", pasos:["MODERADA","ALTA","MUY ALTA"], ultimo_rojo:false}. Entrada: corte. | p0 «moderada», p1 «alta», p2 «muy alta» | sin rótulo nuevo (los pasos son el rótulo) | tic por paso (3 tics, el recorrido) |
| 7 | `prologo·s07·f9` «Ninguna de corrupción baja.» | 27,0–28,4 | 1,0 s | cadena igual, sin cambio; el espacio de un cuarto paso queda vacío a la derecha (sin dibujar). | - | - | - |
| 8 | `prologo·s07·f10` «Ni una, en toda la historia que estudió.» | 29,4–31,9 | 1,6 s | palabra {texto:"0", sub:"ÉPOCAS DE CORRUPCIÓN BAJA · p. 554", color:"tinta"}. Entrada: iris desde el último paso. UNA palabra clave quieta del short. | texto: «ni una» | BAJA · NO SE DETECTÓ (P. 554) | [SILENCIO 1,6 s] justo después de la frase; un solo sfx sello (1,04 s) al fijarse el 0 |
| 9 | `prologo·s07·f15` «Él mismo presentó esas cifras como estimados preliminares, sujetos a revisión.» | 33,5–37,7 | 0,4 s | cita {texto:"Estos cálculos son estimados preliminares, obviamente sujetos a revisión y a errores de subestimación o sobrestimación", fuente:"Quiroz · Introducción, p. 57", subrayado:"estimados preliminares"}; subrayado en rojo corrector. Entrada: corte. | subraya: «preliminares» | ESTIMADOS PRELIMINARES | la música vuelve con fundido de 0,6 s |
| 10 | `prologo·s07·f17` «Los gobiernos cambiaban y la corrupción subía o retrocedía, pero nunca llegó a niveles bajos.» | 38,1–43,5 | fin (cola) | serie [PIEZA NUEVA] {titulo:"CORRUPCIÓN COMO % DEL PBI, POR DÉCADA", puntos:[6.1,4.3,4.2,4.3,3.5,4.6,5.0,2.2,1.0,1.1,3.8,3.1,3.3,3.6,3.7,4.9,3.9,4.5], desde:1820, banda_baja:{etiqueta:"BAJA", rango:"menos de 1 %"}, fuente:"Quiroz, cuadros A.4 y A.6, pp. 548 y 550"}. Los puntos suben y bajan; la banda BAJA queda punteada y vacía. Entrada: empuje. | puntos se dibujan por década al compás de la voz; banda vacía en «nunca» | BAJA · VACÍA | sfx tic por 3 puntos (no por los 18) |
| tarjeta | (sin voz) | 43,5–45,0 | - | final {serie:"Historia de la corrupción en el Perú", episodio:"Prólogo", titulo:"Ninguna época de corrupción baja", minuto:"4:49", capitulos:[...], actual:"Ninguna época de corrupción baja"}. Entrada: iris. | - | MÍNIMO: capítulo y minuto | sfx nota-final (5,04 s) bajo, o la cama sola |

**Suma:** 3,1 + 1,9 + 5,0 + 4,7 + 5,9 + 3,6 + 1,4 + 2,5 + 4,2 + 5,4 = 37,7 s de voz; pausas entre frases 5,5 s; inicio 0,3 s; cola 1,5 s. Total 45,0 s.

**El giro.** «Ni una»: la pregunta del inicio tiene una respuesta, y es cero.

**El cierre.** La serie termina con la banda BAJA vacía y la portada de la pregunta vuelve sin voz en los últimos 0,5 s (bucle); luego tarjeta final «Ninguna época de corrupción baja», 4:49 del largo.

**Fuentes de lo que se ve:**

- Quiroz nació en Lima, 1956–2013: Prólogo (Cueto) p. 15; Contreras 2013, p. 212.
- Título del ensayo del año 2000 («Historia de la corrupción en el Perú: ¿es factible su estudio?»): Prólogo p. 23; homenaje a Denegri, PUCP 2000, pp. 684–690
- Caída del régimen en noviembre de 2000 y «abundantes fuentes históricas»: prefacio, p. 32
- Niveles moderada/alta/muy alta y «no se detectaron evidencias de periodos de corrupción baja o muy baja»: apéndice, p. 554
- «No ha habido ningún periodo o ciclo histórico de poca o baja corrupción»: epílogo, p. 532 (no se muestra en pantalla; respaldo)
- Estimados preliminares: Introducción, p. 57
- Serie 1820–1990 en % del PBI por década: cuadros A.4 (p. 548) y A.6 (p. 550), cotejada con Cuadros_estadisticos.md. El umbral «menos de 1 %» de la banda BAJA es nuestro: p. 554 llama moderada a «1 o 2 por ciento del PBI»; por eso el rótulo cita p. 554 y no inventa cifra de umbral [VERIFICAR con Gerson si prefiere sin rango].

## sh02 · Los días extra (Prólogo)

**La idea.** Un hombre que se muere corrige las pruebas de su libro. El short no explica el libro: cuenta ese momento (Nueva York, los médicos, el hijo) y deja que la muerte llegue sin música. El nombre se dice al final, y la única palabra que lo describe es la que lo cierra.

**Duración:** 44,4 s (voz desde 0,3 s; cola de tarjeta final 1,5 s). **Palabra clave:** INAGOTABLE. **Frases nuevas:** 0.

**Cama musical:** `s03-epoca` entra en el segundo 0 de la pista (dura 52.3 s; alcanza hasta 44,4 s). Colchón sostenido y quieto: no empuja la emoción. Baja otros 4 dB en la ficha de los médicos. [SILENCIO 2,2 s] tras «Murió en enero de dos mil trece»; la música vuelve con fundido largo (1,0 s) en «El libro salió en mayo». Inferido, no oído.

| # | Voz (id o [NUEVA]) | t (s) | Pausa después | Plano | Beats | Rótulos | Sonido |
|---|---|---|---|---|---|---|---|
| 1 | `prologo·s00·f4` «Y no llegó a ver su libro en español.» | 0,3–1,9 | 0,5 s | persona {nombre:"Alfonso W. Quiroz", cargo:"Historiador", anios:"1956–2013", rotulo:"QUIROZ", nota:null}; sin cara. Entrada: corte. | nombre: «libro» | LIBRO EN ESPAÑOL · 2013 | sfx hoja (el libro como objeto) |
| 2 | `prologo·s01·f0` «Nueva York.» | 2,4–3,1 | 0,3 s | ficha {lineas:["NUEVA YORK"], nota:"Quiroz, hospital Memorial Sloan-Kettering"}. Entrada: corte. | línea 1: «Nueva York» | NUEVA YORK | - |
| 3 | `prologo·s01·f1` «Ese historiador revisa con minuciosidad las pruebas de imprenta.» | 3,4–6,7 | 0,4 s | ficha igual (se suma la línea «PRUEBAS DE IMPRENTA»). Entrada: - | línea 2: «pruebas» | PRUEBAS DE IMPRENTA | sfx lápiz (corregir) |
| 4 | `prologo·s01·f2` «Es la traducción al español de su último libro.» | 7,1–9,4 | 0,4 s | ficha igual (línea 3 «TRADUCCIÓN AL ESPAÑOL»). | línea 3: «traducción» | TRADUCCIÓN AL ESPAÑOL | - |
| 5 | `prologo·s01·f3` «No le queda mucho tiempo, y lo sabe.» | 9,8–11,9 | 0,5 s | ficha se atenúa 40 %; sin rótulo nuevo. | - | - | - |
| 6 | `prologo·s01·f4` «En los agradecimientos menciona a sus médicos, que alargaron esos días para que pudiera terminar el trabajo.» | 12,4–18,0 | 0,4 s | cita {texto:"A mis médicos del hospital Memorial Sloan-Kettering les agradezco inmensamente el alargar estos días para poder completar la tarea.", fuente:"Quiroz · Agradecimientos, p. 35", subrayado:"alargar estos días"}. Entrada: empuje. | subraya: «alargaron» | AGRADECIMIENTOS · P. 35 | - |
| 7 | `prologo·s01·f5` «Unas líneas más abajo celebra el nacimiento de su hijo.» | 18,4–21,3 | 0,6 s | la cita se queda; se suma ficha {lineas:["AGRADECIMIENTOS"], nota:"unas líneas más abajo: el nacimiento de su hijo"}. | línea: «hijo» | NACE SU HIJO | - |
| 8 | `prologo·s01·f6` «Murió en enero de dos mil trece.» | 21,9–23,5 | 2,2 s | cifra {de:"ENERO", a:"2013", prefijo:"", sufijo:"", etiqueta:"MURIÓ", sub:"2 de enero de 2013", color:"tinta", fuente:"nota de los editores; Histórica XXXVII.1", size:"grande"}. Fondo oscuro. Entrada: corte. | cuenta: «enero de dos mil trece» | MURIÓ · ENERO 2013 | [SILENCIO 2,2 s] sobre fondo negro con la cifra quieta: la voz se calla y la música se retira (DIRECCION §2.8) |
| 9 | `prologo·s01·f7` «El libro salió en mayo.» | 25,7–26,9 | 0,4 s | linea {hitos:[{anio:"ENERO 2013",texto:"muere"},{anio:"MAYO 2013",texto:"sale el libro"}], escala:0}. Entrada: empuje. | h1: «mayo» | MAYO 2013 · SALE EL LIBRO | sfx hoja al salir el libro; la música vuelve aquí |
| 10 | `prologo·s01·f8` «Estos videos son sobre ese hombre, y sobre lo que encontró.» | 27,3–30,6 | 0,4 s | persona igual a la del inicio (bucle visual), sin nota. | nombre: «ese hombre» | - | - |
| 11 | `prologo·s02·f0` «Se llamaba Alfonso Quiroz Norris.» | 31,0–33,4 | 0,4 s | persona {nombre:"Alfonso Quiroz Norris", cargo:"Historiador peruano", anios:"1956–2013", rotulo:"QUIROZ NORRIS"}. | nombre: «Quiroz» | ALFONSO QUIROZ NORRIS | - |
| 12 | `prologo·s02·f3` «El prólogo de ese libro lo escribió Marcos Cueto, historiador y amigo suyo desde los quince años.» | 33,8–39,0 | 0,4 s | ficha {lineas:["MARCOS CUETO","PRÓLOGO DEL LIBRO"], nota:"amigo suyo desde poco antes de cumplir 16 años · p. 15"}. | línea 1: «Marcos Cueto» | MARCOS CUETO · PRÓLOGO | - |
| 13 | `prologo·s02·f5` «Para describirlo le basta una palabra:» | 39,4–41,6 | 0,5 s | la ficha se atenúa; fondo vuelve a tinta lisa. | - | - | - |
| 14 | `prologo·s02·f6` «inagotable.» | 42,1–42,9 | fin (cola) | palabra {texto:"INAGOTABLE", sub:"Marcos Cueto · Prólogo, p. 15", color:"papel"}. Entrada: iris. UNA palabra clave quieta; se sostiene 2 s en la cola. | texto: «inagotable» | INAGOTABLE | sfx nota-final (5,04 s, bajo) en la cola; sin otro efecto |
| tarjeta | (sin voz) | 42,9–44,4 | - | final {serie:"Historia de la corrupción en el Perú", episodio:"Prólogo", titulo:"Inagotable", minuto:"1:00", capitulos:[...], actual:"Inagotable"}. Entrada: iris. | - | MÍNIMO: capítulo y minuto | sfx nota-final (5,04 s) bajo, o la cama sola |

**Suma:** 1,6 + 0,7 + 3,3 + 2,3 + 2,2 + 5,5 + 2,9 + 1,6 + 1,3 + 3,3 + 2,4 + 5,2 + 2,2 + 0,8 = 35,2 s de voz; pausas entre frases 7,4 s; inicio 0,3 s; cola 1,5 s. Total 44,4 s.

**El giro.** La voz dice «Murió en enero de dos mil trece» y se calla; la pantalla se queda con la fecha, y el libro llega después.

**El cierre.** El nombre completo recién llega al final y se cierra con la palabra de Cueto; tarjeta final «Inagotable» (1:00 del largo) como bucle al nombre del inicio.

**Fuentes de lo que se ve:**

- Médicos y «alargar estos días»: Agradecimientos, p. 35 (textual)
- Nacimiento del hijo, «unas líneas más abajo»: Agradecimientos, p. 35 [VERIFICAR la frase exacta; la voz lo dice como paráfrasis]
- Fecha de muerte (2 de enero de 2013) y primera edición en mayo de 2013: nota de los editores; Histórica XXXVII.1; El Comercio 2019
- Cueto amigo desde poco antes de cumplir 16 años; «encarnó como nadie un adjetivo: inagotable»: Prólogo, p. 15
- Nueva York, Memorial Sloan-Kettering: Agradecimientos, p. 35

## sh03 · El que denunció el fraude fue el acusado (Ep. 1)

**La idea.** Un funcionario descubre fraudes y termina acusado de ellos. Se abre con el final de la historia (el acusado es él), se cuenta con la versión de Ulloa dicha como versión de Ulloa, y se cierra con la frase de Quiroz: «y perdió». La pregunta final lleva al largo.

**Duración:** 51,3 s (voz desde 0,3 s; cola de tarjeta final 1,5 s). **Palabra clave:** PERDIÓ. **Frases nuevas:** 0.

**Cama musical:** `s05-aprender-a-medir` entra en el segundo 30 de la pista (dura 91.0 s; alcanza hasta 81,3 s). Pulso calmo y constante, ~2 notas/s: sobrio, sin música de «misterio». Se retira en «y perdió» ([SILENCIO 2 s] confirmado por Gerson en el Ep. 1) y vuelve con una nota sola en la pregunta final. Inferido, no oído.

| # | Voz (id o [NUEVA]) | t (s) | Pausa después | Plano | Beats | Rótulos | Sonido |
|---|---|---|---|---|---|---|---|
| 1 | `ep1·s00·f2` «Intenta castigar a los responsables y, en menos de seis años, el acusado es él.» | 0,3–5,4 | 0,5 s | persona {nombre:"Antonio de Ulloa", cargo:"Gobernador de Huancavelica", anios:null, rotulo:"ULLOA", nota:null}; sin cara. Entrada: corte. | nombre: «acusado» (el sello cae al decir «es él») | ULLOA · HUANCAVELICA | - |
| 2 | `ep1·s00·f0` «Huancavelica, mil setecientos cincuenta y ocho.» | 5,9–8,8 | 0,3 s | ficha {lineas:["HUANCAVELICA","1758"], nota:null}. Entrada: corte. | línea 2: «cincuenta y ocho» | HUANCAVELICA · 1758 | sfx cartel (el lugar) |
| 3 | `ep1·s00·f1` «Antonio de Ulloa llega a gobernar este pueblo y su mina, donde encuentra fraudes en las rentas del rey.» | 9,1–14,4 | 0,4 s | ficha igual + línea «FRAUDES EN LAS RENTAS DEL REY» (Q p. 59). | línea 3: «fraudes» | FRAUDES · RENTAS DEL REY | - |
| 4 | `ep1·s06·f5` «Pero el nuevo virrey, Manuel de Amat, y Holgado iniciaron nuevas investigaciones y lo acusaron de los mismos delitos que él había denunciado.» | 14,8–23,0 | 0,4 s | cadena {titulo:"LA CONTRADENUNCIA", pasos:["ULLOA DENUNCIA","AMAT Y HOLGADO INVESTIGAN","LO ACUSAN DE LOS MISMOS DELITOS"], ultimo_rojo:true}. Entrada: empuje. | p0 «Amat», p1 «investigaciones», p2 «los mismos delitos» | último paso en rojo (culpa) | tic por paso |
| 5 | `ep1·s06·f6` «Según Ulloa, Amat estaba furioso porque él se negó a pagarle el soborno acostumbrado de ese puesto: diez mil pesos.» | 23,4–30,3 | 0,4 s | cifra {de:0, a:10000, prefijo:"", sufijo:"", etiqueta:"PESOS · SOBORNO ACOSTUMBRADO", sub:"según Ulloa", color:"tinta", fuente:"Quiroz, p. 88 n. 68", size:"grande"}. Entrada: corte. | cuenta: «diez mil» | 10 000 PESOS · SEGÚN ULLOA | sfx monedas (1,52 s) con la cuenta |
| 6 | `ep1·s06·f7` «Eso es lo que Ulloa escribió a Madrid.» | 30,7–32,7 | 0,5 s | la cifra se queda, la etiqueta «SEGÚN ULLOA» pasa a papel (cautela visible). | - | SEGÚN ULLOA (se subraya) | - |
| 7 | `ep1·s06·f10` «En mil setecientos sesenta y cuatro dejó el Perú.» | 33,2–35,6 | 0,4 s | linea {hitos:[{anio:"1758",texto:"llega"},{anio:"1764",texto:"deja el Perú"}], escala:1}. Entrada: empuje. | h1: «sesenta y cuatro» | 1764 · DEJA EL PERÚ | - |
| 8 | `ep1·s06·f11` «Quiroz lo resume así: «Ulloa se enfrentó a un bastión de intereses corruptos, coludidos con las más altas autoridades coloniales,» | 36,0–43,5 | 0,7 s | cita {texto:"Ulloa se enfrentó a un bastión de intereses corruptos, coludidos con las más altas autoridades coloniales,", fuente:"Quiroz, pp. 83–84", subrayado:null}. Entrada: corte. | - | - | - |
| 9 | `ep1·s06·f12` «y perdió».» | 44,2–44,7 | 2,0 s | la cita sigue y se completa «y perdió»; palabra {texto:"PERDIÓ", sub:null, color:"tinta"} en una sola palabra clave quieta; el sello ACUSADO se cae sobre la persona de Ulloa en el mismo golpe (sello PIEZA NUEVA, tinta negra sobre parche de papel). | palabra: «perdió» (hueco natural de 0,68 s entre f11 y f12: no recortar) | PERDIÓ | [SILENCIO 2,0 s]; un solo sfx sello (1,04 s) en la palabra; ninguna música debajo |
| 10 | `ep1·s00·f3` «¿Hasta qué nivel había llegado la corrupción durante el virreinato?» | 46,7–49,8 | fin (cola) | portada {sobre:"EPISODIO 1", texto:"¿Hasta qué nivel llegó la corrupción?", acento:"corrupción"}. Entrada: iris. Música vuelve con una nota sola. | acento: «corrupción» | sin rótulo nuevo | nota sola (nota-final o la propia pista) bajo la pregunta |
| tarjeta | (sin voz) | 49,8–51,3 | - | final {serie:"Historia de la corrupción en el Perú", episodio:"Episodio 1", titulo:"Ulloa contra la red", minuto:"9:06", capitulos:[...], actual:"Ulloa contra la red"}. Entrada: iris. | - | MÍNIMO: capítulo y minuto | sfx nota-final (5,04 s) bajo, o la cama sola |

**Suma:** 5,1 + 2,9 + 5,4 + 8,1 + 7,0 + 2,0 + 2,4 + 7,5 + 0,5 + 3,1 = 44,0 s de voz; pausas entre frases 5,6 s; inicio 0,3 s; cola 1,5 s. Total 51,3 s.

**El giro.** «Y perdió»: el que denuncia pierde, y el short lo dice sin música.

**El cierre.** La pregunta final del Ep. 1 («¿Hasta qué nivel había llegado la corrupción?») es el cierre, el puente al largo y el bucle: vuelve a «el acusado es él». Tarjeta final: «Ulloa contra la red», 9:06.

**Fuentes de lo que se ve:**

- Ulloa llega en noviembre de 1758 y encuentra fraudes en rentas reales: Quiroz p. 59, p. 60
- Acusación «de los mismos delitos»: Quiroz p. 88 y n. 68; soborno de 10 000 pesos «según Ulloa» a Madrid: p. 88 n. 68
- Cita «Ulloa se enfrentó a un bastión… y perdió»: Quiroz pp. 83–84 (textual); dejó el Perú en 1764: p. 84
- CONFIRMAR TOMA: la propuesta de YouTube dijo que ep1·s00·f2 y f3 eran de toma vieja; contrastado con videos/005-la-plata-y-el-mercurio/voz_palabras.json (whisper del mp3 del repo, 94,5 s): contiene el texto v6.2 vigente y los tiempos coinciden con el banco. Dictamen: f2 y f3 son de la toma vigente. Plan B si Gerson regraba s00: recortar de la toma nueva; mismo texto.
- Nombre y cargo de Ulloa (gobernador de Huancavelica): Quiroz p. 59; guion v6, ESC 0

## sh04 · Hasta el cargo de virrey se vendía (Ep. 1)

**La idea.** El virrey que compró el cargo y murió antes de llegar abre la puerta a lo importante: si el cargo se pagaba, quien lo compraba tenía que recuperarlo. Se cierra con la palabra de Quiroz para esa ganancia, «premio».

**Duración:** 45,0 s (voz desde 0,3 s; cola de tarjeta final 1,5 s). **Palabra clave:** PREMIO. **Frases nuevas:** 0.

**Cama musical:** `s03-epoca` entra en el segundo 5 de la pista (dura 52.3 s; alcanza hasta 50,0 s). Colchón sostenido y sin pulso; una ironía no se subraya con música. Baja 3 dB en «premio» y se queda así a la cola. Inferido, no oído.

| # | Voz (id o [NUEVA]) | t (s) | Pausa después | Plano | Beats | Rótulos | Sonido |
|---|---|---|---|---|---|---|---|
| 1 | `ep1·s02·f6` «Se llegó a vender hasta el cargo de virrey: el conde de Cañete lo compró por doscientos cincuenta mil pesos.» | 0,3–6,1 | 0,3 s | cifra {de:0, a:250000, prefijo:"", sufijo:" pesos", etiqueta:"VIRREY DEL PERÚ", sub:"conde de Cañete · década de 1690", color:"tinta", fuente:"Quiroz, p. 71 n. 25", size:"grande"}. Entrada: corte. | cuenta: «doscientos cincuenta mil» | 250 000 PESOS · VIRREY | sfx monedas (1,52 s) al cerrar la cuenta |
| 2 | `ep1·s02·f7` «Murió antes de llegar a Lima.» | 6,4–7,7 | 1,2 s | la cifra se queda; sello MURIÓ ANTES DE LLEGAR [PIEZA sello] sobre la ficha, en tinta negra sobre parche. | sello: «murió» | MURIÓ ANTES DE LLEGAR | respiro: 1,2 s sin voz; sfx soplo (viento) |
| 3 | `ep1·s02·f4` «A eso se le llamaba un cargo venal: un cargo que se pagaba para obtenerlo.» | 8,9–13,3 | 0,4 s | portada {sobre:"EPISODIO 1 · CARGOS", texto:"CARGO VENAL", acento:"VENAL"}. Entrada: corte. | texto: «cargo venal» | CARGO VENAL | sfx cartel |
| 4 | `ep1·s02·f5` «Según Quiroz, la Corona los vendía para pagar sus guerras en Europa sin cobrarles más impuestos a las élites de aquí.» | 13,7–19,9 | 0,4 s | cadena {titulo:"POR QUÉ SE VENDÍAN", pasos:["GUERRAS EN EUROPA","LA CORONA VENDE CARGOS","SIN COBRAR MÁS A LAS ÉLITES DE AQUÍ"], ultimo_rojo:false}. Entrada: empuje. | p0 «guerras», p1 «vendía», p2 «élites» | sin rótulo nuevo (los pasos son el rótulo) | tic por paso |
| 5 | `ep1·s02·f8` «Según Quiroz, una carta anónima de mil seiscientos sesenta lo explicaba: el que compraba un cargo también vendía.» | 20,3–26,9 | 0,4 s | ficha {lineas:["LIMA","12 DE NOVIEMBRE DE 1660","CARTA ANÓNIMA"], nota:"según Quiroz"}. | línea 3: «anónima» | CARTA ANÓNIMA · 1660 | sfx carta (0,39 s) |
| 6 | `ep1·s02·f9` «Esa práctica se abolió recién en mil ochocientos doce.» | 27,3–30,1 | 0,5 s | linea {hitos:[{anio:"1633",texto:"se autorizan"},{anio:"1812",texto:"se abolen"}], escala:1}. Entrada: empuje. [VERIFICAR 1633: Q p. 70, la voz solo dice 1812; si no se confirma, hito solo 1812]. | h1: «mil ochocientos doce» | ABOLIDO · 1812 | - |
| 7 | `ep1·s02·f10` «Para lo que el virrey ganaba ilegalmente desde su puesto, Quiroz usa una palabra: su premio.» | 30,6–35,9 | 1,8 s | palabra {texto:"PREMIO", sub:"lo que el virrey ganaba ilegalmente · Quiroz p. 122", color:"tinta"}. Entrada: iris. Una palabra clave quieta; se sostiene 2 s en el respiro. | texto: «premio» | PREMIO | respiro de 1,8 s con la palabra a la vista; música baja 3 dB |
| 8 | `ep1·s02·f11` «Entonces, la Corona vendía los cargos, y el que pagaba por uno venía a sacar de él lo que había pagado.» | 37,7–43,5 | fin (cola) | cadena {titulo:"EL CIRCUITO", pasos:["LA CORONA VENDE","EL QUE PAGA","LO RECUPERA DESDE EL PUESTO"], ultimo_rojo:true}. Entrada: corte. | p0 «vendía», p1 «el que pagaba», p2 «sacar» | el último paso en rojo (culpa) | sfx borrar (1,04 s) al ceder el último paso |
| tarjeta | (sin voz) | 43,5–45,0 | - | final {serie:"Historia de la corrupción en el Perú", episodio:"Episodio 1", titulo:"Cargos en venta", minuto:"2:21", capitulos:[...], actual:"Cargos en venta"}. Entrada: iris. | - | MÍNIMO: capítulo y minuto | sfx nota-final (5,04 s) bajo, o la cama sola |

**Suma:** 5,8 + 1,3 + 4,4 + 6,2 + 6,6 + 2,8 + 5,3 + 5,7 = 38,2 s de voz; pausas entre frases 5,0 s; inicio 0,3 s; cola 1,5 s. Total 45,0 s.

**El giro.** Cañete pagó el cargo de virrey y murió antes de llegar: no recuperó lo que pagó; la ironía de quien «venía a sacar lo que había pagado» queda abierta con ese hombre.

**El cierre.** Cierra con el «entonces» del propio guion (f11) y la tarjeta final «Cargos en venta», 2:21 del largo.

**Fuentes de lo que se ve:**

- Cañete, 250 000 pesos, década de 1690, murió antes de llegar: Quiroz p. 71 n. 25
- Cargos venales desde 1633 (Felipe IV), criollos: Q p. 70; abolido en 1812: p. 72
- Carta anónima, Lima, 12 de noviembre de 1660: Q p. 103 nn. 97–98
- «Premio»: p. 122
- Correcciones sobre YouTube: f6 sin hipótesis; se cambió «recuperarlo desde abajo / comprar al juez» por el cierre f11 con premio definido antes (G2, G8)

## sh05 · La plata que no pagaba al rey (Ep. 1)

**La idea.** Una cosa física (la piña de plata) recorre un camino legal y otro ilegal, y lo que cambia entre los dos es lo que el rey dejó de cobrar. Se define la piña antes de usarla y el fraude se ve como un paso que se salta.

**Duración:** 50,9 s (voz desde 0,3 s; cola de tarjeta final 1,5 s). **Palabra clave:** NO LEGAL (sello). **Frases nuevas:** 1.

**Cama musical:** `s04-capas` entra en el segundo 12 de la pista (dura 71.1 s; alcanza hasta 62,9 s). Capas que entran de a una: el fraude se acumula. Meseta en «el rey perdía dos veces»; sin silencio (el respiro va a voz sola de 1,2 s tras «Ahí entraba el fraude»). Inferido, no oído.

| # | Voz (id o [NUEVA]) | t (s) | Pausa después | Plano | Beats | Rótulos | Sonido |
|---|---|---|---|---|---|---|---|
| 1 | **[NUEVA]** «Una piña: plata esponjosa, en forma de cono, hecha con mercurio.» [calm][slowly] | 0,3–4,5 | 0,4 s | lamina {src:"005-la-plata-y-el-mercurio/imagenes/higgsfield/obj-plata-pina.png", pie:"PIÑA DE PLATA"} (única imagen del short; bajar de R2 con node scripts/recursos.mjs bajar --video 005-la-plata-y-el-mercurio). Entrada: corte. | pie: «piña» | PIÑA DE PLATA | sfx grava (1,33 s) al fijarse |
| 2 | `ep1·s05·f9` «Pero una piña todavía no era plata legal.» | 4,9–7,3 | 0,4 s | la lámina se queda; sello NO LEGAL [sello] en tinta negra sobre parche. | sello: «legal» | NO LEGAL | sfx sello (1,04 s) |
| 3 | `ep1·s05·f10` «Había que llevarla a la fundición oficial, donde la fundían en barras.» | 7,7–11,2 | 0,4 s | camino [PIEZA NUEVA] {pasos:["PIÑA","FUNDICIÓN OFICIAL","BARRA"], salta:null}. Entrada: empuje. | p1 «fundición», p2 «barras» | sin rótulo nuevo (los pasos son el rótulo) | tic por paso |
| 4 | `ep1·s05·f11` «Allí el rey cobraba su parte: el quinto real.» | 11,6–14,5 | 0,4 s | el paso «FUNDICIÓN OFICIAL» muestra al lado «EL REY COBRA SU PARTE · EL QUINTO REAL». | texto: «quinto real» | EL QUINTO REAL | - |
| 5 | `ep1·s05·f13` «Pagar esa parte se llamaba quintar, y la barra ya quintada salía con su sello.» | 14,9–19,2 | 0,4 s | camino igual; la «BARRA» recibe el sello de papel QUINTADA. | sello: «sello» | QUINTAR · BARRA CON SELLO | sfx hoja |
| 6 | `ep1·s05·f14` «La ley prohibía vender la plata antes de quintarla.» | 19,6–22,4 | 0,4 s | camino igual; leyenda «ANTES DE QUINTAR: NO SE VENDE» (Q p. 59). | - | NO SE VENDE ANTES DE QUINTAR | - |
| 7 | `ep1·s05·f15` «Ahí entraba el fraude.» | 22,8–23,9 | 1,2 s | portada {sobre:"", texto:"EL FRAUDE", acento:"FRAUDE"}. Entrada: corte. | texto: «fraude» | EL FRAUDE | respiro de 1,2 s de voz sola tras la frase |
| 8 | `ep1·s05·f16` «Según Ulloa, los mineros de Huancavelica vendían mercurio por su cuenta a particulares, en vez de entregarlo al almacén del rey.» | 25,1–31,7 | 0,4 s | ruta {a:{nombre:"MINEROS DE HUANCAVELICA", sub:"azogue"}, b:{nombre:"PARTICULARES", sub:"venta por su cuenta"}, objeto:"moneda", sentido:"baja", etiqueta:"MERCURIO DESVIADO"}; el almacén del rey queda sin tocar. Entrada: empuje. | sale: «vendían»; llega: «particulares» | SEGÚN ULLOA | - |
| 9 | `ep1·s05·f17` «Con ese mercurio desviado, dice Quiroz, se hacía plata piña que nadie registraba y que no pagaba el quinto.» | 32,1–38,2 | 0,4 s | camino [PIEZA NUEVA] {pasos:["MERCURIO DESVIADO","PIÑA SIN REGISTRAR","PLATA SIN QUINTAR"], salta:"FUNDICIÓN OFICIAL"} — el paso saltado queda punteado y en rojo (culpa). | p0 «mercurio», p1 «piña», salto «no pagaba el quinto» | SEGÚN QUIROZ · SIN QUINTAR | - |
| 10 | `ep1·s05·f18` «Y una piña sin quintar servía para comprar: era el medio preferido para pagar la mercancía de contrabando.» | 38,6–44,3 | 0,4 s | la piña sin quintar viaja hacia «MERCANCÍA DE CONTRABANDO» (moneda sobre la ruta). | texto: «comprar» | PAGO DE CONTRABANDO | sfx monedas (1,52 s) |
| 11 | `ep1·s05·f20` «Así el rey perdía dos veces: el quinto de la plata y el impuesto de la mercancía.» | 44,7–49,4 | fin (cola) | dos barras de papel: «QUINTO DE LA PLATA» y «IMPUESTO DE LA MERCANCÍA», las dos caen, sin cifras. | b0 «quinto», b1 «impuesto» | PERDÍA DOS VECES | - |
| tarjeta | (sin voz) | 49,4–50,9 | - | final {serie:"Historia de la corrupción en el Perú", episodio:"Episodio 1", titulo:"La mina del rey", minuto:"6:38", capitulos:[...], actual:"La mina del rey"}. Entrada: iris. | - | MÍNIMO: capítulo y minuto | sfx nota-final (5,04 s) bajo, o la cama sola |

**Suma:** 4,2 + 2,3 + 3,5 + 2,9 + 4,4 + 2,7 + 1,1 + 6,7 + 6,1 + 5,7 + 4,7 = 44,3 s de voz; pausas entre frases 4,8 s; inicio 0,3 s; cola 1,5 s. Total 50,9 s.

**El giro.** «Ahí entraba el fraude»: lo que parecía un objeto (la piña) se vuelve un camino con un paso saltado.

**El cierre.** Termina con «el rey perdía dos veces»; bucle a la lámina de la piña. Tarjeta final: «La mina del rey», 6:38.

**Fuentes de lo que se ve:**

- Piña/quinto: Q pp. 59, 84, 86, 92 (plata piña sin sellar ni quintar; medio preferido de pago de contrabando), p. 122 (quinto y alcabala perdidos), p. 129 n. 2 (edicto de La Serna, 1824)
- En la época de Ulloa se pagaba la décima (Brown, «Quinto Real»): no se pinta «una quinta parte» ni la fracción 1/5; se usa el nombre del impuesto
- Definición de piña: ep1·s05·f8 («masa de plata esponjosa, en forma de cono») y f17 (mercurio): la [NUEVA] no agrega dato
- Imagen: obj-plata-pina.png (R2); licencia en videos/005-…/fuentes.md

## sh06 · Dos millones, dos medidas (Ep. 1)

**La idea.** Una sola cifra (dos millones de pesos desviados al año, década de 1750) se mide contra dos cosas y da dos resultados distintos, sin contradecirse. Es el short que más enseña: una cifra, una base cada vez, nunca los dos porcentajes juntos.

**Duración:** 57,5 s (voz desde 0,3 s; cola de tarjeta final 1,5 s). **Palabra clave:** 2,0 M. **Frases nuevas:** 0.

**Cama musical:** `s05-aprender-a-medir` entra en el segundo 0 de la pista (dura 91.0 s; alcanza hasta 57,5 s). Calma de medición (~2 notas/s). No se retira; el respiro del dato más fuerte va a voz sola de 1,2 s tras «cuatro de cada cien». Inferido, no oído.

| # | Voz (id o [NUEVA]) | t (s) | Pausa después | Plano | Beats | Rótulos | Sonido |
|---|---|---|---|---|---|---|---|
| 1 | `ep1·s09·f3` «Tomemos una sola década: la de mil setecientos cincuenta, cuando Ulloa llegó a Huancavelica.» | 0,3–5,6 | 0,3 s | ficha {lineas:["VIRREINATO DEL PERÚ","DÉCADA DE 1750"], nota:"cuando Ulloa llegó a Huancavelica"}. Entrada: corte. | línea 2: «cincuenta» | DÉCADA 1750–59 | - |
| 2 | `ep1·s09·f4` «En esa década, lo desviado sumó, en promedio, unos dos millones de pesos al año.» | 5,9–10,8 | 0,4 s | cifra {de:0, a:2.0, prefijo:"", sufijo:" M", etiqueta:"PESOS DESVIADOS AL AÑO", sub:"promedio de la década · estimado de Quiroz", color:"tinta", fuente:"Quiroz, p. 125, cuadro 1.2", decimales:1, size:"grande"}. Entrada: empuje. | cuenta: «dos millones» | 2,0 M DE PESOS · AL AÑO | sfx monedas (1,52 s) al cerrar la cuenta |
| 3 | `ep1·s09·f6` «¿Eso es mucho o poco?» | 11,2–12,6 | 0,3 s | palabra {texto:"¿MUCHO O POCO?", sub:null, color:"tinta"}. Entrada: corte. (No cuenta como palabra clave del short: es la pregunta; se declara.) | texto: «mucho o poco» | - | - |
| 4 | `ep1·s09·f7` «Depende de contra qué se mida, y Quiroz lo mide contra dos cosas.» | 12,9–16,6 | 0,4 s | la cifra 2,0 M vuelve a la izquierda, chica. | - | - | - |
| 5 | `ep1·s09·f8` «La primera es el gasto: todo lo que gastaba en un año el gobierno del virreinato.» | 17,0–21,4 | 0,3 s | barras {titulo:"CONTRA EL GASTO DEL GOBIERNO", barras:[{etiqueta:"GASTO",valor:3.4,texto:"3,4 M",color:"papel"}]}. Entrada: empuje. Escala propia. | b0: «gasto» | GASTO DEL VIRREINATO | - |
| 6 | `ep1·s09·f9` «Eran unos tres millones y medio de pesos al año.» | 21,7–24,3 | 0,4 s | barras igual (se confirma «3,4 M», la voz dice «unos tres millones y medio»). | - | 3,4 M · GASTO ANUAL | - |
| 7 | `ep1·s09·f10` «Es decir: por cada diez pesos que gastaba el gobierno, lo desviado equivalía a casi seis, aparte de esos diez.» | 24,7–31,5 | 0,4 s | barras {titulo:"CONTRA EL GASTO", barras:[{etiqueta:"GASTO",valor:3.4,texto:"3,4 M",color:"papel"},{etiqueta:"DESVIADO",valor:2.0,texto:"2,0 M",color:"ocre"}]}; se agrega 59 %. | b1: «seis» | ≈ 59 % DEL GASTO | - |
| 8 | `ep1·s09·f11` «La segunda es mucho más grande: el PBI, todo lo que producía el virreinato en un año.» | 31,9–37,5 | 0,4 s | barras NUEVAS, escala separada: {titulo:"CONTRA EL PBI", barras:[{etiqueta:"PBI",valor:48,texto:"48 M",color:"papel"}]}. Entrada: barrido. | b0: «PBI» | PBI · 48 M | - |
| 9 | `ep1·s09·f13` «Contra esa medida, los mismos dos millones equivalían a cuatro de cada cien pesos.» | 37,9–43,1 | 1,2 s | barras {titulo:"CONTRA EL PBI", barras:[{etiqueta:"PBI",valor:48,texto:"48 M",color:"papel"},{etiqueta:"DESVIADO",valor:2.0,texto:"2,0 M",color:"ocre"}]}; se agrega 4 %. | b1: «cuatro» | 4 % DEL PBI | respiro de 1,2 s: la barra casi invisible a la vista |
| 10 | `ep1·s09·f14` «No son dos resultados que se contradicen: son los mismos dos millones, medidos contra dos cosas de tamaño muy distinto.» | 44,3–51,3 | 0,4 s | las dos tablas lado a lado, cada una con su base; el 2,0 M en el centro, quieto. | - | LOS MISMOS 2,0 M | - |
| 11 | `ep1·s09·f2` «Y advierte que su cálculo es provisional y conservador: calculado por lo bajo.» | 51,7–56,0 | fin (cola) | ficha {lineas:["ESTIMADO DE QUIROZ","PROVISIONAL Y CONSERVADOR"], nota:"Quiroz p. 122, «provisionalmente», «de modo conservador»"}; subrayado en rojo corrector. | subraya: «conservador» | ESTIMADO DE QUIROZ | - |
| tarjeta | (sin voz) | 56,0–57,5 | - | final {serie:"Historia de la corrupción en el Perú", episodio:"Episodio 1", titulo:"La cuenta de la colonia", minuto:"14:52", capitulos:[...], actual:"La cuenta de la colonia"}. Entrada: iris. | - | MÍNIMO: capítulo y minuto | sfx nota-final (5,04 s) bajo, o la cama sola |

**Suma:** 5,3 + 4,9 + 1,4 + 3,7 + 4,4 + 2,6 + 6,8 + 5,7 + 5,1 + 7,0 + 4,4 = 51,2 s de voz; pausas entre frases 4,5 s; inicio 0,3 s; cola 1,5 s. Total 57,5 s.

**El giro.** El mismo 2,0 M pasa de «casi seis de cada diez» a «cuatro de cada cien» solo por cambiar la base.

**El cierre.** La cautela de Quiroz (provisional y conservador) como último dato; tarjeta final «La cuenta de la colonia», 14:52.

**Fuentes de lo que se ve:**

- Cuadro 1.2 (década 1750–59): desviado 2,0 M; gasto 3,4 M → 59 %; PBI 48 M → 4 %: Quiroz p. 125; método: p. 122–123 (nn. 153–154); la plata ≈ 10 % del PBI: nota a del cuadro
- En pantalla: 3,4 M (cuadro 1.2) aunque la voz diga «unos tres millones y medio»; la propuesta de YouTube ponía 3 500 000 (corregido)
- Se agregó ep1·s09·f3 al inicio para que «esa década» tenga referente (sh06 de la propuesta)

## sh07 · Prometió devolver 100 y recibió 75 (Ep. 2)

**La idea.** El primer préstamo del Perú: cien libras prometidas, setenta y cinco entregadas. El short define qué es un bono, muestra la diferencia y la opinión de un abogado británico, y deja el impago de 1826 sin atribuirle causa.

**Duración:** 51,7 s (voz desde 0,3 s; cola de tarjeta final 1,5 s). **Palabra clave:** 75. **Frases nuevas:** 0.

**Cama musical:** `s05-aprender-a-medir` entra en el segundo 35 de la pista (dura 91.0 s; alcanza hasta 86,7 s). Pulso de oficina, sin dramatismo. [SILENCIO] no obligatorio (el respiro de 1,2 s tras f8 va con voz sola); la música baja 4 dB en «nulo en la práctica». Inferido, no oído.

| # | Voz (id o [NUEVA]) | t (s) | Pausa después | Plano | Beats | Rótulos | Sonido |
|---|---|---|---|---|---|---|---|
| 1 | `ep2·s00·f2` «Por cada cien libras que promete devolver, recibe setenta y cinco.» | 0,3–3,7 | 0,5 s | unidades {total:100, columnas:10, quitadas:25, modo:"cae", simbolo:"£", etiqueta:"PROMETE DEVOLVER", etiqueta_quedan:"RECIBE", etiqueta_quitadas:"LIBRAS"}. Entrada: corte. | llega: «setenta y cinco»; 25 monedas caen | 100 → 75 | sfx monedas (1,52 s) cuando caen 25 |
| 2 | `ep2·s00·f0` «Londres, octubre de mil ochocientos veintidós.» | 4,2–7,2 | 0,3 s | ficha {lineas:["LONDRES","OCTUBRE DE 1822"], nota:"primer préstamo extranjero del Perú"}. Entrada: corte. | línea 2: «mil ochocientos veintidós» | LONDRES · OCT. 1822 | sfx cartel (1,23 s) |
| 3 | `ep2·s00·f1` «Todavía en guerra con España, el Perú firma su primer préstamo extranjero.» | 7,5–11,7 | 0,4 s | la ficha suma «EN GUERRA CON ESPAÑA». | línea 3: «guerra» | EN GUERRA CON ESPAÑA | - |
| 4 | `ep2·s04·f5` «Un bono es un papel de deuda que se compra y se vende, y su precio se cuenta sobre cien.» | 12,1–16,9 | 0,4 s | cadena {titulo:"UN BONO", pasos:["PAPEL DE DEUDA","SE COMPRA Y SE VENDE","PRECIO SOBRE 100"], ultimo_rojo:false}. Entrada: empuje. | p0 «bono», p1 «compra», p2 «cien» | sin rótulo nuevo | tic por paso |
| 5 | `ep2·s04·f6` «Quien lo compraba le prestaba al Perú, y el Perú prometía devolverle cien libras, con un interés del seis por ciento al año.» | 17,3–24,1 | 0,4 s | ruta {a:{nombre:"COMPRADOR",sub:"del bono"}, b:{nombre:"PERÚ",sub:"promete 100 libras al 6 %"}, objeto:"carta", sentido:"sube", etiqueta:"PRÉSTAMO"}. | sale: «prestaba»; llega: «Perú» | 6 % AL AÑO | sfx carta (0,39 s) |
| 6 | `ep2·s04·f7` «El abuso estaba en lo que se entregaba.» | 24,5–26,5 | 0,3 s | portada {sobre:"EL ABUSO", texto:"LO QUE SE ENTREGABA", acento:"ENTREGABA"}. Entrada: corte. | texto: «abuso» | sin rótulo nuevo | - |
| 7 | `ep2·s04·f8` «Por cada bono de cien, al Perú le llegaban setenta y cinco; pero quedaba debiendo las cien completas, al seis por ciento.» | 26,8–34,0 | 1,2 s | unidades {total:100, columnas:10, quitadas:25, modo:"tiñe", simbolo:"£", etiqueta:"DEBE", etiqueta_quedan:"RECIBE", etiqueta_quitadas:"NO LLEGA"}; sobre el 75, rótulo 6 % AL AÑO. | llega: «setenta y cinco» | 75 LLEGAN · 100 SE DEBEN · 6 % | respiro de 1,2 s con voz sola |
| 8 | `ep2·s04·f9` «Por eso un abogado de la Corona británica opinó que el contrato del préstamo era nulo en la práctica.» | 35,2–42,8 | 0,4 s | sello NULO EN LA PRÁCTICA [PIEZA sello] sobre la unidad, en tinta negra sobre papel; sin comillas (es paráfrasis de «virtualmente nulo por motivo de usura», Q p. 138). | sello: «nulo» | ABOGADO DE LA CORONA BRITÁNICA | sfx sello (1,04 s) |
| 9 | `ep2·s05·f5` «A fines de mil ochocientos veinticinco se desplomó la bolsa de Londres, y en mil ochocientos veintiséis el Perú dejó de pagar.» | 43,2–50,2 | fin (cola) | linea {hitos:[{anio:"1825",texto:"cae la bolsa de Londres"},{anio:"1826",texto:"el Perú deja de pagar"}], escala:1}. Entrada: empuje. | h0 «mil ochocientos veinticinco»; h1 «veintiséis» | IMPAGO · 1826 | tic por hito |
| tarjeta | (sin voz) | 50,2–51,7 | - | final {serie:"Historia de la corrupción en el Perú", episodio:"Episodio 2", titulo:"El primer préstamo: el bono y la usura", minuto:"5:47", capitulos:[...], actual:"El primer préstamo: el bono y la usura"}. Entrada: iris. | - | MÍNIMO: capítulo y minuto | sfx nota-final (5,04 s) bajo, o la cama sola |

**Suma:** 3,4 + 3,0 + 4,2 + 4,9 + 6,8 + 1,9 + 7,2 + 7,7 + 7,0 = 46,0 s de voz; pausas entre frases 3,9 s; inicio 0,3 s; cola 1,5 s. Total 51,7 s.

**El giro.** «Por cada cien que promete, recibe setenta y cinco»: el préstamo ya traía una pérdida antes de empezar a pagar.

**El cierre.** El impago de 1826 (hechos de Quiroz sin conectar causa). Tarjeta final «El primer préstamo: el bono y la usura», 5:47.

**Fuentes de lo que se ve:**

- Cien libras prometidas y setenta y cinco recibidas, 6 %: Quiroz p. 137, p. 138 n. 25 («adelantaba 75 de 100 libras contratadas»)
- Opinión del procurador general: «virtualmente nulo por motivo de usura», p. 138
- Bolsa de Londres cae a fines de 1825; impago en 1826: pp. 136, 139, 140 (la fecha del Lincoln's Sun, 20-feb-1823, queda [VERIFICAR] y no sale en pantalla)
- Corregido: la propuesta cerraba con ep2·s00·f7 («dejó de pagar») tras «nulo», lo que sugería causa; se usa ep2·s05·f5

## sh08 · La plata que salía por mar (Ep. 2)

**La idea.** Cómo salía la plata sin pagar impuesto, contado con una prueba concreta: el diario de un comerciante alemán que vio la operación en la noche del 4 de julio de 1825.

**Duración:** 44,7 s (voz desde 0,3 s; cola de tarjeta final 1,5 s). **Palabra clave:** SIN PAGAR NADA. **Frases nuevas:** 1.

**Cama musical:** `s04-capas` entra en el segundo 15 de la pista (dura 71.1 s; alcanza hasta 59,7 s). Capas que entran de a una; la meseta cae al llegar al barco. Respiro de 1,2 s tras «sin pagar nada» con la música baja 3 dB. Inferido, no oído.

| # | Voz (id o [NUEVA]) | t (s) | Pausa después | Plano | Beats | Rótulos | Sonido |
|---|---|---|---|---|---|---|---|
| 1 | **[NUEVA]** «¿Cómo salía la plata del Perú sin pagar impuesto?» [serious] | 0,3–3,8 | 0,4 s | portada {sobre:"EPISODIO 2", texto:"¿Cómo salía la plata sin pagar impuesto?", acento:"sin pagar"}. Entrada: corte. | acento: «impuesto» | sin rótulo nuevo | - |
| 2 | `ep2·s06·f4` «Según Quiroz, una parte salía de contrabando.» | 4,2–6,8 | 0,3 s | ficha {lineas:["CONTRABANDO"], nota:"según Quiroz"}. Entrada: corte. | línea 1: «contrabando» | SEGÚN QUIROZ | - |
| 3 | `ep2·s06·f5` «El contrabando funcionaba así.» | 7,1–8,6 | 0,3 s | ficha igual. | - | - | - |
| 4 | `ep2·s06·f6` «La plata piña era la plata recién sacada del mineral, todavía sin sellar.» | 8,9–13,7 | 0,4 s | lamina {src:"compartido/imagenes/expediente/escenarios/mineria/barra-marcada.png", pie:"PLATA PIÑA · SIN SELLAR"} (bajar de R2). Entrada: empuje. | pie: «piña» | PLATA PIÑA | - |
| 5 | `ep2·s06·f7` «Antes de venderse, debía pagarle un impuesto al Estado.» | 14,1–17,0 | 0,4 s | cadena {titulo:"EL IMPUESTO", pasos:["MINERO","IMPUESTO AL ESTADO","VENTA"], ultimo_rojo:false}. | p1 «impuesto» | sin rótulo nuevo | tic por paso |
| 6 | `ep2·s06·f8` «Pero el minero podía vendérsela antes a un comerciante.» | 17,4–20,4 | 0,4 s | camino [PIEZA NUEVA, ver sh05] {pasos:["MINERO","IMPUESTO AL ESTADO","VENTA"], salta:"IMPUESTO AL ESTADO"}; objeto viaja directo al comerciante. | salto: «antes» | SE SALTA EL IMPUESTO | - |
| 7 | `ep2·s06·f9` «Y si el comerciante la subía a un barco de guerra extranjero, salía del país sin pagar nada.» | 20,8–26,0 | 1,2 s | ruta {a:{nombre:"COMERCIANTE",sub:"plata piña"}, b:{nombre:"BARCO DE GUERRA EXTRANJERO",sub:null}, objeto:"barco", sentido:"sube", etiqueta:"SALE DEL PAÍS"}. Entrada: empuje. Dato más fuerte del short. | sale: «subía»; llega: «barco» | SIN PAGAR NADA | respiro de 1,2 s con voz sola y música baja 3 dB; sfx metal (1,65 s) al llegar al barco |
| 8 | `ep2·s06·f10` «Un comerciante alemán, Heinrich Witt, lo dejó escrito en su diario.» | 27,2–30,7 | 0,4 s | persona {nombre:"Heinrich Witt", cargo:"Comerciante alemán", anios:null, rotulo:"WITT", nota:"su diario"}; sin cara. Entrada: corte. | nombre: «Witt» | HEINRICH WITT · COMERCIANTE ALEMÁN | sfx pluma (1,23 s) |
| 9 | `ep2·s06·f12` «Habló con el arriero que había traído plata piña desde Arequipa.» | 31,1–35,1 | 0,4 s | la persona se queda; ficha {lineas:["4 DE JULIO DE 1825"], nota:"diario de Witt · Q p. 142 n. 33"}. | línea: «arriero» | 4 DE JULIO DE 1825 | - |
| 10 | `ep2·s06·f13` «También conversó con un piloto que se había comprometido a subirla de contrabando a un barco de guerra.» | 35,5–40,5 | 0,4 s | ruta nueva {a:{nombre:"AREQUIPA",sub:"el arriero"}, b:{nombre:"BARCO DE GUERRA",sub:"el piloto"}, objeto:"barco", sentido:"sube", etiqueta:"A BORDO"}. | llega: «barco» | - | - |
| 11 | `ep2·s06·f14` «Se hizo esa noche, sin contratiempos.» | 40,9–43,2 | fin (cola) | la ruta completa queda a la vista y el sello NO LEGAL [sello] cae sobre la plata. | sello: «sin contratiempos» | NO LEGAL | sfx sello (1,04 s) |
| tarjeta | (sin voz) | 43,2–44,7 | - | final {serie:"Historia de la corrupción en el Perú", episodio:"Episodio 2", titulo:"La plata que se iba por mar", minuto:"8:49", capitulos:[...], actual:"La plata que se iba por mar"}. Entrada: iris. | - | MÍNIMO: capítulo y minuto | sfx nota-final (5,04 s) bajo, o la cama sola |

**Suma:** 3,5 + 2,6 + 1,5 + 4,8 + 2,9 + 3,0 + 5,2 + 3,5 + 3,9 + 5,1 + 2,2 = 38,3 s de voz; pausas entre frases 4,6 s; inicio 0,3 s; cola 1,5 s. Total 44,7 s.

**El giro.** «Sin pagar nada»: la plata sube a un barco de guerra extranjero y sale del país libre de impuesto.

**El cierre.** El cierre es «se hizo esa noche, sin contratiempos». Tarjeta final «La plata que se iba por mar», 8:49.

**Fuentes de lo que se ve:**

- Contrabando: Quiroz p. 129 n. 2, p. 141 (exportación ilegal en naves de guerra británicas), p. 142 n. 33 (diario de Witt, 4 de julio de 1825, «supervisé el despacho de $60,000… en el “Mersey”», arriero de Arequipa, piloto Turner)
- Corregido: la [NUEVA] de la propuesta decía «Así se llevaban la plata del Perú…» (generaliza); se hizo pregunta y la cautela «según Quiroz, una parte» queda dicha en voz (f4)
- Cierre en f14 y no f19 (afirma protección de autoridades sin las frases f15–f18)

## sh09 · El que vendía el guano era el que prestaba (Ep. 2)

**La idea.** Una sola persona vendía el guano, llevaba las cuentas y le prestaba al Estado. El ejemplo del préstamo con papeles de deuda lo muestra: de cada cien pesos, veinticinco se pagan con papel que vale cinco.

**Duración:** 47,4 s (voz desde 0,3 s; cola de tarjeta final 1,5 s). **Palabra clave:** 25 → ≈ 5. **Frases nuevas:** 0.

**Cama musical:** `s05-aprender-a-medir` entra en el segundo 20 de la pista (dura 91.0 s; alcanza hasta 67,4 s). Pulso calmo; baja 3 dB en el cálculo (25 → 5). Sin silencio (respiro de voz sola tras «unos cinco»). Inferido, no oído.

| # | Voz (id o [NUEVA]) | t (s) | Pausa después | Plano | Beats | Rótulos | Sonido |
|---|---|---|---|---|---|---|---|
| 1 | `ep2·s08·f8` «El que vendía el guano llevaba las cuentas, y además era el prestamista de su cliente.» | 0,3–5,0 | 0,3 s | ruta {a:{nombre:"CONSIGNATARIO",sub:"vende el guano"}, b:{nombre:"ESTADO",sub:"su cliente"}, objeto:"moneda", sentido:"sube", etiqueta:"TAMBIÉN LE PRESTA"}. Entrada: corte. | sale: «vendía»; llega: «prestamista» | VENDE Y PRESTA | - |
| 2 | `ep2·s08·f2` «El consignatario vendía el guano en el extranjero, cobraba una comisión y le cargaba al Estado los gastos.» | 5,3–11,0 | 0,4 s | ficha {lineas:["CONSIGNATARIO"], nota:"vende el guano, cobra comisión, carga los gastos al Estado"}. Entrada: corte. | línea 1: «consignatario» | CONSIGNATARIO · COMISIÓN | sfx carpeta |
| 3 | `ep2·s08·f3` «Además le daba adelantos al gobierno: préstamos a cuenta del guano que todavía no se había vendido.» | 11,4–16,9 | 0,4 s | cadena {titulo:"ADELANTOS", pasos:["GUANO SIN VENDER","PRÉSTAMO A CUENTA","AL GOBIERNO"], ultimo_rojo:false}. | p1 «adelantos» | ADELANTO A CUENTA DEL GUANO | tic por paso |
| 4 | `ep2·s08·f11` «Un diplomático de Estados Unidos contó cómo fue uno de esos préstamos.» | 17,3–21,0 | 0,4 s | persona {nombre:"Diplomático de Estados Unidos", cargo:null, anios:null, rotulo:"DIPLOMÁTICO · EE. UU.", nota:null}; sin cara ni nombre propio [VERIFICAR el nombre antes de ponerlo: Q p. 167 n. 105] | nombre: «diplomático» | DIPLOMÁTICO · EE. UU. | - |
| 5 | `ep2·s08·f12` «El gobierno aceptó que una cuarta parte de lo que dejaba su guano se le pagara con sus propios papeles de deuda.» | 21,4–27,1 | 0,4 s | unidades {total:100, columnas:10, quitadas:25, modo:"tiñe", simbolo:"$", etiqueta:"GUANO", etiqueta_quedan:"EN PLATA", etiqueta_quitadas:"EN PAPELES"}. Entrada: corte. | tiñe: «cuarta parte» | 1/4 EN PAPELES DE DEUDA | sfx hoja |
| 6 | `ep2·s08·f13` «Esos papeles valían en la calle alrededor de la quinta parte de lo que decían.» | 27,5–31,6 | 0,4 s | cifra {de:100, a:20, prefijo:"", sufijo:" %", etiqueta:"VALOR EN LA CALLE", sub:"alrededor de la quinta parte", color:"tinta", fuente:"Quiroz, p. 167 n. 105"}. | cuenta: «quinta parte» | VALÍAN ≈ 1/5 | - |
| 7 | `ep2·s08·f14` «Es decir: de cada cien pesos de guano, veinticinco se le pagaban al Estado con papel que valía unos cinco.» | 32,0–38,0 | 1,0 s | unidades de 100 → 25 sobre el papel, y el 25 baja a ≈ 5: cifra {de:25, a:5, sufijo:" ≈", etiqueta:"PESOS QUE VALÍAN", color:"tinta"}. | cuenta: «veinticinco» → «cinco» | 25 → ≈ 5 | - |
| 8 | `ep2·s08·f15` «Entonces, el guano se gastaba antes de venderse, y el que lo vendía era también el que le prestaba al Estado.» | 39,0–45,9 | fin (cola) | ruta de ida y vuelta (bucle al inicio del short). Entrada: empuje. | - | - | - |
| tarjeta | (sin voz) | 45,9–47,4 | - | final {serie:"Historia de la corrupción en el Perú", episodio:"Episodio 2", titulo:"Los adelantos: el que vende es el que presta", minuto:"12:10", capitulos:[...], actual:"Los adelantos: el que vende es el que presta"}. Entrada: iris. | - | MÍNIMO: capítulo y minuto | sfx nota-final (5,04 s) bajo, o la cama sola |

**Suma:** 4,7 + 5,7 + 5,5 + 3,7 + 5,7 + 4,1 + 6,0 + 6,9 = 42,3 s de voz; pausas entre frases 3,3 s; inicio 0,3 s; cola 1,5 s. Total 47,4 s.

**El giro.** De cada 100 pesos de guano, 25 se pagan con papel que vale ≈ 5.

**El cierre.** La frase «el guano se gastaba antes de venderse, y el que lo vendía era también el que le prestaba al Estado» cierra y vuelve a f8 (bucle). Tarjeta final «Los adelantos: el que vende es el que presta», 12:10.

**Fuentes de lo que se ve:**

- Consignatario, comisión, adelantos: Quiroz p. 166 (comisión; hasta 1 % mensual), p. 167
- Cuarta parte pagada con papeles; descuento ≈ 80 %: p. 167 y n. 105 (Clay)
- Corregido: s08·f1 tenía sujeto ambiguo; se usa f2 (consignatario) después del gancho f8


## Lista de [NUEVA] para grabar

| Short | Texto | Tono (motor de voz) | Segundos (≈ 2,6 palabras/s) |
|---|---|---|---|
| sh01 | «¿Cuántas épocas de corrupción baja tuvo el Perú?» | [serious][calm] | 3,1 |
| sh05 | «Una piña: plata esponjosa, en forma de cono, hecha con mercurio.» | [calm][slowly] | 4,2 |
| sh08 | «¿Cómo salía la plata del Perú sin pagar impuesto?» | [serious] | 3,5 |

Ninguna trae un dato que no esté en los guiones con fuente: la de sh05 repite ep1·s05·f8 y f17; las preguntas de sh01 y sh08 no afirman nada.

## Lista de [PIEZA NUEVA]

- **serie** (sh01): puntos reales por década (1820–1990) del % del PBI, con una banda «BAJA» vacía y punteada; entra por puntos al compás de la voz; recibe `titulo`, `puntos[]`, `desde`, `banda_baja{etiqueta, rango}` y `fuente`. Lo mínimo: línea de puntos sobre eje con la banda; sin interpolar entre décadas.
- **sello** (sh01, sh03, sh04, sh05, sh07, sh08): parche de papel con texto en tinta negra que cae con peso sin deformar el texto (nunca estirar texto); rojo solo para IMPUNE. Props: `texto`, `fecha?`, `color?`. Mínimo: parche + caída + golpe.
- **camino** (sh05, sh08): variante de `cadena` con un paso saltado, punteado y en rojo (culpa), con un objeto que viaja por los pasos. Props: `pasos[]`, `salta`.

