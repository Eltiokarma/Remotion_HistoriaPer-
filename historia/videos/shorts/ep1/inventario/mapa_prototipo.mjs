// Prototipo de mapa vertical 1080x1920: costas Natural Earth 1:10m (world-atlas, dominio público), Mercator.
import fs from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire('/home/user/Remotion_HistoriaPer-/historia/package.json');
const { geoMercator, geoPath } = require('d3-geo');
const { feature, mesh } = require('topojson-client');
const land = require('world-atlas/land-10m.json');
const countries = require('world-atlas/countries-10m.json');
const W = 1080, H = 1920;
const [enc, salida] = [JSON.parse(process.argv[2]), process.argv[3]];
const [o, s, e, n] = enc;
const p = geoMercator().fitExtent([[0, 0], [W, H]], { type: 'MultiPoint', coordinates: [[o, s], [e, n], [o, n], [e, s]] });
const path = geoPath(p);
const t = feature(land, land.objects.land);
const fr = mesh(countries, countries.objects.countries, (a, b) => a !== b);
const C = { Lima: [-77.04, -12.05], Callao: [-77.15, -12.06], Huancavelica: [-74.97, -12.79], Cuzco: [-71.97, -13.52], Tinta: [-71.40, -14.14], 'Potosí': [-65.75, -19.58], Arica: [-70.31, -18.48], Chincha: [-76.13, -13.42], Quito: [-78.51, -0.22], 'Panamá': [-79.52, 8.98] };
const ciudades = Object.fromEntries(Object.entries(C).map(([k, v]) => [k, p(v)]));
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="#cdbf9f"/><path d="${path(t)}" fill="#efe5cf" stroke="#3a2b1c" stroke-width="3"/><path d="${path(fr)}" fill="none" stroke="#3a2b1c" stroke-opacity=".25" stroke-dasharray="6 8" stroke-width="2"/></svg>`;
fs.writeFileSync(salida + '.svg', svg);
// también polígonos en píxeles para dibujarlos con PIL
const rings = []; const add = (g) => { const polys = g.type === 'MultiPolygon' ? g.coordinates : g.type === 'Polygon' ? [g.coordinates] : []; for (const P of polys) for (const r of P) rings.push(r.map(c => p(c))); };
for (const f of t.features) add(f.geometry);
const lines = (fr.coordinates || []).map(l => l.map(c => p(c)));
fs.writeFileSync(salida + '.json', JSON.stringify({ enc, rings, lines, ciudades }));
console.log(salida, Object.entries(ciudades).map(([k, v]) => `${k} ${v.map(Math.round)}`).join(' | '));
