# Dirección v1 · ronda 1 · silla SONIDO (audiovision + audiovision-2)

**1. Veredicto: APROBADO CON CAMBIOS.**

## 2. Lo que se queda
- Silencio de «y perdió» con tono de sala debajo (H6), no audio cero.
- Sincronizar la consecuencia, no la acción (BF30): el golpe cae cuando «10 000» se asienta.
- Un efecto fuerte por párrafo; `lapiz` solo en la primera flecha.
- Ambiente que entra con la lámina (corte J de 12 cuadros): da territorio a la foto pegada.
- Stem sin melodía bajo la voz (BF28); solo música de biblioteca y voz ya grabada.

## 3. Cambios

**SONIDO-1 · Cama estática en vez de ducking de 20–24 dB.** La voz ocupa ~85 % del metraje (p. ej. 68 s de voz en ~80 s); con 20–24 dB la música solo se oye en los huecos y bombea. Cama fija ~12 dB bajo la voz (≈ −28 LUFS), stem sin melodía; +6 dB solo en pausas ≥ 0,7 s (ataque 150 ms, relajación 600 ms). La competencia es de registro y actividad, no solo de nivel (BF28).
Afecta a: Dirección (la emoción la llevan la voz y el pedal grave); Plataforma (primeros 3 s: voz con tono de sala; la música entra bajo la 2.ª frase).

**SONIDO-2 · Mandan la voz y los tiempos por palabra; la música se mueve hacia el corte.** «Los cortes caen en tiempo fuerte» se invierte: el corte sale de la frontera de frase del banco. Se desplaza el arranque de la música para que un pulso caiga en el corte mayor, y solo en ese (H13, H15). A 63 BPM (inferido; leer `musica/rejillas.json`) hay 28,57 cuadros por pulso; 28 pulsos = 800 cuadros exactos: resincronizar cada 28 pulsos, calcular en código.
Afecta a: Diseño y animación (sus entradas siguen a la voz, no se cuantizan al pulso); Dirección (ritmo).

**SONIDO-3 · El tono de sala (`13-tono-sala-mesa`, −42 LUFS) es el suelo continuo de la foja, de principio a fin.** Así el silencio retira algo establecido (H10) y no suena a corte técnico; además une los cortes (H12). Sobre decisión (d): tono continuo, no audio cero. En lámina se suma el ambiente; al volver a la foja, sale y queda el tono.
Afecta a: Dirección (la foja suena a un lugar); Plataforma.

**SONIDO-4 · Máximo 3 capas bajo la voz.** Voz + música + ambiente + sfx + tono son 5 y se enmascaran. Foja: voz + música + tono. Lámina: música −4 dB más, entra ambiente. El sfx va en huecos de voz.
Afecta a: Diseño y animación (una lámina viva ya es su evento: no sumarle sfx de tinta); Enseñar (el texto en pantalla no compite con un fondo denso).

**SONIDO-5 · Silencio completo solo en S7; en los demás, suspensión ≤ 0,8 s.** «1,5–3 s por short» diluye el recurso (escaso y preparado pesa más, H15). En S7 se retiran música y ambiente en «…coloniales,» (f11), ~1 s antes de f12; queda el tono. `27-reja-cierra` cae ~0,15 s antes de f13, nunca dentro del silencio. El cruce de familia musical se hace ahí.
Afecta a: Dirección (un solo vacío gana peso); Diseño y animación (negro y cambio de foco a `bg-carcel` caen con el sonido, no con el fundido); Plataforma (retención: no hay vacíos repetidos).

**SONIDO-6 · Sfx de tinta por contacto, no por trazo.** El trazo de flecha (`corto`/`medio`, 0,3–0,6 s) sobre voz no suena, salvo la primera con `lapiz`. Suena el rótulo al tocar el destino, a −34 LUFS, con una cualidad por tipo y la misma en toda la serie: dinero = monedas, denuncia = pluma seca (`36-pluma`), cargo = `35-clic-madera`, despojo = `traba` o `26-punzon-barra`.
Afecta a: Diseño y animación (el rótulo cae en un cuadro exacto, ±0,5 s con la voz); Dibujo (cada tipo de flecha tiene su llegada).

**SONIDO-7 · Vapor y mercurio fuera de las sibilantes.** `24-vapor-siseo` es banda ancha y tapa las «s». En SF1, un siseo por paso, en la pausa de 900 ms, ≤ 1,2 s, a −34. `23-mercurio` se reserva a la gota (máx. 2 por short): mismo sonido y nivel siempre, sin otro uso (H14).
Afecta a: Dibujo (gota y volutas caen en la pausa); Diseño y animación (el paso de 900 ms define el hueco).

**SONIDO-8 · «Unidades a escala»: tic cada ≥ 120 ms, no por fila a 40 ms.** 10 filas a 40 ms son un rasgueo bajo la voz. SF4: 6 tics a 120–150 ms, el último +3 dB donde cae «seis». Rejilla 10×10: una textura ascendente de 0,4 s y un solo tic en el cuarto disco rojo.
Afecta a: Diseño y animación (retardo de 120 ms; si deben ser 40 ms, suena solo el último); Enseñar (la cifra se oye al encenderse).

**SONIDO-9 · Una familia musical por short, con ventana distinta.** Tensión y recorrido (mi menor, 0,99) se mezclan; con respiro/golpe/rebelión/cierre el parecido es 0,77–0,83 (BIBLIOTECA): el cruce solo en silencio o negro (S7). Cada short toma otra ventana de la pista (regla 3 de la biblioteca); la entrada de arpa de `tension_v2` (6–21 s) solo en un short. Paleta de serie: tensión + recorrido de columna; golpe y respiro, excepcionales (H16); `s05-aprender-a-medir` en S10; `serie-mascotas` solo si hay gato.
Afecta a: Dirección (concepto musical de la serie); Plataforma.

**SONIDO-10 · Nombres y trazabilidad.** No existen `17-monedas`, `26-punzon-barra`, `28-tachon` ni `sello` así: son `17-monedas-bolsa-b`/`-madera-a`, `26-punzon-barra-a/b`, `28-tachon-a/b`, `sfx/sello.mp3` o `37-sello-a…d-seco`. Las pistas `ep1-*` y sus stems no están en el checkout (`musica/suno/`, fuera de git): bajarlas de R2 antes de medir. Un cue sheet por short (pista, ventana, pulso, uso).
Afecta a: Dibujo, Diseño y animación (nombre del evento).

**SONIDO-11 · Mezcla final.** Voz −16 LUFS está bien como relación; integrado final −14 ±1 LUFS y pico ≤ −1 dBTP [VERIFICAR norma vigente de la plataforma]. Revisar a mano cada empalme de voz (saltos de tono s00→s01, s04→s05; S5 une s04 con s08 sin medir).
Afecta a: Plataforma, Texto (frases del banco con riesgo).

## 4. Riesgos de equilibrio
1. **Sobrecarga**: imagen muy activa (tinta, láminas, gota) más un sonido que subraya cada una deja la voz cercada. El sonido debe ser más escaso que la imagen.
2. **Collage de voz**: tomas del banco unidas sin voz nueva; el tono continuo ayuda, pero cada empalme se oye.
3. **Cama inaudible en móvil**: ~−28 LUFS puede quedar solo como zumbido; probar en altavoz de teléfono.
4. **Negro con silencio en todos los shorts** deja de ser golpe.

**Resumen:** aprobado con cambios. Cama musical estática bajo la voz en vez de ducking; corte lo manda la voz, la música se desplaza; tono de sala continuo; silencio completo solo en S7; sfx por contacto y una cualidad por tipo de flecha; vapor fuera de las sibilantes; tics ≥120 ms; una familia musical por short; corregir nombres de archivo y bajar `ep1-*` de R2.
