import { AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame } from 'remotion';
import { Atmosfera } from '../../../src/components/atmosfera/Atmosfera';
import { Sfx } from '../../../src/components/audio/Sfx';
import { Gato, type PoseGato } from '../../../src/components/expediente/Gato';
import { asienta, clamp, mix, tramo } from '../../../src/direction/anim';
import { delVideo } from '../../../src/estilo/recursos';
import { FPS } from '../../remotion/comun';

/**
 * Muestra 19a · relajar un tramo duro del Ep. 2 A1 (s05, «la bolsa de Londres»): el impago de 1826 y los bonos a 30 de
 * cada 100, con su voz y su música; en el respiro que sigue a la frase, el gato. No hay víctima en el plano: es el precio
 * de unos papeles en Londres (DIRECCION_EXPEDIENTE §4: nunca encima de una víctima ni de un dato de sufrimiento).
 *
 * El tramo del episodio está renderizado tal cual (`v002-saqueo-patriota-s05`, cuadros 1170–1499 de la escena, con
 * sonido) en `public/laboratorio/19-mascotas-en-el-video/ep2-s05-tramo.mp4`. La imagen se queda en el cuadro 1398
 * (46,60 s de la escena), justo antes de que la cámara arranque hacia la derecha (46,62 s): congelarla con la cámara ya en
 * marcha la frenaba en seco (medido: a los 46,87 s ya corría 10–20 px por cuadro). El sonido del episodio sigue hasta los
 * 46,87 s (la voz termina «que prometían» a los 46,82); desde ahí la música de la escena sigue sin cortes y la voz y la
 * imagen retoman juntas donde estaban. Así se mide lo que costaría en el episodio: el respiro alarga la escena 5,0 s.
 *
 *   A  0,00–7,27   episodio: «Ese año, según los diplomáticos peruanos, sus bonos llegaron a caer a treinta…»
 *   R  7,27–12,27  el respiro (cuadro quieto, música de la escena que sube)
 *        +0,00–0,45  quieto: la frase dura se asienta
 *        +0,45–1,05  el gato asoma por detrás del riel de la pizarra con las orejas abajo (gesto tierno: mantiene el tono)
 *        +1,35–2,10  suspira (se infla y se encoge)
 *        +2,30       mira de reojo (¿alguien lo ve?)
 *        +3,00       carita de inocente… con el pescado escondido detrás (la travesura chica: relaja)
 *        +3,90–4,50  se lo lleva de puntillas y se hunde detrás del riel
 *        +4,50–5,00  el riel vacío
 *   B 12,27–15,00  episodio: la cámara sale a la derecha, «Sin sueldo, esos diplomáticos…»
 */

const TRAMO = 'laboratorio/19-mascotas-en-el-video/ep2-s05-tramo.mp4';
const CONGELADO = 'laboratorio/19-mascotas-en-el-video/congelado-ep2-s05.png'; // cuadro CONGELA del tramo (ffmpeg)
const INICIO_TRAMO = 1170; // cuadro de la escena s05 en que empieza el MP4 del tramo
const DESDE = 10; // cuadro del tramo en que empieza la muestra (39,33 s; la voz entra a los 39,60)
const CONGELA = 228; // cuadro del tramo que se queda quieto (46,60 s de la escena)
const FIN_SONIDO_A = 236; // hasta dónde suena el tramo original (46,87 s): termina la palabra
export const A = CONGELA - DESDE; // 218 cuadros de imagen del episodio antes del respiro
const A_SONIDO = FIN_SONIDO_A - DESDE; // 226 cuadros de sonido original
export const RESPIRO = 150; // 5,0 s
export const TOTAL_19A = 450;

// la mezcla de la escena (MezclaEscena): música al 0,34, −15 dB bajo la voz
const NIVEL_MUSICA = 0.34;
const DUCK = Math.pow(10, -15 / 20);
const MUSICA_RESPIRO = 0.26; // en el respiro la música queda sola (DIRECCION_DE_VIDEO: protagonista solo si la voz calla)

// el riel de la pizarra (medido en el cuadro congelado): su canto de arriba está en y = 1022
const RIEL = 1022;
const X_GATO = 1650;
const ALTO_GATO = 330;
// contorno de papel: el ultramar del gato y el verde de la pizarra tienen casi el mismo brillo (ver INFORME)
const CONTORNO = 'drop-shadow(0 0 1.2px rgba(237,228,211,.95)) drop-shadow(0 0 1.2px rgba(237,228,211,.7)) brightness(0.93)';

const GatoDelRespiro: React.FC<{ h: number }> = ({ h }) => {
  // asoma (natural) y se hunde (tenso): el riel lo tapa
  const sube = tramo(h, 0.45, 0.6, 'natural');
  const baja = tramo(h, 3.9, 0.6, 'tenso');
  if (sube <= 0 || baja >= 1) return null;
  const pose: PoseGato = h < 2.3 ? 'orejas-abajo' : h < 3.0 ? 'reojo' : h < 3.9 ? 'pescado-escondido' : 'robando';
  const y = RIEL + 4 + (1 - sube) * ALTO_GATO * 0.95 + baja * ALTO_GATO * 1.05 - asienta(h, 1.05, 5, 10, 7);
  const x = X_GATO + baja * 70;
  // el suspiro: se infla (1,35–1,6) y se encoge (1,6–2,1); cada cambio de pose, un cuadro de anticipación
  const inspira = tramo(h, 1.35, 0.25, 'natural') * (1 - tramo(h, 1.6, 0.5, 'pesado'));
  const exhala = tramo(h, 1.6, 0.5, 'pesado') * (1 - tramo(h, 2.25, 0.1, 'natural'));
  const anticipa = [2.3, 3.0, 3.9].some((c) => h >= c - 1 / FPS && h < c) ? 0.96 : 1;
  const estira = h >= 3.0 && h < 3.9 ? 1 + asienta(h, 3.0, 0.035, 16, 8) : 1;
  const aplasta = (1 + 0.025 * inspira - 0.045 * exhala) * anticipa * estira;
  return (
    <div style={{ position: 'absolute', left: 0, top: 0, width: 1920, height: RIEL + 6, overflow: 'hidden' }}>
      <Gato pose={pose} x={x} y={y} alto={ALTO_GATO} aplasta={aplasta} filtro={CONTORNO} paso={baja > 0 ? baja * 3 : undefined} altoPaso={10} />
    </div>
  );
};

export const MuestraRespiro: React.FC = () => {
  const f = useCurrentFrame();
  const enRespiro = f >= A && f < A + RESPIRO;
  const h = (f - A) / FPS;
  // la voz y la imagen retoman juntas: el cuadro CONGELA vuelve en A + RESPIRO; la voz, 8 cuadros después (46,87 s)
  const RETOMA_VOZ = A + RESPIRO + (FIN_SONIDO_A - CONGELA);
  // nivel de la música propia (desde que termina el sonido original hasta el final): sale del nivel con voz, sube en el
  // respiro, baja un poco al retomar la imagen y se aparta cuando vuelve la voz (48,02 s de la escena)
  const vozEn = (RETOMA_VOZ - A_SONIDO) / FPS + (48.02 - 46.867);
  const volMusica = (g: number) => {
    const s = g / FPS;
    const base = NIVEL_MUSICA * DUCK;
    const sube = mix(base, MUSICA_RESPIRO, tramo(s, 0.15, 1.0, 'natural'));
    const baja = mix(sube, 0.14, tramo(s, 4.3, 1.0, 'natural'));
    const nivel = mix(baja, base, tramo(s, vozEn - 0.15, 0.15, 'natural'));
    const entra = clamp(g / 3); // tres cuadros de fundido con el sonido del tramo
    const sale = clamp((TOTAL_19A - A_SONIDO - g) / 9);
    return nivel * entra * sale;
  };
  return (
    <AbsoluteFill style={{ background: '#1c1b19' }}>
      {/* A: el episodio, con su mezcla original (la imagen hasta 46,60 s; el sonido hasta 46,87 s) */}
      <Sequence durationInFrames={A} name="A · episodio (s05, 39,33–46,60 s)">
        <OffthreadVideo src={staticFile(TRAMO)} startFrom={DESDE} muted />
      </Sequence>
      <Sequence durationInFrames={A_SONIDO} name="A · sonido original (39,33–46,87 s)" layout="none">
        <Audio src={staticFile(TRAMO)} startFrom={DESDE} volume={(g) => clamp((A_SONIDO - g) / 3)} />
      </Sequence>
      {/* el respiro: el cuadro 1398 quieto, con el grano del episodio vivo encima */}
      {enRespiro ? (
        <AbsoluteFill>
          <Img src={staticFile(CONGELADO)} style={{ width: 1920, height: 1080 }} />
          <GatoDelRespiro h={h} />
          <Atmosfera grano={0.1} vineta={0} />
        </AbsoluteFill>
      ) : null}
      {/* B: el episodio retoma en el mismo cuadro, sin su audio (la música y la voz siguen abajo, corridas 5 s) */}
      <Sequence from={A + RESPIRO} name="B · episodio (s05, 46,60–49,33 s)">
        <OffthreadVideo src={staticFile(TRAMO)} startFrom={CONGELA} muted />
      </Sequence>
      {/* la música de la escena sigue sin cortes desde 46,87 s; la voz retoma desde el mismo segundo */}
      <Sequence from={A_SONIDO} name="música de s05 (continúa)" layout="none">
        <Audio src={delVideo('002-saqueo-patriota', 'musica/s05-a1.mp3')} startFrom={INICIO_TRAMO + FIN_SONIDO_A} volume={volMusica} />
      </Sequence>
      <Sequence from={RETOMA_VOZ} name="voz de s05 (retoma)" layout="none">
        <Audio src={delVideo('002-saqueo-patriota', 'voz/s05.mp3')} startFrom={INICIO_TRAMO + FIN_SONIDO_A} volume={(g) => clamp((TOTAL_19A - RETOMA_VOZ - g) / 9)} />
      </Sequence>
      {/* los sonidos del gato: chicos, debajo de la música */}
      <Sequence from={A} layout="none" name="sonidos del gato">
        <Sfx nombre="soplo" en={1.6} fps={FPS} volumen={0.16} />
        <Sfx nombre="tic" en={2.3} fps={FPS} volumen={0.22} />
        <Sfx nombre="hoja" en={3.0} fps={FPS} volumen={0.22} />
        <Sfx nombre="tic" en={3.9} fps={FPS} volumen={0.18} />
      </Sequence>
    </AbsoluteFill>
  );
};
