/**
 * La galería de flechas del expediente (videos/DIRECCION_EXPEDIENTE.md §2): cada tipo de relación tiene SU forma y SU color,
 * siempre los mismos en toda la serie, para que el espectador los aprenda. Fuente única: este archivo.
 *
 * Reglas de la tabla (laboratorio/muestras/18-expediente/INFORME.md, «Flecha»):
 * - La FORMA es la señal principal (el color nunca es la única: diseño y animación, «Acceso»). Ocho formas que se
 *   distinguen en silueta, a 1/8 del tamaño y en grises.
 * - Punteado y tachado NO son formas de un tipo: son estados que se aplican a cualquiera. Punteado = lo que no pasó
 *   (el soborno que Ulloa se negó a pagar); tachado = lo que se deshizo o el castigo que faltó (expediente/README.md).
 * - Paleta de relaciones fija (excepción `paleta` declarada, DIRECCION_EXPEDIENTE §8): tintas de época, oscuras, todas
 *   ≥ 4,5:1 sobre el papel de los rótulos. El rojo vivo es SOLO del dinero (culpa, CLAUDE.md §1.3).
 * - Sobre el corcho las tintas no llegan a 3:1 (medido: 1,1–2,5:1), así que cada flecha lleva un halo de papel
 *   (papel/corcho ≈ 3,0:1) y su rótulo va en una tira de papel.
 */

export const TIPOS_RELACION = ['dinero', 'cargo', 'proteccion', 'denuncia', 'deuda', 'parentesco_negocio', 'castigo', 'flujo'] as const;
export type TipoRelacion = (typeof TIPOS_RELACION)[number];

/** Los tipos que el reparto propone y Gerson no aprobó todavía: mientras tanto, se dibujan con la forma del aprobado más cercano. */
export const TIPO_PROVISIONAL: Record<string, TipoRelacion> = {
  contrato: 'cargo', // el permiso de sacar: lo da el Estado, como un cargo
  despojo: 'dinero', // se quita: sigue siendo plata que cambia de mano por la fuerza
  favor: 'proteccion',
  golpe: 'castigo',
  antecedente: 'flujo', // una idea que viaja de un papel a otro
};

export type Cuerpo = 'lisa' | 'en_l' | 'cuadriculada' | 'rayada' | 'ondulada' | 'doble' | 'cadena' | 'hueca';

export type Estilo = {
  /** Cómo se llama la forma en la tabla del informe. */
  forma: string;
  cuerpo: Cuerpo;
  color: string;
  /** Grosor de la línea o ancho de la cinta (px a escala 1). */
  ancho: number;
  /** Curvatura por defecto (fracción de la distancia, + a la izquierda del sentido). */
  curva: number;
  /** Punta en los dos extremos (relación sin dirección). */
  dosPuntas: boolean;
  /** Por qué esa forma: lo que se ve dice la relación. */
  porque: string;
};

export const ESTILO_RELACION: Record<TipoRelacion, Estilo> = {
  dinero: {
    forma: 'lisa y gruesa', cuerpo: 'lisa', color: '#b3261e', ancho: 9, curva: 0.12, dosPuntas: false,
    porque: 'la más simple y la más pesada: la plata va directo. Es la única roja (culpa)',
  },
  cargo: {
    forma: 'en L', cuerpo: 'en_l', color: '#2c4a73', ancho: 6, curva: 0, dosPuntas: false,
    porque: 'baja en escalón, como una orden por la jerarquía: el cargo lo da (o lo vende) el de arriba',
  },
  proteccion: {
    forma: 'cuadriculada', cuerpo: 'cuadriculada', color: '#3f5a34', ancho: 30, curva: 0.1, dosPuntas: false,
    porque: 'una cinta cuadriculada como una reja o un muro: lo que cubre a alguien',
  },
  denuncia: {
    forma: 'rayada', cuerpo: 'rayada', color: '#231a12', ancho: 28, curva: 0.08, dosPuntas: false,
    porque: 'una cinta rayada a pluma: el papel escrito que acusa. Tinta negra, la del escribano',
  },
  deuda: {
    forma: 'ondulada', cuerpo: 'ondulada', color: '#5b3f78', ancho: 6, curva: 0, dosPuntas: false,
    porque: 'un reclamo que va y vuelve y no se salda',
  },
  parentesco_negocio: {
    forma: 'doble, en curva, sin dirección', cuerpo: 'doble', color: '#7a4a1c', ancho: 5, curva: 0.22, dosPuntas: true,
    porque: 'dos líneas que van juntas: un lazo entre iguales, sin quién da y quién recibe',
  },
  castigo: {
    forma: 'en cadena de puntas', cuerpo: 'cadena', color: '#43474f', ancho: 26, curva: 0.06, dosPuntas: false,
    porque: 'golpes repetidos que empujan: la sentencia. Gris de hierro',
  },
  flujo: {
    forma: 'hueca, en curva', cuerpo: 'hueca', color: '#7d5a12', ancho: 26, curva: 0.3, dosPuntas: false,
    porque: 'un cauce por donde corre algo (plata, azogue, guano): se ve el canal, no la mano',
  },
};

/** Papel de los rótulos y del halo de las flechas sobre el corcho. */
export const PAPEL_ROTULO = '#ede4d3';

export const estiloDe = (tipo: string): Estilo => ESTILO_RELACION[(TIPOS_RELACION as readonly string[]).includes(tipo) ? (tipo as TipoRelacion) : (TIPO_PROVISIONAL[tipo] ?? 'flujo')];
