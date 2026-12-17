/**
 * sh08 · «Lo que pidió Túpac Amaru» · ANIMATIC SIN VOZ (restricción de Karma, 2026-12-17: nada de audio). 540 × 960 por escala
 * (el lienzo es de 1080 × 1920). Los planos están en `videos/shorts/ep1/sh08/planos.md`, con el mismo id (P01…); cada uno empieza
 * en una PALABRA de la voz (`en(frase, palabra)` de `tiempos.ts`), así que con la voz real se corre solo.
 *
 * Reglas que se cumplen aquí y cómo:
 * - nada en pantalla antes de que la voz lo diga: cada rótulo, objeto y nombre entra con su palabra;
 * - un cambio visible cada 3 s o menos: lo mide `scripts/` de la carpeta del short (planos.md §3) sobre `CAMBIOS`;
 * - mapas reales (MapaSh08), sin casitas (el fondo es papel o el altiplano liso; el cerro solo con «minas»);
 * - Túpac Amaru y los funcionarios con nombre, en silueta llena, sin cara (personas reales sin retrato citable);
 * - la ejecución no se anima: la silueta se apaga (contorno punteado) y queda quieta 2 s.
 * Subtítulos: el texto de la frase va abajo, en gris, SOLO como guía del animatic (no es el diseño de subtítulos, §10).
 */
import type React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { clamp, mix, tramo } from '../../../direction/anim';
import { fuente } from '../../../estilo/fuentes';
import { TINTA } from '../../tinta/estilo';
import { Rotulo3 } from '../sh03v3/elenco3';
import tiemposDatos from './tiempos.json';
import { entreVistas, MapaSh08, VISTAS, type Punto } from './MapaSh08';
import {
  Altiplano, Bolsa, Corona, Fierro, Fig, Ficha, Flecha, H, Lista, Moneda, Mula, OCRE, Papel, Precio, ROJO, Ropa, W,
  type EstadoLista,
} from './piezas';
import { DURACION_S, en, fin, FPS, ini, VOZ_FIN } from './tiempos';

const ap = (t: number, s: number, d = 0.35) => tramo(t, s, d, 'ligero');
const so = (t: number, s: number, d = 0.8) => tramo(t, s, d, 'solemne');
const pe = (t: number, s: number, d = 0.6) => tramo(t, s, d, 'pesado');
const R = (t: number, s: number) => tramo(t, s, 0.55, 'ligero'); // rótulo que se escribe
const cero4 = [0, 0, 0, 0] as [number, number, number, number];

/** Estado de la lista en el segundo t: nombres y tachados según la voz. */
const estadoLista = (t: number): EstadoLista => ({
  nombre: [ap(t, en('F08', 'corregidor')), ap(t, en('F11', 'reparto')), ap(t, en('F09', 'tributo')), ap(t, en('F10', 'mita'))],
  tacha: [0, 0, 0, 0],
});
const LISTA_LLENA: EstadoLista = { nombre: [1, 1, 1, 1], tacha: cero4 };

type Plano = { id: string; desde: number; dibuja: (t: number) => React.ReactNode };

/* ═══════════════════════ 1 · ANCLA Y PROMESA (F01–F06) ═══════════════════════ */
const P: Plano[] = [];
P.push({
  // P01 · el mapa: Sudamérica → el sur andino → Tinta y Cuzco (regla 1)
  id: 'P01', desde: 0, dibuja: (t) => {
    const k = tramo(t, 0.2, fin('F01') + 0.2, 'solemne');
    const vista = entreVistas(VISTAS.continente, VISTAS.cuzco, k);
    const puntos: Punto[] = [
      { lugar: 'tinta', k: ap(t, en('F01', 'tinta')), nombre: 'Tinta', rojo: true },
      { lugar: 'cuzco', k: ap(t, en('F01', 'cuzco')), nombre: 'Cuzco', lado: 'izq' },
    ];
    return <MapaSh08 vista={vista} puntos={puntos} cartela={{ texto: 'Virreinato del Perú · 1780', k: ap(t, en('F01', 'mil')) }} />;
  },
});
P.push({
  // P02 · el cacique (silueta, sin cara) y su negocio: la recua que pasa por el altiplano liso
  id: 'P02', desde: en('F02', 'un'), dibuja: (t) => {
    const mulas = ap(t, en('F02', 'mulas'));
    const paso = (t - en('F02', 'mulas')) * 60;
    return (
      <g>
        <Altiplano />
        {[0, 1, 2].map((i) => <Mula key={i} x={-300 + i * 420 + Math.max(0, paso)} y={1330} s={1.15} carga k={mulas} />)}
        <Fig tipo="cacique" x={560} y={760} s={1.05} silueta />
        <Rotulo3 id="p02-cac" x={90} y={330} texto="cacique" linea2="jefe de su comunidad" ancla={{ x: 560, y: 600 }} k={R(t, en('F02', 'cacique'))} />
      </g>
    );
  },
});
P.push({
  // P03 · el nombre: plano más cercano, el nombre de bautizo y después el que tomó
  id: 'P03', desde: en('F02', 'jose'), dibuja: (t) => {
    const tomo = en('F02', 'tupac');
    return (
      <g>
        <rect x={0} y={0} width={W} height={H} fill={OCRE} />
        <Fig tipo="cacique" x={540} y={900} s={1.6} silueta />
        <Rotulo3 id="p03-n1" x={90} y={240} texto="José Gabriel" linea2="Condorcanqui" k={R(t, en('F02', 'jose'))} sale={tramo(t, tomo - 0.3, 0.3, 'natural')} />
        <Rotulo3 id="p03-n2" x={160} y={240} texto="Túpac Amaru II" linea2="«se alza en rebelión», 1780" k={R(t, tomo)} k2={R(t, en('F02', 'toma'))} />
      </g>
    );
  },
});
P.push({
  // P04 · las cuatro cargas, todavía sin nombre: cuatro fardos (regla 20: se entienden solos). Con «indios», el que las carga.
  id: 'P04', desde: en('F03', 'pedia'), dibuja: (t) => (
    <g>
      <Papel />
      <Lista x={110} y={200} e={{ nombre: cero4, tacha: cero4, titulo: ap(t, en('F03', 'pedia'), 0.6) }} />
      <Fig tipo="tributario" pose="fila" x={540} y={1240} s={0.95} k={ap(t, en('F03', 'indios'))} />
    </g>
  ),
});
P.push({
  // P05 · «Lo ejecutaron.»: la silueta se apaga, quieta (no se anima la ejecución)
  id: 'P05', desde: en('F04', 'lo'), dibuja: (t) => {
    const k = so(t, en('F04', 'ejecutaron'), 0.6);
    return (
      <g>
        <rect x={0} y={0} width={W} height={H} fill={OCRE} />
        <g opacity={1 - k}><Fig tipo="cacique" x={540} y={760} s={1.1} silueta /></g>
        <g opacity={k}><Fig tipo="cacique" x={540} y={760} s={1.1} apagado fondo={OCRE} /></g>
      </g>
    );
  },
});
P.push({
  // P06 · «Y tres años después, el rey quitó dos.»: la lista con el año 1784 y dos tachados
  id: 'P06', desde: en('F05', 'y'), dibuja: (t) => (
    <g>
      <Papel />
      <Lista x={110} y={360} e={{ nombre: cero4, tacha: [ap(t, en('F05', 'dos'), 0.4), ap(t, en('F05', 'dos') + 0.25, 0.4), 0, 0], titulo: 1, anio: t >= en('F05', 'anos') ? '1784' : undefined }} />
      <Corona x={540} y={1340} s={1} k={ap(t, en('F05', 'rey'))} />
    </g>
  ),
});
P.push({
  // P07 · la pregunta: los mismos dos tachados, y la gente que defendía, abajo, en fila
  id: 'P07', desde: en('F06', 'le'), dibuja: (t) => (
    <g>
      <Altiplano horizonte={1100} />
      <Lista x={210} y={120} s={0.78} e={{ nombre: cero4, tacha: [1, 1, 0, 0], titulo: 1, anio: '1784' }} />
      {[0, 1, 2].map((i) => <Fig key={i} tipo="tributario" pose="fila" x={260 + i * 280} y={1060 + (i % 2) * 30} s={0.62} k={ap(t, en('F06', 'gente') + i * 0.12)} />)}
    </g>
  ),
});

/* ═══════════════════════ 2 · LAS CUATRO CARGAS (F07–F11): la lista arriba (30 %), la carga abajo (70 %) ═══════════════════════ */
const PANEL = 620;
const ListaArriba: React.FC<{ t: number; anio?: string }> = ({ t, anio = '1780' }) => (
  <g>
    <rect x={0} y={0} width={W} height={PANEL} fill={TINTA.papel} />
    <Lista x={210} y={40} s={0.7} e={{ ...estadoLista(t), titulo: 1, anio }} />
    <line x1={0} y1={PANEL} x2={W} y2={PANEL} stroke={TINTA.tinta} strokeWidth={8} />
  </g>
);
const Abajo: React.FC<{ children: React.ReactNode; fondo?: string }> = ({ children, fondo = OCRE }) => (
  <g>
    <defs><clipPath id="sh08-abajo"><rect x={0} y={PANEL} width={W} height={H - PANEL} /></clipPath></defs>
    <rect x={0} y={PANEL} width={W} height={H - PANEL} fill={fondo} />
    <g clipPath="url(#sh08-abajo)">{children}</g>
  </g>
);
P.push({
  // P08 · «Primero, las cuatro cargas.»: la lista vuelve a 1780, limpia
  id: 'P08', desde: en('F07', 'primero'), dibuja: () => (
    <g><Papel /><Lista x={110} y={420} e={{ nombre: cero4, tacha: cero4, titulo: 1, anio: '1780' }} /></g>
  ),
});
P.push({
  // P09 · el corregidor
  id: 'P09', desde: en('F08', 'el'), dibuja: (t) => (
    <g>
      <ListaArriba t={t} />
      <Abajo><Fig tipo="corregidor" x={560} y={1120} s={1.15} /></Abajo>
      <Rotulo3 id="p09" x={60} y={700} texto="corregidor" linea2="autoridad del rey" ancla={{ x: 560, y: 940 }} k={R(t, en('F08', 'corregidor'))} k2={R(t, en('F08', 'autoridad'))} />
    </g>
  ),
});
P.push({
  // P10 · «en cada provincia»: el mapa con seis ciudades que la gente reconoce, una del altiplano (regla 22)
  id: 'P10', desde: en('F08', 'en'), dibuja: (t) => {
    const s0 = en('F08', 'en');
    const ciudades: Punto[] = (['trujillo', 'lima', 'huamanga', 'cuzco', 'arequipa', 'puno'] as const).map((l, i) => ({
      lugar: l, k: ap(t, s0 + 0.15 + i * 0.12), nombre: l === 'huamanga' ? 'Ayacucho' : l[0].toUpperCase() + l.slice(1), lado: (l === 'lima' || l === 'trujillo' || l === 'huamanga' || l === 'arequipa') ? 'izq' : 'der',
      dy: ({ lima: -46, huamanga: 46, arequipa: 40, puno: -30 } as Record<string, number>)[l],
    }));
    return (
      <g>
        <ListaArriba t={t} />
        <Abajo><g transform={`translate(0 ${PANEL - 200})`}><MapaSh08 vista={VISTAS.peru} puntos={ciudades} centroY={760} /></g></Abajo>
      </g>
    );
  },
});
P.push({
  // P11 · «hacía de juez y cobraba el tributo»: el corregidor cobra
  id: 'P11', desde: en('F08', 'hacia'), dibuja: (t) => (
    <g>
      <ListaArriba t={t} />
      <Abajo>
        <Fig tipo="corregidor" pose="cobra" x={330} y={1150} s={1.05} />
        <Fig tipo="tributario" pose="entrega" x={800} y={1200} s={0.95} mira={-1} k={ap(t, en('F08', 'cobraba'))} />
      </Abajo>
      <Rotulo3 id="p11" x={600} y={700} texto="juez" ancla={{ x: 400, y: 960 }} k={R(t, en('F08', 'juez'))} />
    </g>
  ),
});
P.push({
  // P12 · el tributo: el indio con las monedas en las manos
  id: 'P12', desde: en('F09', 'el'), dibuja: (t) => (
    <g>
      <ListaArriba t={t} />
      <Abajo>
        <Fig tipo="tributario" pose="entrega" x={540} y={1150} s={1.2} opciones={{ monedas: 5 }} />
      </Abajo>
      <Rotulo3 id="p12" x={120} y={700} texto="4 a 9 pesos al año" linea2="cada indio varón adulto" ancla={{ x: 600, y: 1300 }} k={R(t, en('F09', 'cuatro'))} k2={R(t, en('F09', 'cada'))} />
    </g>
  ),
});
P.push({
  // P13 · la mita: el cerro con la bocamina (la voz dice «minas»), la fila que va
  id: 'P13', desde: en('F10', 'la'), dibuja: (t) => {
    const avance = clamp((t - en('F10', 'la')) / 2.4);
    return (
      <g>
        <ListaArriba t={t} />
        <Abajo>
          <Altiplano horizonte={1500} cerro={t >= en('F10', 'minas')} />
          {[0, 1, 2, 3].map((i) => <Fig key={i} tipo="tributario" pose="perfil" x={mix(120, 420, avance) + i * 150} y={1240} s={0.6} />)}
        </Abajo>
        <Rotulo3 id="p13" x={80} y={700} texto="mita" linea2="trabajo forzado" k={R(t, en('F10', 'mita'))} k2={R(t, en('F10', 'trabajo'))} />
      </g>
    );
  },
});
P.push({
  // P14 · el reparto: el corregidor le da la mula; la ropa y el fierro con su palabra; el precio
  id: 'P14', desde: en('F11', 'y'), dibuja: (t) => (
    <g>
      <ListaArriba t={t} />
      <Abajo>
        <Fig tipo="corregidor" pose="cobra" x={250} y={1080} s={0.95} />
        <Mula x={760} y={1600} s={1.2} mira={-1} k={ap(t, en('F11', 'mulas'))} />
        <Ropa x={560} y={1760} s={0.8} k={ap(t, en('F11', 'ropa'))} />
        <Fierro x={860} y={1770} s={0.8} k={ap(t, en('F11', 'fierro'))} />
        <Precio x={760} y={1110} arriba="precio" abajo="exorbitante" k={ap(t, en('F11', 'precios'), 0.5)} rojo />
      </Abajo>
      <Rotulo3 id="p14" x={80} y={700} texto="reparto" linea2="venta forzada" k={R(t, en('F11', 'reparto'))} k2={R(t, en('F11', 'obligaba'))} />
    </g>
  ),
});

/* ═══════════════════════ 3 · EL REPARTO POR DENTRO (F12–F18) ═══════════════════════ */
const Arancel: React.FC<{ t: number; k: number; filas: number }> = ({ t, k, filas }) => {
  void t;
  const rows = [['mulas', 'pesos'], ['ropa de la tierra', 'reales'], ['fierro', 'pesos']];
  return (
    <g opacity={k}>
      <rect x={130} y={300} width={820} height={1000} fill={TINTA.luz} stroke={TINTA.tinta} strokeWidth={6} />
      <text x={540} y={420} textAnchor="middle" fontFamily={fuente.maquina} fontSize={64} fill={TINTA.tinta}>Arancel del reparto</text>
      <text x={540} y={500} textAnchor="middle" fontFamily={fuente.mono} fontWeight={600} fontSize={56} fill={TINTA.tinta}>1754</text>
      {rows.slice(0, filas).map(([a, b], i) => (
        <g key={a}>
          <text x={190} y={640 + i * 130} fontFamily={fuente.maquina} fontSize={50} fill={TINTA.tinta}>{a}</text>
          <line x1={190} y1={660 + i * 130} x2={890} y2={660 + i * 130} stroke={TINTA.tinta} strokeWidth={2} strokeDasharray="6 10" />
          <text x={890} y={640 + i * 130} textAnchor="end" fontFamily={fuente.maquina} fontSize={44} fill={TINTA.sombra}>… {b}</text>
        </g>
      ))}
    </g>
  );
};
P.push({
  // P15 · «Y el reparto era legal.»: el sello del rey cae sobre la palabra (la corona, sin texto inventado)
  id: 'P15', desde: en('F12', 'y'), dibuja: (t) => {
    const k = pe(t, en('F12', 'legal'), 0.35);
    return (
      <g>
        <Papel />
        <text x={540} y={860} textAnchor="middle" fontFamily={fuente.mono} fontWeight={600} fontSize={130} fill={TINTA.tinta}>reparto</text>
        <g transform={`translate(540 ${mix(700, 1120, k)}) scale(${mix(1.6, 1, k)})`} opacity={k}>
          <circle r={140} fill="none" stroke={ROJO} strokeWidth={12} />
          <Corona x={0} y={-20} s={0.75} />
          <text y={95} textAnchor="middle" fontFamily={fuente.mono} fontWeight={600} fontSize={46} fill={ROJO}>legal</text>
        </g>
      </g>
    );
  },
});
P.push({
  // P16 · el arancel: la lista oficial, sus renglones entran con «qué podía repartir» y «a qué precio»
  id: 'P16', desde: en('F13', 'a'), dibuja: (t) => (
    <g>
      <Papel />
      <Arancel t={t} k={ap(t, en('F13', 'lista'))} filas={t >= en('F13', 'repartir') ? 3 : 0} />
      <Corona x={540} y={1460} s={0.9} k={ap(t, en('F13', 'corona'))} />
      <Rotulo3 id="p16" x={140} y={160} texto="lista oficial" linea2="con sus precios" k={R(t, en('F13', 'lista'))} k2={R(t, en('F13', 'precio'))} />
    </g>
  ),
});
P.push({
  // P17 · las mulas venían de lejos: la ruta Salta/Tucumán → el sur andino (recorrido, §4)
  id: 'P17', desde: en('F14', 'lo'), dibuja: (t) => {
    const r = so(t, en('F14', 'traidas'), 2.2);
    return (
      <g>
        <MapaSh08 vista={VISTAS.sur} centroY={880}
          puntos={[
            { lugar: 'tucuman', k: ap(t, en('F14', 'tucuman')), nombre: 'Tucumán' },
            { lugar: 'salta', k: ap(t, en('F14', 'salta')), nombre: 'Salta' },
            { lugar: 'cuzco', k: ap(t, en('F14', 'traidas')), nombre: 'Cuzco', lado: 'izq' },
          ]}
          rutas={[{ de: 'tucuman', a: 'cuzco', k: r, curva: 0.12 }]}
          cartela={{ texto: 'hoy: Argentina', k: ap(t, en('F14', 'argentina')) }} />
        <Mula x={640} y={1780} s={1.1} mira={-1} k={ap(t, en('F14', 'mulas'))} />
      </g>
    );
  },
});
P.push({
  // P18 · el precio: la misma mula, dos etiquetas (Alto Perú, arancel de 1754; C3 p. 87)
  id: 'P18', desde: en('F15', 'y'), dibuja: (t) => (
    <g>
      <rect x={0} y={0} width={W} height={H} fill={OCRE} />
      <line x1={540} y1={260} x2={540} y2={1560} stroke={TINTA.tinta} strokeWidth={6} strokeDasharray="10 14" />
      <Mula x={250} y={1420} s={1.0} k={ap(t, en('F15', 'mula'))} />
      <Mula x={830} y={1420} s={1.0} mira={-1} k={ap(t, en('F15', 'mula'))} />
      <Precio x={300} y={700} arriba="mercado" abajo="12 pesos" k={ap(t, en('F15', 'mercado'))} />
      <Precio x={780} y={700} arriba="reparto" abajo="24,6 pesos" k={ap(t, en('F15', 'reparto'))} rojo />
      <text x={540} y={1660} textAnchor="middle" fontFamily={fuente.maquina} fontSize={40} fill={TINTA.tinta} opacity={ap(t, en('F15', 'mercado'))}>Alto Perú · arancel de 1754</text>
      <text x={780} y={560} textAnchor="middle" fontFamily={fuente.mono} fontWeight={600} fontSize={64} fill={ROJO} opacity={ap(t, en('F15', 'doble'))}>× 2</text>
    </g>
  ),
});
P.push({
  // P19 · «¿Por qué tan cara?»: el corregidor recibe el préstamo para conseguir el cargo
  id: 'P19', desde: en('F16', 'por'), dibuja: (t) => (
    <g>
      <rect x={0} y={0} width={W} height={H} fill={OCRE} />
      <Fig tipo="corregidor" pose="recoge" x={320} y={860} s={1.1} />
      <Fig tipo="comerciante" pose="paga" x={820} y={900} s={1.0} mira={-1} k={ap(t, en('F16', 'prestamos'))} />
      <Bolsa x={580} y={1180} s={1} k={ap(t, en('F16', 'prestamos'))} />
      <Precio x={760} y={420} arriba="mula" abajo="24,6 pesos" k={ap(t, en('F16', 'precio'), 0.4)} />
      <Rotulo3 id="p19a" x={60} y={260} texto="cargo de corregidor" ancla={{ x: 320, y: 700 }} k={R(t, en('F16', 'cargo'))} />
      <Rotulo3 id="p19b" x={300} y={1420} texto="préstamo" linea2="con intereses" ancla={{ x: 580, y: 1180 }} k={R(t, en('F16', 'prestamos'))} k2={R(t, en('F16', 'intereses'))} />
    </g>
  ),
});
P.push({
  // P20 · la escena: el indio que no necesitaba la mula la paga y la revende más barata
  id: 'P20', desde: en('F17', 'si'), dibuja: (t) => {
    const vende = en('F17', 'revendia');
    const kv = so(t, vende, 1.2);
    return (
      <g>
        <Altiplano />
        <Fig tipo="tributario" pose={t < vende ? 'noPuede' : 'entrega'} x={380} y={900} s={1.05} />
        <Mula x={mix(760, 900, kv)} y={1560} s={1.15} mira={-1} />
        <Precio x={760} y={620} arriba="pagó" abajo="24,6" k={ap(t, en('F17', 'pagaba'))} rojo />
        <Precio x={830} y={880} arriba="la vende en" abajo="menos" k={ap(t, en('F17', 'barata'))} />
        <Rotulo3 id="p20" x={60} y={260} texto="deuda" ancla={{ x: 380, y: 760 }} k={R(t, en('F17', 'deuda'))} />
      </g>
    );
  },
});
P.push({
  // P21 · la alcabala: una moneda de cada venta sube a la corona
  id: 'P21', desde: en('F18', 'y'), dibuja: (t) => {
    const s0 = en('F18', 'repartido');
    return (
      <g>
        <Papel />
        <Corona x={540} y={460} s={1.3} k={ap(t, en('F18', 'rey'))} />
        <Mula x={260} y={1560} s={0.95} />
        <Mula x={820} y={1560} s={0.95} mira={-1} />
        {[0, 1].map((i) => {
          const k = so(t, s0 + i * 0.2, 1.0);
          return k > 0.01 ? <Moneda key={i} x={mix(i ? 820 : 260, 540, k)} y={mix(1200, 620, k)} /> : null;
        })}
        <Rotulo3 id="p21" x={170} y={780} texto="alcabala" linea2="impuesto a cada venta" k={R(t, en('F18', 'alcabala'))} k2={R(t, en('F18', 'impuesto'))} />
      </g>
    );
  },
});

/* ═══════════════════════ 4 · EL REBELDE (F19–F22) ═══════════════════════ */
P.push({
  // P22 · Túpac Amaru frente al corregidor
  id: 'P22', desde: en('F19', 'tupac'), dibuja: (t) => (
    <g>
      <rect x={0} y={0} width={W} height={H} fill={OCRE} />
      <Fig tipo="cacique" x={300} y={880} s={1.1} silueta />
      <Fig tipo="corregidor" x={820} y={900} s={1.0} mira={-1} k={ap(t, en('F19', 'corregidores'))} />
      <Rotulo3 id="p22" x={60} y={260} texto="Túpac Amaru II" ancla={{ x: 300, y: 700 }} k={R(t, en('F19', 'tupac'))} />
    </g>
  ),
});
P.push({
  // P23 · la vía legal: el recorrido Tinta → Lima (la Audiencia) que se dibuja y, con «frustrado», se apaga
  id: 'P23', desde: en('F20', 'antes'), dibuja: (t) => {
    const lleva = so(t, en('F20', 'llevo'), 2.0);
    const frustra = t >= en('F20', 'frustrado');
    return (
      <g>
        <MapaSh08 vista={VISTAS.peru} centroY={900}
          puntos={[
            { lugar: 'tinta', k: ap(t, en('F20', 'frenar'), 0.4), nombre: 'Tinta', rojo: true },
            { lugar: 'lima', k: ap(t, en('F20', 'audiencia')), nombre: 'Lima', lado: 'izq' },
          ]}
          rutas={[{ de: 'tinta', a: 'lima', k: lleva, apagada: frustra, curva: -0.15 }]} />
        <Rotulo3 id="p23" x={80} y={1400} texto="Audiencia de Lima" linea2="el tribunal del rey" k={R(t, en('F20', 'audiencia'))} k2={R(t, en('F20', 'tribunal'))} />
        <Ficha x={80} y={160} texto="por la vía legal" k={ap(t, en('F20', 'legal'), 0.6)} />
      </g>
    );
  },
});
P.push({
  // P24 · quiénes lo siguieron y quiénes no
  id: 'P24', desde: en('F21', 'cuando'), dibuja: (t) => {
    const op = en('F21', 'criollos');
    return (
      <g>
        <Altiplano horizonte={1240} />
        <Fig tipo="cacique" x={540} y={760} s={0.95} silueta />
        {[0, 1, 2].map((i) => <Fig key={i} tipo="tributario" pose="fila" x={120 + i * 150} y={1170 + i * 20} s={0.62} k={ap(t, en('F21', 'indios') + i * 0.1)} />)}
        <Fig tipo="comerciante" x={830} y={1140} s={0.62} mira={-1} k={ap(t, op)} />
        <Fig tipo="cacique" pose="quieto" x={980} y={1180} s={0.62} mira={-1} k={ap(t, en('F21', 'nobles'))} />
        <Rotulo3 id="p24a" x={40} y={1560} texto="indios del campo" k={R(t, en('F21', 'campo'))} />
        <Rotulo3 id="p24b" x={420} y={380} texto="criollos e" linea2="indios nobles del Cuzco" ancla={{ x: 880, y: 1000 }} k={R(t, op)} k2={R(t, en('F21', 'nobles'))} />
      </g>
    );
  },
});
P.push({
  // P25 · la ejecución: el mapa del Cuzco y la ficha; la silueta apagada al lado. Quieto 2 s (respeto)
  id: 'P25', desde: en('F22', 'lo'), dibuja: (t) => (
    <g>
      <rect x={0} y={0} width={W} height={H} fill={OCRE} />
      <Fig tipo="cacique" x={540} y={900} s={1.1} apagado fondo={OCRE} />
      <Ficha x={110} y={300} texto="Cuzco · 18 de mayo de 1781" k={ap(t, en('F22', 'plaza'), 1.2)} cuerpo={46} />
    </g>
  ),
});

/* ═══════════════════════ 5 · EL GIRO (F23–F26) ═══════════════════════ */
P.push({
  // P26 · la paradoja: los dos funcionarios (en silueta, personas reales) y la lista con los mismos dos renglones subrayados
  id: 'P26', desde: en('F23', 'y'), dibuja: (t) => {
    const sub = en('F23', 'corregidor', 1);
    return (
      <g>
        <Papel />
        <Fig tipo="castelfuerte" x={260} y={560} s={0.72} silueta k={ap(t, en('F23', 'funcionarios'))} />
        <Fig tipo="funcionario" x={500} y={580} s={0.72} silueta k={ap(t, en('F23', 'funcionarios') + 0.15)} />
        <Fig tipo="cacique" x={850} y={600} s={0.72} apagado fondo={TINTA.papel} k={ap(t, en('F23', 'el', 1))} />
        <Rotulo3 id="p26a" x={60} y={120} texto="Areche, visitador" linea2="Avilés, general" k={R(t, en('F23', 'funcionarios'))} k2={R(t, en('F23', 'aplastaron'))} />
        <g opacity={ap(t, en('F23', 'misma'))}>
          <Lista x={150} y={1040} s={0.92} e={{ ...LISTA_LLENA, titulo: 1, anio: '1780', subraya: [ap(t, sub, 0.5), ap(t, en('F23', 'reparto'), 0.5), 0, 0] }} />
        </g>
      </g>
    );
  },
});
P.push({
  // P27 · 1784: los dos tachados
  id: 'P27', desde: en('F24', 'en'), dibuja: (t) => (
    <g>
      <Papel />
      <Lista x={110} y={420} e={{ ...LISTA_LLENA, titulo: 1, anio: t >= en('F24', 'mil') ? '1784' : '1780', tacha: [ap(t, en('F24', 'corregimientos'), 0.4), ap(t, en('F24', 'reparto'), 0.4), 0, 0] }} />
      <Corona x={540} y={1400} s={0.9} k={ap(t, en('F24', 'rey'))} />
    </g>
  ),
});
P.push({
  // P28 · la cadena nueva: el rey → el intendente (una región) → los subdelegados
  id: 'P28', desde: en('F25', 'en'), dibuja: (t) => {
    const kI = ap(t, en('F25', 'intendente'));
    const kS = ap(t, en('F25', 'subdelegados'));
    return (
      <g>
        <Papel />
        <Corona x={540} y={260} s={0.8} />
        <Flecha x1={540} y1={360} x2={540} y2={520} k={kI} />
        <Fig tipo="castelfuerte" x={540} y={700} s={0.6} k={kI} />
        <Flecha x1={460} y1={1110} x2={300} y2={1260} k={kS} />
        <Flecha x1={620} y1={1110} x2={780} y2={1260} k={kS} />
        <Fig tipo="funcionario" x={280} y={1390} s={0.45} k={kS} />
        <Fig tipo="funcionario" x={800} y={1390} s={0.45} k={kS} />
        <Rotulo3 id="p28a" x={660} y={560} texto="intendente" linea2="una región" k={R(t, en('F25', 'intendente'))} k2={R(t, en('F25', 'region'))} />
        <Rotulo3 id="p28b" x={250} y={1700} texto="subdelegados" k={R(t, en('F25', 'subdelegados'))} />
      </g>
    );
  },
});
P.push({
  // P29 · «¿Y se acabó la venta forzada?»: el indio y la mula, quietos (1,5 s de aire)
  id: 'P29', desde: en('F26', 'y'), dibuja: () => (
    <g>
      <Altiplano />
      <Fig tipo="tributario" x={380} y={900} s={1.05} />
      <Mula x={820} y={1560} s={1.25} mira={-1} />
    </g>
  ),
});

/* ═══════════════════════ 6 · EL GOLPE Y EL CIERRE (F27–F29) ═══════════════════════ */
const golpe = { desde: en('F27', 'misma'), hasta: fin('F27') };
P.push({
  // P30 · EL GOLPE: en la lista, «corregidor» se borra y se escribe «intendente», mismo lugar, mismo trazo; el rojo solo en la palabra
  id: 'P30', desde: en('F27', 'no'), dibuja: (t) => {
    const rel = tramo(t, golpe.desde, golpe.hasta - golpe.desde, 'solemne');
    return (
      <g>
        <Papel />
        <Lista x={110} y={420} e={{ ...LISTA_LLENA, titulo: 1, anio: '1784', tacha: [1 - tramo(t, golpe.desde, 0.5, 'natural'), 1, 0, 0], relevo: rel }} />
      </g>
    );
  },
});
P.push({
  // P31 · los repartos prohibidos: el tachado del reparto se retira
  id: 'P31', desde: en('F28', 'se'), dibuja: (t) => (
    <g>
      <Papel />
      <Lista x={110} y={420} e={{ ...LISTA_LLENA, titulo: 1, anio: '1784', tacha: [0, 1 - so(t, en('F28', 'repartos'), 0.9), 0, 0], relevo: 1 }} />
      <Rotulo3 id="p31" x={420} y={1300} texto="prohibido" linea2="pero seguía" ancla={{ x: 420, y: 760 }} k={R(t, en('F28', 'prohibidos'))} />
    </g>
  ),
});
P.push({
  // P32 · el puesto en venta: el intendente da el cargo, el subdelegado paga; y abajo, otra vez, el indio
  id: 'P32', desde: en('F28', 'y'), dibuja: (t) => {
    const otra = en('F28', 'quien');
    return (
      <g>
        <rect x={0} y={0} width={W} height={H} fill={OCRE} />
        <Fig tipo="castelfuerte" x={280} y={700} s={0.8} />
        <Fig tipo="funcionario" pose="sube" x={800} y={740} s={0.8} mira={-1} k={ap(t, en('F28', 'subdelegado'))} />
        <Bolsa x={560} y={1000} s={0.8} k={ap(t, en('F28', 'vendian'))} />
        <Rotulo3 id="p32" x={80} y={180} texto="puesto en venta" linea2="(hubo quejas)" k={R(t, en('F28', 'vendian'))} k2={R(t, en('F28', 'quejas'))} />
        <Flecha x1={800} y1={1300} x2={560} y2={1560} k={so(t, otra, 0.8)} />
        <Fig tipo="tributario" x={440} y={1640} s={0.6} k={ap(t, otra + 0.3)} />
        <Mula x={780} y={1880} s={0.75} mira={-1} k={ap(t, otra + 0.3)} />
        <Rotulo3 id="p32b" x={560} y={1440} texto="otra vez" k={R(t, en('F28', 'otra'))} />
      </g>
    );
  },
});
P.push({
  // P33 · el anillo: la lista arriba (el papel), el campo abajo con el indio y la mula (papel / campo, regla 9)
  id: 'P33', desde: en('F29', 'tupac'), dibuja: (t) => {
    const papel = en('F29', 'papel');
    const campo = en('F29', 'campo');
    const kC = pe(t, campo - 0.2, 0.7);
    return (
      <g>
        <rect x={0} y={0} width={W} height={H} fill={TINTA.papel} />
        <Lista x={210} y={80} s={0.7} e={{ ...LISTA_LLENA, titulo: 1, anio: '1784', tacha: [ap(t, en('F29', 'tacho'), 0.4), ap(t, en('F29', 'tacho') + 0.2, 0.4), 0, 0] }} />
        <Fig tipo="cacique" x={170} y={360} s={0.32} apagado fondo={TINTA.papel} k={ap(t, en('F29', 'vida'), 0.5)} />
        <Ficha x={240} y={680} texto="en el papel" k={ap(t, papel, 0.5)} cuerpo={50} />
        <g opacity={kC}>
          <rect x={0} y={880} width={W} height={H - 880} fill={OCRE} />
          <line x1={0} y1={880} x2={W} y2={880} stroke={TINTA.tinta} strokeWidth={8} />
          <Fig tipo="tributario" x={360} y={1260} s={0.85} />
          <Mula x={800} y={1780} s={1.05} mira={-1} />
          <Ficha x={240} y={960} texto="en el campo" k={ap(t, campo, 0.5)} cuerpo={50} />
        </g>
      </g>
    );
  },
});
P.push({
  // P34 · el epílogo, después de la voz y de su cola (regla 28): su propia etiqueta, invertida
  id: 'P34', desde: VOZ_FIN, dibuja: (t) => {
    const k = so(t, VOZ_FIN + 0.2, 0.9);
    return (
      <g>
        <rect x={0} y={0} width={W} height={H} fill={TINTA.tinta} />
        <g opacity={k}>
          <text x={540} y={860} textAnchor="middle" fontFamily={fuente.maquina} fontSize={64} fill={TINTA.luz}>en el Cuzco, el reparto</text>
          <text x={540} y={1000} textAnchor="middle" fontFamily={fuente.mono} fontWeight={600} fontSize={92} fill={TINTA.luz}>siguió hasta 1795</text>
          <text x={540} y={1120} textAnchor="middle" fontFamily={fuente.maquina} fontSize={34} fill={TINTA.medio}>[VERIFICAR · Contreras t. 3, pp. 85-86]</text>
        </g>
      </g>
    );
  },
});

export const PLANOS = [...P].sort((a, b) => a.desde - b.desde);
/** cada cambio visible (corte o entrada con palabra) para medir la regla «un cambio cada 3 s o menos»: lo escribe planos.md */
export const CORTES = PLANOS.map((p) => ({ id: p.id, s: p.desde }));

/** Guía del animatic: la frase que estaría sonando (no es el diseño de subtítulos). */
const FRASES = (tiemposDatos as { frases: { id: string; entra: number; sale: number; palabras: { p: string }[] }[] }).frases;
const Guia: React.FC<{ t: number }> = ({ t }) => {
  const f = FRASES.find((x) => t >= x.entra - 0.05 && t <= x.sale + 0.3);
  if (!f) return null;
  return (
    <g>
      <rect x={0} y={1830} width={W} height={90} fill="#000" opacity={0.55} />
      <text x={24} y={1888} fontFamily={fuente.mono} fontSize={30} fill="#ddd">{f.id}</text>
      <text x={540} y={1888} textAnchor="middle" fontFamily={fuente.maquina} fontSize={26} fill="#eee">
        {(() => { const s = f.palabras.map((w) => w.p).join(' '); return s.length > 62 ? `${s.slice(0, 60)}…` : s; })()}
      </text>
    </g>
  );
};

export const Sh08Animatic: React.FC<{ guia?: boolean }> = ({ guia = true }) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  let actual = PLANOS[0];
  for (const p of PLANOS) if (p.desde <= t + 1e-6) actual = p;
  return (
    <AbsoluteFill style={{ background: TINTA.papel }}>
      <svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>
        {actual.dibuja(t)}
        {guia ? <Guia t={t} /> : null}
        <text x={1056} y={60} textAnchor="end" fontFamily={fuente.mono} fontSize={28} fill={TINTA.tinta} opacity={0.6}>{actual.id} · animatic sin voz</text>
      </svg>
    </AbsoluteFill>
  );
};

export const DURACION_SH08 = Math.ceil(DURACION_S * FPS);
export { ini };
