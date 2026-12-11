# Dirección v1 · ronda 2 (cruzada) · silla SONIDO

Criterio de sincronía usado abajo: el sonido puede caer 0–3 cuadros después de la imagen y nunca antes (la detección es más fácil con audio adelantado que con audio retrasado; ITU-R BT.1359-1 es de TV: se toma como guía, se oye en el render). Las entradas se miden en el cuadro de llegada, no en el de salida de la animación.

| Cambio ajeno | Respuesta | Ajuste / motivo |
|---|---|---|
| **Dirección-1** (gancho en el cuadro 0; voz en frame 0, la música no hace introducción) y **PLATAFORMA-10** (voz ≤ 0,3 s, sin silencio antes de 15 s) | ACEPTO | Recortar la cabeza de la toma al primer ataque (sin respiración inicial). Tono de sala desde el cuadro 0; la cama entra bajo la 2.ª frase (coincide con SONIDO-1). |
| **Dirección-2/3** (un solo pico de música por short; 3 estados por short) | ACEPTO CON AJUSTE | Los 3 estados quedan definidos: (1) cama, (2) retirada/suspensión, (3) pico. Un pulso de música en el corte mayor, coherente con SONIDO-2. |
| **Dirección-4** (vapor 0–2 volutas; quedan `23-mercurio` y un acento) y **ANIMACION-2** (vapor solo en «calentar») | ACEPTO | Si desaparece la voluta, desaparece el sfx. Si queda una, un solo siseo ≤ 0,6 s a −36, en «calentar». Mi SONIDO-7 se reformula (abajo). |
| **Dirección-5** (tachón y quinto en la consecuencia) y **ANIMACION-6** (elementos de SF2 de uno en uno con la cámara quieta) | ACEPTO | `26-punzon-barra` y `28-tachon` caen en el cuadro de llegada de cada pieza y con el pan terminado (no durante los 6 s de panorama). Durante el pan, solo cama + ambiente de lámina. |
| **Dirección-6** (Amat pesa, Ulloa se encoge hacia «y perdió»; el hueco se construye) | ACEPTO | Encaja con SONIDO-5: el retiro de música empieza en f11 y el encogimiento de Ulloa debe terminar en f12 para que imagen y retiro coincidan. |
| **Dirección-7** (SF4: base por base; ≥ 150 ms o por grupos) y **ANIMACION-5/8** (6 de 10 y 4 de 100 se encienden juntos en un cuadro) | ACEPTO la versión de Animación | Choque: Dirección admite filas a ≥ 150 ms, Animación los enciende juntos. Concilio: juntos, con **un** tic acentuado en el cuadro de «casi seis» y otro en «cuatro»; el escalonado de aparición de la rejilla (360 ms) va mudo. |
| **Dirección-8** (máx. 3 tipos de transición por short; J/L solo en cortes declarados) | ACEPTO | J (ambiente) solo en la entrada a lámina; L solo en negro y paño. Ningún otro corte lleva cola. |
| **Dirección-10** (palabra clave «y perdió» a pantalla completa) | ACEPTO | El negro con la palabra queda quieto durante todo el silencio; no se anima el sonido bajo ella. |
| **Dirección-11** (tono de sala: sí, bajo el silencio, a −40) | ACEPTO CON AJUSTE | Mi SONIDO-3 lo hace continuo en toda la foja. Ajuste: continuo a −42 y, cuando se retira la música en S7, sube +6 dB (−36) en 0,5 s, para que el silencio se oiga como espacio y no como corte. |
| **ANIMACION-1** (tabla de tiempos; todo desde `beats.golpe + 2`) | ACEPTO | Base de sincronía: el pico del sfx cae en el cuadro de llegada + 0–3. Medir el pre-roll de cada sfx (ataque) y compensarlo; no alinear el inicio del archivo. |
| **ANIMACION-2** (pasos de 14–27 cuadros + 9 de pausa, medidos en el banco) | ACEPTO | La pausa de 9 cuadros (0,3 s) ya no cabe un siseo de 1,2 s: eso invalida la parte «en la pausa de 900 ms» de SONIDO-7. |
| **ANIMACION-5/7** (cifra, riel con un tic por marca, cola L tras paño) | ACEPTO CON AJUSTE | Tics del riel ≥ 150 ms entre sí, máx. 4 por viaje, a −36; el paño de 27 cuadros lleva su corte cubierto con cola en L de ≤ 0,5 s. |
| **ANIMACION-4** (`17-monedas` 2 f después de que «10 000» se asienta) | ACEPTO | Es el criterio de arriba (0–3 cuadros después). Archivo: `17-monedas-bolsa-b` o `-madera-a`. |
| **ENSENAR-1** (nodo 2 = `amalgama-en-cuenco`, la gota nace ahí) y **ENSENAR-9** (la gota solo en amalgama) | ACEPTO | `23-mercurio` queda reservado a esa gota, en el contacto con el cuenco; no se usa en Ulloa ni en Castelldosrius. |
| **ENSENAR-3** (2 s iniciales con rótulos quietos) | ACEPTO | La voz nombra las piezas; sin sfx en esos 2 s. Choca con el gancho del cuadro 0 (Plataforma); no es de mi silla, pero conviene que la voz esté ya en el cuadro 0 sobre esos rótulos. |
| **ENSENAR-4** (pausa de predicción de 0,8 s tras «¿Y para qué servía…?») | ACEPTO CON AJUSTE | Si la pausa natural del banco es < 0,8 s, se alarga con tono de sala + cama (no con silencio): el empalme queda tapado. La cama baja 3 dB y `23-mercurio` cae al asentarse la respuesta. |
| **ENSENAR-6** (preguntas de SF3 aparecen cuando la voz las dice) | ACEPTO | Sin sfx por pregunta: el único evento sonoro de SF3 es «10 000». |
| **ENSENAR-7/8** (SF4 con base rotulada; 30 000 contra 200 con moneda y montón en lugar de barra) | ACEPTO | `monedas` en el montón, un solo evento, y sin tics. No uso el mismo `17-monedas` en S10 y en S7 para no confundir cantidades. |
| **PLATAFORMA-11** (bucle: último cuadro con la composición del primero; sin cola musical larga) | ACEPTO CON AJUSTE | Cama sale en ≤ 0,5 s tras la última palabra; el tono continúa y está al mismo nivel que al inicio, así que el bucle no deja salto. |
| **PLATAFORMA-12** (se entiende sin sonido; un dispositivo distinto por short) | ACEPTO | Ningún dato vive solo en un sfx: el sonido sostiene, no informa. Cada short, una combinación distinta de ventana musical y sfx. |
| **Color, Dibujo, Alineación** | SIN OBJECIÓN | No tocan el sonido. Alineación confirma `28-tachon` sobre «QUINTO» sin cambios. |

**Choques entre otras sillas que veo**
1. Dirección-7 (filas a ≥ 150 ms) frente a ANIMACION-8 (juntos): resuelto arriba, juntos.
2. Dirección-4 (vapor 0–2) frente a mi SONIDO-7 (vapor en la pausa) y ANIMACION-2 (pausa de 9 cuadros): una voluta, sonido ≤ 0,6 s en «calentar», o ninguno.
3. ENSENAR-3 (2 s sin primer paso) frente a PLATAFORMA-10 (conflicto en el cuadro 0): la voz ya cuenta en el cuadro 0; que Dirección y Plataforma decidan si la voz abre sobre los rótulos quietos.

## Mis cambios revisados
- **SONIDO-1, 2, 4, 5, 6, 9, 10, 11:** se mantienen. SONIDO-6 pasa a medirse en el cuadro de llegada + 0–3, con pre-roll compensado.
- **SONIDO-3 (reformulado):** tono continuo a −42, con +6 dB mientras dura el silencio de S7.
- **SONIDO-7 (reformulado):** una voluta = un siseo ≤ 0,6 s a −36 en «calentar»; sin voluta, sin siseo. `23-mercurio` solo con la gota de la amalgama.
- **SONIDO-8 (reformulado):** un tic acentuado por cifra que se enciende junta («casi seis», «cuatro»); la aparición de la rejilla va muda.
