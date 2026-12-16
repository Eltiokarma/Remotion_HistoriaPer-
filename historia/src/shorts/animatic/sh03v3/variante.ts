import { createContext } from 'react';

/**
 * Variantes de la imagen de sh03 que pide una de las partes (`partido/ParteSh03.tsx`) sin tocar la V4e: por defecto todo sale como
 * en la V4e (`animatic-sh03-v3`). Ronda 1 de Karma sobre la parte 2 (2026-12-16):
 * - `sinPueblo`: «quitemos todos los fondos de casitas cuando no sea preciso». `FondoPueblo` deja el cerro y el campo (el altiplano)
 *   sin la iglesia, las casas ni el camino.
 * - `ciudades`: «no pongas solamente Paucarcolla en el mapa, tienes que poner 5 importantes… y ahí, ¿por qué no una en Puno?».
 *   `MapaCorregimientos` rotula cinco cabeceras (Trujillo, Cuzco, Arequipa, Puno, La Paz) en vez del hilo a Paucarcolla.
 * - `exentos`: avance (0–1) del rótulo «exentos por ley» sobre los cuatro exentos de R9, que reemplaza a R10 (la chuspa que se
 *   amarra: «No se entiende el 48s»). Lo calcula la parte con su propio reloj, porque R9 se sostiene quieto mientras entra.
 * Ronda 2 (2026-12-16):
 * - `pulido`: color propio en los objetos (látigo, chuspa, bolsa, vara…), tipografía revisada, fondos con más detalle y sombras
 *   de contacto. Todo lo que cambia la ronda 2 en piezas compartidas se enciende solo con esta bandera.
 */
export type VarianteSh03 = { sinPueblo: boolean; ciudades: boolean; exentos: number; pulido: boolean };
export const VARIANTE_V4E: VarianteSh03 = { sinPueblo: false, ciudades: false, exentos: 0, pulido: false };
export const VarianteSh03 = createContext<VarianteSh03>(VARIANTE_V4E);
