# Estructura · V1b-auditoria · la curva con las decisiones de V1 y el inventario de uniones

**Skill:** `estructura-visual-motion`, cargado con la herramienta Skill. Frase textual:

> «Dos planos bien compuestos pueden funcionar mal juntos (dónde dejan y recogen la atención).»
> (*Brutal facts (para tener a mano)*)

> «Una ampliación uniforme (zoom) no equivale a un avance espacial de cámara.» (*Brutal facts (para tener a mano)*)

**Fecha:** 2026-12-12. **Sobre:** la pieza congelada (`../../../guion-fusion-v1.md`, la tira `../V1-episodio/tira/` con
`tira.json`, la biblia `../../biblia.md`), mi informe `../V1-episodio/estructura.md` y `../V1-episodio/decision.md`, con la
lección del prólogo del encargo. Miré además los cinco fondos que usa la tira y el componente del corcho
(`src/components/expediente/Corcho.tsx`). No se editó, generó ni subió nada.

**Cómo se midió.** *Medido*: luminancia media, σ y tinta < 70 de cada fondo y de la pila con un script en el scratchpad (Python +
PIL, no queda en el repo); altura del horizonte de los dos fondos de Chincha por perfil de color por columnas; diferencia de
borde contra borde del corcho (para saber si se puede repetir en mosaico). *Observado*: los cinco fondos a 960 px (horizonte, punto
de vista, punto de fuga, contenido). *Sin ver*: todo lo que todavía no existe (postal, barcos, libro de cuentas, balanzas) y
cualquier movimiento, porque no hay animatic de la fusión.

## Respuesta a la puerta, desde esta silla

- **¿El texto de voz es definitivo para Estructura?** **Sí.** Ninguna nota de abajo cambia una palabra de voz. Las que tocan el
  guion tocan comentarios de montaje o la tabla de piezas (`La Mesa` → `el Atlántico` en s08–s09; el momento en que la postal se
  vuelve mapa en s07). No bloquean la voz.
- **¿La curva se puede alcanzar?** **Sí en tres actos (II, III y V con s14); con condición en dos (I y el cierre de V).** V1
  decidió s05, s08–s09 y s14; **no decidió s01 ni s15**, que siguen un punto fuera (nota 1 y nota 2).
- **Uniones que piden cuidado de paneo:** 22 en el inventario; **6 deciden cómo se generan imágenes nuevas** (sección 3). La más
  riesgosa es **s14 ¶2** (Mesa → islas con barcos), y la que más decide el prompt, **los barcos de guerra**.

## 1. La curva con las decisiones de V1 aplicadas

| Esc. | Declarada | Medida V1 | Lo que decidió V1 | Esperada | ¿Alcanzable? |
|---|---|---|---|---|---|
| s01 | **4** | 3 | — (no decidido) | 3 | **No, todavía.** Ningún cuadro pasa de medio; s01 ¶4 tiene cuatro masas iguales. Nota 1 |
| s02 | 3 | 3 | — | 3 | Sí |
| s03 | 2 | 2–3 | — | 2–3 | Sí |
| s04 | **4** | 4 | — | 4 | Sí. Queda como pico del acto II solo si s05 baja de verdad |
| s05 | 3 | **5** | grabado clavado a ≤ 45 %, cigarro en recuadro | 3–4 | **Sí, con condición:** que s06 ¶4 no vuelva a poner el grabado a sangre (nota 4) y que la recorrida de 6 s no se haga con la cámara (nota 5) |
| s06 | 3 | 4 | — | 3–4 | A medias: la palabra a pantalla completa (¶3) es regla del canal y se queda; si ¶4 vuelve al grabado clavado, s06 queda en 3–4 |
| s07 | 2 | 2 | — | 2 | Sí |
| s08 | **4** | 3 | balanzas distintas en silueta, par ≥ 60 % del ancho; fondo del Atlántico | **4** | **Sí.** Además, el pergamino del mapa (L 189) hace que la tinta de las balanzas pese más que sobre la Mesa (L 111): el tono ayuda al pico |
| s09 | 3 | 3–4 | plano abierto, pila ≤ 14 %; mitad en ocre | 3 | Sí |
| s10 | 3 | 2–3 | — | 2–3 | Sí, si el golpe `LO APRESA` lleva el único plano medio-cerrado del acto antes de s12 |
| s11 | 2 | 2–3 | — | 2–3 | Sí |
| s12 | **4** | 3–4 | — (depende del lote C) | 4 | **Con condición:** el libro de cuentas real (no el boceto) en plano cercano, con el renglón de Elías legible en silueta |
| s13 | 3 | 3 | s13 ¶1 con todo el rojo acumulado | 3 | Sí |
| s14 | **5** | 4 | único cerrado a sangre (pila ≥ 60 %, sin corcho), `ABSUELTO`, `TABLA RASA` | **5** | **Sí, con condición:** la pila a sangre necesita más resolución que la que tiene (nota 6) y s14 ¶2 tiene que leerse (nota 3) |
| s15 | 2 | 3 | — (no decidido) | 3 | **No, todavía.** La lista de Dreyfus a 27 % deja el cierre un punto arriba. Nota 2 |

```
declarada            4·3·2 · 4·3·3 · 2·4·3 · 3·2·4 · 3·5·2
medida V1            3·3·2 · 4·5·4 · 2·3·3 · 2·2·3 · 3·4·3
esperada con V1      3·3·2 · 4·3·3 · 2·4·3 · 3·2·4 · 3·5·3     (s01 y s15 sin decidir)
con las notas 1 y 2  4·3·2 · 4·3·3 · 2·4·3 · 3·2·4 · 3·5·2
```

**El pico vuelve a s14** si se cumplen las dos condiciones de la tabla. La prueba numérica que dejé en V1 sigue valiendo y ahora
tiene con qué cumplirse: la pila sola mide σ 70 y 16 % de tinta (*medido*, `pila-vales.png`); el grabado a sangre medía σ 78; clavado
a 45 % sobre el corcho (σ 20) baja por debajo de la pila. Se comprueba en V2/V3 sobre los cuadros reales, no sobre la tira.

## 2. Color script por acto (con los fondos medidos)

| Fondo | L media | σ | Color medio (RGB) | Punto de vista | Horizonte |
|---|---|---|---|---|---|
| Corcho (`corcho-fondo-1920.jpg`, 1920 × 1080) | 113 | 20 | 155 · 106 · 64, pardo | frontal, plano | no tiene |
| Mesa (`fondo-mesa-expediente.jpg`, 4K) | 111 | 17 | 132 · 110 · 61, oliva | cenital | no tiene |
| Mapa Lima–Londres (`fondo-mapa-ruta-1825.jpg`, 4K) | **189** | 34 | 226 · 184 · 133, pergamino | cenital | no tiene; la rosa de los vientos (x 64 %, y 42 %) hace un **falso punto de fuga** con sus rumbos |
| Chincha «limpio» (4K) | 172 | 32 | 202 · 167 · 131 | a ras de la meseta, mirando al mar | **≈ 31 %** desde arriba; fuga hacia la derecha; un solo barco en el horizonte (x ≈ 81 %) |
| Chincha «plano» (4K) | 159 | 39 | 184 · 155 · 126 | **picado alto**, a vista de pájaro | **≈ 23–27 %**, tapado en parte por la isla; **unos 25 veleros mercantes** a todas las escalas |
| Papel (`#ede4d3`) | ≈ 228 | — | crema | plano | no tiene |

*Medido.* Lo que esto cambia respecto de V1: **la Mesa no es más oscura que el corcho** (111 contra 113). En la tira en grises
parecía «el fondo oscuro»; la diferencia real es de color (oliva contra pardo), no de tono.

| Acto | Espacio | Tono (lo que domina) | Color | Rojo | Ocre |
|---|---|---|---|---|---|
| I | corcho → Mesa → islas → corcho | medio (113), con 34 s claros en Chincha (172) | pardo; oliva en s02 ¶1–2 | solo el subrayado de 24 | el guano, que brilla |
| II | corcho; el grabado clavado; la palabra en papel | medio; la tinta se espesa en las piezas, no en el fondo | pardo; grabado en sepia (ver nota 9) | filetes | — |
| III | **el mapa entero** (s07 ¶2 a s09 ¶3, ≈ 3 min) | **el acto más claro** (189) | pergamino, el más cálido | la mancha del vale (culpa, no se suma) | el arco del canje, la mitad que se va |
| IV | corcho → Mesa (s12) | medio (111–113) | pardo → oliva | el renglón de Elías | — |
| V | corcho → Mesa → islas → **pila a sangre** → corcho | medio, con un pico claro (islas) y el **máximo contraste** en s14 ¶4 | pardo; el ocre plano del gato | se acumula en s13, se borra en s14, un subrayado en s15 | el gato |

**Las tres progresiones, con V1 aplicada:**

1. **Espacio** (se abre y vuelve): se cumple. El III es el único acto que no pisa el corcho ni la Mesa durante tres minutos.
2. **Tono:** ahora **sí progresa**, y a favor de la del espacio: I y II medios, III claro (se abre), IV medio (vuelve), V medio
   con el contraste máximo en el golpe. Es la primera vez que el tono construye algo además de la escala.
3. **Color:** pardo → pardo → pergamino → oliva/pardo → pardo. El oliva de la Mesa aparece en I, IV y V: es la constante de
   «papeles del Estado sobre la mesa». Bien como constante; no la gastaría en el III.

**Riesgo de la progresión de tono:** las islas de s14 ¶2 (172) son el cuadro más claro del acto V y caen dos párrafos antes del
golpe. Es un contraste útil (claro → cerrado a sangre) **solo si los barcos se leen** sobre ese claro (nota 3).

## 3. Inventario de uniones

Cada paso de un fondo a otro, o de una imagen a la vecina dentro de un recorrido. **Planos** (corcho, Mesa, mapa, papel) no tienen
horizonte: su riesgo es de bordes, grano y luz. **Paisajes** (Chincha, postal del Támesis) sí: su riesgo es el de la lección del
prólogo. La regla que aplico: **entre un plano y un paisaje no hay horizonte que alinear, así que nunca paneo continuo**; corte
seco, o entrar en un objeto, o un giro que tape la unión.

**Decide generación** = la unión fija la perspectiva, el horizonte o la resolución de una imagen nueva en fal.ai.

| # | Momento | De → a | Riesgo | Remedio | ¿Decide generación? |
|---|---|---|---|---|---|
| U1 | s01 ¶6 → s02 ¶1 | corcho (frontal) → Mesa (cenital) | Un paneo vertical del corcho a la Mesa finge un giro de 90° que un plano 2D no puede hacer: el borde del marco y el de la Mesa no casan | **Entrar en la pila** (el guion ya lo dice: «la pila de 1852 se vuelve la Mesa»): empuje hasta que el papel llene el cuadro, corte sobre el papel, la Mesa abre cerca del folio y se abre | No |
| U2 | s02 ¶2 → ¶3 | Mesa → islas | Plano → paisaje. Además, el guion pide «mapa Pisco–Chincha» y **ese mapa no existe** (no hay ninguno en el manifiesto); la tira usó el paisaje | Usar **solo el paisaje** (el limpio), sin mapa: una unión menos. **Corte seco** sobre el ganado que sale (la Mesa queda vacía → el paisaje abre). El rótulo `ISLAS DE CHINCHA · FRENTE A PISCO` va sobre el cielo | No (y evita generar un mapa) |
| U3 | s02 ¶3 → ¶4 | dentro del paisaje limpio | Las figuras recortadas (pala, carga, embarque) traen su propio punto de vista; si se pegan sin respetar el horizonte del 31 %, quedan «como sticker» | Las figuras paradas en la meseta, con el horizonte cruzándolas **a la misma altura del cuerpo** (pecho), y más chicas cuanto más cerca del horizonte. El barco que se carga es el del horizonte (x ≈ 81 %). Cámara quieta (el guion lo pide) | No (las piezas existen; se colocan) |
| U4 | s02 ¶4 → ¶5 | islas → corcho | Paisaje → plano | **Corte seco por coincidencia de objeto:** el último cuadro del embarque deja un saco en (x, y); el corcho abre con el saco de guano en el mismo lugar | No |
| U5 | s03 ¶1, ¶4 · s04 ¶2 · s06 ¶3 | corcho ↔ papel | Plano ↔ plano; solo cambia el grano | El papel es una pieza clavada en la hoja: la cámara **entra** en ella y sale de ella (DIRECCION_EXPEDIENTE, «transición hacia afuera») | No |
| U6 | s03→s04, s06→s07, s09→s10, s12→s13 | **pasos de hoja del corcho** | (a) `TableroCorcho` estira la textura con `objectFit: cover`: un tablero de cinco hojas (≈ 9600 px) **agranda el grano ×5**, distinto del de cualquier plano cercano; (b) la luz de lámpara es un degradado radial **sobre el tablero entero**: la hoja I queda iluminada y la V en sombra (hasta −38 %), una progresión de tono que nadie decidió; (c) si se repite la textura en mosaico, la costura se ve: la diferencia borde contra borde es 21–23 niveles, la de dos columnas vecinas dentro de la imagen, 9–12 (*medido*) | **Una hoja = un tablero de 1920 × 1080 con su marco**, puestos lado a lado: el **listón del marco tapa la unión** durante el viaje (la lección: «un movimiento de cámara que tape la unión»), el grano es el mismo en todas y cada hoja tiene la misma lámpara. Viaje con desenfoque de movimiento suave en los cuadros del medio | **Solo si** Dirección prefiere un tablero continuo sin listones: entonces hace falta una textura de corcho **repetible sin costura**, ortogonal, **sin luz ni viñeta horneadas** (la lámpara la pone el código) |
| U7 | s05 ¶4–¶5 | grabado clavado → recuadro del cigarro | Si el recuadro recorta la litografía original (620 × 404 px), el cigarro sale pixelado | El recuadro recorta **la readaptación 4K** (`gallinazos-readaptacion-4k.png`), en las mismas coordenadas: se alinea solo. La transición original → readaptación ya está calzada (ECC 0,92, `gallinazos_2026-12-04.md`) | No |
| U8 | s06 ¶4 | vuelve el grabado | La tira lo pone a sangre sobre papel: rompe la decisión de V1 | Vuelve **en su lugar de la hoja II**, clavado; se lee el pie | No |
| U9 | s06 ¶6 → s07 ¶1 | hoja II → hoja III, siguiendo al vale | El vale va al borde derecho, donde asoma la postal | Viaje a la derecha con el vale (ver «dirección de pantalla», abajo) | No |
| U10 | s07: **postal del Támesis → mapa** | paisaje → plano | **La unión más clara de la lección:** un fundido entre una vista con horizonte y un mapa deja edificios fantasma sobre el mar. Y **hay un problema de orden**: el guion pide que la postal se vuelva mapa en ¶3 («Desde mil ochocientos cuarenta y nueve»), pero la ruta Lima–Londres ya está en pantalla en ¶2 («con dos encargos») | (1) **La postal se vuelve mapa al empezar ¶2** («Echenique lo envió a Londres»); ¶3 solo baja al Atlántico. (2) **Giro de tarjeta:** la postal es una tarjeta clavada; gira y su **reverso es un recorte del propio `fondo-mapa-ruta-1825` alrededor de Londres**; la cámara se abre desde ese recorte al mapa entero, píxel sobre píxel. El giro tapa la unión; el reverso no necesita alinearse porque es la misma imagen | **Sí** (ver 3.1) |
| U11 | s07 ¶2 → ¶3 | mapa entero → Atlántico | No hay unión (misma imagen), pero sí dos riesgos: la **rosa de los vientos** queda en medio del Atlántico, con rumbos que convergen como un punto de fuga detrás de las balanzas; y la resolución: el recorte del Atlántico (≈ 45 % del ancho) son ≈ 1730 px de origen, bien a 1080p; más de 2,5× ya se ablanda | Encuadre del Atlántico con la rosa en el tercio izquierdo, **atenuada** junto con los rumbos; no acercar más de 2×. Es un empuje de cámara con motivo (de la ruta al lugar del canje), no un zoom de adorno | **No** (el Atlántico es un recorte del mapa: **no se genera un Atlántico aparte**) |
| U12 | s07 ¶3 → s09 ¶3 | todo sobre el mismo recorte del Atlántico | Constante. Riesgo de afinidad excesiva: 8 cuadros en ≈ 3 min sobre el mismo fondo | La progresión dentro del acto la llevan la escala (s08 ≥ 1,5 × s09) y el ocre del arco; la ruta punteada sube de abajo a la izquierda (cabo de Hornos) a arriba a la derecha (Londres): **el arco ocre del canje sigue ese trazo**, alineado con la línea del fondo, para que el «lavado» tenga dirección | No |
| U13 | s08 ¶1 · balanzas sobre el mapa | vector propio sobre un mapa cenital | Una balanza dibujada de perfil con sombra proyectada sobre un mapa visto desde arriba mezcla dos puntos de vista: «pegada al fondo, como sticker» | Balanzas **en la misma tinta y trazo del mapa, sin sombra proyectada**, como un adorno cartográfico: se leen como parte del plano del mapa. Vale y bono, en cambio, son papeles sobre el mapa: sombra corta de la lámpara (arriba a la izquierda) | No (lote A es vector, decidido en V1) |
| U14 | s09 ¶3 → s10 ¶1 | Atlántico → corcho, hoja IV («Pero alguien habló») | Plano → plano, pero con un giro narrativo | **Corte seco por coincidencia de posición:** el punto de Lima del mapa cae donde la foto de Elías está en la hoja IV. Un «pero» merece un corte, no un viaje | No |
| U15 | s10 ¶4 / s11 | foto de Castilla → mapa del Perú con manchas (guerra civil) | Foto → mapa: no hay nada que alinear | El mapa entra **como pieza** que se clava sobre la foto, o corte seco. Las transformaciones con cuadros intermedios (NIVEL_EP1) solo si la forma se parece | No (el mapa del Perú no está en la tira: lo confirma Imagen) |
| U16 | s11 ¶3 → s12 ¶1 | corcho → Mesa | Plano frontal → cenital | **Entrar en el libro de pagos** (su borde ya está en s10 ¶4): el libro llena el cuadro y se abre sobre la Mesa | **Sí** (ver 3.3) |
| U17 | s12 ¶1 → ¶2 → ¶3 | libro en plano cercano ↔ libro entero | Si el plano cercano y el entero son **dos generaciones**, el renglón de Elías cambia de lugar, de letra y de perspectiva en el acercamiento | **Una sola imagen grande y recortes de ella**: el acercamiento es un empuje sobre la misma imagen | **Sí** (ver 3.3) |
| U18 | s12 ¶3 → s13 ¶1 | Mesa → corcho, hoja V | Cenital → frontal | El libro se cierra, se levanta y se clava cerrado (Pantalla): corte en el golpe del clavo | No |
| U19 | s13 ¶2 → s14 ¶1 | corcho → Mesa | Cenital ↔ frontal | **Entrar en la pila** con todo el rojo (s13 ¶1): sale un vale, de frente, con sus endosos, y cae sobre la Mesa. Rima con U1 | No |
| U20 | **s14 ¶1 → ¶2 → ¶3** | Mesa → islas con barcos → corcho | **La unión más riesgosa del episodio.** (a) Plano → paisaje → plano en 40 s, justo antes del golpe. (b) La tira usa el Chincha **«plano»**: picado alto, horizonte a 23–27 %, **unos 25 veleros mercantes** que la voz no explica y que se leerían como «los barcos de guerra» (NIVEL_EP1: «Nada se ve sin que la voz lo explique (barcos…)»). (c) V1 midió que la silueta se pierde en ese fondo claro | **Fondo: el Chincha «limpio», el mismo de s02 ¶3–¶4.** Es la **rima** del episodio: el horizonte por donde salía el guano es el horizonte donde esperan los barcos de guerra. Tiene un solo barco (x ≈ 81 %), que los de guerra tapan. Barcos oscuros contra cielo y mar claros: se leen. **Corte seco** de la Mesa (tras las cartulinas de los diplomáticos, que se quedan en la Mesa) a las islas, y **corte seco** de las islas a la flecha tachada de Elías (s14 ¶3) | **Sí, y es la que más decide** (ver 3.2) |
| U21 | s14 ¶3 → ¶4 → ¶5 | corcho medio → **pila a sangre** → corcho (eco) | No es unión entre imágenes, pero la pila (`pila-vales.png`, **1201 × 1022 px**) a ≥ 60 % del cuadro tocando los bordes se agranda 1,6–1,9×: el plano más importante del episodio saldría blando | La pila a sangre se hace con **la misma pila, ampliada** (escalado de calidad), **no con una pila nueva**: tiene que ser la que el espectador vio once veces | **Sí** (ver 3.4) |
| U22 | s14 ¶5 (eco) · s10 (flechas de Novoa) | recorridos que cruzan hojas | El eco brilla junta, bonos, barcos y ley: los bonos están en la hoja III. Un viaje de la V a la III y vuelta cruza dos listones y dos hojas llenas | El eco brilla **dentro de la hoja V** con copias chicas de cada pieza ya clavadas allí (la franja de promesas llega a la V en s13–s14), sin viajar. Las flechas de Novoa en s10: **la flecha cruza de hoja**, la cámara no vuelve | No |
| — | s14 → el gato → s14 | corte seco de ida y vuelta a ocre plano | Excepción declarada | Se queda | No |
| — | s15 ¶3 | el riel se estira a 1869 | Si el riel fuera una imagen repetida, la costura se vería en el estirón | El riel se dibuja por código (`riel_lib.py`); se confirma en V3 | No |

**Dirección de pantalla (constante que ata varias uniones):** **afuera / Londres = derecha.** La franja de promesas va en el borde
derecho; el vale de s06 ¶6 sale a la derecha; Londres está arriba a la derecha del mapa; en s08–s09 el vale entra por la izquierda
y el bono sale por la derecha. Las imágenes nuevas tienen que respetarla (3.1). La vuelta a Lima (s10) no la contradice porque es
un corte, no un viaje hacia la izquierda.

**Lo que no hay que hacer:** armar el viaje Lima–Londres como una tira de paisajes (Callao → alta mar → Támesis) para recorrerla
en paneo. Es exactamente el fallo del prólogo: tres horizontes y tres puntos de fuga que no casan. El viaje se hace **sobre el único
mapa**.

### 3.1 · Postal del Támesis hacia 1853 (lote B) — decide U10, U9 y la franja de s01

- **Formato de tarjeta**, no de fondo: una postal con su margen de papel (≈ 3:2), que vive como pieza en el corcho (s01, s06–s07,
  s14) y gira en s07.
- **Vista frontal desde el río**, sin inclinación: el horizonte **recto y horizontal**, **bajo, a ≈ 58–62 % de la altura** de la
  tarjeta, para que el perfil de la ciudad quede contra el cielo y se lea a tamaño de pieza (≈ 12–15 % del cuadro).
- **El río corre hacia la derecha**, con su punto de fuga en el **tercio derecho**: la misma dirección que la ruta del mapa y que el
  vale de s06 ¶6.
- **Luz de la izquierda, arriba**, la de la lámpara del corcho: si la postal trae la luz de la derecha, la tarjeta clavada se ve
  pegada.
- **No hace falta alinearla con el mapa:** el giro tapa la unión y el reverso es un recorte del mapa existente (sin generar).
- [VERIFICAR] de Imagen ya anotado en V0b: el perfil de Londres en 1853 (el Parlamento en obra).

### 3.2 · Barcos de guerra ingleses y franceses, 1857 (lote B) — decide U20 y el eco de s14 ¶5

- **Se generan sueltos, con fondo transparente**, no horneados en un paisaje: el mismo barco sirve sobre las islas (s14 ¶2) y como
  recorte en el corcho (s14 ¶5). Si se hornean en el paisaje, el del corcho es otro barco.
- **Punto de vista del Chincha «limpio»**: de costado o tres cuartos, **cámara apenas por encima del agua** (picado ≤ 5°), **línea
  de flotación recta**. No vistos desde arriba: eso solo casaría con el Chincha «plano», que no se usa.
- **Horizonte:** el casco va **sobre la línea del horizonte del fondo, a ≈ 31–32 % de la altura del cuadro** (y ≈ 340 px a 1080),
  o apenas por debajo si el barco está más cerca. Con la cámara del fondo a ras de meseta, el horizonte cruza los barcos lejanos a
  la altura de la flotación.
- **Tamaño:** de la flotación a la punta del palo mayor, **≤ 18 % de la altura del cuadro**, para que la arboladura no entre en la
  franja del riel (0–140 px, NIVEL_EP1 A17 y COMPOSICION §2). Como referencia, el velero que ya está en el fondo mide ≈ 6 %.
- **Silueta oscura** (casco y velas en sombra), para que se recorte contra el cielo claro: así se arregla la silueta que V1 midió
  perdida, sin oscurecer el fondo entero.
- **Luz de la izquierda**, como la del fondo (las caras de los acantilados que miran a la derecha están en sombra).
- [VERIFICAR] de Imagen ya anotado: vela y vapor, aparejo de la estación del Pacífico en 1857.

### 3.3 · Libro de cuentas de la manumisión (lote C) — decide U16, U17 y la condición de s12

- **Cenital**, a 90°, sin perspectiva, como la Mesa: abierto y plano, con sombra corta abajo a la derecha (lámpara arriba a la
  izquierda).
- **Una sola imagen grande** (4K o más) con el renglón de Elías ya en su lugar; el «plano cercano» y el «cerrado» de la tira son
  **recortes y una variante de la misma** (cerrado: la tapa), no generaciones independientes.
- El renglón de Elías en el **tercio superior**, legible a 1080p en el plano cercano: es el dato que la silueta de V1 no mostraba.

### 3.4 · La pila de vales a sangre (s14 ¶4) — decide U21

- **No se genera otra pila:** se **amplía** `pila-vales.png` (≥ 2400 px de ancho) con un escalador que no cambie el dibujo. Si la
  ampliación cambia la pila, el golpe pierde la identidad que lo hace golpe.

### 3.5 · Lo que **no** se genera

- **El Atlántico:** es un recorte del mapa (U11).
- **Un mapa Pisco–Chincha:** se usa el paisaje (U2).
- **El reverso de la postal:** es un recorte del mapa (U10).
- **Las balanzas:** vector propio (V1).
- **Un corcho largo:** no hace falta si cada hoja es un tablero con su marco (U6).

## 4. Notas

Formato del encargo. Prioridad: verdad > emoción > historia > ritmo > imagen > adorno.

| # | Lugar | Qué pasa | Qué propone | A quién afecta | Prioridad | ¿Bloquea? (regla) | Evidencia |
|---|---|---|---|---|---|---|---|
| 1 | s01 ¶3–¶4 | El gancho, declarado 4, mide 3; s01 ¶4 tiene cuatro masas iguales y V1 no lo decidió | Que **s01 ¶3** (las dos pilas, la mejor silueta del gancho) sea el plano medio-cerrado del acto: la de 24 a ≥ 25 % del cuadro. s01 ¶4 queda abierto, con el informe de la junta como única masa dominante y las dos hojas de ley chicas | Imagen, Constructor | emoción | **No la voz.** Sí la puerta V2–V4 de la curva (biblia, «Curva»; FLUJO, «¿la escena clímax es el pico medido?») | medido en V1 |
| 2 | s15 ¶4 | El cierre, declarado 2, mide 3: la lista de Dreyfus a 27 % | La lista se clava **chica (≤ 15 %)** y la cámara se queda abierta sobre la hoja V entera; el subrayado de González es el único rojo y el único movimiento | Imagen, Constructor | emoción | No la voz. Sí la curva («el cierre baja», `direccion-historia` §6) | medido en V1 |
| 3 | s14 ¶2 | Fondo «plano» con ~25 veleros mercantes que la voz no nombra; horizonte a 23–27 % en picado; silueta perdida | Chincha **«limpio»** (rima con s02) y barcos de guerra **sueltos** con la perspectiva de 3.2; corte seco de entrada y de salida | Imagen (prompt del lote B), Constructor | **verdad** (se verían más barcos de guerra de los que hubo; NIVEL_EP1 «Nada se ve sin que la voz lo explique») | **Sí, el prompt del lote B**: no se generan los barcos antes de fijar el fondo. No la voz | observado |
| 4 | s06 ¶4 | La tira devuelve el grabado a sangre sobre papel | Vuelve clavado en su lugar de la hoja II | Constructor | emoción | No (decisión de V1: «s14 ¶4 el único cerrado a sangre») | observado en `tira.json` |
| 5 | s05 ¶4, comentario de montaje | «la cámara recorre la fila de gallinazos hasta el cigarro» (6 s sin voz). Con el grabado a ≤ 45 %, una recorrida de cámara vuelve a llenarle el cuadro | La recorrida la hace **el recuadro de detalle** sobre el grabado quieto, de la fila de gallinazos al cigarro, recortando la readaptación 4K; la voz entra cuando el recuadro llega al cigarro | Constructor, Texto (solo el comentario) | ritmo | No (no cambia la voz) | sin ver |
| 6 | s14 ¶4 | La pila (1201 × 1022) a ≥ 60 % del cuadro se ablanda | Ampliar la misma pila (3.4) | Imagen | imagen | No la voz; sí la puerta de V3 del acto V | medido |
| 7 | s07 ¶2–¶3 | La ruta del mapa ya está en ¶2 y la postal «se vuelve mapa» en ¶3: el mapa aparece dos veces | La postal gira y se vuelve mapa al empezar ¶2; ¶3 solo baja al Atlántico. Corregir la tabla de piezas de s07 | Texto (tabla de piezas), Constructor | historia | No la voz | observado |
| 8 | s08–s09, tablas de piezas | El guion sigue diciendo «La Mesa» y «Sobre la Mesa» después de la decisión de V1 | Cambiar a «el Atlántico» en las tablas de piezas de s08 y s09 | Texto, Constructor | historia | No la voz (solo tabla de piezas) | observado |
| 9 | s05 · color script II | La biblia dice «el grabado en blanco y negro»; la readaptación elegida tiene aguadas ocre y **una brasa roja** («el único rojo es la brasa del cigarro», `gallinazos_2026-12-04.md`). En el recuadro de detalle, esa brasa crece | Dirección decide: o el recuadro se hace sobre la litografía en grises (sin rojo, pero blanda), o la brasa se acepta como **la culpa** y se anota en el color script. No las dos sin decir | Pantalla, Dirección | imagen | No | observado |
| 10 | Pasos de hoja (U6) | El tablero de varias hojas agranda el grano y reparte una lámpara para todo el episodio; en mosaico, la costura se ve | Una hoja = un tablero con su marco; el listón tapa la unión; la misma lámpara en cada hoja | Constructor | imagen | No | medido (textura) · sin ver (no hay animatic) |
| 11 | s07–s09 (U11–U13) | La rosa de los vientos y sus rumbos convergen detrás de las balanzas; las balanzas con sombra quedarían pegadas | Rosa en el tercio izquierdo y atenuada; balanzas en la tinta del mapa, sin sombra; el arco ocre sobre la ruta; acercamiento ≤ 2× | Imagen (lote A), Constructor | imagen | No | observado |
| 12 | Todo cambio de fondo plano ↔ paisaje (U2, U4, U10, U14, U20) | Lección del prólogo | **Ningún paneo ni fundido continuo entre un plano y un paisaje.** Corte seco, entrada en un objeto o giro de tarjeta. Cuadros intermedios con desenfoque solo dentro de una misma imagen o entre dos que comparten horizonte (no hay ningún par así en este episodio) | Constructor, Animación | imagen | No | observado |
| 13 | s07 (mapa) | La ruta punteada va de Lima por el cabo de Hornos a Londres (mapa de 1825, del Ep. 2). No es de mi silla, pero un trazo concreto afirma un camino | [VERIFICAR] para el Escribano/Imagen: por dónde viajó Mendiburu en 1853. Si no se sabe, la ruta es un arco sin escalas | Escribano, Imagen | verdad | No la voz (la voz no nombra la ruta) | sin ver |

**Dependencias:** la 3 va antes de cualquier prompt del lote B. La 6 y la condición de s12 (3.3) van antes de la V3 del acto V y
del IV. La 1 y la 2 se miden en la V3 de su acto, sobre cuadros reales. La 7 y la 8 se hacen junto con la tabla de piezas, sin tocar
la voz.

## 5. Checklist §13 y «nivel Ep. 1», en lo que toca a Estructura y se puede ver sobre guion y tira

| Ítem | Estado |
|---|---|
| La curva de intensidad sube hacia el clímax | **Con condición** (sección 1): sube a s14 si se cumplen las notas 3, 4, 5 y 6; el gancho y el cierre siguen fuera (notas 1 y 2) |
| Toda cámara en movimiento tiene motivo | Los recorridos con motivo de la biblia (riel, Lima–Londres, riel a 1869) se mantienen; los pasos de hoja y los empujes de U1, U11, U16, U19 tienen motivo. **Sin ver** hasta el animatic |
| ≥ 20 % del tiempo con cámara quieta | Sin ver. Los respiros quietos del guion (s02, s08, s09, s14 silencio) lo favorecen |
| Al menos una yuxtaposición deliberada | Sí: s12 ¶3 (recorte de 1853 · libro de 1855). Se suma la rima del horizonte de Chincha (s02 / s14) si se acepta la nota 3 |
| No hay tres planos seguidos de duración similar | Sin ver (lo mide Constructor con la voz) |
| Las transformaciones tienen cuadros generados y fundidos (NIVEL_EP1) | El grabado sí (calzado). La postal → mapa se resuelve con el giro y el recorte del mismo mapa, no con fundido (nota 12) |
| Nada se ve sin que la voz lo explique (barcos, años, palabras) | **Falla en s14 ¶2 con el fondo «plano»** (nota 3) |
| Ninguna pieza del corcho bajo el riel | Para las imágenes nuevas: la arboladura de los barcos bajo y ≈ 140 px (3.2) |

## 6. Lo que funciona (no romperlo)

- **La transición del grabado** (litografía → readaptación): calzada con ECC 0,92; es el modelo de cómo se une una imagen con su
  vecina en este canal.
- **El mapa Lima–Londres** como único escenario del acto III: plano, cálido y claro; abre el espacio y el tono a la vez.
- **El corte seco del gato**: la única excepción de movimiento, bien reservada.
- **La pila como pieza que cruza las cinco hojas**: es la constante que permite las entradas de U1 y U19 y el golpe de s14 ¶4.
- **La franja de promesas en el borde derecho**: ya establece «afuera = derecha» desde s01.
