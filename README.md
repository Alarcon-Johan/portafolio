# Johan Martínez · Portafolio

Sitio estático bilingüe con HTML, CSS, JavaScript y un visor WebGL 2. No requiere paquetes, CDN ni backend. Python 3 se usa para preparar la carpeta de publicación.

## Abrir en local

Desde la raíz del proyecto:

```sh
python3 scripts/build.py
python3 -m http.server 8000 --directory dist
```

Abre http://localhost:8000/. Repite la compilación tras editar el contenido. El servidor entrega únicamente `dist/`. Usa Ctrl+C para detenerlo.

Para comprobar una ruta de proyecto, ejecuta `python3 -m http.server 8000` desde la raíz y abre http://localhost:8000/dist/. El segmento `/dist/` cumple el mismo papel que `/nombre-del-repositorio/` en Pages. Los scripts, imágenes y GLB utilizan rutas relativas.

## Editar contenido y medios

- En `site/index.html` están los textos generales en inglés. En `site/content.js` están sus traducciones y el contenido de los servicios en ambos idiomas. Los capítulos se editan en `site/projects.json`. Cada par representa inglés y español, en ese orden.
- Completa `profile` en `site/content.js` con el correo, las URLs públicas de GitHub y LinkedIn y, si lo deseas, un retrato como `./assets/retrato.webp`.
- Coloca fotos y videos optimizados en `site/assets/`. Completa `dfntiveMedia.image` y `dfntiveMedia.video` para mostrarlos.
- Para actualizar el modelo de DEFENITIVE, pon el GLB en `public/models/` e indica su nombre de archivo en el campo `model` de la ficha de DFNTIVE en `site/projects.json`. El visor admite GLB 2.0 sin compresión con una malla de triángulos indexados, posiciones y normales. Usa geometría en coordenadas finales, con Y hacia arriba por defecto.
- Las vistas previas WebP fueron generadas a partir de sus GLB. Los modelos se descargan al abrir su visor. El giro automático es opcional y se desactiva con la preferencia de movimiento reducido. Los archivos originales de CAD, como STEP y F3Z, quedan fuera de la compilación.

## Publicar en GitHub Pages

Tras revisar el sitio, sube el código a un repositorio público de GitHub llamado `portafolio`. Es un sitio estático sin framework. HTML, CSS, JavaScript y los modelos usan rutas relativas, por lo que `/portafolio/` funciona sin configurar una ruta base. En **Settings → Pages**, selecciona **GitHub Actions** como fuente. Luego ve a **Actions → GitHub Pages → Run workflow**, elige la rama y ejecuta el flujo manual. La URL que informa el flujo tendrá normalmente el formato `https://usuario.github.io/portafolio/`. Para publicar cambios, vuelve a ejecutar el flujo.

El workflow se ejecuta manualmente y publica únicamente `dist/`, que contiene el sitio compilado, las imágenes y el video web, y los cuatro GLB definidos en `scripts/build.py`. La carpeta generada se excluye de Git.
