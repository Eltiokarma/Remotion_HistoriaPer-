import { Composition, Folder, Still, type CalculateMetadataFunction } from 'remotion';
import { resolverEscenas } from './direction/timing';
import { CATALOGO, type NombreEscena } from './escenas/esquemas';
import type { VideoData } from './esquema';
import './estilo/fuentes';
import { VIDEOS } from './registro';
import { calcularCatalogo, EscenaDeCatalogo, esquemaCatalogo, muestraDe } from './templates/Catalogo';
import { VideoLargo, type PropsVideo } from './templates/VideoLargo';
import { validarVideo } from './validacion';
import { SHORTS } from './shorts/registro';
import { Short } from './shorts/Short';
import { FOJAS_EP1 } from './shorts/ep1/registro';
import { HojaEstilo } from './shorts/tinta/HojaEstilo';
import { HojaPersonajes } from './shorts/animatic/sh03v3/personajes/HojaPersonajes';
import { CuadroSh03Estilo, HojaEstilo2 } from './shorts/animatic/sh03v3/personajes2/HojaEstilo2';
import { CuadroChulloCerca2, CuadroFila2, CuadroPaga2, Hojas2 } from './shorts/animatic/sh03v3/personajes2/Hojas2';
import { AnimaticShort } from './shorts/animatic/AnimaticShort';
import { ANIMATICS } from './shorts/animatic/registro';
import { duracionAnimatic } from './shorts/animatic/tipos';
import { ArbolSh03 } from './shorts/animatic/sh03v3/ArbolSh03';
import { DURACION_V4 as DURACION_SH03V4 } from './shorts/animatic/sh03v3/retiempo';
import { DURACION_PARTE, ParteSh03 } from './shorts/animatic/sh03v3/partido/ParteSh03';
import { DURACION_SH10_PROPUESTAS, Sh10Propuestas } from './shorts/animatic/sh10/Sh10Propuestas';
import { DURACION_SH08, Sh08Animatic } from './shorts/animatic/sh08/Sh08Animatic';

/** Valida el JSON, mide la voz de cada escena y calcula la duración total. */
const calcular: CalculateMetadataFunction<PropsVideo> = async ({ props }) => {
  const { video, errores } = validarVideo(props.video, props.soloEscena);
  if (!video || errores.length) {
    throw new Error(`Hay que corregir videos/${(props.video as VideoData)?.id ?? '?'}/escenas.json:\n- ${errores.join('\n- ')}`);
  }
  const todas = await resolverEscenas(video.id, video.escenas, video.fps);
  const usadas = props.soloEscena ? todas.filter((e) => e.id === props.soloEscena) : todas;
  return {
    durationInFrames: Math.max(1, usadas.reduce((a, e) => a + e.frames, 0)),
    fps: video.fps,
    width: video.ancho,
    height: video.alto,
    props: { ...props, video, resueltas: todas },
  };
};

const compId = (v: VideoData) => `v${v.id}`;

export const RemotionRoot: React.FC = () => (
  <>
    {(VIDEOS as VideoData[]).map((v) => (
      <Folder key={v.id} name={compId(v)}>
        <Composition id={compId(v)} component={VideoLargo} defaultProps={{ video: v }} calculateMetadata={calcular}
          durationInFrames={30} fps={v.fps} width={v.ancho} height={v.alto} />
        {/* cada escena sola, para trabajarla sin renderizar todo el video */}
        {v.escenas.map((e) => (
          <Composition key={e.id} id={`${compId(v)}-${e.id}`} component={VideoLargo} defaultProps={{ video: v, soloEscena: e.id }}
            calculateMetadata={calcular} durationInFrames={30} fps={v.fps} width={v.ancho} height={v.alto} />
        ))}
      </Folder>
    ))}
    {/* shorts verticales (1080 × 1920) armados con tomas ya grabadas de los episodios: videos/shorts/ */}
    <Folder name="shorts">
      {SHORTS.map((s) => (
        <Composition key={s.id} id={`short-${s.id}`} component={Short} defaultProps={{ data: s }}
          durationInFrames={Math.max(1, Math.round(s.duracion_s * s.fps))} fps={s.fps} width={s.ancho} height={s.alto} />
      ))}
      {/* los de foja (dirección v2 del Ep. 1): un componente por guion, piezas de tinta comunes */}
      {FOJAS_EP1.map((s) => (
        <Composition key={s.id} id={`short-${s.id}`} component={s.componente} defaultProps={{ data: s.data }}
          durationInFrames={s.data.duracion_c} fps={s.data.fps} width={s.data.ancho} height={s.data.alto} />
      ))}
      {/* animatics de V2 (FLUJO_SHORTS.md §3): miniaturas sobre la toma de trabajo, siempre a 540 × 960 (§5.5) */}
      {ANIMATICS.map((a) => (
        <Composition key={a.id} id={`animatic-${a.id}`} component={AnimaticShort} defaultProps={{ data: a }}
          durationInFrames={duracionAnimatic(a)} fps={a.fps} width={a.ancho} height={a.alto} />
      ))}
      {/* animatic de sh03: el árbol de tinta de la V3 (v3/plan_animacion_v3.md) llevado a la voz V4 (v4/reajuste_v4.md): 176,144 s */}
      <Composition id="animatic-sh03-v3" component={ArbolSh03} durationInFrames={DURACION_SH03V4} fps={30} width={540} height={960} />
      {/* sh03 partido en dos (Karma, 2026-12-16): videos/shorts/ep1/sh03/partido/guiones.md */}
      <Composition id="sh03-parte1" component={ParteSh03} defaultProps={{ parte: 1 as const }} durationInFrames={DURACION_PARTE[1]} fps={30} width={540} height={960} />
      <Composition id="sh03-parte2" component={ParteSh03} defaultProps={{ parte: 2 as const }} durationInFrames={DURACION_PARTE[2]} fps={30} width={540} height={960} />
      {/* sh10 · imágenes propuestas (cuadros fijos, una lámina cada 10 cuadros): videos/shorts/ep1/sh10/v2/propuestas/README.md */}
      <Composition id="sh10-propuestas" component={Sh10Propuestas} defaultProps={{ lamina: '', rejilla: false }} durationInFrames={DURACION_SH10_PROPUESTAS} fps={30} width={540} height={960} />
      {/* sh08 · animatic sin voz, tiempos estimados: videos/shorts/ep1/sh08/planos.md */}
      <Composition id="sh08-animatic" component={Sh08Animatic} defaultProps={{ guia: true }} durationInFrames={DURACION_SH08} fps={30} width={540} height={960} />
      {/* hoja de estilo de tinta de la serie (Vuelta S): videos/shorts/ep1/S/README.md */}
      {([1, 2, 3] as const).map((h) => (
        <Still key={h} id={`hoja-tinta-${h}`} component={HojaEstilo} defaultProps={{ hoja: h }} width={1080} height={1920} />
      ))}
      {/* personajes de sh03 v3 (silla DIBUJO): videos/shorts/ep1/sh03/v3/personajes/README.md */}
      {(['personajes', 'poses', 'esqueleto'] as const).map((h) => (
        <Still key={h} id={`hoja-sh03-${h}`} component={HojaPersonajes} defaultProps={{ hoja: h }} width={1080} height={1920} />
      ))}
      {/* prueba de estilo de los personajes de sh03 (personajes2): videos/shorts/ep1/sh03/v3/personajes2/README.md */}
      {(['tarjetas', 'comparacion', 'rig'] as const).map((h) => (
        <Still key={h} id={`hoja-sh03-estilo-${h}`} component={HojaEstilo2} defaultProps={{ hoja: h }} width={1080} height={h === 'rig' ? 1180 : 1920} />
      ))}
      <Still id="cuadro-sh03-estilo" component={CuadroSh03Estilo} width={540} height={960} />
      {/* elenco de sh03 en el estilo aprobado (personajes2, 2.ª vuelta): videos/shorts/ep1/sh03/v3/personajes2/README.md */}
      <Still id="hoja-sh03-elenco-elenco" component={Hojas2} defaultProps={{ hoja: 'elenco' as const }} width={1080} height={2560} />
      <Still id="hoja-sh03-elenco-poses" component={Hojas2} defaultProps={{ hoja: 'poses' as const }} width={1080} height={2500} />
      <Still id="hoja-sh03-elenco-objetos" component={Hojas2} defaultProps={{ hoja: 'objetos' as const }} width={1080} height={2100} />
      <Still id="cuadro-sh03-paga-v2" component={CuadroPaga2} width={540} height={960} />
      <Still id="cuadro-sh03-fila" component={CuadroFila2} width={540} height={960} />
      <Still id="cuadro-sh03-fila-rejilla" component={CuadroFila2} defaultProps={{ rejilla: true }} width={540} height={960} />
      <Still id="cuadro-sh03-chullo-cerca" component={CuadroChulloCerca2} width={540} height={960} />
    </Folder>
    {/* todas las escenas reutilizables con datos de muestra, editables desde el panel de props */}
    <Folder name="catalogo">
      {(Object.keys(CATALOGO) as NombreEscena[]).map((nombre) => (
        <Composition key={nombre} id={`catalogo-${nombre}`} component={EscenaDeCatalogo} schema={esquemaCatalogo(nombre)}
          defaultProps={muestraDe(nombre)} calculateMetadata={calcularCatalogo} durationInFrames={30} fps={30} width={1920} height={1080} />
      ))}
    </Folder>
  </>
);
