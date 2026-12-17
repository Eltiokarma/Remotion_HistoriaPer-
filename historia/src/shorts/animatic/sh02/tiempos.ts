/**
 * sh02 · El informe secreto · el ÚNICO mapa de tiempos del animatic.
 *
 * Hoy lee los tiempos ESTIMADOS de `videos/shorts/ep1/sh02/v1b/mapa_tiempos.json` (5,8 síl/s, sin voz: Karma, 17-dic). Cuando
 * exista la voz real, ese JSON se reemplaza por uno con el mismo formato ({id, entra, sale, pausa} por frase, sacado de whisper) y
 * todos los planos se mueven solos, porque cada plano y cada cambio se anclan a una frase y a una fracción de ella (`T('f05', 0.6)`),
 * nunca a un segundo (lección 10 de la lista corta de `LECCIONES_SHORTS.md`).
 */
import mapa from '../../../../videos/shorts/ep1/sh02/v1b/mapa_tiempos.json';

export const FPS = 30;
type Frase = { id: string; bloque: string; entra: number; sale: number; pausa: number };
const FRASES = Object.fromEntries((mapa.frases as Frase[]).map((f) => [f.id, f])) as Record<string, Frase>;

/** Segundo de la composición en que va la fracción `k` (0–1) de la frase `id`. `k` > 1 cae en la pausa que la sigue. */
export const T = (id: string, k = 0): number => {
  const f = FRASES[id];
  if (!f) throw new Error(`sh02: no hay frase ${id} en mapa_tiempos.json`);
  return f.entra + (f.sale - f.entra) * k;
};
export const fin = (id: string): number => FRASES[id].sale;
export const ESTIMADO = mapa.estimado;
/** fin de la voz con el silencio final, más 0,2 s de cola para el sello */
export const DURACION_S = mapa.fin_voz + 0.2;
export const DURACION = Math.ceil(DURACION_S * FPS);
