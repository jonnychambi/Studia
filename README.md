# Studia MVP (Vite + React + Firebase)

Studia es un comparador de programas tech para LATAM orientado a validación de negocio por KPIs.

## Stack
- React + Vite + TypeScript
- TailwindCSS
- Firebase Firestore + Analytics
- Firebase Hosting

## Estructura
- `src/pages`: Home, detalle de programa, admin.
- `src/components`: layout, buscador, cards, lead form.
- `src/lib/firebase`: configuración, eventos, leads, programas, sesión.
- `src/lib/analytics`: utilidades de filtrado/KPI.
- `src/types`: tipos del dominio.
- `src/lib/seed.json`: dataset inicial.
- `scripts/seed.ts`: carga a Firestore.

## Variables de entorno
Copia `.env.example` a `.env` y completa valores.

## Instalación y ejecución
```bash
npm install
npm run dev
```

## Seed Firestore
1. Crea una Service Account en Firebase/Google Cloud.
2. Exporta ruta en `GOOGLE_APPLICATION_CREDENTIALS`.
3. Ejecuta:
```bash
npm run seed
```

Esto carga `src/lib/seed.json` en colección `programs`.

## Eventos/KPIs instrumentados
Se envían a Analytics y también se guardan en Firestore (`events`):
- `search_performed` (`query`, `filters`, `results_count`)
- `view_program_clicked` (`program_id`, `institution`, `type`)
- `lead_submitted` (`program_id`, `country`)

`session_id` persistente en localStorage.

### KPIs en `/admin`
- KPI1 = búsquedas / sesiones.
- KPI2 = clicks “Ver Programa” / resultados mostrados.
- KPI3 = leads enviados / clicks “Ver Programa”.

Además muestra últimas 50 filas de `events` y `leads`.

## Deploy Firebase Hosting
```bash
npm run build
firebase login
firebase use <tu-project-id>
firebase deploy
```

O con script:
```bash
npm run deploy
```
