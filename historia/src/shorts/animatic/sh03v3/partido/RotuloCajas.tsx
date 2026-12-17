import { tramo } from '../../../../direction/anim';
import { Rotulo3 } from '../elenco3';
import { medidaRotulo } from '../personajes2/Rotulo2';

/**
 * Ronda 6 (Karma, 2026-12-17): salió «Esa plata tenía que subir a las cajas reales, el tesoro del rey», que definía el término. Las
 * «cajas reales» vuelven en «declaraban ante las cajas reales» (59,5 s), sobre el libro de las dos cuentas: el concepto se escribe
 * ahí, anclado al sello de la corona de la página DECLARÓ (lo que se declaraba iba al rey). Dura hasta el corte al golpe (61,2 s):
 * 1,7 s, en el límite de lectura de sus 31 caracteres (17 c/s); la línea de arriba, la que importa, se lee en 0,8 s.
 * Abajo del libro, alineado al margen derecho (x 1032), donde no hay nada: el hilo sube al sello.
 */
export const CAJAS_P2 = { cajas: 59.5, corte: 61.2, t3: 61.2 } as const;
/** el sello de la corona (`PlanosB9B10`, SELLO en [118, −36] del libro): en T2 (libro L2, ×3) y desde el corte a T3 (libro L3, ×4),
 *  que ahora cae con el rótulo ya fuera (ronda 8: el acercamiento de 0,77 s al libro salió y T3 entra en 61,2 s) */
const SELLO_T2 = { x: 540 + 3 * 118, y: 1305 - 3 * 36 };
const SELLO_T3 = { x: 560 + 4 * 118, y: 1300 - 4 * 36 };

export const RotuloCajas: React.FC<{ t: number }> = ({ t }) => {
  if (t < CAJAS_P2.cajas - 0.05 || t >= CAJAS_P2.corte) return null;
  const { w } = medidaRotulo('cajas reales', 'el tesoro del rey');
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <svg width="100%" height="100%" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
        <Rotulo3 id="p2-cajas" texto="cajas reales" linea2="el tesoro del rey" x={1032 - w} y={1440} ancla={t < CAJAS_P2.t3 ? SELLO_T2 : SELLO_T3}
          k={tramo(t, CAJAS_P2.cajas, 0.3, 'ligero')} />
      </svg>
    </div>
  );
};
