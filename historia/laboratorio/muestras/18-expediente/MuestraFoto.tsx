import { AbsoluteFill, Img, staticFile, useCurrentFrame } from 'remotion';
import { Sfx } from '../../../src/components/audio/Sfx';
import { Chinche, TableroCorcho } from '../../../src/components/expediente/Corcho';
import { FotoExpediente } from '../../../src/components/expediente/Foto';
import { asienta, clamp, mix, tramo } from '../../../src/direction/anim';
import { fuente } from '../../../src/estilo/fuentes';
import { FPS } from '../../remotion/comun';
import { FOTOS } from './datos';

/**
 * Muestra 18d · de medallón a foto (DIRECCION_EXPEDIENTE §5), por programación. Echenique, Castilla y Elías: el medallón
 * está en el corcho; el corrector marca la ventana medida (medir_fotos.py), lo de afuera se va, el marco de la foto
 * crece alrededor y la foto queda clavada. Echenique va como foto de expediente con clip; los otros, instantáneas.
 *
 *   0,0–0,7  los tres medallones quietos
 *   0,7–1,5  la ventana se marca (escalonado que se acorta: 0,7 · 0,85 · 0,95)
 *   1,6–2,3  lo de afuera se apaga y aparece el marco
 *   2,5–3,1  cada foto gira apenas y se clava (chinche o clip)
 *   3,1–5,0  quieto, con el pie de cada una
 */
const D = 540; // diámetro del medallón en pantalla
const PIEZAS = [
  { id: 'echenique', x: 360, y: 450, estilo: 'clip' as const, pie: 'ECHENIQUE', marca: 0.7, rot: -3, chinche: null },
  { id: 'castilla', x: 926, y: 450, estilo: 'instantanea' as const, pie: 'CASTILLA', marca: 0.85, rot: 2.5, chinche: 'azul' as const },
  { id: 'elias', x: 1492, y: 450, estilo: 'instantanea' as const, pie: 'ELÍAS', marca: 0.95, rot: -2, chinche: 'verde' as const },
];

export const MuestraFoto: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <AbsoluteFill style={{ background: '#17110c' }}>
      <TableroCorcho>
        {PIEZAS.map((p, i) => {
          const f = FOTOS[p.id];
          const cw = f.recorte.ancho * D, ch = cw / 0.8;
          const wx = p.x + (f.recorte.cx - 0.5) * D, wy = p.y + (f.recorte.cy - 0.5) * D;
          const kMarca = tramo(t, p.marca, 0.6, 'natural');
          const kFuera = tramo(t, 1.6 + i * 0.08, 0.5, 'natural');
          const kMarco = tramo(t, 1.85 + i * 0.08, 0.45, 'pesado');
          const clava = 2.6 + i * 0.16;
          const kGiro = tramo(t, clava - 0.3, 0.3, 'tenso');
          const borde = p.estilo === 'instantanea' ? 0.06 : 0.035;
          const ancho = cw / (1 - 2 * borde);
          const per = 2 * (cw + ch);
          const marcoOp = clamp(kMarco * 1.5);
          return (
            <div key={p.id}>
              {/* el medallón: entero mientras se marca; después solo queda lo que está dentro de la ventana */}
              <Img src={staticFile(f.src)} style={{ position: 'absolute', left: p.x - D / 2, top: p.y - D / 2, width: D, opacity: (1 - kFuera) * (1 - marcoOp),
                filter: 'drop-shadow(4px 8px 8px rgba(0,0,0,.45))' }} />
              <div style={{ position: 'absolute', left: wx - cw / 2, top: wy - ch / 2, width: cw, height: ch, overflow: 'hidden', opacity: 1 - marcoOp }}>
                <Img src={staticFile(f.src)} style={{ position: 'absolute', left: p.x - D / 2 - (wx - cw / 2), top: p.y - D / 2 - (wy - ch / 2), width: D, maxWidth: 'none' }} />
              </div>
              {/* la marca del corrector: la ventana medida */}
              {kMarca > 0 && marcoOp < 1 ? (
                <svg width={1} height={1} style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: 1 - marcoOp }}>
                  <rect x={wx - cw / 2} y={wy - ch / 2} width={cw} height={ch} fill="none" stroke="#ede4d3" strokeWidth={9} strokeDasharray={`${per * kMarca} ${per}`} opacity={0.8} />
                  <rect x={wx - cw / 2} y={wy - ch / 2} width={cw} height={ch} fill="none" stroke="#b3261e" strokeWidth={4.5} strokeDasharray={`${per * kMarca} ${per}`} />
                </svg>
              ) : null}
              {/* la foto: su ventana coincide con la marca; crece el marco y se clava girando apenas */}
              {marcoOp > 0 ? (
                <div style={{ position: 'absolute', left: wx, top: wy, width: 0, height: 0 }}>
                  <div style={{ position: 'absolute', left: -ancho / 2, top: -(ancho * borde + ch / 2), width: ancho, opacity: marcoOp,
                    transform: `rotate(${p.rot * kGiro + asienta(t, clava, 1.2, 15, 8)}deg) scale(${mix(1.04, 1, kGiro)})`, transformOrigin: '50% 20%',
                    filter: `drop-shadow(${mix(14, 4, kGiro)}px ${mix(22, 7, kGiro)}px ${mix(16, 6, kGiro)}px rgba(0,0,0,.5))` }}>
                    <FotoExpediente src={f.src} origen={f.origen} recorte={f.recorte} ancho={ancho} estilo={p.estilo} pie={p.estilo === 'instantanea' ? p.pie : undefined} />
                  </div>
                  {p.chinche ? <Chinche x={6} y={-(ancho * borde + ch / 2) + 22} color={p.chinche} clava={clava} t={t} /> : null}
                </div>
              ) : null}
              {/* el dato de la prueba: cuánta resolución hay */}
              <div style={{ position: 'absolute', left: p.x, top: 840, transform: 'translateX(-50%)', opacity: tramo(t, 3.2 + i * 0.1, 0.4, 'natural'), whiteSpace: 'nowrap',
                background: 'rgba(36,26,19,.92)', padding: '7px 16px 8px', textAlign: 'center' }}>
                <div style={{ fontFamily: fuente.imprenta, fontSize: 32, color: '#ede4d3' }}>{p.estilo === 'clip' ? `${p.pie} · con clip` : `${p.pie} · instantánea`}</div>
                <div style={{ fontFamily: fuente.mono, fontSize: 24, color: '#c2a878', letterSpacing: '0.06em' }}>{f.origen[0]} px → ventana de {Math.round(f.recorte.ancho * f.origen[0])}</div>
              </div>
            </div>
          );
        })}
      </TableroCorcho>
      <Sfx nombre="lapiz" en={0.7} fps={FPS} volumen={0.4} dura={0.9} />
      <Sfx nombre="hoja" en={1.85} fps={FPS} volumen={0.35} />
      {PIEZAS.map((p, i) => <Sfx key={p.id} nombre={p.chinche ? 'tic' : 'metal'} en={2.6 + i * 0.16} fps={FPS} volumen={0.45} />)}
    </AbsoluteFill>
  );
};
