# Ingeniería Química · UNAL Medellín

Web estudiantil hecha con Astro.

Para publicarla en GitHub Pages: en el repositorio, Settings → Pages → Source → **GitHub Actions**. Cada cambio en `main` la compila y publica.

```bash
npm install
npm run dev      # para editar
npm run build    # genera dist/
npm test         # pruebas (necesita Chrome o Edge y el build hecho)
```

## Dónde se edita cada cosa (base para un panel)

| Qué | Archivo |
| --- | --- |
| Contactos, representación, grupos, enlaces y datos del programa | `src/data/sitio.js` |
| Fotos y sus créditos | `src/data/fotos.js` + `public/img/fotos/` |
| Malla | `src/data/malla/*.json` |
| Convenios y auxilios | `src/data/convenios/*.json` |
| Información y trámites | `src/data/info.json` |
| Rutas intercampus | `src/data/intercampus.json` |
| Textos de la portada, frentes, perfil, razones y galería | todavía dentro de `src/components/` |

## Marca

`node tools/logos.mjs` genera los SVG y `npm run marca` los íconos y la tarjeta social. Los colores están en `src/styles/tokens.css`.

## Pendiente antes de publicar

- Pedir permiso de las fotos al capítulo AIChE y a la Facultad de Minas.
- Conseguir el WhatsApp correcto del representante suplente.
- Confirmar el estado actual de la acreditación (la web cita la Resolución 9276 de 2011).
