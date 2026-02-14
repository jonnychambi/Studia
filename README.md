# Studia MVP

Comparador de formación tech en LATAM (cursos, bootcamps, diplomados y maestrías), construido con Next.js App Router + TypeScript + TailwindCSS.

## Requisitos
- Node.js 18+
- npm 9+

## Instalación
```bash
npm install
```

## Ejecutar en local
```bash
npm run dev
```

Abrir en `http://localhost:3000`.

## Build producción
```bash
npm run build
npm run start
```

## Estructura
- `app/`: rutas y componentes UI.
- `data/`: fuentes JSON locales (`programas.json`, `instituciones.json`).
- `lib/`: tipos, utilidades y acceso a datos.

## Notas de arquitectura
- Datos actualmente locales en JSON para iterar rápido.
- `lib/data.ts` centraliza lectura de datos, preparando migración futura a API/DB.
- Placeholders de monetización disponibles en `/para-instituciones`.
- Placeholders de tracking por consola: `view_program`, `compare_add`, `lead_submit`.
