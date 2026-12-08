import { Composition, Folder } from 'remotion';
import { PrecargaTexturas } from '../../src/components/atmosfera/PrecargaTexturas';
import '../../src/estilo/fuentes';
import { CordilleraTinta } from '../muestras/02-cordillera-tinta/Muestra';
import { VientoP5 } from '../muestras/03-viento-p5/Muestra';
import { LibroTres } from '../muestras/04-libro-3d/Muestra';
import { MapaDocumento } from '../muestras/05-mapa-documento/Muestra';
import { LluviaPixi } from '../muestras/06-lluvia-pixi/Muestra';
import { PunoNoche } from '../muestras/09-puno-noche/Muestra';
import { BalsaInkscape } from '../muestras/10-balsa-inkscape/Muestra';
import { TituloInkscape } from '../muestras/11-titulo-inkscape/Muestra';
import { TituloEditable } from '../muestras/12-titulo-editable/Muestra';
import { Efectos } from '../muestras/13-efectos/Muestra';
import { GrabadoBuril } from '../muestras/14-grabado-buril/Muestra';
import { MuestraActa } from '../muestras/18-expediente/MuestraActa';
import { MuestraCorcho } from '../muestras/18-expediente/MuestraCorcho';
import { MuestraFlechas, MuestraFlechasHervidas } from '../muestras/18-expediente/MuestraFlechas';
import { MuestraFoto } from '../muestras/18-expediente/MuestraFoto';
import { MuestraGato, MuestraSorpresa } from '../muestras/18-expediente/MuestraGato';
import { MuestraActaAbierta, MuestraActaDosPasos, MuestraExageracion, MuestraFlechasNuevas, MuestraHiloRecreacion } from '../muestras/18-expediente/MuestraNuevos';
import { MuestraRecortes } from '../muestras/18-expediente/MuestraRecortes';
import { MuestraCorchoMascotas, TOTAL_19B } from '../muestras/19-mascotas-en-el-video/MuestraCorchoMascotas';
import { MuestraRespiro, TOTAL_19A } from '../muestras/19-mascotas-en-el-video/MuestraRespiro';
import { MuestraLineaDeTiempo, TOTAL_20 } from '../muestras/20-linea-de-tiempo/Muestra';
import { MuestraLineaDeTiempoB, TOTAL_20B } from '../muestras/20-linea-de-tiempo/MuestraB';
import { muestra21, VARIANTES_21 } from '../muestras/21-fondos-vivos/Muestra';
import { MuestraCuenta, TOTAL_22 } from '../muestras/22-cuenta-150/Muestra';
import { MuestraDosVaras, TOTAL_23 } from '../muestras/23-dos-varas/Muestra';
import { MuestraCajaBaja } from '../muestras/24-caja-baja/Muestra';
import { ALTO, ANCHO, DURACION, FPS } from './comun';

/**
 * Las muestras del laboratorio: 5 s exactos, 1920 × 1080, 30 fps. Excepción declarada (con motivo, en su INFORME):
 * el corcho (8 s), las actas (12–14 s y 8 s) y los dos corchos nuevos (6 s) de la muestra 18 necesitan tiempo para ir y volver y para leer (DIRECCION_EXPEDIENTE §12);
 * las dos de la 19 duran 15 s porque Gerson pidió ver las mascotas dentro de un tramo de video de ese largo (§14);
 * la 20 dura 62,5 s: es un tramo real del Ep. 1 con su voz, pedido así en DIRECCION_EXPEDIENTE §18 (paso 2a);
 * la 23 dura 44,5 s: el tramo real de la voz de «dos varas de medir» (Ep. 1, ESC 9, 43,3–87,8);
 * la 22 dura 12 s: el tramo real de la voz de la cuenta del interino (Ep. 1, ESC 0, 45,0–57,0), con su pausa de 1,4 s.
 */
const MUESTRAS: { id: string; componente: React.FC; frames?: number }[] = [
  { id: 'lab-02-cordillera-tinta', componente: CordilleraTinta },
  { id: 'lab-03-viento-p5', componente: VientoP5 },
  { id: 'lab-04-libro-3d', componente: LibroTres },
  { id: 'lab-05-mapa-documento', componente: MapaDocumento },
  { id: 'lab-06-lluvia-pixi', componente: LluviaPixi },
  { id: 'lab-09-puno-noche', componente: PunoNoche },
  { id: 'lab-10-balsa-inkscape', componente: BalsaInkscape },
  { id: 'lab-11-titulo-inkscape', componente: TituloInkscape },
  { id: 'lab-12-titulo-editable', componente: TituloEditable },
  { id: 'lab-13-efectos', componente: Efectos },
  { id: 'lab-14-grabado-buril', componente: GrabadoBuril },
  { id: 'lab-18a-corcho', componente: MuestraCorcho, frames: 240 },
  { id: 'lab-18b-flechas', componente: MuestraFlechas },
  { id: 'lab-18b-flechas-hervidas', componente: MuestraFlechasHervidas },
  { id: 'lab-18c-acta', componente: MuestraActa, frames: 360 },
  { id: 'lab-18d-foto', componente: MuestraFoto },
  { id: 'lab-18e-recortes', componente: MuestraRecortes },
  { id: 'lab-18f-gato', componente: MuestraGato },
  { id: 'lab-18g-sorpresa', componente: MuestraSorpresa },
  { id: 'lab-18h-acta-dos-pasos', componente: MuestraActaDosPasos, frames: 420 },
  { id: 'lab-18i-acta-abierta', componente: MuestraActaAbierta, frames: 240 },
  { id: 'lab-18j-flechas-nuevas', componente: MuestraFlechasNuevas, frames: 180 },
  { id: 'lab-18k-hilo-recreacion', componente: MuestraHiloRecreacion, frames: 180 },
  { id: 'lab-18l-exageracion', componente: MuestraExageracion },
  { id: 'lab-19a-respiro', componente: MuestraRespiro, frames: TOTAL_19A },
  { id: 'lab-19b-corcho-mascotas', componente: MuestraCorchoMascotas, frames: TOTAL_19B },
  { id: 'lab-20-linea-de-tiempo', componente: MuestraLineaDeTiempo, frames: TOTAL_20 },
  { id: 'lab-20b-linea-de-tiempo', componente: MuestraLineaDeTiempoB, frames: TOTAL_20B },
  // la 21: una composición por variante (fondos vivos, cifras hechas cantidad, mascotas con ciclo, mapa y cierre)
  ...VARIANTES_21.map((v) => ({ id: `lab-21${v}`, componente: muestra21(v) })),
  // la 22: la cuenta del interino (Ep. 1, ESC 0) con su proporción verdadera; 12 s porque es el tramo real de la voz (45,0–57,0)
  { id: 'lab-22-cuenta-150', componente: MuestraCuenta, frames: TOTAL_22 },
  // la 23: «dos varas de medir» (Ep. 1, ESC 9); 44,5 s porque es el tramo real de la voz (43,3–87,8)
  { id: 'lab-23-dos-varas', componente: MuestraDosVaras, frames: TOTAL_23 },
  // la 24: bloque 4 de la auditoría tipográfica (mayúsculas o caja baja en frases y citas); 5 piezas del Ep. 1, una por segundo
  { id: 'lab-24-caja-baja', componente: MuestraCajaBaja },
];

/** Cada muestra lleva la misma precarga de texturas que los episodios (VideoLargo). */
const conPrecarga = (C: React.FC): React.FC => {
  const Envuelta: React.FC = () => (
    <>
      <C />
      <PrecargaTexturas />
    </>
  );
  return Envuelta;
};

export const LabRoot: React.FC = () => (
  <Folder name="laboratorio">
    {MUESTRAS.map((m) => (
      <Composition key={m.id} id={m.id} component={conPrecarga(m.componente)} durationInFrames={m.frames ?? DURACION} fps={FPS} width={ANCHO} height={ALTO} />
    ))}
  </Folder>
);
