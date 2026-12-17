# Portfolio — Solange Blanc

Portfolio personal desarrollado con **React, TypeScript, Vite y CSS**.

## Contenido

- Presentación personal con espacio para fotografía.
- Proyectos destacados y catálogo completo con filtros por categoría.
- Galerías de imágenes para proyectos con varias capturas.
- Secciones Sobre mí, Habilidades y Contacto.
- Modo claro/oscuro con preferencia guardada en `localStorage`.
- Diseño responsive para escritorio, tablet y móvil.
- Metadatos básicos para buscadores y previsualización al compartir.

## Requisitos

- Node.js 20.19+ o 22.12+ (requisito recomendado por Vite 8).
- npm.

## Instalación y ejecución

```bash
npm install
npm run dev
```

Abrí la URL local que muestra Vite en la terminal.

## Compilar para producción

```bash
npm run build
npm run preview
```

El resultado de producción se genera en `dist/`.

## Cambiar la fotografía del perfil

1. Prepará una foto vertical, preferentemente JPG o WebP.
2. Guardala en `public/media/` con el nombre `foto-solange.jpg`.
3. Abrí `src/App.tsx` y buscá `foto-perfil-placeholder.svg`.
4. Reemplazá esa ruta por `./media/foto-solange.jpg`.

No hace falta modificar el CSS: la imagen se adapta automáticamente al marco.

## Personalizar el contenido

- Proyectos, descripciones, tecnologías, categorías e imágenes: `src/data/projects.ts`.
- Presentación, textos, navegación y secciones: `src/App.tsx`.
- Colores, tipografías, tamaños y responsive: `src/index.css`.
- Metadatos del sitio: `index.html`.

## Publicación en GitHub Pages

El proyecto conserva la configuración `base: '/mi-portfolio/'` en `vite.config.ts`. Si publicás bajo otro nombre de repositorio o dominio, revisá ese valor antes de compilar.

## Estructura principal

```text
public/
  media/                 # Imágenes públicas y fotografía de perfil
src/
  data/projects.ts       # Catálogo de proyectos
  App.tsx                # Estructura y contenido de la interfaz
  App.css                # Archivo reservado (estilos en index.css)
  index.css              # Diseño visual y responsive
  main.tsx               # Entrada de React
```
