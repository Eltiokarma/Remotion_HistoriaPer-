# Dirección v1 · Ronda 2 · silla Diseño y animación

Cada fila responde a un cambio ajeno que toca movimiento, tiempos o entradas. Los cambios que no lo tocan quedan sin respuesta.

| Cambio ajeno | Respuesta | Ajuste / motivo |
|---|---|---|
| DIRECCION-1 gancho en el cuadro 0, folio y riel que se escriben en 0,5–1 s | ACEPTO | La cifra está entera en el cuadro 0 (estado de partida). Folio y riel entran en `corto`/`ligero`, sin competir con la cifra |
| DIRECCION-2 / 3 curva y una sola excepción por short | ACEPTO | El golpe visual se reserva al beat 5; antes de él, una frase sin entradas pesadas (mi riesgo 3) |
| DIRECCION-4 vapor a 2 volutas, pasos que duran lo que dura el verbo, 0,5–1 s quieto antes de la piña | ACEPTO CON AJUSTE | Se separan movimiento y paso: el movimiento dura 14–27 f (`largo`–`paso`) y la pausa estable absorbe lo que sobre del verbo. El «900 ms mínimo» no ralentiza el trazo. Las 2 volutas solo en CALIENTA, subiendo con opacidad y sin más traslación |
| DIRECCION-5 SF2: pan, quietud, luego ruta | ACEPTO (retiro parte de ANIMACION-4) | Retiro «ruta y piña ligadas al reloj del paneo». La ruta está dibujada en coordenadas del mundo (DIBUJO-8), así que el pan la lleva sin otro movimiento. La piña corre solo en la quietud. Mantengo la ventana de ≈ 3600 px en 6 s y que los rótulos entren de uno en uno durante `s05·f13–f20`, no en 2 s |
| DIRECCION-6 Ulloa se achica y Amat pesa | ACEPTO CON AJUSTE | Escala uniforme (nunca por eje): Amat 1,00→1,04 y Ulloa 1,00→0,96 en `solemne`, ≈ 4 s, **después** de entrar iguales. Retiro la escala 1,04 de mi foco (ANIMACION-7): el foco queda en marco de tinta de 4 px, para no tener dos escalas sobre una acta. Choca con ALINEACION-3 (actas iguales ±6 px): se cumple en la entrada; la deriva ±4 % es excepción declarada que decide el árbitro |
| DIRECCION-7 una base a la vez, ≥ 150 ms por fila | ACEPTO | La fila de 10 queda quieta 1,5 s; luego la rejilla. La primera permanece a la vista. La rejilla aparece por 3 grupos de filas a 4 f |
| DIRECCION-8 máximo 3 tipos de transición por short | ACEPTO | Cada corte anotado con motivo en `escenas.json` |
| DIRECCION-9 cierre que baja y folio siguiente a medio asomar | ACEPTO CON AJUSTE | Reduzco mi rúbrica a 18 f (`ligero`) y el folio siguiente entra en 8 f; ambos caben en los últimos 1,2 s (36 f). Se revisa ANIMACION-8 |
| DIBUJO-1 / 2 todo por cuadro, `pathLength="1"`, `k` de 0 a 1 | ACEPTO | Mis tokens se aplican a `k` |
| DIBUJO-3 rayada y dentada con `mask` | ACEPTO | Coincide con ANIMACION-5 |
| DIBUJO-4 `feDisplacementMap` sobre el grupo de flechas | ACEPTO CON AJUSTE | Semilla fija, filtro en la capa ya compuesta, y se mide un short antes de generalizar. Si el filtro anima la máscara, se apaga durante el trazo |
| DIBUJO-5 grano estático; COLOR-2 grano ≤ 0,08 | ACEPTO | Coincide con ANIMACION-8 |
| DIBUJO-6 cruce gota → pella en 6 cuadros | ACEPTO | 6 f = `corto`. Sonido: `23-mercurio` en el contacto |
| DIBUJO-7 mitayo como PNG con sombra SVG | ACEPTO CON AJUSTE | Un PNG sin ciclo no camina: se traslada con peso `pesado` y un vaivén vertical de ≤ 4 px. Sin él parece sticker |
| DIBUJO-8 ruta en coordenadas del mundo | ACEPTO | Resuelve el choque con DIRECCION-5 (ver arriba) |
| DIBUJO-10 y ALINEACION-6 rejilla a paso 34 | ACEPTO | |
| ALINEACION-4 sujeto en el tercio izquierdo al terminar el pan; recuadro de noche en x 96–620, y 800–1115 | ACEPTO | La cámara frena con ese encuadre |
| ALINEACION-5 nodos en x 96, rótulos en x 372 | ACEPTO | La gota cae sobre el nodo 2 en x 216 |
| COLOR-1 subtítulo cambia de color con el fondo | ACEPTO CON AJUSTE | El cambio ocurre en un solo cuadro. En «foto que cobra vida» se hace cuando la lámina cubre la banda y 1270–1420, no al empezar la transición |
| COLOR-3 gota con contorno de 4 px | ACEPTO | El contorno se deforma junto con el cuerpo |
| COLOR-5 rojo #e0574b sobre negro | ACEPTO | Se cambia en el cuadro del corte, sin interpolar |
| COLOR-6 atenuación completa antes del rótulo | ACEPTO | Coincide con ANIMACION-3 |
| COLOR-7 rastro legible; ENSENAR-2 «paso previo α ≥ 0,6» | ACEPTO COLOR-7, RECHAZO α 0,6 | Con α 0,6 la tinta baja de 4,5:1. Valen #5f666c sólido o tinta α 0,75. Se conserva «cambia el peso, no la opacidad» (trazo de 8 px a 4 px) |
| ENSENAR-1 nodos con verbos MEZCLA / ATRAPA / CALIENTA | ACEPTO (reformulo ANIMACION-2) | Resuelve mi desajuste de verbos y nodos: el verbo es el rótulo del nodo, no de la flecha |
| ENSENAR-3 / 4 preentrenar nombres y pausa de predicción de 0,8 s | ACEPTO CON AJUSTE | Los 2 s iniciales son la entrada de las piezas nombradas por la voz, no un fotograma muerto. La gota suspendida en y 260 queda quieta 0,8 s. Ambos fuera del gancho |
| ENSENAR-5 máximo 2 tipos de flecha, la primera con su palabra | ACEPTO | La palabra entra con el rótulo, al tocar el destino |
| ENSENAR-6 preguntas de una en una | ACEPTO CON AJUSTE | Tope de 4 piezas encendidas. Las anteriores pasan a rastro sólido (como COLOR-7), no a α 0,6 |
| ENSENAR-8 «150 veces» con moneda frente a montón; sin barra | ACEPTO (retiro mi barra de ANIMACION-6) | Una barra a escala dejaría 200 como una raya de 5 px. El montón se arma con 15 bloques de 10, exactos; todo entra de una vez |
| SONIDO-2 los cortes siguen a la voz, no al pulso | ACEPTO | Mis entradas ya salen de los beats de la voz |
| SONIDO-5 un solo vacío completo, en S7 | ACEPTO | En ese tramo nada se mueve; negro y cambio de foco caen con el sonido |
| SONIDO-6 sfx de tinta por contacto | ACEPTO CON AJUSTE | El sfx cae en el cuadro del contacto (k = 1). Solo `17-monedas` cae 2 f después, cuando «10 000» se asienta |
| SONIDO-7 / 8 siseo por paso; tic cada ≥ 120 ms | ACEPTO SONIDO-8, RETIRO PARTE DE ANIMACION-6 | Retiro «los 6 discos juntos». Se encienden de a uno a 4 f (133 ms), uno por tic, mientras la voz dice «casi seis»; el rótulo de la cifra ya está a la vista, así que no es un contador. Los 4 de 100 sí se encienden juntos y con un solo tic |

## Choques entre otras sillas que veo

1. **DIRECCION-6 frente a ALINEACION-3:** asimetría de poder contra actas iguales. Lo concilié arriba: entrada igual y deriva de ±4 %.
2. **DIRECCION-7 frente a ALINEACION-6:** una base a la vez contra ambas rejillas a la vez. Gana Dirección (secuencia); Alineación sigue valiendo para el paso de 34 px y el borde x 96.
3. **ENSENAR-8 frente a DIBUJO:** si el montón de 150 se dibuja con detalle, vuelve el coste de filtros. Que sea PNG o un SVG sin filtros.
4. **SONIDO-4 (una lámina viva ya es su evento) frente a DIRECCION-4:** los dos quitan adorno. Coinciden, no choca.

## Mis cambios propios, revisados

- **ANIMACION-1 (tabla de tiempos):** se mantiene.
- **ANIMACION-2:** reformulado. El movimiento es 14–27 f, la pausa absorbe el verbo y el rótulo es el verbo del nodo.
- **ANIMACION-3:** se mantiene; las volutas bajan a 2 (DIRECCION-4).
- **ANIMACION-4:** retiro la ruta ligada al pan. Queda la ventana de ≈ 3600 px, el pan primero y la piña en la quietud.
- **ANIMACION-5:** se mantiene.
- **ANIMACION-6:** retiro «6 juntos» y la barra. Quedan el encendido de a uno a 4 f, los 4 juntos y el montón de 150.
- **ANIMACION-7:** retiro la escala 1,04 del foco; queda el marco. El resto se mantiene.
- **ANIMACION-8:** la rúbrica pasa de 27 f a 18 f, seguida de 8 f del folio siguiente.
