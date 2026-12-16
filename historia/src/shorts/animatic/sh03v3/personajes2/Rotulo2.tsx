/**
 * Rótulo de personaje u objeto del short (silla DIBUJO, 2026-12-12). Pedido de Karma: «las descripciones adecuadas». Tira de
 * cartón en luz con contorno de tinta (la misma familia que las fichas y etiquetas del plan), en «HA Maquina» (`estilo/fuentes`),
 * DOS tamaños nada más: 52 (nombre o cargo) y 40 (la segunda línea: prenda, definición, fecha), en unidades del lienzo de 1080.
 * Un hilo de tinta lo ata a su ancla (la cabeza, la mano, el objeto). Tiempo mínimo en pantalla: 17 caracteres por segundo.
 *
 * Qué rótulo va, en qué beat y con qué fuente: `ROTULOS2` (y `videos/shorts/ep1/sh03/v3/personajes2/rotulos.md`). Solo salen en
 * pantalla los de estado `listo`; los `[VERIFICAR]` se quedan en el README hasta tener folio.
 */
import { useContext } from 'react';
import { fuente } from '../../../../estilo/fuentes';
import { TINTA } from '../../../tinta/estilo';
import type { P } from './figura';
import { VarianteSh03 } from '../variante';

export const ROT = {
  /** cuerpos (px del lienzo de 1080): el del plan para rótulos (52) y el de la tira de exentos (40) */
  grande: 52, chico: 40,
  /** ancho medio por carácter de Special Elite (medido con fontTools: 0,52–0,60 em; se usa el máximo) */
  em: 0.6,
  padX: 20, padY: 14, borde: 4, hilo: 3,
  /** caracteres por segundo de lectura (`direccion-historia` §4.2) */
  cps: 17,
} as const;

/**
 * Voz del DATO CLAVE (ronda 2, bandera `pulido`; revisión tipográfica de Karma 2026-12-16). «HA Maquina» (Special Elite) solo trae
 * el peso regular y no se simula negrita (`font-synthesis`); la voz firme es «HA Mono» (IBM Plex Mono 600, de lomo igual: 0,6 em por
 * carácter, así que no cambia el ancho de la caja que mide `medidaRotulo`). Sin `pulido` queda la máquina, como en la V4e.
 * Regla: una negrita por nivel; el dato (nombre, cargo, cifra, año) en negrita y el apoyo (prenda, definición, nota) en regular.
 */
export const claveTipo = (pulido: boolean) =>
  (pulido ? { fontFamily: fuente.mono, fontWeight: 600 } : { fontFamily: fuente.maquina }) as { fontFamily: string; fontWeight?: number };
export const useClave = () => claveTipo(useContext(VarianteSh03).pulido);
/** `<text>` del dato clave: con `pulido`, «HA Mono» 600; sin él, «HA Maquina» regular (igual que la V4e). No pasar `fontFamily`. */
export const TextoClave: React.FC<React.SVGProps<SVGTextElement>> = (props) => <text {...useClave()} {...props} />;

/** Segundos mínimos en pantalla para leer el rótulo (17 caracteres por segundo, nunca menos de 1 s). */
export const lecturaS = (...lineas: (string | undefined)[]) => Math.max(1, lineas.filter(Boolean).join(' ').length / ROT.cps);

export const medidaRotulo = (texto: string, linea2?: string) => {
  const w = Math.max(texto.length * ROT.grande * ROT.em, (linea2?.length ?? 0) * ROT.chico * ROT.em) + ROT.padX * 2;
  const h = ROT.padY * 2 + ROT.grande * 0.82 + (linea2 ? 10 + ROT.chico * 0.82 : 0);
  return { w, h };
};

/**
 * Un rótulo en (x, y) = esquina superior izquierda, en unidades del lienzo de 1080 (dentro de un `<svg viewBox="0 0 1080 1920">`
 * o escalado con `k`). `ancla`: punto al que va el hilo (en las mismas unidades).
 */
export const RotuloSvg: React.FC<{ x: number; y: number; texto: string; linea2?: string; ancla?: P; k?: number; opacidad?: number }> = ({
  x, y, texto, linea2, ancla, k = 1, opacidad = 1,
}) => {
  const clave = useClave();
  const { w, h } = medidaRotulo(texto, linea2);
  // el hilo sale del borde de la tira más cercano al ancla
  let hilo: [P, P] | null = null;
  if (ancla) {
    const cx = x + w / 2, cy = y + h / 2;
    const dx = ancla[0] - cx, dy = ancla[1] - cy;
    const sx = Math.abs(dx) * h > Math.abs(dy) * w;
    const desde: P = sx ? [dx > 0 ? x + w : x, Math.max(y + 10, Math.min(y + h - 10, ancla[1]))] : [Math.max(x + 14, Math.min(x + w - 14, ancla[0])), dy > 0 ? y + h : y];
    hilo = [desde, ancla];
  }
  return (
    <g opacity={opacidad} transform={k !== 1 ? `scale(${k})` : undefined}>
      {hilo ? (
        <g>
          <line x1={hilo[0][0]} y1={hilo[0][1]} x2={hilo[1][0]} y2={hilo[1][1]} stroke={TINTA.tinta} strokeWidth={ROT.hilo} strokeLinecap="round" />
          <circle cx={hilo[1][0]} cy={hilo[1][1]} r={6} fill={TINTA.tinta} />
        </g>
      ) : null}
      <rect x={x} y={y} width={w} height={h} rx={6} fill={TINTA.luz} stroke={TINTA.tinta} strokeWidth={ROT.borde} />
      <text x={x + ROT.padX} y={y + ROT.padY + ROT.grande * 0.78} {...clave} fontSize={ROT.grande} fill={TINTA.tinta}>{texto}</text>
      {linea2 ? (
        <text x={x + ROT.padX} y={y + ROT.padY + ROT.grande * 0.82 + 10 + ROT.chico * 0.78} fontFamily={fuente.maquina} fontSize={ROT.chico} fill={TINTA.tinta}>{linea2}</text>
      ) : null}
    </g>
  );
};

export type EstadoRotulo = 'listo' | 'verificar' | 'sin';
export type Rotulo2 = {
  /** personaje u objeto */
  de: string;
  /** texto de pantalla (o la prenda propuesta) */
  texto: string;
  linea2?: string;
  /** beat del plan (`plan_animacion_v3.md`) y segundo de la voz (`voz/palabras.json`) */
  beat: string;
  fuente: string;
  /** listo = tiene fuente con página y sale; verificar = falta el folio, NO sale; sin = no se rotula (y por qué) */
  estado: EstadoRotulo;
};

/**
 * Los rótulos del short, personaje por personaje y objeto por objeto. Fuentes: Q = Quiroz, S = Seminario (las del episodio,
 * `sh03/biblia.md` y los guiones v3); GP = Guaman Poma 1615, que NO está en las fuentes del episodio con folio.
 */
export const ROTULOS2: Rotulo2[] = [
  { de: 'comerciante', texto: 'el conde de Cañete', linea2: 'comerciante', beat: 'P1 (apertura V4c, 2026-12-13) · «conde» 4,08 s V4; la 2.ª línea con «comerciante» 5,48 s V4. Reemplaza a «un comerciante» (A6 · 3,32 s V3)', fuente: 'Q p. 71 n. 25 («El comerciante Francisco de Villavicencio, conde de Cañete»; biblia.md l. 36–37); siempre «el conde de» (guion_resto §9.3)', estado: 'listo' },
  { de: 'comerciante', texto: 'Francisco Núñez', linea2: 'de Villavicencio', beat: 'H5b · «Francisco» 140,92 s', fuente: 'biblia (guion_resto §2)', estado: 'listo' },
  { de: 'comerciante', texto: 'conde de Cañete', linea2: 'título comprado', beat: 'H9 · «Cañete» 151,90 s (en la etiqueta chica)', fuente: 'biblia; título comprado (guion_resto §2)', estado: 'listo' },
  { de: 'corregidor', texto: 'corregidor', linea2: 'juez y autoridad del rey', beat: 'C2 «corregidor» 28,16 s · C5 «juez» 32,32 s', fuente: 'Q p. 76; «Corregidor y justicia mayor», S f. 429; castigo y destierro, Q p. 105', estado: 'listo' },
  { de: 'corregidor', texto: 'vara de justicia', beat: '(C3 · 30,46 s, si se agrega)', fuente: 'insignia del oficio por convención general; sin página en las fuentes del episodio', estado: 'verificar' },
  { de: 'funcionario', texto: 'funcionarios', linea2: 'de abajo', beat: 'P5, la balanza (apertura V4c) · «funcionarios» 13,82 s V3 = 16,48 s V4, hilo a la primera mano que sube (no se dibuja la figura)', fuente: 'la voz (guion_apertura); el plan no lo rotula', estado: 'listo' },
  { de: 'Castelfuerte', texto: 'virrey Castelfuerte', linea2: '1724-1736 · militar estricto', beat: 'F3 · «Castelfuerte» 100,32 s (en la ficha)', fuente: 'Q p. 96; Q p. 68', estado: 'listo' },
  { de: 'cura', texto: 'cura', beat: 'F12 · «curas» 114,58 s', fuente: 'complicidad de caciques y curas, Q p. 68. El plan §2.9 dice «sin rótulos: la voz los nombra»: decide Karma', estado: 'listo' },
  { de: 'tributario', texto: 'indio tributario', beat: 'C9 · «indio» 37,18 s', fuente: 'tributo de 4 a 9 pesos, guion_apertura §8.2 (Q pp. 67-68)', estado: 'listo' },
  { de: 'tributario', texto: 'unku · yacolla', beat: '(C9, segunda línea, si se verifica)', fuente: 'GP 1615 (dibuja unku y yacolla); falta el folio y su vigencia en 1696', estado: 'verificar' },
  { de: 'tributario', texto: 'chuspa', beat: '—', fuente: 'GP 1615; falta el folio', estado: 'verificar' },
  { de: 'tributario', texto: 'chullo', beat: '—', fuente: 'decisión de Karma; el chullo de punto con orejeras en 1690–1720 no está verificado', estado: 'sin' },
  { de: 'muchacho', texto: 'menores de 18', beat: 'E3 · «menores» 83,22 s (la tira que crece)', fuente: 'Q pp. 67-68', estado: 'listo' },
  { de: 'anciano', texto: 'mayores de 55', beat: 'E4 · «mayores» 84,72 s', fuente: 'Q pp. 67-68', estado: 'listo' },
  { de: 'muleta', texto: 'con discapacidad', beat: 'E5 · «discapacidad» 87,22 s', fuente: 'Q pp. 67-68 («incapacidad física»)', estado: 'listo' },
  { de: 'cacique', texto: 'cacique', linea2: 'jefe de su comunidad', beat: 'E6 · «caciques» 88,58 s', fuente: 'Q pp. 67-68; S f. 159, n. 3', estado: 'listo' },
  { de: 'cacique', texto: 'vara de mando · tocapu', beat: '—', fuente: 'vara: plan v3 §2.6; tocapu: GP. Sin folio', estado: 'verificar' },
  { de: 'Cañete apagado', texto: '† Acapulco', linea2: '20 de abril de 1697', beat: 'I1–I2 · «Acapulco» 160,36 s (ficha)', fuente: 'biblia (guion_resto §2)', estado: 'listo' },
  { de: 'bolsa', texto: '250 000 pesos', beat: 'A7 · «250» 4,50 s (en la etiqueta del sillón)', fuente: 'biblia', estado: 'listo' },
  { de: 'sitial', texto: 'virrey', beat: 'A8 · «virrey» 6,30 s', fuente: 'la voz; el sillón es símbolo (su forma, [VERIFICAR])', estado: 'listo' },
  { de: 'Lima', texto: 'Lima', beat: 'B1 · «Lima» 17,20 s (v3e: plano P7, hilo al palacio)', fuente: 'la voz; plan_animacion_v3 §1 (A1–B1: «Lima» se rotula cuando la voz lo dice)', estado: 'listo' },
  { de: 'sitial (P4)', texto: 'inversión', beat: '«lógica» 8,84 s (v3e: plano P4; Karma 12-12: sin bolsa, el hilo va al sitial del palacio)', fuente: 'concepto, no dato: revisión del coordinador en b1b2.md (2026-12-12), la compra del cargo como inversión que se espera recuperar (la voz, 9,86–12,8 s)', estado: 'listo' },
  { de: 'corona', texto: 'rey de España', beat: 'B2 · «rey» 19,68 s', fuente: 'la voz; Corona de España', estado: 'listo' },
  { de: 'libro', texto: 'COBRÓ · DECLARÓ', beat: 'F15 / F17 · 119,40 s y 122,84 s (cabeceras)', fuente: 'dos cuentas, Q p. 68', estado: 'listo' },
  { de: 'monedas', texto: '4 a 9 pesos al año', beat: 'C13 · «cuatro» 45,32 s (v3e: plano Q8, hilo al cuenco)', fuente: 'Q pp. 67-68 («entre cuatro y nueve pesos»); guion_apertura §8.2; la v1 y la v2 ya lo rotulaban', estado: 'listo' },
  { de: 'etiqueta del corregidor', texto: 'en venta desde 1678', beat: '«Desde 1678» 63,3 s (v3e: plano R2, la etiqueta del cargo)', fuente: 'Q p. 70 («La venta de cargos se extendió para incluir al de corregidor en 1678»)', estado: 'listo' },
  { de: 'criollo', texto: 'criollos ricos', beat: '«criollos» 67,6 s (v3e: plano R4)', fuente: 'Q p. 70 («vendidos mayormente a criollos acaudalados»; paráfrasis, sin comillas)', estado: 'listo' },
  { de: 'arca', texto: 'cajas reales', beat: '«cajas» 51,22 s (v3e: plano Q11, hilo al arca)', fuente: 'Q p. 68; Seminario 2016, f. 81 (los corregidores entregaban el tributo a las cajas reales); biblia', estado: 'listo' },
  { de: 'padrón', texto: 'revisita', linea2: 'recuento de indios', beat: 'F7 · «revisita» 106,80 s', fuente: 'Q p. 68; qué es una visita, S f. 445', estado: 'listo' },
  // B7B8 (v3e, 90–120 s): la fecha de la revisita, en la regla del tiempo (plano R5)
  { de: 'regla', texto: 'fines de la década', linea2: 'de 1720', beat: 'F2 · «década» 97,54 s (v3e: plano R5, hilo a la llave 1725-1730)', fuente: '«a finales del decenio de 1720», Q p. 68; guion_resto §10', estado: 'listo' },
  // B9B10 · bloques 9 y 10 (120–150 s), PlanosB9B10.tsx
  { de: 'regla', texto: '1696 → 1812', beat: 'B9B10 T5 · «1812» 133,17 s (extremos de la regla; 1696 ya escrito)', fuente: '1812: Q p. 72 (abolición de la venta de oficios); 1696: compra del virreinato, Q p. 71 n. 25 (biblia)', estado: 'listo' },
  { de: 'regla', texto: '116 años', beat: 'B9B10 T6 · «cien» 135,37 s (llave sobre la regla)', fuente: 'cálculo 1812 − 1696 (guion_resto §R12; Q p. 72 y p. 71 n. 25)', estado: 'listo' },
  { de: 'comerciante', texto: 'el conde de Cañete', beat: 'B9B10 T6 · «conde» 136,57 s', fuente: 'Q p. 71 n. 25; siempre «el conde de» (guion_resto §9.3)', estado: 'listo' },
  { de: 'comerciante', texto: 'Francisco Núñez', linea2: 'de Villavicencio', beat: 'B9B10 T8 · «Francisco» 140,93 s → «Villavicencio» 142,87 s', fuente: 'TEMPUS p. 59; Q p. 71 n. 25 (la voz dice «Francisco de Villavicencio»; la pantalla da el nombre completo)', estado: 'listo' },
  { de: 'ficha', texto: 'comerciantes flamencos', linea2: 'Sevilla', beat: 'B9B10 T10 · «comerciantes» 145,83 s · «Sevilla» 147,73 s', fuente: 'TEMPUS p. 59 (biblia.md)', estado: 'listo' },
  // B11B12 (150–179,3 s, planos/PlanosB11B12.tsx)
  { de: 'Cañete apagado', texto: 'Acapulco · 20 de abril de 1697', beat: 'R5 · «Acapulco» 160,36 s (ficha a máquina; la fecha se escribe desde 161,07 s). Reemplaza en pantalla a «† Acapulco / 20 de abril de 1697»', fuente: 'biblia (2026-12-12, TEMPUS p. 59: «cayó enfermo y falleció el 20 de abril de 1697» en Acapulco)', estado: 'listo' },
  // Karma 12-12 (videos/shorts/ep1/sh03/v3/correcciones_karma_1212.md)
  { de: 'mapa', texto: 'Virreinato del Perú · 1696', linea2: 'límites aproximados', beat: 'P0 · cartela del mapa, 0–2,6 s (la voz nueva dirá «Virreinato del Perú, mil seiscientos noventa y seis»)', fuente: 'audiencias antes de 1717 y Venezuela fuera: biblia, Registro 2026-12-12 · mapa (extensión APROXIMADA; [VERIFICAR] contra un mapa histórico con fuente); 1696: Q p. 71 n. 25', estado: 'listo' },
  { de: 'etiqueta del precio', texto: '≈ US$ 9 millones*', beat: 'P2 · 5,27 s (tras el golpe de la etiqueta) y R10 · ≈ 175 s («doscientos»)', fuente: 'cálculo en biblia, Registro 2026-12-12 · conversión (25,56 g de plata fina por peso × 250 000; plata 43,7–45,1 USD/oz, 10–12 dic. 2026)', estado: 'listo' },
  { de: 'nota (pantalla)', texto: '*valor de su plata al precio', linea2: 'de hoy (dic. 2026)', beat: 'P2–P3 · 5,73–8,8 s; R10 · ≈ 177,2 s hasta el final (cierre V4d: ya sin los soles, que pasan a su tira)', fuente: 'método de Karma (12-12); tipo de cambio 3,472 SUNAT 10-12-2026 (Expreso); biblia, Registro 2026-12-12 · conversión', estado: 'listo' },
  { de: 'etiqueta del precio (R10)', texto: '≈ S/ 31 millones*', beat: 'R10 · fin de «pesos.» 178,43 s (V4) hasta el último cuadro, tira colgada bajo «≈ US$ 9 millones*» (cierre V4d, Karma 2026-12-13)', fuente: 'biblia, Registro 2026-12-12 · conversión: × 3,472 S/ por dólar (SUNAT, 10-12-2026, según Expreso) = 31,2–32,2 millones', estado: 'listo' },
  { de: 'Cañete (R9)', texto: 'virrey del Perú', linea2: 'cargo comprado', beat: 'R9 · «cargo» 173,80 s (V4; cierre V4d, antes «título»; etiqueta debajo de «conde de Cañete»)', fuente: 'TEMPUS p. 59 («250.000 pesos a cambio de ser nombrado virrey del Perú»); Q p. 71 (contrato privado con la Corona)', estado: 'listo' },
  { de: 'Cañete apagado', texto: '¿Era corrupto?', beat: 'R6–R7 · «corrupto» 164,48 s', fuente: 'la voz; plan_animacion_v3 §2.12 y I3 (la pregunta del giro: excepción `texto-repite-voz` declarada)', estado: 'listo' },
];
