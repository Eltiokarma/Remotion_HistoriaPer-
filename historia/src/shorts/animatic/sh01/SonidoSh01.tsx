/**
 * sh01 · SONIDO (METODO_SHORTS §2·P5, 2026-12-17): música de la biblioteca, atmósfera, efectos y el único silencio.
 * Todo se escribe en SEGUNDOS ESTIMADOS (los de los planos, `tiempos.json`) y pasa a segundos reales con `aReal`: cuando llegue la
 * voz y se llene `FRASES_VOZ`, la música, los ambientes y los efectos se van con su frase sin tocar este archivo.
 *
 * NO HAY VOZ (Karma, 17-dic: sin voz nueva ni créditos). Los niveles están puestos PARA LA VOZ que vendrá a −16 LUFS, no para
 * que el animatic suene lleno: la música queda a ~−34 LUFS (18 dB bajo la voz) y se oye baja a propósito.
 *
 * MÚSICA (familia mi menor del 005, como sh03 parte 2 en su ronda 9; `musica/BIBLIOTECA.md`):
 * | tramo | pista | de–a (s est.) | estado |
 * | A–B: ancla, mina, rey, cuentas | ep1-tension_v2 (`005/s00-m3`, desde 3 s) | 0–53,6 | bajo; presente en los respiros tras la promesa (18,8–20,0), tras «imperio» (31,9–32,9) y tras las cuentas (46,0–47,0) |
 * | C–D: el desorden, la cifra, las barras | ep1-recorrido_v1, chacona (`005/s04-m3`, desde 6 s) | 51,6–100,6 | relevo de 2 s con «En lugar de las cuentas»; presente tras la grilla (77,4–78,9) y tras la cita (95,0–96,0); se retira en 8 cuadros al terminar «la plata» |
 * | silencio del golpe | — | 100,6–102,2 | nada: ni música, ni ambiente, ni efecto |
 * | E: qué les pasó (puente) | ep1-tension_v2, otro tramo de la pista (desde 70 s) | 102,1–106,5 | bajo, entra con «¿Y alguna vez…?» y cede al tema |
 * | E: final | tema del canal (`001/s07-tema`) | 104,2–fin | su último ataque (15,42 s de la pista) cae en el sello (119,66); sube al terminar la voz y se apaga en 1,5 s |
 * El tema no alcanza a cubrir 17,5 s antes de su ataque (la pista lo tiene a 15,4 s): por eso el puente de la tensión.
 *
 * ATMÓSFERA (~25 dB bajo la voz: los archivos están a −30,4 LUFS; ×0,29 ≈ −11 dB): viento de la puna en el mapa que llega a
 * Huancavelica y en el cerro; el tono del salón en el despacho y en la mesa; el interior de la mina con la gota. El salón se retira
 * antes del golpe para que el silencio sea limpio, y antes del sello.
 *
 * EFECTOS: uno por acción visible, bajos (de acompañamiento), nunca sobre la cifra. Volumen elegido por el pico del archivo para
 * caer entre −29 y −37 dBFS (`leccion_sh01.md`, medido después del render).
 */
import { Audio, interpolate, Sequence, staticFile } from 'remotion';
import { Sfx } from '../../../components/audio/Sfx';
import { ambiente } from '../../../estilo/recursos';
import { aReal, CARTEL_S, DURACION_S, FPS, SELLO_S } from './tiempos';

const TENSION = 'videos/005-la-plata-y-el-mercurio/musica/s00-m3.mp3'; // ep1-tension_v2 3,3–106,4 s, −37,0 LUFS
const CHACONA = 'videos/005-la-plata-y-el-mercurio/musica/s04-m3.mp3'; // ep1-recorrido_v1 82,9–167 s, −36,9 LUFS
const TEMA = 'videos/001-el-hombre/musica/s07-tema.mp3'; // −15,3 LUFS
const TEMA_ATAQUE_S = 15.42;

const c = (s: number) => Math.round(s * FPS);
const r = aReal;
const db = (x: number) => (x <= -60 ? 0 : Math.pow(10, x / 20));
const lin = (f: number, a: number, b: number) => interpolate(f, [c(a), c(b)], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
const entra = (f: number, a: number, b: number) => Math.sin((Math.PI / 2) * lin(f, a, b));
const sale = (f: number, a: number, b: number) => Math.cos((Math.PI / 2) * lin(f, a, b));
/** curva de dB por puntos [s real, dB] */
const curva = (f: number, p: [number, number][]) =>
  interpolate(f, p.map((x) => c(x[0])), p.map((x) => x[1]), { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
/** un respiro presente: sube 4 dB en el aire entre `a` y `b` (s est.) */
const respiro = (a: number, b: number): [number, number][] => [[r(a), 0], [r(a) + 0.25, 4], [r(b) - 0.3, 4], [r(b), 0]];

/**
 * El volumen se redondea a pasos de 0,04: Remotion arma con la curva una expresión de ffmpeg con un `if` por valor distinto, y una
 * pista de 50 s con fundidos y respiros pasaba el límite de anidación de ffmpeg («Missing ')' or too many args»; el render se cae).
 */
const PASO = 0.04;
const Pista: React.FC<{ src: string; desde: number; hasta: number; pista: number; vol: (f: number) => number; nombre: string }> = ({ src, desde, hasta, pista, vol, nombre }) => (
  <Sequence from={c(desde)} durationInFrames={c(hasta) - c(desde)} layout="none" name={nombre}>
    <Audio src={staticFile(src)} trimBefore={c(pista)} volume={(fl) => Math.round(vol(fl + c(desde)) / PASO) * PASO} />
  </Sequence>
);

/** +3 dB sobre los recortes del 005 (−37 LUFS) = ~−34 LUFS: 18 dB bajo la voz */
const BASE = 3;

const Musica: React.FC = () => {
  const fin = DURACION_S;
  const relevo = r(51.6), golpe = r(100.57), preg = r(102.17), sello = SELLO_S;
  const tema0 = sello - TEMA_ATAQUE_S;
  return (
    <>
      <Pista nombre="música · ep1-tension_v2 (A–B)" src={TENSION} desde={0} hasta={relevo + 2} pista={3}
        vol={(f) => db(BASE + curva(f, [[0, 0], ...respiro(18.81, 20.01), ...respiro(31.87, 32.87), ...respiro(46.02, 47.02)]))
          * lin(f, 0, 2) * sale(f, relevo, relevo + 2)} />
      <Pista nombre="música · ep1-recorrido_v1, chacona (C–D)" src={CHACONA} desde={relevo} hasta={golpe} pista={6}
        vol={(f) => db(BASE + curva(f, [[0, 0], ...respiro(77.44, 78.94), ...respiro(95.01, 96.01)])) * entra(f, relevo, relevo + 2)
          * sale(f, golpe - 8 / FPS, golpe)} />
      {/* EL SILENCIO del golpe: de `golpe` a `preg`, nada */}
      <Pista nombre="música · ep1-tension_v2, puente (E)" src={TENSION} desde={preg - 0.1} hasta={tema0 + 2.3} pista={70}
        vol={(f) => db(BASE - 2) * entra(f, preg - 0.1, preg + 0.6) * sale(f, tema0 + 0.3, tema0 + 2.3)} />
      <Pista nombre="música · tema del canal" src={TEMA} desde={tema0} hasta={fin} pista={0}
        vol={(f) => db(curva(f, [[tema0, -40], [tema0 + 1.5, -19], [sello, -19], [sello + 0.5, -14], [fin - 1.5, -14], [fin, -60]]))} />
    </>
  );
};

type Rampa = [number, number, number, number]; // s est.: entra, plena, empieza a salir, sale
const Ambiente: React.FC<{ nombre: string; rampa: Rampa; vol: number }> = ({ nombre, rampa, vol }) => {
  const [a, b, d, e] = rampa.map(r);
  return (
    <Sequence from={c(a)} durationInFrames={c(e) - c(a)} layout="none" name={`ambiente ${nombre}`}>
      <Audio src={ambiente(nombre)} loop
        volume={(f) => vol * interpolate(f + c(a), [c(a), c(b), c(d), c(e)], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })} />
    </Sequence>
  );
};

const AMB = 0.29;

/** [s est., efecto, volumen, dura] · cada uno con la acción que se ve (planos.tsx) */
const EFECTOS: [number, string, number, number?][] = [
  [4.0, 'tic', 0.15], // A1–A3: se enciende el punto de Huancavelica
  [6.95, 'higgsfield/44-roce-tela', 0.1, 1.2], // A4: Ulloa entra por el arco
  [10.4, 'higgsfield/44-roce-tela', 0.08, 1.0], // A5: Vega se va caminando
  [14.4, 'higgsfield/17-monedas-bolsa-b', 0.12, 0.8], // A6: la bolsa sale de la sombra
  [27.9, 'higgsfield/23-mercurio', 0.1, 0.9], // B3: la gota toca el mineral
  [28.5, 'metal', 0.08, 0.6], // B3: sale la barra
  [31.3, 'higgsfield/50-destello-oro', 0.2, 1.0], // B4: la barra llega a la corona
  [34.05, 'higgsfield/37-sello-a', 0.1], // B5: el sello de la corona cae sobre la mina
  [35.7, 'higgsfield/52-quintales-azogue', 0.07, 1.0], // B6: los frascos van a la corona
  [39.85, 'higgsfield/35-clic-madera-a', 0.08], // B7: el sitial se asienta
  [43.75, 'carpeta', 0.1, 0.6], [44.55, 'carpeta', 0.1, 0.6], [45.45, 'carpeta', 0.11, 0.6], // B8: los tres libros caen en la mesa
  [51.8, 'higgsfield/33-hoja-c', 0.12, 1.4], // C1: los papeles caen en cascada
  [55.1, 'higgsfield/33-hoja-a', 0.22, 0.6], // C2: la hoja limpia
  [55.4, 'higgsfield/36-pluma-a', 0.07, 2.5], // C2: la pluma escribe
  [61.35, 'higgsfield/17-monedas-bolsa-b', 0.13, 0.8], // C3: los frascos caen en la bolsa
  [65.2, 'monedas', 0.08, 1.8], // C4: la columna de monedas sube (antes de la cifra)
  [67.4, 'higgsfield/28-tachon-a', 0.07, 0.5], // C4: el subrayado rojo de «según Ulloa»
  [70.0, 'higgsfield/17-monedas-madera-a', 0.1, 0.5], // C5: la paga en las manos
  [74.4, 'tic', 0.12], [75.0, 'tic', 0.13], [75.6, 'tic', 0.14], [76.2, 'tic', 0.15], [76.8, 'tic', 0.16], // C6: las filas de la grilla
  [79.1, 'higgsfield/17-monedas-madera-a', 0.08, 0.5], [79.6, 'higgsfield/17-monedas-madera-a', 0.085, 0.5], [80.1, 'higgsfield/17-monedas-madera-a', 0.09, 0.5], // D1
  [87.5, 'higgsfield/16-barras-plata', 0.1, 0.7], // D2–D3: la primera barra llega a una palma
  [89.2, 'higgsfield/56-barras-plata-pila', 0.13, 0.8], // D4: la barra con cinta cae sobre el santoral
  [96.5, 'soplo', 0.1, 0.8], // D6: la vara de la justicia cruza
  [99.8, 'higgsfield/16-barras-plata', 0.12, 0.6], // D6: las barras pasan por encima de la vara (termina antes del silencio)
  [107.95, 'higgsfield/37-sello-b', 0.2], // E1–E2: el sello «sin juicio registrado»
  [111.0, 'metal', 0.07, 1.0], // E3: Ulloa aparta la barra
  [112.8, 'higgsfield/44-roce-tela', 0.1, 1.2], // E4: entran los mineros
  [115.3, 'higgsfield/17-monedas-bolsa-b', 0.12, 0.8], // E4: los regalos en la mesa
  [117.62, 'higgsfield/28-tachon-b', 0.1, 0.6], // E5: el tachón rojo
];

export const SonidoSh01: React.FC = () => (
  <>
    <Musica />
    <Ambiente nombre="higgsfield/01-viento-puna" rampa={[3.4, 4.6, 6.4, 7.2]} vol={AMB * 0.7} />
    <Ambiente nombre="higgsfield/13-tono-sala-mesa" rampa={[6.8, 7.4, 16.4, 17.4]} vol={AMB} />
    <Ambiente nombre="higgsfield/01-viento-puna" rampa={[19.6, 21.0, 26.0, 27.2]} vol={AMB * 0.7} />
    <Ambiente nombre="higgsfield/06-interior-mina" rampa={[26.8, 27.3, 29.0, 29.8]} vol={AMB * 0.8} />
    <Ambiente nombre="higgsfield/13-tono-sala-mesa" rampa={[42.2, 43.0, 57.8, 58.8]} vol={AMB} />
    <Ambiente nombre="higgsfield/13-tono-sala-mesa" rampa={[81.2, 82.2, 98.0, 99.6]} vol={AMB * 0.9} />
    <Ambiente nombre="higgsfield/13-tono-sala-mesa" rampa={[109.6, 110.4, 118.4, 119.4]} vol={AMB} />
    {EFECTOS.map(([s, n, v, d], i) => <Sfx key={i} nombre={n} en={r(s)} fps={FPS} volumen={v} dura={d} />)}
    <Sfx nombre="cartel" en={DURACION_S - CARTEL_S} fps={FPS} volumen={0.07} />
  </>
);
