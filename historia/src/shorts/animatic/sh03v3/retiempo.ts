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
 * 5. Apertura V4c (2026-12-13): «El conde de Cañete, un comerciante» (V4 3,86–6,14 s) donde V3 decía «Un comerciante»: +2,100 s
 *    exactos desde 3,81 s; la imagen, con `APERTURA` (abajo).
 * 6. Cierre V4d (2026-12-13): «y el cargo que le dieron» donde V3 decía «y el título que le dieron»: la frase es una toma nueva
 *    (V4 171,42–174,68 s; las anclas emparejan «título» con «cargo»), y desde 174,82 s todo va −0,200 s exactos (6 cuadros).
 * 7. Virrey V4e (2026-12-13, decisión de Karma): fuera «Pero en el camino, alguien se quedaba con una parte.»; entra el párrafo del
 *    virrey («Así, la Corona ganaba dos veces… empezaba a prohibirlos.», V4 55,66–74,15 s), que NO tiene equivalente V3. +15,404694 s
 *    exactos desde 59,765 s del V4 anterior. La imagen, con `VIRREY` (abajo): el libro (Q12) corre a velocidad 1 hasta su último
 *    cuadro y se sostiene; desde «Así» se dibujan los planos nuevos (`planos/PlanosVirreyV4e.tsx`, en segundos V4); en «Y el cargo»
 *    corta a PlanosB5B6 como antes. Q13 y Q13b (V3 1691–1799) ya no se dibujan ni suenan.
 * (Los segundos V4 de esta lista son de antes de los silencios añadidos el 2026-12-12 y de la apertura V4c: el 2 va ahora +2,100 s,
 *  y el 3 y el 4, +3,833 y +4,133 s; con el virrey V4e, el 3, el 4 y el 6 van además +15,405 s.)
 */
import mapa from '../../../../videos/shorts/ep1/sh03/v4/voz/mapa_v3_a_v4.json';

export const FPS = 30;
/** duración de la voz V4 (ffprobe de `public/shorts/ep1/sh03/animatic_v4/sh03_v4_voz.mp3`: 195,866 s con el virrey V4e del
 *  2026-12-13, +15,405 s; antes 180,48 s = 5415 cuadros con el cierre V4d, «el cargo que le dieron», −0,200 s; antes 180,662857 s = 5420 cuadros con la apertura V4c, «El conde de Cañete, un
 *  comerciante», +2,100 s; antes 178,573061 s = 5358 cuadros; antes de los silencios añadidos por la auditoría de dirección del
 *  2026-12-12, 176,143673 s = 5285 cuadros) */
export const VOZ_V4_S = 195.866;
export const DURACION_V4 = Math.ceil(VOZ_V4_S * FPS); // 5876

/** el corte (cambio 2), en segundos V4 y en cuadros V3 */
export const CORTE = {
  /** fin de «España.» en V4 (21,01 antes de la apertura V4c; +2,100 s) */
  v4Desde: 23.11,
  /** «Debajo,» en V4 (22,142 antes de la apertura V4c) */
  v4Hasta: 24.242,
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

/**
 * Virrey V4e (Karma, 2026-12-13): el párrafo nuevo no tiene cuadros V3. Como el corte de P9 (`CORTE`), pero al revés: lo de V3 que
 * se pierde (Q13 y Q13b, V3 1691–1799) dura 3,6 s y lo de V4 que entra, 19,9 s. El libro (Q12) corre a velocidad 1 hasta su último
 * cuadro (V3 1690) y se SOSTIENE desde el corte de la onda (55,55 s) hasta «Y» (75,41 s); mientras tanto, desde «Así» (55,66 s),
 * `ArbolSh03` dibuja `PlanosVirreyV4e` en segundos V4 (`enVirrey`). En «Y» la imagen vuelve a V3 (1799,4 → PlanosB5B6 en 1800).
 */
export const VIRREY = {
  /** el corte de la onda (fin del aire tras «libro.») */
  v4Desde: 55.549569,
  /** «Así,» (Scribe sobre el MP3 final): corte duro al primer plano nuevo */
  asi: 55.66,
  /** «Y» de «Y el cargo de corregidor» */
  v4Hasta: 75.407,
  /** último cuadro de Q12 (V3): se sostiene */
  v3Sostiene: 1690,
  /** primer cuadro de PlanosB5B6 (V3, `FIN_B4`) */
  v3Sigue: 1800,
} as const;

/**
 * Apertura V4c (Karma, 2026-12-13): la voz dice «El conde de Cañete, un comerciante, paga…» donde V3 decía «Un comerciante paga…».
 * En el mapa, «Un» (V3) se corresponde con «un» (V4, 5,34 s), pero para la IMAGEN el comerciante tiene que entrar con su nombre:
 * su entrada (V3 «Un», 3,20 s) va a «El» (V4 3,86 s) y corre a velocidad 1 medio segundo, hasta que la figura entró y el medallón se
 * abrió (V3 3,70 s); de ahí la pose quieta se estira (8 cuadros V3 en 2,3 s) hasta «paga» (V4 6,64 s), mientras el rótulo «el conde
 * de Cañete / comerciante» se escribe con la voz (`PlanosB1B2` · P1, en segundos V4 con `v4sImagen`).
 */
export const APERTURA = { desdeV4: 3.22, hastaV4: 6.64, anclas: [{ v4: 3.86, v3: 3.2 }, { v4: 4.36, v3: 3.7 }] as Par[] };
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
  const todas0 = (mapa.anclas as { v3_s: number; v4_s: number }[]).map((a) => ({ v4: a.v4_s, v3: a.v3_s }));
  // la apertura V4c: fuera las anclas de palabra entre «1696.» y «paga»; entran las de la imagen
  const todas = [...todas0.filter((a) => a.v4 <= APERTURA.desdeV4 || a.v4 >= APERTURA.hastaV4), ...APERTURA.anclas].sort((a, b) => a.v4 - b.v4);
  // el corte: fuera las anclas de dentro; P8 sigue a velocidad 1 (desfase +0,61) hasta su último cuadro y se sostiene
  const antes = todas.filter((a) => a.v4 <= CORTE.v4Desde);
  const despues = todas.filter((a) => a.v4 >= CORTE.v4Hasta);
  const ultimo = antes[antes.length - 1];
  const sost = CORTE.v3Sostiene / FPS;
  const llegaSost = ultimo.v4 + (sost - ultimo.v3);
  const conCorte = [...antes, { v4: llegaSost, v3: sost }, { v4: CORTE.v4Hasta - 1e-6, v3: sost }, ...despues];
  // el virrey V4e: lo mismo, con el libro (Q12) sostenido mientras se dibujan los planos nuevos
  const antesV = conCorte.filter((a) => a.v4 <= VIRREY.v4Desde);
  const despuesV = conCorte.filter((a) => a.v4 >= VIRREY.v4Hasta);
  const ultV = antesV[antesV.length - 1];
  const sostV = VIRREY.v3Sostiene / FPS;
  return [...antesV, { v4: ultV.v4 + (sostV - ultV.v3), v3: sostV }, { v4: VIRREY.v4Hasta - 1e-6, v3: sostV }, ...despuesV];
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

/** La inversa de la imagen (segundos V3 dibujados → segundos V4 de la composición), sin los tramos sostenidos. Sirve para animar en
 *  segundos de la voz V4 dentro de un tramo estirado (la apertura V4c). */
const INV_IMG = ANCLAS.filter((a, i) => i === 0 || a.v3 > ANCLAS[i - 1].v3);
const Y3I = INV_IMG.map((a) => a.v3);
const X4I = INV_IMG.map((a) => a.v4);
export const v4sImagen = (s3: number): number => interp(s3, Y3I, X4I);

/**
 * Cuadro de la composición (V4) → cuadro V3 que se dibuja (fraccionario). En la pausa del corte devuelve el cuadro sostenido; a
 * partir de «Debajo» nunca cae dentro de P9/P9b (si el redondeo lo dejara antes de P10, se sostiene un cuadro más).
 */
export const v3DeV4 = (f4: number): number => {
  const f3 = v3sDeV4s(f4 / FPS) * FPS;
  if (f3 > CORTE.v3Sostiene && f3 < CORTE.v3Sigue) return CORTE.v3Sostiene;
  if (f3 > VIRREY.v3Sostiene && f3 < VIRREY.v3Sigue) return VIRREY.v3Sostiene;
  return f3;
};

/** Virrey V4e: ¿este cuadro de la composición dibuja los planos nuevos? (de «Así» a «Y», mientras Q12 está sostenido) */
export const enVirrey = (f4: number): boolean => f4 / FPS >= VIRREY.asi - 0.5 / FPS && f4 / FPS < VIRREY.v4Hasta + 1 && v3DeV4(f4) === VIRREY.v3Sostiene;

/** Lo que en V3 pasaba dentro de lo cortado (P9/P9b; Q13 y Q13b desde el virrey V4e) ya no existe: sus sonidos no suenan. */
export const cortadoV3 = (s3: number): boolean =>
  (s3 > CORTE.v3Sostiene / FPS + 1 / FPS && s3 < CORTE.v3Sigue / FPS - 0.5 / FPS)
  || (s3 > VIRREY.v3Sostiene / FPS + 1 / FPS && s3 < VIRREY.v3Sigue / FPS - 0.5 / FPS);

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
