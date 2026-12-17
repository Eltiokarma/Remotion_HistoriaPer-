/**
 * sh10 · el MAPA DE TIEMPOS del animatic. Todo plano y todo rótulo se ancla a una PALABRA de la voz (frase F01–F41 + palabra), nunca a
 * un segundo escrito a mano. Hoy los tiempos son ESTIMADOS (`tiempos10.json`, de `videos/shorts/ep1/sh10/v3/estimar_tiempos.py`:
 * 5,8 sílabas/s). Cuando llegue la voz real, se escribe el mismo JSON con los tiempos de whisper y el animatic se acomoda solo
 * (la lección 10 de LECCIONES_SHORTS: el mapa de tiempos desde el primer día).
 */
import T from './tiempos10.json';

export const FPS = 30;
export type Palabra = { p: string; ini: number; fin: number };
export type Frase = { id: string; texto: string; ini: number; fin: number; pausa: number; palabras: Palabra[] };
export const TIEMPOS = T as { origen: string; duracion_s: number; frases: Frase[] };
export const DURACION_S = TIEMPOS.duracion_s;
export const DURACION_CUADROS = Math.ceil(DURACION_S * FPS);

const norma = (s: string) => s.toLowerCase().replace(/[^a-záéíóúüñ]/g, '');
const POR_ID = new Map(TIEMPOS.frases.map((f) => [f.id, f]));

export const frase = (id: string): Frase => {
  const f = POR_ID.get(id);
  if (!f) throw new Error(`sh10: no existe la frase ${id}`);
  return f;
};
/** segundo en que empieza la frase */
export const F = (id: string) => frase(id).ini;
/** segundo en que termina la voz de la frase (sin su pausa) */
export const Ffin = (id: string) => frase(id).fin;
/**
 * Segundo en que EMPIEZA la palabra `pal` (sin tildes de puntuación; comparación exacta) dentro de la frase `id`. `n` = cuál de las
 * apariciones (1 = la primera). `cual: 'fin'` da el final de la palabra. Si no existe, el render falla: un rótulo nunca queda suelto.
 */
export const W = (id: string, pal: string, n = 1, cual: 'ini' | 'fin' = 'ini'): number => {
  const buscada = norma(pal);
  const hallados = frase(id).palabras.filter((w) => norma(w.p) === buscada);
  const w = hallados[n - 1];
  if (!w) throw new Error(`sh10: «${pal}» (${n}) no está en ${id}: ${frase(id).texto}`);
  return w[cual];
};
/** la frase que suena (o cuya pausa corre) en el segundo `t` */
export const fraseEn = (t: number): Frase | null => {
  for (const f of TIEMPOS.frases) if (t >= f.ini - 0.05 && t < f.fin + f.pausa) return f;
  return null;
};
