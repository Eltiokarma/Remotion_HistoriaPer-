import { Audio, Sequence, staticFile } from 'remotion';
import { tramo } from '../../direction/anim';
import { ambiente as rutaAmbiente, sfx as rutaSfx } from '../../estilo/recursos';
import type { FojaData, PuntoNivel } from './tipos';

const db = (v: number) => (v <= -90 ? 0 : Math.pow(10, v / 20));
/**
 * Remotion pasa la curva de volumen a ffmpeg como un `if(between(t…))` anidado por cada valor distinto, y ffmpeg no lo
 * acepta pasado cierto anidamiento (falló el primer render de S6 con las rampas de ambiente y música). Las curvas largas se
 * escalonan a 1 dB (inaudible en rampas de ≥ 6 cuadros) y lo que queda bajo −50 dB es silencio.
 */
const escalon = (v: number) => (v < 0.00316 ? 0 : Math.pow(10, Math.round(20 * Math.log10(v)) / 20));
const FADE_VOZ = 4; // la toma se corta en el aire entre frases: el fundido solo evita el chasquido
const FADE_VOZ_SALE = 6; // §6: nada termina en seco

/** Nivel en dB de una curva de puntos (lineal en dB entre puntos; constante fuera). */
export const nivel = (puntos: PuntoNivel[], c: number): number => {
  if (!puntos.length) return 0;
  if (c <= puntos[0].c) return puntos[0].db;
  for (let i = 1; i < puntos.length; i++) {
    const a = puntos[i - 1], b = puntos[i];
    if (c <= b.c) return a.db + (b.db - a.db) * ((c - a.c) / Math.max(1e-6, b.c - a.c));
  }
  return puntos[puntos.length - 1].db;
};

/**
 * La banda sonora de un short de foja: voz del banco por tramos, música en piezas con su curva de nivel (cama, retirada,
 * pico, suspensión: la deciden los puntos del guion, no un ducking automático), efectos y ambientes en bucle que bajan 8 dB
 * con la voz. Todo en cuadros; fundidos de ≥ 6 cuadros salvo el arranque de cada toma.
 */
export const Banda: React.FC<{ data: FojaData }> = ({ data }) => {
  const fps = data.fps;
  // actividad de la voz (cuadros), con rampas: el ambiente baja antes de la palabra y vuelve despacio
  const tramos = data.voz.map((v) => ({ d: v.en_c + 3, h: v.en_c + (v.recorte_hasta - v.recorte_desde) * fps - 3 }));
  const habla = (c: number) => {
    let m = 0;
    for (const v of tramos) {
      if (c >= v.d - 7 && c <= v.h + 24) m = Math.max(m, Math.min(tramo(c, v.d - 7, 7), 1 - tramo(c, v.h, 24)));
    }
    return m;
  };
  return (
    <>
      {data.voz.map((v) => {
        const largo = Math.round((v.recorte_hasta - v.recorte_desde) * fps);
        return (
          <Sequence key={v.id} from={v.en_c} durationInFrames={largo} layout="none" name={`voz ${v.id}`}>
            <Audio src={staticFile(v.src)} trimBefore={Math.round(v.recorte_desde * fps)} trimAfter={Math.round(v.recorte_desde * fps) + largo}
              volume={(f) => db(v.ganancia_db ?? 0) * Math.max(0, Math.min(1, f / FADE_VOZ, (largo - f) / FADE_VOZ_SALE))} />
          </Sequence>
        );
      })}

      {data.musica.map((m, i) => {
        const largo = Math.max(1, m.hasta_c - m.en_c);
        return (
          <Sequence key={`m${i}`} from={m.en_c} durationInFrames={largo} layout="none" name={`música ${m.origen ?? i}`}>
            <Audio src={staticFile(m.src)} trimBefore={Math.round(m.recorte_desde * fps)}
              volume={(f) => {
                const c = m.en_c + f;
                const bordes = Math.min(1, m.entra_c ? f / m.entra_c : 1, m.sale_c ? (largo - f) / m.sale_c : 1);
                return escalon(Math.max(0, db(m.ganancia_db + nivel(data.nivel_musica, c)) * bordes));
              }} />
          </Sequence>
        );
      })}

      {data.sfx.map((s, i) => {
        const largo = Math.max(2, Math.min(data.duracion_c - s.c, s.dura_c ?? data.duracion_c));
        return (
          <Sequence key={`s${i}`} from={s.c} durationInFrames={largo} layout="none" name={`sfx ${s.nombre}`}>
            <Audio src={rutaSfx(s.nombre)} volume={(f) => db(s.db) * Math.max(0, Math.min(1, f / 2, (largo - f) / 6))} />
          </Sequence>
        );
      })}

      {data.ambientes.map((a) => {
        const desde = Math.max(0, Math.min(...a.puntos.map((p) => p.c)));
        const hasta = Math.min(data.duracion_c, Math.max(...a.puntos.map((p) => p.c)));
        return (
          <Sequence key={a.nombre} from={desde} durationInFrames={Math.max(1, hasta - desde)} layout="none" name={`ambiente ${a.nombre}`}>
            <Audio src={rutaAmbiente(a.nombre)} loop volume={(f) => {
              const c = desde + f;
              return escalon(Math.max(0, db(nivel(a.puntos, c)) * (1 - (1 - db(a.duck_db)) * habla(c))));
            }} />
          </Sequence>
        );
      })}
    </>
  );
};
