# sh03 · animatic V3 · bloque 1 (cuadros 0–449, 0–15 s) · silla CONSTRUCTOR

2026-12-11. Construye los beats 0–13 de [`plan_animacion.md`](plan_animacion.md) como un solo lienzo de tinta que se dibuja con
la voz. Composición nueva `animatic-sh03-v3` (540 × 960, 30 fps, 1618 cuadros = la duración del animatic V2; después del 449
queda quieto el estado final del bloque). Las composiciones anteriores no se tocaron.

Skills cargados con la herramienta Skill, en este orden, antes de escribir: `diseno-y-animacion`, `estructura-visual-motion`,
`arte-generativo-svg`, `canal-historia`, `remotion-best-practices`.

Etiquetas: **medido** (instrumento con registro), **observado** (lo vi en cuadros o en la hoja), **inferido** (deducido).

## 1. Qué se construyó

| Archivo | Qué es |
|---|---|
| `src/shorts/animatic/sh03v3/ArbolSh03.tsx` | La composición: papel y grano fijos en pantalla; el mundo bajo la cámara con el filtro de pluma; rótulos anclados al mundo a tamaño de pantalla constante; la regla de 1696 en la capa de pantalla; el mismo audio que V2 (`sh03.json`: voz −16 LUFS, música temp y sfx) |
| `src/shorts/animatic/sh03v3/beats.ts` | Beats en cuadros anclados a `v1/voz/palabras.json`, los encuadres y los tres movimientos de cámara con su motivo |
| `src/shorts/animatic/sh03v3/Dibujo.tsx` | La tinta que se **dibuja**: cada contorno avanza como trazo de pluma (`pathLength` y guion que corre), uno tras otro con solape; el relleno entra detrás como una aguada que baja (recorte que crece). Nada entra por fundido. `Letrero`: rótulo a máquina que se escribe de izquierda a derecha |
| `src/shorts/animatic/sh03v3/piezas.ts` | P1 sillón, P2 (etiqueta, en el componente), P5 Cañete y bolsa, P8 corregidor, P9 vara, P11 figura de la fila (variación con semilla), P7 tronco, P10 contorno de la provincia. Geometría de las miniaturas V1 (`m01`, `m03`, `m05`) |
| `src/shorts/tinta/Flechas.tsx` | `FlechaFlujo` admite `relleno` y `contorno` (por defecto, lo de antes: S6 no cambia). Es la flecha de plata P6: luz con contorno de tinta de 4 px, sin ocre |
| `src/Root.tsx` | Registra `animatic-sh03-v3` |

Animación solo con `useCurrentFrame` + `tramo()` y los pesos del canal; azar con semilla (`azar(semillaDe(...))`); sin CSS
animado. `npx tsc --noEmit` y `npm run reglas` en verde (**medido**: «220 archivos sin violaciones»).

### Beats tal como quedaron (cuadro · qué cambia · peso)

| # | Cuadros | Qué se dibuja o se mueve |
|---|---|---|
| 0 | 0–28 | Sillón vacío con «250 000 pesos» colgada de la cresta. Quieto |
| 1 | 23–54 | El disco **cae** (`tenso`, toca en c 29 con el tic) y se aplasta apenas (`impacto` 0,06); la línea se traza a la derecha (`ligero`, 15 c); el anillo abierto se traza; «1696 · Perú, virreinato» se escribe (c 38) |
| 2 | 70–100 | E0 → E1 (`solemne`, 30 c): la cámara se abre a la izquierda |
| 3 | 100–130 | Cañete se dibuja (`natural`, 18 c); la bolsa cae y se asienta (c 112); «el conde de Cañete» se escribe (c 116); la regla sale (c 120, 18 c) |
| 4 | 134–161 | La flecha de plata se traza de la bolsa a la etiqueta (`pesado`, 27 c); la etiqueta se mece una vez al llegar |
| 5 | 186–196 | El panel del respaldo sube de sombra a luz (`natural`, 10 c); «virrey» se escribe |
| 6 | 206–248 | Los rótulos de arriba salen a la vez (`micro`); el tronco baja y la cámara va con su punta (E1 → E3, `solemne`, 41 c); desde c 222, el contorno del corregidor en valor medio anuncia el destino |
| 7 | 248–275 | El corregidor se dibuja encima de su contorno (16 c); «corregidor» (c 252) y «gobernaba / una provincia» (c 258) se escriben |
| 8 | 263–291 | La vara se traza de arriba abajo (`ligero`, 8 c); la primera plata sube al papel desde abajo de cuadro (c 277, 12 c); «tributo» (c 282) |
| 9 | 289–325 | E3 → E4 (`solemne`, 36 c), tinta quieta |
| 10 | 325–340 | El contorno de la provincia: dos plumas salen de arriba y se encuentran abajo (`ligero`, 15 c) |
| 11 | 337–368 | Siete figuras se dibujan y se asientan de izquierda a derecha (retrasos 5, 4, 4, 3, 3, 2 c) |
| 12 | 377–396 | Abanico de seis flechas, la del centro primero (retrasos 0, 3, 5, 7, 9, 10 c), cada punta a un lugar distinto |
| 13 | 392–436 | «4 a 9 pesos al año» se escribe con la voz: «4» (c 392), «a 9» (c 411), «pesos al año» (c 421–436). Lo demás quieto |

## 2. Coordenadas finales

**Mundo** 1080 × 2000. **Banda en pantalla** y 400–1480 con 30 px de difuminado; centro de proyección (540, 940).

| Nodo | Mundo |
|---|---|
| Sillón | cresta (600, 130), patas en 510, x 471–729 (m01 × 0,4715) |
| Etiqueta «250 000 pesos» | capa de pantalla, ojal = cresta proyectada + (−200, −66), 42 px, −4° |
| Cañete | x 138–302, sombrero 209, pies 510 (m03 × 0,52); bolsa a su derecha, nudo en (314, 432) |
| Flecha de Cañete | del nudo a un punto bajo la etiqueta calculado con E1 (≈ (586, 120)), sagita 46 |
| Tronco | `M600 514 C600 690 332 660 332 852` |
| Corregidor | sombrero (330, 860), pies 1220 (m05 × 0,828, reflejado); vara en x 225; papel en x 349–426, y 995–1057 |
| Primera plata | de la cabeza de la figura 6 de la fila (590, 1642) al papel (401, 1055), sagita −38 |
| Fila | lugares x = 140 + 90 i (i 0–6 adultos; 7–9 quedan para los exentos), pies en 1840, alto 190 |
| Provincia | 16 puntos con semilla, x 58–1020, y 822–1898 |

| Encuadre | cx, cy, s |
|---|---|
| E0 · sillón | 600, 330, 1,60 |
| E1 · cima | 433, 370, 1,40 |
| E3 · corregidor | 410, 1000, 1,35 |
| E4 · provincia (cuadro 449) | 550, 1357, 0,90 |

## 3. Qué cambié respecto del plan y por qué

1. **Banda del mundo y 400–1480 (el plan: 440–1300) y encuadres más cerrados** (E1 1,15 → 1,40; E3 1,20 → 1,35; E4 0,78 → 0,90).
   En el render 1 (con la banda del plan) el árbol ocupaba una franja angosta y el 40 % de abajo del teléfono era papel vacío
   (**observado**, hoja del render 1). Abajo quedan libres y 1480–1920 para subtítulos. El centro de la banda pasó a 940, así
   que la proyección es local (`CENTRO_SH`) y no la de `camara.ts`, que no se tocó.
2. **Traslados más largos y en `solemne`** (E0 → E1 30 c desde 2,33 s; E1 → E3 41 c desde 6,90 s; E3 → E4 36 c desde 9,63 s).
   Con las duraciones del plan (21, 27, 27 c en `pesado`) el pico en las esquinas de la banda pasaba de 1800–2500 px/s
   (**medido**). La meta del plan (pico ≤ 450 px/s) no cabe en las pausas de la voz: ver §4.
3. **El tronco arranca en 6,90 s, 0,32 s antes de «Debajo»** (7,22), para tener 41 c de recorrido y llegar al sombrero con
   «corregidor» (8,27). Los rótulos de arriba salen en 6,86 s.
4. **El destino se anuncia** (no estaba en el plan): mientras baja el tronco, desde 7,40 s, el contorno del corregidor se traza
   en valor medio de 3 px y el dibujo real lo tapa. En el render 2, a los 8 s solo había una línea en el papel vacío (**observado**);
   `historia/CLAUDE.md` §4 pide que el destino se anuncie antes de llegar. Es tinta que se mueve con la cámara en movimiento:
   la misma excepción del tronco (un solo gesto).
5. **La primera plata del tributo sale de donde va a estar la figura 6** (no «de abajo de cuadro» sin origen). En E3 su arranque
   queda fuera de la banda; en E4 la fila se asienta debajo y la flecha queda con su dueño. El abanico del beat 12 tiene por eso
   seis flechas nuevas, no siete.
6. **El asiento que se ilumina es el panel del respaldo, de sombra a luz** (el plan: «de medio a luz»). En `m01` el panel es
   sombra; es la superficie más grande del sillón y el cambio se ve en la hoja (**observado**).
7. **La etiqueta del precio cuelga arriba del sillón, no a la derecha**, y vive en la capa de pantalla (42 px constantes). A la
   derecha, en E1, se salía del cuadro; dibujada en el mundo, su letra bajaba de 36 px en E1 (inferido de la escala 0,47 × 1,15).
8. **Beat 1:** el disco cae primero y la línea sale de él hacia la derecha; el rótulo se escribe después. Sin el «1784» de la
   miniatura `m01`: la voz no lo dice y suma un tercer texto en el beat.
9. **Cañete se dibuja en 18 c (el plan: 12)** y la fila en 10 c por figura: con 12 c el contorno no se alcanza a ver avanzar.
10. **Contorno de la provincia con dos plumas** desde arriba, para que el trazo no corra a ~7000 px/s en 14 c (inferido del
    perímetro ≈ 3000 px de pantalla).

## 4. Mediciones

| Qué | Valor | Etiqueta |
|---|---|---|
| Render de los cuadros 0–449 (render final, el 3.º) | 32 s de reloj (`date +%s`); los anteriores, 39 y 34 s | medido, contenedor de 4 núcleos |
| MP4 | `historia/out/shorts/ep1/ep1_sh03_v3_bloque1.mp4`, h264 540 × 960, 30/1, 450 cuadros, 15,019 s, AAC; 1,2 MB | medido (ffprobe) |
| Duración de la composición | 1618 cuadros (53,93 s), igual a `animatic-sh03` | medido (`duracionAnimatic`) |
| Velocidad de cámara, esquinas de la banda (`velocidadPico`) | E0 → E1: media 337, pico 990 px/s · E1 → E3: media 634, pico 1838 · E3 → E4: media 584, pico 1702 | medido (script, no sobre el video) |
| Tramo más largo sin cambio visible | 0,77 s (cuadros 47–69; umbral: ≥ 20 píxeles que cambian > 12 de luma a 270 × 480) | medido |
| Actividad por segundo (píxeles que cambian) | máximo en el s 7 (tronco + cámara, 196 382), después s 10 (95 608) y s 2 (94 920) | medido |
| Rótulos | ≤ 2 nuevos a la vez; como mucho 4 con texto en cuadro (corregidor, gobernaba/una provincia, tributo, cifra); cuerpos 38–52 px en 1080 | observado y contado en el código |

## 5. Pase de imagen (lo que vi)

Hoja cada 0,5 s: [`bloque1_contactos.jpg`](bloque1_contactos.jpg). Cuadros a tamaño real en 0, 3, 5, 8, 10, 12 y 14 s, y en
instantes de dibujo (3,4, 3,5, 4,75, 11,4, 12,62 s).

- **¿Un cambio visible cada ≤ 3 s?** Sí: el tramo quieto más largo mide 0,77 s (**medido**).
- **¿Un solo foco por beat?** Sí en todos salvo el beat 1, donde el disco, la línea y el rótulo comparten 1 s (en ese orden; el
  disco es lo más oscuro y suena). En 7,5–8,2 s el foco es la punta del tronco y el contorno que la espera (**observado**).
- **¿La tinta se dibuja?** Sí: a 3,4 s se ve el sombrero de Cañete y el contorno de la capa a medio trazar sin relleno; a 11,4 s
  una figura a medio aguar; a 12,62 s las flechas del abanico avanzan con la punta delante (**observado**).
- **¿Se lee en el teléfono?** Los rótulos van de 38 a 52 px en 1080 (13–17 px a 360 de ancho). «gobernaba / una provincia» en
  sombra es lo más débil (contraste 4,83 con el papel según `estilo.ts`) (**observado**; no se probó en un teléfono).
- **Corregido en el pase:** banda angosta y vacío abajo (render 1 → 2); destino sin anunciar en el tronco y «el conde de Cañete»
  fuera del área segura, en x ≈ 60 (render 2 → 3).

## 6. Lo que no me convenció y lo que falta

- **La cámara es lo más activo del bloque** (s 7, **medido**). En el bloque 3 hay que comprobar que el golpe mida más; si no,
  el plan dice alargar las transiciones, no acelerar el golpe. Los picos en las esquinas (1700–1840 px/s) pasan el tope duro de
  1000 del plan; las medias quedan bajo 1000 (la hipótesis de `diseno-y-animacion` habla de media).
- **Entre 7,5 y 8,2 s el cuadro queda casi vacío**: la punta del tronco, el contorno en medio y la banda que recorta a Cañete y
  al sillón arriba. Se entiende el recorrido; no tiene la densidad del resto.
- **El abanico se ve como un arpa:** siete flechas huecas juntas pesan mucho junto a una figura chica. Si el bloque 2 suma tres
  flechas de exentos, conviene bajar la cinta a 10 px o atenuar el abanico a medio cuando entren.
- **El contorno de la provincia es tenue** (medio, 3 px, discontinuo): se ve en la hoja, pero puede perderse en un teléfono con
  brillo bajo (inferido).
- **Falta:** bloques 2–4; `scripts/composicion_comprueba.py` y la tira en grises a 128 px que pide el plan §6 (no se corrieron);
  confirmar con Rigor «virrey» y «gobernaba una provincia»; la revisión de Karma. Para el bloque 2: la vara quedó a la derecha del
  corregidor (en pantalla, a la izquierda), así que la etiqueta gemela, «a su izquierda», va a la derecha en pantalla; ese lado lo
  ocupan los rótulos «corregidor», «tributo» y «4 a 9…» hasta que se apagan en el beat 14, antes de que la gemela caiga.
- Tiempos: humano `null`, agente `null` (no medidos); render 105 s en total (39 + 34 + 32), **medido**.
