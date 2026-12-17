import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame } from 'remotion';
import { TINTA } from '../../../tinta/estilo';
import { EfectosSh03, HUECO, ImagenSh03 } from '../ArbolSh03';
import { VarianteR7 } from '../planos/PlanosB11B12';
import { FPS } from '../retiempo';
import { MapaSonidoSh03 } from '../SfxV4';
import { tramo } from '../../../../direction/anim';
import { VARIANTE_V4E, VarianteSh03 } from '../variante';
import { FINAL_P2, FinalSh03 } from './FinalSh03';
import { MapaCorregidor } from './MapaCorregidor';
import { RotuloCajas } from './RotuloCajas';
import { Epilogo1812 } from './Epilogo1812';
import { SonidoParte2 } from './SonidoParte2';
import { MarcaAgua } from './MarcaAgua';
import { DURACION_PARTE1_S, DURACION_PARTE2_S, EXENTOS_P2_S, PARTE1, PARTE2, salidaDeV4, v4DeParte } from './tramos';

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
/** ronda 9: biblioteca, familia mi menor (recortes del 005: `musica_v3.json`) */
const TENSION = 'videos/005-la-plata-y-el-mercurio/musica/s00-m3.mp3'; // ep1-tension_v2 3,3–106,4 s
const CHACONA = 'videos/005-la-plata-y-el-mercurio/musica/s04-m3.mp3'; // ep1-recorrido_v1 82,9–167 s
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
 * MÚSICA DE LA PARTE 2 (segundos de la parte; palabras de `parte2.json`). Ronda 4 (2026-12-17): la voz se rearmó (N5); el respiro
 * presente pasa a la pausa de párrafo tras «provincia.» (22,1–23,0), el relevo a «Pero el corregidor cobraba incluso» (33,0), el
 * golpe a 75,45 y el tema entra con N3 («¿Y los corregidores?», 77,1), que ahora sigue al silencio del golpe. Lo de abajo es la
 * ronda 1–2, con sus segundos viejos:
 * - aprender-a-medir, bajo, desde el cuadro 0, por el gancho (N1); presente en el respiro tras «provincia» (32,9–33,9), como en la V4e.
 * - «sh03-dos-cuentas» queda alineada con la voz como en la V4e (su golpe en 58,57 s de la pista cae en el golpe de la voz, 87,71):
 *   sin la frase 9 su inicio caería en 29,14 s, dentro del respiro; entra leída desde 4,76 s de la pista, con el relevo de 3,2 s
 *   en «El corregidor cobraba incluso» (33,9–37,1). Su adelgazamiento llega al golpe y se retira en los 8 cuadros que terminan con
 *   «corregidor».
 * - EL SILENCIO del golpe (1,6 s, como en la V4e): nada.
 * - El tema del canal entra con N2 («Y aun así», 89,28) y su último ataque cae en el SELLO del final (102,68: «sin castigo»), no en
 *   «doce»: el final es el sello. Va a −24 dB bajo la voz, sube a −18 dB al terminar la voz (no a −15: el final es triste) y se apaga
 *   en el último segundo y medio.
 */
const MusicaParte2: React.FC = () => {
  const fin = DURACION_PARTE2_S;
  // golpe = fin de «corregidor.» del golpe (V4e 145,798 − 70,345); n2 = «¿Y» de N3; finVoz = fin de «castigo.»
  // ronda 5: golpe = V4e 145,798 − 77,885; n2 = «¿Y» de N6 (69,56); finVoz = fin de «castigo.»
  // ronda 6: todo lo que sigue a «Pero» corre 4,09 s antes (sin «Esa plata… el tesoro del rey»)
  const golpe = 63.823, finVoz = 75.11, sello = FINAL_P2.sello, n2 = 65.46;
  const relevo = 28.91;
  const respiro = 22.12; // pausa de párrafo tras «provincia.»: la música sube un momento
  return (
    <>
      {/* ronda 9 (Karma: «otras canciones… se siente vacío»): la tensión de la biblioteca hasta el relevo y la chacona del
          recorrido hasta el golpe, las dos en mi menor (correlación 0,99: el empalme no se oye como cambio de tono). Más arriba
          que antes: −36 LUFS, 20 dB bajo la voz (antes −40,4 y −37,7).
          Ronda 11 (Karma: «puedes subir la música un poco… como nuestras músicas son originales, no está mal presumir»): +3 dB a
          todo, −33 LUFS, 17 dB bajo la voz. Rompe a propósito la regla de 20–24 dB (CLAUDE §6), por pedido de Karma. */}
      {/* en dos tramos de la misma lectura: con una sola curva, el filtro de volumen que arma Remotion para ffmpeg pasaba de 100
          condiciones anidadas y la mezcla fallaba (ronda 11, render a 1080) */}
      <Pista nombre="música · ep1-tension_v2 (biblioteca)" src={TENSION} desde={0} hasta={relevo} pista={3}
        vol={(f) => interpolate(f, [0, 3], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
          * db(curva(f, [[0, 4], [respiro, 4], [respiro + 0.25, 7], [respiro + 0.6, 7], [respiro + 0.95, 4]]))} />
      <Pista nombre="música · ep1-tension_v2, salida" src={TENSION} desde={relevo} hasta={relevo + 3.2} pista={3 + relevo}
        vol={(f) => db(4) * sale(f, relevo, relevo + 3.2)} />
      <Pista nombre="música · ep1-recorrido_v1, chacona (biblioteca)" src={CHACONA} desde={relevo} hasta={golpe} pista={6}
        vol={(f) => db(2.4) * entra(f, relevo, relevo + 3.2) * sale(f, golpe - 8 / FPS, golpe)} />
      <Pista nombre="música · tema del canal" src={TEMA} desde={n2} hasta={fin} pista={n2 - sello + TEMA_ATAQUE_S}
        vol={(f) => db(curva(f, [[n2, -60], [n2 + 0.6, -21], [finVoz, -21], [finVoz + 0.5, -15], [fin - 1.5, -15], [fin, -60]]))} />
    </>
  );
};

/** La voz de las partes es MP3 a 128 kb/s a −16,0 LUFS medido: va sin ganancia (la V4e usaba +0,5 dB por su copia a 80 kb/s). */
export const ParteSh03: React.FC<{ parte: Parte }> = ({ parte }) => {
  const f = useCurrentFrame();
  const tramos = parte === 1 ? PARTE1 : PARTE2;
  const finS = parte === 1 ? DURACION_PARTE1_S : DURACION_PARTE2_S;
  const t = f / FPS;
  const f4 = v4DeParte(tramos, t) * FPS;
  return (
    <AbsoluteFill style={{ backgroundColor: TINTA.papel }}>
      <VarianteR7.Provider value={{ sinArco: parte === 1 }}>
        {/* ronda 1 de Karma sobre la parte 2 (2026-12-16): sin casitas, cinco ciudades en el mapa, «exentos por ley» en vez de R10 */}
        <VarianteSh03.Provider value={parte === 2 ? { sinPueblo: true, ciudades: true, exentos: tramo(t, EXENTOS_P2_S, 0.33, 'ligero'), pulido: true } : VARIANTE_V4E}>
          <ImagenSh03 f4={f4} />
          {/* los planos propios de la parte 2 van dentro de la variante: usan las mismas piezas (mapa, fondos, objetos) */}
          {parte === 2 ? <MapaCorregidor t={t} /> : null}
          {parte === 2 ? <RotuloCajas t={t} /> : null}
          {parte === 2 ? <FinalSh03 t={t} /> : null}
          {/* ronda 5: el 1812 en su propia etiqueta, después del sello */}
          {parte === 2 ? <Epilogo1812 t={t} /> : null}
        </VarianteSh03.Provider>
      </VarianteR7.Provider>
      {/* ronda 11: marca de agua del canal (la parte 1 todavía no) */}
      {parte === 2 ? <MarcaAgua /> : null}
      <Audio src={staticFile(VOZ[parte])} />
      {parte === 1 ? <MusicaParte1 /> : <MusicaParte2 />}
      {/* ronda 2: efectos y ambientes propios de la parte 2 (segundos de la parte, anclados a palabras de `parte2.json`) */}
      {parte === 2 ? <SonidoParte2 /> : null}
      <MapaSonidoSh03.Provider value={salidaDeV4(tramos, finS)}>
        <EfectosSh03 />
      </MapaSonidoSh03.Provider>
    </AbsoluteFill>
  );
};
