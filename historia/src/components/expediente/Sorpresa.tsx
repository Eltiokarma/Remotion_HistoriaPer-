import { AbsoluteFill, Img, staticFile } from 'remotion';
import { clamp, mix, tramo } from '../../direction/anim';
import { SorpresaGato, type FondoSorpresa } from './Gato';

/**
 * El fondo de la sorpresa del gato en toda la serie (Gerson, 2026-12-01, DIRECCION_EXPEDIENTE §15): **ocre**. Contrasta con
 * el azul ultramar del gato (casi complementarios) y no compite con el rojo de la culpa ni con los colores de las flechas.
 * La imagen es `gato-sorpresa-ocre.png` (la misma pose con el fondo plano rojo cambiado por el ocre de la paleta).
 *
 * `SorpresaGato` (Gato.tsx) conserva el rojo como valor por defecto para no cambiar las muestras ya hechas; los episodios
 * usan esta, que ya viene en ocre. Rojo, negro o verde quedan como excepción que se pide con `fondo`.
 */
export const FONDO_SORPRESA_SERIE: FondoSorpresa = 'ocre';

export const Sorpresa: React.FC<{ t: number; en: number; dura: number; fondo?: FondoSorpresa }> = ({ fondo = FONDO_SORPRESA_SERIE, ...p }) => (
  <SorpresaGato {...p} fondo={fondo} />
);

/**
 * Otro primer plano de mascota a cuadro completo (§20.5): el gato «thug life» del negocio redondo, que NO es la sorpresa
 * (esa se guarda para el escalón 3). No tiembla: entra creciendo con peso y se queda, con sonrisa de negocio hecho; un
 * brillo cruza el oro (una franja de luz en diagonal, una sola vez) y se desvanece al salir (nada sale de golpe).
 */
export const PrimerPlano: React.FC<{ t: number; en: number; dura: number; src: string; fondo?: string; brillo?: boolean; /** Otros cuadros del mismo dibujo (el brillo, el guiño): cada uno desde su segundo, contado desde `en`. */ cuadros?: { src: string; en: number }[] }> = ({ t, en, dura, src, fondo = '#c2a878', brillo = true, cuadros = [] }) => {
  if (t < en || t >= en + dura) return null;
  const k = tramo(t, en, 0.32, 'pesado');
  const sale = tramo(t, en + dura - 0.3, 0.3, 'natural');
  const paso = clamp((t - en - 0.35) / 0.9);
  return (
    <AbsoluteFill style={{ background: fondo, overflow: 'hidden', opacity: clamp(k * 3) * (1 - sale) }}>
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 55%, rgba(255,236,170,.55) 0%, transparent 62%)' }} />
      {[{ src, en: 0 }, ...cuadros].map((c, i, todos) => {
        // todos montados (Remotion espera cada <Img>); se ve solo el que toca
        const visible = t - en >= c.en && (i === todos.length - 1 || t - en < todos[i + 1].en);
        return <Img key={i} src={staticFile(c.src)} style={{ position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, objectFit: 'contain', objectPosition: '50% 100%', opacity: visible ? 1 : 0,
          transformOrigin: '50% 100%', transform: `scale(${mix(1.14, 1.0, k) + 0.025 * clamp((t - en) / dura)})`, filter: 'drop-shadow(0 18px 30px rgba(0,0,0,.45))' }} />;
      })}
      {brillo && paso > 0 && paso < 1 ? (
        <AbsoluteFill style={{ mixBlendMode: 'screen', opacity: 0.55 * Math.sin(paso * Math.PI),
          background: `linear-gradient(115deg, transparent ${paso * 130 - 30}%, rgba(255,240,190,.9) ${paso * 130 - 18}%, transparent ${paso * 130 - 6}%)` }} />
      ) : null}
    </AbsoluteFill>
  );
};
