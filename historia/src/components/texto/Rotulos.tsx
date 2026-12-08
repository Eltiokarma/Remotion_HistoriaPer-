import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { Sfx } from '../audio/Sfx';
import { asienta, clamp, tramo } from '../../direction/anim';
import type { Paleta } from '../../esquema';
import { lineasDe, type Rotulo } from '../../esquemaRotulos';
import { alfa, mezclar } from '../../estilo/color';
import { fuente } from '../../estilo/fuentes';
import { Ficha } from './Ficha';
import { TextoTiza, TIZA } from './Tiza';
import { TrazoRojo } from './TrazoRojo';

/** La ficha de un rótulo se teclea algo más rápido que lo que se lee (17 c/s): llega antes de que se termine de leer. */
const CPS_FICHA = 26;
const CPS_TIZA = 16;
const SALE = 0.4;
/** Cuerpos mínimos legibles (px a 1920×1080): línea 2 de ficha, línea 2 de tira y pies. */
const MIN_FICHA2 = 26;
const MIN_TIRA2 = 24;
const MIN_PIE = 24;

/** Etiqueta como objeto del mundo: una tira de cartón oscuro, algo torcida, con su sombra de contacto (muestra 16, versión E6). */
const TIRA: React.CSSProperties = {
  background: '#3b2a20', border: '1px solid rgba(239,230,207,.16)', boxShadow: '1px 2px 2px rgba(0,0,0,.55), 4px 7px 10px rgba(0,0,0,.3)',
  padding: '8px 16px 9px',
};

const anclaje = (r: Rotulo): React.CSSProperties => ({
  position: 'absolute', ...(r.abajo !== undefined ? { bottom: 1080 - r.abajo } : { top: r.y }),
  ...(r.alinea === 'derecha' ? { right: 1920 - r.x } : r.alinea === 'centro' ? { left: r.x, transform: 'translateX(-50%)' } : { left: r.x }),
});

const Caja: React.FC<{ si: boolean; children: React.ReactNode }> = ({ si, children }) =>
  si ? <div style={{ background: 'rgba(0,0,0,0.5)', padding: '12px 18px', borderRadius: 2 }}>{children}</div> : <>{children}</>;

/** Un rótulo: entra con la palabra, se lee, se va (o se queda hasta el final de la escena). */
const UnRotulo: React.FC<{ r: Rotulo; t: number; i: number; escenaId: string; paleta: Paleta }> = ({ r, t, i, escenaId, paleta }) => {
  const dt = t - r.en;
  const salida = r.hasta === undefined ? 0 : tramo(t, r.hasta, SALE, 'natural');
  if (dt < 0 || salida >= 1) return null;
  const clara = r.tinta === 'clara';
  const tinta = clara ? paleta.papel : paleta.fondo;
  const lineas = lineasDe(r);
  const tachado = r.tachar === undefined ? 0 : tramo(t, r.tachar, 0.55, 'tenso');
  const apaga = r.tachar === undefined ? 1 : 1 - 0.35 * tramo(t, r.tachar + 0.5, 0.5, 'natural');
  const tachable = (texto: string, j: number) =>
    r.tachar === undefined ? texto : <TrazoRojo k={tachado} color={paleta.rojo} tipo="tachar" grosor={6} semilla={`${escenaId}-${i}-${j}`}>{texto}</TrazoRojo>;

  if (r.forma === 'ficha') {
    const size = r.size ?? 26;
    // cada renglón se teclea después del anterior; los que ya estaban escritos vuelven deslizándose
    let desde = 0;
    const desliza = r.ya_escritas > 0 ? tramo(t, r.en, 0.7, 'natural') : 1;
    return (
      <div style={{ ...anclaje(r), opacity: (1 - salida) * clamp(desliza * 2), marginLeft: (1 - desliza) * -60 }}>
        <Caja si={r.caja}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: size * 0.35 }}>
            {lineas.map((l, j) => {
              const ya = j < r.ya_escritas;
              const tl = ya ? 99 : dt - desde;
              if (!ya) desde += l.length / CPS_FICHA + 0.15;
              // la caja crece con los renglones ya empezados: el que aún no le toca no deja hueco ni cursor
              if (tl < 0) return null;
              return (
                <div key={j} style={{ opacity: apaga }}>
                  <Ficha texto={l} t={tl} color={tinta} acento={j === 0 ? paleta.rojo : 'transparent'} size={j === 0 ? size : Math.max(MIN_FICHA2, size * 0.85)} cps={CPS_FICHA} />
                </div>
              );
            })}
          </div>
        </Caja>
      </div>
    );
  }

  if (r.forma === 'tira') {
    // cae y se clava: lo que cae acelera (tenso); el cartón gira un poco de más y vuelve (asienta). El texto no se deforma.
    const k = tramo(t, r.en, 0.32, 'tenso');
    const giro = -1.2 + asienta(t, r.en + 0.32, 1.6, 16, 7);
    const size = r.size ?? 24;
    return (
      <div style={{ ...anclaje(r), opacity: clamp(k * 3) * (1 - salida) }}>
        <div style={{ ...TIRA, transform: `translateY(${(1 - k) * -34}px) rotate(${giro}deg)`, display: 'flex', alignItems: 'flex-start', gap: 12,
          background: clara ? TIRA.background : mezclar(paleta.papel, '#3b2a20', 0.85) }}>
          <span style={{ width: 10, height: 10, marginTop: size * 0.42, background: paleta.rojo, flex: 'none' }} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4, fontFamily: fuente.mono, fontSize: size, letterSpacing: '0.12em', color: paleta.papel,
            whiteSpace: 'nowrap', opacity: apaga }}>
            {lineas.map((l, j) => <span key={j} style={{ fontSize: j === 0 ? size : Math.max(MIN_TIRA2, size * 0.82) }}>{tachable(l, j)}</span>)}
          </div>
        </div>
      </div>
    );
  }

  if (r.forma === 'cita') {
    const k = tramo(t, r.en, 0.7, 'natural');
    const size = r.size ?? 38;
    return (
      <div style={{ ...anclaje(r), width: r.ancho ?? 900, opacity: k * (1 - salida), marginTop: (1 - k) * 12 }}>
        <Caja si={r.caja}>
          <div style={{ fontFamily: fuente.libro, fontStyle: 'italic', fontSize: size, lineHeight: 1.3, color: tinta, opacity: apaga,
            textAlign: r.alinea === 'centro' ? 'center' : r.alinea === 'derecha' ? 'right' : 'left' }}>
            {lineas.map((l, j) => <div key={j}>{tachable(l, j)}</div>)}
          </div>
          {r.pie ? (
            <div style={{ marginTop: 12, fontFamily: fuente.mono, fontSize: MIN_PIE, letterSpacing: '0.12em', color: alfa(tinta, 0.72),
              textAlign: r.alinea === 'centro' ? 'center' : r.alinea === 'derecha' ? 'right' : 'left', opacity: tramo(t, r.en + 0.5, 0.6, 'natural') }}>{r.pie}</div>
          ) : null}
        </Caja>
      </div>
    );
  }

  if (r.forma === 'pie') {
    const k = tramo(t, r.en, 0.6, 'natural');
    return (
      <div style={{ ...anclaje(r), opacity: k * (1 - salida), fontFamily: fuente.mono, fontSize: Math.max(MIN_PIE, r.size ?? 24), letterSpacing: '0.14em', color: alfa(tinta, 0.7),
        whiteSpace: 'nowrap', display: 'flex', flexDirection: 'column', gap: 6 }}>
        <Caja si={r.caja}>{lineas.map((l, j) => <div key={j}>{l}</div>)}</Caja>
      </div>
    );
  }

  // tiza: se escribe de izquierda a derecha, a la velocidad de una mano
  const size = r.size ?? 40;
  const anchor = r.alinea === 'centro' ? 'middle' : 'start';
  let desde = 0;
  return (
    <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0, opacity: 1 - salida, overflow: 'visible' }}>
      {lineas.map((l, j) => {
        const k = tramo(t, r.en + desde, l.length / CPS_TIZA, 'ligero');
        desde += l.length / CPS_TIZA + 0.1;
        return <TextoTiza key={j} id={`${escenaId}-rt${i}-${j}`} texto={l} x={r.x} y={r.y + size + j * size * 1.35} k={k} size={size} anchor={anchor}
          color={clara ? TIZA : paleta.fondo} fontFamily={fuente.imprentaItalica} ancho={0.46} />;
      })}
    </svg>
  );
};

/** El sonido de cada rótulo: teclas para la ficha, el cartón que cae, la tiza, el lápiz rojo al tachar. */
const SonidoRotulo: React.FC<{ r: Rotulo; fps: number }> = ({ r, fps }) => {
  const lineas = lineasDe(r);
  if (r.forma === 'ficha') {
    let desde = r.en;
    const teclas: number[] = [];
    lineas.forEach((l, j) => {
      if (j < r.ya_escritas) return;
      // una tecla cada tres letras: el tecleo se oye sin tapar la voz
      for (let c = 0; c < l.length; c += 3) if (l[c] !== ' ') teclas.push(desde + c / CPS_FICHA);
      desde += l.length / CPS_FICHA + 0.15;
    });
    return <>{teclas.map((s, j) => <Sfx key={j} nombre={`tecla-${(j % 3) + 1}`} en={s} fps={fps} volumen={0.18} />)}{r.tachar !== undefined ? <Sfx nombre="lapiz" en={r.tachar} fps={fps} volumen={0.3} /> : null}</>;
  }
  return (
    <>
      {r.forma === 'tira' ? <Sfx nombre="cartel" en={r.en + 0.3} fps={fps} volumen={0.22} /> : null}
      {r.forma === 'tiza' ? <Sfx nombre="lapiz" en={r.en} fps={fps} volumen={0.16} /> : null}
      {r.tachar !== undefined ? <Sfx nombre="lapiz" en={r.tachar} fps={fps} volumen={0.3} /> : null}
    </>
  );
};

/** La capa de rótulos de una escena, encima de su dibujo. */
export const Rotulos: React.FC<{ rotulos: Rotulo[]; paleta: Paleta; fps: number; escenaId: string }> = ({ rotulos, paleta, fps, escenaId }) => {
  const t = useCurrentFrame() / fps;
  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      {rotulos.map((r, i) => <UnRotulo key={i} r={r} t={t} i={i} escenaId={escenaId} paleta={paleta} />)}
      {rotulos.map((r, i) => <SonidoRotulo key={`s${i}`} r={r} fps={fps} />)}
    </AbsoluteFill>
  );
};
