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

- Estilo de **Anode Energy** (anodeenergy.framer.website): banner con el texto abajo a la izquierda, botones con la esquina recortada, etiquetas con cuadrito lima, filas de solución con foto y panel gris, tarjeta destacada con panel de cifras.
- Orden de la landing: banner → qué hacemos → diagnóstico → problema → solución → plan → beneficios → preguntas → llamado final.
- Tipografía: solo **Satoshi**, servida desde `public/fonts/` (`@font-face` en `src/index.css`). Para resaltar palabras: `<span className="resalte">` (gris sobre fondo claro, lima sobre oscuro).
- Colores (variables en `src/index.css`): lima `#DFFF5B`, hueso `#FAFBF7`, carbón `#222222`.
- Animaciones con [`motion`](https://motion.dev):
  - `components/BlurText.jsx`: componente de [React Bits](https://reactbits.dev/text-animations/blur-text) para el titular del banner (se le agregaron `as` y `startDelay`).
  - `components/Revelar.jsx`: hace aparecer cada bloque al hacer scroll.
  - Quien pidió menos movimiento en su sistema ve la página sin animaciones (`MotionConfig reducedMotion="user"` en `main.jsx`).
- Encabezado: transparente sobre el banner; al bajar se vuelve blanco, acompaña el scroll y el logo pasa a `logo-oscuro.svg`.
- Imágenes en `src/assets/`: `banner.jpg`, `logo.svg` (blanco), `logo-oscuro.svg`, `logo-icono.svg`.

## Pendientes

- **Iniciar sesión y tablero.** El botón "Iniciar sesión" de la barra lleva a `/ingresar` (demo: cualquier correo y contraseña entran) y de ahí a `/tablero`, que todavía es una página provisional. Falta conectar la autenticación real y construir el tablero (factor de potencia en vivo, alertas, cumplimiento del mes).
- **Leer las facturas de verdad.** Hoy el cliente sube sus 5 facturas (fotos o PDF), ve la pantalla "Ejecutando diagnóstico…" y el resultado se calcula con facturas de ejemplo (`src/lib/leerFacturas.js`). Para la versión real hace falta un servidor que mande las imágenes a una IA con visión y devuelva los datos de cada factura; la clave de la IA no puede ir en el navegador.
- Fotos propias: hoy todas las tarjetas usan recortes del banner.
- Gráfica del cobro mes a mes en `Resultado.jsx`.
- Qué pasa al tocar "Quiero la visita del ingeniero": según la guía de diseño, un formulario con horarios y contacto (la visita cuesta $1,5 M y se descuenta si firma).
- El motor fue pensado para 12 facturas: con 5, el ahorro es el promedio de esos meses.
