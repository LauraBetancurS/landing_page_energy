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

- Estructura y estilo inspirados en la plantilla de Framer **Solarify**: tarjetas redondeadas, botones píldora con flecha en círculo, pestañas, servicios sobre fondo oscuro, pasos, preguntas frecuentes y pie con foto.
- Tipografías: **Satoshi** para todo, servida desde `public/fonts/` (`@font-face` en `src/index.css`), e **Instrument Serif** en cursiva para resaltar palabras (`<em className="serif">`), desde Google Fonts.
- Colores (variables en `src/index.css`): lima `#DFFF5B`, hueso `#FAFBF7`, carbón `#222222`.
- Botones píldora (`components/Boton.jsx`), etiquetas de sección con punto lima (`components/Etiqueta.jsx`) y gráfica de puntos (`components/Puntos.jsx`).
- Imágenes en `src/assets/`: `banner.jpg`, `logo.svg` (blanco), `logo-oscuro.svg`, `logo-icono.svg`.

## Pendientes

- Fotos propias: hoy todas las tarjetas usan recortes del banner.
- Gráfica del cobro mes a mes en `Resultado.jsx`.
- Qué pasa al tocar "Quiero la visita del ingeniero".
- El motor fue pensado para 12 facturas: con 5, el ahorro es el promedio de esos meses.
