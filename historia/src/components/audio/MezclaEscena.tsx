import { useAudioData } from '@remotion/media-utils';
import { useMemo } from 'react';
import { Audio, Sequence, staticFile } from 'remotion';
import { musicasDe, type AudioEscena, type EscenaResuelta, type MusicaEscena } from '../../esquema';
import { ambiente, delVideo } from '../../estilo/recursos';
import { tramosVoz } from '../../direction/voz';

type Ventana = { nivel: number; desde_beat?: string; hasta_beat?: string; rampa_s?: number };

type Props = {
  escena: EscenaResuelta;
  videoId: string;
  fps: number;
  /** Frames que el audio de esta escena empieza antes que su imagen (corte J). */
  j: number;
  /** Frames que el audio sigue sonando bajo la escena siguiente (corte L). */
  l: number;
};

const FADE_MIN = 6; // ningún sonido entra ni sale en seco
const RAMPA_S = 0.5;
/** Cuánto se sostiene el ducking después de una palabra: las pausas cortas entre frases no lo sueltan. */
const SOSTEN_S = 0.9;
/** Y después, cuánto tarda en volver (constante de tiempo): 1,5 s (Mu2, Gerson, 3-dic). */
const SUELTA_S = 1.5;
/** En las pausas de la voz la música sube como máximo esto sobre su nivel bajo la voz, salvo en los respiros libres (Mu2). */
const TOPE_PAUSA_DB = 5;
/** Los ambientes también bajan cuando habla la voz (menos que la música). */
const DUCK_AMBIENTE_DB = -8;
/** Cuadros en que el ambiente baja antes de que vuelva la voz al terminar un respiro de montaje (sin escalón). */
const ANTICIPA_AMBIENTE = 6;

/** 0→1 al pasar por `desde`, 1→0 al pasar por `hasta` (con rampas, nunca en seco). */
const ventana = (t: number, desde: number | undefined, hasta: number | undefined, rampa = RAMPA_S) => {
  let v = 1;
  if (desde !== undefined) v = Math.min(v, Math.max(0, Math.min(1, (t - desde) / rampa)));
  if (hasta !== undefined) v = Math.min(v, Math.max(0, Math.min(1, (hasta - t) / rampa)));
  return v;
};

/**
 * Cuánto habla la voz en cada frame (0–1), suavizado: baja rápido antes de la palabra, se
 * sostiene entre frase y frase y vuelve despacio solo en las pausas largas, como lo haría una
 * persona en la consola de mezcla (si no, la música "respira" en cada pausa y distrae).
 */
const useActividadVoz = (src: string, fps: number, frames: number): number[] => {
  const datos = useAudioData(staticFile(src), { sampleRate: 8000 });
  return useMemo(() => {
    if (!datos) return [];
    const ch = datos.channelWaveforms[0];
    const sr = datos.sampleRate;
    const rms: number[] = [];
    for (let i = 0; i < frames; i++) {
      const a = Math.max(0, Math.floor(((i - 0.5) / fps) * sr));
      const b = Math.min(ch.length, Math.floor(((i + 1.5) / fps) * sr));
      let s = 0;
      for (let k = a; k < b; k++) s += ch[k] * ch[k];
      rms.push(b > a ? Math.sqrt(s / (b - a)) : 0);
    }
    const max = Math.max(1e-6, ...rms);
    const crudo = rms.map((r) => Math.max(0, Math.min(1, (r / max - 0.06) / 0.14)));
    const sosten = Math.round(SOSTEN_S * fps);
    const sostenido = crudo.map((_, i) => Math.max(...crudo.slice(Math.max(0, i - sosten), i + 1)));
    const soltar = Math.exp(-1 / (SUELTA_S * fps));
    const suave: number[] = [];
    let y = 0;
    for (const v of sostenido) { y = Math.max(v, y * soltar); suave.push(y); }
    // mirar 3 frames adelante: la música baja justo antes de que empiece la palabra
    return suave.map((_, i) => Math.max(...suave.slice(i, i + 4)));
  }, [datos, fps, frames]);
};

const Mezcla: React.FC<Props & { actividad: number[] | null }> = ({ escena, videoId, fps, j, l, actividad }) => {
  const cfg: AudioEscena = escena.audio ?? {};
  const b = escena.beats;
  const total = escena.frames + j + l;
  const duck = Math.pow(10, (cfg.duck_db ?? -14) / 20);
  const tope = Math.min(1, duck * Math.pow(10, TOPE_PAUSA_DB / 20));
  const duckAmbiente = Math.pow(10, (cfg.duck_ambiente_db ?? DUCK_AMBIENTE_DB) / 20);
  const sil = cfg.silencio;
  const retraso = Math.round((escena.voz_retraso_s ?? 0) * fps);
  // respiros de montaje (voz_respiros): la toma se parte en tramos, cada uno corrido por los respiros de antes
  const tramos = tramosVoz(escena, escena.vozDuracion ?? escena.frames / fps).map((tr) => ({
    desde: Math.round(tr.desde * fps), hasta: Math.round(tr.hasta * fps), corre: Math.round(tr.corre * fps),
  }));
  /** Frame de la escena (desde el comienzo de la voz) → frame del MP3, o −1 dentro de un respiro. */
  const aVoz = (g: number): number => {
    for (const tr of tramos) {
      const v = g - tr.corre;
      if (v >= tr.desde && v < tr.hasta) return v;
    }
    const ult = tramos[tramos.length - 1];
    return g - ult.corre >= ult.hasta ? g - ult.corre : -1;
  };

  const volumen = (p: Ventana, conDuck: boolean, cuanto = duck) => (f: number): number => {
    const t = (f - j) / fps; // tiempo de la escena
    const bordes = Math.min(1, f / Math.max(FADE_MIN, j), (total - f) / Math.max(FADE_MIN, l));
    const tramo = ventana(t, p.desde_beat ? b[p.desde_beat] : undefined, p.hasta_beat ? b[p.hasta_beat] : undefined);
    const silencio = sil ? 1 - ventana(t, b[sil.desde_beat], b[sil.hasta_beat], 0.35) : 1;
    const fv = aVoz(f - j - retraso); // frame de la voz (empieza después del retraso; en un respiro de montaje, no habla)
    const habla = conDuck && actividad && fv >= 0 ? actividad[Math.min(actividad.length - 1, fv)] ?? 0 : 0;
    let ganancia = 1 - (1 - cuanto) * habla;
    // tope de la pausa (Mu2): con voz en la escena, la música no vuelve a su nivel entero fuera de un respiro libre; de un
    // estado al otro pasa con una rampa de 1 s para que el límite no se oiga como escalón
    if (conDuck && actividad && cuanto === duck) {
      const r = (cfg.respiros_libres ?? []).reduce((m, x) => Math.max(m, ventana(t, x.desde_s, x.hasta_s, 1)), 0);
      ganancia = Math.min(ganancia, tope + (1 - tope) * r);
    }
    return Math.max(0, p.nivel * bordes * tramo * silencio * ganancia);
  };

  /**
   * Ducking de los ambientes, cuadro a cuadro del audio de la escena: el mismo de la voz, pero sin el escalón de los respiros de
   * montaje (dentro de un respiro la voz «no habla»: ahí el ambiente sube despacio, con SUELTA_S, y vuelve a bajar en
   * ANTICIPA_AMBIENTE cuadros antes de la frase siguiente). Ep. 1, sonido v2 (3 de diciembre de 2026).
   */
  const hablaAmbiente = useMemo(() => {
    const crudo: number[] = [];
    for (let f = 0; f < total; f++) {
      const fv = aVoz(f - j - retraso);
      crudo.push(actividad && fv >= 0 ? actividad[Math.min(actividad.length - 1, fv)] ?? 0 : 0);
    }
    const soltar = Math.exp(-1 / (SUELTA_S * fps));
    let y = 0;
    const suelto = crudo.map((v) => (y = Math.max(v, y * soltar)));
    return suelto.map((_, f) => {
      let m = 0;
      for (let k = 0; k <= ANTICIPA_AMBIENTE && f + k < total; k++) m = Math.max(m, suelto[f + k] * (1 - k / (ANTICIPA_AMBIENTE + 1)));
      return m;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [actividad, total, j, retraso, fps]);

  const volumenAmbiente = (a: Ventana) => (f: number): number => {
    const t = (f - j) / fps;
    const bordes = Math.min(1, f / Math.max(FADE_MIN, j), (total - f) / Math.max(FADE_MIN, l));
    const tramo = ventana(t, a.desde_beat ? b[a.desde_beat] : undefined, a.hasta_beat ? b[a.hasta_beat] : undefined, a.rampa_s ?? RAMPA_S);
    const silencio = sil ? 1 - ventana(t, b[sil.desde_beat], b[sil.hasta_beat], 0.35) : 1;
    const habla = hablaAmbiente[Math.max(0, Math.min(total - 1, f))] ?? 0;
    return Math.max(0, a.nivel * bordes * tramo * silencio * (1 - (1 - duckAmbiente) * habla));
  };

  /** Mezcla «pista»: el archivo ya trae fundidos y ducking por frase; aquí solo se respeta el silencio declarado. */
  const volumenPista = (p: MusicaEscena) => (f: number): number => {
    const t = (f - j) / fps;
    const silencio = sil ? 1 - ventana(t, b[sil.desde_beat], b[sil.hasta_beat], 0.35) : 1;
    return Math.max(0, p.nivel * silencio);
  };

  return (
    <>
      {musicasDe(cfg).map((musica, k) => {
        // dónde empieza el archivo: `desde_s` (segundo de la escena), o el beat en que la música "entra" (no hace falta
        // rellenarlo con silencio), o el comienzo del audio de la escena
        const inicio = musica.desde_s !== undefined
          ? Math.max(0, Math.round(j + musica.desde_s * fps))
          : musica.desde_beat && b[musica.desde_beat] !== undefined ? Math.max(0, Math.round(j + b[musica.desde_beat] * fps - RAMPA_S * fps)) : 0;
        const pista = musica.mezcla === 'pista';
        return (
          <Sequence key={k} from={inicio} layout="none" name={`música ${musica.archivo}`}>
            <Audio src={delVideo(videoId, `musica/${musica.archivo}`)} volume={(f) => (pista ? volumenPista(musica)(f + inicio) : volumen(musica, true)(f + inicio))} />
          </Sequence>
        );
      })}
      {(cfg.ambientes ?? []).map((a, k) => {
        // el bucle empieza cuando abre su ventana (menos la rampa), no al comienzo de la escena: así casi ninguna ventana cruza
        // la vuelta del archivo, donde un MP3 en bucle puede dejar un hueco de 10–25 ms
        const inicio = a.desde_beat && b[a.desde_beat] !== undefined ? Math.max(0, Math.round(j + (b[a.desde_beat] - (a.rampa_s ?? RAMPA_S)) * fps)) : 0;
        return (
          <Sequence key={`${a.nombre}-${k}`} from={inicio} layout="none" name={`ambiente ${a.nombre}`}>
            <Audio src={ambiente(a.nombre)} loop volume={(f) => volumenAmbiente(a)(f + inicio)} />
          </Sequence>
        );
      })}
      {escena.vozSrc && tramos.length <= 1 ? (
        <Sequence from={j + retraso} durationInFrames={escena.frames - retraso} layout="none" name={escena.vozProvisional ? 'voz provisional' : 'voz'}>
          <Audio src={staticFile(escena.vozSrc)} volume={(f) => Math.min(1, f / FADE_MIN, (escena.frames - retraso - f) / FADE_MIN)} />
        </Sequence>
      ) : null}
      {escena.vozSrc && tramos.length > 1 ? tramos.map((tr, i) => {
        // cada tramo de la toma suena en su lugar; el corte cae en una pausa de la propia toma, con fundidos cortos (3 frames)
        const ultimo = i === tramos.length - 1;
        const largo = ultimo ? escena.frames - retraso - tr.desde - tr.corre : tr.hasta - tr.desde;
        if (largo <= 0) return null;
        const borde = 3;
        return (
          <Sequence key={i} from={j + retraso + tr.desde + tr.corre} durationInFrames={largo} layout="none" name={`voz · tramo ${i + 1}`}>
            <Audio src={staticFile(escena.vozSrc!)} trimBefore={tr.desde}
              volume={(f) => Math.max(0, Math.min(1, i === 0 ? f / FADE_MIN : f / borde, ultimo ? (largo - f) / FADE_MIN : (largo - f) / borde))} />
          </Sequence>
        );
      }) : null}
    </>
  );
};

const ConVoz: React.FC<Props & { src: string }> = (props) => {
  const actividad = useActividadVoz(props.src, props.fps, props.escena.frames);
  return <Mezcla {...props} actividad={actividad} />;
};

/** Voz, música y ambiente de una escena, con ducking bajo la voz y cortes J/L. */
export const MezclaEscena: React.FC<Props> = (props) =>
  props.escena.vozSrc ? <ConVoz {...props} src={props.escena.vozSrc} /> : <Mezcla {...props} actividad={null} />;
