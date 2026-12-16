/**
 * sh03 · v3e · los FONDOS de los planos cercanos (lienzo de pantalla 1080 × 1920). Mismo estilo plano que `Lima.tsx`: masas de
 * un valor del ocre a la luz, un solo contorno, nada más oscuro que el muro (la tinta queda para el poder). Por qué está cada
 * fondo: `videos/shorts/ep1/sh03/v3/b1b2_v3e_planos.md` §2.
 */
import { useContext } from 'react';
import { azar } from '../../../../direction/azar';
import { TINTA } from '../../../tinta/estilo';
import { FONDO3, tono } from '../Lima';
import { SUELO } from '../personajes2/figura';
import { VarianteSh03 } from '../variante';

const f1 = (n: number) => Math.round(n * 10) / 10;
export const M = (pts: [number, number][], cierra = true) => 'M' + pts.map(([x, y]) => `${f1(x)} ${f1(y)}`).join('L') + (cierra ? 'Z' : '');
export const R = (x: number, y: number, w: number, h: number) => `M${f1(x)} ${f1(y)}h${f1(w)}v${f1(h)}h${f1(-w)}Z`;
/** un arco de medio punto: vano de ancho `w` con el arranque en `y` y el pie en `y + h` */
export const ARCO = (cx: number, y: number, w: number, h: number) => `M${f1(cx - w / 2)} ${f1(y + h)}V${f1(y)}A${f1(w / 2)} ${f1(w / 2)} 0 0 1 ${f1(cx + w / 2)} ${f1(y)}V${f1(y + h)}Z`;

/** Masa con su único contorno. */
export const Con: React.FC<{ d: string; fill: string; linea?: string; ancho?: number }> = ({ d, fill, linea = FONDO3.lineaMedia, ancho = 4 }) => (
  <g>
    <path d={d} fill={fill} />
    <path d={d} fill="none" stroke={linea} strokeWidth={ancho} strokeLinejoin="round" strokeLinecap="round" />
  </g>
);

/**
 * La plaza de Lima frente al palacio (P1, P4, P5): cielo, cerro lejano, la fachada con su cornisa, ventanas y la portada en arco
 * (donde está el cargo), y el suelo de la plaza. `portada` = x del centro de la portada; `e` = escala; `piso` = y del suelo.
 */
export const FondoPlaza: React.FC<{ portada: number; e?: number; piso: number; cornisa?: number }> = ({ portada, e = 1, piso, cornisa }) => {
  const { pulido } = useContext(VarianteSh03);
  const yc = cornisa ?? piso - 620 * e;
  const ventanas: string[] = [];
  const xsVentana: number[] = [];
  for (let x = portada - 1400 * e; x < 1200; x += 190 * e) {
    if (Math.abs(x - portada) < 220 * e) continue;
    ventanas.push(R(x - 34 * e, yc + 150 * e, 68 * e, 120 * e));
    xsVentana.push(x);
  }
  const p = pulido ? detallePlaza(portada, e, piso, yc, xsVentana) : null;
  return (
    <g>
      <rect x={0} y={0} width={1080} height={1920} fill={FONDO3.cielo} />
      {p ? <CieloPulido hz={yc} semilla={11} /> : null}
      {p ? <path d={p.cerroAtras} fill={tono(FONDO3.cielo, FONDO3.cerroLejos, 0.6)} /> : null}
      <Con d={M([[-20, yc - 40 * e], [180, yc - 120 * e], [420, yc - 70 * e], [700, yc - 160 * e], [1100, yc - 60 * e], [1100, yc + 10], [-20, yc + 10]])} fill={FONDO3.cerroLejos} linea={FONDO3.lineaLejos} />
      {p ? <path d={p.faceta} fill={tono(FONDO3.cerroLejos, TINTA.tinta, 0.08)} /> : null}
      <Con d={R(-20, yc, 1120, piso - yc)} fill={FONDO3.palacio} />
      {p ? <path d={p.juntas} stroke={FONDO3.lineaLejos} strokeWidth={2} fill="none" opacity={0.4} /> : null}
      {p ? <path d={p.bloques} fill={TINTA.tinta} opacity={0.035} /> : null}
      <Con d={R(-20, yc, 1120, 34 * e)} fill={FONDO3.plaza} />
      {p ? <rect x={-20} y={yc + 34 * e} width={1120} height={46 * e} fill="url(#fp-alero)" /> : null}
      {ventanas.map((d, i) => <Con key={i} d={d} fill={FONDO3.portada} />)}
      {p ? <path d={p.ventanas} stroke={FONDO3.lineaLejos} strokeWidth={2.5} fill="none" opacity={0.75} /> : null}
      {p ? <path d={p.alfeizar} fill={FONDO3.plaza} stroke={FONDO3.lineaLejos} strokeWidth={2.5} strokeLinejoin="round" /> : null}
      {/* la portada: un arco de piedra con su vano oscuro y el balcón encima */}
      <Con d={R(portada - 190 * e, yc + 90 * e, 380 * e, piso - yc - 90 * e)} fill={FONDO3.plaza} />
      <Con d={ARCO(portada, yc + 270 * e, 250 * e, piso - yc - 270 * e)} fill={FONDO3.portada} />
      <Con d={R(portada - 210 * e, yc + 60 * e, 420 * e, 30 * e)} fill={FONDO3.portada} />
      {p ? <path d={p.dovelas} stroke={FONDO3.lineaLejos} strokeWidth={3} fill="none" opacity={0.7} /> : null}
      {p ? <path d={p.sombraVano} stroke={TINTA.tinta} strokeWidth={30 * e} fill="none" opacity={0.1} /> : null}
      {p ? <rect x={portada - 210 * e} y={yc + 90 * e} width={420 * e} height={60 * e} fill="url(#fp-alero)" /> : null}
      {/* el suelo de la plaza, con dos juntas que fugan */}
      <Con d={R(-20, piso, 1120, 1940 - piso)} fill={FONDO3.plaza} />
      <path d={`M-20 ${piso + 90 * e}H1100M-20 ${piso + 260 * e}H1100`} stroke={FONDO3.lineaLejos} strokeWidth={3} fill="none" />
      {p ? <path d={p.adoquines} stroke={FONDO3.lineaLejos} strokeWidth={2.5} fill="none" opacity={0.45} /> : null}
      {p ? <rect x={-20} y={piso} width={1120} height={Math.min(80 * e, 1940 - piso)} fill="url(#fp-base)" /> : null}
      {p ? <DefsPulido /> : null}
    </g>
  );
};

/**
 * El salón del palacio (P2, P3, P8, P9): muro, zócalo, la portada en arco detrás del sitial (lo enmarca: el poder al centro) y
 * el piso. `cx` = centro del arco; `piso` = y del piso; `e` = escala del arco.
 */
export const FondoSalon: React.FC<{ cx: number; piso: number; e?: number }> = ({ cx, piso, e = 1 }) => {
  const { pulido } = useContext(VarianteSh03);
  const p = pulido ? detalleSalon(cx, piso, e) : null;
  return (
    <g>
      <rect x={0} y={0} width={1080} height={1920} fill={FONDO3.palacio} />
      {p ? <path d={p.juntas} stroke={FONDO3.lineaLejos} strokeWidth={2} fill="none" opacity={0.38} /> : null}
      {p ? <path d={p.bloques} fill={TINTA.tinta} opacity={0.035} /> : null}
      {p ? <path d={p.vigaSombra} fill="url(#fp-alero)" /> : null}
      {p ? <path d={p.viga} fill={tono(FONDO3.palacio, FONDO3.ocre, 0.5)} stroke={FONDO3.lineaLejos} strokeWidth={3} strokeLinejoin="round" /> : null}
      {/* la sombra que el arco echa sobre el muro (la luz entra por la izquierda) */}
      {p ? <path d={p.sombraArco} fill={TINTA.tinta} opacity={0.07} /> : null}
      {/* la portada: marco de piedra y el vano de medio punto, más oscuro */}
      <Con d={ARCO(cx, piso - 900 * e, 760 * e, 900 * e)} fill={FONDO3.plaza} />
      <Con d={ARCO(cx, piso - 820 * e, 600 * e, 820 * e)} fill={FONDO3.manzana} />
      {p ? <path d={p.dovelas} stroke={FONDO3.lineaLejos} strokeWidth={3} fill="none" opacity={0.7} /> : null}
      {p ? <path d={p.intradós} stroke={TINTA.tinta} strokeWidth={30 * e} fill="none" opacity={0.09} /> : null}
      {/* el zócalo y el piso */}
      <Con d={R(-20, piso - 120 * e, 1120, 120 * e)} fill={FONDO3.techo} />
      {p ? <path d={p.moldura} fill={tono(FONDO3.techo, TINTA.luz, 0.3)} stroke={FONDO3.lineaLejos} strokeWidth={2.5} strokeLinejoin="round" /> : null}
      {p ? <path d={p.tableros} fill="none" stroke={FONDO3.lineaMedia} strokeWidth={2.5} opacity={0.6} strokeLinejoin="round" /> : null}
      <Con d={R(-20, piso, 1120, 1940 - piso)} fill={FONDO3.plaza} />
      <path d={`M-20 ${piso + 70 * e}H1100M-20 ${piso + 190 * e}H1100`} stroke={FONDO3.lineaLejos} strokeWidth={3} fill="none" />
      {p ? <path d={p.baldosas} stroke={FONDO3.lineaLejos} strokeWidth={2.5} fill="none" opacity={0.42} /> : null}
      {p ? <rect x={-20} y={piso} width={1120} height={Math.max(0, Math.min(90 * e, 1940 - piso))} fill="url(#fp-base)" /> : null}
      {p ? <DefsPulido /> : null}
    </g>
  );
};

/** Un pueblo esquemático (iglesia con torre y casas), origen en el pie de la iglesia; `e` = escala. */
export const Pueblo: React.FC<{ x: number; y: number; e: number; espejo?: boolean }> = ({ x, y, e, espejo }) => {
  const s = espejo ? -1 : 1;
  const P = (dx: number, dy: number): [number, number] => [x + s * dx * e, y + dy * e];
  const iglesia = M([P(-80, -140), P(80, -140), P(80, 0), P(-80, 0)]);
  const techo = M([P(-96, -140), P(0, -200), P(96, -140)]);
  const torre = M([P(92, -260), P(148, -260), P(148, 0), P(92, 0)]);
  const chapitel = M([P(84, -260), P(120, -304), P(156, -260)]);
  const puerta = `M${f1(x - 22 * e)} ${f1(y)}v${f1(-60 * e)}a${f1(22 * e)} ${f1(22 * e)} 0 0 1 ${f1(44 * e)} 0v${f1(60 * e)}Z`;
  const casas = [[-250, 70, 64], [-160, 80, 56], [230, 90, 60], [330, 70, 50]] as const;
  return (
    <g>
      {casas.map(([dx, w, h], i) => (
        <g key={i}>
          <Con d={M([P(dx - w / 2, -h), P(dx + w / 2, -h), P(dx + w / 2, 0), P(dx - w / 2, 0)])} fill={FONDO3.puebloMuro} linea={FONDO3.lineaCerca} ancho={3} />
          <Con d={M([P(dx - w / 2 - 8, -h), P(dx, -h - 30), P(dx + w / 2 + 8, -h)])} fill={FONDO3.puebloTecho} linea={FONDO3.lineaCerca} ancho={3} />
        </g>
      ))}
      <Con d={torre} fill={FONDO3.puebloMuro} linea={FONDO3.lineaCerca} ancho={3} />
      <Con d={chapitel} fill={FONDO3.puebloTecho} linea={FONDO3.lineaCerca} ancho={3} />
      <Con d={iglesia} fill={FONDO3.puebloMuro} linea={FONDO3.lineaCerca} ancho={3} />
      <Con d={techo} fill={FONDO3.puebloTecho} linea={FONDO3.lineaCerca} ancho={3} />
      <Con d={puerta} fill={FONDO3.puebloTecho} linea={FONDO3.lineaCerca} ancho={3} />
    </g>
  );
};

/**
 * Un pueblo con su camino real (P6 y P11), dentro de la caja (y0, alto). `pueblo` = x del pueblo; el camino sale del pueblo y
 * baja hacia el frente del cuadro, desde el pueblo hasta quien mira (en P6 la plata sube de panel en panel por encima).
 */
export const FondoPueblo: React.FC<{ y0: number; alto: number; pueblo: number; espejo?: boolean; e?: number; horizonte?: number }> = ({
  y0, alto, pueblo, espejo, e = 1, horizonte,
}) => {
  const { sinPueblo, pulido } = useContext(VarianteSh03);
  const hz = y0 + (horizonte ?? alto * 0.42);
  const yP = hz + 40 * e;
  const sx = espejo ? -1 : 1;
  const camino = M([[pueblo + sx * 60 * e, yP + 6], [pueblo + sx * 210 * e, yP + 40 * e], [1080 / 2 + sx * 60, y0 + alto + 20], [1080 / 2 + sx * 240, y0 + alto + 20], [pueblo + sx * 260 * e, yP + 34 * e], [pueblo + sx * 110 * e, yP + 4]], true);
  return (
    <g>
      <rect x={0} y={y0} width={1080} height={alto} fill={FONDO3.cielo} />
      {pulido ? <CieloPulido hz={hz} semilla={Math.round(hz)} /> : null}
      {pulido ? <CerrosPulido hz={hz} e={e} espejo={espejo} /> : (
        <Con d={M([[-20, hz], [150, hz - 70 * e], [330, hz - 30 * e], [560, hz - 110 * e], [820, hz - 50 * e], [1100, hz - 90 * e], [1100, hz + 4], [-20, hz + 4]])} fill={FONDO3.cerro} linea={FONDO3.lineaLejos} ancho={3} />
      )}
      <Con d={R(-20, hz, 1120, y0 + alto - hz)} fill={FONDO3.campo} linea={FONDO3.lineaMedia} ancho={3} />
      {pulido ? <CampoPulido hz={hz} y1={y0 + alto} semilla={Math.round(hz) + 7} /> : null}
      {/* variante `sinPueblo` (Karma, 2026-12-16): queda el altiplano, sin iglesia, casas ni camino */}
      {sinPueblo ? null : <Con d={camino} fill={FONDO3.camino} linea={FONDO3.caminoBorde} ancho={3} />}
      {sinPueblo ? null : <Pueblo x={pueblo} y={yP} e={e} espejo={espejo} />}
    </g>
  );
};

/* ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
 * RONDA 2 · fondos PULIDOS (Karma, 2026-12-16): «algunos fondos terminan siendo como hechos por niños de primaria… podemos mejorar.
 * Algunas sombras pueden ser añadidas en general». Todo lo de abajo SOLO se dibuja con `VarianteSh03.pulido` (la parte 2); sin
 * la bandera cada componente devuelve exactamente lo de la V4e. Mismo estilo: masas planas de un valor, un solo contorno, nada
 * más oscuro que la tinta; el detalle sube de valor muy poco (juntas, matas, nubes a 3–12 % de contraste) para que mande la
 * figura. Todo el azar sale de `azar()` con semilla; sin filtros (solo degradados y trazados).
 * ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════ */
const TI = TINTA.tinta, LU = TINTA.luz;
const memo = <T,>(clave: string, hace: () => T): T => {
  const c = (memo as unknown as { c: Map<string, unknown> }).c ?? ((memo as unknown as { c: Map<string, unknown> }).c = new Map());
  if (!c.has(clave)) c.set(clave, hace());
  return c.get(clave) as T;
};

/** los degradados compartidos: sombra de alero/cornisa, sombra de base del muro, bruma del horizonte, viñeta y charco de luz */
export const DefsPulido: React.FC = () => (
  <defs>
    <linearGradient id="fp-alero" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={TI} stopOpacity={0.15} /><stop offset="1" stopColor={TI} stopOpacity={0} /></linearGradient>
    <linearGradient id="fp-base" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={TI} stopOpacity={0.17} /><stop offset="1" stopColor={TI} stopOpacity={0} /></linearGradient>
    <linearGradient id="fp-bruma" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={FONDO3.cielo} stopOpacity={0.6} /><stop offset="1" stopColor={FONDO3.cielo} stopOpacity={0} /></linearGradient>
    <linearGradient id="fp-cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={LU} stopOpacity={0.2} /><stop offset="1" stopColor={LU} stopOpacity={0} /></linearGradient>
    <radialGradient id="fp-vineta" cx="0.5" cy="0.5" r="0.75"><stop offset="0.5" stopColor={TI} stopOpacity={0} /><stop offset="1" stopColor={TI} stopOpacity={0.13} /></radialGradient>
    <radialGradient id="fp-luz" cx="0.5" cy="0.38" r="0.62"><stop offset="0" stopColor={LU} stopOpacity={0.16} /><stop offset="1" stopColor={LU} stopOpacity={0} /></radialGradient>
  </defs>
);

/** hiladas de sillares: juntas (un trazado) y unos bloques apenas más oscuros (otro) */
const sillares = (semilla: number, y0: number, y1: number, hh: number, wmin: number, wmax: number, base?: number) => {
  const a = azar(semilla);
  let juntas = '', bloques = '';
  const yb = base ?? y1;
  for (let k = 0, y = yb; y > y0 - hh; k++, y -= hh) {
    const yt = Math.max(y - hh, y0 - 4), yy = Math.min(y, y1);
    if (yy <= yt) continue;
    juntas += `M-20 ${f1(yy)}H1100`;
    let x = -wmax * a.n();
    while (x < 1100) {
      const w = a.rango(wmin, wmax);
      if (x > -10) juntas += `M${f1(x)} ${f1(yt)}V${f1(yy)}`;
      if (a.n() < 0.2) bloques += R(x + 3, yt + 3, w - 6, yy - yt - 6);
      x += w;
    }
  }
  return { juntas, bloques };
};
/** líneas que fugan a un punto: arrancan en la línea `y0` y llegan a `y1` (suelo de baldosas o adoquines) */
const fugas = (cx: number, y0: number, y1: number, vpy: number, paso: number) => {
  let d = '';
  for (let k = -9; k <= 9; k++) {
    const x0 = cx + k * paso;
    d += `M${f1(x0)} ${f1(y0)}L${f1(cx + (x0 - cx) * ((y1 - vpy) / (y0 - vpy)))} ${f1(y1)}`;
  }
  return d;
};
/** una cresta de cerros (polilínea) con `amp` de sube y baja alrededor de `y`, cerrada hacia abajo hasta `yb` */
const cresta = (semilla: number, y: number, amp: number, yb: number, paso = 100) => {
  const a = azar(semilla);
  const pts: [number, number][] = [];
  for (let x = -40; x <= 1140; x += paso) pts.push([x, y - amp * a.n()]);
  return M([...pts, [1140, yb], [-40, yb]]);
};

const detalleSalon = (cx: number, piso: number, e: number) =>
  memo(`salon${cx}|${piso}|${e}`, () => {
    const zTop = piso - 120 * e;
    const { juntas, bloques } = sillares(31, 40, zTop, 130, 230, 340, zTop);
    const dovelas: string[] = [];
    for (let k = 1; k < 10; k++) {
      const th = Math.PI + (k * Math.PI) / 10;
      dovelas.push(`M${f1(cx + 300 * e * Math.cos(th))} ${f1(piso - 820 * e + 300 * e * Math.sin(th))}L${f1(cx + 380 * e * Math.cos(th))} ${f1(piso - 900 * e + 380 * e * Math.sin(th))}`);
    }
    let tableros = '';
    for (let x = -280 + ((cx * 7) % 300); x < 1100; x += 300 * e) tableros += R(x + 26 * e, zTop + 38 * e, 248 * e - 0, 56 * e);
    let dentil = R(-20, -20, 1120, 84);
    for (let x = 10; x < 1100; x += 64) dentil += R(x, 64, 34, 24);
    let baldosas = '';
    if (piso < 1880) {
      baldosas = fugas(cx, piso, 1940, piso - 520 * e, 150 * e);
      for (let y = piso + 360 * e; y < 1940; y += 250 * e + (y - piso) * 0.25) baldosas += `M-20 ${f1(y)}H1100`;
    }
    return {
      juntas, bloques,
      viga: dentil,
      vigaSombra: R(-20, 88, 1120, 100),
      sombraArco: ARCO(cx + 36 * e, piso - 900 * e + 22 * e, 760 * e, 900 * e - 22 * e),
      dovelas: dovelas.join(''),
      intradós: `M${f1(cx - 285 * e)} ${f1(zTop)}V${f1(piso - 820 * e)}A${f1(285 * e)} ${f1(285 * e)} 0 0 1 ${f1(cx + 285 * e)} ${f1(piso - 820 * e)}`,
      moldura: R(-20, zTop - 6 * e, 1120, 22 * e),
      tableros, baldosas,
    };
  });

const detallePlaza = (portada: number, e: number, piso: number, yc: number, xsVentana: number[]) =>
  memo(`plaza${portada}|${e}|${piso}|${yc}`, () => {
    const { juntas, bloques } = sillares(41, yc + 40 * e, piso, 90 * e, 190 * e, 280 * e);
    let ventanas = '', alfeizar = '';
    for (const x of xsVentana) {
      ventanas += R(x - 42 * e, yc + 142 * e, 84 * e, 136 * e) + `M${f1(x)} ${f1(yc + 150 * e)}V${f1(yc + 270 * e)}M${f1(x - 34 * e)} ${f1(yc + 210 * e)}H${f1(x + 34 * e)}`;
      alfeizar += R(x - 48 * e, yc + 270 * e, 96 * e, 12 * e);
    }
    let dovelas = '';
    for (let k = 1; k < 8; k++) {
      const th = Math.PI + (k * Math.PI) / 8;
      dovelas += `M${f1(portada + 125 * e * Math.cos(th))} ${f1(yc + 270 * e + 125 * e * Math.sin(th))}L${f1(portada + 168 * e * Math.cos(th))} ${f1(yc + 270 * e + 168 * e * Math.sin(th))}`;
    }
    const cerroAtras = cresta(43, yc - 150 * e, 120 * e, yc + 10, 110);
    const faceta = M([[180, yc - 120 * e], [420, yc - 70 * e], [260, yc + 10]]) + M([[700, yc - 160 * e], [1100, yc - 60 * e], [1100, yc + 10], [840, yc + 10]]);
    return {
      juntas, bloques, ventanas, alfeizar, dovelas, cerroAtras, faceta,
      sombraVano: `M${f1(portada - 110 * e)} ${f1(piso)}V${f1(yc + 270 * e)}A${f1(110 * e)} ${f1(110 * e)} 0 0 1 ${f1(portada + 110 * e)} ${f1(yc + 270 * e)}`,
      adoquines: fugas(portada, piso, 1940, piso - 420 * e, 120 * e),
    };
  });

/** nubes bajas y alargadas (lentes planos con la panza recta) en el cielo hasta `hz`, más una bruma de luz arriba */
export const CieloPulido: React.FC<{ hz: number; semilla: number }> = ({ hz, semilla }) => {
  const nubes = memo(`nubes${semilla}|${Math.round(hz)}`, () => {
    const a = azar(semilla);
    let d = '', fino = '';
    const n = 5;
    for (let i = 0; i < n; i++) {
      const w = a.rango(240, 460), h = a.rango(16, 26);
      const x = a.rango(-60, 1000 - w * 0.4), y = 150 + (i / n) * Math.max(200, hz - 520) + a.rango(-30, 40);
      d += `M${f1(x)} ${f1(y)}Q${f1(x + w * 0.3)} ${f1(y - h * 1.5)} ${f1(x + w * 0.55)} ${f1(y - h * 0.5)}Q${f1(x + w * 0.8)} ${f1(y - h * 1.2)} ${f1(x + w)} ${f1(y)}Z`;
      d += `M${f1(x + w * 0.2)} ${f1(y - 4)}q${f1(w * 0.25)} ${f1(-h * 1.7)} ${f1(w * 0.45)} ${f1(-h * 0.4)}q${f1(w * 0.2)} ${f1(h * 0.2)} ${f1(w * 0.28)} ${f1(h * 0.4)}Z`;
      fino += `M${f1(x + w * 0.1)} ${f1(y + 14)}h${f1(w * 0.55)}M${f1(x + w * 0.3)} ${f1(y + 24)}h${f1(w * 0.5)}`;
    }
    return { d, fino };
  });
  return (
    <g>
      <DefsPulido />
      <rect x={-20} y={0} width={1120} height={Math.max(10, hz)} fill="url(#fp-cielo)" />
      <path d={nubes.d} fill={tono(FONDO3.cielo, LU, 0.55)} opacity={0.75} />
      <path d={nubes.fino} stroke={tono(FONDO3.cielo, LU, 0.45)} strokeWidth={4} strokeLinecap="round" fill="none" opacity={0.7} />
    </g>
  );
};

/** dos filas de cerros detrás del cerro de siempre (valor atmosférico: más lejos, más cerca del cielo) y relieve en el de adelante */
const CerrosPulido: React.FC<{ hz: number; e: number; espejo?: boolean }> = ({ hz, e }) => {
  const g = memo(`cerros${Math.round(hz)}|${e}`, () => {
    const P: [number, number][] = [[-20, hz], [150, hz - 70 * e], [330, hz - 30 * e], [560, hz - 110 * e], [820, hz - 50 * e], [1100, hz - 90 * e], [1100, hz + 4], [-20, hz + 4]];
    let faceta = '', estratos = '';
    for (const i of [1, 3]) {
      const pk = P[i], v = P[i + 1];
      const base: [number, number] = [pk[0] + (v[0] - pk[0]) * 0.5, hz + 4];
      faceta += M([pk, v, base]);
      for (const t of [0.3, 0.55, 0.8]) {
        estratos += `M${f1(pk[0] + (base[0] - pk[0]) * t)} ${f1(pk[1] + (base[1] - pk[1]) * t)}L${f1(pk[0] + (v[0] - pk[0]) * t)} ${f1(pk[1] + (v[1] - pk[1]) * t)}`;
      }
    }
    return { P, faceta, estratos, lejos: cresta(71, hz - 105 * e, 95 * e, hz + 4, 90), medio: cresta(72, hz - 52 * e, 52 * e, hz + 4, 80) };
  });
  return (
    <g>
      <path d={g.lejos} fill={tono(FONDO3.cielo, FONDO3.cerroLejos, 0.55)} />
      <path d={g.medio} fill={tono(FONDO3.cerroLejos, FONDO3.cerro, 0.5)} stroke={FONDO3.lineaLejos} strokeWidth={2.5} strokeLinejoin="round" opacity={0.85} />
      <Con d={M(g.P)} fill={FONDO3.cerro} linea={FONDO3.lineaLejos} ancho={3} />
      <path d={g.faceta} fill={tono(FONDO3.cerro, TI, 0.13)} opacity={0.8} />
      <path d={g.estratos} stroke={FONDO3.lineaLejos} strokeWidth={2} fill="none" opacity={0.4} />
    </g>
  );
};

/** una mata de ichu con `n` hojas desde (x, y); `e` = escala */
const mataDe = (a: ReturnType<typeof azar>, x: number, y: number, e: number, claras: boolean) => {
  let d = '';
  const n = 6 + Math.floor(a.n() * 4);
  for (let i = 0; i < n; i++) {
    if (claras !== (i % 2 === 1)) continue;
    const ang = ((i / (n - 1)) * 2 - 1) * 0.62 + a.rango(-0.1, 0.1);
    const h = a.rango(26, 54) * e;
    const tx = x + Math.sin(ang) * h * 1.05, ty = y - Math.cos(ang) * h;
    d += `M${f1(x + (i - n / 2) * 1.4 * e)} ${f1(y)}Q${f1(x + Math.sin(ang) * h * 0.2)} ${f1(y - h * 0.7)} ${f1(tx)} ${f1(ty)}`;
  }
  return d;
};

/** el campo del altiplano desde el horizonte `hz` hasta `y1`: bruma, lomadas, matas de ichu con la escala de la perspectiva y piedras */
const CampoPulido: React.FC<{ hz: number; y1: number; semilla: number; matas?: boolean }> = ({ hz, y1, semilla, matas = true }) => {
  const g = memo(`campo${Math.round(hz)}|${y1}|${semilla}|${matas}`, () => {
    const a = azar(semilla);
    const largo = y1 - hz;
    let lomas = '', lomasOsc = '';
    [0.1, 0.3, 0.58].forEach((k, i) => {
      const yA = hz + largo * k, th = 24 + largo * 0.05 * (i + 1), j = () => a.rango(-18, 18);
      const d = `M-20 ${f1(yA)}C260 ${f1(yA + j())} 560 ${f1(yA + j())} 1100 ${f1(yA + j())}V${f1(yA + th)}C700 ${f1(yA + th + j())} 300 ${f1(yA + th + j())} -20 ${f1(yA + th)}Z`;
      if (i % 2 === 0) lomas += d; else lomasOsc += d;
    });
    let osc = '', cla = '', mont = '', piedras = '';
    if (matas) {
      const n = 62;
      const lista: { x: number; y: number; e: number }[] = [];
      for (let i = 0; i < n; i++) {
        const t = Math.pow(a.n(), 1.6);
        lista.push({ x: a.rango(-10, 1090), y: hz + 26 + t * (largo - 40), e: 0.42 + 1.2 * t });
      }
      lista.sort((p, q) => p.y - q.y);
      const a2 = azar(semilla + 1), a3 = azar(semilla + 1);
      for (const m of lista) {
        mont += `M${f1(m.x - 18 * m.e)} ${f1(m.y)}a${f1(18 * m.e)} ${f1(5 * m.e)} 0 1 0 ${f1(36 * m.e)} 0a${f1(18 * m.e)} ${f1(5 * m.e)} 0 1 0 ${f1(-36 * m.e)} 0Z`;
        osc += mataDe(a2, m.x, m.y, m.e, false);
        cla += mataDe(a3, m.x, m.y, m.e, true);
      }
      for (let i = 0; i < 24; i++) {
        const t = Math.pow(a.n(), 1.4), y = hz + 20 + t * (largo - 30), r = (6 + 12 * t) * a.rango(0.7, 1.3);
        const x = a.rango(0, 1080);
        piedras += `M${f1(x - r)} ${f1(y)}q${f1(r * 0.2)} ${f1(-r * 0.7)} ${f1(r)} ${f1(-r * 0.7)}q${f1(r * 0.8)} 0 ${f1(r)} ${f1(r * 0.7)}Z`;
      }
    }
    return { lomas, lomasOsc, osc, cla, mont, piedras };
  });
  return (
    <g>
      <DefsPulido />
      <path d={g.lomas} fill={tono(FONDO3.campo, LU, 0.28)} opacity={0.55} />
      <path d={g.lomasOsc} fill={tono(FONDO3.campo, TI, 0.12)} opacity={0.4} />
      <rect x={-20} y={hz} width={1120} height={Math.min(220, (y1 - hz) / 2)} fill="url(#fp-bruma)" />
      <path d={g.mont} fill={tono(FONDO3.campo, TI, 0.12)} opacity={0.5} />
      <path d={g.piedras} fill={tono(FONDO3.campo, TI, 0.16)} opacity={0.7} />
      <path d={g.osc} stroke={tono(FONDO3.campo, TI, 0.36)} strokeWidth={3} strokeLinecap="round" fill="none" opacity={0.7} />
      <path d={g.cla} stroke={tono(FONDO3.campo, LU, 0.55)} strokeWidth={2.6} strokeLinecap="round" fill="none" opacity={0.8} />
    </g>
  );
};

/** El altiplano de fondo de las escenas del campo (cielo + cerros + campo desde el horizonte `hz`). Sin `pulido`: lo de la V4e. */
export const Altiplano: React.FC<{ hz: number; matas?: boolean }> = ({ hz, matas = true }) => {
  const { pulido } = useContext(VarianteSh03);
  return (
    <g>
      <rect x={0} y={0} width={1080} height={1920} fill={FONDO3.cielo} />
      {pulido ? <CieloPulido hz={hz} semilla={Math.round(hz) + 3} /> : null}
      {pulido ? <CerrosPulido hz={hz} e={1.1} /> : null}
      <Con d={R(-20, hz, 1120, 1940 - hz)} fill={FONDO3.campo} linea={FONDO3.lineaMedia} ancho={3} />
      {pulido ? <CampoPulido hz={hz} y1={1920} semilla={Math.round(hz) + 9} matas={matas} /> : null}
    </g>
  );
};

/** Muro del salón y tablero de la mesa (`borde` = y del canto): sin `pulido`, las dos masas lisas de siempre. */
export const MuroMesa: React.FC<{ borde: number }> = ({ borde }) => {
  const { pulido } = useContext(VarianteSh03);
  const veta = pulido ? memo(`veta${borde}`, () => {
    const a = azar(88);
    let d = '';
    for (let i = 0; i < 9; i++) {
      const y = borde + 50 + i * ((1900 - borde) / 9) + a.rango(-12, 12), x0 = a.rango(-40, 200), x1 = a.rango(700, 1120);
      d += `M${f1(x0)} ${f1(y)}C${f1(x0 + 260)} ${f1(y - 9)} ${f1(x1 - 260)} ${f1(y + 9)} ${f1(x1)} ${f1(y - 2)}`;
    }
    return d;
  }) : '';
  return (
    <g>
      <Liso x={0} y={0} width={1080} height={1920} fill={FONDO3.palacio} />
      {pulido ? <rect x={-20} y={borde - 70} width={1120} height={70} fill="url(#fp-base)" /> : null}
      <Con d={R(-20, borde, 1120, 1940 - borde)} fill={FONDO3.plaza} />
      {pulido ? <path d={R(-20, borde, 1120, 16)} fill={tono(FONDO3.plaza, LU, 0.35)} /> : null}
      {pulido ? <path d={veta} stroke={FONDO3.lineaLejos} strokeWidth={2.5} fill="none" opacity={0.3} strokeLinecap="round" /> : null}
      {pulido ? <rect x={-20} y={borde + 16} width={1120} height={60} fill="url(#fp-alero)" /> : null}
      {pulido ? <DefsPulido /> : null}
    </g>
  );
};

type TipoLiso = 'ocre' | 'campo' | 'cielo' | 'palacio' | 'plaza';
const tipoDe = (fill: string): TipoLiso | null =>
  fill === FONDO3.ocre ? 'ocre' : fill === FONDO3.campo ? 'campo' : fill === FONDO3.cielo ? 'cielo' : fill === FONDO3.palacio ? 'palacio' : fill === FONDO3.plaza ? 'plaza' : null;

const DetalleLiso: React.FC<{ tipo: TipoLiso }> = ({ tipo }) => {
  const g = memo(`liso${tipo}`, () => {
    const a = azar(semillaTipo[tipo]);
    if (tipo === 'ocre') {
      let fibras = '';
      for (let i = 0; i < 70; i++) {
        const x = a.rango(0, 1080), y = a.rango(0, 1920), l = a.rango(10, 34), ang = a.rango(-0.5, 0.5);
        fibras += `M${f1(x)} ${f1(y)}l${f1(l * Math.cos(ang))} ${f1(l * Math.sin(ang))}`;
      }
      return { fibras };
    }
    if (tipo === 'palacio') return sillares(51, 0, 1920, 150, 250, 380);
    if (tipo === 'plaza') return sillares(61, 0, 1920, 110, 160, 270);
    return {};
  });
  return (
    <g>
      <DefsPulido />
      {tipo === 'cielo' ? <CieloPulido hz={1500} semilla={5} /> : null}
      {tipo === 'campo' ? <CampoPulido hz={-10} y1={1920} semilla={17} /> : null}
      {tipo === 'ocre' ? <path d={(g as { fibras: string }).fibras} stroke={tono(FONDO3.ocre, TI, 0.2)} strokeWidth={2} strokeLinecap="round" fill="none" opacity={0.3} /> : null}
      {tipo === 'palacio' || tipo === 'plaza' ? (
        <g>
          <path d={(g as { juntas: string }).juntas} stroke={FONDO3.lineaLejos} strokeWidth={2} fill="none" opacity={tipo === 'plaza' ? 0.34 : 0.28} />
          <path d={(g as { bloques: string }).bloques} fill={TI} opacity={0.035} />
        </g>
      ) : null}
      {tipo === 'ocre' ? <rect x={0} y={0} width={1080} height={1920} fill="url(#fp-luz)" /> : null}
      <rect x={0} y={0} width={1080} height={1920} fill="url(#fp-vineta)" />
    </g>
  );
};
const semillaTipo: Record<TipoLiso, number> = { ocre: 21, campo: 22, cielo: 23, palacio: 24, plaza: 25 };

/**
 * Sustituye al `<rect>` liso de fondo. Sin `pulido` es el mismo `<rect>`; con él, la masa conserva su valor y suma el detalle de
 * su material (fibra del papel y charco de luz en el ocre; ichu y piedras en el campo; nubes en el cielo; sillares en el muro;
 * adoquines en la plaza) y una viñeta suave. Un relleno que no es del fondo (papel) queda liso.
 */
export const Liso: React.FC<{ x: number; y: number; width: number; height: number; fill: string }> = (r) => {
  const { pulido } = useContext(VarianteSh03);
  const tipo = pulido ? tipoDe(r.fill) : null;
  if (!tipo) return <rect x={r.x} y={r.y} width={r.width} height={r.height} fill={r.fill} />;
  return (
    <g>
      <rect x={r.x} y={r.y} width={r.width} height={r.height} fill={r.fill} />
      <DetalleLiso tipo={tipo} />
    </g>
  );
};

/**
 * Sombra de contacto bajo una figura o un objeto: una elipse suave (tres capas de tinta muy tenue, sin filtros) en el punto de
 * apoyo `(x, y)`. `rx` = medio ancho; `ry` por defecto 0,13·rx. Sin `pulido` no dibuja nada. Va ANTES de la figura.
 */
export const SombraContacto: React.FC<{ x: number; y: number; rx: number; ry?: number; op?: number }> = ({ x, y, rx, ry, op = 1 }) => {
  const { pulido } = useContext(VarianteSh03);
  if (!pulido || op <= 0.002) return null;
  const h = ry ?? rx * 0.13;
  return (
    <g fill={TI} opacity={op}>
      <ellipse cx={x} cy={y} rx={rx} ry={h} opacity={0.06} />
      <ellipse cx={x + rx * 0.04} cy={y} rx={rx * 0.78} ry={h * 0.8} opacity={0.08} />
      <ellipse cx={x + rx * 0.06} cy={y} rx={rx * 0.5} ry={h * 0.58} opacity={0.12} />
    </g>
  );
};

/**
 * La sombra de contacto de una figura colocada con `c = { x, y, s }` (y = el cuello; los pies están a `s·(SUELO + 14)` debajo, como
 * en `cuelloDe`). Una elipse suave bajo los pies, ancha como la ropa. No dibuja nada si los pies caen fuera del cuadro. `op` = la
 * opacidad de entrada de la figura. Va ANTES de la figura.
 */
export const SombraPie: React.FC<{ c: { x: number; y: number; s: number }; ancho?: number; op?: number }> = ({ c, ancho = 82, op = 1 }) => {
  const pie = c.y + c.s * (SUELO + 14);
  if (pie > 1990 || pie < 100) return null;
  return <SombraContacto x={c.x} y={pie - 2 * c.s} rx={ancho * c.s} ry={ancho * c.s * 0.12} op={op} />;
};
