import { Fragment } from 'react';
import { fuente } from '../../estilo/fuentes';

/**
 * Cifras de altura completa dentro de un texto en IM Fell (DIRECCION_EXPEDIENTE §24.2). IM Fell solo tiene cifras de
 * estilo antiguo (medido: el «0» mide 0,42 em y la «H» 0,69 em; el «3» y el «7» bajan de la línea) y no trae `lnum`, así
 * que el número se veía más chico que las letras que lo rodean: la pantalla le quitaba peso al dato que la voz subraya.
 *
 * Cada racha de cifras (con sus separadores: «100 000», «1758-1764», «25 %») va en Playfair Display 600 con
 * `lining-nums`, al mismo cuerpo. Probado en Chrome el 3 de diciembre de 2026 (`out/a7/lnum.png`): a 1,0 × la cifra
 * queda un 7 % más alta que la mayúscula de IM Fell; a 1,08 × (lo que proponía la auditoría), un 15 %, y se ve otra letra.
 * `scripts/riel_compone.py` (`ancho_texto`) mide esas rachas con Playfair para que las cajas sigan siendo exactas.
 *
 * El «≈» entra a la racha (pegado a su cifra o solo): IM Fell no lo tiene y salía de una fuente de respaldo, más fino y de
 * otro dibujo (auditoría tipográfica 2026-12-08, S6); Playfair sí lo trae.
 */
export const RACHA_CIFRAS = /(?:≈\s?)?\d(?:[\d.,]|\s(?=\d)|[-–](?=\d))*(?:\s?%)?|≈/g;

export const estiloCifra: React.CSSProperties = { fontFamily: fuente.titulo, fontWeight: 600, fontVariantNumeric: 'lining-nums', letterSpacing: '0.01em' };

/** Parte un texto en trozos de letra y de cifra. */
export const partirCifras = (texto: string): { t: string; cifra: boolean }[] => {
  const out: { t: string; cifra: boolean }[] = [];
  let i = 0;
  for (const m of texto.matchAll(RACHA_CIFRAS)) {
    const a = m.index ?? 0;
    if (a > i) out.push({ t: texto.slice(i, a), cifra: false });
    out.push({ t: m[0], cifra: true });
    i = a + m[0].length;
  }
  if (i < texto.length) out.push({ t: texto.slice(i), cifra: false });
  return out;
};

/** El texto con sus cifras en cifras alineadas. `estilo`: lo que se le suma a cada cifra (un color de énfasis). */
export const ConCifras: React.FC<{ texto: string; estilo?: React.CSSProperties }> = ({ texto, estilo }) => (
  <>
    {partirCifras(texto).map((p, i) => (p.cifra ? <span key={i} style={{ ...estiloCifra, ...estilo }}>{p.t}</span> : <Fragment key={i}>{p.t}</Fragment>))}
  </>
);
