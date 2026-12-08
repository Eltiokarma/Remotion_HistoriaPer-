import { Fragment } from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import { Atmosfera } from '../components/atmosfera/Atmosfera';
import { PrecargaTexturas } from '../components/atmosfera/PrecargaTexturas';
import { MezclaEscena } from '../components/audio/MezclaEscena';
import { Rotulos } from '../components/texto/Rotulos';
import { framesSinVoz } from '../direction/voz';
import { COMPONENTES } from '../escenas';
import { dentroDeVentana } from '../escenas/Riel/Escena';
import type { EscenaResuelta, VideoData } from '../esquema';
import type { Rotulo } from '../esquemaRotulos';
import { fuente } from '../estilo/fuentes';

const J_FRAMES = 12; // el sonido de la escena siguiente entra antes que su imagen
const L_FRAMES = 15; // el de la anterior se queda un poco

export type PropsVideo = {
  video: VideoData;
  /** Lo completa calculateMetadata (duraciones reales según la voz). */
  resueltas?: EscenaResuelta[];
  /** Si viene, solo se dibuja esta escena (para trabajarla sola en el Studio). */
  soloEscena?: string;
};

const EscenaFaltante: React.FC<{ nombre: string; color: string }> = ({ nombre, color }) => (
  <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', fontFamily: fuente.mono, fontSize: 40, color }}>
    No existe la escena «{nombre}»
  </AbsoluteFill>
);

/**
 * La imagen de una escena: su componente y, si la toma de voz cuenta varias cosas, los tramos que
 * siguen (cada uno con su componente, desde su segundo, con los beats contados desde su comienzo).
 * Encima, la capa de rótulos de la escena (los datos clave que dice la voz, CLAUDE.md §5).
 */
const Imagen: React.FC<{ escena: EscenaResuelta; video: VideoData }> = ({ escena: e, video }) => {
  const fps = video.fps;
  const partes = [
    { desde: 0, componente: e.componente, props: e.props, beats: e.beats },
    ...(e.tramos ?? []).map((tr) => ({ desde: Math.round(tr.desde_s * fps), componente: tr.componente, props: tr.props, beats: tr.beats })),
  ];
  const rotulos = (e.props as { rotulos?: Rotulo[] }).rotulos ?? [];
  return (
    <>
      {partes.map((p, i) => {
        const Comp = COMPONENTES[p.componente as keyof typeof COMPONENTES];
        const hasta = i + 1 < partes.length ? partes[i + 1].desde : e.frames;
        const s0 = p.desde / fps;
        const beats = i === 0 ? p.beats : Object.fromEntries(Object.entries(p.beats).map(([n, v]) => [n, Math.max(0, v - s0)]));
        const sub: EscenaResuelta = i === 0 ? e : { ...e, id: `${e.id}t${i}`, componente: p.componente, beats, props: p.props, frames: hasta - p.desde };
        return (
          <Sequence key={i} from={p.desde} durationInFrames={Math.max(1, hasta - p.desde)} name={i === 0 ? p.componente : `tramo ${i} · ${p.componente}`}>
            {Comp ? <Comp escena={sub} props={p.props} video={video} /> : <EscenaFaltante nombre={p.componente} color={video.paleta.papel} />}
          </Sequence>
        );
      })}
      {rotulos.length ? <Rotulos rotulos={rotulos} paleta={video.paleta} fps={fps} escenaId={e.id} /> : null}
    </>
  );
};

/**
 * La capa de película. El grano baja a `grano_ventana` mientras la cámara del Riel está dentro de una ventana: sobre la
 * madera oscura y lisa de la Mesa el grano de 12 Hz es la textura que más se ve y se lee como temblor (Karma 2026-12-08).
 * Sigue a la cámara, así que entra y sale con el mismo viaje.
 */
const Pelicula: React.FC<{ escenas: EscenaResuelta[]; video: VideoData }> = ({ escenas, video }) => {
  const frame = useCurrentFrame();
  const grano = video.atmosfera?.grano ?? 0.1;
  const granoVentana = video.atmosfera?.grano_ventana ?? grano;
  let k = 0;
  if (granoVentana !== grano) {
    let desde = 0;
    for (const e of escenas) {
      if (frame < desde + e.frames) {
        if (e.componente === 'Riel' && !e.tramos?.length) k = dentroDeVentana((frame - desde) / video.fps, e.props as Parameters<typeof dentroDeVentana>[1]);
        break;
      }
      desde += e.frames;
    }
  }
  return <Atmosfera grano={grano + (granoVentana - grano) * k} vineta={video.atmosfera?.vineta ?? 0.45} />;
};

/** Formato largo (16:9): arma las escenas del JSON, su audio con cortes J/L y la capa de película. */
export const VideoLargo: React.FC<PropsVideo> = ({ video, resueltas, soloEscena }) => {
  const todas: EscenaResuelta[] = resueltas ?? video.escenas.map((e) => ({ ...e, frames: framesSinVoz(e, video.fps), vozSrc: null, vozProvisional: false }));
  const escenas = soloEscena ? todas.filter((e) => e.id === soloEscena) : todas;
  let desde = 0;
  return (
    <AbsoluteFill style={{ backgroundColor: video.paleta.fondo }}>
      {escenas.map((e, i) => {
        const inicio = desde;
        desde += e.frames;
        // Cortes J/L por defecto; un corte duro se declara con "transicion_salida": "duro".
        const duro = i > 0 && escenas[i - 1].transicion_salida === 'duro';
        const j = i === 0 || duro ? 0 : J_FRAMES;
        const l = i === escenas.length - 1 || e.transicion_salida === 'duro' ? 0 : L_FRAMES;
        return (
          <Fragment key={e.id}>
            <Sequence from={inicio} durationInFrames={e.frames} name={`${e.id} · ${e.componente}`}>
              <Imagen escena={e} video={video} />
            </Sequence>
            <Sequence from={inicio - j} durationInFrames={e.frames + j + l} name={`${e.id} · audio`} layout="none">
              <MezclaEscena escena={e} videoId={video.id} fps={video.fps} j={j} l={l} />
            </Sequence>
          </Fragment>
        );
      })}
      <Pelicula escenas={escenas} video={video} />
      <PrecargaTexturas />
    </AbsoluteFill>
  );
};
