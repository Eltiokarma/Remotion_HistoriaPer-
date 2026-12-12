/**
 * sh03 · paso de la animación V3 a la voz V4 (`videos/shorts/ep1/sh03/v4/voz/`, cambios de guion de Karma del 2026-12-12).
 *
 * La animación sigue escrita en cuadros de la voz V3 (179,30 s). Este archivo es el ÚNICO mapa de tiempo: lleva cada cuadro de la
 * composición (voz V4, 178,573 s con los silencios de la auditoría del 2026-12-12; antes 176,144 s) al cuadro V3 que se dibuja (`v3DeV4`), y cada sonido programado en tiempo V3 a su tiempo V4
 * (`v4DeV3s`). Se interpola entre las 868 anclas de `mapa_v3_a_v4.json` (inicio y fin de cada palabra común): en los tramos
 * intactos las anclas siguen el desfase exacto (+0,610 s, −3,278 s, −3,180 s, antes de los silencios del 12-12, que lo parten en más tramos), así que el mapa es un desfase constante y la
 * animación corre a velocidad 1; en las tomas nuevas (T1 y T7a) se estira o encoge un poco entre palabra y palabra.
 *
 * Los cuatro cambios:
 * 1. «Virreinato del» (V4 0–0,88 s ↔ V3 0–0,10 s): las anclas estiran los primeros 3 cuadros de V3, que son quietos (el mapa con
 *    su cartela entera): la cartela gana 0,88 s de lectura sin tocar `MapaVirreinato`.
 * 2. El corte de «Era un cargo que se podía conseguir de más de una forma.» (V3 20,40–25,42 s → V4 21,01–22,14 s): las fichas de
 *    P9/P9b (V3 628–762) desaparecen. P8 (el virrey con la corona ya asentada sobre el sitial) sigue a velocidad 1 hasta su último
 *    cuadro (V3 627) y se SOSTIENE quieto en la pausa de 1,0 s; en «Debajo» (V4 22,14 s) corta limpio a P10, como en V3.
 * 3. «¿Y qué pasó con él?» (V4 134,96–136,38 s ↔ V3 137,98–140,34 s): las anclas comprimen T7; sus disparos se reubican sobre
 *    las palabras nuevas en `PlanosB9B10` con `v3DeV4s`.
 * 4. «virrey del Perú» (V4 150,28–151,26 s ↔ V3 154,08–154,52 s): las anclas estiran el final de R2 sobre «del Perú».
 * (Los segundos V4 de esta lista son de antes de los silencios añadidos el 2026-12-12: los de 3 y 4 van ahora +1,733 y +2,033 s.)
 */
import mapa from '../../../../videos/shorts/ep1/sh03/v4/voz/mapa_v3_a_v4.json';

export const FPS = 30;
/** duración de la voz V4 (ffprobe de `public/shorts/ep1/sh03/animatic_v4/sh03_v4_voz.mp3`: 178,573061 s; antes de los silencios
 *  añadidos por la auditoría de dirección del 2026-12-12, 176,143673 s = 5285 cuadros) */
export const VOZ_V4_S = 178.573061;
export const DURACION_V4 = Math.ceil(VOZ_V4_S * FPS); // 5358

/** el corte (cambio 2), en segundos V4 y en cuadros V3 */
export const CORTE = {
  /** fin de «España.» en V4 */
  v4Desde: 21.01,
  /** «Debajo,» en V4 */
  v4Hasta: 22.142,
  /** último cuadro de P8 (V3): se sostiene en la pausa */
  v3Sostiene: 627,
  /** primer cuadro de P10 (V3, «Debajo» = BE.debajo) */
  v3Sigue: 763,
} as const;

/**
 * Auditoría de dirección (2026-12-12): cinco silencios añadidos en la onda (`mapa_v3_a_v4.json` · `silencios_añadidos`; las anclas
 * del mapa ya vienen desplazadas). Sin nada más, la interpolación estiraría la pausa (la imagen iría a cámara lenta). En su lugar,
 * la imagen corre a velocidad 1 por la pausa original y se SOSTIENE quieta lo que dura el silencio añadido, 2 cuadros antes de la
 * palabra siguiente (el corte de plano cae en esa palabra): el plano terminado respira, como pide CLAUDE.md §8.
 */
const SOSTEN_ANTES_S = 2 / FPS;
/** Excepción: en R5 (Acapulco) el barco navega hasta el corte; congelarlo lo pararía en seco. Ahí la pausa se ESTIRA (el barco
 *  va a 0,69 de su velocidad durante 1,3 s) en lugar de sostenerse. */
const ESTIRA_DESPUES_DE = new Set(['Perú.']);
const SOSTENES = (mapa as unknown as { silencios_añadidos: { puntos: { v4_s: number; s: number; despues_de: string }[] } })
  .silencios_añadidos.puntos.filter((p) => !ESTIRA_DESPUES_DE.has(p.despues_de));

type Par = { v4: number; v3: number }; // segundos
const conSostenes = (anclas: Par[]): Par[] => {
  const out = [...anclas];
  for (const p of SOSTENES) {
    // la primera ancla después del punto es el inicio de la palabra que sigue a la pausa
    const sig = anclas.find((a) => a.v4 > p.v4_s);
    if (!sig) continue;
    const v3 = sig.v3 - SOSTEN_ANTES_S;
    out.push({ v4: sig.v4 - SOSTEN_ANTES_S - p.s, v3 }, { v4: sig.v4 - SOSTEN_ANTES_S - 1e-6, v3 });
  }
  return out.sort((a, b) => a.v4 - b.v4);
};
const ANCLAS: Par[] = conSostenes((() => {
  const todas = (mapa.anclas as { v3_s: number; v4_s: number }[]).map((a) => ({ v4: a.v4_s, v3: a.v3_s }));
  // el corte: fuera las anclas de dentro; P8 sigue a velocidad 1 (desfase +0,61) hasta su último cuadro y se sostiene
  const antes = todas.filter((a) => a.v4 <= CORTE.v4Desde);
  const despues = todas.filter((a) => a.v4 >= CORTE.v4Hasta);
  const ultimo = antes[antes.length - 1];
  const sost = CORTE.v3Sostiene / FPS;
  const llegaSost = ultimo.v4 + (sost - ultimo.v3);
  return [...antes, { v4: llegaSost, v3: sost }, { v4: CORTE.v4Hasta - 1e-6, v3: sost }, ...despues];
})());

const interp = (x: number, xs: number[], ys: number[]): number => {
  if (x <= xs[0]) return ys[0] + (x - xs[0]);
  const n = xs.length;
  if (x >= xs[n - 1]) return ys[n - 1] + (x - xs[n - 1]);
  let lo = 0, hi = n - 1;
  while (hi - lo > 1) {
    const m = (lo + hi) >> 1;
    if (xs[m] <= x) lo = m; else hi = m;
  }
  const k = (x - xs[lo]) / (xs[hi] - xs[lo] || 1);
  return ys[lo] + k * (ys[hi] - ys[lo]);
};
const X4 = ANCLAS.map((a) => a.v4);
const Y3 = ANCLAS.map((a) => a.v3);

/** segundos V4 → segundos V3 */
export const v3sDeV4s = (s4: number): number => interp(s4, X4, Y3);

/**
 * Cuadro de la composición (V4) → cuadro V3 que se dibuja (fraccionario). En la pausa del corte devuelve el cuadro sostenido; a
 * partir de «Debajo» nunca cae dentro de P9/P9b (si el redondeo lo dejara antes de P10, se sostiene un cuadro más).
 */
export const v3DeV4 = (f4: number): number => {
  const f3 = v3sDeV4s(f4 / FPS) * FPS;
  if (f3 > CORTE.v3Sostiene && f3 < CORTE.v3Sigue) return CORTE.v3Sostiene;
  return f3;
};

/** Lo que en V3 pasaba dentro de lo cortado (P9/P9b) ya no existe: sus sonidos no suenan. */
export const cortadoV3 = (s3: number): boolean => s3 > CORTE.v3Sostiene / FPS + 1 / FPS && s3 < CORTE.v3Sigue / FPS - 0.5 / FPS;

/** las anclas originales, para la inversa (V3 → V4) */
const INV = (mapa.anclas as { v3_s: number; v4_s: number }[]);
const Y3INV = INV.map((a) => a.v3_s);
const X4INV = INV.map((a) => a.v4_s);

/** segundos V3 → segundos V4 (para los sonidos). Dentro de lo cortado devuelve NaN (no suena). */
export const v4DeV3s = (s3: number): number => {
  if (cortadoV3(s3)) return Number.NaN;
  // inversa sobre las anclas originales (monótonas en las dos voces)
  return interp(s3, Y3INV, X4INV);
};
/** cuadro V3 → cuadro V4 (redondeado): para `Sequence from` y curvas de volumen */
export const v4DeV3 = (f3: number): number => Math.round(v4DeV3s(f3 / FPS) * FPS);

/** segundos de una palabra de V4 → cuadro V3 donde se dibuja (para reubicar disparos sobre palabras nuevas) */
export const v3DeV4s = (s4: number): number => v3sDeV4s(s4) * FPS;
