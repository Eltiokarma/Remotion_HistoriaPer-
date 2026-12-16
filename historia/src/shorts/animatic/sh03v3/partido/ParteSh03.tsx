import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame } from 'remotion';
import { TINTA } from '../../../tinta/estilo';
import { EfectosSh03, HUECO, ImagenSh03 } from '../ArbolSh03';
import { VarianteR7 } from '../planos/PlanosB11B12';
import { FPS } from '../retiempo';
import { MapaSonidoSh03 } from '../SfxV4';
import { DURACION_PARTE1_S, DURACION_PARTE2_S, PARTE1, PARTE2, salidaDeV4, v4DeParte } from './tramos';

/**
 * sh03 partido en dos (2026-12-16): dos shorts que se sostienen solos, armados con la imagen y los efectos de la V4e
 * (`tramos.ts`), su voz propia y su música propia. Guiones: `videos/shorts/ep1/sh03/partido/guiones.md`.
 */
export type Parte = 1 | 2;
export const DURACION_PARTE: Record<Parte, number> = {
  1: Math.round(DURACION_PARTE1_S * FPS),
  2: Math.round(DURACION_PARTE2_S * FPS),
};

const VOZ: Record<Parte, string> = { 1: 'shorts/ep1/sh03/partido/parte1_voz.mp3', 2: 'shorts/ep1/sh03/partido/parte2_voz.mp3' };
const APRENDER = 'videos/001-el-hombre/musica/s05-aprender-a-medir.mp3';
const CAMA = 'videos/001-el-hombre/musica/s06-puente.mp3';
const TEMA = 'videos/001-el-hombre/musica/s07-tema.mp3';
/** el último ataque del tema del canal, medido en su pista (PlanosB11B12) */
const TEMA_ATAQUE_S = 15.42;

const c = (s: number) => Math.round(s * FPS);
const db = (x: number) => (x <= -60 ? 0 : Math.pow(10, x / 20));
const curva = (f: number, puntos: [number, number][]) =>
  interpolate(f, puntos.map((p) => c(p[0])), puntos.map((p) => p[1]), { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
/** potencia constante: la que entra sube con seno, la que sale baja con coseno */
const entra = (f: number, a: number, b: number) => Math.sin((Math.PI / 2) * interpolate(f, [c(a), c(b)], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));
const sale = (f: number, a: number, b: number) => Math.cos((Math.PI / 2) * interpolate(f, [c(a), c(b)], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));

const BAJO = -20.6; // como la V4e
const PRESENTE = -15.6;
const SUNO = HUECO.db; // −22 dB

/** Una pista que suena de `desde` a `hasta` (segundos de la parte), leída desde `pista` s de su archivo, con su curva de volumen. */
const Pista: React.FC<{ src: string; desde: number; hasta: number; pista: number; vol: (f: number) => number; nombre: string }> = ({ src, desde, hasta, pista, vol, nombre }) => (
  <Sequence from={c(desde)} durationInFrames={c(hasta) - c(desde)} layout="none" name={nombre}>
    <Audio src={staticFile(src)} trimBefore={c(pista)} volume={(fl) => vol(fl + c(desde))} />
  </Sequence>
);

/**
 * MÚSICA DE LA PARTE 1 (segundos de la parte; palabras de `parte1.json`).
 * - aprender-a-medir (la temporal de la V4e, bajo) desde el cuadro 0; presente en el respiro tras «abajo» (17,4–19,0) y tras
 *   «España» (22,8–24,1), como en la V4e.
 * - Se cruza con «sh03-sillón-vacío» en la pausa tras «prohibirlos» (53,8–55,6: termina en «La venta»).
 * - El sillón vacío se cruza con la cama (s06-puente) donde la V4e (su R1, «Antes ya había comprado un título»): 72,8–74,0.
 * - EL SILENCIO de la parte 1 (guion, regla 11): la cama se retira desde «Pero nunca se sentó» (78,8) y calla al terminar «al Perú»
 *   (87,68: 8 cuadros de salida). 1,8 s sin música, con el barco quieto en la bahía.
 * - El tema del canal entra con «¿Era corrupto?» (89,48) y su último ataque cae en «pesos» (101,86), como en la V4e; sube a −15 dB
 *   cuando la voz termina y se apaga en los últimos 12 cuadros.
 */
const MusicaParte1: React.FC = () => {
  const fin = DURACION_PARTE1_S;
  const pesos = 101.86, finVoz = 102.3, era = 89.48, peru = 87.68;
  const tema0 = era - 0.1;
  return (
    <>
      <Pista nombre="música · aprender-a-medir" src={APRENDER} desde={0} hasta={55.6} pista={14 / FPS}
        vol={(f) => interpolate(f, [0, 3], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
          * db(curva(f, [[0, BAJO], [17.45, BAJO], [17.95, PRESENTE], [18.6, PRESENTE], [19.05, BAJO], [22.8, BAJO], [23.15, PRESENTE], [23.7, PRESENTE], [24.1, BAJO]]))
          * sale(f, 53.8, 55.6)} />
      <Pista nombre="música · sh03-sillon-vacio_v1 (Suno)" src={HUECO.sillonVacio} desde={53.8} hasta={74.0} pista={0.8}
        vol={(f) => db(SUNO) * entra(f, 53.8, 55.6) * sale(f, 72.8, 74.0)} />
      <Pista nombre="música · cama s06-puente" src={CAMA} desde={72.8} hasta={peru} pista={14 / FPS}
        vol={(f) => db(curva(f, [[72.8, -60], [73.4, -19.5], [78.8, -19.5], [87.4, -26]])) * sale(f, peru - 8 / FPS, peru)} />
      <Pista nombre="música · tema del canal" src={TEMA} desde={tema0} hasta={fin} pista={tema0 - pesos + TEMA_ATAQUE_S}
        vol={(f) => db(curva(f, [[tema0, -40], [tema0 + 0.6, -24], [finVoz, -24], [finVoz + 0.4, -15], [fin - 0.4, -15], [fin, -60]]))} />
    </>
  );
};

/**
 * MÚSICA DE LA PARTE 2 (segundos de la parte; palabras de `parte2.json`).
 * - aprender-a-medir, bajo, desde el cuadro 0, por el gancho (N1) y hasta la frase 9; presente en el respiro tras «provincia»
 *   (32,9–33,9: la subida sin cadencia del puente, más corta, como pedía el guion de la V4e).
 * - «sh03-dos-cuentas» entra con el mismo relevo de 3,2 s que en la V4e (38,2–41,4) y queda alineada con la voz como en la V4e
 *   desde «El corregidor cobraba incluso»: su adelgazamiento (ya hecho en el MP3) llega al golpe y se retira en los 8 cuadros que
 *   terminan con «corregidor» (96,73).
 * - EL SILENCIO del golpe (1,6 s, como en la V4e): nada.
 * - El tema del canal entra con N2 («Y aun así», 98,3) con 18 cuadros, ya lleno, y su último ataque cae en «doce» (102,15); sube a
 *   −15 dB al terminar la voz y se apaga en los últimos 12 cuadros.
 */
const MusicaParte2: React.FC = () => {
  const fin = DURACION_PARTE2_S;
  const golpe = 96.732, finVoz = 102.64, doce = 102.15, n2 = 98.3;
  const dosCuentas0 = golpe - 58.57; // la pista queda con la voz como en la V4e (su 0 en el relevo; el golpe en 58,57 s)
  return (
    <>
      <Pista nombre="música · aprender-a-medir" src={APRENDER} desde={0} hasta={41.4} pista={14 / FPS}
        vol={(f) => interpolate(f, [0, 3], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
          * db(curva(f, [[0, BAJO], [32.9, BAJO], [33.2, PRESENTE], [33.5, PRESENTE], [33.9, BAJO]]))
          * sale(f, dosCuentas0, dosCuentas0 + 3.2)} />
      <Pista nombre="música · sh03-dos-cuentas_v1 (Suno)" src={HUECO.dosCuentas} desde={dosCuentas0} hasta={golpe} pista={0}
        vol={(f) => db(SUNO) * entra(f, dosCuentas0, dosCuentas0 + 3.2) * sale(f, golpe - 8 / FPS, golpe)} />
      <Pista nombre="música · tema del canal" src={TEMA} desde={n2} hasta={fin} pista={n2 - doce + TEMA_ATAQUE_S}
        vol={(f) => db(curva(f, [[n2, -60], [n2 + 0.6, -24], [finVoz, -24], [finVoz + 0.4, -15], [fin - 0.4, -15], [fin, -60]]))} />
    </>
  );
};

/** La voz de las partes es MP3 a 128 kb/s a −16,0 LUFS medido: va sin ganancia (la V4e usaba +0,5 dB por su copia a 80 kb/s). */
export const ParteSh03: React.FC<{ parte: Parte }> = ({ parte }) => {
  const f = useCurrentFrame();
  const tramos = parte === 1 ? PARTE1 : PARTE2;
  const finS = parte === 1 ? DURACION_PARTE1_S : DURACION_PARTE2_S;
  const f4 = v4DeParte(tramos, f / FPS) * FPS;
  return (
    <AbsoluteFill style={{ backgroundColor: TINTA.papel }}>
      <VarianteR7.Provider value={{ sinArco: parte === 1 }}>
        <ImagenSh03 f4={f4} />
      </VarianteR7.Provider>
      <Audio src={staticFile(VOZ[parte])} />
      {parte === 1 ? <MusicaParte1 /> : <MusicaParte2 />}
      <MapaSonidoSh03.Provider value={salidaDeV4(tramos, finS)}>
        <EfectosSh03 />
      </MapaSonidoSh03.Provider>
    </AbsoluteFill>
  );
};
