# Muestra 2 · S6 · ronda 1 · Diseño y animación

Silla: `diseno-y-animacion` + `estructura-visual-motion` + `arte-generativo-svg` (+ `canal-historia`). 2026-12-11. Solo diseño, sin código.
Nota de Karma: «recorte del video largo con otra animación, buena pero insuficiente… mucha más animación hecha con código». Sin créditos de generación.

## 1. Diagnóstico (medido sobre `out/shorts/ep1_S06.mp4`, 105 s)

**Veredicto:** se **entiende** a medias (el proceso sí; el fraude se lee en rótulos de 12 px de celular, no se ve) y **no se siente** (giro y golpe caen sobre láminas quietas). Problema dominante, capa de **concepto visual**: el short no tiene mundo gráfico propio; lo cargan tres láminas de R2 y la tinta solo las anota.

| Síntoma | Medida |
|---|---|
| Pantalla quieta | A 2 fps, sin la franja del subtítulo: 44 cambios (≥ 0,3 % de píxeles) en 105 s; huecos de **17, 11 y 8 s**; de 44 a 73 s la ventana de la fundición casi no cambia |
| Láminas como fondo | Horno 12–37 s, recorrido 39–73 s, noche 73–97 s: **≈ 83 s (79 %)** con una lámina como masa dominante |
| Área útil chica | Contenido solo en y 280–1260; de 1300 a 1920, solo el subtítulo (**32 % del alto vacío** siempre). La ventana de SF2 es el 24 % de la pantalla |
| Rótulos chicos | 28–36 px en 1080 = **9–12 px** en un celular de 360; la recua de 100 px = 33 px |
| Pocas transformaciones | Una (gota → cuenco); lo demás entra, se queda o se tacha. El cambio que hay que inferir (molienda, desvío) no se anima |
| Cámara | Un pan de lámina (pico 1201 px/s, informe) y nada más: no hay mundo que recorrer |
| Contraste | Tinta sobre lámina atenuada (ocre 3,98, mercurio 3,69: solo gráfico) |
| El fraude sin imagen | Giro = «nada se mueve»; despojo = zigzag de 104 px; golpe = segundo trazo de un tachón |

**Lo que funciona y no se rompe:** la piña «del rey» como cuadro 0 y bucle, gota → cuenco, el rastro gris, el tachón rojo, rúbrica y folio, la tipografía de la foja.

## 2. Sistema visual v3

**Afirmación:** la plata del rey nace de su mercurio y corre por su camino; el fraude es un desvío que se lleva el mercurio y el quinto.
**Concepto (sustantivo + verbo):** *caudal + desviarse*. Un solo mundo vectorial vertical (1080 × ≈ 5400, la «foja larga») que la cámara baja como baja el azogue: mina → horno → camino → fundición → bifurcación → Lima. Las láminas de R2 se pegan en él como pruebas, con marco y rótulo, y se van.

### (a) Reglas medibles

1. **Cadencia:** un cambio significativo cada **≤ 2 s** (mediana ≤ 1,5 s); ningún hueco > 3 s salvo las quietudes declaradas (0,9 · 0,9 · 1,5 s). Significativo = pieza que entra, se transforma o se desplaza ≥ 48 px, o cambio de encuadre. Meta con el mismo método: ≥ 70 cambios.
2. **Área útil:** el mundo ocupa x 0–1080, y 300–1260 **siempre** (≥ 50 % de la pantalla). En y 1440–1700 solo **suelo gráfico** (río, camino, sombra), nunca texto ni dato indispensable (interfaz).
3. **Texto en celular (factor 1/3):** rótulo ≥ **48 px**; fuente o cita ≥ 36 px con α ≥ 0,85; palabra clave **150–220 px** (≤ 720 px de ancho); cifra ≥ 160 px; rótulo ≤ 5 palabras.
4. **Láminas de R2:** ≤ **4 s** seguidos, ≤ **15 s** en total; como foto pegada (≤ 60 % del ancho), señalada con una flecha. Nunca de fondo ni atenuada bajo tinta.
5. **Simultaneidad:** 1 foco en movimiento + ≤ 2 secundarios; ≤ 6 piezas visibles; ≤ 2 rótulos nuevos a la vez (v2).
6. **Transformación:** ≥ 1 forma que se vuelve otra por momento narrativo; 5 en total.
7. **Cámara:** virtual (traslado + escala uniforme del grupo-mundo), 5–6 movimientos con motivo en `escenas.json`, media ≤ 1000 px/s medida, `pesado`; quieta mientras entra un rótulo y ≥ 20 % del tiempo (CLAUDE §4).
8. **Color:** mundo en papel, ocre #7d5a12 y tinta, más mercurio #5f666c; rojo #b3261e solo corrector y culpa; despojo #5a1f38 solo en la dentada; ≤ 3 matices + tinta por plano.

### (b) Vocabulario: 11 dispositivos hechos con código

| # | Dispositivo | Construcción | Costo | Sillas afectadas |
|---|---|---|---|---|
| D1 | **Piña vectorial** que se arma | Cono Bézier (método del reloj) + alvéolos por empaquetado de círculos con semilla; los poros se abren cuando el mercurio sale como vapor | Medio | Dibujo, Rigor |
| D2 | **Caudal de mercurio** | 40–120 gotas (`GotaTinta` chica) sobre un path, posición por cuadro con `getPointAtLength` + ruido con semilla; coalescen al frenar | Medio; vigilar render | Dibujo, Color, Sonido |
| D3 | **Molienda y amalgama** en corte | Roca en polígonos con semilla que se parte; motas de plata (#c9cfd3) atraen gotas (1/d² con tope); simulado en memoria | Alto | Dibujo, Enseñar, Rigor |
| D4 | **Horno en corte** (diagrama técnico, no lugar) | Campana, cuenco y fuego en línea de tratado; vapor = `Volutas` + partículas; una parte vuelve por un caño («se recogía»), **sin cifra** | Medio | Dibujo (excepción a «no se dibujan lugares»), Rigor |
| D5 | **Mapa esquemático** Huancavelica → fundición → Lima | Costa y cordillera en polilíneas, «esquema, no a escala»; ciudades = discos de la ruta. Potosí u otros centros solo si Rigor los respalda | Medio | **Rigor**, Alineación |
| D6 | **Camino con registro** | El camino oficial corre sobre renglones de libro mayor: cada piña deja un asiento (tic). El desvío va por papel sin renglones: «nadie registraba» se ve | Bajo | Rigor (lectura de Quiroz p. 84), Sonido |
| D7 | **Piña → barra sellada** | Morph por remuestreo de los dos contornos a N puntos, sin dependencia nueva; `SelloTinta` cae | Bajo-medio | Sonido |
| D8 | **Barra del quinto** | Pieza Unidades, 10 discos: el nombre dice 1/5, se pagaba 1/10; cambio entre dos estados reales. **Condicionada a Rigor**: el guion v2 decidió «nada pinta 1/5» y la décima es [EXT] | Bajo | **Rigor**, Enseñar |
| D9 | **Desvío dentado** que se lleva el caudal | La dentada corta el caudal de D2: parte de las gotas cambia de path hacia el papel sin renglones y el camino oficial adelgaza | Medio | Color (despojo lejos del rojo), Sonido (traba) |
| D10 | **Palabra clave cinética** | 150–220 px revelada con máscara de pluma (`ligero`), ≥ 0,8 s, y viaja a su sitio de rótulo. CLAUDE §1.3 admite una quieta: PIÑA y FRAUDE como mínimo; más, con `texto-repite-voz` declarado | Bajo | Texto, Enseñar, Plataforma, Alineación |
| D11 | **Match-cuts de forma** | gota → cuenco (existe) · piña → cerro de la mina · piña → barra · barra → fardo. Remuestreo de contornos, `largo` | Medio | Dirección |

### (c) Storyboard por momentos (independiente del orden de la voz)

| Momento | Lo que se ve | Disp. | R2 |
|---|---|---|---|
| 1 Gancho | Piña vectorial de 600 px con «del rey» y la pregunta a 72 px; a 1,5 s su silueta se vuelve el cerro y la cámara arranca | D1, D11 | — |
| 2 Monopolio | Del cerro baja un caño de mercurio a una caja con corona; MONOPOLIO; sale por un solo grifo hacia los mineros; los adelantos suben como monedas por el mismo caño | D2, D10 | — |
| 3 Proceso | La cámara baja al corte: la roca se muele, entra el mercurio, las motas de plata se pegan | D3, D2 | `horno-desazogar` 3 s |
| 4 La piña | El paño (vectorial) exprime; el horno calienta; las gotas se van y quedan los poros: la piña se forma. PIÑA. Intensidad 4 | D4, D1, D10 | `pina-esponjosa` 2 s, al lado |
| 5 Ruta legal | La cámara se abre al mapa; la recua (≥ 200 px) lleva la piña por el camino con renglones; cada asiento hace tic | D5, D6 | figuras `recua` |
| 6 El quinto | En la fundición la piña se vuelve barra y cae el sello; QUINTAR; la barra muestra nombre y pago | D7, D8, D10 | — |
| 7 Giro | La cámara se detiene. Los renglones se oscurecen un paso; FRAUDE a 200 px | D10 | — |
| 8 Despojo | La cámara sube al almacén: la dentada corta el caudal; las gotas bajan por papel sin renglones a una refinación sin asiento; nace otra piña | D9, D2, D1 | `refinacion-noche` 3 s |
| 9 Doble pérdida | La piña clandestina se vuelve fardo rumbo a Lima; tachón rojo en la barra del quinto y en la etiqueta de alcabala; DOS VECES. Intensidad 5 | D11, D5 | — |
| 10 Bucle | La cámara se aleja hasta la piña del cuadro 0: «del rey» tachado, «para otros». Rúbrica y f. 7 | D1 | — |

R2 en pantalla: ≈ 8 s (más la recua como figura), contra ≈ 83 s hoy. Sale el pan de `recorrido-mina-almacen-1/2/3`, con su pico de 1201 px/s y sus costuras.

### (d) Reutilizar y crear

- **Se reutiliza:** `Foja` (papel, riel, folio, rúbrica), `Rotulo` (mínimo 48), `Trazos`, `Flechas` (hueca, dentada), `Materia` (gota, volutas, sello), `Figura` (recua), `Etiqueta`, `SubtitulosFoja`, `tiempos`, `paleta`, `Banda`.
- **Se cambia:** `Lamina` → modo «foto pegada» ≤ 4 s; `Ruta` → camino con renglones; `Cortina` → paño vectorial sin PNG; `Nodo` → solo evidencia.
- **Se crea:** `Mundo` + `Camara` (keyframes de encuadre y medidor de px/s), `Caudal`, `PinaVectorial`, `Molienda`, `HornoCorte`, `MapaEsquema`, `Morph`, `PalabraClave`, `BarraQuinto` (sobre Unidades).

## 3. Impactos transversales

- **Mundo vertical y cámara:** Dirección (curva de intensidad; el giro ya no es «nada se mueve»), Alineación (rejilla nueva: área útil y suelo gráfico), Sonido (sfx atados a la cámara; ambientes sin lámina), Plataforma (gancho en 1,5 s).
- **Rótulos ≥ 48 px:** Alineación (anchos, segunda línea), Texto (≤ 5 palabras), Enseñar.
- **Cadencia ≤ 2 s:** Enseñar (animar lo que se infiere, congelar lo que se compara), Sonido (más eventos no son más sfx: tope 5).

**No verificado:** lectura en un teléfono real, costo de render de D2 y D3, y la prueba con una persona sin contexto («¿qué pasó?, ¿cuándo lo entendiste?»). Las metas de cadencia y tamaño son hipótesis medibles, no resultados.
