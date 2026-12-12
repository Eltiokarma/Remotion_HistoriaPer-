import { useMemo } from 'react';
import { clamp } from '../../../direction/anim';
import { azar, semillaDe } from '../../../direction/azar';
import { TINTA } from '../../tinta/estilo';
import { FONDO2 } from './personajes2/Personaje2';
import { catmull, HORQUETA, muro, MURO_ALTO, polilinea, PUERTA, RAMALES, SITIAL, type Pt } from './mundo3';

/**
 * Fondo de Lima, v3d: el ESTILO PLANO del elenco aprobado (`personajes2/`). Masas de un solo valor con un solo contorno del
 * mismo grosor en todo (2 px de pantalla), sobre el ocre del canal. Sin achurado, sin aguada, sin filtros.
 *
 * Por qué cada masa (auditoría `auditoria_b1b2.md` §1; el informe `b1b2_v3d.md` §2 lo detalla):
 *  - cielo: aire para la corona y las fichas (B2–B5). Lo más claro: lo más lejos.
 *  - cerro: el pico detrás del sitial lo eleva (forma) y dice «Lima, con su cerro» sin rótulo.
 *  - palacio: «el sitial está en el palacio del virrey» (B1 «Arriba, en Lima»). Portada y balcón genéricos [VERIFICAR].
 *  - plaza: el suelo del poder, donde está el sitial.
 *  - dos filas de manzanas: alcanzan para decir «ciudad»; detrás del comerciante dan valor medio contra su ropa clara.
 *  - muralla y puerta: «aquí termina Lima», la frontera entre arriba y abajo (A12, C1). Le tapa al comerciante la cadera.
 *  - el camino real y sus tres ramales: «los de abajo» y dónde están (A12); es el conducto por el que sube la plata y baja el
 *    mando (C1). Se DIBUJA con «cobrándoles» (13,04 s): no está antes de que la voz hable de los de abajo.
 *  - tres pueblos, uno por ramal: el destino de cada ramal (iglesia y casas genéricas, sin nombre).
 * Lo que se fue: el río y las huertas (no responden a nada en 0–30 s; los surcos quedan para «pueblo vencido», C12).
 *
 * Escala de valor de lejos a cerca (gris 0–255, medido en el render): cielo ≈ 205 · cerro ≈ 190 · palacio y plaza ≈ 185–195 ·
 * manzanas ≈ 171 · muralla ≈ 140–125 · campo ≈ 160. Nada más oscuro que 120: la tinta (36) queda para las figuras del poder.
 * Lo sorteado sale de `azar` con semilla. Los grosores van en px de PANTALLA (se dividen por `s`).
 */
const hex = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
export const tono = (a: string, b: string, k: number) =>
  '#' + hex(a).map((v, i) => Math.round(v + (hex(b)[i] - v) * k).toString(16).padStart(2, '0')).join('').toUpperCase();

/** compatibilidad: los lavados de la v3 (mapa y contorno de la provincia de los bloques siguientes) */
export const LAVADO = {
  l1: tono(TINTA.papel, TINTA.medio, 0.22),
  l2: tono(TINTA.papel, TINTA.medio, 0.42),
  l3: tono(TINTA.papel, TINTA.medio, 0.65),
} as const;

const O = FONDO2.ocre, L = TINTA.luz, T = TINTA.tinta;
/** la escala de valor del fondo (lejos → cerca) */
export const FONDO3 = {
  ocre: O,
  cielo: tono(O, L, 0.46),
  cerroLejos: tono(O, L, 0.32),
  cerro: tono(O, L, 0.2),
  palacio: tono(O, L, 0.34),
  portada: tono(O, T, 0.2),
  plaza: tono(O, L, 0.26),
  manzana: O,
  techo: tono(O, T, 0.14),
  muro: tono(O, T, 0.26),
  muroFrente: tono(O, T, 0.36),
  campo: tono(O, T, 0.05),
  camino: tono(O, L, 0.62),
  caminoBorde: tono(O, T, 0.3),
  puebloMuro: tono(O, L, 0.44),
  puebloTecho: tono(O, T, 0.3),
  /** el único contorno del fondo, más claro lejos y más oscuro cerca (perspectiva de valor) */
  lineaLejos: tono(O, T, 0.28),
  lineaMedia: tono(O, T, 0.42),
  lineaCerca: tono(O, T, 0.56),
} as const;

const X0 = -700, X1 = 1780, Y0 = -700, Y1 = 2300;
const f1 = (n: number) => Math.round(n * 10) / 10;
const M = (pts: [number, number][], cierra = true) => 'M' + pts.map(([x, y]) => `${f1(x)} ${f1(y)}`).join('L') + (cierra ? 'Z' : '');
const rect = (x: number, y: number, w: number, h: number) => `M${f1(x)} ${f1(y)}h${f1(w)}v${f1(h)}h${f1(-w)}Z`;

/** los caminos: el tronco (puerta → horqueta) y cada ramal hasta su pueblo, como polilíneas suaves */
export const CAMINO_TRONCO: Pt[] = catmull([{ x: PUERTA.x, y: PUERTA.y + MURO_ALTO - 6 }, { x: 562, y: 790 }, HORQUETA], 10);
export const CAMINO_RAMAL = RAMALES.map((r) => catmull([...r.via, r.pueblo], 12));

/** un pueblo esquemático: plaza clara, iglesia con torre y tres casas. Origen = el centro de la plaza; `e` = escala */
const pueblo = (o: Pt, e: number, a: ReturnType<typeof azar>) => {
  const P = (x: number, y: number): [number, number] => [o.x + x * e, o.y + y * e];
  const plaza = M([P(-70, -8), P(70, -8), P(84, 22), P(-84, 22)]);
  const iglesia = M([P(-40, -70), P(40, -70), P(40, -8), P(-40, -8)]) + M([P(-48, -70), P(0, -100), P(48, -70)]);
  const torre = M([P(46, -130), P(74, -130), P(74, -8), P(46, -8)]) + M([P(42, -130), P(60, -152), P(78, -130)]);
  const puerta = `M${f1(o.x - 10 * e)} ${f1(o.y - 8 * e)}v${f1(-26 * e)}a${f1(10 * e)} ${f1(10 * e)} 0 0 1 ${f1(20 * e)} 0v${f1(26 * e)}Z`;
  let casas = '', techos = '';
  for (const [dx, lado] of [[-110, -1], [-150, -1], [120, 1]] as const) {
    const w = a.rango(36, 48), h = a.rango(24, 32), x = dx + (lado < 0 ? -w / 2 : 0), y = -8 - h + a.rango(4, 14);
    casas += M([P(x, y), P(x + w, y), P(x + w, y + h), P(x, y + h)]);
    techos += M([P(x - 4, y), P(x + w / 2, y - 16), P(x + w + 4, y)]);
  }
  return { plaza, iglesia, torre, puerta, casas, techos };
};

const geometria = () => {
  const a = azar(semillaDe('sh03-lima-v3d'));
  // ── el cerro lejano y el cerro con el pico detrás del sitial
  const lejos = M([[X0, 300], [-200, 236], [60, 214], [260, 250], [420, 232], [520, 262], [980, 248], [1180, 206], [1420, 236], [X1, 214], [X1, 320], [X0, 320]]);
  const cerroPts: [number, number][] = [[430, 330], [540, 260], [640, 190], [SITIAL.x, 148], [800, 186], [930, 250], [1060, 300], [1140, 330]];
  const cerro = M(cerroPts);
  // ── el palacio detrás del sitial: fachada, portada con arco y un balcón corrido [VERIFICAR la fachada de 1696]
  const palacio = rect(500, 326, 440, 150);
  const cornisa = `M500 344H940`;
  const ventanas = Array.from({ length: 6 }, (_, i) => i).filter((i) => i !== 2 && i !== 3)
    .map((i) => rect(526 + i * 66, 372, 26, 40)).join('');
  const portada = `M${SITIAL.x - 56} 476V398a56 50 0 0 1 112 0V476Z`;
  const balcon = rect(SITIAL.x - 96, 356, 192, 16);
  // ── la plaza, delante del palacio
  const plaza = M([[470, 476], [970, 476], [1010, 560], [430, 560]]);
  // ── dos filas de manzanas a cada lado de la plaza, y dos torres lejanas en el horizonte de la ciudad
  let manzanas = '', techos = '';
  for (const [fila, y0] of [[0, 488], [1, 600]] as const) {
    for (let x = X0 + fila * 40; x < X1; x += a.rango(150, 176)) {
      const w = a.rango(110, 130), h = 70;
      const enPlaza = x + w > 410 && x < 1030 && y0 < 560;
      if (enPlaza || y0 + h > muro(x) - 6 || y0 + h > muro(x + w) - 6) continue;
      manzanas += rect(x, y0 + 14, w, h - 14);
      techos += rect(x, y0, w, 14);
    }
  }
  const torres = [[200, 330], [1110, 336]].map(([x, y]) => rect(x, y, 34, 150 - (y - 330)) + M([[x - 4, y], [x + 17, y - 26], [x + 38, y]])).join('');
  const caserio = M([[X0, 480], [X0, 400], [-300, 400], [-300, 372], [40, 372], [40, 392], [480, 392], [480, 480]]) +
    M([[960, 480], [960, 396], [1300, 396], [1300, 380], [X1, 380], [X1, 480]]);
  // ── la muralla (1684–1687 [VERIFICAR]) con baluartes y la puerta
  const cara: [number, number][] = [], base: [number, number][] = [], frente: [number, number][] = [];
  for (let x = X0; x <= X1; x += 20) { cara.push([x, muro(x)]); base.push([x, muro(x) + 22]); frente.push([x, muro(x) + MURO_ALTO]); }
  const muroCara = M([...cara, ...[...base].reverse()]);
  const muroFrente = M([...base, ...[...frente].reverse()]);
  let baluartes = '';
  for (let x = X0 + 130; x < X1; x += 240) {
    if (Math.abs(x - PUERTA.x) < 120) continue;
    const y = muro(x);
    baluartes += M([[x - 36, y + 20], [x - 42, y + 44], [x, y + 70], [x + 42, y + 44], [x + 36, y + 20]]);
  }
  const px = PUERTA.x, py = PUERTA.y;
  const puerta = M([[px - 38, py - 34], [px + 38, py - 34], [px + 38, py + MURO_ALTO], [px - 38, py + MURO_ALTO]]) + M([[px - 46, py - 34], [px, py - 60], [px + 46, py - 34]]);
  const vano = `M${px - 17} ${py + MURO_ALTO}v-40a17 17 0 0 1 34 0v40Z`;
  // ── el campo fuera de la muralla (de la cara para abajo: tapa al comerciante de la cadera abajo)
  const campo = M([...cara, [X1, Y1], [X0, Y1]]);
  // ── los pueblos
  const pueblos = RAMALES.map((r) => ({ id: r.id, ...pueblo(r.pueblo, r.id === 'C' ? 0.95 : 0.8, a) }));
  return { lejos, cerro, palacio, cornisa, ventanas, portada, balcon, plaza, manzanas, techos, torres, caserio, muroCara, muroFrente, baluartes, puerta, vano, campo, pueblos };
};

/** la región por encima de la cara de la muralla: recorta al comerciante (la muralla le tapa la cadera) */
export const SOBRE_MURO = (() => {
  const pts: [number, number][] = [];
  for (let x = X0; x <= X1; x += 20) pts.push([x, muro(x) + 2]);
  return M([[X0, Y0], [X1, Y0], ...[...pts].reverse()]);
})();

/** Lima en el mundo, de lo lejano a la plaza (detrás de las figuras). `s` = escala de la cámara. */
export const Lima: React.FC<{ s: number }> = ({ s }) => {
  const g = useMemo(geometria, []);
  const w = (px: number) => px / s;
  const con = (d: string, relleno: string, linea: string) => (
    <g>
      <path d={d} fill={relleno} />
      <path d={d} fill="none" stroke={linea} strokeWidth={w(2)} strokeLinejoin="round" strokeLinecap="round" />
    </g>
  );
  return (
    <g>
      <rect x={X0} y={Y0} width={X1 - X0} height={Y1 - Y0} fill={FONDO3.cielo} />
      {con(g.lejos, FONDO3.cerroLejos, FONDO3.lineaLejos)}
      {con(g.cerro, FONDO3.cerro, FONDO3.lineaLejos)}
      {con(g.caserio, FONDO3.manzana, FONDO3.lineaMedia)}
      {con(g.torres, FONDO3.manzana, FONDO3.lineaMedia)}
      {con(g.palacio, FONDO3.palacio, FONDO3.lineaMedia)}
      <path d={g.cornisa} stroke={FONDO3.lineaMedia} strokeWidth={w(2)} />
      {con(g.ventanas, FONDO3.portada, FONDO3.lineaMedia)}
      {con(g.balcon, FONDO3.portada, FONDO3.lineaMedia)}
      {con(g.portada, FONDO3.portada, FONDO3.lineaMedia)}
      {con(g.plaza, FONDO3.plaza, FONDO3.lineaMedia)}
      {con(g.manzanas, FONDO3.manzana, FONDO3.lineaMedia)}
      {con(g.techos, FONDO3.techo, FONDO3.lineaMedia)}
    </g>
  );
};

/**
 * Lo que va DELANTE del comerciante: la muralla, el campo, el camino y los pueblos (le tapan la cadera). `camino` 0–1: el tronco
 * del camino y después los tres ramales se dibujan desde la puerta; `pueblos` 0–1 por ramal (en el orden de `RAMALES`): el
 * pueblo entra cuando su ramal llega.
 */
export const LimaFrente: React.FC<{ s: number; camino: number; pueblos: number[] }> = ({ s, camino, pueblos }) => {
  const g = useMemo(geometria, []);
  const w = (px: number) => px / s;
  const con = (d: string, relleno: string, linea: string) => (
    <g>
      <path d={d} fill={relleno} />
      <path d={d} fill="none" stroke={linea} strokeWidth={w(2)} strokeLinejoin="round" strokeLinecap="round" />
    </g>
  );
  const kTronco = clamp(camino / 0.35);
  const kRamal = clamp((camino - 0.3) / 0.7);
  const via = (pts: Pt[], k: number, key: string) => (k > 0.002 ? (
    <g key={key}>
      <path d={polilinea(pts)} fill="none" stroke={FONDO3.caminoBorde} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round"
        pathLength={1} strokeDasharray={k < 0.999 ? `${k} 1` : undefined} />
      <path d={polilinea(pts)} fill="none" stroke={FONDO3.camino} strokeWidth={22 - w(4)} strokeLinecap="round" strokeLinejoin="round"
        pathLength={1} strokeDasharray={k < 0.999 ? `${k} 1` : undefined} />
    </g>
  ) : null);
  return (
    <g>
      <path d={g.campo} fill={FONDO3.campo} />
      {via(CAMINO_TRONCO, kTronco, 'tronco')}
      {CAMINO_RAMAL.map((pts, i) => via(pts, kRamal, `r${i}`))}
      {g.pueblos.map((p, i) => {
        const k = pueblos[i] ?? 0;
        if (k <= 0.002) return null;
        const r = RAMALES[i];
        // el pueblo crece desde su plaza (natural): aparece cuando su ramal llega
        return (
          <g key={p.id} opacity={clamp(k * 2)} transform={`translate(${r.pueblo.x} ${r.pueblo.y}) scale(${(0.85 + 0.15 * k).toFixed(4)}) translate(${-r.pueblo.x} ${-r.pueblo.y})`}>
            {con(p.plaza, FONDO3.camino, FONDO3.lineaCerca)}
            {con(p.casas, FONDO3.puebloMuro, FONDO3.lineaCerca)}
            {con(p.techos, FONDO3.puebloTecho, FONDO3.lineaCerca)}
            {con(p.iglesia, FONDO3.puebloMuro, FONDO3.lineaCerca)}
            {con(p.torre, FONDO3.puebloMuro, FONDO3.lineaCerca)}
            {con(p.puerta, FONDO3.puebloTecho, FONDO3.lineaCerca)}
          </g>
        );
      })}
      {/* la muralla, encima del arranque del camino */}
      {con(g.muroFrente, FONDO3.muroFrente, FONDO3.lineaCerca)}
      {con(g.muroCara, FONDO3.muro, FONDO3.lineaCerca)}
      {con(g.baluartes, FONDO3.muro, FONDO3.lineaCerca)}
      {con(g.puerta, FONDO3.muro, FONDO3.lineaCerca)}
      {con(g.vano, FONDO3.muroFrente, FONDO3.lineaCerca)}
    </g>
  );
};
