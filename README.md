# FactorUno · landing

Landing y diagnóstico del Equipo 3 (Tanque de Pensamiento en Energía, Universidad Icesi, 2026). SPA en React + JavaScript con Vite.

## Flujo

1. **Landing** (`/`): explica el problema (cobro por energía reactiva), la solución, cómo funciona y el plan.
2. **Diagnostica tu empresa**: botón en el encabezado, el hero y la sección final.
3. **Diagnóstico** (`/diagnostico`): datos de la empresa y sus últimas 5 facturas. Hay un botón para cargar facturas de ejemplo.
4. **Resultado** (`/resultado`): veredicto, cifras, cobro mes a mes y, si le conviene, el plan con sus propias cifras.

## Correrlo

```bash
npm install
npm run dev
```

Abra `http://localhost:5173`.

## Estructura

```text
src/
  App.jsx                rutas
  context/               estado del diagnóstico entre páginas
  components/            Encabezado, PieDePagina, Planes
  sections/              secciones de la landing (Hero, Problema, Solucion, ComoFunciona, SeccionPlanes, LlamadoDiagnostico)
  pages/                 Landing, Diagnostico, Resultado
  lib/
    energia/             motor de cálculo, traído del prototipo del equipo (no cambiar la lógica)
    diagnostico.js       conecta el formulario con el motor
    facturasEjemplo.js   5 facturas de demo
    formato.js           pesos, números y porcentajes
  index.css              estilos y paleta (variables en :root)
```

## Diseño

- Tipografías: **Satoshi** (Fontshare) para todo e **Instrument Serif** en cursiva para resaltar palabras (`<em className="serif">`). Se cargan en `index.html`.
- Colores (variables en `src/index.css`): lima `#DFFF5B`, hueso `#FAFBF7`, carbón `#222222`.
- Botones con la esquina recortada (`components/Boton.jsx`) y etiquetas de sección con cuadrito (`components/Etiqueta.jsx`).
- Imágenes en `src/assets/`: `banner.jpg`, `logo.svg`, `logo-icono.svg`.

## Pendientes

- Fotos propias para las filas de la solución (hoy: maquetas en HTML y el banner).
- Gráfica del cobro mes a mes en `Resultado.jsx`.
- Qué pasa al tocar "Quiero la visita del ingeniero".
- El motor fue pensado para 12 facturas: con 5, el ahorro es el promedio de esos meses.
