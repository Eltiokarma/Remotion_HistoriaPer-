/**
 * Dónde está la voz de cada escena. Sin dependencias de Remotion: lo usan el Studio y los
 * scripts (npm run validar).
 */

/** Segundos que la escena sigue después de la voz si el JSON no trae `cola_s`. */
export const COLA_S = 0.8;

export type RespiroVoz = { en: number; dura: number };
type ConRespiros = { voz_respiros?: RespiroVoz[] };

/** Segundos de respiro de montaje que se intercalan en la toma (`voz_respiros`). */
export const respirosTotal = (e: ConRespiros): number => (e.voz_respiros ?? []).reduce((a, r) => a + r.dura, 0);

/** Segundo de la escena (sin el retraso) que corresponde al segundo `t` del MP3 de la voz, con los respiros intercalados. */
export const vozAEscena = (e: ConRespiros, t: number): number => t + (e.voz_respiros ?? []).reduce((a, r) => a + (r.en <= t ? r.dura : 0), 0);

/**
 * Los tramos de la toma: cada uno con su inicio en el MP3 (`desde`, `hasta`) y el corrimiento que lleva en la escena (los respiros
 * de antes). Sin respiros, un solo tramo.
 */
export const tramosVoz = (e: ConRespiros, duracion: number): { desde: number; hasta: number; corre: number }[] => {
  const rs = [...(e.voz_respiros ?? [])].sort((a, b) => a.en - b.en);
  const out: { desde: number; hasta: number; corre: number }[] = [];
  let desde = 0, corre = 0;
  for (const r of rs) {
    out.push({ desde, hasta: Math.min(r.en, duracion), corre });
    desde = Math.min(r.en, duracion);
    corre += r.dura;
  }
  out.push({ desde, hasta: duracion, corre });
  return out.filter((x) => x.hasta > x.desde || x === out[out.length - 1]);
};

/** Frames de una escena sin voz: lo estimado para la narración más la cola. */
export const framesSinVoz = (e: { duracion_s: number; cola_s?: number; voz_retraso_s?: number } & ConRespiros, fps: number): number =>
  Math.round(((e.voz_retraso_s ?? 0) + e.duracion_s + respirosTotal(e) + (e.cola_s ?? COLA_S)) * fps);

/** Dónde se busca la voz de una escena (relativo a public/), en orden: la real (wav o mp3) y luego la provisional. */
export const candidatosVoz = (videoId: string, escenaId: string): [ruta: string, provisional: boolean][] => [
  [`videos/${videoId}/voz/${escenaId}.wav`, false],
  [`videos/${videoId}/voz/${escenaId}.mp3`, false],
  [`videos/${videoId}/voz-provisional/${escenaId}.mp3`, true],
];
