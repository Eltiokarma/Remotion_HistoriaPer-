/**
 * sh05 · La plata sin sello · ANIMATIC V1 (sin voz). Plan plano por plano: `videos/shorts/ep1/sh05/planos.md`.
 *
 * - Planos cercanos con cortes duros (lección 7 de sh03); el corte cae en el inicio de la frase (`e`), y lo que entra dentro de un
 *   plano cae en la palabra que lo nombra (`p`), nunca antes (regla 18). Los tiempos son estimados (`tiempos.ts`).
 * - Cada plano declara sus `cambios` (segundos en que algo visible cambia); `planos.md` comprueba que no haya huecos de más de 3 s.
 * - Fidelidad de miniatura: piezas de `dibujos.tsx`, elenco de sh03, mapa real (`MapaMinas.tsx`).
 */
import type React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { arqueo, impacto, tramo } from '../../../direction/anim';
import { fuente } from '../../../estilo/fuentes';
import { corona2 } from '../sh03v3/personajes2/objetos2';
import { Colocada, Personaje2 } from '../sh03v3/personajes2/Personaje2';
import { RotuloSvg } from '../sh03v3/personajes2/Rotulo2';
import {
  Barco, Barra, Bolsa, Carta, Cita, Cofre, Fardo, Ficha, Gota, Horno, Mano, Mineral, Pano, Pella, Pina, SacoMercurio, SelloVacio, T, Vapor,
} from './dibujos';
import { LUGAR, MapaMinas, mezclaEncuadre, VISTA, type Punto } from './MapaMinas';
import { COLA_S, e, FPS, p, s, VOZ_S } from './tiempos';

/** aparece: 0 → 1 en 0,35 s, con peso natural */
const ap = (t: number, t0: number, d = 0.35) => tramo(t, t0, d, 'natural');
/** entra desde abajo 30 px mientras aparece */
const En: React.FC<{ k: number; children: React.ReactNode; dy?: number }> = ({ k, children, dy = 30 }) => (
  <g opacity={k} transform={`translate(0 ${(1 - k) * dy})`}>{children}</g>
);
const Lienzo: React.FC<{ children: React.ReactNode; fondo?: string }> = ({ children, fondo = T.papel }) => (
  <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{ position: 'absolute', inset: 0 }}>
    <rect width={1080} height={1920} fill={fondo} />
    {children}
  </svg>
);
/** mesa de la caja real: el interior que suma al guion (regla 21), sin casitas */
const Mesa: React.FC<{ y?: number }> = ({ y = 1300 }) => (
  <g>
    <rect x={0} y={y} width={1080} height={1920 - y} fill={T.medio} />
    <rect x={0} y={y} width={1080} height={26} fill={T.sombra} />
  </g>
);
const Corona: React.FC<{ x: number; y: number; s?: number; op?: number }> = ({ x, y, s: k = 1, op = 1 }) => (
  <g opacity={op}><Colocada fig={corona2()} x={x} y={y} s={k} /></g>
);

export type Plano = { id: string; frases: string; desde: number; nota: string; cambios: number[]; Dibujo: React.FC<{ t: number }> };

const P: Plano[] = [];
const plano = (id: string, frases: string, desde: number, nota: string, cambios: number[], Dibujo: React.FC<{ t: number }>) =>
  P.push({ id, frases, desde, nota, cambios: [desde, ...cambios], Dibujo });

/* ───────────── 1 · ancla, gancho y promesa ───────────── */

const MINAS: Punto['lugar'][] = ['pasco', 'huancavelica', 'arequipa', 'puno', 'potosi'];
const IZQ = new Set(['arequipa', 'potosi']);
const minasEn = (t: number, t0: number): Punto[] => MINAS.map((l, i) => ({ lugar: l, op: ap(t, t0 + i * 0.22), izquierda: IZQ.has(l) }));

plano('P01', 'F01', 0, 'mapa de Sudamérica con su ficha; se acerca a los Andes (pesado) mientras la voz dice la época', [p('F01', 'mediados')], ({ t }) => {
  const k = tramo(t, p('F01', 'mediados') - 0.2, 2.6, 'pesado');
  return (
    <>
      <MapaMinas enc={mezclaEncuadre(VISTA.sudamerica, VISTA.andes, k)} />
      <Lienzo fondo="transparent"><Ficha x={96} y={150} texto="Virreinato del Perú" linea2={t >= p('F01', 'mediados') ? 'mediados del siglo XVIII' : undefined} op={ap(t, 0.1)} /></Lienzo>
    </>
  );
});

plano('P02', 'F02', e('F02'), 'en «minas» se encienden cinco ciudades de hoy (regla 22); en «rey», la corona arriba, lejos', [p('F02', 'minas'), p('F02', 'rey')], ({ t }) => (
  <>
    <MapaMinas enc={VISTA.andes} puntos={minasEn(t, p('F02', 'minas'))} />
    <Lienzo fondo="transparent"><Corona x={860} y={420} s={0.9} op={ap(t, p('F02', 'rey'))} /></Lienzo>
  </>
));

plano('P03', 'F03 + pausa', e('F03'), 'corte a los cuatro oficiales reales en fila, de tinta; el rótulo en «oficiales»', [p('F03', 'oficiales'), s('F03') + 0.3], ({ t }) => (
  <Lienzo>
    <Mesa y={1350} />
    {[200, 420, 660, 880].map((x, i) => (
      <En key={x} k={ap(t, e('F03') + i * 0.12)}><Personaje2 tipo="funcionario" x={x} y={1000} s={0.5} mira={i < 2 ? 1 : -1} /></En>
    ))}
    <RotuloSvg x={250} y={420} texto="oficiales del rey" opacidad={ap(t, p('F03', 'oficiales'))} />
    <Corona x={540} y={360} s={0.7} op={ap(t, s('F03') + 0.3)} />
  </Lienzo>
));

/* ───────────── 2 · cómo nace la piña ───────────── */

plano('P04', 'F04', e('F04'), 'detalle: el mineral molido; en «mercurio» cae la gota y se hunde', [p('F04', 'molido'), p('F04', 'mercurio')], ({ t }) => {
  const caer = tramo(t, p('F04', 'mercurio') - 0.1, 0.45, 'tenso');
  return (
    <Lienzo>
      <g transform="translate(540 1250)"><En k={ap(t, p('F04', 'molido'))}><Mineral s={1.6} /></En></g>
      <RotuloSvg x={330} y={1380} texto="mineral molido" opacidad={ap(t, p('F04', 'molido') + 0.3)} />
      {caer > 0 ? <g transform={`translate(560 ${500 + caer * 560})`}><Gota s={1.3} /></g> : null}
      <RotuloSvg x={560} y={420} texto="mercurio" linea2="«azogue»" opacidad={ap(t, p('F04', 'mercurio') + 0.2)} />
    </Lienzo>
  );
});

plano('P05', 'F05', e('F05'), 'la pasta en el paño que se tuerce (gotas de mercurio que caen); en «calentaba», corte al fuego bajo la campana', [p('F05', 'exprimia'), p('F05', 'calentaba')], ({ t }) => {
  const fuego = t >= p('F05', 'calentaba');
  return (
    <Lienzo>
      {!fuego ? (
        <g transform="translate(540 820)"><Pano torsion={tramo(t, p('F05', 'exprimia'), 1.4, 'natural')} t={t} /></g>
      ) : (
        <g transform="translate(540 1300)">
          <g transform="translate(0 -150)"><Pella /></g>
          <Horno t={t} fuego={ap(t, p('F05', 'calentaba'), 0.5)} />
        </g>
      )}
    </Lienzo>
  );
});

plano('P06', 'F06 + pausa', e('F06'), 'el vapor sube y se va; en «piña» queda sola, grande, con su rótulo; la pausa la deja quieta', [p('F06', 'vapor'), p('F06', 'masa'), p('F06', 'pina')], ({ t }) => (
  <Lienzo>
    <g transform="translate(540 1200)">
      <g transform="translate(0 -60)"><Vapor k={tramo(t, p('F06', 'vapor'), 2.2, 'natural')} t={t} /></g>
      <g opacity={1 - ap(t, p('F06', 'masa'), 0.6)} transform="translate(0 -30)"><Pella /></g>
      <g opacity={ap(t, p('F06', 'masa'), 0.6)} transform={`scale(${1 + 0.35 * tramo(t, p('F06', 'pina') - 0.3, 0.6, 'solemne')})`}><Pina s={1.2} /></g>
    </g>
    <RotuloSvg x={300} y={1420} texto="piña" linea2="plata esponjosa, sin fundir" opacidad={ap(t, p('F06', 'pina'))} />
  </Lienzo>
));

plano('P07', 'F07 + pausa', e('F07'), 'el mercurio del rey: corona sobre el saco → en «minero» entra el minero (claro, paga) → en «crédito» el pagaré «debe»', [p('F07', 'rey'), p('F07', 'minero'), p('F07', 'credito')], ({ t }) => (
  <Lienzo>
    <Mesa y={1420} />
    <g transform="translate(300 1420)"><SacoMercurio s={1.4} /></g>
    <Corona x={300} y={1060} s={0.8} op={ap(t, p('F07', 'rey'))} />
    <En k={ap(t, p('F07', 'minero'))}><Personaje2 tipo="comerciante" pose="espera" x={780} y={900} s={0.62} mira={-1} /></En>
    <RotuloSvg x={620} y={420} texto="minero" opacidad={ap(t, p('F07', 'minero') + 0.2)} ancla={[780, 820]} />
    <En k={ap(t, p('F07', 'credito'))}><Ficha x={120} y={1520} texto="a crédito" linea2="debe el mercurio al rey" /></En>
  </Lienzo>
));

/* ───────────── 3 · la caja real, el sello y el impuesto ───────────── */

plano('P08', 'F08', e('F08'), 'la piña sola con el lugar del sello vacío, punteado en tinta (no rojo: todavía no hay culpa)', [p('F08', 'legal')], ({ t }) => (
  <Lienzo>
    <g transform="translate(540 1250)"><Pina s={1.5} /></g>
    <g opacity={ap(t, p('F08', 'legal'))}>
      <ellipse cx={540} cy={1060} rx={84} ry={66} fill="none" stroke={T.tinta} strokeWidth={6} strokeDasharray="16 14" />
      <RotuloSvg x={420} y={520} texto="sin sello" linea2="todavía no es plata legal" ancla={[540, 994]} />
    </g>
  </Lienzo>
));

plano('P09', 'F09', e('F09'), 'interior de la caja real: el cofre de tres llaves y el libro; la piña llega a la mesa', [p('F09', 'caja'), p('F09', 'oficina')], ({ t }) => (
  <Lienzo>
    <Mesa y={1300} />
    <g transform="translate(700 1300)" opacity={ap(t, p('F09', 'caja'))}><Cofre s={1.1} /></g>
    <g transform={`translate(${-200 + 480 * tramo(t, e('F09'), 0.9, 'pesado')} ${1300 - arqueo(tramo(t, e('F09'), 0.9), 120)})`}><Pina s={0.7} /></g>
    <RotuloSvg x={120} y={380} texto="caja real" linea2="la Real Hacienda en cada región" opacidad={ap(t, p('F09', 'caja'))} />
    <Corona x={700} y={900} s={0.6} op={ap(t, p('F09', 'oficina'))} />
  </Lienzo>
));

plano('P10', 'F10', e('F10'), 'la piña se funde en barra («barra») → «impuesto»: una bolsa al cofre → «sello»: el sello baja y golpea (metal: no se deforma)', [p('F10', 'barra'), p('F10', 'impuesto'), p('F10', 'sello')], ({ t }) => {
  const barra = ap(t, p('F10', 'barra'), 0.5);
  const baja = tramo(t, p('F10', 'sello') - 0.3, 0.3, 'tenso');
  const golpe = impacto(t, p('F10', 'sello'), 0.0);
  return (
    <Lienzo>
      <Mesa y={1300} />
      <g transform="translate(540 1180)">
        <g opacity={1 - barra}><g transform="translate(0 100)"><Pina s={0.9} /></g></g>
        <g opacity={barra}><Barra s={1.3} sello={t >= p('F10', 'sello') ? 1 : 0} /></g>
      </g>
      <g transform={`translate(${860} ${1300 - 300 * (1 - ap(t, p('F10', 'impuesto'), 0.6))})`} opacity={ap(t, p('F10', 'impuesto'))}><Bolsa s={0.8} /></g>
      <RotuloSvg x={440} y={1480} texto="impuesto del rey" opacidad={ap(t, p('F10', 'impuesto') + 0.2)} />
      {t < p('F10', 'sello') + 0.4 ? (
        <g transform={`translate(566 ${700 + 480 * baja}) scale(${golpe.sx} ${golpe.sy})`}>
          <rect x={-40} y={-260} width={80} height={220} fill="#8E6A46" stroke={T.tinta} strokeWidth={6} />
          <rect x={-80} y={-50} width={160} height={50} fill={T.tinta} />
        </g>
      ) : null}
    </Lienzo>
  );
});

plano('P11', 'F11 + pausa', e('F11'), 'la barra sellada, de cerca, quieta; en «pagar», la ficha', [p('F11', 'pagar')], ({ t }) => (
  <Lienzo>
    <g transform="translate(520 1000)"><Barra s={1.8} sello={1} /></g>
    <En k={ap(t, p('F11', 'pagar'))}><Ficha x={180} y={1380} texto="con sello" linea2="ya se puede pagar con ella" /></En>
  </Lienzo>
));

plano('P12', 'F12', e('F12'), 'la ficha del impuesto: «quinto real · 1/5»', [p('F12', 'quinto'), p('F12', 'quinta')], ({ t }) => (
  <Lienzo>
    <g transform="translate(540 1500)"><Barra s={1} sello={1} /></g>
    <En k={ap(t, p('F12', 'quinto'))}><Ficha x={150} y={560} texto="quinto real" grande /></En>
    <text x={540} y={1060} textAnchor="middle" fontSize={260} fontFamily={fuente.mono} fontWeight={600} fill={T.tinta} opacity={ap(t, p('F12', 'quinta'))}>1/5</text>
  </Lienzo>
));

plano('P13', 'F13', e('F13'), '«1735»: el corrector tacha 1/5 en rojo y escribe 1/10 · diezmo → «contrabando»: un fardo pasa en sombra por detrás', [p('F13', 'mil'), p('F13', 'mitad'), p('F13', 'contrabando'), p('F13', 'escondidas')], ({ t }) => {
  const tacha = tramo(t, p('F13', 'mitad'), 0.4, 'ligero');
  const fardo = tramo(t, p('F13', 'contrabando'), 2.6, 'natural');
  return (
    <Lienzo>
      <Ficha x={150} y={560} texto="quinto real" grande />
      <En k={ap(t, p('F13', 'mil'))}><Ficha x={620} y={360} texto="1735" /></En>
      <text x={540} y={1060} textAnchor="middle" fontSize={260} fontFamily={fuente.mono} fontWeight={600} fill={T.tinta}>1/5</text>
      <path d={`M 330 990 L ${330 + 420 * tacha} ${990 - 60 * tacha}`} stroke={T.rojo} strokeWidth={16} strokeLinecap="round" />
      <g opacity={ap(t, p('F13', 'mitad') + 0.4)}>
        <text x={540} y={1330} textAnchor="middle" fontSize={200} fontFamily={fuente.caligrafia} fill={T.rojo}>1/10</text>
        <text x={540} y={1440} textAnchor="middle" fontSize={64} fontFamily={fuente.maquina} fill={T.tinta}>diezmo · desde 1735</text>
      </g>
      {fardo > 0 && fardo < 1 ? (
        <g transform={`translate(${-150 + 1380 * fardo} 1680)`} opacity={0.85}><Fardo s={1.1} /></g>
      ) : null}
      <RotuloSvg x={240} y={1760} texto="contrabando" opacidad={ap(t, p('F13', 'contrabando') + 0.3) * (1 - ap(t, s('F13') + 0.1))} />
    </Lienzo>
  );
});

plano('P14', 'F14 + pausa', e('F14'), 'la comparación que la V0 quería en el cuadro 0: piña sin sello | barra con sello', [p('F14', 'sello'), p('F14', 'nada')], ({ t }) => (
  <Lienzo>
    <line x1={540} y1={500} x2={540} y2={1500} stroke={T.tinta} strokeWidth={4} strokeDasharray="10 14" />
    <g transform="translate(280 1150)"><Pina s={0.95} /></g>
    <g transform="translate(800 1080)"><Barra s={0.85} sello={1} /></g>
    <text x={280} y={1320} textAnchor="middle" fontSize={56} fontFamily={fuente.mono} fontWeight={600} fill={T.tinta}>sin sello</text>
    <path d={`M 160 1338 L ${160 + 240 * tramo(t, p('F14', 'sello'), 0.4, 'ligero')} 1338`} stroke={T.tinta} strokeWidth={6} strokeLinecap="round" />
    <text x={800} y={1320} textAnchor="middle" fontSize={56} fontFamily={fuente.mono} fontWeight={600} fill={T.tinta}>con sello</text>
    <g opacity={ap(t, p('F14', 'nada'))}>
      <text x={280} y={1420} textAnchor="middle" fontSize={50} fontFamily={fuente.maquina} fill={T.tinta}>pagó: nada</text>
      <text x={800} y={1420} textAnchor="middle" fontSize={50} fontFamily={fuente.maquina} fill={T.tinta}>pagó al rey</text>
    </g>
  </Lienzo>
));

/* ───────────── 4 · los oficiales reales: el puente ───────────── */

const CARGOS = ['contador', 'tesorero', 'factor', 'veedor'];
plano('P15', 'F15', e('F15'), 'los cuatro oficiales detrás de la mesa, con el cofre; los cargos entran de a dos (≤ 2 rótulos nuevos a la vez)', [p('F15', 'cuatro'), p('F15', 'cuatro') + 1.1, p('F15', 'cuidaban')], ({ t }) => (
  <Lienzo>
    {[180, 410, 670, 900].map((x, i) => <Personaje2 key={x} tipo="funcionario" x={x} y={980} s={0.48} mira={i < 2 ? 1 : -1} />)}
    <Mesa y={1320} />
    <g transform="translate(540 1320)" opacity={ap(t, p('F15', 'cuidaban'))}><Cofre s={0.7} /></g>
    {CARGOS.map((c, i) => (
      <text key={c} x={[180, 410, 670, 900][i]} y={1450 + (i % 2) * 70} textAnchor="middle" fontSize={44} fontFamily={fuente.mono} fontWeight={600} fill={T.tinta}
        opacity={ap(t, p('F15', 'cuatro') + (i < 2 ? 0 : 1.1))}>{c}</text>
    ))}
    <RotuloSvg x={240} y={300} texto="oficiales reales" opacidad={ap(t, p('F15', 'oficiales'))} />
  </Lienzo>
));

plano('P16', 'F16', e('F16'), 'el veedor iluminado, los otros tres se apagan; mira la barra que se funde', [p('F16', 'veedor'), p('F16', 'fundiera'), p('F16', 'pagara')], ({ t }) => {
  const apaga = ap(t, p('F16', 'veedor'));
  return (
    <Lienzo>
      <g opacity={1 - 0.75 * apaga}>{[180, 410, 670].map((x, i) => <Personaje2 key={x} tipo="funcionario" x={x} y={980} s={0.48} mira={i < 2 ? 1 : -1} />)}</g>
      <Personaje2 tipo="funcionario" x={900} y={980} s={0.48 + 0.08 * apaga} mira={-1} />
      <Mesa y={1320} />
      <g transform="translate(560 1450)" opacity={ap(t, p('F16', 'fundiera'))}><Barra s={0.7} sello={t >= p('F16', 'pagara') ? 1 : 0} /></g>
      <RotuloSvg x={430} y={330} texto="veedor" linea2="vigila la fundición" ancla={[900, 840]} opacidad={apaga} />
    </Lienzo>
  );
});

plano('P17', 'F17', e('F17'), 'la bolsa de pesos pasa de una mano a la corona: el cargo se compra; etiqueta «en venta desde 1633»', [p('F17', 'compraban')], ({ t }) => {
  const va = tramo(t, e('F17') + 0.1, 0.9, 'pesado');
  return (
    <Lienzo>
      <Corona x={800} y={760} s={1} />
      <g transform={`translate(${260 + 440 * va} ${1150 - arqueo(va, 260)})`}><Bolsa s={1.2} /></g>
      <Personaje2 tipo="funcionario" pose="quieto" x={260} y={1150} s={0.55} />
      <En k={ap(t, p('F17', 'compraban'))}><Ficha x={430} y={1350} texto="cargo en venta" linea2="desde 1633 (Quiroz, p. 70)" /></En>
    </Lienzo>
  );
});

plano('P18', 'F18 + pausa', e('F18'), 'el oficial con la bolsa ya suya → la cita de Contreras entra en «carta» y el corrector subraya «carta libre»', [p('F18', 'pagado'), p('F18', 'suyo'), p('F18', 'carta'), p('F18', 'dinero')], ({ t }) => (
  <Lienzo>
    <Personaje2 tipo="funcionario" x={760} y={760} s={0.55} mira={-1} />
    <g transform="translate(900 1080)" opacity={ap(t, p('F18', 'pagado'))}><Bolsa s={0.9} /></g>
    <En k={ap(t, p('F18', 'suyo'))}><Ficha x={80} y={300} texto="lo sentían suyo" /></En>
    <En k={ap(t, p('F18', 'carta'))}>
      <Cita x={60} y={1180} ancho={960} subraya={tramo(t, p('F18', 'carta') + 0.4, 0.6, 'ligero')} lineas={[
        '«carta libre para realizar negocios', 'privados a costa del dinero', 'del Estado»',
      ]} fuenteTxt="Contreras (ed.) 2020, t. 3, p. 303" />
      <path d={`M 100 ${1180 + 232} L ${100 + 560 * tramo(t, p('F18', 'dinero'), 0.6, 'ligero')} ${1180 + 232}`} stroke={T.rojo} strokeWidth={7} strokeLinecap="round" />
    </En>
  </Lienzo>
));

/* ───────────── 5 · el golpe ───────────── */

plano('P19', 'F19', e('F19'), 'el oficial reparte los sacos de mercurio a dos mineros', [p('F19', 'repartian'), p('F19', 'mercurio')], ({ t }) => (
  <Lienzo>
    <Personaje2 tipo="funcionario" x={300} y={900} s={0.55} />
    <Mesa y={1380} />
    {[0, 1].map((i) => (
      <g key={i} transform={`translate(${520 + i * 200} ${1380 - 40 * i})`} opacity={ap(t, p('F19', 'repartian') + i * 0.4)}><SacoMercurio s={0.7} /></g>
    ))}
    <Personaje2 tipo="comerciante" x={880} y={1000} s={0.45} mira={-1} />
    <RotuloSvg x={500} y={420} texto="mercurio del rey" opacidad={ap(t, p('F19', 'mercurio'))} />
  </Lienzo>
));

plano('P20', 'F20', e('F20'), 'frente a frente: el oficial tiende la mano; la música se retira; en «piña» el minero saca la piña (no la barra)', [p('F20', 'cobrarlo'), p('F20', 'exigian'), p('F20', 'minero'), p('F20', 'pina')], ({ t }) => (
  <Lienzo>
    <Personaje2 tipo="funcionario" x={300} y={880} s={0.62} />
    <Personaje2 tipo="comerciante" x={800} y={900} s={0.62} mira={-1} />
    <Mesa y={1360} />
    <g transform={`translate(${440 + 220 * tramo(t, p('F20', 'minero'), 0.6, 'natural')} 1360)`} opacity={ap(t, p('F20', 'cobrarlo'))}><SacoMercurio s={0.6} /></g>
    <g transform={`translate(680 ${1340 - 220 * ap(t, p('F20', 'pina'), 0.5)})`} opacity={ap(t, p('F20', 'pina'))}><Pina s={0.6} /></g>
    <RotuloSvg x={140} y={300} texto="«exigían el pago»" linea2="Quiroz, p. 92" opacidad={ap(t, p('F20', 'exigian'))} />
  </Lienzo>
));

plano('P21', 'F21 + silencio 1,6 s (GOLPE)', e('F21'), 'GOLPE: detalle enorme; la mano de tinta se cierra sobre la piña; junto a ella, el lugar del sello vacío en rojo. Quieto en el silencio', [e('F21') + 0.35], ({ t }) => {
  const cierra = tramo(t, e('F21'), 0.5, 'tenso');
  return (
    <Lienzo>
      <g transform="translate(540 1500)"><Pina s={2.6} /></g>
      <g transform={`translate(540 ${640 + 200 * cierra})`}><Mano cierra={cierra} s={2} /></g>
      <SelloVacio x={700} y={1390} r={70} k={ap(t, e('F21') + 0.35)} />
    </Lienzo>
  );
});

plano('P22', 'F22', e('F22'), 'el minero se guarda la bolsa del impuesto que no pagó', [p('F22', 'impuesto')], ({ t }) => (
  <Lienzo>
    <Personaje2 tipo="comerciante" pose="quieto" x={540} y={820} s={0.7} />
    <g transform={`translate(${300 + 240 * ap(t, p('F22', 'impuesto'), 0.6)} 1250)`}><Bolsa s={1} /></g>
    <RotuloSvg x={140} y={1500} texto="impuesto sin pagar" opacidad={ap(t, p('F22', 'impuesto') + 0.3)} />
  </Lienzo>
));

plano('P23', 'F23 + pausa', e('F23'), 'el oficial guarda la piña en su bolsa → en «libro», corte al libro de la caja: renglones de barras selladas, ninguno de la piña', [p('F23', 'oficial'), p('F23', 'plata'), p('F23', 'libro'), p('F23', 'libro') + 0.9], ({ t }) => {
  if (t < p('F23', 'libro')) {
    return (
      <Lienzo>
        <Personaje2 tipo="funcionario" x={420} y={820} s={0.62} />
        <g transform={`translate(${760 - 200 * tramo(t, p('F23', 'plata'), 0.8, 'natural')} 1300)`} opacity={ap(t, p('F23', 'oficial'))}><Pina s={0.7} /></g>
        <g transform="translate(520 1500)"><Bolsa s={1} /></g>
      </Lienzo>
    );
  }
  return (
    <Lienzo>
      <rect x={140} y={420} width={800} height={900} fill={T.luz} stroke={T.tinta} strokeWidth={6} />
      {Array.from({ length: 9 }, (_, i) => (
        <g key={i}>
          <line x1={190} y1={540 + i * 80} x2={890} y2={540 + i * 80} stroke={T.medio} strokeWidth={3} />
          {i < 6 ? <text x={200} y={528 + i * 80} fontSize={40} fontFamily={fuente.caligrafia} fill={T.tinta}>barra sellada nº {101 + i}</text> : null}
        </g>
      ))}
      <RotuloSvg x={160} y={1480} texto="la piña: en ningún renglón" opacidad={ap(t, p('F23', 'libro') + 0.9)} />
    </Lienzo>
  );
});

/* ───────────── 6 · para qué servía y quién perdía ───────────── */

plano('P24', 'F24', e('F24'), 'honestidad: las piñas sobre la mesa y la página de la fuente; sin inventar el destino de cada una', [p('F24', 'fuente'), p('F24', 'oficial'), p('F24', 'pina')], ({ t }) => (
  <Lienzo>
    <g opacity={ap(t, p('F24', 'oficial'))}><Personaje2 tipo="funcionario" x={540} y={760} s={0.42} silueta /></g>
    <Mesa y={1300} />
    {[300, 540, 780].map((x, i) => <g key={x} transform={`translate(${x} 1300)`} opacity={ap(t, p('F24', 'pina') + i * 0.15)}><Pina s={0.6} semilla={i + 3} /></g>)}
    <En k={ap(t, p('F24', 'fuente'))}><Ficha x={150} y={520} texto="Quiroz, pp. 92-93" linea2="no dice qué hizo cada oficial" /></En>
  </Lienzo>
));

plano('P25', 'F25', e('F25'), 'la costa del Callao (mapa real): llegan tres barcos; en cada nación su rótulo; las piñas van al barco y los fardos bajan', [p('F25', 'pina'), p('F25', 'preferido'), p('F25', 'contrabando'), p('F25', 'franceses'), p('F25', 'ingleses'), p('F25', 'holandeses')], ({ t }) => (
  <MapaMinas enc={VISTA.costa} puntos={[{ lugar: 'lima', op: 1, marca: false }]}>
    {(pr) => {
      const [cx, cy] = pr(LUGAR.callao) ?? [0, 0];
      const naciones = ['franceses', 'ingleses', 'holandeses'];
      return (
        <g>
          {naciones.map((n, i) => {
            const llega = tramo(t, p('F25', n) - 0.4, 1.4, 'pesado');
            const x = cx - 420 + 180 * llega + i * 40;
            const y = cy + 300 + i * 290;
            return (
              <g key={n} opacity={ap(t, p('F25', n) - 0.4)}>
                <g transform={`translate(${x} ${y})`}><Barco s={0.5} /></g>
                <text x={x} y={y + 90} textAnchor="middle" fontSize={44} fontFamily={fuente.mono} fontWeight={600} fill={T.tinta} stroke={T.luz} strokeWidth={8} paintOrder="stroke">{n}</text>
              </g>
            );
          })}
          <g transform={`translate(${cx - 90} ${cy + 90})`} opacity={ap(t, p('F25', 'pina'))}><Pina s={0.4} /></g>
          <g transform={`translate(${cx - 210} ${cy + 170})`} opacity={ap(t, p('F25', 'contrabando'))}><Fardo s={0.6} /></g>
          <text x={96} y={240} fontSize={52} fontFamily={fuente.mono} fontWeight={600} fill={T.tinta} opacity={ap(t, p('F25', 'preferido'))}>«el medio preferido»</text>
          <text x={96} y={300} fontSize={36} fontFamily={fuente.maquina} fill={T.sombra} opacity={ap(t, p('F25', 'preferido'))}>Quiroz, p. 93</text>
        </g>
      );
    }}
  </MapaMinas>
));

plano('P26', 'F26 + pausa', e('F26'), 'en Lima: el comerciante recibe los fardos y pasa bolsas a dos siluetas (aduanero, juez del Consulado)', [p('F26', 'lima'), p('F26', 'sobornaban'), p('F26', 'jueces')], ({ t }) => (
  <Lienzo>
    <En k={ap(t, p('F26', 'lima'))}><Personaje2 tipo="comerciante" pose="paga" x={330} y={820} s={0.6} opciones={{ bolsa: { abre: 1 } }} /></En>
    <g transform="translate(260 1500)" opacity={ap(t, p('F26', 'lima'))}><Fardo s={1} /></g>
    <g opacity={ap(t, p('F26', 'sobornaban'))}><Personaje2 tipo="funcionario" x={720} y={760} s={0.42} mira={-1} silueta /></g>
    <g opacity={ap(t, p('F26', 'jueces'))}><Personaje2 tipo="funcionario" x={900} y={1080} s={0.42} mira={-1} silueta /></g>
    <RotuloSvg x={100} y={300} texto="comerciantes de Lima" opacidad={ap(t, p('F26', 'lima') + 0.2)} />
    <text x={720} y={1530} textAnchor="middle" fontSize={40} fontFamily={fuente.maquina} fill={T.tinta} opacity={ap(t, p('F26', 'sobornaban'))}>aduana</text>
    <text x={700} y={1600} textAnchor="middle" fontSize={40} fontFamily={fuente.maquina} fill={T.tinta} opacity={ap(t, p('F26', 'jueces'))}>Tribunal del Consulado</text>
  </Lienzo>
));

const Libro: React.FC<{ t: number }> = ({ t }) => {
  const t1 = tramo(t, p('F28', 'selló') - 0.1, 0.5, 'ligero');
  const t2 = tramo(t, p('F29', 'escondidas') - 0.1, 0.5, 'ligero');
  return (
    <Lienzo>
      <Corona x={540} y={420} s={0.8} />
      <rect x={110} y={520} width={860} height={900} fill={T.luz} stroke={T.tinta} strokeWidth={6} />
      <text x={540} y={620} textAnchor="middle" fontSize={56} fontFamily={fuente.imprenta} fill={T.tinta}>Real Hacienda</text>
      <g opacity={ap(t, p('F28', 'primero'))}>
        <text x={170} y={800} fontSize={42} fontFamily={fuente.mono} fontWeight={600} fill={T.tinta}>1 · impuesto de la plata</text>
        <text x={170} y={860} fontSize={38} fontFamily={fuente.maquina} fill={T.sombra}>quinto real (diezmo desde 1735)</text>
        <path d={`M 160 790 L ${160 + 760 * t1} 800`} stroke={T.rojo} strokeWidth={10} strokeLinecap="round" />
      </g>
      <g opacity={ap(t, p('F29', 'despues'))}>
        <text x={170} y={1060} fontSize={42} fontFamily={fuente.mono} fontWeight={600} fill={T.tinta}>2 · impuesto de la mercancía</text>
        <text x={170} y={1120} fontSize={38} fontFamily={fuente.maquina} fill={T.sombra}>alcabala y derechos de aduana</text>
        <path d={`M 160 1050 L ${160 + 760 * t2} 1060`} stroke={T.rojo} strokeWidth={10} strokeLinecap="round" />
      </g>
      <text x={540} y={1380} textAnchor="middle" fontSize={34} fontFamily={fuente.maquina} fill={T.sombra}>Quiroz, pp. 93 y 122</text>
    </Lienzo>
  );
};
plano('P27', 'F27–F29 + pausa', e('F27'), 'el libro del rey: dos renglones que el corrector tacha en rojo (culpa), uno por frase', [p('F28', 'primero'), p('F28', 'selló') - 0.1, p('F29', 'despues'), p('F29', 'escondidas') - 0.1], Libro);

/* ───────────── 7 · remate ───────────── */

plano('P30', 'F30', e('F30'), 'los cuatro oficiales en silueta, de nuevo; la pregunta no se escribe (regla 26)', [p('F30', 'castigaron'), p('F30', 'oficiales'), p('F30', 'pina')], ({ t }) => (
  <Lienzo>
    {[180, 410, 670, 900].map((x, i) => <g key={x} opacity={ap(t, p('F30', 'oficiales') + i * 0.1)}><Personaje2 tipo="funcionario" x={x} y={1000} s={0.48} mira={i < 2 ? 1 : -1} silueta /></g>)}
    <Mesa y={1340} />
    <g transform="translate(540 1340)" opacity={ap(t, p('F30', 'pina'))}><Pina s={0.5} /></g>
    <g opacity={ap(t, p('F30', 'castigaron'))}><Ficha x={260} y={1500} texto="expediente" linea2="oficiales de la caja real" /></g>
  </Lienzo>
));

plano('P31', 'F31 + pausa', e('F31'), 'el expediente con las casillas en blanco: nombre —, castigo —', [p('F31', 'nombre'), p('F31', 'castigo')], ({ t }) => (
  <Lienzo>
    <rect x={150} y={460} width={780} height={900} fill={T.luz} stroke={T.tinta} strokeWidth={6} />
    <text x={200} y={580} fontSize={50} fontFamily={fuente.imprenta} fill={T.tinta}>Expediente</text>
    <g opacity={ap(t, p('F31', 'nombre'))}>
      <text x={200} y={760} fontSize={48} fontFamily={fuente.mono} fontWeight={600} fill={T.tinta}>nombre:</text>
      <line x1={460} y1={760} x2={860} y2={760} stroke={T.tinta} strokeWidth={4} />
    </g>
    <g opacity={ap(t, p('F31', 'castigo'))}>
      <text x={200} y={940} fontSize={48} fontFamily={fuente.mono} fontWeight={600} fill={T.tinta}>castigo:</text>
      <line x1={480} y1={940} x2={860} y2={940} stroke={T.tinta} strokeWidth={4} />
    </g>
  </Lienzo>
));

plano('P32', 'F32', e('F32'), 'Ulloa en silueta (sin cara: persona real), de pie con su carta; rótulo de la serie', [p('F32', 'denuncio'), p('F32', 'ulloa')], ({ t }) => (
  <Lienzo>
    <En k={ap(t, p('F32', 'denuncio'))}><Personaje2 tipo="castelfuerte" x={540} y={820} s={0.7} silueta /></En>
    <RotuloSvg x={100} y={1450} texto="el marino Antonio de Ulloa" opacidad={ap(t, p('F32', 'ulloa'))} />
  </Lienzo>
));

plano('P33', 'F33', e('F33'), 'el mapa de los Andes: Huancavelica marcada en rojo y la ficha de su gobierno', [p('F33', 'huancavelica'), p('F33', 'mercurio')], ({ t }) => (
  <>
    <MapaMinas enc={VISTA.andes} puntos={[{ lugar: 'lima', op: 1, izquierda: true }, { lugar: 'huancavelica', op: ap(t, p('F33', 'huancavelica')), marca: true }]} />
    <Lienzo fondo="transparent">
      <En k={ap(t, p('F33', 'mercurio'))}><Ficha x={420} y={1500} texto="gobernador" linea2="nov. 1758 – 1764 (Quiroz, p. 59)" /></En>
    </Lienzo>
  </>
));

plano('P34', 'F34 + pausa', e('F34'), 'Ulloa frente al muro de siluetas (oficiales, comerciante) → en «mil», ruta en arco que sale de Lima hacia el norte; ficha 1764', [p('F34', 'intereses'), p('F34', 'mil'), p('F34', 'dejar')], ({ t }) => {
  const mapa = t >= p('F34', 'mil');
  if (!mapa) {
    return (
      <Lienzo>
        <Personaje2 tipo="castelfuerte" x={240} y={900} s={0.55} silueta />
        {[560, 720, 880].map((x, i) => (
          <g key={x} opacity={ap(t, p('F34', 'intereses') + i * 0.12)}>
            <Personaje2 tipo={i === 1 ? 'comerciante' : 'funcionario'} x={x} y={900 + (i % 2) * 40} s={0.5} mira={-1} silueta />
          </g>
        ))}
      </Lienzo>
    );
  }
  const k = tramo(t, p('F34', 'mil'), 2.4, 'pesado');
  return (
    <MapaMinas enc={VISTA.andes} puntos={[{ lugar: 'huancavelica', op: 1 }, { lugar: 'lima', op: 1, izquierda: true }]}>
      {(pr) => {
        const [hx, hy] = pr(LUGAR.huancavelica) ?? [0, 0];
        const [lx, ly] = pr(LUGAR.lima) ?? [0, 0];
        const fin: [number, number] = [lx - 200, 120];
        const bx = (u: number) => (u < 0.4 ? hx + (lx - hx) * (u / 0.4) : lx + (fin[0] - lx) * ((u - 0.4) / 0.6));
        const by = (u: number) => (u < 0.4 ? hy + (ly - hy) * (u / 0.4) - arqueo(u / 0.4, 60) : ly + (fin[1] - ly) * ((u - 0.4) / 0.6) - arqueo((u - 0.4) / 0.6, 120));
        const pts = Array.from({ length: 40 }, (_, i) => (i / 39) * k).map((u) => `${bx(u)},${by(u)}`).join(' ');
        return (
          <g>
            <polyline points={pts} fill="none" stroke={T.tinta} strokeWidth={8} strokeDasharray="22 14" strokeLinecap="round" />
            <g opacity={ap(t, p('F34', 'dejar'))}><Ficha x={280} y={1600} texto="1764" linea2="deja el Perú (Quiroz, p. 84)" /></g>
          </g>
        );
      }}
    </MapaMinas>
  );
});

plano('P35', 'F35 + pausa', e('F35'), 'la carta lacrada llega a la corona: «Cádiz, 1771 · Informes a Carlos III»', [p('F35', 'espana'), p('F35', 'rey'), p('F35', 'escrito')], ({ t }) => {
  const va = tramo(t, p('F35', 'espana'), 1.2, 'pesado');
  return (
    <Lienzo>
      <Corona x={540} y={620} s={1.1} op={ap(t, p('F35', 'rey'))} />
      <g transform={`translate(540 ${1500 - 620 * va})`}><Carta s={1.1 - 0.3 * va} /></g>
      <En k={ap(t, p('F35', 'escrito'))}><Ficha x={150} y={1450} texto="Cádiz, 1771" linea2="Informes de Ulloa a Carlos III" /></En>
    </Lienzo>
  );
});

plano('P36', 'F36 + cola', e('F36'), 'anillo: el mapa de las minas con la piña sin sello y la barra sellada, quietas; el anillo de tinta se cierra (sello de la serie)', [s('F36') + 0.4], ({ t }) => {
  const anillo = tramo(t, s('F36') + 0.4, 0.6, 'solemne');
  return (
    <>
      <MapaMinas enc={VISTA.andes} puntos={MINAS.map((l) => ({ lugar: l, op: 0.5, izquierda: IZQ.has(l) }))} />
      <Lienzo fondo="transparent">
        <rect x={0} y={1180} width={1080} height={520} fill={T.papel} opacity={0.92} />
        <g transform="translate(320 1560)"><Pina s={0.9} /></g>
        <g transform="translate(760 1480)"><Barra s={0.7} sello={1} /></g>
        <circle cx={540} cy={1440} r={330} fill="none" stroke={T.tinta} strokeWidth={10} strokeDasharray={`${2 * Math.PI * 330 * anillo} 9999`} transform="rotate(-90 540 1440)" />
      </Lienzo>
    </>
  );
});

plano('EPI', 'epílogo (sin voz)', VOZ_S + COLA_S, 'regla 28: el fin va aparte, invertido y más grande, después del sello', [VOZ_S + COLA_S + 0.3, VOZ_S + COLA_S + 1.6], ({ t }) => (
  <Lienzo fondo={T.papel}>
    <En k={ap(t, VOZ_S + COLA_S + 0.3, 0.5)} dy={60}>
      <Ficha x={60} y={820} texto="la plata piña" linea2="se siguió sacando de contrabando" invertida grande />
    </En>
    <En k={ap(t, VOZ_S + COLA_S + 1.6, 0.5)}>
      <text x={100} y={1230} fontSize={52} fontFamily={fuente.mono} fontWeight={600} fill={T.tinta}>después de la independencia</text>
      <text x={100} y={1300} fontSize={36} fontFamily={fuente.maquina} fill={T.sombra}>Quiroz, p. 141</text>
    </En>
  </Lienzo>
));

export const PLANOS: readonly Plano[] = P;

export const Sh05: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  let actual = P[0];
  for (const pl of P) if (t >= pl.desde) actual = pl;
  const { Dibujo } = actual;
  return (
    <AbsoluteFill style={{ backgroundColor: T.papel }}>
      <Dibujo t={t} />
      {/* marca de revisión: el animatic es sin voz y con tiempos estimados */}
      <div style={{ position: 'absolute', left: 10, bottom: 8, fontFamily: fuente.maquina, fontSize: 14, color: T.sombra }}>
        sh05 V1 · sin voz · {actual.id} · {t.toFixed(1)} s
      </div>
    </AbsoluteFill>
  );
};
