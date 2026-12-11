import { tramo } from '../../direction/anim';
import { alfa } from '../../estilo/color';
import { fuente } from '../../estilo/fuentes';
import { REJILLA, TINTA } from './paleta';
import type { PalabraFoja } from './tipos';

/**
 * Subtítulos sobre la foja (`direccion_v2.md` §5): tinta #2a231c sin sombra; la palabra clave en almagre y subrayada. Sobre
 * negro o lámina, papel y ocre claro (`sobreOscuro`); el cambio cae en el cuadro del corte, sin interpolar. Palabra por palabra
 * (CLAUDE §10), un grupo corto a la vez en la franja x 180–900, y 1270–1420. El texto nunca se deforma.
 */
export const SubtitulosFoja: React.FC<{ c: number; palabras: PalabraFoja[]; sobreOscuro?: boolean; tam?: number }> = ({ c, palabras, sobreOscuro = false, tam = 68 }) => {
  if (!palabras.length) return null;
  const grupos = new Map<number, PalabraFoja[]>();
  for (const w of palabras) grupos.set(w.g, [...(grupos.get(w.g) ?? []), w]);
  let vigente: PalabraFoja[] | null = null;
  for (const g of grupos.values()) {
    if (c >= g[0].d - 2 && c < g[g.length - 1].h + 10) vigente = g;
  }
  if (!vigente) return null;
  const ini = vigente[0].d - 2;
  const fin = vigente[vigente.length - 1].h + 10;
  const entra = tramo(c, ini, 5, 'ligero');
  const sale = tramo(c, fin - 6, 6, 'natural');
  const z = REJILLA.subtitulo;
  const base = sobreOscuro ? TINTA.papel : TINTA.tinta;
  const clave = sobreOscuro ? '#c2a878' : TINTA.almagre;
  return (
    <div style={{
      position: 'absolute', left: z.x0, width: z.x1 - z.x0, top: z.y0, height: z.y1 - z.y0,
      display: 'flex', alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap', gap: '0 20px',
      transform: `translateY(${((1 - entra) * 12).toFixed(2)}px)`, opacity: entra * (1 - sale),
      fontFamily: fuente.afiche, fontWeight: 600, fontSize: tam, lineHeight: 1.06, textTransform: 'uppercase', textAlign: 'center',
    }}>
      {vigente.map((w, i) => {
        const dicha = c >= w.d - 1;
        return (
          <span key={i} style={{
            color: dicha ? (w.clave ? clave : base) : alfa(base, 0.4),
            borderBottom: w.clave && dicha ? `5px solid ${clave}` : '5px solid transparent',
            textShadow: sobreOscuro ? `0 3px 12px ${alfa('#000000', 0.8)}` : undefined,
          }}>{w.p}</span>
        );
      })}
    </div>
  );
};
