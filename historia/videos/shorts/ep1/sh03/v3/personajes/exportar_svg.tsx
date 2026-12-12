/**
 * Exporta cada pieza de sh03 v3 a un SVG suelto (personajes en cada pose, y los objetos), con el mismo código que dibuja en
 * Remotion (`src/shorts/animatic/sh03v3/personajes/`). Uso, desde historia/:
 *   npx tsx videos/shorts/ep1/sh03/v3/personajes/exportar_svg.tsx
 * Los SVG llevan los filtros de la pluma y la aguada (se ven en un navegador; rsvg los aproxima).
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import type React from 'react';
import { FiguraSvg } from '../../../../../../src/shorts/animatic/sh03v3/personajes/Personaje';
import { POSES, figuraDe, rigDe, type Figura, type Opciones, type Tipo } from '../../../../../../src/shorts/animatic/sh03v3/personajes/figuras';
import { corona, libroCuentas, padron, sitial } from '../../../../../../src/shorts/animatic/sh03v3/personajes/objetos';

// react-dom/server no trae tipos en este proyecto: se carga con require y se declara la única función que se usa
const { renderToStaticMarkup } = createRequire(import.meta.url)('react-dom/server') as { renderToStaticMarkup: (e: React.ReactElement) => string };

const aqui = dirname(fileURLToPath(import.meta.url));
const salida = join(aqui, 'svg');
mkdirSync(salida, { recursive: true });

const ESC = 2.5;
const guardar = (nombre: string, fig: Figura, apagado = 0) => {
  const [x0, y0, x1, y1] = fig.caja;
  const m = 24;
  const w = (x1 - x0) * ESC + 2 * m, h = (y1 - y0) * ESC + 2 * m;
  const cuerpo = renderToStaticMarkup(
    <g transform={`translate(${m - x0 * ESC} ${m - y0 * ESC}) scale(${ESC})`}>
      <FiguraSvg id={nombre} fig={fig} esc={ESC} apagado={apagado} />
    </g>,
  );
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${Math.round(w)}" height="${Math.round(h)}" viewBox="0 0 ${w.toFixed(1)} ${h.toFixed(1)}">`
    + `<rect width="100%" height="100%" fill="#E0D7C7"/>${cuerpo}</svg>\n`;
  writeFileSync(join(salida, `${nombre}.svg`), svg);
  return nombre;
};

/** Las mismas opciones que la hoja de poses. */
const OPC: Record<string, Opciones> = { 'comerciante-paga': { bolsa: 'ofrece' }, 'comerciante-recibe': { bolsa: 'ninguna' }, 'tributario-entrega': { atado: true }, 'tributario-noPuede': { palmas: true } };

const hechos: string[] = [];
for (const tipo of Object.keys(POSES) as Tipo[]) {
  for (const pose of Object.keys(POSES[tipo])) {
    hechos.push(guardar(`${tipo}-${pose}`, figuraDe(tipo, rigDe(tipo, pose), OPC[`${tipo}-${pose}`] ?? {})));
  }
}
hechos.push(guardar('canete-apagado', figuraDe('comerciante', rigDe('comerciante', 'quieto'), { bolsa: 'ninguna' }), 1));
hechos.push(guardar('sitial', sitial(false)), guardar('sitial-encendido', sitial(true)));
hechos.push(guardar('corona-tinta', corona(true)), guardar('corona-medio', corona(false)), guardar('coronita', corona(true, true)));
hechos.push(guardar('libro-abierto', libroCuentas(true)), guardar('libro-cerrado', libroCuentas(false)));
hechos.push(guardar('padron', padron(760, 0.62)));
console.log(`${hechos.length} SVG en ${salida}`);
