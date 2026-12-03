# Auditoría del texto en pantalla y de los sellos · Ep. 1 A6 · 3 de diciembre de 2026

Encargo de Gerson después de ver el A6: aplicar la teoría del color solo a la tipografía del texto, aplicar diseño y
animación solo al texto («está bien, pero puede ser mejor, más expresivo») y auditar los sellos, porque muchos «no se
notan por contraste». Se usaron las skills `teoria-del-color`, `diseno-y-animacion` y `escribidor-escribano`. Este
documento no toca código ni renderiza: cada propuesta dice en qué archivo cae y qué cambia, para que la aplique otra
sesión con el visto bueno de Gerson.

## 1. Resumen

El texto del A6 se lee bien en casi todos los casos que el motor ya mide. La cartela de ventana con papel da 10,2:1 en
el peor fondo, las fichas del corcho dan 14,3:1 y el acta da 13,9:1. Los problemas están en cuatro lugares que el motor
no mide o mide sobre el valor del código y no sobre el cuadro entregado.

1. **Los sellos sobre fotos no se ven, y es por cómo se entintan.** El sello usa `mix-blend-mode: multiply` sobre lo que
   tenga debajo. Sobre la hoja del acta da 5,2:1 (rojo) y 6,3:1 (gris), y en el cuadro se miden 4,0–4,7:1. Sobre una foto
   cae a 2,4–4,1:1, y sobre una silueta oscura a **1,25–1,32:1 en cualquier tono**: el sello PRESO de Alasta es
   literalmente invisible. Cuando la pieza queda fuera del presupuesto de atención, el filtro de atenuación también
   apaga al sello (gris sobre Pezuela: de 2,94 a 2,12:1).
2. **Los colores de los sellos dicen cosas que chocan con los bandos.** El rojo, que en la serie es corrector y culpa,
   sella a dos denunciantes (ACUSADO en Ulloa, APRESADO Y EJECUTADO en Túpac Amaru II). El azul de ABSUELTO, sobre un
   investigado (Guirior), está a 0,086 OKLab del añil de los denunciantes. El gris sella cinco veredictos distintos, y
   SIN PENA REGISTRADA sale en gris lleno, aunque `selloDe()` lo manda «apagado y hueco» para que no se lea como pena.
3. **La letra chica pierde contraste al llegar al cuadro.** La línea de fuente (IBM Plex Mono Regular de 20–24 px, ocre
   oscuro) da 6,0:1 en el código y se mide entre 2,3 y 3,7:1 en el MP4. El título de tramo del riel pasa de 5,6:1 a
   3,0:1. El A6 está exportado a 960 × 540, y a esa escala un trazo de 1 px se mezcla con el papel.
4. **Las cifras se achican solas.** La imprenta del canal (IM Fell) tiene números de estilo antiguo: el «0» mide el 61 %
   de una mayúscula y el «3» baja de la línea. «3 BARCOS», «25 %» y «1784» se leen más chicos que las palabras que los
   rodean, justo donde la cifra es el dato.

En expresividad, todo cartel de ventana entra igual (aparece en 0,6 s con opacidad) y toda pieza del corcho cae igual.
El texto no distingue una fecha de una cifra, de un nombre, de una cita o de un concepto. Las propuestas de §6 le dan a
cada tipo de dato una entrada con significado, sin deformar letra y dentro de las reglas del canal.

## 2. Método: qué se midió y qué se infirió

**Medido en el código.** Se leyeron los estilos de `src/escenas/Riel/Escena.tsx`, `src/escenas/Mesa/Escena.tsx`
(capas `texto` y `Etiqueta`), `src/components/expediente/{Acta,Bandos,Linea,Flecha,Foto,Corcho,Recorte,Recreacion,MapaPapel}.tsx`,
`relaciones.ts`, `scripts/riel_compone.py` (niveles, cartela, acento) y `scripts/riel_piezas.py` (`cierre_negro`), y los
sellos de `animatic_escenas.py` y `escenas.json`. Los contrastes se calcularon con las funciones de la skill
`teoria-del-color` (luminancia relativa, WCAG, OKLab y simulación de Machado 2009 con severidad 1). Las capas
translúcidas se compusieron en sRGB codificado, como lo hace el navegador. Los filtros CSS (`saturate`, `brightness`,
`grayscale`) se aplicaron con sus matrices sobre sRGB codificado. El sello se modeló como multiplicación con su
opacidad: `fondo × (1 − a + a × tinta)`.

**Medido en el cuadro.** Se sacaron con ffmpeg cuadros sueltos de `out/ep1-a6.mp4` en los trece tiempos pedidos y
doce más, un segundo y medio después de cada sello (las horas salen de `escenas.json`: voz, respiros y cola de cada
escena; la suma da 1096,3 s, igual que el MP4). En cada caja de texto se tomó la luminancia de los percentiles 2 y 98.
Sobre las actas (fondo parejo) se usó el percentil 5 contra la mediana.

**Inferido, no medido.**

- El MP4 del A6 es de **960 × 540**. Las cifras medidas en el cuadro son el piso a esa escala: el antialias baja el
  contraste de los trazos finos. A 1080p deberían subir; no se comprobó porque el encargo prohíbe renderizar.
- Sobre fotos, el percentil oscuro lo pone la propia imagen y no la tinta. Por eso el contraste de un sello sobre foto se
  dio con el cálculo de la tinta sobre la **mediana real de la foto en ese cuadro**, no con percentiles.
- Que Playfair Display y EB Garamond traen la variante `lnum` (cifras alineadas) se infirió buscando la etiqueta en el
  archivo de la fuente; hay que confirmarlo en un render de prueba del laboratorio.
- Los umbrales de OKLab (pares bajo ~0,06 dan problemas, desde ~0,12 aguantan) son la referencia del cuaderno de la
  skill, no una norma.

Umbral aplicado: el de §22.5 de `DIRECCION_EXPEDIENTE.md`, que es más estricto que WCAG: 4,5:1 para todo texto salvo el
nivel 1 de ventana (46 px), que pide 3:1. Para el marco y la tinta de un sello, que funcionan como marca gráfica, 3:1.

## 3. Inventario de estilos de texto y su contraste

Tamaños en px de pantalla a 1920 × 1080 (en el corcho, px del mundo antes de la cámara). «Cuadro» es lo medido en el
MP4 a 960 × 540. En negrita, lo que no llega al umbral.

| # | Estilo | Familia · tamaño · peso | Color sobre fondo | Entra y sale | Código | Cuadro |
|---|---|---|---|---|---|---|
| 1 | Cartela de ventana, nivel 1 (título) | IM Fell 46 · 400 | papel `#ede4d3` sobre placa `rgba(20,16,12,.86)` | aparece 0,6 s, opacidad; sale 0,45 s | 10,21 (peor: sobre blanco) | 9,72 |
| 2 | Cartela, nivel 2 (dato) | IM Fell 34 · 400 | papel / DOR `#f3d58a` / ROJ `#f3a08c` | igual que 1 | 10,21 / 9,01 / 6,27 | — |
| 3 | Cartela, nivel 3 (fuente) | Plex Mono 22–24 · 400 | ocre `#c2a878` | igual que 1 | 5,62 | **3,72** |
| 4 | Cartela **apagada** por el acento o el presupuesto | la que tenga | filtro `grayscale(.56) brightness(.615)` | baja en 0,5 s | ocre **3,01** · ROJ **3,21** · DOR **4,47** · papel 4,97 | DOR **3,76** |
| 5 | Cartela en rojo o verde de la paleta | — | `#b3261e` / `#5e6b4e` | — | **1,97** / **2,26** (el motor falla si aparece) | no aparece |
| 6 | Etiqueta pegada a un objeto (Mesa) | IM Fell 26×1,1–1,7 · Mono 0,7× | papel y ocre sobre `rgba(36,26,19,.94)` | cae 0,32 s con asiento | 11,43 / 6,30 | 5,48 (apagada) |
| 7 | Tira del corcho, texto | Special Elite 24–34 | tinta `#231a12` sobre papel `#f1eadb` | cae 0,3 s tenso, escala 1,18→1 | 14,28 (atenuada 8,20) | 9,41 |
| 8 | Tira y ficha, `sub` | Plex Mono 0,56–0,62 × `tam` (≈ 14–21) | ocre oscuro `#6b5332` sobre papel | con la pieza | 6,03 (atenuada 4,63) | **2,57** |
| 9 | Ficha, título | IM Fell 1,12 × `tam` | tinta sobre papel | con la pieza | 14,28 | 6,85 (atenuada) |
| 10 | Cabecera de ficha y pestaña de bando | Special Elite 0,6 × `tam` · Oswald 600 | `#f6f0e2` sobre almagre / añil / SIN BANDO `#8a7a62` / raya ACUSADO `#a2543e` | con la pieza | 8,28 / 5,72 / **3,67** / 4,77 | — |
| 11 | Riel: año de la cinta | IM Fell 46 | tinta sobre `#ebe2cf` | con la cinta | 13,28 | — |
| 12 | Riel: título de tramo | Special Elite 24 · espaciado 0,1 em | ocre oscuro sobre `#ebe2cf` | con la cinta | 5,61 | **3,01–3,82** |
| 13 | Riel: rótulo de barra de duración | Special Elite 27 | `#f6f0e2` sobre almagre / añil / ocre oscuro (opacidad 0,72–1) | cuando la barra ya lo contiene | 7,61–8,28 / 5,72–5,96 / 6,18–6,35 | 5,16–5,61 |
| 14 | Hito: fecha y rótulo | IM Fell 36 · Special Elite 26 | tinta sobre `#f1eadb`; opacidad 0,82–1 | escala 1,25→1 en 0,3 s, rebote | 14,28 | 4,75 |
| 15 | Hito: fuente | Plex Mono 20 | ocre oscuro sobre `#f1eadb` | con el hito | 6,03 | **2,27** |
| 16 | Riel de cuadro: cursor | Special Elite 26 | tinta sobre `#a8862f` | sigue al año | 4,98 (justo) | — |
| 17 | Riel de cuadro: años | Plex Mono 21 · opacidad 0,8 | tinta sobre `rgba(235,226,207,.94)` | — | 7,64 | — |
| 18 | Rótulo de flecha | Special Elite 30 × escala | color de la relación sobre `#ede4d3` | baja 18 px y se asienta, 0,32 s | 4,91–13,55 | 7,34 |
| 19 | Pie de foto | Special Elite ≥ 18 | tinta sobre `#e9e1cf` | con la foto | 13,9 | **4,23** |
| 20 | Acta: etiqueta de casilla | IM Fell 25 | ocre oscuro sobre `#efe7d6` | con la hoja | 5,87 | 5,63 |
| 21 | Acta: valor | Special Elite 28–46 | tinta | a máquina, 28 letras por segundo | 13,90 | 12,87 |
| 22 | Acta: fuente | Plex Mono 23 | tinta | a máquina | 13,90 | 9,06 |
| 23 | Cita a pantalla llena | EB Garamond 44 | papel sobre el corcho oscurecido | aparece 0,8 s, solemne | 14,25 | 14,04 |
| 24 | Cita: fuente | Plex Mono 22 | ocre | aparece | 7,85 | 6,17 |
| 25 | Cierre: PRÓXIMO EPISODIO | Plex Mono 46 | ocre sobre `#0b0a09` | aparece 0,8 s | 8,63 | 8,78 |
| 26 | Cierre: título | Playfair 150 · **400** | papel | crece 0,6→1 en 0,9 s, solemne | 15,67 | 15,95 |
| 27 | Cierre: pregunta | IM Fell 34 · opacidad 0,85 | papel | aparece | 11,32 | 11,40 |
| 28 | Marca RECREACIÓN | Special Elite / Plex Mono 13–22 | tinta sobre papel, o papel sobre `rgba(35,26,18,.82)` | con la imagen | > 10 | — |

Rótulos de flecha por relación (estilo 18), en el código y con la pieza atenuada:

| Relación | Tinta | Sobre `#ede4d3` | Atenuada |
|---|---|---|---|
| pago | `#b3261e` | 5,18 | 5,23 |
| cargo | `#2c4a73` | 7,13 | 5,30 |
| protección | `#3f5a34` | 6,11 | 4,66 |
| denuncia | `#231a12` | 13,55 | 7,84 |
| deuda | `#5b3f78` | 6,86 | 5,14 |
| parentesco | `#7a4a1c` | 5,89 | 4,68 |
| castigo | `#43474f` | 7,39 | 5,26 |
| flujo | `#7d5a12` | 4,98 | **4,14** |
| contrato | `#1d5c5c` | 6,08 | 4,81 |
| despojo | `#5a1f38` | 9,86 | 6,72 |
| favor | `#4f6470` | 4,91 | **3,92** |

Qué dicen las dos tablas:

- **Lo que pasa en el código y falla en el cuadro es letra fina y chica** (estilos 3, 8, 12, 15 y 19). Las cinco usan
  Plex Mono Regular o Special Elite entre 14 y 24 px, con espaciado ancho y un color medio (ocre u ocre oscuro). Al
  exportar a la mitad, el trazo queda en 1 px y se mezcla con el fondo. Es la letra de las fuentes («Q, P. 94»), que el
  canal pide por rigor: no puede ser la que menos se lee.
- **El apagado de §22.4 y §22.5 apaga también la lectura** (estilo 4). El cartel apagado sigue en pantalla, porque el
  tablero acumula; si sigue ahí, tiene que poder leerse. Hoy el ocre apagado queda en 3,0:1.
- **SIN BANDO** (`#8a7a62`, 3,67:1) y dos rótulos de flecha atenuados (favor y flujo) quedan bajo 4,5:1.
- El cierre y la cita están sobrados de contraste. Su problema no es de color, sino de peso (§6.6).

## 4. Los bandos y el rojo: ¿siguen significando una sola cosa?

| Par | ΔE OKLab | Peor caso simulado | Lectura |
|---|---|---|---|
| almagre `#7B2D18` · añil `#3E5C9E` | 0,220 | 0,198 (deutan) | Bien separados en color; en gris, 1,45:1. La forma y la palabra de la pestaña cargan la diferencia, como se decidió |
| almagre · rojo corrector `#b3261e` | 0,115 | **0,057 (protan)** | Con protanopía el investigado y el sello rojo se confunden (`#433B15` y `#534A1B`) |
| añil · azul de sello `#2c4a73` | 0,086 | 0,080 (tritan) | ABSUELTO se lee como «del bando que denunció» |
| añil · azul de la flecha de cargo `#2c4a73` | 0,086 | 0,080 | Ya anotado en `Bandos.tsx`; aceptable en flecha porque la forma (en L) lo distingue |
| almagre · sello «apagado» `#8a4b3e` | 0,082 | 0,077 (deutan) | SIN PENA REGISTRADA, si se usara como manda el código, se acerca al bando investigado |

Tres usos del A6 rompen el significado:

1. **El rojo en un denunciante.** ACUSADO (Ulloa, s06) y APRESADO Y EJECUTADO (Túpac Amaru II, s07) van en rojo. Por
   `CLAUDE.md` §1.3, el rojo es la culpa y el corrector. Sobre un marco añil, el rojo dice «este es culpable», y lo que
   el libro cuenta es una **represalia**: a Ulloa lo acusaron de lo que él denunció.
2. **El azul en un investigado.** ABSUELTO en Guirior usa `#2c4a73`, que con el añil del bando opuesto forma un par
   cercano. El espectador que aprendió «azul = denunció» lee en Guirior algo que el libro no dice.
3. **Cinco veredictos en el mismo gris.** SEPARADO DEL CARGO, PRESO, SIN PENA REGISTRADA, PRESOS Y SIN BIENES y DEPUESTO
   comparten tinta, marco y peso. SIN PENA REGISTRADA debía ir en tono `apagado` y forma hueca (`Acta.tsx`, comentario
   de `ENTINTADO`, y `DIRECCION_EXPEDIENTE.md` §3). En `animatic_escenas.py` (líneas 574 y 579) se escribió `"gris"`
   a mano y se saltó `selloDe()`.

Entre los tonos de sello, con deficiencia simulada, se tocan: rojo con ocre (0,017), apagado con ocre (0,039), azul con
violeta de CONTINÚA (0,044), rojo con apagado (0,048) y apagado con gris (0,051). **El color de un sello no puede ser la
señal del veredicto**; la forma y la palabra sí.

## 5. Los sellos, uno por uno

Tintas de `Acta.tsx` (`TONOS`); opacidad 0,92 (0,90 el hueco), multiplicadas sobre lo que hay debajo y con
`FiltroDesgaste`. Contraste de la tinta contra su propio fondo, calculado sobre la mediana real del cuadro.

| Sello | Dónde | Tono | Fondo real | Contraste | Qué se ve en el cuadro |
|---|---|---|---|---|---|
| SEPARADO DEL CARGO | foto de Castelldosrius, s03 (274,3 s) | gris `#4a4d52` | retrato `#9C835A`, tapado por la gorra, la cadena y los billetes | **3,66**, y tapado en más de la mitad | Se adivina «SEPARADO» detrás de la utilería |
| SEPARADO DEL CARGO | acta, s03 | gris | hoja `#efe7d6` | 6,27 (cuadro 4,59) | Se lee |
| ACUSADO | foto de Ulloa, s06 (584,9 s) | rojo | piel `#BF866A` | **2,99** | Se lee porque es corto y grande; rojo sobre la cara de un denunciante |
| ACUSADO | acta de Ulloa, s06 | rojo | hoja | 5,23 (cuadro 4,03) | Se lee; dice culpa donde hay represalia |
| PRESO | silueta de Alasta, s06 (654,8 s) | gris | silueta `#2b2420` | **1,27** | Invisible: solo se ve el marco claro sobre el fondo de la foto |
| APRESADO Y EJECUTADO | retrato de Túpac Amaru II, s07 (723,9 s) | rojo | retrato `#A06C51` | **2,54** | Dos renglones apretados sobre la cara; «EJECUTADO» se pierde en el pelo |
| ABSUELTO | foto de Guirior, s08 (780,7 s) | azul `#2c4a73` | retrato `#AA8C77` | 4,21 | Se lee; el color dice «denunció» |
| SIN PENA REGISTRADA | foto de Amat, s08 (812,7 s) | gris lleno (debía ser apagado hueco) | retrato atenuado `#6B6259` | **2,62** | Casi invisible bajo los lentes y la cadena |
| SIN PENA REGISTRADA | acta de Amat, s08 | gris lleno | hoja | 6,27 (cuadro 4,66) | Se lee, pero igual que una pena |
| PRESOS Y SIN BIENES | ficha de los empleados, s08 (851,3 s) | gris | mitad papel, mitad corcho `#7a5530` | 6,34 en el papel, **2,45 en el corcho** | El sello se sale de la ficha y su mitad de abajo desaparece en el corcho |
| DEPUESTO | foto de Pezuela, s10 (968,6 s) | gris | retrato `#826A54`; atenuado, `brightness .74` | **2,94**; atenuado, **2,12** | Se lee «DEPUESTO» si se busca |

La misma tinta sobre cada fondo, para ver que el problema es el soporte y no el tono:

| Tinta | Acta | Ficha | Corcho | Piel clara | Retrato medio | Retrato oscuro | Silueta |
|---|---|---|---|---|---|---|---|
| rojo `#b3261e` | 5,23 | 5,27 | 2,09 | 2,99 | 2,54 | 2,44 | 1,26 |
| apagado `#8a4b3e` | 4,92 | 4,98 | 2,14 | 3,18 | 2,67 | 2,38 | 1,25 |
| tinta `#231a12` | 11,74 | 11,90 | 2,85 | 5,62 | 4,09 | 3,14 | 1,32 |
| azul `#2c4a73` | 6,75 | 6,81 | 2,55 | 4,39 | 3,45 | 2,69 | 1,28 |
| ocre `#7d5a12` | 4,89 | 4,90 | 2,18 | 3,27 | 2,72 | 2,37 | 1,24 |
| gris `#4a4d52` | 6,27 | 6,34 | 2,45 | 4,06 | 3,22 | 2,62 | 1,27 |
| CONTINÚA `#4a2f7a` | 7,75 | 7,88 | 2,60 | 4,54 | 3,50 | 2,82 | 1,29 |

Ninguna tinta multiplicada pasa 3:1 sobre corcho ni sobre silueta, y ninguna salvo la negra pasa 4,5:1 sobre un retrato.
Cambiar de tono no basta: **el sello tiene que llevar su propio fondo**.

Hay además un problema de tamaño. Sobre una foto de 200 px de ancho, el sello mide 184 px de dibujo; con tres renglones,
la letra de `SelloTinta` queda en 42 × 184 / 380 ≈ 20 px del mundo, y con la cámara del corcho a escala cercana a 0,7
llega a unos 14 px de pantalla a 1080 (7 px en el A6). Es letra de nivel 3 para el dato que cierra el acta.

### Corrección propuesta para cada sello

El sistema completo va en §6.1 y §6.2. Aplicado al A6:

| Sello | Forma | Tinta | Soporte | Lugar y tamaño |
|---|---|---|---|---|
| SEPARADO DEL CARGO | rectángulo (pena del Estado) | tinta `#1E1712` | parche de papel | franja del pie, por encima de la utilería (z mayor) |
| ACUSADO (Ulloa) | óvalo (represalia contra quien denunció) | tinta | parche de papel | franja del pie; en el acta, igual |
| PRESO (Alasta) | óvalo | tinta | parche de papel, obligatorio sobre silueta | franja del pie |
| APRESADO Y EJECUTADO | óvalo, dos renglones | tinta | parche de papel | franja del pie, ancho 1,1 × foto |
| ABSUELTO (Guirior) | rectángulo | tinta (sale el azul) | parche de papel | franja del pie |
| SIN PENA REGISTRADA (Amat) | marco punteado, hueco (`selloDe`) | tinta, peso 500 | parche de papel | franja del pie, por encima de la cadena |
| PRESOS Y SIN BIENES | rectángulo | tinta | dentro de la ficha (no sale al corcho) | esquina inferior, ancho 0,62 × ficha, sin desborde |
| DEPUESTO (Pezuela) | rectángulo | tinta | parche de papel | franja del pie |
| IMPUNE (cuando aparezca) | rectángulo de marco grueso | **rojo** `#b3261e`, el único sello rojo | parche de papel | franja del pie |

Con parche de papel al 88 % sobre la silueta, la tinta gris pasa de 1,27 a 5,76:1 y el rojo de 1,26 a 4,86:1; sobre el
retrato de Túpac Amaru II, el rojo pasa de 2,54 a 4,88:1. Con tinta negra sobre papel se llega a 13,9:1.

## 6. Propuestas, ordenadas por impacto

Cada una dice dónde se aplica, qué cambia en qué archivo y qué significa. Ninguna mueve un dato ni una ancla de voz.

### 6.1 Los sellos llevan su propio papel (impacto: alto)

**Dónde.** Todo sello sobre una foto, una ficha o el corcho.

**Qué cambia.** `SelloTinta` (`src/components/expediente/Acta.tsx`, líneas 104–134) recibe `soporte: 'directo' | 'papel'`.
Con `papel`, dibuja primero un rectángulo de papel `#efe7d6` al 88 % de opacidad, con el mismo radio y el mismo
desgaste que el marco, y encima la tinta en multiplicar. En el acta sigue `directo`, porque la hoja ya es papel. En
`src/escenas/Riel/Escena.tsx` (líneas 113–116 para la foto, 130–133 para la ficha) el sello pasa a `soporte="papel"`,
se apoya en la franja del pie (`top: '82%'`) en vez del centro de la cara (`58%`) y va en una capa por encima de la
utilería y de los recortes pegados. El sello de ficha deja de desbordar: `right` y `bottom` en 0,04 × ancho, dentro.

**Tamaño.** El motor (`riel_compone.py`) calcula la letra del sello en pantalla con la escala de la cámara en el
momento en que cae, y la sube hasta 28 px de pantalla como mínimo, ensanchando el sello hasta 1,1 × el ancho de la foto.
Un sello de pena no es letra de nivel 3.

**Atenuación.** El sello queda fuera de `filtroAtenua` (Escena.tsx, líneas 69–70 y 160–166): se pinta en una capa
hermana de la pieza, a la que se le aplica como mucho `brightness(.9)`. El veredicto es lo que el tablero acumula;
no se apaga con la pieza.

**Significado.** El sello es un papel que alguien pegó y timbró sobre la foto: se sigue leyendo como expediente, no
como un efecto encima de una cara, y deja de depender de lo que haya debajo.

### 6.2 Un sistema de sellos por forma, con el rojo reservado a IMPUNE (impacto: alto)

**Dónde.** `TONOS`, `ENTINTADO` y `selloDe()` en `Acta.tsx`; las llamadas a mano de `animatic_escenas.py` (líneas 261,
265, 452, 489, 493, 522, 559, 574, 579, 598 y 630).

**Qué cambia.** La forma dice qué clase de veredicto es, la palabra dice cuál, y el color solo marca la culpa:

| Clase | Forma | Tinta | Ejemplos |
|---|---|---|---|
| Pena o decisión del Estado sobre un investigado | rectángulo, marco grueso | tinta `#1E1712` | SEPARADO DEL CARGO, DEPUESTO, CASTIGADO, ABSUELTO, PRESOS Y SIN BIENES |
| Represalia contra quien denunció | óvalo, doble filete | tinta `#1E1712` | ACUSADO (Ulloa), PRESO (Alasta), APRESADO Y EJECUTADO |
| Hueco del registro | marco punteado, letra 500 | tinta `#1E1712` al 80 % | SIN PENA REGISTRADA, EL LIBRO NO LO DICE, MURIÓ ANTES DEL JUICIO |
| Juicio del canal con fuente | rectángulo, marco grueso | rojo `#b3261e` | IMPUNE (solo cuando el libro lo respalda) |
| El caso sigue | banderín | violeta `#4a2f7a` | CONTINÚA EN EL EP. 2 |

`selloDe()` devuelve también la clase, y `S.mod(..., sello=...)` deja de aceptar un tono suelto: recibe la clase o el
`que_le_paso` del reparto, para que nadie vuelva a escribir `"gris"` a mano.

**Significado.** El azul y el rojo vuelven a significar una sola cosa cada uno: el añil es «denunció» y el rojo es
«culpa». La represalia se ve distinta de la pena sin depender del color, así que sobrevive a la protanopía (donde rojo y
almagre quedan a 0,057) y a la escala de grises. ABSUELTO deja de parecer del otro bando.

### 6.3 Las cifras se ven del tamaño de su peso (impacto: alto)

**Dónde.** Toda cartela, etiqueta, hito y fecha de ficha con números en IM Fell (estilos 1, 2, 6, 11 y 14): «3 BARCOS
FRANCESES», «25 %: LA CUARTA PARTE», «LA CORONA ABOLIÓ, EN 1784», «77 AÑOS DESPUÉS DEL INFORME DE 1749».

**Qué cambia.** IM Fell no tiene cifras alineadas (medido: el «0» mide 42 px y la «H» 69 px a 100 px de cuerpo; el «3»
y el «7» bajan 23 px de la línea). En la capa `texto` de `src/escenas/Mesa/Escena.tsx` (línea ~292), cada racha de
dígitos con sus signos (`25 %`, `100 000`, `1758-1764`) se envuelve en un `<span>` con `fontFamily: fuente.titulo`,
`fontVariantNumeric: 'lining-nums'` y `fontWeight: 600`, a 1,08 del cuerpo. Lo mismo en `Linea.tsx` (líneas 195 y
293) y en los títulos de ficha de `Escena.tsx` (línea 126). `riel_compone.medir_texto` tiene que medir el `<span>` con
Playfair para que la caja siga siendo exacta.

**Cifras que cuentan, con fidelidad.** La skill `diseno-y-animacion` prohíbe hacer subir una cifra desde cero, porque
mostraría como dato un valor que no existe. Se permite pasar entre **dos cifras reales del libro**, con el peso
`trasladar` en 0,48 s, sin decimales intermedios: de 59 % (1750–59) a 55 % (1760–69) en la cuenta de s10, o de 200 a
30 000 pesos en la yuxtaposición de s00. Una cifra sola entra entera y se asienta (§6.5).

**Significado.** El número es el dato: si se achica, la pantalla le quita peso a lo que la voz subraya.

### 6.4 La letra de las fuentes se lee en el cuadro (impacto: alto)

**Dónde.** Estilos 3, 8, 12, 15 y 19: «Q, P. 94», «Quiroz pp. 87-88», el título de tramo del riel y los pies de foto.

**Qué cambia.**

- El nivel 3 sube de 24 a **26 px** en ventana y en corcho (`TIPO_VENTANA[3]`, `TIPO_CORCHO[3]` en `riel_compone.py`,
  líneas 37–38), y nada con texto baja de ese nivel: el `sub` de tiras y fichas pasa de 0,56–0,62 × `tam` a
  `max(26, …)` (`Escena.tsx`, líneas 85 y 128; `alto_ficha` en `riel_compone.py`).
- La familia pasa a **IBM Plex Mono SemiBold** (ya cargada, `fuentes.ts`), con `fontWeight: 600` y el espaciado de
  0,14 em bajado a 0,06 em: el trazo engorda y la palabra se compacta.
- El ocre oscuro de la letra chica sobre papel pasa de `#6b5332` (6,03:1; atenuado 4,63) a **`#4f3c22`** (8,76:1;
  atenuado 6,07; sobre la cinta, 8,15). Va en `Escena.tsx` (`OCRE_OSCURO`), `Linea.tsx` (línea 132) y la `ETIQUETA`
  del acta, que puede quedarse en `#6b5332` porque es IM Fell de 25 px y se midió en 5,63:1.
- El título de tramo del riel (`Linea.tsx`, línea 225) pasa a Special Elite 26 con el mismo `#4f3c22`.
- `riel_comprueba.py` mide también el contraste **en el cuadro**: sobre la hoja de cuadros de
  `scripts/cuadros_episodio.mjs`, percentil 2 y 98 de cada caja de texto conocida, con un aviso por debajo de 3:1.

**Significado.** La fuente es la marca de rigor del canal. Si es lo que menos se lee, el rigor queda de adorno.

### 6.5 Cada tipo de dato entra a su manera (impacto: medio alto)

**Dónde.** Capa `texto` de Mesa y tiras y fichas del corcho. Hoy todo cartel aparece igual en 0,6 s y toda tira cae
con escala 1,18.

**Qué cambia.** `capa_txt` (`scripts/riel_motor.py`, línea 228) infiere una `clase` y la pasa a la capa; Mesa
(`Escena.tsx`, rama `texto`) y `Dibuja` (`Riel/Escena.tsx`) la usan. La inferencia es por forma del texto, y quien
escribe la escena puede declararla:

| Clase | Cómo se reconoce | Entrada | Qué significa |
|---|---|---|---|
| Fecha | empieza con año o rango (`1758`, `1707-1710`) | el cursor del riel llega primero; la fecha se desliza 24 px desde el lado del riel por donde vino el tiempo, `corto` (0,2 s) con `llegar`, y no aparece antes de que el cursor se detenga | La fecha es un lugar en la línea: se llega a ella |
| Cifra | tiene dígitos y no es fecha (`25 %`, `100 000 PESOS`) | entra entera, sin conteo; un golpe de asiento de 2 px (`asienta`) y, si es el dato fuerte de la escena, el subrayado del corrector 0,4 s después (`TrazoRojo`, ya existe) | El peso del dato, sin exagerarlo |
| Nombre | etiqueta de persona o título de ficha con nombre propio | a máquina, a 40 letras por segundo, con el texto completo reservado (como en `Acta.tsx`, `reserva`) | Se anota en el expediente |
| Cita | empieza con «  | las comillas de apertura entran primero, en ocre y a 1,3 × el cuerpo; después los renglones, de a uno con 0,25 s de desfase, `solemne`; la página al final | Habla otro; la cita se recibe, no se teclea |
| Concepto | contiene « = » (`REPARTO = VENTA FORZADA…`, `VEEDOR = …`) | el término primero; el signo y la definición 0,3 s después, desde la derecha | La definición se construye: término, igualdad, sentido |
| Fuente | empieza con `Q, P.`, `QUIROZ`, `SEGÚN` | sin movimiento: aparece en 0,2 s, `lineal` | Respalda; no compite |

Las tres reglas del canal se cumplen: nada se deforma (solo traslado, opacidad y escala uniforme del bloque entero en
el sello), todo se anima con `tramo` y sus pesos, y el tiempo de lectura (17 caracteres por segundo, al menos 2 s) se
cuenta **desde que el texto termina de entrar**, no desde que empieza. `riel_compone.componer_mesa` ya calcula `vive`;
hay que sumarle la duración de la entrada de cada clase.

**Prueba de que hace falta.** La ficha de cada entrada termina con «si se quita, se pierde»: con fecha, se pierde que
la fecha está atada al riel; con concepto, que la definición es una igualdad; con cita, que la voz es de otro. Con la
fuente no se pierde nada si no se mueve, y por eso no se mueve.

### 6.6 Una palabra de énfasis por cartel, en vez de un cartel entero de color (impacto: medio)

**Dónde.** Cartelas con `color=DOR` o `color=ROJ` en `animatic_escenas.py` (líneas 210, 239, 298, 316, 356, 359, 368,
370, 389, 535, 536 y 666).

**Qué cambia.** La capa `texto` acepta un énfasis marcado en el propio texto (`25 % · LA CUARTA PARTE, PARA EL VIRREY`
con `enfasis: "25 %"`). Mesa pinta esa palabra en el acento y el resto en papel. El acento por cuadro de §22.5 sigue
valiendo, pero se cuenta por palabra: dos carteles con énfasis en distinto color siguen apagando al más viejo.

**El apagado, sin apagar la lectura.** Hoy un cartel apagado queda en `grayscale(.56) brightness(.615)` y el ocre baja a
3,01:1 (cuadro: el «25 %» dorado quedó en 3,76:1). Para el **texto**, el apagado pasa a quitar el color del énfasis
(la palabra vuelve a papel) y a `grayscale(.8) brightness(.85)`: el ocre queda en 4,53:1, el ROJ en 4,86:1 y el DOR en
7,09:1. Va en `Mesa/Escena.tsx` (línea 218: un `apaga` con `_acento` en una capa `texto` usa la curva suave) y en
`riel_compone.py` (líneas 626–632).

**Significado.** El color marca el dato dentro de la frase, no la frase entera. Así el ojo va a la cifra o a la palabra
que importa, y apagar un acento no borra lo que el tablero acumula.

### 6.7 La tinta se asienta (impacto: medio)

**Dónde.** El sello del corcho (`Riel/Escena.tsx`, líneas 114 y 131) cae de 1,6 a 1 en 0,16 s y queda quieto. El del
acta (`SelloCae`) sí tiene asiento y golpe en la hoja.

**Qué cambia.** Se usa `SelloCae` también en el corcho, con dos cosas más: la opacidad de la tinta sube de 0,70 a 0,92
en 0,25 s después del contacto (la tinta se absorbe en el papel), y el parche de papel de §6.1 llega 2 cuadros antes que
la tinta. En el acta, el texto escrito a máquina deja de aparecer letra a letra con opacidad plena: cada letra nueva
entra al 70 % y sube al 100 % en 3 cuadros, como el golpe del tipo.

**Significado.** El veredicto se imprime con fuerza y queda. El golpe de sonido del sello (`sfx` «sello») ya está; el
cambio visual lo acompaña sin agregar otra cosa que mirar.

### 6.8 Jerarquía por familia y peso, no solo por tamaño (impacto: medio)

**Dónde.** Los tres niveles de §22.5 están bien elegidos en tamaño, pero los niveles 1 y 2 de ventana usan la misma
familia y el mismo peso, y en el corcho el nivel 2 y el 3 se separan solo por 4 px.

**Qué cambia.** Nivel 1 en IM Fell (título, lo que se nombra); nivel 2 en Special Elite (el dato a máquina, que es el
lenguaje del expediente); nivel 3 en Plex Mono SemiBold (la fuente). En `riel_compone.py`, `nivel_ventana` y
`nivel_corcho` devuelven también la familia, y `capa_txt` la toma de ahí si la escena no la declara. El título del
cierre (`riel_piezas.py`, línea 401) pasa de Playfair 400 a 700: a 150 px, el 400 tiene trazos finos que en el A6 se
leen como dibujo y no como el título que Gerson pidió «grande» (§20.13).

**Significado.** Cada nivel habla con una voz distinta del expediente: el rótulo impreso, la máquina del investigador y
la nota de archivo.

### 6.9 Correcciones de color sueltas (impacto: bajo, costo bajo)

| Qué | Archivo | De | A | Resultado |
|---|---|---|---|---|
| Cabecera SIN BANDO | `Riel/Escena.tsx`, línea 59 | `#8a7a62` (3,67:1) | `#5e4f3c` | 6,95:1 |
| Cabecera y pestaña ACUSADO | `Riel/Escena.tsx`, línea 57; `Bandos.tsx`, línea 91 | letra sobre la raya | la raya solo en el marco; la palabra sobre una franja lisa almagre | 8,28:1, sin vibración bajo la letra |
| Rótulo de flecha «favor» | `relaciones.ts`, línea 88 | `#4f6470` (atenuado 3,92) | `#3f5260` | 6,43; atenuado 4,83 |
| Rótulo de flecha «flujo» | `relaciones.ts`, línea 76 | `#7d5a12` (atenuado 4,14) | `#6a4c0f` | 6,27; atenuado 4,86 |
| Cursor del riel de cuadro | `Linea.tsx`, líneas 236 y 346 | tinta sobre `#a8862f` (4,98) | sin cambio | pasa justo; no aclarar nunca ese dorado |

Los dos tonos nuevos de flecha se alejan del original menos de lo que se separan de sus vecinos de la galería; hay que
volver a correr `medir_bandos.py` con ellos antes de fijarlos.

## 7. Qué de esto es regla general (para añadir a `DIRECCION_EXPEDIENTE.md`)

Propuesta de un §23, «Texto y sellos», para todos los episodios:

1. **El contraste se mide en el cuadro entregado, no solo en el código.** El texto de nivel 3 llega a 4,5:1 medido en
   el MP4 a la resolución de revisión. Si el animatic se exporta a 960 × 540, se mide ahí.
2. **Nada con texto baja de 26 px** (pantalla a 1080, o mundo a escala 1), y la letra chica va en peso 600.
3. **Un texto apagado se sigue leyendo**: el apagado quita color y baja brillo hasta 0,85, nunca por debajo de 4,5:1.
4. **El sello lleva su propio papel** cuando cae sobre cualquier cosa que no sea la hoja del acta. Su letra mide al
   menos 28 px de pantalla al caer, y no se atenúa con la pieza.
5. **Los sellos se distinguen por forma y palabra**: rectángulo para la pena del Estado, óvalo para la represalia
   contra un denunciante, marco punteado para el hueco del registro y banderín para el caso que sigue. El rojo es solo
   IMPUNE. Ningún sello usa azul ni almagre, que son de los bandos.
6. **Las cifras van en cifras alineadas** y nunca suben desde cero; se pasa solo entre dos cifras reales.
7. **Cada tipo de dato tiene su entrada** (fecha, cifra, nombre, cita, concepto, fuente), y el tiempo de lectura se
   cuenta desde que la entrada termina.
8. **Un énfasis por cartel**, en una palabra, en vez de un cartel entero en color de acento.

## 8. No verificado

- El contraste a 1080p: no se renderizó. Las cifras de cuadro son del MP4 a 960 × 540.
- Que `lining-nums` funcione en Playfair Display dentro de Remotion: se infirió de la tabla de la fuente.
- La simulación de deficiencias es una sola (Machado 2009, severidad 1); no se probó con personas daltónicas.
- Las entradas de §6.5 y el asiento de la tinta de §6.7 son hipótesis de lectura: deberían probarse en una muestra del
  laboratorio (`historia/laboratorio/`), con una sola variable por versión, mirando una tira de cuadros que incluya el
  cuadro 0 de cada entrada.
- Los sellos de otros episodios (CUIDÓ, CONTINÚA, el sello de dos pasos) no aparecen en el Ep. 1 A6; se auditaron solo
  en el código.

## 9. Archivos de trabajo

Los cuadros extraídos y la hoja de sellos ampliados quedaron fuera del repositorio, en la carpeta temporal de la
sesión (`cuadros/` y `py/col.py`, que reproduce los cálculos). No se editó ningún otro archivo del proyecto.
