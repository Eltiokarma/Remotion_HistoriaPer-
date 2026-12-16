/**
 * sh03 · v3e · los FONDOS de los planos cercanos (lienzo de pantalla 1080 × 1920). Mismo estilo plano que `Lima.tsx`: masas de
 * un valor del ocre a la luz, un solo contorno, nada más oscuro que el muro (la tinta queda para el poder). Por qué está cada
 * fondo: `videos/shorts/ep1/sh03/v3/b1b2_v3e_planos.md` §2.
 */
import { useContext } from 'react';
import { FONDO3 } from '../Lima';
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
  const yc = cornisa ?? piso - 620 * e;
  const ventanas: string[] = [];
  for (let x = portada - 1400 * e; x < 1200; x += 190 * e) {
    if (Math.abs(x - portada) < 220 * e) continue;
    ventanas.push(R(x - 34 * e, yc + 150 * e, 68 * e, 120 * e));
  }
  return (
    <g>
      <rect x={0} y={0} width={1080} height={1920} fill={FONDO3.cielo} />
      <Con d={M([[-20, yc - 40 * e], [180, yc - 120 * e], [420, yc - 70 * e], [700, yc - 160 * e], [1100, yc - 60 * e], [1100, yc + 10], [-20, yc + 10]])} fill={FONDO3.cerroLejos} linea={FONDO3.lineaLejos} />
      <Con d={R(-20, yc, 1120, piso - yc)} fill={FONDO3.palacio} />
      <Con d={R(-20, yc, 1120, 34 * e)} fill={FONDO3.plaza} />
      {ventanas.map((d, i) => <Con key={i} d={d} fill={FONDO3.portada} />)}
      {/* la portada: un arco de piedra con su vano oscuro y el balcón encima */}
      <Con d={R(portada - 190 * e, yc + 90 * e, 380 * e, piso - yc - 90 * e)} fill={FONDO3.plaza} />
      <Con d={ARCO(portada, yc + 270 * e, 250 * e, piso - yc - 270 * e)} fill={FONDO3.portada} />
      <Con d={R(portada - 210 * e, yc + 60 * e, 420 * e, 30 * e)} fill={FONDO3.portada} />
      {/* el suelo de la plaza, con dos juntas que fugan */}
      <Con d={R(-20, piso, 1120, 1940 - piso)} fill={FONDO3.plaza} />
      <path d={`M-20 ${piso + 90 * e}H1100M-20 ${piso + 260 * e}H1100`} stroke={FONDO3.lineaLejos} strokeWidth={3} fill="none" />
    </g>
  );
};

/**
 * El salón del palacio (P2, P3, P8, P9): muro, zócalo, la portada en arco detrás del sitial (lo enmarca: el poder al centro) y
 * el piso. `cx` = centro del arco; `piso` = y del piso; `e` = escala del arco.
 */
export const FondoSalon: React.FC<{ cx: number; piso: number; e?: number }> = ({ cx, piso, e = 1 }) => (
  <g>
    <rect x={0} y={0} width={1080} height={1920} fill={FONDO3.palacio} />
    {/* la portada: marco de piedra y el vano de medio punto, más oscuro */}
    <Con d={ARCO(cx, piso - 900 * e, 760 * e, 900 * e)} fill={FONDO3.plaza} />
    <Con d={ARCO(cx, piso - 820 * e, 600 * e, 820 * e)} fill={FONDO3.manzana} />
    {/* el zócalo y el piso */}
    <Con d={R(-20, piso - 120 * e, 1120, 120 * e)} fill={FONDO3.techo} />
    <Con d={R(-20, piso, 1120, 1940 - piso)} fill={FONDO3.plaza} />
    <path d={`M-20 ${piso + 70 * e}H1100M-20 ${piso + 190 * e}H1100`} stroke={FONDO3.lineaLejos} strokeWidth={3} fill="none" />
  </g>
);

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
  const { sinPueblo } = useContext(VarianteSh03);
  const hz = y0 + (horizonte ?? alto * 0.42);
  const yP = hz + 40 * e;
  const sx = espejo ? -1 : 1;
  const camino = M([[pueblo + sx * 60 * e, yP + 6], [pueblo + sx * 210 * e, yP + 40 * e], [1080 / 2 + sx * 60, y0 + alto + 20], [1080 / 2 + sx * 240, y0 + alto + 20], [pueblo + sx * 260 * e, yP + 34 * e], [pueblo + sx * 110 * e, yP + 4]], true);
  return (
    <g>
      <rect x={0} y={y0} width={1080} height={alto} fill={FONDO3.cielo} />
      <Con d={M([[-20, hz], [150, hz - 70 * e], [330, hz - 30 * e], [560, hz - 110 * e], [820, hz - 50 * e], [1100, hz - 90 * e], [1100, hz + 4], [-20, hz + 4]])} fill={FONDO3.cerro} linea={FONDO3.lineaLejos} ancho={3} />
      <Con d={R(-20, hz, 1120, y0 + alto - hz)} fill={FONDO3.campo} linea={FONDO3.lineaMedia} ancho={3} />
      {/* variante `sinPueblo` (Karma, 2026-12-16): queda el altiplano, sin iglesia, casas ni camino */}
      {sinPueblo ? null : <Con d={camino} fill={FONDO3.camino} linea={FONDO3.caminoBorde} ancho={3} />}
      {sinPueblo ? null : <Pueblo x={pueblo} y={yP} e={e} espejo={espejo} />}
    </g>
  );
};
