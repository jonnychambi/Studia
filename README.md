# Studia — Comparador de programas tech en LATAM

MVP frontend estático construido con **React + Vite + TypeScript + TailwindCSS** para comparar programas de formación tecnológica (cursos, bootcamps, diplomados y maestrías).

## Funcionalidades

- Búsqueda rápida por nombre, institución o tags (con debounce).
- Filtros por tipo, modalidad, rango de precio y horas.
- Orden por relevancia, precio u horas.
- Vista de detalle de programa con contenido, docente y highlights.
- Captación de leads con scoring y almacenamiento en `localStorage`.
- Exportación de leads a CSV desde `#/admin/leads` o desde consola con `window.exportStudiaLeads()`.
- Páginas institucionales: Nosotros e Instituciones aliadas.
- Ruteo con `HashRouter`, compatible con GitHub Pages.

## Estructura

```txt
/src
  /components
  /pages
  /data
  /lib
  /types
  /styles
```

## Instalación

```bash
npm install
```

## Desarrollo local

```bash
npm run dev
```

## Build de producción

```bash
npm run build
```

## Preview del build

```bash
npm run preview
```

## Despliegue en GitHub Pages

1. Crea un repositorio en GitHub y sube este proyecto.
2. Instala dependencias y ejecuta:

```bash
npm run deploy
```

3. Configura GitHub Pages para servir la rama `gh-pages`.

> Nota: este proyecto usa `HashRouter` y `base: './'`, por lo que funciona sin configuración adicional de rewrites.

## Datos mock

- `src/data/programs.json`: 18 programas mock.
- `src/data/institutions.json`: 7 instituciones aliadas mock.

## Lead scoring

- En el próximo mes → 100
- En 1 a 3 meses → 70
- En más de 3 meses → 40
- Solo estoy explorando → 10
