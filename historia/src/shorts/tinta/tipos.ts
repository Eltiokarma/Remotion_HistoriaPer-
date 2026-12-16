/**
 * Forma de un short de foja ya resuelto (`videos/shorts/ep1/SNN/sNN.json`), escrito por `scripts/shorts_foja_construir.py`
 * desde su `fuente.json`. Todo en cuadros del short (30 fps) salvo los recortes de las tomas, que son segundos del MP3.
 * No se edita a mano: se regenera.
 */
/** `entra_c`/`sale_c`: fundidos propios de la toma en cuadros (por defecto 4 y 6); 0 = sin fundido (corte en un valle medido). */
export type VozFoja = { id: string; src: string; en_c: number; recorte_desde: number; recorte_hasta: number; ganancia_db?: number; entra_c?: number; sale_c?: number };
/** Un tramo de una pieza de música: del cuadro `en_c` al `hasta_c`, desde el segundo `recorte_desde` del archivo. */
export type MusicaFoja = { src: string; en_c: number; hasta_c: number; recorte_desde: number; ganancia_db: number; entra_c: number; sale_c: number; origen?: string };
/** Punto de la automatización de un nivel: en el cuadro `c`, `db` (lineal en dB entre puntos). */
export type PuntoNivel = { c: number; db: number };
export type SfxFoja = { nombre: string; c: number; db: number; dura_c?: number };
/** Ambiente en bucle con su curva de nivel; baja `duck_db` mientras habla la voz (−8, CLAUDE §6). */
export type AmbienteFoja = { nombre: string; puntos: PuntoNivel[]; duck_db: number; suelta_c?: number };
/** Palabra de subtítulo en cuadros del short; `g` agrupa la línea que se muestra junta. */
export type PalabraFoja = { p: string; d: number; h: number; g: number; clave?: boolean };

export type FojaData = {
  id: string;
  titulo: string;
  folio: number;
  fps: number;
  ancho: number;
  alto: number;
  duracion_c: number;
  /** ganancia final de toda la banda (dB), para llevar la mezcla a −14 LUFS integrados */
  master_db?: number;
  riel: { anio: string; x: number }[];
  voz: VozFoja[];
  musica: MusicaFoja[];
  nivel_musica: PuntoNivel[];
  sfx: SfxFoja[];
  ambientes: AmbienteFoja[];
  subtitulos: PalabraFoja[];
  /** cuadros del short, ya con el aire insertado */
  beats: Record<string, number>;
  textos: Record<string, string>;
};
