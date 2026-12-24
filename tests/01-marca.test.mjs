// MARCA: el logo de Ingeniería Química, sus colores, sus letras y los íconos de la app
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { RAIZ, contraste, hay, json, leer, tokens } from './apoyo.mjs';

test('marca: el logo va en SVG de solo trazos, con los cuatro colores', () => {
  for (const ruta of ['public/img/marca/horizontal.svg', 'public/img/marca/negativo.svg', 'public/img/marca/principal-sello.svg', 'public/img/marca/simbolo.svg', 'public/img/marca/icono-app.svg', 'public/favicon.svg']) {
    const svg = leer(ruta);
    assert.doesNotMatch(svg, /<text|<image|font-family|<script/, `${ruta}: solo trazos`);
    for (const c of ['#3b0d20', '#7c1e3f', '#b13a62', '#e8743b']) assert.ok(svg.includes(c), `${ruta}: ${c}`);
  }
});

test('marca: la paleta sale del logo', () => {
  const t = tokens();
  const MANUAL = { noche: '#3b0d20', vino: '#7c1e3f', frambuesa: '#b13a62', rosa: '#f0a3bb', naranja: '#f08a4b', niebla: '#f7f3f1', carbon: '#4d4247' };
  for (const [nombre, hex] of Object.entries(MANUAL)) assert.equal(t.get(nombre)?.toLowerCase(), hex, nombre);
});

test('marca: Montserrat para el nombre y Barlow para leer', () => {
  const t = tokens();
  assert.match(t.get('f-titulo') ?? '', /^'Montserrat'/);
  assert.match(t.get('f-texto') ?? '', /^'Barlow'/);
  assert.ok(!hay('src/fonts/civil-perfil.woff2'), 'la letra de Civil no viaja a Química');
});

test('color: todo par de texto y fondo cumple WCAG AA', () => {
  const t = tokens();
  const PARES = [
    ['noche', 'niebla'], ['noche', 'blanco'], ['noche', 'naranja'], ['noche', 'rosa'], ['noche', 'frambuesa-claro'], ['gris', 'niebla'], ['gris', 'blanco'],
    ['blanco', 'noche'], ['blanco', 'vino'], ['blanco', 'frambuesa'], ['frambuesa', 'blanco'], ['vino', 'niebla'], ['vino', 'frambuesa-claro'], ['rosa', 'noche'], ['naranja', 'noche'],
    ['exito', 'blanco'], ['peligro', 'blanco'],
  ];
  for (const [a, b] of PARES) {
    const c = contraste(t.get(a), t.get(b));
    assert.ok(c >= 4.5, `${a} sobre ${b}: ${c.toFixed(2)}`);
  }
});

test('íconos: tienen el tamaño que anuncian y el manifest los encuentra', async () => {
  const { default: sharp } = await import('sharp');
  for (const [ruta, ancho, alto] of [['public/apple-touch-icon.png', 180, 180], ['public/img/app/icono-192.png', 192, 192], ['public/img/app/icono-512.png', 512, 512], ['public/img/app/icono-maskable.png', 512, 512], ['public/img/og.jpg', 1200, 630]]) {
    const m = await sharp(join(RAIZ, ruta)).metadata();
    assert.deepEqual([m.width, m.height], [ancho, alto], ruta);
  }
  assert.ok(statSync(join(RAIZ, 'public/img/og.jpg')).size < 300_000);
  const manifiesto = json('public/manifest.webmanifest');
  assert.match(manifiesto.name, /Química/);
  assert.equal(manifiesto.background_color.toLowerCase(), tokens().get('niebla').toLowerCase());
  assert.ok(manifiesto.icons.some((i) => i.purpose === 'maskable'));
  for (const i of manifiesto.icons) assert.ok(hay(`public${i.src}`), i.src);
});

test('barra: los íconos son la variación de Química', () => {
  const barra = leer('src/components/Barra.astro');
  for (const icono of ['flask-conical', 'test-tubes', 'atom', 'route', 'badge-percent', 'calculator', 'clipboard-list']) {
    assert.ok(barra.includes(`'${icono}'`) && hay(`src/iconos/${icono}.svg`), icono);
  }
});
