# sh03 V4e · los corregimientos de todo el virreinato

2026-12-13 · composición `animatic-sh03-v3` (540 × 960, 30 fps, Remotion 4.0.539) · hoja antes/después: `corregimientos_v4e.jpg`.
Etiquetas: **medido** (instrumento), **observado** (lo vio el agente), **inferido**, **desconocido**.

## El pedido (Karma, textual)

«Debes de poner el mapa del virreinato del Perú y poner los corregimientos, no solo los de Puno.»

## Qué cambió

| Plano (cuadros V3 → V4) | Antes (V4c/V4d) | Después (V4e) |
|---|---|---|
| P10 «Debajo, en cada provincia» (763–845 → 727–809) | mapa del sur andino (Cuzco–Sicasica) con 13 corregimientos, trece rayos desde Lima fuera de cuadro, toponimia en cursiva y «corregimientos» que se salía por la derecha | el **mapa del virreinato de la apertura** (el mismo encuadre: Sudamérica entera, el ocre de 1696, Lima con su punto y su anillo en el mismo lugar de pantalla) con **85 corregimientos** de las audiencias de Lima (48), Charcas (28) y Quito (9) |

Línea de tiempo (V4; d = «Debajo» = 727):

| Pieza | Papel | Cuadros V4 | Movimiento y peso | Relación |
|---|---|---|---|---|
| pulso de Lima | protagonista: el mando sale de Lima | 729–755 | anillo que se abre desde Lima, `natural`, se apaga al abrirse | — |
| 85 puntos | protagonista: «en CADA provincia» | al pasar el pulso | se asientan (se pasan ×1,4 y vuelven) | enganchados al pulso: cada uno cae cuando el anillo llega a su distancia de Lima, ± 7 px de azar con semilla (`azar(1696)`), así los equidistantes no caen juntos |
| cámara | apoyo: recorrer hacia el sur andino | 753–781 | ×1 → ×2,6 alrededor de Lima, `pesado` (el mismo ×2,6 de P7 «Arriba, en Lima») | en serie con el pulso |
| «corregimientos» | rótulo 1: el nombre de la provincia en 1696 | desde 769 («provincia» + 2) | se escribe, `ligero` | sin hilo: nombra a todos |
| hilo Lima → Paucarcolla | apoyo: el mando llega al corregidor del plano siguiente | 777–787 | arco, `ligero` | cuando la cámara ya frenó |
| anillo y «Paucarcolla» | rótulo 2: el ojo termina ahí | 784–809 | anillo y rótulo con hilo, `ligero` | al llegar el hilo |

Sin movimiento, a propósito: los puntos no laten después de asentarse; no hay rayos a los 85 (telaraña); no se rotulan los demás
nombres (en 2,7 s no se leen: se lee que son muchos y por todo el virreinato); «Lima» no se reescribe (lo hizo P7 en el mismo
punto de pantalla).

Código: `src/shorts/animatic/sh03v3/MapaCorregimientos.tsx` (la lista de 85 con su fuente por grupo; el nuevo `MapaCorregimientos`;
`MedallonProvincia` sin cambios) y un comentario en `planos/PlanosB1B2.tsx`. **No se tocó** `PlanosB3B4.tsx`: el medallón de Q1/Q3
sigue con Paucarcolla al centro y su anillo (observado en V4 905 y 1000; de los nuevos puntos solo Chucuito cae dentro, como antes).
Tampoco la voz, `MapaVirreinato.tsx`, `videos/00x-*`, `recursos/manifiesto.json` ni el roadmap.

## Fuentes (detalle en `../biblia.md`, Registro 2026-12-13 · V4e)

- **Ninguna fuente externa se pudo abrir** (la red de la sesión no resuelve es.wikipedia.org ni es-academic.com): todo se leyó en
  el resumen del buscador y va **[EXT]**.
- **Lima, 48:** Wikipedia en español, «Real Audiencia de Lima» (las cinco tenencias de gobierno hacia 1776; el total, 48, lo da la
  entrada). Apoyo local: Seminario 2016, pp. 1241–1242.
- **Charcas, 28:** Wikipedia en español, «Provincia de Charcas» (27 en el s. XVIII) y «Real Audiencia de Charcas» (espejo kiwix,
  por diócesis); Chichas, de «Corregimiento of Potosí» (en inglés, hacia 1629); La Paz y los del Collao, de la V4c (Cole 1985; Gil
  Montero 2016/2017).
- **Quito, 9:** EcuRed, «Real Audiencia de Quito» (sin fecha).
- **Sin puntos:** Chile, Tucumán, Paraguay, Buenos Aires, Panamá y Santa Fe (no hay lista citable para 1696 en la sesión).

## [VERIFICAR]

1. **La fecha de las listas:** Lima y Charcas son del s. XVIII; Quito no está fechada. Que los 85 existieran en 1696 es
   **inferido**. Por eso no se escribe un número en pantalla.
2. **Cabeceras** de los marcados `verificar` en el código (el pueblo homónimo o la capital actual de la provincia; ver biblia).
3. **Coordenadas** de los 85 pueblos (de memoria del agente, 0,01°; 0,1° son 2–5 px en el mapa).
4. Apolobamba y Pomabamba: están en la lista por diócesis de la fuente, pero sus cabeceras (Apolo, Azurduy) son las más dudosas.
5. Lo que ya venía de la V4c: Laicacota dentro de Paucarcolla; Paucarcolla con cabecera en Puno desde 1668.

## Composición y reglas

- **Rótulos (observado):** 2 nuevos («corregimientos», 14 c → 0,82 s de lectura a 17 c/s, encendido 1,3 s; «Paucarcolla», 11 c →
  0,65 s, encendido 0,8 s), separados por 16 cuadros. Los dos dentro del cuadro: «corregimientos» en x 96–573, y 140–211;
  «Paucarcolla» en x 640–1023, y 800–871 (lienzo de 1080). Sus posiciones se eligieron con la proyección para que ninguna caja ni
  el hilo tape un punto con zoom ≤ 2,6 (comprobado por cálculo; la excepción es Chucuito, a 18 km de Puno, que queda dentro del
  anillo de Paucarcolla).
- Cámara con motivo (recorrer del virreinato al sur andino, donde está el corregidor del plano siguiente); mientras la cámara se
  mueve, el pulso ya terminó y el hilo aún no salió.
- Esquema C (asimetría): Lima en el tercio izquierdo, la nube de puntos y Paucarcolla hacia el centro-derecha.
- Azar con semilla (`azar(1696)`); todo SVG por código; `tramo()` con pesos `natural`, `pesado`, `ligero`.
- `npx tsc --noEmit` sin errores y `npm run reglas`: «248 archivos sin violaciones» (medido).
- No se corrió `scripts/rejilla_cuadros.py` ni `composicion_comprueba.py` (pendiente).

## Medidas

- Render de comprobación de V4 715–830 (116 cuadros): 20,6 s de reloj con el bundle ya en caché (medido, contenedor de la sesión);
  el primero (el «antes», con bundle) 97 s.
- Tiempo del agente y del humano: desconocido (no se midió).

## Pendiente

1. Abrir las fuentes (Wikipedia «Real Audiencia de Lima» y «Provincia de Charcas», EcuRed; mejor: Lohmann Villena, *El corregidor
   de indios en el Perú bajo los Austrias*, 1957, que trae los corregimientos del s. XVII) y fijar la lista de 1696 y sus cabeceras.
2. Si se consigue, los corregimientos de Chile y las gobernaciones del Tucumán, Paraguay y Buenos Aires.
3. Sonido: P10 sigue sin efecto propio; un tic suave cuando el hilo llega a Paucarcolla (V4 ≈ 787) sería la acción secundaria.
4. Rutina de composición sobre P10.
5. Aprobación de Karma (render técnico correcto y revisión visual del agente, no aprobado).
