import { AbsoluteFill, Img, useCurrentFrame } from 'remotion';
import type { z } from 'zod';
import { Luz } from '../../components/atmosfera/Luz';
import { Sfx } from '../../components/audio/Sfx';
import { LomosDeLibro } from '../../components/graficos/LomosDeLibro';
import { PizarraSerie } from '../../components/graficos/PizarraSerie';
import { beat, tramo } from '../../direction/anim';
import type { EscenaProps } from '../../esquema';
import { delVideo } from '../../estilo/recursos';
import type { esquema } from './esquema';

type P = z.infer<typeof esquema>;

export const SerieCapitulos: React.FC<EscenaProps<P>> = ({ escena, props, video }) => {
  const t = useCurrentFrame() / video.fps;
  const fps = video.fps;
  const pal = video.paleta;
  const b = escena.beats;
  const tLinea = beat(b, 'linea', 0), tCaps = beat(b, 'capitulos', 2), paso = beat(b, 'paso', 1.5), tPregunta = beat(b, 'pregunta', 15);
  if (props.pizarra) {
    const B = (n: string) => beat(b, n, Infinity);
    const pz = props.pizarra;
    const capitulos = props.capitulos.map((c, i) => ({ ...c, titulo: c.titulo ?? `Capítulo ${i + 1}` }));
    const s = {
      pregunta: B('pz_pregunta'), sube: B('pz_sube'), linea: B('pz_linea'), marcas: B('pz_marcas'), botin: B('pz_botin'),
      tramos: [1, 2, 3, 4].map((i) => B(`pz_tramo_${i}`)).filter((v) => Number.isFinite(v)), resto: B('pz_resto'), casillas: B('pz_casillas'),
      denuncia: B('pz_denuncia'), preguntas: [1, 2, 3, 4, 5].map((i) => B(`pz_q${i}`)), columna: B('pz_columna'), apaga: B('pz_apaga'), indice: B('pz_indice'),
    };
    return (
      <AbsoluteFill style={{ backgroundColor: pal.fondo }}>
        <PizarraSerie id={`${escena.id}-pz`} paleta={pal} t={t} d={{ ...pz, capitulos }} s={s} />
        {pz.tramos.map((_, i) => <Sfx key={`m${i}`} nombre="tic" en={s.marcas + i * 0.14} fps={fps} volumen={0.18} />)}
        {s.tramos.map((v, i) => <Sfx key={`t${i}`} nombre="tic" en={v} fps={fps} volumen={0.35} />)}
        {pz.denunciantes.map((_, i) => <Sfx key={`d${i}`} nombre="tic" en={s.denuncia + i * 0.3} fps={fps} volumen={0.22} />)}
        {s.preguntas.map((v, i) => <Sfx key={`q${i}`} nombre="lapiz" en={v} fps={fps} volumen={0.16} />)}
        <Sfx nombre="lapiz" en={s.pregunta} fps={fps} volumen={0.2} />
        <Sfx nombre="soplo" en={s.linea} fps={fps} volumen={0.2} />
        <Sfx nombre="hoja" en={s.indice + 0.4} fps={fps} volumen={0.35} />
      </AbsoluteFill>
    );
  }
  const encendido = props.capitulos.map((_, i) => tramo(t, tCaps + i * paso, 0.8, 'pesado'));
  const asentado = props.capitulos.map((_, i) => tramo(t, tCaps + i * paso + paso, 0.7, 'natural'));

  return (
    <AbsoluteFill style={{ backgroundColor: pal.fondo }}>
      {props.fondo_asset ? (
        <Img src={delVideo(video.id, `imagenes/${props.fondo_asset}`)}
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.1, filter: 'grayscale(1) sepia(0.4)' }} />
      ) : null}
      <Luz color={pal.ocre} x={50} y={18} radio={75} intensidad={0.16} />
      <LomosDeLibro paleta={pal} id={`${escena.id}-lomos`} capitulos={props.capitulos} encendido={encendido} asentado={asentado}
        hoy={tramo(t, tPregunta, 1.6, 'pesado')} etiquetaHoy={props.etiqueta_hoy} aparece={tramo(t, tLinea, 1.0, 'natural')} />
      {props.capitulos.map((_, i) => <Sfx key={i} nombre="tic" en={tCaps + i * paso} fps={fps} volumen={0.4} />)}
      <Sfx nombre="soplo" en={tPregunta} fps={fps} volumen={0.3} />
    </AbsoluteFill>
  );
};
