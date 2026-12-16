import { createContext, useContext } from 'react';
import { Audio, interpolate, Sequence } from 'remotion';
import { Sfx as SfxBase } from '../../../components/audio/Sfx';
import { sfx } from '../../../estilo/recursos';
import { v4DeV3s } from './retiempo';

/**
 * Duración (s, ffprobe) de los efectos cuyo archivo se corta antes de terminar de sonar: su última muestra no es silencio
 * (medido el 2026-12-12, auditoría de sonido V4: pico de los últimos 20 ms −29,5 dB en pluma-c, −32,5 dB en pluma-b, −40,5 dB en
 * chinche-c). Sin esto la pluma deja de sonar a mitad del trazo (el archivo dura menos que el `dura` pedido) y la chinche sale en seco.
 */
const LARGO: Record<string, number> = {
  'higgsfield/36-pluma-b': 0.8,
  'higgsfield/36-pluma-c': 1.0,
  'higgsfield/34-chinche-c': 1.98,
};
const FADE = 6; // cuadros, como el `Sfx` del canal

/**
 * sh03 partido en dos (2026-12-16): una parte dibuja trozos de la V4e en otro orden. Este mapa lleva el segundo V4e de un efecto al
 * segundo de la parte, o devuelve null si ese momento no está en la parte (o el efecto no cabe entero antes del corte siguiente).
 * Sin mapa (la V4e), el efecto suena en su segundo V4e.
 */
export type MapaSonido = (s4: number, dura: number) => number | null;
export const MapaSonidoSh03 = createContext<MapaSonido | null>(null);
const CRUCE = 4; // cuadros de cruce entre dos vueltas de un efecto que se repite

/**
 * El `Sfx` del canal, con `en` en segundos de la voz V3: lo lleva a la voz V4 con el mapa de `retiempo.ts`, así cada golpe,
 * moneda o chinche sigue cayendo sobre su palabra. Lo que sonaba dentro del tramo cortado (las fichas de P9) no suena.
 * - Si se pide más `dura` que el archivo (la pluma que sigue escribiendo), el archivo se repite hasta `dura`, cruzando las vueltas.
 * - Si no se pide `dura` y el archivo se corta en seco, `dura` es el largo del archivo.
 * - Con `dura`, el fundido de salida llega a 0 EN el último cuadro que suena: el del `Sfx` común llega a 0 un cuadro después de
 *   que la secuencia termina, así que el último cuadro sonaba a 1/6 y se cortaba (clic medido a −45 dBFS en 125,97 s).
 */
export const Sfx: React.FC<React.ComponentProps<typeof SfxBase>> = ({ en, ...resto }) => <SfxEnV4 en={v4DeV3s(en)} {...resto} />;

/** Lo mismo, con `en` en segundos de la voz V4e (los planos del virrey). */
export const SfxEnV4: React.FC<React.ComponentProps<typeof SfxBase>> = ({ en: enV4, nombre, fps, volumen = 0.7, dura, bucle = false }) => {
  const mapa = useContext(MapaSonidoSh03);
  if (!Number.isFinite(enV4) || enV4 < 0) return null;
  const largo = LARGO[nombre];
  const d = dura ?? largo;
  const en4 = mapa ? mapa(enV4, d ?? 1) : enV4;
  if (en4 === null) return null;
  if (d === undefined) return <SfxBase en={en4} nombre={nombre} fps={fps} volumen={volumen} bucle={bucle} />;
  const frames = Math.max(FADE * 2 + 2, Math.round(d * fps));
  const envolvente = (f: number) => volumen * interpolate(f, [0, FADE, frames - 1 - FADE, frames - 1], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const repite = bucle || (largo !== undefined && d > largo);
  if (!repite || largo === undefined) {
    return (
      <Sequence from={Math.round(en4 * fps)} durationInFrames={frames} layout="none" name={`sfx ${nombre}`}>
        <Audio src={sfx(nombre)} volume={envolvente} />
      </Sequence>
    );
  }
  // Repetición a mano, no con `loop`: con `loop` la curva de volumen vuelve a empezar en cada vuelta (medido: el fundido de salida
  // nunca llegaba y cada vuelta entraba de nuevo). Cada copia dura el archivo y se cruza CRUCE cuadros con la siguiente.
  const L = Math.round(largo * fps);
  const paso = L - CRUCE;
  const copias = Array.from({ length: Math.ceil((frames - CRUCE) / paso) }, (_, k) => k * paso);
  return (
    <Sequence from={Math.round(en4 * fps)} durationInFrames={frames} layout="none" name={`sfx ${nombre} ×${copias.length}`}>
      {copias.map((o, k) => (
        <Sequence key={o} from={o} durationInFrames={Math.min(L, frames - o)} layout="none">
          <Audio src={sfx(nombre)}
            volume={(f) => envolvente(f + o)
              * (k > 0 ? interpolate(f, [0, CRUCE], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) : 1)
              * (o + L < frames ? interpolate(f, [L - CRUCE, L - 1], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) : 1)} />
        </Sequence>
      ))}
    </Sequence>
  );
};
