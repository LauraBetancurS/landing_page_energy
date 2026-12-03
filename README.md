# FactorUno · landing

Landing y diagnóstico del Equipo 3 (Tanque de Pensamiento en Energía, Universidad Icesi, 2026). SPA en React + JavaScript con Vite.

## Flujo

1. **Landing** (`/`): explica el problema (cobro por energía reactiva), la solución, cómo funciona y el plan.
2. **Diagnostica tu empresa**: botón en el encabezado, el hero y la sección final.
3. **Diagnóstico** (`/diagnostico`): datos de la empresa y sus últimas 5 facturas. Hay un botón para cargar facturas de ejemplo.
4. **Resultado** (`/resultado`): el veredicto es el título ("Sí necesita corrección") y justo debajo va el botón "Quiero la visita del ingeniero". Después, cifras, cobro mes a mes y, si le conviene, el plan con sus propias cifras.
5. **Registro** (`/registro`): el cliente crea su cuenta y pide la visita; la empresa y la ciudad vienen del diagnóstico. Al enviar queda con la sesión abierta y pasa al tablero.
6. **Iniciar sesión** (`/ingresar`): botón de la barra. Lleva al tablero.
7. **Tablero** (`/tablero`): monitoreo de la planta. Ahora (factor de potencia, kW, kVAr y pasos del banco, cada 3 s), alertas activas, gráfica y tabla de la última hora con el límite 0,89, cumplimiento del mes e historial de alertas. Sin sesión, manda a `/ingresar`.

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
  context/               estado del diagnóstico y sesión del cliente (sessionStorage)
  components/            Encabezado, PieDePagina, Planes
  sections/              secciones de la landing (Hero, Problema, Solucion, ComoFunciona, SeccionPlanes, LlamadoDiagnostico)
  pages/                 Landing, Diagnostico, Resultado, Registro, Ingresar, Tablero
  lib/
    energia/             motor de cálculo, traído del prototipo del equipo (no cambiar la lógica)
    diagnostico.js       conecta el formulario con el motor
    facturasEjemplo.js   5 facturas de demo
    formato.js           pesos, números y porcentajes
    plantaDemo.js        lecturas simuladas de una planta para el tablero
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

- **Cuentas y datos reales.** El registro, el inicio de sesión y el tablero son una demo: la sesión vive en el navegador (`src/context/SesionContext.jsx`), cualquier correo y contraseña entran y el tablero muestra una planta simulada (`src/lib/plantaDemo.js`). Falta un servidor con autenticación, guardar la solicitud de visita y avisar al equipo, y conectar las lecturas del medidor.
- **Leer las facturas de verdad.** Hoy el cliente sube sus 5 facturas (fotos o PDF), ve la pantalla "Ejecutando diagnóstico…" y el resultado se calcula con facturas de ejemplo (`src/lib/leerFacturas.js`). Para la versión real hace falta un servidor que mande las imágenes a una IA con visión y devuelva los datos de cada factura; la clave de la IA no puede ir en el navegador.
- Fotos propias: hoy todas las tarjetas usan recortes del banner.
- Gráfica del cobro mes a mes en `Resultado.jsx`.
- El motor fue pensado para 12 facturas: con 5, el ahorro es el promedio de esos meses.
