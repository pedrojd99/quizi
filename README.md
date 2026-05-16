# Quizy

App generadora de tests con IA a partir de apuntes (PDF, Word, PPT, URL, imágenes, YouTube).

## Estructura del proyecto

```
quizy/
├── index.html          # Página principal (355 líneas, solo estructura HTML)
├── styles.css          # Hojas de estilo (refactorizadas desde index.html)
├── js/
│   └── app.js          # Lógica completa de la app (3.326 líneas)
├── manifest.json       # PWA manifest
├── sw.js               # Service worker (offline + cache)
├── icon-*.png          # Iconos PWA
│
├── PLAN.md             # Plan maestro de producto (v1.2)
├── design-v2/          # Sistema de diseño oficial (electric + blob mascot)
│   ├── README.md       # Instrucciones del handoff
│   └── project/        # 8 pantallas React + análisis competitivo
└── design-import/      # v1 paper-editorial (archivado, referencia histórica)
```

## Ramas

- **`main`**: lo que está desplegado en Netlify. Estable.
- **`desarrollo`**: trabajo en curso. PRs futuras fusionan aquí primero.

## Despliegue

Conectado a Netlify automáticamente:
- Cualquier push a `main` → se publica solo en https://quizy-ia-app.netlify.app

## Stack actual

- **Frontend**: HTML/CSS/JS vanilla (sin framework)
- **PWA**: service worker propio + manifest
- **IA**: Mistral vía Cloudflare Workers
- **Librerías externas** (vía CDN): pdf.js, mammoth.js, jszip

## Próximos pasos

Ver [`PLAN.md`](PLAN.md) para roadmap completo. Fase actual: Fase 1 (pulido + sistema visual v2).

## Diseño

El sistema visual oficial está en `design-v2/`. Para previsualizarlo:

```
abre design-v2/project/index.html en el navegador
```

Verás el documento de análisis competitivo + 8 pantallas mockup + panel de tweaks para cambiar paleta en vivo.
