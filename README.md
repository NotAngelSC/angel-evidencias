# Ángel Soto Trejo · Mi bitácora

Portafolio estático con fotos de las ponencias, historias de los proyectos y un archivo de reconocimientos. La paleta comparte el lavanda `#efebf7`, el lila `#c9b3e3` y el ciruela `#49355f` del CV. [Abrir la bitácora](https://notangelsc.github.io/angel-evidencias/)

## Editar la bitácora

- El contenido está en `index.html`. Cada ficha de reconocimiento tiene un título, un lugar, una fecha y un apunte en primera persona.
- Las constancias están en `assets/constancias/`. Cada imagen tiene una miniatura y una versión de lectura. Las vistas públicas de Ocaña y Montería llevan los números de identificación cubiertos.
- Las fotos, el certificado del bootcamp Volkswagen y las constancias complementarias están en `assets/images/`. Las dos versiones del CV están en `assets/cv/`.
- El diseño adaptable está en `assets/styles.css`. El menú, los filtros y el visor están en `assets/app.js`. Los enlaces a las imágenes funcionan también cuando JavaScript está desactivado.
- La viñeta que abre la bitácora está en `assets/images/vineta.svg`. El reloj de Celaya y los demás adornos se editan en `index.html`, `assets/motivos.js` y `assets/motivos.css`. La portada y la bitácora respetan la preferencia de movimiento reducido.

## Vista local y publicación

Abre `index.html` en un navegador, o sirve la carpeta con `python -m http.server 8765` y visita `http://127.0.0.1:8765`. GitHub Pages publica el contenido de la raíz de la rama `main` del repositorio `NotAngelSC/angel-evidencias`. El archivo `.nojekyll` permite servir los recursos directamente.
