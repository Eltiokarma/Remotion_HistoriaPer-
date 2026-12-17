/**
 * sh08 · el MAPA DE TIEMPOS (lección 10 de LECCIONES_SHORTS: desde el primer animatic). Todo plano se ancla a una PALABRA de una
 * frase, nunca a un segundo escrito a mano: `en('F08', 'provincia')`. Hoy `tiempos.json` es la estimación sin voz (5,8 síl/s,
 * `videos/shorts/ep1/sh08/estimar.mjs`); cuando exista la voz, se escribe el mismo archivo desde whisper (cada frase con sus
 * palabras y su segundo) y el animatic se corre solo, sin tocar los planos.
 */
import datos from './tiempos.json';

export const FPS = 30;
type Palabra = { p: string; t: number };
type Frase = { id: string; entra: number; sale: number; palabras: Palabra[] };
const FRASES = (datos as { frases: Frase[] }).frases;
/** la voz termina en `total_s` (con la cola de 2,5 s escrita en el guion); el sello y el epílogo van después (regla 28) */
export const VOZ_FIN = (datos as { total_s: number }).total_s;
export const EPILOGO_S = 4.5;
export const DURACION_S = VOZ_FIN + EPILOGO_S;
export const DURACION = Math.ceil(DURACION_S * FPS);

const norm = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
export const frase = (id: string): Frase => {
  const f = FRASES.find((x) => x.id === id);
  if (!f) throw new Error(`sh08: no hay frase ${id}`);
  return f;
};
/** segundo en que la voz empieza la palabra (la n-ésima, si se repite en la frase). Si no está, falla: así se nota al cambiar el texto. */
export const en = (id: string, palabra: string, n = 1): number => {
  const ps = frase(id).palabras;
  let k = 0;
  for (const w of ps) if (norm(w.p) === norm(palabra) && ++k === n) return w.t;
  throw new Error(`sh08: «${palabra}» no está en ${id}`);
};
/** fin de la frase (la última palabra dicha) */
export const fin = (id: string) => frase(id).sale;
export const ini = (id: string) => frase(id).entra;
