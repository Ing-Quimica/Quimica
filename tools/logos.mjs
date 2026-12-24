// Los SVG de la marca, trazados a partir del logo de Ingeniería Química. Uso: node tools/logos.mjs y luego npm run marca
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import opentype from 'opentype.js';

const ruta = (r) => fileURLToPath(new URL(r, new URL('..', import.meta.url)));
const [NOCHE, VINO, FRAMBUESA, NARANJA, ROSA] = ['#3b0d20', '#7c1e3f', '#b13a62', '#e8743b', '#f0a3bb'];

// Coordenadas sobre un cuadro de 1152: tres sectores, el hexágono al centro y un ícono por sector
const SIMBOLO = `<circle cx="576" cy="576" r="572" fill="${VINO}"/>`
  + `<path fill="${FRAMBUESA}" d="M576 576V1148A572 572 0 0 1 80.6 290Z"/>`
  + `<path fill="${NOCHE}" d="M576 576 80.6 290A572 572 0 0 1 1071.4 290Z"/>`
  + '<path fill="none" stroke="#fff" stroke-width="40" d="M576 576V1150M576 576 79 289M576 576 1073 289"/>'
  + '<path fill="#fff" stroke="#fff" stroke-width="12" stroke-linejoin="round" d="M576 350 775 466V685L576 793 378 685V466Z"/>'
  + `<path fill="${NARANJA}" d="M576 393 735 485V666L576 757 418 666V485Z"/>`
  + '<g fill="none" stroke="#fff"><path stroke-width="20" d="M576 456 682 517V636L576 696 472 636V517Z"/><circle cx="576" cy="574" r="57" stroke-width="22"/></g>'
  + `<rect x="520" y="72" width="114" height="252" rx="57" fill="#fff"/><path fill="${VINO}" d="M520 138h80v17h-80zM554 189h80v17h-80zM520 240h80v17h-80z"/>`
  + '<path fill="#fff" d="M260 646C268 690 292 706 316 736C336 760 346 778 346 800C346 848 308 882 260 882C212 882 174 848 174 798C174 762 196 742 214 714C222 728 230 738 242 740C248 716 248 680 260 646Z"/>'
  + `<path fill="${FRAMBUESA}" d="M260 775C275 797 294 813 294 838C294 858 279 872 260 872C241 872 226 858 226 838C226 813 245 797 260 775Z"/>`
  + '<path fill="#fff" d="M845 626h97v24h-18v65l78 143c10 20-2 36-22 36H805c-20 0-33-16-23-36l82-143v-65h-19z"/>'
  + `<path fill="${NARANJA}" d="M835 804C855 788 872 792 890 804C910 820 932 820 953 806L982 858H804Z"/>`;

const fuente = (peso) => {
  const b = readFileSync(ruta(`node_modules/@fontsource/montserrat/files/montserrat-latin-${peso}-normal.woff`));
  return opentype.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength));
};
const F = fuente(800);
// Texto convertido a trazos: el SVG no depende de ninguna letra instalada
const letras = (texto, x, y, cuerpo, color) => `<path fill="${color}" d="${F.getPath(texto, x, y, cuerpo).toPathData(1)}"/>`;
const ancho = (texto, cuerpo) => F.getAdvanceWidth(texto, cuerpo);
const svg = (caja, w, h, dentro) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${caja}" width="${w}" height="${h}">${dentro}</svg>\n`;
const simbolo = (x, y, lado) => `<g transform="translate(${x} ${y}) scale(${(lado / 1152).toFixed(5)})">${SIMBOLO}</g>`;

const horizontal = (arriba, abajo) => {
  const w = Math.ceil(236 + Math.max(ancho('Ingeniería', 74), ancho('Química', 92)) + 8);
  return svg(`0 0 ${w} 208`, w * 3, 624, simbolo(4, 4, 200) + letras('Ingeniería', 236, 88, 74, arriba) + letras('Química', 236, 178, 92, abajo));
};
const centrado = (texto, y, cuerpo, color) => letras(texto, +(-ancho(texto, cuerpo) / 2).toFixed(1), y, cuerpo, color);
const sello = svg('-162 -162 324 324', 1000, 1000,
  `<circle r="160" fill="${NOCHE}"/><circle r="153" fill="none" stroke="${ROSA}" stroke-width="2.5"/><circle r="94" fill="#fff"/>${simbolo(-86, -86, 172)}`
  + centrado('INGENIERÍA', -112, 21, '#fff') + centrado('QUÍMICA', 130, 24, ROSA));
// Ícono cuadrado: el símbolo sobre blanco, como viene el original
const icono = svg('0 0 1024 1024', 1024, 1024, `<rect width="1024" height="1024" fill="#fff"/>${simbolo(92, 92, 840)}`);

const escribir = (r, t) => writeFileSync(ruta(r), t);
escribir('public/img/marca/simbolo.svg', svg('0 0 1152 1152', 1152, 1152, SIMBOLO));
escribir('public/favicon.svg', svg('0 0 1152 1152', 64, 64, SIMBOLO));
escribir('public/img/marca/horizontal.svg', horizontal(NOCHE, VINO));
escribir('public/img/marca/negativo.svg', horizontal('#fff', ROSA));
escribir('public/img/marca/principal-sello.svg', sello);
escribir('public/img/marca/icono-app.svg', icono);
console.log('marca lista');
