import { useMemo } from 'react';
import { azar, semillaDe } from '../../../direction/azar';
import { TINTA } from '../../tinta/estilo';
import { puntaTronco } from './piezas';

/**
 * Fondo de Lima a fines del siglo XVII, en tinta y contraste suave (bloque1_v2_diseno.md §3 y §5). Vista de pájaro desde el sur:
 * arriba lo lejano (el mar al oeste, el cerro San Cristóbal, el Rímac), abajo lo cercano (la plaza, el damero, la muralla con
 * su puerta y las huertas). Vive en coordenadas de MUNDO (el mismo mundo del árbol, de x −620 a 1720 y de y −260 a 935): el
 * sillón queda delante del palacio y el tronco sale de Lima por la puerta de la muralla.
 *
 * Es una RECONSTRUCCIÓN ESQUEMÁTICA: torres, baluartes, puerta y portales son formas genéricas, no documentales; ninguna iglesia
 * se nombra. Datos de época y su estado en `bloque1_v2_diseno.md` §5 (los [VERIFICAR] van a fuentes).
 *
 * Valores: mezclas del papel con el medio (misma familia de matiz que la hoja S). Rango del fondo 159–234 de gris; las figuras
 * se quedan con la tinta (36). Lejos más claro, cerca más oscuro (perspectiva atmosférica). Lo sorteado sale de `azar` con semilla;
 * todo lo demás se calcula. Los grosores van en px de PANTALLA: se dividen por `s` (escala de la cámara).
 */

const hex = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
/** mezcla en sRGB codificado, redondeada a hex (las cifras medidas de §3 son de estos hex) */
const tono = (a: string, b: string, k: number) =>
  '#' + hex(a).map((v, i) => Math.round(v + (hex(b)[i] - v) * k).toString(16).padStart(2, '0')).join('').toUpperCase();

export const LAVADO = {
  /** #D6CAB7 · gris 203 · 1,13:1 con el papel — lo lejano */
  l1: tono(TINTA.papel, TINTA.medio, 0.22),
  /** #CEBEA9 · gris 192 · 1,27:1 — techos y fachadas */
  l2: tono(TINTA.papel, TINTA.medio, 0.42),
  /** #C3B099 · gris 179 · 1,47:1 — líneas del fondo */
  l3: tono(TINTA.papel, TINTA.medio, 0.65),
} as const;

const f1 = (n: number) => Math.round(n * 10) / 10;
const M = (pts: [number, number][], cierra = true) => 'M' + pts.map(([x, y]) => `${f1(x)} ${f1(y)}`).join('L') + (cierra ? 'Z' : '');

/** borde de la muralla (arco: lo más cercano al centro, los extremos se van hacia el norte) */
export const muro = (x: number) => 845 - 0.00011 * (x - 520) ** 2;
/** el río Rímac: línea media */
const rio = (x: number) => 318 + 10 * Math.sin(x / 260);
const X0 = -620, X1 = 1720;

/** la puerta: donde el tronco cruza la muralla (se busca sobre la curva del tronco) */
export const PUERTA = (() => {
  let mejor = { x: 355, y: 842, d: Infinity };
  for (let i = 0; i <= 400; i++) {
    const p = puntaTronco(i / 400);
    const d = Math.abs(p.y - muro(p.x));
    if (d < mejor.d) mejor = { x: p.x, y: muro(p.x), d };
  }
  return { x: mejor.x, y: mejor.y };
})();

type Geo = {
  mar: string; marAchurado: string; costa: string;
  lejos: string; cerro: string; cerroAchurado: string;
  rioD: string; rioBordes: string; rioOndas: string;
  palacio: string; palacioDetalle: string; balcones: string;
  plaza: string; iglesia: string; iglesiaDetalle: string; portales: string; arcos: string;
  techos: string; frentes: string; patios: string; torres: string; torresDetalle: string;
  muroCara: string; muroFrente: string; muroLinea: string; baluartes: string; puerta: string; puertaVano: string;
  chacras: string; surcos: string; arboles: string; caminoD: string;
};

const geometria = (): Geo => {
  const a = azar(semillaDe('sh03-lima'));

  // ── el mar al oeste, hasta la raya del horizonte (y 170) ──
  const costaPts: [number, number][] = [[205, 170], [150, 196], [70, 222], [-40, 246], [-200, 270], [-400, 288], [X0, 300]];
  const mar = M([[X0, 170], ...costaPts]);
  const marAchurado = Array.from({ length: 14 }, (_, i) => 176 + i * 9)
    .map((y) => {
      // la línea llega hasta la costa a esa altura
      let xc = X0;
      for (let j = 0; j < costaPts.length - 1; j++) {
        const [xa, ya] = costaPts[j], [xb, yb] = costaPts[j + 1];
        if ((y - ya) * (y - yb) <= 0) xc = xa + ((y - ya) / (yb - ya || 1)) * (xb - xa);
      }
      return y <= 300 ? `M${X0} ${y}H${f1(xc - 6)}` : '';
    }).join('');
  const costa = M(costaPts, false);

  // ── cerros lejanos a la derecha y el cerro San Cristóbal ──
  const lejosPts: [number, number][] = [[880, 300], [930, 232], [1060, 168], [1180, 196], [1320, 140], [1460, 178], [1600, 120], [X1, 150], [X1, 300]];
  const lejos = M(lejosPts);
  const cerroPts: [number, number][] = [[340, 306], [430, 262], [520, 168], [610, 90], [690, 44], [742, 52], [800, 104], [900, 176], [1010, 236], [1130, 272], [1240, 300]];
  const cerro = M(cerroPts);
  // achurado del lado en sombra (la luz viene de arriba a la izquierda): trazos cortos paralelos a la pendiente
  const cerroAchurado = Array.from({ length: 26 }, (_, i) => {
    const x = 752 + i * 17 + a.rango(-4, 4);
    // altura de la ladera en x (interpolada sobre el contorno)
    let yl = 300;
    for (let j = 0; j < cerroPts.length - 1; j++) {
      const [xa, ya] = cerroPts[j], [xb, yb] = cerroPts[j + 1];
      if (x >= xa && x <= xb) yl = ya + ((x - xa) / (xb - xa)) * (yb - ya);
    }
    const y0 = yl + 16 + a.rango(0, 10), largo = a.rango(26, 70);
    return y0 + largo < 300 ? `M${f1(x)} ${f1(y0)}l${f1(largo * 0.42)} ${f1(largo)}` : '';
  }).join('');

  // ── el Rímac ──
  const arriba: [number, number][] = [], abajo: [number, number][] = [];
  for (let x = X0; x <= X1; x += 40) { arriba.push([x, rio(x) - 17]); abajo.push([x, rio(x) + 17]); }
  const rioD = M([...arriba, ...abajo.reverse()]);
  const rioBordes = M(arriba, false) + M([...abajo].reverse(), false);
  const rioOndas = Array.from({ length: 22 }, (_, i) => {
    const x = X0 + 60 + i * 104 + a.rango(-20, 20), y = rio(x) + a.rango(-7, 7);
    return `M${f1(x)} ${f1(y)}h${f1(a.rango(24, 46))}`;
  }).join('');

  // ── el palacio del virrey, al norte de la plaza (detrás del sillón) ──
  const palacio = M([[300, 422], [930, 422], [930, 506], [300, 506]]);
  const palacioDetalle = 'M300 438H930' + Array.from({ length: 4 }, (_, i) => `M${380 + i * 160} 506v-26a16 16 0 0 1 32 0v26`).join('');
  const balcones = Array.from({ length: 14 }, (_, i) => `M${312 + i * 44} 448h24v24h-24Z`).join('');

  // ── la plaza mayor, la iglesia del lado este y los portales del oeste (formas genéricas) ──
  const plaza = M([[300, 514], [930, 514], [968, 652], [262, 652]]);
  const iglesia = M([[944, 470], [1080, 470], [1080, 646], [944, 646]])
    + M([[950, 470], [950, 372], [992, 372], [992, 470]]) + M([[1032, 470], [1032, 372], [1074, 372], [1074, 470]]);
  const iglesiaDetalle = 'M950 372a21 18 0 0 1 42 0M1032 372a21 18 0 0 1 42 0M971 354v-14M1053 354v-14'
    + 'M992 520a20 20 0 0 1 40 0v52h-40Z' + 'M950 400h42M1032 400h42';
  const portales = M([[120, 520], [292, 520], [292, 612], [120, 612]]);
  const arcos = Array.from({ length: 5 }, (_, i) => `M${128 + i * 33} 612v-28a12 12 0 0 1 24 0v28`).join('');

  // ── el damero: manzanas con patio y su cara sur, en filas hasta la muralla ──
  let techos = '', frentes = '', patios = '';
  const cuadras: { x: number; y: number; w: number }[] = [];
  const filas = [514, 600, 686, 772];
  for (const [fi, y0] of filas.entries()) {
    let x = X0 + a.rango(-60, 0) + fi * 37;
    while (x < X1) {
      const w = a.rango(104, 132), h = 56;
      const enPlaza = x + w > 240 && x < 1000 && y0 < 655;
      const enPalacio = y0 < 510;
      const fuera = y0 + h + 18 > muro(x) - 8 || y0 + h + 18 > muro(x + w) - 8;
      if (!enPlaza && !enPalacio && !fuera) {
        techos += M([[x, y0], [x + w, y0], [x + w, y0 + h], [x, y0 + h]]);
        frentes += M([[x, y0 + h], [x + w, y0 + h], [x + w, y0 + h + 14], [x, y0 + h + 14]]);
        patios += M([[x + 24, y0 + 14], [x + w - 24, y0 + 14], [x + w - 24, y0 + h - 12], [x + 24, y0 + h - 12]]);
        cuadras.push({ x, y: y0, w });
      }
      x += w + a.rango(18, 24);
    }
  }
  // cinco torres repartidas con semilla entre las manzanas (ninguna con nombre)
  const lugares = [0.14, 0.33, 0.52, 0.71, 0.88].map((u) => cuadras[Math.min(cuadras.length - 1, Math.floor(u * cuadras.length + a.rango(-2, 2)))]);
  let torres = '', torresDetalle = '';
  for (const c of lugares) {
    if (!c) continue;
    const tx = c.x + c.w * a.rango(0.2, 0.7), alto = a.rango(52, 78);
    torres += M([[tx, c.y + 6], [tx, c.y + 6 - alto], [tx + 22, c.y + 6 - alto], [tx + 22, c.y + 6]]);
    torresDetalle += `M${f1(tx)} ${f1(c.y + 6 - alto)}a11 10 0 0 1 22 0M${f1(tx + 11)} ${f1(c.y - 4 - alto)}v-10M${f1(tx + 6)} ${f1(c.y + 20 - alto)}h10v14h-10Z`;
  }

  // ── la muralla (1684–1687 [VERIFICAR]) con baluartes y la puerta por donde sale el tronco ──
  const cara: [number, number][] = [], base: [number, number][] = [], frente: [number, number][] = [];
  for (let x = X0; x <= X1; x += 20) { cara.push([x, muro(x)]); base.push([x, muro(x) + 16]); frente.push([x, muro(x) + 34]); }
  const muroCara = M([...cara, ...[...base].reverse()]);
  const muroFrente = M([...base, ...[...frente].reverse()]);
  const muroLinea = M(cara, false);
  let baluartes = '';
  for (let x = X0 + 110; x < X1; x += 205) {
    if (Math.abs(x - PUERTA.x) < 90) continue;
    const y = muro(x);
    baluartes += M([[x - 38, y + 16], [x - 44, y + 46], [x, y + 74], [x + 44, y + 46], [x + 38, y + 16]]);
  }
  const px = PUERTA.x, py = PUERTA.y;
  const puerta = M([[px - 34, py - 30], [px + 34, py - 30], [px + 34, py + 34], [px - 34, py + 34]]) + M([[px - 40, py - 30], [px, py - 52], [px + 40, py - 30]]);
  const puertaVano = `M${f1(px - 16)} ${f1(py + 34)}v-34a16 16 0 0 1 32 0v34Z`;

  // ── huertas fuera de la muralla: chacras con surcos, árboles y el camino que sale de la puerta hacia el sur ──
  // (punto 1: llenan la mitad de abajo del cuadro en E1 sin competir: lavado 1 y líneas en lavado 3, y se desvanecen en y 1000–1110)
  const camino = (y: number) => PUERTA.x + (y - PUERTA.y) * -0.12;
  let chacras = '', surcos = '', arboles = '';
  for (let x = X0 + 10; x < X1; x += a.rango(138, 162)) {
    let y = muro(x) + 58 + a.rango(0, 14);
    let fila = 0;
    while (y < 1300) {
      const w = a.rango(112, 134), h = a.rango(40, 50);
      const libre = Math.abs(x + w / 2 - camino(y + h / 2)) > w / 2 + 26;
      if (libre && y + h > muro(x) + 50 && y + h > muro(x + w) + 50) {
        chacras += M([[x, y], [x + w, y], [x + w, y + h], [x, y + h]]);
        const diagonal = (fila + Math.round(x / 150)) % 2 === 0;
        for (let k = 1; k < 4; k++) {
          surcos += diagonal
            ? `M${f1(x + (k * w) / 4 - 10)} ${f1(y + h - 6)}l20 ${f1(-(h - 12))}`
            : `M${f1(x + 8)} ${f1(y + (k * h) / 4)}h${f1(w - 16)}`;
        }
      }
      if (a.n() < 0.35) {
        const ax = x + a.rango(0, w), ay = y + h + 9, r = a.rango(7, 11);
        if (Math.abs(ax - camino(ay)) > 30) arboles += `M${f1(ax - r)} ${f1(ay)}a${f1(r)} ${f1(r)} 0 1 0 ${f1(2 * r)} 0a${f1(r)} ${f1(r)} 0 1 0 ${f1(-2 * r)} 0Z`;
      }
      y += h + a.rango(16, 22);
      fila++;
    }
  }
  const caminoD = M([[camino(PUERTA.y + 34) - 16, PUERTA.y + 34], [camino(1320) - 20, 1320], [camino(1320) + 20, 1320], [camino(PUERTA.y + 34) + 16, PUERTA.y + 34]]);

  return {
    mar, marAchurado, costa, lejos, cerro, cerroAchurado, rioD, rioBordes, rioOndas, palacio, palacioDetalle, balcones, plaza,
    iglesia, iglesiaDetalle, portales, arcos, techos, frentes, patios, torres, torresDetalle, muroCara, muroFrente, muroLinea,
    baluartes, puerta, puertaVano, chacras, surcos, arboles, caminoD,
  };
};

/** Lima en el mundo. `s` = escala de la cámara (los grosores se dan en px de pantalla). */
export const Lima: React.FC<{ s: number }> = ({ s }) => {
  const g = useMemo(geometria, []);
  const w = (px: number) => px / s;
  const linea = (d: string, color: string, px: number, extra?: React.SVGProps<SVGPathElement>) => (
    <path d={d} fill="none" stroke={color} strokeWidth={w(px)} strokeLinecap="round" strokeLinejoin="round" {...extra} />
  );
  return (
    <g>
      <defs>
        <linearGradient id="sh3v3-lima-g" gradientUnits="userSpaceOnUse" x1={0} y1={1190} x2={0} y2={1320}>
          <stop offset={0} stopColor="#fff" stopOpacity={1} />
          <stop offset={1} stopColor="#fff" stopOpacity={0} />
        </linearGradient>
        <mask id="sh3v3-lima" maskUnits="userSpaceOnUse" x={X0} y={-300} width={X1 - X0} height={1700}>
          <rect x={X0} y={-300} width={X1 - X0} height={1700} fill="url(#sh3v3-lima-g)" />
        </mask>
      </defs>
      <g mask="url(#sh3v3-lima)">
        {/* lejos: el mar al oeste y los cerros */}
        {linea(g.marAchurado, LAVADO.l3, 1.4)}
        {linea(g.costa, LAVADO.l3, 1.8)}
        {linea(`M${X0} 170H205`, LAVADO.l3, 1.6)}
        <path d={g.lejos} fill={LAVADO.l1} opacity={0.7} />
        {linea(g.lejos.replace(/L1720 300Z$/, ''), LAVADO.l3, 1.4)}
        <path d={g.cerro} fill={LAVADO.l1} />
        {linea(g.cerro.replace(/Z$/, ''), LAVADO.l3, 2)}
        {linea(g.cerroAchurado, LAVADO.l3, 1.5)}
        {/* el Rímac, en luz: lo más claro del fondo */}
        <path d={g.rioD} fill={TINTA.luz} />
        {linea(g.rioBordes, LAVADO.l3, 1.5)}
        {linea(g.rioOndas, LAVADO.l3, 1.3)}
        {/* el palacio, la plaza, la iglesia y los portales */}
        <path d={g.palacio} fill={LAVADO.l2} />
        <path d={g.balcones} fill={LAVADO.l3} />
        {linea(g.palacio + g.palacioDetalle, LAVADO.l3, 1.6)}
        <path d={g.plaza} fill={TINTA.luz} />
        {linea(g.plaza, LAVADO.l3, 1.6)}
        <path d={g.iglesia} fill={LAVADO.l2} />
        {linea(g.iglesia + g.iglesiaDetalle, TINTA.medio, 1.6)}
        <path d={g.portales} fill={LAVADO.l2} />
        {linea(g.portales + g.arcos, LAVADO.l3, 1.6)}
        {/* el damero */}
        <path d={g.frentes} fill={LAVADO.l3} />
        <path d={g.techos} fill={LAVADO.l2} />
        <path d={g.patios} fill={LAVADO.l1} />
        {linea(g.techos, LAVADO.l3, 1.4)}
        <path d={g.torres} fill={LAVADO.l2} />
        {linea(g.torres + g.torresDetalle, TINTA.medio, 1.5)}
        {/* la muralla, lo más cercano: líneas en medio */}
        <path d={g.muroFrente} fill={LAVADO.l3} />
        <path d={g.muroCara} fill={LAVADO.l2} />
        <path d={g.baluartes} fill={LAVADO.l2} />
        {linea(g.baluartes, TINTA.medio, 1.6)}
        {linea(g.muroLinea, TINTA.medio, 2)}
        <path d={g.puerta} fill={LAVADO.l2} />
        <path d={g.puertaVano} fill={LAVADO.l3} />
        {linea(g.puerta + g.puertaVano, TINTA.medio, 1.6)}
        {/* las huertas */}
        <path d={g.chacras} fill={LAVADO.l1} />
        {linea(g.chacras, LAVADO.l3, 1.3)}
        {linea(g.surcos, LAVADO.l3, 1.3)}
        <path d={g.caminoD} fill={TINTA.luz} />
        {linea(g.caminoD, LAVADO.l3, 1.4)}
        <path d={g.arboles} fill={LAVADO.l1} />
        {linea(g.arboles, LAVADO.l3, 1.3)}
      </g>
    </g>
  );
};
