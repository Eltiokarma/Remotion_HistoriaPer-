import { staticFile } from 'remotion';

/**
 * Rutas de archivos. Regla del repo:
 *  - public/compartido/  → lo que sirve para cualquier video (fuentes, texturas, efectos, ambientes)
 *  - public/videos/<id>/ → lo propio de un video (música, voz, imágenes)
 */
export const compartido = (ruta: string) => staticFile(`compartido/${ruta}`);
export const delVideo = (videoId: string, ruta: string) => staticFile(`videos/${videoId}/${ruta}`);

/**
 * Un nombre que empieza por `@<video>/` es del propio video: `@003-la-deuda-defraudada/higgsfield/e3-01-deuda-golpe-a`
 * → public/videos/003-la-deuda-defraudada/sonido/higgsfield/e3-01-deuda-golpe-a.mp3 (efecto o ambiente, da igual). Sin `@`,
 * el nombre es de la biblioteca compartida. Misma convención que `scripts/sonido_spotting.py` (`ruta_sfx`, `ruta_amb`).
 */
const delVideoSonido = (nombre: string): string | null => {
  const m = /^@([^/]+)\/(.+)$/.exec(nombre);
  return m ? delVideo(m[1], `sonido/${m[2]}.mp3`) : null;
};
/** Efecto de sonido: de la biblioteca compartida (public/compartido/audio/sfx/<nombre>.mp3) o del video (`@<video>/<ruta>`). */
export const sfx = (nombre: string) => delVideoSonido(nombre) ?? compartido(`audio/sfx/${nombre}.mp3`);
/** Ambiente: de la biblioteca compartida (public/compartido/audio/ambiente/<nombre>.mp3) o del video (`@<video>/<ruta>`). */
export const ambiente = (nombre: string) => delVideoSonido(nombre) ?? compartido(`audio/ambiente/${nombre}.mp3`);

export const textura = {
  papel: compartido('texturas/papel.jpg'),
  caustica: compartido('texturas/caustica.png'),
  grano: (i: number) => compartido(`texturas/grano-${((i % 6) + 6) % 6}.png`),
};
