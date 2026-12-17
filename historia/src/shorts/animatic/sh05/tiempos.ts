/**
 * sh05 · el MAPA DE TIEMPOS del animatic (lección de sh03: «montar la voz con un mapa de tiempos desde el primer día»).
 *
 * Hoy no hay voz (restricción de Karma, 2026-12-17): los tiempos salen de `videos/shorts/ep1/sh05/tiempos_estimados.json`, que
 * escribe `medir_guion.py` a 5,8 sílabas/s. Todos los planos se anclan a una FRASE (`e('F20')`) o a una PALABRA de la frase
 * (`p('F20', 'piña')`), nunca a un segundo escrito a mano. Cuando exista la voz real:
 *   1. se pasa whisper y se escribe un JSON con la misma forma (`frases[].id`, `entra_s`, `sale_s`) y, en cada frase, `palabras`:
 *      `[{ "w": "piña", "s": 92.41 }]`;
 *   2. se cambia el `import` de abajo por ese archivo.
 * Nada más: cada corte y cada beat cae solo sobre la palabra medida. Sin `palabras`, la palabra se estima por su posición en
 * sílabas dentro de la frase (el mismo conteo de `medir_guion.py`).
 */
import datos from '../../../../videos/shorts/ep1/sh05/tiempos_estimados.json';

export const FPS = 30;

type Palabra = { w: string; s: number };
type Frase = { id: string; texto: string; entra_s: number; sale_s: number; pausa_despues_s: number; palabras?: Palabra[] };
const FRASES = (datos as unknown as { frases: Frase[] }).frases;

/** segundos de voz, de cola (sello y último golpe de música) y del epílogo en pantalla (regla 28) */
export const VOZ_S = (datos as { voz_s: number }).voz_s;
export const COLA_S = 2.5;
export const EPILOGO_S = 3.5;
export const TOTAL_S = VOZ_S + COLA_S + EPILOGO_S;
export const DURACION = Math.ceil(TOTAL_S * FPS);

const porId = new Map(FRASES.map((f) => [f.id, f]));
const frase = (id: string): Frase => {
  const f = porId.get(id);
  if (!f) throw new Error(`sh05: no existe la frase ${id}`);
  return f;
};

/** inicio de la frase (el corte duro de un plano cae aquí) */
export const e = (id: string) => frase(id).entra_s;
/** fin de la voz de la frase */
export const s = (id: string) => frase(id).sale_s;

const VOCALES = 'aeiouáéíóúü';
const FUERTES = 'aeoáéóíú';
/** sílabas de una palabra: la misma regla que `medir_guion.py` */
const silabas = (w: string) => {
  const p = w.toLowerCase().replace(/qu/g, 'q').replace(/gue/g, 'ge').replace(/gui/g, 'gi');
  let n = 0;
  let prev: string | null = null;
  for (const ch of p) {
    if (VOCALES.includes(ch)) {
      if (prev === null || (FUERTES.includes(prev) && FUERTES.includes(ch))) n++;
      prev = ch;
    } else prev = null;
  }
  return Math.max(n, 1);
};
const norm = (w: string) => w.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

/**
 * Inicio de una palabra de la frase (`n` = cuál, si se repite). Con la voz real, el tiempo de whisper; sin ella, la posición en
 * sílabas. Una palabra que no está en la frase es un error: así un cambio de guion no deja beats sueltos.
 */
export const p = (id: string, palabra: string, n = 1): number => {
  const f = frase(id);
  const buscada = norm(palabra);
  if (f.palabras) {
    const hits = f.palabras.filter((x) => norm(x.w).replace(/[^a-zñ]/g, '') === buscada);
    if (hits[n - 1]) return hits[n - 1].s;
  }
  const ws = f.texto.match(/[A-Za-zÁÉÍÓÚáéíóúÑñü]+/g) ?? [];
  const total = ws.reduce((a, w) => a + silabas(w), 0);
  let antes = 0;
  let vistos = 0;
  for (const w of ws) {
    if (norm(w) === buscada && ++vistos === n) return f.entra_s + ((f.sale_s - f.entra_s) * antes) / total;
    antes += silabas(w);
  }
  throw new Error(`sh05: «${palabra}» no está en ${id}`);
};

/** segundos → cuadro */
export const c = (seg: number) => Math.round(seg * FPS);
