import { Img, staticFile } from 'remotion';
import { asienta, clamp, mix, tramo } from '../../direction/anim';
import { Cuervo, POSES_CUERVO, type PoseCuervo } from './Cuervo';
import { sombraSilueta } from './sombras';

/**
 * Las mascotas en movimiento (DIRECCION_EXPEDIENTE §20.3 y §20.4; notas 2, 8, 11, 29 y 38 de Gerson al Ep. 1 A4): ciclos por
 * hoja de cuadros, dirección, entrada y salida suaves, y vida mientras esperan. Sirve igual en el corcho (escena `Riel`) y
 * dentro de una foto o sobre el cuadro (capa `animal` de la Mesa).
 *
 * Una mascota es una lista de **claves** (`en`, `x`, `y`, `dura`, `pose`): cada una parte de donde quedó la anterior.
 *
 * - **Ciclos**: si `pose` es el nombre de un ciclo (`ciclos`: cuadros de la hoja y cuadros por segundo), los cuadros se
 *   turnan mientras dura la clave; `vaiven` los recorre de ida y vuelta (con dos o tres cuadros no se nota el salto). Sin
 *   ciclos declarados, `vuela` alterna «vuela-arriba» y «vuela-abajo» como en el A4.
 * - **Dirección**: los cuadros miran a la derecha (o lo que diga `mira`). Si la mascota va hacia el otro lado, se voltea por
 *   programa: nunca vuela de espaldas. `voltea` en la clave manda sobre esto.
 * - **Vuelo orgánico**: arco, cabeceo según sube o baja, el cuerpo que sube cuando las alas bajan, y el cuadro de
 *   aterrizaje al final del tramo si lo que sigue es posarse. **Caminar**: el paso sube y mece (sin deformar).
 * - **Entrada y salida**: nada aparece ni desaparece de golpe. Entra desvaneciéndose en `funde` s (o volando o caminando
 *   desde fuera) y, si tiene `sale`, se desvanece antes; sin `sale`, **persiste** hasta el fin de la escena.
 * - **Vida**: quieta no es congelada: respira y ladea apenas la cabeza (`vida`, 0 la apaga).
 */
export type ClaveMascota = { en: number; x: number; y: number; dura?: number; pose?: string; alto?: number; z?: number; voltea?: boolean; giro?: number; enChinche?: boolean; opacidad?: number };
/** `bucle: false`: la acción se toca una vez y queda en su último cuadro (aterrizar, despegar, sentarse, robar). */
export type CicloMascota = { cuadros: string[]; cps?: number; vaiven?: boolean; bucle?: boolean };
export type DatosMascota = {
  especie: 'cuervo' | 'gato'; alto?: number; z?: number; claves: ClaveMascota[]; sale?: number; detras?: boolean;
  ciclos?: Record<string, CicloMascota>;
  /** Hacia dónde mira cada cuadro en la hoja (por defecto, a la derecha). */
  mira?: Record<string, 'izq' | 'der'>;
  /** Tamaño de un cuadro respecto de la mascota de pie (1 = igual), para hojas con cuadros de otra escala. */
  medidas?: Record<string, number>;
  /** Punto de apoyo de un cuadro (garras, pies), en fracción de su lienzo: se dibuja clavado ahí. Sin él, abajo al centro. */
  apoyo?: Record<string, [number, number]>;
  funde?: number; vida?: number;
};

const CICLOS_BASE: Record<string, CicloMascota> = { vuela: { cuadros: ['vuela-arriba', 'vuela-abajo'], cps: 7.5 } };
const esVuelo = (pose: string) => pose.startsWith('vuela') || pose.startsWith('vuelo') || pose === 'aterriza';
const esPaso = (pose: string) => pose.startsWith('camina') || pose === 'maleta';

/** `ciclos/vuelo-der-1` → `ciclos/cuervo-vuelo-der-1`: los cuadros de una hoja viven en su carpeta. */
const archivo = (especie: string, pose: string) => { const i = pose.lastIndexOf('/'); return i < 0 ? `${especie}-${pose}` : `${pose.slice(0, i + 1)}${especie}-${pose.slice(i + 1)}`; };

type Punto = { x: number; y: number; alto: number; z: number; op: number; i: number; k: number; dx: number; dy: number; mueve: boolean };

/** Dónde está en `t`: posición (con el arco del tramo), tamaño, profundidad, y en qué clave va. */
const lugar = (m: DatosMascota, t: number): Punto => {
  const c0 = m.claves[0];
  let x = c0.x, y = c0.y, alto = c0.alto ?? m.alto ?? 170, z = c0.z ?? m.z ?? 60, op = c0.opacidad ?? 1;
  let i = 0, kk = 1, dx = 0, dy = 0, arco = 0, mueve = false;
  m.claves.slice(1).some((c, j) => {
    const dura = c.dura ?? 0.01;
    const vuela = esVuelo(c.pose ?? '');
    const k = tramo(t, c.en, dura, vuela ? 'pesado' : 'natural');
    if (t < c.en) return true;
    const largo = Math.hypot(c.x - x, c.y - y);
    mueve = k < 1 && dura > 0.3 && largo > 6;
    if (mueve) { dx = c.x - x; dy = c.y - y; arco = vuela ? Math.sin(k * Math.PI) * Math.min(120, largo * 0.14) : 0; }
    x = mix(x, c.x, k); y = mix(y, c.y, k); alto = mix(alto, c.alto ?? alto, k); z = mix(z, c.z ?? z, k); op = mix(op, c.opacidad ?? op, k);
    i = j + 1; kk = k;
    return false;
  });
  return { x, y: y - arco, alto, z, op, i, k: kk, dx, dy, mueve };
};

export type EstadoMascota = { x: number; y: number; alto: number; z: number; op: number; pose: string; voltea: boolean; giro: number; sx: number; sy: number; volando: boolean; enChinche: boolean };

/** Todo lo que hace falta para dibujarla en `t` (o `null` si todavía no entró o ya salió). */
export const estadoMascota = (m: DatosMascota, t: number, fps: number): EstadoMascota | null => {
  const c0 = m.claves[0];
  const funde = m.funde ?? 0.3;
  if (t < c0.en || (m.sale !== undefined && t >= m.sale)) return null;
  const p = lugar(m, t);
  const c = m.claves[p.i];
  const sig = m.claves[p.i + 1];
  const ciclos = { ...CICLOS_BASE, ...(m.ciclos ?? {}) };
  let pose = c.pose ?? m.claves.slice(0, p.i).reverse().find((q) => q.pose)?.pose ?? 'frente';
  const nombre = pose;
  let volando = esVuelo(pose);
  let fase = 0;                                        // 0–1 dentro del ciclo, para acompasar el cuerpo
  const ciclo = ciclos[pose];
  if (ciclo && ciclo.cuadros.length) {
    const n = ciclo.cuadros.length, cps = ciclo.cps ?? 8;
    const paso = Math.floor((t - c.en) * cps + 1e-6);
    const orden = ciclo.vaiven && n > 2 ? [...ciclo.cuadros, ...ciclo.cuadros.slice(1, -1).reverse()] : ciclo.cuadros;
    pose = ciclo.bucle === false ? orden[Math.max(0, Math.min(orden.length - 1, paso))] : orden[((paso % orden.length) + orden.length) % orden.length];
    fase = (((t - c.en) * cps) / orden.length) % 1;
    volando = volando || esVuelo(pose);
    // al final de un vuelo que termina posado, el cuadro de aterrizaje
    const at = ciclos.aterriza?.cuadros ?? [];
    if (volando && p.mueve && p.k > 0.72 && sig && !esVuelo(sig.pose ?? '') && at.length) pose = at[Math.min(at.length - 1, Math.floor(((p.k - 0.72) / 0.28) * at.length))];
  }
  // dirección: mira hacia donde va
  let voltea = c.voltea ?? false;
  if (c.voltea === undefined && (p.mueve || volando || esPaso(nombre))) {
    let dx = p.dx;
    if (!p.mueve) { const ant = m.claves[p.i - 1]; dx = ant ? c.x - ant.x : 0; }
    if (Math.abs(dx) > 8) voltea = (dx < 0) !== ((m.mira?.[pose] ?? 'der') === 'izq');
  }
  // velocidad (para el cabeceo): diferencia centrada de un cuadro
  const a = lugar(m, t - 1 / fps), b = lugar(m, t + 1 / fps);
  const vx = (b.x - a.x) * (fps / 2), vy = (b.y - a.y) * (fps / 2);
  let giro = c.giro ?? 0, sx = 1, sy = 1, dy = 0;
  const e = p.alto / 170;
  if (volando) {
    const rapidez = Math.hypot(vx, vy);
    if (rapidez > 20) giro += clamp(Math.atan2(vy, Math.abs(vx) + 60) * 30, -16, 16) * (voltea ? -1 : 1);
    dy += 7 * e * Math.sin(fase * 2 * Math.PI);          // el cuerpo sube cuando las alas bajan
    sy = 1 - 0.05 * Math.abs(Math.sin(fase * 2 * Math.PI)); sx = 1 / sy;
  } else if (p.mueve || esPaso(nombre)) {
    const recorrido = Math.hypot(p.dx, p.dy) * p.k;
    const paso = recorrido / (p.alto * 0.34);
    if (p.mueve) { dy -= Math.abs(Math.sin(paso * Math.PI)) * p.alto * 0.045; giro += Math.sin(paso * Math.PI) * 2.2; }
  } else {
    const vida = m.vida ?? 1;
    const quieta = t - (c.en + (c.dura ?? 0));
    if (vida > 0 && quieta > 0) {
      sy = 1 + 0.012 * vida * Math.sin(t * 1.9 + c.x * 0.01); sx = 1 / sy;        // respira
      giro += 1.3 * vida * Math.sin(t * 0.7 + c.y * 0.01) * clamp(quieta);        // ladea apenas
      // al cambiar de pose se asienta (se pasa y vuelve), como todo lo que llega
      const golpe = asienta(t, c.en + (c.dura ?? 0), 0.05, 9, 7);
      sy *= 1 + golpe; sx *= 1 - golpe;
    }
  }
  const entra = c0.opacidad === undefined ? tramo(t, c0.en, funde, 'natural') : 1;
  const sale = m.sale === undefined ? 1 : 1 - tramo(t, m.sale - funde * 1.4, funde * 1.4, 'natural');
  return { x: p.x, y: p.y + dy, alto: p.alto, z: p.z, op: p.op * entra * sale, pose, voltea, giro, sx, sy, volando, enChinche: (c.enChinche ?? false) && !volando };
};

/** La mascota dibujada con los pies (o el punto más bajo) en (x, y) del mundo donde esté. */
export const DibujoMascota: React.FC<{ m: DatosMascota; e: EstadoMascota }> = ({ m, e }) => {
  const k = m.medidas?.[e.pose] ?? 1;
  const ap = m.apoyo?.[e.pose] ?? [0.5, 1];
  const cuerpo = m.especie === 'cuervo' && e.pose in POSES_CUERVO ? (
    <Cuervo pose={e.pose as PoseCuervo} x={e.x} y={e.y} alto={e.alto * k} giro={e.giro} voltea={e.voltea} opacidad={e.op} enChinche={e.enChinche} altura={e.volando ? 40 : 8} />
  ) : (
    <Img src={staticFile(`compartido/imagenes/expediente/mascotas/${m.especie}/${archivo(m.especie, e.pose)}.png`)} style={{ position: 'absolute', left: e.x, top: e.y, height: e.alto * k, opacity: e.op,
      transform: `translate(${-ap[0] * 100}%, ${-ap[1] * 100}%) scaleX(${e.voltea ? -1 : 1}) rotate(${e.giro}deg)`, transformOrigin: `${ap[0] * 100}% ${ap[1] * 100}%`, filter: m.detras ? undefined : sombraSilueta(e.volando ? 40 : 5) }} />
  );
  if (e.sx === 1 && e.sy === 1) return cuerpo;
  return <div style={{ position: 'absolute', left: 0, top: 0, width: 0, height: 0, transformOrigin: `${e.x}px ${e.y}px`, transform: `scale(${e.sx.toFixed(4)}, ${e.sy.toFixed(4)})` }}>{cuerpo}</div>;
};

/** Mascota completa para un mundo plano (la Mesa): estado + dibujo. */
export const MascotaCiclo: React.FC<{ m: DatosMascota; t: number; fps: number }> = ({ m, t, fps }) => {
  const e = estadoMascota(m, t, fps);
  return e ? <DibujoMascota m={m} e={e} /> : null;
};
