import { AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { mix, tramo } from '../direction/anim';
import { alfa } from '../estilo/color';
import { fuente } from '../estilo/fuentes';
import { ambiente as rutaAmbiente, sfx as rutaSfx, textura } from '../estilo/recursos';
import { PIEZAS } from './piezas';
import { Subtitulos } from './Subtitulos';
import { ZONA, type PlanoShort, type ShortData } from './tipos';

const FADE_VOZ = 4; // cuadros: la toma se corta en el aire entre frases, el fundido solo evita el chasquido
const RAMPA_DUCK = 0.22; // s: la música baja un poco antes de la palabra y vuelve despacio
const SUELTA_DUCK = 0.6;
/** Piezas que ya dibujan su `fuente` en su lugar. */
const CON_FUENTE = new Set(['cifra', 'cita', 'serie']);
const db = (v: number) => Math.pow(10, v / 20);

/** Fondo: la tinta del canal con grano que cambia a 12 cuadros por segundo y una viñeta que deja el centro alto. */
const Fondo: React.FC<{ color: string; frame: number }> = ({ color, frame }) => (
  <AbsoluteFill style={{ background: color }}>
    <Img src={textura.grano(Math.floor(frame / 2.5))} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.18, mixBlendMode: 'screen' }} />
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 60% at 50% 38%, transparent 40%, ${alfa('#000000', 0.55)} 100%)` }} />
  </AbsoluteFill>
);

/** La entrada de un plano: corte, fundido, empuje desde abajo, barrido ocre o iris. Decide cada plano en su `entra`. */
const Plano: React.FC<{ plano: PlanoShort; t: number; data: ShortData; i: number }> = ({ plano, t, data, i }) => {
  const Pieza = PIEZAS[plano.tipo];
  if (!Pieza) return null;
  const tl = t - plano.desde;
  const dura = plano.hasta - plano.desde;
  const e = plano.entra ?? 'funde';
  const k = e === 'corte' ? 1 : tramo(t, plano.desde, e === 'barrido' ? 0.5 : 0.45, plano.peso ?? 'natural');
  const estilo: React.CSSProperties = {};
  if (e === 'funde') estilo.opacity = k;
  if (e === 'empuje') { estilo.transform = `translateY(${(1 - k) * 220}px)`; estilo.opacity = k; }
  if (e === 'barrido') estilo.clipPath = `inset(0 ${(1 - k) * 100}% 0 0)`;
  if (e === 'iris') estilo.clipPath = `circle(${k * 140}% at 50% 38%)`;
  return (
    <AbsoluteFill style={estilo}>
      <Pieza t={tl} dura={dura} beats={plano.beats} props={plano.props} paleta={data.paleta} id={`${data.id}-p${i}`} />
      {/* la referencia chica (P12): en las piezas que no la dibujan, abajo a la izquierda de la zona útil */}
      {plano.props.fuente && !CON_FUENTE.has(plano.tipo) ? (
        <div style={{ position: 'absolute', left: ZONA.x0, top: ZONA.y1 - 10, fontFamily: fuente.mono, fontSize: 22, letterSpacing: '0.14em', textTransform: 'uppercase', color: alfa(data.paleta.papel, 0.5), opacity: tramo(tl, 0.6, 0.5) }}>
          {String(plano.props.fuente)}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

/** La franja ocre que pasa delante del corte en un `barrido` (va por encima del plano que entra). */
const Barrido: React.FC<{ t: number; desde: number; color: string }> = ({ t, desde, color }) => {
  const k = tramo(t, desde - 0.05, 0.6, 'natural');
  if (k <= 0 || k >= 1) return null;
  return <div style={{ position: 'absolute', top: 0, bottom: 0, width: 160, left: mix(-200, 1180, k), background: color, opacity: 0.9, transform: 'skewX(-8deg)' }} />;
};

export const Short: React.FC<{ data: ShortData }> = ({ data }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const t = frame / fps;
  const total = durationInFrames / fps;

  // actividad de la voz en segundos del short: [en + pad, en + largo − pad]
  const tramosVoz = data.voz.map((v) => ({ d: v.en + 0.12, h: v.en + (v.recorte_hasta - v.recorte_desde) - 0.12 }));
  const habla = (s: number) => {
    let m = 0;
    for (const v of tramosVoz) {
      if (s >= v.d - RAMPA_DUCK && s <= v.h + SUELTA_DUCK) {
        const sube = tramo(s, v.d - RAMPA_DUCK, RAMPA_DUCK);
        const baja = 1 - tramo(s, v.h, SUELTA_DUCK);
        m = Math.max(m, Math.min(sube, baja));
      }
    }
    return m;
  };
  const callado = (s: number) => {
    let m = 1;
    for (const q of data.silencios) m = Math.min(m, 1 - (tramo(s, q.desde - 0.25, 0.25) - tramo(s, q.hasta, 0.35)));
    return m;
  };

  return (
    <AbsoluteFill style={{ background: data.paleta.fondo, overflow: 'hidden' }}>
      <Fondo color={data.paleta.fondo} frame={frame} />

      {/* la serie y el episodio, arriba y chico: el short siempre dice de qué largo sale */}
      <div style={{ position: 'absolute', left: ZONA.x0, top: 236, display: 'flex', alignItems: 'center', gap: 16, opacity: 0.85 }}>
        <div style={{ width: 16, height: 16, background: data.paleta.rojo }} />
        <div style={{ fontFamily: fuente.mono, fontSize: 24, letterSpacing: '0.14em', textTransform: 'uppercase', whiteSpace: 'nowrap', color: alfa(data.paleta.papel, 0.8) }}>
          {data.episodio}
        </div>
      </div>

      {data.planos.map((p, i) => (t >= p.desde && t < p.hasta ? <Plano key={i} plano={p} t={t} data={data} i={i} /> : null))}
      {data.planos.map((p, i) => (p.entra === 'barrido' ? <Barrido key={`b${i}`} t={t} desde={p.desde} color={data.paleta.ocre} /> : null))}

      {/* en portada, palabra clave y citas largas la gráfica ya dice el texto: sin subtítulos (redundancia) */}
      {data.planos.some((p) => t >= p.desde && t < p.hasta && (p.oculta_subtitulos ?? (p.tipo === 'portada' || p.tipo === 'palabra'))) ? null : (
        <Subtitulos t={t} palabras={data.subtitulos} paleta={data.paleta} />
      )}

      {/* voz: cada tramo de toma en su lugar */}
      {data.voz.map((v, i) => {
        const largo = Math.round((v.recorte_hasta - v.recorte_desde) * fps);
        return (
          <Sequence key={`v${i}`} from={Math.round(v.en * fps)} durationInFrames={largo} layout="none" name={`voz ${v.id}`}>
            <Audio src={staticFile(v.src)} trimBefore={Math.round(v.recorte_desde * fps)} trimAfter={Math.round(v.recorte_hasta * fps)}
              volume={(f) => Math.max(0, Math.min(1, f / FADE_VOZ, (largo - f) / FADE_VOZ))} />
          </Sequence>
        );
      })}

      {/* música: cama de la biblioteca, 20–24 dB bajo la voz cuando habla, fundidos siempre */}
      {data.musica.map((m, i) => {
        const desde = Math.round(m.en * fps);
        const largo = Math.max(1, Math.round((Math.min(m.hasta, total) - m.en) * fps));
        return (
          <Sequence key={`m${i}`} from={desde} durationInFrames={largo} layout="none" name="música">
            <Audio src={staticFile(m.src)} trimBefore={Math.round(m.recorte_desde * fps)}
              volume={(f) => {
                const s = m.en + f / fps;
                const bordes = Math.min(1, f / 18, (largo - f) / 24);
                return Math.max(0, db(m.nivel_db) * bordes * callado(s) * (1 - (1 - db(m.duck_db)) * habla(s)));
              }} />
          </Sequence>
        );
      })}

      {data.sfx.map((s, i) => {
        const desde = Math.max(0, Math.round(s.en * fps));
        const largo = Math.max(2, Math.min(durationInFrames - desde, s.dura ? Math.round(s.dura * fps) : durationInFrames));
        return (
          <Sequence key={`s${i}`} from={desde} durationInFrames={largo} layout="none" name={`sfx ${s.nombre}`}>
            <Audio src={rutaSfx(s.nombre)} volume={(f) => db(s.db) * Math.max(0, Math.min(1, f / 2, (largo - f) / 6))} />
          </Sequence>
        );
      })}

      {(data.ambientes ?? []).map((a, i) => {
        const desde = Math.round(a.en * fps);
        const largo = Math.max(1, Math.round((Math.min(a.hasta, total) - a.en) * fps));
        return (
          <Sequence key={`a${i}`} from={desde} durationInFrames={largo} layout="none" name={`ambiente ${a.nombre}`}>
            <Audio src={rutaAmbiente(a.nombre)} loop volume={(f) => {
              const s = a.en + f / fps;
              const bordes = Math.min(1, f / 15, (largo - f) / 15);
              return Math.max(0, db(a.db) * bordes * (a.en_silencio ? 1 : callado(s)) * (1 - (1 - db(-8)) * habla(s)));
            }} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
