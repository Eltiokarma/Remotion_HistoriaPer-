import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { Sfx } from '../../../src/components/audio/Sfx';
import { TableroCorcho } from '../../../src/components/expediente/Corcho';
import { Pegado, Recorte } from '../../../src/components/expediente/Recorte';
import { clamp, tramo } from '../../../src/direction/anim';
import { fuente } from '../../../src/estilo/fuentes';
import { FPS } from '../../remotion/comun';
import { cargoYAnos, FOTOS, nombreCorto, persona } from './datos';

/**
 * Muestra 18e · recortes que levitan (DIRECCION_EXPEDIENTE §11) y la exageración. Echenique: el reparto lo da por
 * responsable con fuente («encabezó los intereses que buscaban beneficios ilícitos en la consolidación», Q, pp. 171,
 * 174; «impune», Q, p. 183): por eso, y solo por eso, se le pegan los lentes oscuros y la cadena de oro.
 *
 * Dos clases de recorte, para comparar: por programación (semitono y borde de tijera con un filtro SVG, sobre el
 * medallón y sobre el vale de ChatGPT del Ep. 3) y de Higgsfield (ya vienen en semitono con borde).
 *   0,3      entra el retrato (protagonista, el recorrido más largo)
 *   0,8–1,3  entran los objetos de la época, de a uno, con retrasos que se acortan
 *   1,3–2,6  todo levita apenas
 *   2,7      los lentes, de golpe; 3,05 la cadena
 *   3,4–3,9  los objetos se pegan en cascada; 3,95 el retrato
 *   4,1–5,0  quieto, con su ficha
 */
const ECH = FOTOS.echenique;
const A = 470; // ancho del retrato

export const MuestraRecortes: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const ech = persona('echenique');
  const kF = tramo(t, 4.1, 0.4, 'natural');
  return (
    <AbsoluteFill style={{ background: '#17110c' }}>
      <TableroCorcho>
        {/* el corcho se oscurece: los recortes son lo que se mira */}
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(16,10,6,.42)' }} />
        <Recorte id="r-vale" t={t} x={330} y={330} ancho={360} rot={-7} src="videos/003-la-deuda-defraudada/imagenes/chatgpt/obj-04-vale.png" tijera
          entra={0.8} desde={[-420, -40]} giroDesde={-14} pega={3.4} trama={6} tinta="#2b2118" />
        <Recorte id="r-bolsa" t={t} x={1500} y={300} ancho={330} rot={6} src="compartido/imagenes/expediente/recortes/bolsa-monedas.png" semitono={false} borde={0}
          entra={1.0} desde={[420, -60]} giroDesde={12} pega={3.52} />
        <Recorte id="r-manos" t={t} x={360} y={760} ancho={400} rot={4} src="compartido/imagenes/expediente/recortes/apreton-manos.png" semitono={false} borde={0}
          entra={1.15} desde={[-380, 220]} giroDesde={-10} pega={3.62} />
        <Recorte id="r-excl" t={t} x={1540} y={720} ancho={130} rot={-8} src="compartido/imagenes/expediente/recortes/exclamacion.png" semitono={false} borde={0}
          entra={1.27} desde={[300, 260]} giroDesde={16} pega={3.7} flota={9} />
        {/* el retrato: semitono por programación, cortado a tijera; encima, la exageración */}
        <Recorte id="r-eche" t={t} x={926} y={470} ancho={A} rot={-2} src={ECH.src} origen={ECH.origen} recorte={{ ...ECH.recorte, aspecto: 0.8 }} tijera trama={7} tinta="#231a12" borde={11}
          entra={0.3} desde={[0, 640]} giroDesde={6} pega={3.95} flota={7}
          encima={<>
            <Pegado src="compartido/imagenes/expediente/recortes/cadena-oro.png" t={t} en={3.05} padre={A} x={0.47} y={1.05} ancho={0.5} rot={-4} />
            <Pegado src="compartido/imagenes/expediente/recortes/lentes-oscuros.png" t={t} en={2.7} padre={A} x={0.43} y={0.33} ancho={0.52} rot={-5} />
          </>} />
      </TableroCorcho>
      {/* la ficha: quién es y su cargo (dato del reparto) */}
      <div style={{ position: 'absolute', left: 960, top: 930, transform: `translateX(-50%) translateY(${(1 - kF) * 16}px)`, opacity: clamp(kF * 2), whiteSpace: 'nowrap',
        background: 'rgba(36,26,19,.95)', borderLeft: '4px solid #b3261e', padding: '10px 22px 11px 18px', boxShadow: '0 10px 22px rgba(0,0,0,.4)' }}>
        <div style={{ fontFamily: fuente.imprenta, fontSize: 40, color: '#ede4d3', letterSpacing: '0.04em' }}>{nombreCorto(ech).toUpperCase()}</div>
        <div style={{ fontFamily: fuente.mono, fontSize: 24, color: '#c2a878', letterSpacing: '0.1em' }}>{cargoYAnos(ech, 1).toUpperCase()}</div>
      </div>
      <Sfx nombre="soplo" en={0.3} fps={FPS} volumen={0.3} />
      <Sfx nombre="hoja" en={0.8} fps={FPS} volumen={0.3} />
      <Sfx nombre="golpe" en={2.7} fps={FPS} volumen={0.6} />
      <Sfx nombre="monedas" en={3.05} fps={FPS} volumen={0.45} dura={0.8} />
      {[3.4, 3.52, 3.62, 3.7, 3.95].map((s) => <Sfx key={s} nombre="tic" en={s} fps={FPS} volumen={0.35} />)}
    </AbsoluteFill>
  );
};
