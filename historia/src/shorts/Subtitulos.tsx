import { tramo } from '../direction/anim';
import { alfa } from '../estilo/color';
import { fuente } from '../estilo/fuentes';
import { ZONA, type PaletaShort, type PalabraShort } from './tipos';

/**
 * Subtítulos de short, palabra por palabra (en shorts se permite: historia/CLAUDE.md §10). Se muestra un grupo (una
 * línea corta) a la vez; la palabra que suena se enciende en papel pleno y la que viene espera apagada. Las palabras clave
 * (cifras, nombres, fechas) van en ocre. El texto nunca se deforma: entra subiendo 14 px y sale bajando la opacidad.
 */
export const Subtitulos: React.FC<{ t: number; palabras: PalabraShort[]; paleta: PaletaShort }> = ({ t, palabras, paleta }) => {
  if (!palabras.length) return null;
  // el grupo vigente: el último que ya empezó, mientras no haya pasado su final + 0,35 s
  const grupos = new Map<number, PalabraShort[]>();
  for (const w of palabras) grupos.set(w.g, [...(grupos.get(w.g) ?? []), w]);
  let vigente: PalabraShort[] | null = null;
  for (const g of grupos.values()) {
    const ini = g[0].d - 0.06;
    const fin = g[g.length - 1].h + 0.35;
    if (t >= ini && t < fin) vigente = g;
  }
  if (!vigente) return null;
  const ini = vigente[0].d - 0.06;
  const fin = vigente[vigente.length - 1].h + 0.35;
  const entra = tramo(t, ini, 0.16, 'ligero');
  const sale = tramo(t, fin - 0.2, 0.2, 'natural');
  return (
    <div style={{
      // 140–940: fuera de la columna de botones (arbitraje C7)
      position: 'absolute', left: 140, width: 800, top: ZONA.subY - 70, height: 200,
      display: 'flex', alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap', gap: '0 22px',
      transform: `translateY(${(1 - entra) * 14}px)`, opacity: entra * (1 - sale),
      fontFamily: fuente.afiche, fontWeight: 600, fontSize: 74, lineHeight: 1.08, textTransform: 'uppercase',
      letterSpacing: '0.01em', textAlign: 'center',
    }}>
      {vigente.map((w, i) => {
        const dicha = t >= w.d - 0.04;
        const color = w.clave ? paleta.ocre : paleta.papel;
        return (
          <span key={i} style={{
            color: dicha ? color : alfa(paleta.papel, 0.5),
            textShadow: `0 4px 18px ${alfa('#000000', 0.85)}, 0 0 2px ${alfa('#000000', 0.9)}`,
            borderBottom: w.clave && dicha ? `5px solid ${alfa(paleta.ocre, 0.9)}` : '5px solid transparent',
          }}>{w.p}</span>
        );
      })}
    </div>
  );
};
