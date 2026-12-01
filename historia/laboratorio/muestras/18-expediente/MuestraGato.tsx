import { AbsoluteFill, Img, useCurrentFrame } from 'remotion';
import { Sfx } from '../../../src/components/audio/Sfx';
import { Cartulina, Pieza, RUTAS_EXPEDIENTE, TableroCorcho, camaraCorcho } from '../../../src/components/expediente/Corcho';
import { Flecha } from '../../../src/components/expediente/Flecha';
import { FotoExpediente } from '../../../src/components/expediente/Foto';
import { Gato, Pescado, SorpresaGato } from '../../../src/components/expediente/Gato';
import { asienta, mix, tramo } from '../../../src/direction/anim';
import { compartido } from '../../../src/estilo/recursos';
import { FPS } from '../../remotion/comun';
import { cargoYAnos, FOTOS, nombreCorto, persona, relacion } from './datos';

/** La mesa delante del corcho: madera con luz de lámpara; ahí se apoya el gato. */
const Mesa: React.FC = () => (
  <div style={{ position: 'absolute', left: 0, top: 880, width: 1920, height: 200, background: 'linear-gradient(180deg, #6a4627 0%, #4a2f19 30%, #2e1d10 100%)',
    boxShadow: '0 -6px 18px rgba(0,0,0,.45), inset 0 3px 0 rgba(255,214,160,.22)' }} />
);

/**
 * Muestra 18f · el cameo del gato (un respiro, DIRECCION_EXPEDIENTE §4), con la hoja de personaje de Higgsfield, pose
 * a pose. El pescado está sobre un papel en la mesa; el gato entra de perfil, se detiene, lo agarra y sale de puntillas.
 *   0,0–0,5  la mesa quieta, el pescado solo (se anuncia el blanco)
 *   0,5–2,0  entra caminando (los pasos salen de la distancia: no patina)
 *   2,0–2,35 se detiene frente al pescado (quietud antes del golpe)
 *   2,35     lo agarra: pose «robando», un saltito
 *   2,9–4,1  sale de puntillas, acelerando (`tenso`)
 *   4,1–5,0  el papel vacío
 */
export const MuestraGato: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const PASO = 120;
  const kIn = tramo(t, 0.5, 1.5, 'natural');
  const kOut = tramo(t, 2.9, 1.2, 'tenso');
  const robo = t >= 2.35;
  const xIn = mix(-260, 820, kIn);
  const xRobo = robo ? mix(900, 2300, kOut) : xIn;
  const camina = t > 0.5 && t < 2.0;
  const sale = t > 2.9;
  const paso = camina ? (xIn + 260) / PASO : sale ? (xRobo - 900) / (PASO * 1.15) : undefined;
  const salto = robo ? -Math.max(0, asienta(t, 2.35, 16, 9, 6)) : 0;
  return (
    <AbsoluteFill style={{ background: '#17110c' }}>
      <div style={{ position: 'absolute', left: 0, top: -120, width: 1920, height: 1080 }}>
        <TableroCorcho>
          {/* el corcho de siempre, detrás: el respiro pasa en el mundo del expediente */}
          <Pieza x={330} y={330} ancho={230} rot={-4} t={t} chinche={{ color: 'crema', dx: 6, dy: -150 }}>
            <FotoExpediente {...FOTOS.amat} ancho={230} pie="AMAT" />
          </Pieza>
          <Pieza x={1500} y={300} ancho={380} rot={2} t={t} chinche={{ color: 'ocre', dx: -160, dy: -100 }}>
            <Cartulina nombre={nombreCorto(persona('amat'))} cargo={cargoYAnos(persona('amat'))} ancho={380} />
          </Pieza>
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(16,10,6,.3)' }} />
        </TableroCorcho>
      </div>
      <Mesa />
      {/* el papel y el pescado */}
      <div style={{ position: 'absolute', left: 990 - 170, top: 790, width: 340, transform: 'rotate(-3deg) scaleY(0.42)', transformOrigin: '50% 50%', filter: 'drop-shadow(0 6px 5px rgba(0,0,0,.45))' }}>
        <Img src={compartido(RUTAS_EXPEDIENTE.cartulinaB)} style={{ width: '100%', display: 'block' }} />
      </div>
      {!robo ? <Pescado x={1000} y={915} ancho={210} rot={-4} /> : null}
      <Gato pose={robo ? 'robando' : 'perfil'} x={robo ? xRobo : xIn} y={935 + salto} alto={560} paso={paso} altoPaso={sale ? 20 : 13} />
      <Sfx nombre="hoja" en={2.35} fps={FPS} volumen={0.55} />
      <Sfx nombre="tic" en={2.0} fps={FPS} volumen={0.25} />
    </AbsoluteFill>
  );
};

/**
 * Muestra 18g · la sorpresa como corte: el corcho con el dato fuerte (la denuncia de Ulloa: más de 30 000 pesos al año,
 * según Ulloa), corte seco a la sorpresa del gato (1,4 s) y corte seco de vuelta. Es la excepción reservada del rojo vivo.
 */
export const MuestraSorpresa: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const vega = persona('vega'), den = relacion('ulloa', 'vega', 'denuncia');
  const cam = camaraCorcho(t, { x: 1110, y: 700, escala: 1.5 }, []);
  return (
    <AbsoluteFill style={{ background: '#17110c', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transformOrigin: '0 0', transform: cam.transform }}>
        <TableroCorcho>
          <Pieza x={1150} y={780} ancho={210} rot={-3} t={t} chinche={{ color: 'negra', dx: 4, dy: -138 }}>
            <FotoExpediente ancho={210} pie="VEGA" />
          </Pieza>
          <Pieza x={1500} y={800} ancho={380} rot={1.5} t={t} chinche={{ color: 'ocre', dx: -160, dy: -100 }}>
            <Cartulina nombre={nombreCorto(vega)} cargo={cargoYAnos(vega)} ancho={380} />
          </Pieza>
          <Flecha de={[740, 700]} a={[1035, 830]} tipo={den.tipo} texto={den.texto} en={0.15} dura={0.85} t={t} fps={FPS} ladoRotulo={1} curva={0.32} />
        </TableroCorcho>
      </div>
      <SorpresaGato t={t} en={1.9} dura={1.4} />
      <Sfx nombre="lapiz" en={0.15} fps={FPS} volumen={0.4} dura={0.9} />
      <Sfx nombre="golpe" en={1.9} fps={FPS} volumen={0.7} />
      <Sfx nombre="campana" en={1.9} fps={FPS} volumen={0.35} dura={1.3} />
    </AbsoluteFill>
  );
};
