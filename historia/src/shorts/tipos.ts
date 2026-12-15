/**
 * Forma de un short ya resuelto (videos/shorts/shNN/short.json). Lo escribe `scripts/shorts_construir.py` desde
 * `fuente.json` (lo que se decide a mano): ahí los tiempos son referencias a la voz («a:setenta», «b.fin+0.4»); aquí ya
 * son segundos del short. No se edita a mano: se regenera.
 */
import type { Peso } from '../direction/easings';

export type PaletaShort = { fondo: string; papel: string; ocre: string; rojo: string; verde: string };

/** Un tramo de una toma de voz ya grabada (MP3 de la escena de un episodio), puesto en el segundo `en` del short. */
export type VozShort = { src: string; en: number; recorte_desde: number; recorte_hasta: number; id: string; ganancia_db?: number };
/** Cama de música: un archivo de la biblioteca, desde su segundo `recorte_desde`, de `en` a `hasta` del short. */
export type MusicaShort = { src: string; en: number; hasta: number; recorte_desde: number; nivel_db: number; duck_db: number };
/** Efecto: entra con 2 cuadros de fundido y, si tiene `dura`, sale con 6 (ningún sonido termina en seco, §6). */
export type SfxShort = { nombre: string; en: number; db: number; dura?: number };
/** Ambiente tenue en bucle, 8 dB más bajo cuando habla la voz; `en_silencio: false` lo retira junto con la música. */
export type AmbienteShort = { nombre: string; en: number; hasta: number; db: number; en_silencio: boolean };
/** Una palabra de los subtítulos, con su tiempo en el short. `g` es el grupo (la línea que se muestra junta). */
export type PalabraShort = { p: string; d: number; h: number; g: number; clave?: boolean };

export type Entrada = 'corte' | 'funde' | 'empuje' | 'barrido' | 'iris';

export type PlanoShort = {
  tipo: string;
  desde: number;
  hasta: number;
  entra?: Entrada;
  /** Peso del movimiento de entrada (por defecto: `pesado` en el empuje, `solemne` en el iris, `natural` en el fundido). */
  peso?: Peso;
  /** Segundos relativos al comienzo del plano. */
  beats: Record<string, number>;
  props: Record<string, unknown>;
  /** Esconde los subtítulos mientras dura el plano (portada, palabra clave, cita larga: la gráfica ya dice el texto). */
  oculta_subtitulos?: boolean;
};

export type ShortData = {
  id: string;
  titulo: string;
  serie: string;
  episodio: string;
  fps: number;
  ancho: number;
  alto: number;
  duracion_s: number;
  paleta: PaletaShort;
  voz: VozShort[];
  musica: MusicaShort[];
  sfx: SfxShort[];
  ambientes: AmbienteShort[];
  silencios: { desde: number; hasta: number }[];
  subtitulos: PalabraShort[];
  planos: PlanoShort[];
};

/** Lo que recibe cada pieza: el tiempo dentro del plano, su largo y sus datos. */
export type PropsPieza = {
  t: number;
  dura: number;
  beats: Record<string, number>;
  props: Record<string, unknown>;
  paleta: PaletaShort;
  id: string;
};

/**
 * Zona útil del celular (1080 × 1920). Arriba, la barra de búsqueda y el estado (≈ 220 px); abajo, título, autor y música
 * del reproductor (≈ 420 px); a la derecha, los botones (≈ 130 px). Los gráficos van entre y = 300 y 1160; los subtítulos,
 * en la franja de 1210 a 1420.
 */
export const ZONA = { x0: 80, x1: 940, cx: 510, y0: 300, y1: 1160, cy: 720, subY: 1300 } as const;
