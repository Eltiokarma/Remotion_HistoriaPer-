import { AbsoluteFill, Img, staticFile, useCurrentFrame } from 'remotion';
import { Sfx } from '../../../src/components/audio/Sfx';
import { Cartulina, Chinche, Hilo, Pieza, TableroCorcho, camaraCorcho } from '../../../src/components/expediente/Corcho';
import { Flecha } from '../../../src/components/expediente/Flecha';
import { FotoExpediente } from '../../../src/components/expediente/Foto';
import { clamp, mix, tramo } from '../../../src/direction/anim';
import { fuente } from '../../../src/estilo/fuentes';
import { FPS } from '../../remotion/comun';
import { cargoYAnos, FOTOS, nombreCorto, persona, relacion } from './datos';

/**
 * Muestra 18a · el corcho (8 s). Subconjunto del Ep. 1 sacado de reparto.json: Amat, Ulloa, Huancavelica y la pieza
 * nueva, Vega. Beats:
 *   0,0–0,8  el tablero quieto (cámara quieta: se mira el corcho)
 *   0,8–1,3  cae la pieza de Vega; 1,32 la chinche la clava
 *   1,6–2,6  el hilo rojo se tiende de Vega a Huancavelica (culpa: une al implicado con el lugar)
 *   2,8–4,0  la cámara entra en la foto de Huancavelica (motivo: ir a la pieza); la foto se vuelve la escena
 *   4,0–5,3  la escena aparte (aquí iría la Mesa o el mapa)
 *   5,3–6,3  vuelta al corcho (motivo: volver con lo explicado)
 *   6,4–7,4  la flecha de denuncia de Ulloa a Vega, con su rótulo
 *   7,4–8,0  quieto: el tablero creció una pieza y una flecha
 */

// el mundo es el tablero: 1920 × 1080 con un marco de 34 px; las piezas van en coordenadas del corcho (sin el marco)
const M = 34;
const HUANCA = { x: 1440, y: 330, ancho: 500, aspecto: 16 / 9 };
const BORDE = HUANCA.ancho * 0.06; // instantánea sin pie (el clip, a ×4, cruzaba la escena como rayas)
const VW = HUANCA.ancho - 2 * BORDE;
const VH = VW / HUANCA.aspecto;
// centro de la ventana de la foto en el mundo (la pieza se centra en x, y con su alto total)
const ALTO_PIEZA = VH + BORDE + HUANCA.ancho * 0.14;
const VENTANA = { x: M + HUANCA.x, y: M + HUANCA.y - ALTO_PIEZA / 2 + BORDE + VH / 2 };
const ESC_DENTRO = 1920 / VW;

export const MuestraCorcho: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const amat = persona('amat'), ulloa = persona('ulloa'), vega = persona('vega');
  const denuncia = relacion('ulloa', 'vega', 'denuncia');
  const soborno = relacion('ulloa', 'amat', 'dinero');
  const cam = camaraCorcho(t, { x: 960, y: 540, escala: 1 }, [
    { en: 2.8, dura: 1.2, x: VENTANA.x, y: VENTANA.y, escala: ESC_DENTRO, peso: 'pesado' },
    { en: 5.3, dura: 1.0, x: 960, y: 540, escala: 1, peso: 'solemne' },
  ]);
  // la foto se vuelve la escena: al llegar, la imagen limpia reemplaza a la foto (sin marco, sin velo) y empuja apenas
  const kDentro = tramo(t, 3.85, 0.25, 'natural') * (1 - tramo(t, 5.3, 0.22, 'natural'));
  const empuje = mix(1, 1.045, tramo(t, 3.9, 1.6, 'natural'));
  const kRot = tramo(t, 4.25, 0.32, 'tenso') * (1 - tramo(t, 5.1, 0.2, 'natural'));
  return (
    <AbsoluteFill style={{ background: '#17110c', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transformOrigin: '0 0', transform: cam.transform }}>
        <TableroCorcho>
          {/* lo que ya estaba: Amat y Ulloa con sus fichas, y la flecha del soborno que no se pagó (punteada) */}
          <Pieza x={280} y={290} ancho={230} rot={-4} t={t} chinche={{ color: 'crema', dx: 6, dy: -150 }}>
            <FotoExpediente {...FOTOS.amat} ancho={230} pie="AMAT" />
          </Pieza>
          <Pieza x={300} y={585} ancho={360} rot={2} t={t} chinche={{ color: 'ocre', dx: -150, dy: -95 }}>
            <Cartulina nombre={nombreCorto(amat)} cargo={cargoYAnos(amat)} ancho={360} />
          </Pieza>
          <Pieza x={890} y={260} ancho={230} rot={3} t={t} chinche={{ color: 'azul', dx: -4, dy: -150 }}>
            <FotoExpediente {...FOTOS.ulloa} ancho={230} pie="ULLOA" />
          </Pieza>
          <Pieza x={880} y={560} ancho={360} rot={-2} t={t} chinche={{ color: 'verde', dx: 150, dy: -95 }}>
            <Cartulina nombre={nombreCorto(ulloa)} cargo={cargoYAnos(ulloa, 1)} ancho={360} variante="b" />
          </Pieza>
          <Pieza x={HUANCA.x} y={HUANCA.y} ancho={HUANCA.ancho} t={t} chinche={{ color: 'crema', dx: 0, dy: -ALTO_PIEZA / 2 + 20 }}>
            <FotoExpediente src="videos/001-el-hombre/imagenes/higgsfield/bg-huancavelica.png" origen={[1920, 1086]} recorte={{ cx: 0.5, cy: 543 / 1920, ancho: 1 }}
              ancho={HUANCA.ancho} aspecto={HUANCA.aspecto} estilo="instantanea" sepia={0.35} />
          </Pieza>
          <Flecha de={[765, 225]} a={[410, 225]} tipo={soborno.tipo} texto={soborno.texto} estado="no_paso" en={-1} t={t} fps={FPS} ladoRotulo={-1} curva={0.1} />
          {/* la pieza nueva: Vega (sin retrato conocido: silueta sin rasgos) */}
          <Pieza x={1150} y={780} ancho={210} rot={-3} cae={1.3} t={t} chinche={{ color: 'negra', dx: 4, dy: -138 }}>
            <FotoExpediente ancho={210} pie="VEGA" />
          </Pieza>
          <Pieza x={1500} y={800} ancho={380} rot={1.5} cae={1.45} t={t} chinche={{ color: 'ocre', dx: -160, dy: -100 }}>
            <Cartulina nombre={nombreCorto(vega)} cargo={cargoYAnos(vega)} ancho={380} />
          </Pieza>
          {/* el hilo rojo: de la chinche de Vega a una chinche al pie de Huancavelica */}
          <Chinche x={1440} y={505} color="negra" clava={1.75} t={t} />
          <Hilo de={[1154, 642]} a={[1440, 505]} en={1.75} dura={0.85} t={t} />
          {/* al volver: la denuncia de Ulloa contra Vega, con su rótulo */}
          <Flecha de={[740, 700]} a={[1035, 830]} tipo={denuncia.tipo} texto={denuncia.texto} en={6.4} dura={0.85} t={t} fps={FPS} ladoRotulo={1} curva={0.32} />
        </TableroCorcho>
      </div>
      {/* la escena aparte: la misma imagen, ya sin marco de foto */}
      {kDentro > 0 ? (
        <AbsoluteFill style={{ opacity: kDentro }}>
          <Img src={staticFile('videos/001-el-hombre/imagenes/higgsfield/bg-huancavelica.png')} style={{ width: 1920, height: 1086, position: 'absolute', top: -3, transform: `scale(${empuje})`, transformOrigin: '55% 50%' }} />
          <div style={{ position: 'absolute', left: 110, bottom: 120, opacity: clamp(kRot * 3), transform: `translateY(${(1 - kRot) * -22}px)` }}>
            <div style={{ background: 'rgba(36,26,19,.94)', borderLeft: '4px solid #b3261e', padding: '12px 22px 13px 18px', boxShadow: '0 10px 22px rgba(0,0,0,.35)' }}>
              <div style={{ fontFamily: fuente.imprenta, fontSize: 46, color: '#ede4d3', letterSpacing: '0.04em' }}>HUANCAVELICA</div>
              <div style={{ fontFamily: fuente.mono, fontSize: 24, color: '#c2a878', letterSpacing: '0.12em', marginTop: 4 }}>{cargoYAnos(vega).toUpperCase()}</div>
            </div>
          </div>
        </AbsoluteFill>
      ) : null}
      <Sfx nombre="hoja" en={1.3} fps={FPS} volumen={0.5} />
      <Sfx nombre="tic" en={1.42} fps={FPS} volumen={0.6} />
      <Sfx nombre="tic" en={1.75} fps={FPS} volumen={0.45} />
      <Sfx nombre="soplo" en={2.85} fps={FPS} volumen={0.35} />
      <Sfx nombre="soplo" en={5.3} fps={FPS} volumen={0.3} />
      <Sfx nombre="lapiz" en={6.4} fps={FPS} volumen={0.5} dura={0.9} />
      <Sfx nombre="tic" en={7.25} fps={FPS} volumen={0.5} />
    </AbsoluteFill>
  );
};
