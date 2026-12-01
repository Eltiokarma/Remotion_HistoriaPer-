import { AbsoluteFill, Audio, useCurrentFrame } from 'remotion';
import { Sfx } from '../../../src/components/audio/Sfx';
import { Cartulina, Chinche, Pieza, TableroCorcho, camaraCorcho } from '../../../src/components/expediente/Corcho';
import { Cuervo, type PoseCuervo } from '../../../src/components/expediente/Cuervo';
import { Flecha } from '../../../src/components/expediente/Flecha';
import { FotoExpediente } from '../../../src/components/expediente/Foto';
import { Gato, SorpresaGato, bocaDelGato, type PoseGato } from '../../../src/components/expediente/Gato';
import { asienta, clamp, mix, tramo } from '../../../src/direction/anim';
import { delVideo } from '../../../src/estilo/recursos';
import { FPS } from '../../remotion/comun';
import { cargoYAnos, nombreCorto, persona, relacion } from '../18-expediente/datos';

/**
 * Muestra 19b · las mascotas en el corcho (15 s), con el reparto del Ep. 2 (reparto.json, ESC 4 y ESC 6): La Fuente
 * acusa a Riva-Agüero de «dilapidación» (Q, p. 138, n. 27) y, según un diplomático francés, él mismo desvió al menos
 * 200 000 pesos como prefecto de Arequipa (Q, pp. 142-143, n. 36). Las mascotas no agregan datos: miran, tiran del hilo
 * y se sorprenden; cada dato sale del reparto con su fuente.
 *
 *   0,0–1,0   el corcho quieto; el cuervo ya está posado en su chinche, entre los dos (presencia: el corcho es su casa)
 *   1,0–1,9   la flecha de la denuncia, de La Fuente a Riva-Agüero, «DILAPIDACIÓN»
 *   2,4–4,2   el cuervo ladea la cabeza y mira al acusado (mantiene la coherencia: la sospecha sin burla)
 *   3,0–4,8   el gato cruza la mesa; del Estado cuelga un hilo rojo flojo
 *   5,1–7,3   el gato muerde el hilo y tira tres veces: «tirar del hilo». El hilo entre La Fuente y el Estado se tensa
 *   6,4       el cuervo gira hacia La Fuente
 *   7,4–8,3   sobre el hilo tenso se dibuja la flecha del dinero: ESTADO → LA FUENTE, «≥ 200 000 DESVIADOS»
 *   8,4–9,1   la cámara va a la cifra (motivo: es el dato) · quieto
 *   9,5–10,9  corte a la sorpresa del gato sobre ocre (DIRECCION_EXPEDIENTE §15: ocre en toda la serie); potencia la emoción: el acusador también
 *  10,9–12,2  vuelta: el gato suelta el hilo, se asusta y se va; la cámara se abre (solemne)
 *  12,2–12,8  el cuervo, con el tablero entero a la vista, abre las alas (salta en su chinche)
 *  13,4–15,0  el cuervo ladea la cabeza hacia la cámara · quieto
 */

export const TOTAL_19B = 450;
const M = 34; // marco del tablero: las piezas van en coordenadas del corcho (sin el marco)
const MESA = 952; // canto de la mesa (pantalla)
const PIES = 1004; // donde pisa el gato
const ALTO_GATO = 300;
const ALTO_CUERVO = 170;

// puntos en pantalla (mundo del tablero con el marco)
const CH_FUENTE: [number, number] = [1210, 652]; // chinche de abajo a la derecha de la cartulina de La Fuente (fuera del texto)
const CH_ESTADO: [number, number] = [1590, 742]; // chinche abajo a la izquierda de la cartulina del Estado (debajo del texto)
const PUNTA_CUERVO: [number, number] = [684, 362]; // la chinche donde se posa el cuervo
const SUELO_HILO: [number, number] = [1700, 996]; // donde descansa la punta suelta del hilo, sobre la mesa

const TIRONES = [5.4, 6.2, 7.0];
const COMBAS = [125, 82, 40, 5];

const Mesa: React.FC = () => (
  <div style={{ position: 'absolute', left: -40, top: MESA, width: 2000, height: 200, background: 'linear-gradient(180deg, #6a4627 0%, #4a2f19 30%, #2e1d10 100%)',
    boxShadow: '0 -6px 18px rgba(0,0,0,.45), inset 0 3px 0 rgba(255,214,160,.22)' }} />
);

/** Hilo con comba dada (no se anima solo): rojo de culpa, con sombra sobre el corcho. */
const HiloTenso: React.FC<{ de: [number, number]; a: [number, number]; comba: number; sombra?: boolean }> = ({ de, a, comba, sombra = true }) => {
  const mx = (de[0] + a[0]) / 2, my = (de[1] + a[1]) / 2 + comba;
  const d = `M${de[0]} ${de[1]} Q${mx} ${my} ${a[0]} ${a[1]}`;
  return (
    <svg width={1} height={1} style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }}>
      {sombra ? <path d={d} transform="translate(4 7)" fill="none" stroke="rgba(0,0,0,.35)" strokeWidth={4.5} strokeLinecap="round" /> : null}
      <path d={d} fill="none" stroke="#a32a20" strokeWidth={4} strokeLinecap="round" />
      <path d={d} fill="none" stroke="rgba(255,255,255,.22)" strokeWidth={1.2} strokeDasharray="3 5" strokeLinecap="round" />
    </svg>
  );
};

export const MuestraCorchoMascotas: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const riva = persona('riva_aguero'), fuente = persona('la_fuente'), estado = persona('estado');
  const denuncia = relacion('la_fuente', 'riva_aguero', 'denuncia');
  const desvio = relacion('estado', 'la_fuente', 'dinero');
  const CIFRA = { x: 1258, y: 640 }; // la cámara no pasa del borde del tablero: a ×1,45 ve 1324 px de ancho
  const cam = camaraCorcho(t, { x: 960, y: 540, escala: 1 }, [
    { en: 8.4, dura: 0.7, x: CIFRA.x, y: CIFRA.y, escala: 1.45, peso: 'pesado' },
    { en: 11.0, dura: 1.2, x: 960, y: 540, escala: 1, peso: 'solemne' },
  ]);

  // --- el gato: entra caminando, muerde, tira tres veces, se asusta y se va
  const kEntra = tramo(t, 3.0, 1.8, 'natural');
  const kSale = tramo(t, 11.5, 1.1, 'tenso');
  const tirado = TIRONES.reduce((n, c) => n + tramo(t, c, 0.14, 'tenso'), 0); // 0–3: cuánto hilo recogió
  const xGato = t < 11.5 ? mix(-160, 1380, kEntra) - tirado * 14 : mix(1380 - 42, 2150, kSale);
  const muerde = t >= 5.1 && t < 10.9;
  const poseGato: PoseGato = t < 5.1 ? 'perfil' : muerde ? 'tira-hilo' : t < 11.5 ? 'sorprendido' : 'perfil';
  const tiron = TIRONES.reduce((g, c) => g + (t >= c ? -7 * tramo(t, c, 0.12, 'tenso') * (1 - tramo(t, c + 0.12, 0.35, 'natural') * 0.7) : 0), 0);
  const giroGato = muerde ? Math.max(-9, tiron) : 0;
  const caminando = (t > 3.0 && t < 4.8) || t > 11.5;
  const paso = !caminando ? undefined : t < 11.5 ? (xGato + 160) / 115 : (xGato - 1338) / 130;
  const susto = t >= 10.9 && t < 11.5 ? -asienta(t, 10.9, 18, 14, 7) : 0;
  const boca = bocaDelGato(xGato, PIES, ALTO_GATO);

  // --- el hilo: del Estado cuelga flojo hasta la mesa; el gato lo muerde y cada tirón tensa el tramo La Fuente–Estado
  const comba = TIRONES.reduce((c, ti, i) => mix(c, COMBAS[i + 1], tramo(t, ti, 0.18, 'tenso')), COMBAS[0]) + (t > 7.0 ? asienta(t, 7.18, 5, 13, 6) : 0);
  const finHilo: [number, number] = muerde ? boca : t < 5.1 ? SUELO_HILO : [mix(boca[0], SUELO_HILO[0] - 260, tramo(t, 10.9, 0.5, 'tenso')), mix(boca[1], PIES - 8, tramo(t, 10.9, 0.5, 'tenso'))];
  const combaSuelta = muerde ? 18 : 60;

  // --- el cuervo: posado entre los dos; mira al acusado, gira a La Fuente, abre las alas, mira a cámara
  const poseCuervo: PoseCuervo = t < 2.4 ? 'chinche-frente' : t < 6.4 ? 'ladeado' : t < 12.2 ? 'chinche-perfil' : t < 12.8 ? 'alas' : t < 13.4 ? 'chinche-frente' : 'ladeado';
  const volteaCuervo = t >= 2.4 && t < 6.4; // ladeado mira a la derecha en la hoja: para mirar a Riva-Agüero se voltea
  const saltoCuervo = t >= 12.2 && t < 12.8 ? Math.max(0, 22 * Math.sin(((t - 12.2) / 0.6) * Math.PI)) : 0;
  const giroCuervo = asienta(t, 2.4, 4, 14, 8) + asienta(t, 13.4, 3, 14, 8);

  return (
    <AbsoluteFill style={{ background: '#17110c', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transformOrigin: '0 0', transform: cam.transform }}>
        <TableroCorcho>
          <Pieza x={300} y={250} ancho={210} rot={-3} t={t} chinche={{ color: 'crema', dx: 4, dy: -140 }}>
            <FotoExpediente src="videos/003-la-deuda-defraudada/imagenes/retratos/medallon-riva-aguero.png" origen={[2048, 2048]} recorte={{ cx: 0.52, cy: 0.42, ancho: 0.5 }}
              ancho={210} pie="RIVA-AGÜERO" />
          </Pieza>
          <Pieza x={330} y={545} ancho={360} rot={2} t={t} chinche={{ color: 'ocre', dx: -150, dy: -95 }}>
            <Cartulina nombre={nombreCorto(riva)} cargo={cargoYAnos(riva)} ancho={360} />
          </Pieza>
          <Pieza x={1000} y={240} ancho={210} rot={2.5} t={t} chinche={{ color: 'negra', dx: -2, dy: -140 }}>
            <FotoExpediente src="videos/003-la-deuda-defraudada/imagenes/retratos/medallon-la-fuente-1825.png" origen={[2048, 2048]} recorte={{ cx: 0.5, cy: 0.42, ancho: 0.5 }}
              ancho={210} pie="LA FUENTE" />
          </Pieza>
          <Pieza x={1020} y={540} ancho={360} rot={-1.5} t={t} chinche={{ color: 'verde', dx: CH_FUENTE[0] - M - 1020, dy: CH_FUENTE[1] - M - 540 }}>
            <Cartulina nombre={nombreCorto(fuente)} cargo={cargoYAnos(fuente, 1)} ancho={360} variante="b" />
          </Pieza>
          <Pieza x={1700} y={640} ancho={330} rot={1.5} t={t} chinche={null}>
            <Cartulina nombre={nombreCorto(estado)} cargo="el erario" ancho={330} />
          </Pieza>
          {/* la denuncia (ESC 4, C3: la acusación va con flecha) */}
          <Flecha de={[838, 532]} a={[522, 532]} tipo={denuncia.tipo} texto={denuncia.texto} en={1.0} dura={0.9} t={t} fps={FPS} ladoRotulo={1} curva={0.16} />
          {/* el dinero: se dibuja sobre el hilo ya tenso (ESC 6) */}
          <Flecha de={[CH_ESTADO[0] - M - 26, CH_ESTADO[1] - M + 14]} a={[CH_FUENTE[0] - M + 30, CH_FUENTE[1] - M + 8]} tipo={desvio.tipo} texto={desvio.texto}
            en={7.4} dura={0.9} t={t} fps={FPS} ladoRotulo={1} curva={0.06} />
        </TableroCorcho>
        {/* los hilos: el tramo que se tensa y el tramo que cuelga hasta el gato */}
        <HiloTenso de={CH_FUENTE} a={CH_ESTADO} comba={comba} />
        <Mesa />
        <HiloTenso de={CH_ESTADO} a={finHilo} comba={combaSuelta} sombra={false} />
        <Chinche x={CH_ESTADO[0]} y={CH_ESTADO[1]} color="crema" t={t} />
        <Cuervo pose={poseCuervo} x={PUNTA_CUERVO[0]} y={PUNTA_CUERVO[1]} alto={ALTO_CUERVO} enChinche voltea={volteaCuervo} salto={saltoCuervo} giro={giroCuervo} />
        <Gato pose={poseGato} x={xGato} y={PIES + susto} alto={ALTO_GATO} paso={paso} altoPaso={10} giro={giroGato} />
      </div>
      <SorpresaGato t={t} en={9.5} dura={1.4} fondo="ocre" />
      {/* música de fondo: la de la ESC 4 del Ep. 2 A1 (provisional), baja; se aparta en la sorpresa */}
      <Audio src={delVideo('002-saqueo-patriota', 'musica/s04-a1.mp3')}
        volume={(f) => {
          const s = f / FPS;
          const sorpresa = s >= 9.5 && s < 10.9 ? 0.35 : 1;
          return 0.24 * clamp(s / 0.6) * clamp((TOTAL_19B / FPS - s) / 0.5) * sorpresa;
        }} />
      <Sfx nombre="lapiz" en={1.0} fps={FPS} volumen={0.45} dura={0.9} />
      <Sfx nombre="tic" en={2.4} fps={FPS} volumen={0.3} />
      {TIRONES.map((c) => <Sfx key={c} nombre="hoja" en={c} fps={FPS} volumen={0.32} />)}
      <Sfx nombre="tic" en={6.4} fps={FPS} volumen={0.28} />
      <Sfx nombre="lapiz" en={7.4} fps={FPS} volumen={0.45} dura={0.9} />
      <Sfx nombre="monedas" en={8.25} fps={FPS} volumen={0.3} />
      <Sfx nombre="golpe" en={9.5} fps={FPS} volumen={0.7} />
      <Sfx nombre="campana" en={9.5} fps={FPS} volumen={0.35} dura={1.3} />
      <Sfx nombre="soplo" en={10.9} fps={FPS} volumen={0.25} />
      <Sfx nombre="soplo" en={12.2} fps={FPS} volumen={0.22} />
      <Sfx nombre="tic" en={13.4} fps={FPS} volumen={0.25} />
    </AbsoluteFill>
  );
};
