# Mesa · guion · ronda 2 · silla SONIDO

2026-12-11. Leí las ronda 1 de direccion, texto, plataforma, ensenar e imagen. Medí lo que dependía de audio: arranques y colas de las frases nuevas, el corte «Por eso,» de S7 y la ventana de pista de cada short.

## 1. Respuestas a cambios ajenos

| Cambio ajeno | Respuesta | Ajuste / motivo |
|---|---|---|
| DIR-10, PLAT silencio, ENSENAR-11 (silencios) | ACEPTO CON AJUSTE | Chocan entre sí. Ensenar quiere 2,0 s completos donde la imagen queda quieta y suspensión en S7 y S9; Dirección y Plataforma, al revés. Concilio: el tiempo para integrar el dato es una **pausa de voz** con la música sosteniendo (CLAUDE §8, «respiro»), que se queda en todos. El silencio **de música** va completo en **S1, S5, S7 y S9** (S5 conserva ambiente de mina y tono, S7 y S9 llevan negro) y en los demás es suspensión ≤ 0,8 s. Plataforma pide nada antes de 45 s: se cumple, porque S3 (que cae en ≈ 36 s tras acortarse) queda en suspensión. |
| TEXTO-2a · S1 + `s00·f12` (5,3 s) | ACEPTO | Sin empalme: `f12→f13` son consecutivas en la toma, con 1,0 s de pausa natural, que sustituye al «aire de 0,8 s». Cabeza de `f12`: 55 ms (SONIDO-2). |
| ENSENAR-2 · S1 sin `f4–f5` y sin gota; DIR (mantener) | ACEPTO CON AJUSTE | Quedan `f4` y `f12`, salen `f5` y la gota: ≈ 77 s. Sale `23-mercurio`. Efectos de S1: tic, tic, monedas, lápiz. |
| IMAGEN-12 · quitar la gota de S1 | ACEPTO | Coincide. |
| TEXTO-4 · S2 + `s01·f15` (6,2 s) | ACEPTO CON AJUSTE | Consecutiva a `f14` (pausa natural 1,5 s, sin empalme). S2 ≈ 79 s: recorrido 58,7–137,9 s. SONIDO-9 sigue valiendo (pulso, no pico, bajo la cita). |
| TEXTO-5 · S3 abre en `s02·f1`; S6 abre en `s05·f1` | ACEPTO | Cabezas de 40 y 10 ms; el primer ataque cae en el cuadro 6. |
| TEXTO-5 · S7 recorta «Por eso,» | ACEPTO CON AJUSTE | Medido: «Por eso,» termina en 0,62 s y «en octubre» arranca en 1,04 s, con 0,2 s a −65 dB. Es un corte limpio con fundido de 8 ms, y gana 0,7 s. Si de oído suena a mutilado, queda entera. |
| DIR-3 · S3 cierra en `f10` | ACEPTO CON AJUSTE | S3 ≈ 60 s. La cola cae tras «premio». Su pico (107,54) se reubica: arranque ≈ 72,7 s de `tension_v2`. |
| DIR-5 · S5 cierra en `s08·f3` | ACEPTO | Cola tras «corrupción»; S5 ≈ 80 s. |
| TEXTO-6c · S4 + `s03·f18` (2,0 s) | ACEPTO CON AJUSTE | Cabeza de 65 ms (SONIDO-2). S4 ≈ 70,4 s no cabe desde 121,17 s (acabaría en 191,6 s, y lo audible acaba en 190,5 s). Arranque desplazado dos pulsos (0,80 s cada uno), a **119,57 s**: la alineación del corte con el pulso no se pierde. |
| DIR-7c · S8 abre en `s06·f13` | RECHAZO | En sonido la repetición no estorba, porque es la misma toma y el mismo timbre. Texto, Plataforma y Enseñar piden dejar `f5` (quien llega por el feed no vio S7). Queda `f5`. |
| PLAT-7 · S10 sin `s08·f9` | ACEPTO CON AJUSTE | S10 ≈ 91,8 s contra 91,0 s de pista. Arranque en 0,0 s y, para los 0,8 s que faltan, un compás repetido (3,3 s) en la cama [a oído]. Si el silencio de S10 es suspensión, la música no se detiene y desaparece el problema de la re-entrada de SONIDO-7. |
| PLAT-8 · S6 es la prueba de duración | ACEPTO | Sin `f0` baja a ≈ 103 s. La ventana se fija recién tras esa prueba. |
| ENSENAR-12 · `ensenar` por exceso de voz, aire con tono y cama | ACEPTO | Es mi SONIDO-4 (tono continuo). Mi cuenta aparte: tono +4 dB en los silencios. |
| ENSENAR-10 · tachar la pregunta del cuadro 0 | ACEPTO CON AJUSTE | Va sin efecto (no se suma al tope de cinco). |
| IMAGEN-4 · cortina de papel y paño en S6 | ACEPTO | El pan es su propio evento (§7): sin efecto de tinta; el ambiente sigue su cruce de 15 cuadros. |
| PLAT · tema del canal en S11 | ACEPTO | Coincide con SONIDO R1: sin tema. |
| Resto (TEXTO-1, 3, 7–12, DIR-1, 2, 4, 6, 8, 9, IMAGEN-1–3, 5–11, PLAT-1–6, 9, 10, ENSENAR-1, 3–9) | SIN EFECTO | Pantalla, rótulos y fichas. Ninguno mueve una voz, un silencio ni una duración. |

## 2. Choques que quedan abiertos

1. **S1:** Ensenar (65 s), Texto (+`f12`) y Dirección (dejar `f4–f5`) tiran cada uno por su lado. Mi propuesta (`f4` sí, `f5` no, `f12` sí) los acerca a los tres.
2. **S3 y S7 no caben en `tension_v2`** (S1, S3 y S7 sumarían 217 s sobre 144,7 s): ver abajo.
3. **El silencio de 2 s de S1** a los 63 s sigue siendo mi voto a favor: es el golpe.

## 3. Mis cambios, revisados

**SONIDO-1 (revisado)**, tabla de ventanas con las duraciones nuevas:

| Short | Pista | Ventana |
|---|---|---|
| S1 (≈ 77 s) | `tension_v2` | 4,87–82 s (la del arpa) |
| S2 (≈ 79 s) | `recorrido_v1` | 58,74–137,9 s |
| S3 (≈ 60 s) | `tension_v2` | ≈ 72,7–133 s (pico en «Murió») |
| S4 (≈ 70 s) | `recorrido_v1` | 119,57–190 s |
| S5 (≈ 80 s) | `golpe_v1` | ≈ 38 s en adelante (pico 78–90 s en el derrumbe; sin stems, hueco de voz por EQ). Su segundo pico (108–118 s) cae bajo `s08·f2–f3`: bajarlo o elegir otra ventana [a oído] |
| S6 (≈ 103 s) | `ep2-recorrido_v1` (id [VERIFICAR]) o `respiro_v1` | [a oído] |
| S7 (≈ 82 s) | **`rebelion_v1`**, 0,4–74 s | cambia: «comienzo quieto, sube» sirve de «subiendo»; `tension_v2` ya no tiene sitio |
| S8 | `respiro_v1` | sin cambio |
| S9 | `rebelion_v1` | 33,6–135,7 s (solapa 40 s con S7, pero S8 los separa) |
| S10 | `aprender-a-medir` | desde 0,0 s |
| S11 | `cierre_v1` | sin cambio |

El motivo del cambio de S7 es ajeno: al acortarse S3 (TEXTO-5 y DIR-3), S3 es el que aprovecha mejor la segunda ventana de `tension_v2`.

**SONIDO-2 a -5:** sin cambio. **SONIDO-6** se afina: silencio completo en S1, S5, S7 y S9; suspensión en los otros siete. **SONIDO-7** (S10) queda condicionado a PLAT-7. **SONIDO-8** y **SONIDO-9:** sin cambio.

## 4. Veredicto final por short

| Short | Veredicto |
|---|---|
| S1 | APROBADO (con `f4`, sin `f5`, con `f12`) |
| S2 | APROBADO (con SONIDO-9) |
| S3 | APROBADO (suspensión en vez de silencio) |
| S4 | APROBADO (arranque 119,57 s) |
| S5 | CON CAMBIOS (ventana en `golpe_v1` por oír) |
| S6 | CON CAMBIOS (pista por decidir de oído) |
| S7 | APROBADO (pista `rebelion_v1`) |
| S8 | APROBADO |
| S9 | APROBADO |
| S10 | CON CAMBIOS (compás repetido [a oído]) |
| S11 | APROBADO |

Los dos «CON CAMBIOS» son de oído, no de papel.
