/**
 * Los datos de las muestras 18 salen tal cual de `videos/expediente/reparto.json` (el reparto del expediente): nombres,
 * cargos, años, montos, rótulos de flecha y fuentes. Aquí solo se eligen y se acomodan; no se escribe ningún dato.
 */
import reparto from '../../../videos/expediente/reparto.json';
import { selloDe, type CampoActa, type SelloActa } from '../../../src/components/expediente/Acta';
import type { Recorte } from '../../../src/components/expediente/Foto';

type Persona = (typeof reparto.personas)[number];
type Relacion = (typeof reparto.relaciones)[number];

const P: Record<string, Persona> = Object.fromEntries(reparto.personas.map((p) => [p.id, p]));

export const persona = (id: string): Persona => {
  const p = P[id];
  if (!p) throw new Error(`reparto.json: no hay persona «${id}»`);
  return p;
};

export const relacion = (de: string, a: string, tipo?: string): Relacion => {
  const r = reparto.relaciones.find((x) => x.de === de && x.a === a && (tipo === undefined || x.tipo === tipo));
  if (!r) throw new Error(`reparto.json: no hay relación ${de} → ${a}${tipo ? ` (${tipo})` : ''}`);
  return r;
};

/** La primera relación del reparto de cada tipo, para la galería (con su rótulo real y su página). */
export const ejemploDeTipo = (tipo: string): Relacion => {
  const r = reparto.relaciones.find((x) => x.tipo === tipo);
  if (!r) throw new Error(`reparto.json: no hay relación de tipo ${tipo}`);
  return r;
};

/** Nombre corto para una ficha: sin los años entre paréntesis. */
export const nombreCorto = (p: Persona): string => p.nombre.replace(/\s*\([^)]*\)\s*$/, '');

/** Cargo y años de la ficha (el cargo de índice `i`). */
export const cargoYAnos = (p: Persona, i = 0): string => (p.cargos[i] ? `${p.cargos[i].cargo} · ${p.cargos[i].anos}` : '');

/** Medallones con retrato en disco: ventana de la foto medida con medir_fotos.py (resultados/18-expediente/fotos.json). */
export const FOTOS: Record<string, { src: string; origen: [number, number]; recorte: Recorte }> = {
  echenique: { src: 'videos/003-la-deuda-defraudada/imagenes/retratos/medallon-echenique.png', origen: [1024, 1024], recorte: { cx: 0.475, cy: 0.44, ancho: 0.46 } },
  castilla: { src: 'videos/003-la-deuda-defraudada/imagenes/retratos/medallon-castilla.png', origen: [2048, 2048], recorte: { cx: 0.47, cy: 0.43, ancho: 0.48 } },
  elias: { src: 'videos/003-la-deuda-defraudada/imagenes/retratos/medallon-elias.png', origen: [1024, 1024], recorte: { cx: 0.5, cy: 0.43, ancho: 0.47 } },
  // siluetas del Ep. 1 (sin rasgos): la ventana toma el busto
  ulloa: { src: 'videos/001-el-hombre/imagenes/higgsfield/medallon-silueta-marino.png', origen: [1200, 1200], recorte: { cx: 0.5, cy: 0.46, ancho: 0.5 } },
  amat: { src: 'videos/005-la-plata-y-el-mercurio/imagenes/higgsfield/medallon-silueta-virrey.png', origen: [2048, 2048], recorte: { cx: 0.5, cy: 0.46, ancho: 0.5 } },
};

/** El acta de una persona con los campos de DIRECCION_EXPEDIENTE §3, tal cual el reparto. `t0` y `paso`: cuándo entra cada campo. */
export const actaDe = (id: string, t0: number, pasos: number[], selloEn: number): { nombre: CampoActa; cargo: CampoActa; filas: CampoActa[]; sello: SelloActa } => {
  const p = persona(id);
  const nombres = (ids: string[]) => ids.map((x) => nombreCorto(persona(x))).join('; ') || '—';
  const en = (i: number) => t0 + (pasos[i] ?? i);
  return {
    nombre: { etiqueta: 'NOMBRE', valor: nombreCorto(p), en: en(0) },
    cargo: { etiqueta: 'CARGO Y AÑOS', valor: p.cargos.map((c) => `${c.cargo}, ${c.anos}`).join('; '), en: en(1) },
    filas: [
      { etiqueta: 'QUÉ HIZO', valor: p.que_hizo, en: en(2) },
      { etiqueta: 'CUÁNTO', valor: p.cuanto?.monto ?? '—', nota: p.cuanto?.equivalencia ? `= ${p.cuanto.equivalencia}` : undefined, en: en(3) },
      { etiqueta: 'LO DENUNCIÓ', valor: nombres(p.denunciado_por), en: en(4) },
      { etiqueta: 'A QUIÉN PERJUDICÓ', valor: nombres(p.a_quien_perjudico), en: en(5) },
      { etiqueta: 'FUENTE', valor: `Quiroz, Historia de la corrupción en el Perú (2013): ${p.fuentes.map((f) => f.replace(/^Q, /, '')).join('; ')}`, en: en(6) },
    ],
    sello: { ...selloDe(p.que_le_paso, p.que_le_paso_base), en: selloEn },
  };
};
