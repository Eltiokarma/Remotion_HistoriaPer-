import type { ReactNode } from 'react';
import { fuente } from '../../estilo/fuentes';

/**
 * Dos bandos, dos colores (DIRECCION_EXPEDIENTE §17.4): al abrir un expediente se ve de inmediato si es de alguien que
 * **robó** (investigado) o de alguien que **denunció o cuidó**. Es una generalización, aceptada por Gerson porque agrupa.
 * El bando sale del reparto (`papel` de `expediente/reparto.json`) y solo con respaldo del libro: sin respaldo, sin color
 * (una autoridad, un testigo o un perjudicado no llevan marco de bando).
 *
 * El color NO es la única señal (medido en laboratorio/muestras/20-linea-de-tiempo/bandos.json: en gris los dos quedan
 * a 1,45:1, apenas se distinguen). Tres señales redundantes:
 *   1. color del marco: almagre / añil;
 *   2. forma y lado de la pestaña: de esquina cortada, a la izquierda / de lomo redondo, a la derecha;
 *   3. palabra: INVESTIGADO / DENUNCIÓ.
 * El que hizo las dos cosas (según el libro) lleva el marco partido en diagonal y las dos pestañas.
 *
 * Colores (sRGB; `medir_bandos.py`): almagre #7B2D18, el rojo teñido de marrón de §14, a 0,115 OKLab del rojo del
 * corrector (no se confunden); añil #3E5C9E, a 0,146 del ultramar del gato y 0,086 del azul de Prusia de la flecha de
 * cargo. Entre sí: 0,220 OKLab; con deficiencia cromática simulada, 0,198 en el peor caso (deuteranopía). Letra de papel
 * sobre la pestaña: 8,3:1 y 5,7:1.
 */

export const ALMAGRE = '#7B2D18';
export const ANIL = '#3E5C9E';
const LETRA = '#f6f0e2';
/** Contorno claro interior del marco de bando (M6): separa el almagre del corcho (1,09:1) y de los ojos con deuteranopía. */
const CONTORNO = '#EFE7D6';

/** `acusado` (Ep. 2 A3; propuesta D3, decide Gerson): alguien a quien acusaron y el libro no respalda la acusación: almagre RAYADO y la palabra ACUSADO. */
export type Bando = 'investigado' | 'denuncio' | 'doble' | 'acusado';
type BandoSimple = Exclude<Bando, 'doble' | 'acusado'>;

export const BANDOS: Record<BandoSimple, { color: string; palabra: string; forma: 'cortada' | 'redonda'; lado: 'izq' | 'der' }> = {
  investigado: { color: ALMAGRE, palabra: 'INVESTIGADO', forma: 'cortada', lado: 'izq' },
  denuncio: { color: ANIL, palabra: 'DENUNCIÓ', forma: 'redonda', lado: 'der' },
};

/**
 * Bando de una persona según su `papel` en el reparto. Solo dos papeles dan color; `doble` no sale de aquí: lo declara el
 * guion cuando el libro respalda las dos cosas (La Fuente: acusó a Riva-Agüero y, según un diplomático francés, desvió fondos).
 */
export const bandoDe = (papel: string): BandoSimple | null => (papel === 'investigado' || papel === 'complice' ? 'investigado' : papel === 'denunciante' ? 'denuncio' : null);

/** La pestaña sola: `tam` es el alto de la letra. Se apoya por abajo (su borde inferior toca el marco). */
export const PestanaBando: React.FC<{ bando: BandoSimple; tam: number; palabra?: string; /** Cuelga por debajo del marco (la segunda del marco partido). */ abajo?: boolean }> = ({ bando, tam, palabra, abajo = false }) => {
  const b = BANDOS[bando];
  const texto = palabra ?? b.palabra;
  const w = texto.length * tam * 0.64 + tam * 1.7, h = tam * 1.62;
  const corte = h * 0.62;
  const d = b.forma === 'cortada'
    ? `M0 ${h} L0 0 L${w - corte} 0 L${w} ${corte} L${w} ${h} Z`
    : `M0 ${h} L0 ${h * 0.5} Q0 0 ${h * 0.5} 0 L${w - h * 0.5} 0 Q${w} 0 ${w} ${h * 0.5} L${w} ${h} Z`;
  return (
    <div style={{ position: 'relative', width: w, height: h }}>
      <svg width={w} height={h} style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible', transform: abajo ? 'scaleY(-1)' : undefined }}>
        <path d={d} fill={b.color} />
        {/* un filete de papel por dentro: la pestaña se lee también en gris, por su forma */}
        <path d={d} fill="none" stroke={LETRA} strokeWidth={Math.max(1.2, tam * 0.07)} opacity={0.55} transform={`translate(${w * 0.03} ${h * 0.09}) scale(0.94 0.91)`} />
      </svg>
      <div style={{ position: 'absolute', left: 0, right: b.forma === 'cortada' ? corte * 0.45 : 0, top: 0, height: h, display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontFamily: fuente.afiche, fontWeight: 600, fontSize: tam, letterSpacing: '0.09em', color: LETRA, lineHeight: 1, whiteSpace: 'nowrap', paddingTop: tam * 0.06 }}>{texto}</div>
    </div>
  );
};

/**
 * Marco de bando para una foto o una ficha de `ancho` px: un paspartú de color alrededor y la pestaña con su palabra.
 * Envuelve a la pieza (`children`, normalmente `FotoExpediente` o `Cartulina`). `grosor`: ancho del marco (por defecto, 5,5 %).
 * `sinPalabra` deja solo el color y la forma (para piezas muy chicas, donde la palabra no llegaría a 18 px en pantalla).
 */
export const MarcoBando: React.FC<{ bando: Bando | null; ancho: number; grosor?: number; tam?: number; sinPalabra?: boolean;
  /** Marco partido que todavía no se completó (0–1): cuánto le falta a la mitad almagre. Con 1 solo se ve la mitad añil y su pestaña; la otra mitad es papel con borde punteado. */
  falta?: number;
  /** Otra palabra para la pestaña de un bando simple (CUIDÓ en vez de DENUNCIÓ). */
  palabra?: string; children: ReactNode }> = ({ bando, ancho, grosor, tam, sinPalabra = false, falta = 0, palabra: otra, children }) => {
  if (!bando) return <div style={{ position: 'relative', width: ancho }}>{children}</div>;
  const g = grosor ?? Math.max(7, ancho * 0.055);
  const fs = tam ?? Math.max(18, ancho * 0.082);
  const VACIO = '#cfc4ab';
  const fondo = bando === 'doble' ? `linear-gradient(135deg, ${ALMAGRE} 0%, ${ALMAGRE} 49.4%, ${LETRA} 49.4%, ${LETRA} 50.6%, ${ANIL} 50.6%, ${ANIL} 100%)`
    : bando === 'acusado' ? `repeating-linear-gradient(135deg, ${ALMAGRE} 0px, ${ALMAGRE} ${g * 0.55}px, ${LETRA} ${g * 0.55}px, ${LETRA} ${g * 0.95}px)` : BANDOS[bando].color;
  const medio = `linear-gradient(135deg, ${VACIO} 0%, ${VACIO} 49.4%, ${LETRA} 49.4%, ${LETRA} 50.6%, ${ANIL} 50.6%, ${ANIL} 100%)`;
  // en el marco partido las dos pestañas no caben arriba: la del denunciante cuelga por debajo, a la derecha
  const pestana = (b: BandoSimple, abajo = false, palabra?: string, opacidad = 1) => (
    <div key={b} style={{ position: 'absolute', opacity: opacidad, ...(abajo ? { top: '100%', marginTop: g - 1 } : { bottom: '100%', marginBottom: g - 1 }), [BANDOS[b].lado === 'izq' ? 'left' : 'right']: -g }}>
      <PestanaBando bando={b} tam={fs} palabra={sinPalabra ? ' ' : palabra} abajo={abajo} />
    </div>
  );
  return (
    <div style={{ position: 'relative', width: ancho }}>
      {/* M6 (arbitraje visual del Ep. 3): el almagre contra el corcho da 1,09:1; un contorno claro de 3 px por dentro del borde y una sombra de 6 px del lado del corcho lo despegan sin cambiar el almagre */}
      <div style={{ position: 'absolute', left: -g, right: -g, top: -g, bottom: -g, background: fondo, boxShadow: `inset 0 0 0 3px ${CONTORNO}, 0 0 6px 1px rgba(20,12,6,0.5)` }} />
      {bando === 'doble' && falta > 0 ? <div style={{ position: 'absolute', left: -g, right: -g, top: -g, bottom: -g, background: medio, opacity: falta, outline: `2px dashed ${ALMAGRE}`, outlineOffset: -2 }} /> : null}
      {bando === 'doble' ? [pestana('investigado', false, undefined, 1 - falta), pestana('denuncio', true)] : bando === 'acusado' ? pestana('investigado', false, 'ACUSADO') : pestana(bando, false, otra)}
      <div style={{ position: 'relative' }}>{children}</div>
    </div>
  );
};
