import { Img } from 'remotion';
import { compartido } from '../../estilo/recursos';
import { sombraSilueta } from './sombras';

/**
 * El cuervo de los respiros (DIRECCION_EXPEDIENTE §4 y §14): negro con plumas marcadas en blanco, ojo blanco con pupila
 * chica (mirada de vivo), pico y patas grises; siempre se posa en algo. Sale pose a pose de sus hojas de personaje de
 * Higgsfield (`public/compartido/imagenes/expediente/mascotas/cuervo/`; RECURSOS.md de la muestra 18).
 *
 * Todas las poses comparten escala: `alto` es lo que mide el cuervo de pie (la pose «frente», 834 px en la hoja).
 * Las poses «en chinche» se paran en la punta de la aguja; las demás, en las patas. Las poses de pie se pueden posar en
 * una chinche (`enChinche`): se dibuja la chinche de la segunda hoja debajo de las patas.
 *
 * Reglas: en los respiros, en las transiciones y en el corcho; nunca encima de una víctima ni de un dato de sufrimiento.
 */

export type PoseCuervo =
  | 'frente' | 'perfil' | 'posado' | 'ladeado' | 'galleta'
  // segunda hoja (muestra 19, `mascotas/cuervo-hoja-2.png`)
  | 'chinche-frente' | 'chinche-perfil' | 'suelta-galleta' | 'alas'
  // hojas 3 y 4 (A3 del Ep. 1, recursos_A3.md): vuelo, aterrizaje y el conito de plata piña en el pico
  | 'vuela-arriba' | 'vuela-abajo' | 'aterriza' | 'cono' | 'vuela-cono'
  // hoja de la moneda (A2 del Ep. 2; pendiente 3 de pendientes_compartidos_A2.md): parado con la moneda, picoteándola y en vuelo
  | 'moneda' | 'picotea-moneda' | 'vuela-moneda';

type Medida = { w: number; h: number; /** punto de apoyo en px de la pieza: patas o punta de la aguja */ apoyo: [number, number] };

/** Medido sobre los PNG recortados (recortar_recursos.py de la 18 y recortar_mascotas.py de la 19). */
export const POSES_CUERVO: Record<PoseCuervo, Medida> = {
  frente: { w: 412, h: 834, apoyo: [206, 823] },
  perfil: { w: 600, h: 817, apoyo: [340, 806] },
  posado: { w: 549, h: 829, apoyo: [274, 818] }, // sobre su tablón: el apoyo es la base del tablón
  ladeado: { w: 401, h: 826, apoyo: [201, 815] },
  galleta: { w: 710, h: 819, apoyo: [261, 808] },
  'chinche-frente': { w: 413, h: 1065, apoyo: [203, 1054] },
  'chinche-perfil': { w: 466, h: 1060, apoyo: [268, 1049] },
  'suelta-galleta': { w: 650, h: 798, apoyo: [328, 787] },
  alas: { w: 944, h: 865, apoyo: [491, 854] },
  // medido en el alfa de cada PNG (punto más bajo: las patas; en vuelo, la punta de abajo del cuerpo o de las patas)
  'vuela-arriba': { w: 666, h: 761, apoyo: [172, 751] },
  'vuela-abajo': { w: 712, h: 660, apoyo: [480, 649] },
  aterriza: { w: 772, h: 679, apoyo: [410, 669] },
  cono: { w: 495, h: 829, apoyo: [249, 818] },
  'vuela-cono': { w: 833, h: 658, apoyo: [502, 647] },
  // a ojo sobre los PNG (muestra 20, pasada B): patas en el borde de abajo
  moneda: { w: 521, h: 767, apoyo: [215, 757] },
  'picotea-moneda': { w: 1224, h: 609, apoyo: [470, 600] },
  'vuela-moneda': { w: 1323, h: 963, apoyo: [560, 900] },
};

/** La chinche marrón de la segunda hoja, sola: punta de la aguja en (127, 286) de 259 × 291. */
const CHINCHE = { w: 259, h: 291, punta: [127, 286] as [number, number], ruta: 'imagenes/expediente/mascotas/cuervo/chinche-cuervo.png' };
/**
 * Cuánto queda la planta de las patas por encima de la punta de la aguja (px de la hoja). En «chinche-frente» los dedos
 * terminan 244 px sobre la punta y la cúpula de la chinche sola empieza 249 px sobre ella: con 240 los dedos la abrazan.
 */
const PATAS_SOBRE_PUNTA = 240;

export const rutaCuervo = (p: PoseCuervo) => `imagenes/expediente/mascotas/cuervo/cuervo-${p}.png`;
export const RUTA_GALLETA = 'imagenes/expediente/mascotas/cuervo/galleta.png';

/**
 * El cuervo con la punta de apoyo en (x, y). `enChinche` posa una pose de pie sobre una chinche cuya punta está en (x, y).
 * `giro` lo inclina alrededor del apoyo; `salto` lo levanta (px de pantalla). Todas las poses se cargan siempre (ocultas)
 * para que el cambio no espere una imagen.
 */
export const Cuervo: React.FC<{ pose: PoseCuervo; x: number; y: number; alto: number; enChinche?: boolean; voltea?: boolean; giro?: number; salto?: number;
  opacidad?: number; filtro?: string;
  /** Altura sobre el corcho para la sombra (sombras.ts): 8 posado; 40–60 en vuelo, y la sombra se separa y se ablanda. */ altura?: number }> = ({ pose, x, y, alto, enChinche = false, voltea = false, giro = 0, salto = 0, opacidad = 1, filtro, altura = 8 }) => {
  const e = alto / 834;
  const propia = pose.startsWith('chinche-');
  const chincheDebajo = enChinche && !propia;
  const yPatas = chincheDebajo ? y - PATAS_SOBRE_PUNTA * e : y;
  return (
    <>
      {chincheDebajo ? (
        <div style={{ position: 'absolute', left: x - CHINCHE.punta[0] * e, top: y - CHINCHE.punta[1] * e, width: CHINCHE.w * e, height: CHINCHE.h * e, opacity: opacidad,
          filter: `${sombraSilueta(5)}${filtro ? ` ${filtro}` : ''}` }}>
          <Img src={compartido(CHINCHE.ruta)} style={{ width: '100%', height: '100%', display: 'block' }} />
        </div>
      ) : null}
      {(Object.keys(POSES_CUERVO) as PoseCuervo[]).map((p) => {
        const m = POSES_CUERVO[p];
        const ax = m.apoyo[0] * e, ay = m.apoyo[1] * e;
        const visible = p === pose;
        return (
          <div key={p} style={{ position: 'absolute', left: x - ax, top: yPatas - ay - salto, width: m.w * e, height: m.h * e, opacity: visible ? opacidad : 0,
            transform: `scaleX(${voltea ? -1 : 1}) rotate(${giro}deg)`, transformOrigin: `${(m.apoyo[0] / m.w) * 100}% ${(m.apoyo[1] / m.h) * 100}%`,
            filter: `${sombraSilueta(altura)}${filtro ? ` ${filtro}` : ''}` }}>
            <Img src={compartido(rutaCuervo(p))} style={{ width: '100%', height: '100%', display: 'block' }} />
          </div>
        );
      })}
    </>
  );
};

/** La galleta ocre del cuervo, sola (cae, rueda): centro en (x, y), diámetro `d`. */
export const Galleta: React.FC<{ x: number; y: number; d: number; rot?: number; opacidad?: number }> = ({ x, y, d, rot = 0, opacidad = 1 }) => (
  <div style={{ position: 'absolute', left: x - d / 2, top: y - d / 2, width: d, height: d, opacity: opacidad, transform: `rotate(${rot}deg)`,
    filter: 'drop-shadow(2px 4px 2px rgba(0,0,0,.4))' }}>
    <Img src={compartido(RUTA_GALLETA)} style={{ width: '100%', height: '100%', display: 'block' }} />
  </div>
);
