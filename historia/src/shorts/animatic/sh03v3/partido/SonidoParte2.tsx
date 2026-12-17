import { Audio, interpolate, Sequence } from 'remotion';
import { Sfx } from '../../../../components/audio/Sfx';
import { ambiente } from '../../../../estilo/recursos';
import voz from '../../../../../videos/shorts/ep1/sh03/partido/voz/parte2.json';
import { FPS } from '../retiempo';
import { FINAL_P2 } from './FinalSh03';

/**
 * SONIDO NUEVO DE LA PARTE 2 (ronda 2 de Karma, 2026-12-16: «Utiliza el skill de Audiovisión 1 y Audiovisión 2 para darle los
 * efectos de sonidos necesarios»). Se monta una vez en `ParteSh03`, junto a `EfectosSh03` (los efectos de la V4e reubicados), y NO
 * repite ninguno de ellos: cada momento de aquí estaba mudo (comprobado con el audio de la parte, 2026-12-16).
 *
 * Todos los tiempos salen de las palabras de `parte2.json` (Scribe), no de segundos escritos a mano: si el montaje de la voz cambia
 * (la pausa tras «provincia» se quitó el 2026-12-16), los sonidos se van con su palabra. Cada constante dice su palabra ancla.
 * Los segundos son de la parte (la composición `sh03-parte2`).
 *
 * Criterio (audiovision / audiovision-2):
 * - Pocos puntos de sincronización y bajos (la voz manda, −16 LUFS): ninguno sobre una cifra ni sobre el dato fuerte.
 * - Síncresis: cada efecto cae sobre una acción visible (el sillón que se enciende, el punto que se asienta, la etiqueta que toca la
 *   vara, el látigo que toca el suelo, la etiqueta que cuelga de la regla, la bolsa que viaja a la mano del juez).
 * - Los dos ambientes son continuos para unir planos cortados (viento del altiplano en el campo, murmullo del salón en el juicio)
 *   a −30 LUFS de archivo y −8 dB bajo la voz (CLAUDE.md §6). Entran y salen con rampas de más de 6 cuadros.
 * - SIN sonido a propósito: el título y el 1696 del comienzo (ya tienen su tic); el golpe de la voz «el corregidor» y sus 1,6 s de
 *   silencio (T4: ni ambiente ni efecto; el viento se retira mucho antes); los libros de las dos cuentas (pluma y sello de la V4e,
 *   ya medidos); y el sello IMPUNE: el murmullo del salón se RETIRA antes de que caiga, para que el sello suene en aire limpio
 *   (suspensión, Chion cap. 6) y después sólo quede el tema.
 */

/** El látigo que toca el suelo en «fuerza». La V4e decidió no sonorizar la violencia (PlanosB7B8); poner `false` lo quita. */
// Karma (ronda 3, 2026-12-17): «Ponle sonido al látigo» (revierte la decisión de la V4e de no sonorizar la violencia)
const LATIGO = true;

type P = [string, number, number];
const PALABRAS = voz.palabras as unknown as P[];
const limpia = (s: string) => s.toLowerCase().replace(/[.,;:¿?¡!«»"]/g, '');
/** inicio (s de la parte) de la primera aparición de `texto` desde `desde` (s); lanza si la palabra no está */
const palabra = (texto: string, desde = 0): number => {
  const p = PALABRAS.find((w) => limpia(w[0]) === limpia(texto) && w[1] >= desde - 1e-6);
  if (!p) throw new Error(`parte2.json no tiene «${texto}» desde ${desde} s`);
  return p[1];
};

/** «virrey» (de «el cargo de virrey se compraba»): el sillón se enciende y entra el rótulo */
const VIRREY = palabra('virrey');
/** «en» de «en cada provincia»: el pulso sale de Lima y los 85 puntos se asientan; las cinco ciudades se rotulan de a una desde +0,62 s */
const EN_PROVINCIA = palabra('en', 6);
const CIUDADES = [0, 1, 2, 3, 4].map((i) => EN_PROVINCIA + 0.62 + i * 0.167);
/** «un» de «un corregidor»: el panel del corregidor sube (9 cuadros) y se asienta con la palabra */
const UN = palabra('un', EN_PROVINCIA);
/** «comprara.»: la etiqueta toca la vara 0,46 s después de empezar la palabra (mismo cuadro que el `hoja` de la V4e, GOLPE_R1) */
const ETIQUETA_VARA = palabra('comprara') + 0.46;
/** «fuerza.» (de «con amenazas o por la fuerza»): la punta del látigo toca el suelo en el cuadro del inicio de la palabra */
const LATIGO_SUELO = palabra('fuerza');
/** «cargos» (de «la venta de cargos duró hasta 1812»): la regla empieza a correr; las siete etiquetas cuelgan al pasar el marcador */
const CARGOS = palabra('cargos', 88);
/** «pagaban» (final): la bolsa sale en arco hacia la mano del juez */
const PAGABAN = palabra('pagaban');

/** instante (s) en que la etiqueta del año `a` cuelga de la regla de T5: `BT.cargos + 60·fracción^0,7` cuadros de la V4e (BT.cargos = «cargos» + 0,21 s) */
const colgar = (a: number) => CARGOS + 0.21 + 2 * ((a - 1696) / 116) ** 0.7;
const ETIQUETAS_REGLA = [1706, 1719, 1733, 1748, 1764, 1779, 1796].map(colgar);

type Rampa = { entra: number; plena: number; sale0: number; sale1: number };
/** viento de la puna: planos de campo (el tributo, el cobro, la fila, la revisita); se retira antes de los libros de las dos cuentas */
const VIENTO: Rampa = { entra: UN - 0.8, plena: UN + 1.2, sale0: palabra('con', 70) - 0.9, sale1: palabra('con', 70) + 0.5 };
/** murmullo del salón: desde el corte al plano del juicio; se retira en la última frase para que el sello caiga en aire limpio */
const SALON: Rampa = { entra: FINAL_P2.corte, plena: FINAL_P2.corte + 0.8, sale0: FINAL_P2.sello - 1.4, sale1: FINAL_P2.sello - 0.25 };

const c = (s: number) => Math.round(s * FPS);
/** −8 dB bajo la voz: el archivo ya está normalizado a −30 LUFS (bucles.json); 10^(−8/20) = 0,398 */
const BAJO_VOZ = 0.4;

const Ambiente: React.FC<{ nombre: string; amb: Rampa; vol: number }> = ({ nombre, amb, vol }) => {
  const desde = c(amb.entra);
  const hasta = c(amb.sale1);
  return (
    <Sequence from={desde} durationInFrames={hasta - desde} layout="none" name={`ambiente ${nombre}`}>
      <Audio src={ambiente(nombre)} loop
        volume={(f) => vol * interpolate(f + desde, [c(amb.entra), c(amb.plena), c(amb.sale0), c(amb.sale1)], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })} />
    </Sequence>
  );
};

export const SonidoParte2: React.FC = () => (
  <>
    {/* ── ambientes ── */}
    {/* Karma (ronda 3): el viento sonaba fuerte, «como estática», al entrar: −5 dB más (0,22 ≈ −13 dB) y entrada de 2 s */}
    <Ambiente nombre="higgsfield/01-viento-puna" amb={VIENTO} vol={0.22} />
    <Ambiente nombre="higgsfield/14-murmullo-juicio" amb={SALON} vol={BAJO_VOZ * 1.15} />

    {/* 1. el sillón se enciende con «virrey»: un destello tenue de oro (valor añadido: el cargo vale) */}
    <Sfx nombre="higgsfield/50-destello-oro" en={VIRREY - 0.05} fps={FPS} volumen={0.1} dura={1.3} />

    {/* 2. el mapa: los 85 puntos se asientan (un puñado de piedritas) y cada ciudad cae con su tic */}
    <Sfx nombre="higgsfield/18-piedritas-c" en={EN_PROVINCIA + 0.05} fps={FPS} volumen={0.07} dura={0.8} />
    {CIUDADES.map((s, i) => <Sfx key={i} nombre="tic" en={s} fps={FPS} volumen={0.085 + 0.006 * i} />)}
    {/* el panel del corregidor sube y se asienta: peso de papel contra el borde (el pico de `carpeta` está a 0,19 s) */}
    <Sfx nombre="carpeta" en={UN + 0.12} fps={FPS} volumen={0.1} dura={0.6} />

    {/* 3. la etiqueta toca la vara: el contacto de madera que la V4e (sólo el roce del papel) no tenía */}
    <Sfx nombre="higgsfield/35-clic-madera-c" en={ETIQUETA_VARA} fps={FPS} volumen={0.085} />

    {/* 4. «o por la fuerza»: un solo golpe seco del látigo en el suelo, sin cola larga */}
    {LATIGO ? (
      <>
        {/* chasquido de látigo (Epidemic Sound vía Higgsfield, recortado: el chasquido cae a 0,04 s del inicio) y un golpe sordo
            bajo para que toque el suelo */}
        <Sfx nombre="higgsfield/57-latigo" en={LATIGO_SUELO - 0.04} fps={FPS} volumen={0.16} />
        <Sfx nombre="golpe" en={LATIGO_SUELO + 0.02} fps={FPS} volumen={0.06} dura={0.6} />
      </>
    ) : null}

    {/* 5. «duró hasta 1812»: siete etiquetas cuelgan de la regla, una por cada tramo de años (linealización: el sonido atraviesa
           los 116 años); la última queda cerca del tic de la V4e al llegar el marcador */}
    {ETIQUETAS_REGLA.map((s, i) => (
      <Sfx key={i} nombre={i % 2 ? 'higgsfield/35-clic-madera-b' : 'higgsfield/35-clic-madera-c'} en={s} fps={FPS} volumen={0.05 + 0.004 * i} />
    ))}

    {/* 6. el final: la bolsa y la mano del juez cruzan el aire (el `saco` de la V4e queda para cuando la mano se cierra, +0,7 s) */}
    <Sfx nombre="higgsfield/44-roce-tela" en={PAGABAN - 0.74} fps={FPS} volumen={0.09} dura={1.4} />
  </>
);
