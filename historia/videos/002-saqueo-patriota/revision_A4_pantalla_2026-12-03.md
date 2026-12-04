# Ep. 2 «Saqueo patriota» · revisión A4 de pantalla: el animatic al día con el motor A7 (3 de diciembre de 2026)

Sesión «Ep. 2 · pantalla». Archivos tocados: `animatic_escenas.py`, `animatic_construir.py`, `escenas.json` y
`public/videos/002-saqueo-patriota/musica/s08-a3.mp3`. **El motor no se tocó** (`historia/src/`, `historia/scripts/`), ni
`linea.json`, ni la voz. No se renderizó ningún MP4: solo cuadros sueltos con `renderStill`.

## 0. Veredicto

- **¿Se entiende?** Sí, igual que el A3. Lo que cambia es que ahora hay personas que reaccionan a lo que dice la voz, figuras
  que actúan donde antes había láminas quietas y referencias que ya no estorban la lectura.
- **¿Se siente?** A medias. Las caras y los ciclos le dan vida al corcho y a cuatro ventanas, pero el problema de fondo del A3
  sigue ahí: muchos cuadros de corcho casi vacíos mientras la cámara viaja (§5). Eso no se arregla con gestos.

## 1. Cómo se midió

| Medida | A3 (antes) | A4 (después) |
|---|---|---|
| Constructor | sin errores, **73 avisos** | sin errores, **65 avisos** |
| Anclas de voz comprobadas | 314 | 335 (21 nuevas: gestos y focos) |
| Duración | 17:26,7 | 17:29,9 (+3,2 s de respiro en s08) |
| `linea_comprobar.py` | sin errores | sin errores (15 `[VERIFICAR]`, de la sesión «rigor») |
| `typecheck`, `reglas`, `validar 002`, `roadmap --comprobar` | — | pasan |

- **Hojas de cuadros** del episodio entero, un cuadro cada 3 s, antes y después (350 cada una), con
  `out/a4/cuadros.mjs`: una copia fuera de git de `scripts/cuadros_episodio.mjs` que acepta `--json` (para dibujar el A3
  guardado) y el Chromium del contenedor. Cuadros cada 0,5 s en los tramos dudosos (V_VALLE, V_AREQUIPA).
- **Hoja antes/después** en esta carpeta: `contactos_a4_antes_despues.jpg` (Tudor, oficiales, caballero, corredor, recua y
  vecinos). Las hojas completas quedan en `historia/out/a4/` (fuera de git; se rehacen con el mismo comando).
- Pasadas del skill `estructura-visual-motion` sobre las hojas: lectura en miniatura, jerarquía y cuadro por cuadro en los
  cambios. **Pendiente:** verlo en movimiento (fundidos de 0,15 s, cadencia de los ciclos) y la prueba con otra persona.

## 2. Los 73 avisos del A3 y qué pasó con cada grupo

| Grupo | A3 | A4 | Qué se hizo |
|---|---|---|---|
| Referencias bajo 13 px (§24.8) | 65 | 62 | Ver abajo: 57 son una medida del motor, no un problema de la escena |
| Tiempo de lectura corto | 3 | 0 | V_BAHIA: el rótulo entra 0,8 s antes y su referencia (Markham) pasa a la esquina; V_VALLE: entra 1,0 s antes; V_CITY: «SEGUNDA PASADA, POR EL CARRIL DE AFUERA» (39 caracteres, antes 55) |
| Mascota que no persiste (§20.4) | 2 | 0 | s08: la toma de Higgsfield pegaba «unos cinco» con «Entonces» (0,0 s) y el cuervo duraba −0,7 s. Va un **respiro de montaje de 3,2 s** (`RESP["s08"]`), como los de s05 y s07: además cierra el párrafo de la cuenta de Clay (CLAUDE §8). s09: el cuervo de la mascota 10 llega 0,4 s antes y se queda hasta que la cámara sigue a 1849 (de 1,7 a 3,1 s) |
| Doble presentación de BOLÍVAR | 3 | 3 | Sin cambio: la ficha `OFICIALES DEL EJÉRCITO DE BOLÍVAR` nombra a Bolívar como contexto, no lo presenta de nuevo. Decide Gerson (§6) |
| Solapes de billetes | 3 (sin rótulo AVISO) | 0 | Se declaran en `SOLAPE_OK`: los tres billetes de s03 están en pila a propósito («emitía más billetes sin respaldo») |

**Las referencias.** De los 62 avisos que quedan, **57 son piezas de escenas anteriores** que el motor mide otra vez en los
planos generales de las escenas siguientes (ERARIO21, de s01, «mide 2,1 px» en s03 porque ahí solo se ve en una vista de tramo).
En su propia escena se leen. Es una medida del motor (`riel_motor`, «cámara más cercana mientras la pieza se ve», por escena),
no un error de la escena: se lo paso a la sesión del motor (§6). De los 8 que eran de su propia escena:

- **OFI_BOL** (s05, 11,0 px) e **INV1846** (s08, 12,5 px): plano cercano y quieto en el respiro que sigue a su frase (`cerca`,
  escala 1,15). Ya pasan. Primero se probó con `S.plano` del motor, que encuadra más piezas y **alejó** la cámara (0,68 y 0,84):
  se descartó.
- **Seis piezas del tablero del Ep. 1** en s01 (8,8–9,5 px): se dejan. Son el tablero del episodio anterior, que la cámara
  visita para recordar a Pezuela y el crédito público. Acercarla solo para leer una página sería mover la cámara sin un motivo
  de la voz.

Además, los textos de ventana que traían la página en el cuerpo («… · Q, P. 137», «… · MARKHAM 1892, P. 245», «… · V, P. 26»)
la separan solos a la esquina (§24.8, punto 7): `Tx` usa `riel_compone.separa_ref` y un patrón propio para Markham y
Vizcarra. Son 8 textos, entre ellos la palabra clave («ASÍ LO LLAMÓ ALFONSO W. QUIROZ» con «Q, P. 130» en la esquina).

## 3. Lo que pedía la revisión del Ep. 1 para el Ep. 2

| Pedido (`005-…/revision_A7_motor*_2026-12-03.md`) | Estado |
|---|---|
| Quitar `tono` de los sellos | Hecho: las tres actas pasaban `("…", "rojo"/"ocre"/"gris")`. El motor ya ignoraba el tono; ahora no lo llevan |
| `clase` de MINISTRO DE HACIENDA (`sigue`) y RARA VEZ (`hueco`) | Ya estaban |
| RECOMPENSADO, ARREGLADO y DEVOLVIÓ LA HACIENDA en `estado` | Los dos primeros ya salían `estado`. **DEVOLVIÓ LA HACIENDA salía `represalia`** (La Mar va con el bando `denuncio`, y el motor le daba el óvalo de «castigo a quien denunció»): decía lo contrario. Ahora va con `clase="estado"` |
| EXPULSADO de Monteagudo | `estado` (Monteagudo es `investigado`) |
| 28 px de cada sello | El constructor no avisa: pasan |
| `enfasis` en los carteles con color (§24.5) | Cinco textos que iban enteros en rojo llevan una sola palabra en color: IMPAGO (dos veces), «1 %», «≈ 5», «EL DOBLE» |
| `persona=` donde la imagen no nombra a su dueño | PAROISSIEN (`medallon-paroissien-v2` → `paroissien`), KINDER (silueta genérica `civil-1830-chistera` → `kinder`), LAFUENTE (`la-fuente-1825` → `la-fuente`) |
| `S.foco` en los tramos con varios actores | s02: San Martín (la expropiación), los vecinos que protestan, Monteagudo (los tesoros de las iglesias), Echenique |
| Ventana con figuras: pierde el empuje largo | V_VALLE, V_BONO, V_PATIO y V_AREQUIPA llevan figuras. En las hojas no se ve un plano que dependiera del empuje largo; hay que confirmarlo en movimiento |
| Letra chica en ocre de ventana | La pasa el motor sola |
| `S.cuenta` | No se puso: ningún par de fechas del riel la pide en una frase de la voz |

## 4. Expresiones y ciclos v7 (plan de `recursos_v7.md`)

**Gestos montados** (23 cambios en 17 fotos; lote A y lote B, sin reservas):

| Escena | Foto | Gestos y frase |
|---|---|---|
| s01 | SANMARTIN | resuelto (al clavarse) |
| s02 | MONTEAGUDO | neutral → firma («expropiaron a la élite comercial de Lima») |
| s02 | ECHENIQUE | neutral → recibe («José Rufino Echenique», con la flecha UNO DE LOS PREMIADOS) |
| s02 | COCHRANE (silueta) | erguido → se va («Quiroz le puso un nombre», cuando la fragata ya se fue) |
| s03 | TUDOR | escribe → indignado («llamó invasores») → denuncia (con la flecha «INVASORES») |
| s03 | BOLIVAR | neutral → resuelto («Siguió el mismo camino») → recibe («el Congreso lo recompensó») |
| s04 | PAROISSIEN | negocia |
| s04 | KINDER (silueta) | vende bono («Kinder vendía el préstamo en bonos») → trato («negocios privados») |
| s04 | LAFUENTE | ceño |
| s05 | ROBERTSON (silueta) | firma → presenta («una comisión del dos por ciento») |
| s06 | RICKETTS, BARRERE (siluetas) | cuenta; escribe → informa («La Fuente protegía el contrabando») |
| s07 | GAMARRA, CASTILLA | neutral → firma («dieron el primer contrato del guano») |
| s07 | PICKETT (silueta) | escribe → afirma («cincuenta por ciento») |
| s07 | VIDAL, FONSECA (silueta) | escribe → desconfía («el dinero que le ofrecía»); ofrece → rechazado («Si lo hubiera aceptado») |

**Quitados por caer con la cara fuera de cuadro** (el constructor avisó; §25.6.3 dice que no se mueve la cámara para
mostrarlos): San Martín «proclama» y «ordena», Monteagudo «ordena» y «se va», Paroissien «discreto», Kinder «retiene» y Clay
«escribe».

**No montados, a propósito:**

- **Paroissien «trato» y Vidal «rechaza»:** ya hay una imagen aparte con ese mismo gesto (`P_TRATO`, `VIDAL_FIRME`). Con el gesto
  en la foto habría dos presentaciones de la misma cara.
- **La Fuente (s06), Quirós (s07), Osma y Barreda (s09):** llevan los lentes de la exageración. Antes de los lentes, un gesto
  necesita la pose y los ojos de esa expresión en `scripts/caras_v7.json` (§25.7·5), que hoy solo tiene a Amat, Castelldosrius y
  Pezuela. Ese archivo es del motor: no lo toqué. Queda para la sesión del motor (§6).
- **Clay (s08), Castilla «encarga» (s09) y La Fuente en s09:** la cámara no los muestra en su frase (Clay está dentro de su
  ventana; Castilla, en 1840, con la cámara en 1848).
- **Las reservas** de `recursos_v7.md` (La Fuente 08, Castilla 04, Gamarra 03–04, Echenique 03–04, Kinder «encoge»): esperan a
  Gerson.

**Ciclos v7:**

| Dónde | Figura | Cómo |
|---|---|---|
| s02, corcho | dos vecinos de 1822 que protestan | grupo junto a su ficha, en espejo y desfasados |
| s02, V_VALLE | dos oficiales que piden recompensa | entran con «se entregó a oficiales», en bucle, desfasados; salen antes de los tres pasos |
| s04, V_BONO | el caballero que compra el bono | reemplaza la lámina quieta; paga y recibe el bono una vez |
| s05, V_PATIO | el corredor que se derrumba | una vez, con «se desplomó la bolsa» |
| s06, V_AREQUIPA | la recua y el arriero | caminan mientras avanzan; quietos antes y después |

## 5. Auditoría (estructura-visual-motion y direccion-historia)

Hojas de revisión, de mayor a menor capa.

| # | Momento | Observación | Hipótesis | Cambio | Resultado esperado | Cómo comprobar |
|---|---|---|---|---|---|---|
| 1 | V_AREQUIPA, 10:05–10:12 | A3: la recua y el arriero entran cortados contra el borde de abajo a la izquierda y el empuje hacia el volcán los saca de cuadro en 1 s | Las figuras estaban fuera del encuadre final del empuje | Subirlas al campo bajo el pueblo (sin tocar el empuje, que arma el corte por coincidencia con las velas de la fragata) | Se ve quién trae la plata mientras la voz lo dice | Cuadros cada 0,5 s: la recua camina en los cuatro (**hecho**) |
| 2 | V_VALLE, 3:43–3:48 | Los oficiales salían chicos y cortados contra el borde | Alto 280–300 px en un fondo ancho | Alto 400–430, más adentro | Se leen como oficiales con su papel | Cuadro de 3:45,5 (**hecho**) |
| 3 | s08, 14:41 (cuenta de Clay) | La toma pegaba la cifra con «Entonces»: sin respiro, la mascota 8 no cabía | Faltaba la pausa de párrafo (CLAUDE §8) | Respiro de montaje de 3,2 s | El dato «vale unos cinco» se asienta antes del «entonces» | Constructor: mascota 8 sin aviso (**hecho**); falta oírlo |
| 4 | Corcho, varios tramos (1:51–2:00, 10:48, 11:50, 12:42) | Cuadros casi vacíos: piezas chicas en una mesa grande mientras la cámara viaja | Del A3: los viajes por el riel pasan por tramos sin piezas | **No se tocó** (es dirección del A3) | — | Mirar en movimiento: si el viaje se siente como recorrido (§4 de CLAUDE.md) o como hueco |
| 5 | s02, 3:00 | Con el grupo de vecinos, el plano a la ficha se abre más y la ficha se ve más chica | El grupo cae debajo de la ficha, con aire entre los dos | Se deja: la ficha se sigue leyendo | — | Si en movimiento se pierde, bajar el alto del grupo o pegarlo a la ficha |
| 6 | V_AREQUIPA, 10:10 | El rótulo de abajo rozaba las patas de la mula al final del empuje | La recua pisaba cerca del borde inferior del encuadre final | Subirla 50 px (a 20 px seguía rozando) | La mula camina sobre el campo, libre del rótulo | Cuadros de 10:08,5 y 10:14,5 (**hecho**) |

**Lo que funciona y no hay que romper:** los gestos de Tudor (escribe → indignado → dedo alzado) leen la denuncia sin un
rótulo más. El caballero que paga y recibe el bono explica «quien lo compraba le prestaba al Perú» con la imagen. El corredor
que se agarra la cabeza es el único movimiento en la ventana de la bolsa, y va con su frase.

**direccion-historia:** el respiro de s08 cumple «quietud antes del golpe» y el párrafo de §8. Ningún gesto afirma un hecho que
la voz no dice (§25.1·6). A Bolívar «recibe» se le dio la mano en el pecho, sin sonrisa, como pedía `recursos_v7.md`. El rojo
ahora queda en una sola palabra por cartel: IMPAGO, «1 %», «≈ 5», EL DOBLE.

## 6. Lo que no es de esta sesión (lo anoto, no lo cambié)

- **Motor (sesión del Ep. 1):** (a) la medida de la referencia (§24.8·4) debería contar solo la escena donde la pieza se clava, o
  saltarse los planos que se abren (`abre`): hoy da 57 avisos que no son problemas. (b) `caras_v7.json` necesita pose y ojos de
  La Fuente, Quirós, Osma y Barreda si se quieren gestos antes de sus lentes.
- **`linea.json` (sesión «rigor»):** ninguna ancla falla; 15 hitos siguen con `[VERIFICAR]`.
- **Música:** `s09-a3.mp3` pesa 3,0 MB (la regla de §1.1·5 es de 2 MB o menos por escena). Ya pasaba en el A3; la música a3 es
  provisional.

## 7. Correcciones de la sesión «rigor» (`correcciones_pantalla_2026-12-03.md`)

Aplicadas la 1 (FORTUNA: AL MENOS 200 000 PESOS), la 2 (ADELANTOS: HASTA 12 % AL AÑO y HASTA EL DOBLE), la 3 (75 · EL RESTO) y
la 5 (REMEDIO: UN JUICIO, «UN MAL MAYOR»). La 4 y la 6 no estaban en el animatic, como dice ese mismo documento. Ninguna rompió
el constructor.

## 8. Lo que decide Gerson

1. Si se montan los gestos del **lote B** (San Martín, Monteagudo, Castilla, Gamarra, Bolívar en s03…): están montados porque son
   acciones que la voz narra; se quitan borrando una línea cada uno.
2. **Doble presentación de Bolívar** en OFI_BOL: dejar el nombre en la ficha o reescribirla.
3. **Echenique joven o maduro** (`recursos_v7.md`, «Lo flojo»): hoy, la cara madura del medallón con el gesto «recibe».
4. Las **seis referencias del tablero del Ep. 1** en s01 (8,8–9,5 px): aceptarlas o subir `REF.min` en el motor.
5. Las **reservas** de `recursos_v7.md`.
6. **Licencia comercial de Higgsfield:** sigue `[VERIFICAR]`.

## Tiempos

Humano, agente y render: no medidos (`null` en el roadmap).
