# sh03 · v3e · guion de planos de los bloques 3 y 4 (30–60 s, cuadros 907–1799)

Mismo método que `b1b2_v3e_planos.md`: una oración o idea por plano, corte duro en la palabra que lo dispara, la acción dentro
del plano (no la cámara). Lienzo 1080 × 1920, 30 fps, cuadro = round(s × 30). Tiempos de la voz: `voz/palabras.json`.
Código: `src/shorts/animatic/sh03v3/planos/PlanosB3B4.tsx`. El bloque empieza en 907 (no en 900): P11 se alarga hasta «del»
para que el corte no caiga dentro de «autoridad» (29,64–30,16 s). Desde 1800 sigue el mundo de la v3d, intacto.

## 1. Tabla de planos

Peso: `so` solemne · `pe` pesado · `na` natural · `li` ligero · `te` tenso. Tamaño: G general · PM plano medio · PP primer
plano · D detalle.

| Plano | Cuadros (s) | Frase / palabra que lo dispara | Tamaño | Qué se mueve (peso) | Motivo del corte (Murch: dónde queda el ojo) | Rótulos | Sonido |
|---|---|---|---|---|---|---|---|
| Q1 | 907–955 (1,60) | «del rey en su provincia» | G: el corregidor de cuerpo entero con su pueblo | la coronita baja a la perilla de la vara en «rey» 914 (li 6 + asienta); el contorno de la provincia se traza en «provincia» 927 (li 20) | P11 deja el ojo en su cabeza (339, 872); Q1 la pone en (336, 843): el ojo no salta, se abre el cuadro | «corregidor» sigue en el mismo sitio (572, 801), con el hilo a la cabeza nueva | — |
| Q2 | 955–1019 (2,13) | «Hacía de juez, castigaba» | PM corto del corregidor | «castigaba» 989: la vara se levanta (te 6) y golpea el suelo (pose `golpea`, impacto 0,035) | «Hacía» abre otra idea (sus poderes): el cuadro se cierra sobre él; la cabeza queda a la misma altura del cuadro | «corregidor / juez y autoridad del rey» en «juez» 970, arriba a la derecha (x = 936 − w, y 216) | golpe bajo en el golpe de la vara (0,22) |
| Q3 | 1019–1064 (1,50) | «y podía desterrar» + pausa | G (encuadre de Q1) | en «desterrar» 1030 el contorno se abre y una línea de puntos sale de la provincia hasta una punta hueca, fuera (li 14) | «desterrar» habla de afuera: hace falta ver el borde de la provincia otra vez | el mismo rótulo de dos líneas, quieto; el hilo cambia de ancla | — |
| Q4 | 1064–1172 (3,60) | «Y abajo de todo, cada indio varón adulto debía pagar un» | G: los dos pisos | «abajo» 1067: la línea del suelo de la fila se traza en diagonal (so 24); «indio» 1115: entran siete tributarios distintos, uno tras otro, de adelante hacia atrás (aguada + na, cascada 0–21 c) | «abajo»: el corregidor queda arriba, cortado por su nivel; el ojo baja con la línea al tercio de abajo | «indio tributario» en 1118 (± 0,1 s de «indio»), hilo a la cabeza del cuarto | — |
| Q5 | 1172–1256 (2,80) | «tributo. Era lo que el rey les exigía a los» | PM del primero de la fila (el de la chuspa) | la cinta de plata sale de la chuspa y sube (pe 24, desde 1174); la coronita aparece al final de la cinta en «rey» 1221 (so 12) | «tributo» nombra lo que lleva en la mano: el cuadro va a la chuspa; el ojo sube con la cinta | — | — |
| Q6 | 1256–1291 (1,17) | «indios, el pueblo» | PP: cabeza y chullo (la misma persona) | el único empuje lento del bloque (1 → 1,04, na); las trenzas se mecen (vaivén ± 3°) | «indios» es la persona, no el dinero: cerca de la cara; el ojo pasa de la coronita (arriba) a la cara (centro alto) | sin rótulo (el chullo nunca lo lleva) | — |
| Q7 | 1291–1343 (1,73) | «vencido en la conquista» | D: pies y piernas sobre la tierra | cinco surcos se trazan en la tierra, uno tras otro (na 24, retrasos 0–12 c) | «vencido» lo dice el suelo, no el cuerpo: corte hacia abajo, a los pies; los cuerpos quedan derechos | — | — |
| **Q8 (pico)** | 1343–1421 (2,60) | «de cuatro a nueve pesos al año» + pausa | D: las manos | el puño vuelca la chuspa (na 10) y caen 4 monedas llenas en «cuatro» (1356–1366, te 7 c cada una) y 5 punteadas en «nueve» (1370–1384); la mano en cuenco cede con cada una (impacto + asienta) | rima con P2 (el precio): la misma acción, ahora quien paga es el de abajo; el ojo va de la chuspa (arriba) al cuenco (centro) | «4 a 9 pesos al año» en «cuatro» 1360 | monedas en la primera caída (0,3) |
| Q9 | 1421–1484 (2,10) | «El corregidor cobraba el tributo» | PM sobre el hombro: el cuenco abajo a la izquierda, el corregidor (tinta) arriba a la derecha | en «cobraba» 1443 la cinta va del cuenco a la palma del corregidor (pe 16) y la pila baja de 9 a 0 mientras pasa | el ojo estaba en el cuenco con monedas: Q9 lo deja en el mismo lugar del cuadro y agrega a quien cobra | — | monedas suaves al irse (0,2) |
| Q10 | 1484–1537 (1,77) | «y esa plata tenía que subir hasta las» | G vertical (el encuadre de P10, al revés) | la cinta de plata sube por el camino desde la provincia de abajo hasta la puerta (pe 40, desde «plata» 1492) | «subir»: hace falta el camino entero; el ojo sale del centro y sube | — | — |
| Q11 | 1537–1612 (2,50) | «cajas reales, el tesoro del rey» + pausa | PM del arca en el salón | la cinta entra por la ranura de la tapa (pe 14); en «rey» 1592 se enciende la coronita del frente (li 8) | el ojo llega arriba con la cinta (la puerta) y el arca lo recibe arriba-centro | «cajas reales» en 1540 | — |
| Q12 | 1612–1691 (2,63) | «e iba anotada en las cuentas de un libro» + pausa | D del libro abierto | la pluma escribe cinco rayas en la página de la izquierda, desde «anotada» 1620 (na, 10 c cada una) | «anotada»: de la plata al papel; el ojo pasa del arca (centro) a la página (centro-izquierda) | — | pluma en 1620 (0,25) |
| Q13 | 1691–1799 (3,63) | «Pero en el camino, alguien se quedaba con una parte» + pausa | G vertical (Q10 con la cinta entera) | «alguien» 1730: una rama fina se despega de la cinta a media altura y sale del cuadro (li 20); «quedaba» 1744: la cinta que sigue arriba se adelgaza de 22 a 10 px (na 22). Quieto desde 1766 | «Pero en el camino»: volver al camino que ya se vio en Q10; corte duro al mundo de la v3d en 1800 («Y el cargo…») | — | — |

Duraciones (s): 1,60 · 2,13 · 1,50 · 3,60 · 2,80 · 1,17 · 1,73 · 2,60 · 2,10 · 1,77 · 2,50 · 2,63 · 3,63. Ráfaga (Q5–Q7: 2,80 ·
1,17 · 1,73) y respiros (Q4 y Q13, 3,6 s). No hay tres seguidos dentro de ± 10 %.

## 2. Fondos (planos, y por qué)

| Plano | Fondo | Por qué |
|---|---|---|
| Q1, Q3 | `FondoPueblo` (cielo, cerro, campo, el pueblo a la derecha) | es la provincia que manda: el pueblo tiene que estar adentro del contorno |
| Q2 | `FondoPueblo` cercano (horizonte alto) | el mismo lugar que Q1, más cerca: no es otro sitio |
| Q4 | ocre plano (como `CuadroFila2`) | el cuadro ya aprobado de la fila: los dos pisos y la diagonal son el dibujo; un paisaje competiría |
| Q5 | `FondoPueblo` con el pueblo a la izquierda | el tributo sale de su pueblo |
| Q6 | cielo plano | primer plano: nada detrás de la cabeza compite con la franja del chullo |
| Q7 | campo plano con los surcos | el suelo es el que habla |
| Q8 | campo plano | detalle de manos: el fondo es la misma tierra de Q7, sin nada que mirar |
| Q9 | cielo y campo en dos masas | el sobre-el-hombro necesita arriba (el corregidor) y abajo (el cuenco) |
| Q10, Q13 | el fondo de P10 (provincias, caminos, la muralla de Lima arriba) | es el mismo mapa por el que bajó el mando: ahora sube la plata |
| Q11 | `FondoSalon` | el arca está donde está el poder: el mismo salón del sitial de P2 |
| Q12 | muro del salón y el canto de la mesa | el libro es de la misma casa que el arca |

## 3. Revisión contra las reglas (antes de programar)

- **Color:** el corregidor en tinta (Q1–Q4, Q9); el arca del rey en tinta con la coronita en luz; los tributarios en luz. ✔
- **Rótulos:** solo de `rotulos.md` sin `[VERIFICAR]`: «corregidor / juez y autoridad del rey», «indio tributario». Dos nuevos,
  agregados con su fuente (como «Lima» e «inversión»): «4 a 9 pesos al año» (Q pp. 67-68; guion_apertura §8.2; la v1 y la v2 ya lo
  usaban) y «cajas reales» (Q p. 68; Seminario 2016, f. 81; biblia). El chullo sin rótulo. Cada uno entra en su palabra
  (≤ 0,5 s), nunca más de uno nuevo a la vez y nunca más de 2 encendidos. Lectura (17 c/s): «corregidor / juez…» 2,1 s → en
  pantalla 970–1064 = 3,1 s ✔; «indio tributario» 1,0 s → 1118–1172 = 1,8 s ✔; «4 a 9 pesos al año» 1,1 s → 1360–1421 = 2,0 s ✔;
  «cajas reales» 1,0 s → 1540–1612 = 2,4 s ✔.
- **Respeto a la fila:** de pie, derechos, alto ± 5 % (`filaTributarios`), ceño preocupado; nadie llora, ni cadenas, ni armas,
  ni cabezas gachas. «Vencido» lo dicen los surcos (Q7), no los cuerpos. ✔
- **Regla 18 (la imagen sigue a la frase):** la coronita en «rey» (914, 1221, 1592), el contorno en «provincia», el golpe en
  «castigaba», la fila en «indio», la plata en «plata», la pluma en «anotada», la rama en «alguien». Nada sale antes de su palabra.
- **Fidelidad del rango:** «de 4 a 9» no es «9»: las 4 primeras monedas son llenas y las 5 que completan el tope van punteadas
  (lo posible, como la bolsa esperada de P5). La cinta que se adelgaza en Q13 es cualitativa (no mide cuánto).
- **Cámara:** un solo empuje lento (Q6). Ningún otro movimiento de cámara.
- **Cambio visible cada ≤ 3 s:** el tramo más largo sin cambio previsto es el final de Q13 (1766–1799, 1,1 s) y Q4 1091–1115 (0,8 s).
- **Sonido:** tres acentos de acción (golpe de la vara, monedas, pluma) bajos; ninguno sobre una palabra con cifra.
