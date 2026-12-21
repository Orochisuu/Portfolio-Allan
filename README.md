# Portfolio · Allan Pongetti

Portfolio personal hecho con **Angular 21**, con una estética inspirada en los menús de la saga Persona:
rojo, negro y blanco, formas en diagonal, letras recortadas y transiciones con barridos.

## Funciones

- Menú principal navegable con ratón, táctil o teclado (`↑ ↓` / `W S`, `Enter`, números `1-6`).
- Secciones: Proyectos, Experiencia, Sobre mí, Habilidades, Educación y Contacto, cada una con su ruta propia.
- `Esc` vuelve al menú y `Q` / `E` saltan entre secciones.
- Proyectos con galería, demo en vídeo y vista previa en vivo.
- Diseño adaptado a móvil y respeto de `prefers-reduced-motion`.

## Editar el contenido

Todos los textos, proyectos, tecnologías, estudios y enlaces de contacto están en
[`src/app/data/portfolio.ts`](src/app/data/portfolio.ts). Las imágenes, el CV y el vídeo van en `public/`.

Los iconos de `public/img/*.svg` deben ser monocromos: se pintan con máscara CSS y toman el color del tema.

## Desarrollo

```bash
npm install
npm start          # http://localhost:4200
npm run build      # salida en dist/portfolio/browser
```

Requiere Node 20.19+ o 22.12+.

## Despliegue

`vercel.json` ya indica a Vercel cómo compilar (`npm run build`), la carpeta de salida y la reescritura
de rutas a `index.html` para que funcionen enlaces directos como `/proyectos`.
