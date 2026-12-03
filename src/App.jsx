import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Encabezado from './components/Encabezado.jsx';
import PieDePagina from './components/PieDePagina.jsx';
import Landing from './pages/Landing.jsx';
import Diagnostico from './pages/Diagnostico.jsx';
import Resultado from './pages/Resultado.jsx';
import Ingresar from './pages/Ingresar.jsx';
import Tablero from './pages/Tablero.jsx';
import Registro from './pages/Registro.jsx';

// Flujo: Landing → Diagnóstico (sube 5 facturas, pantalla de carga) → Resultado con el plan
// → Registro (pide la visita) → Tablero de monitoreo. Iniciar sesión también lleva al tablero.
export default function App() {
  const { pathname } = useLocation();
  // Cada página empieza arriba. Con llaves: en Chromium reciente scrollTo devuelve una promesa
  // y React la tomaría como función de limpieza.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <Encabezado />
      <main>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/diagnostico" element={<Diagnostico />} />
          <Route path="/resultado" element={<Resultado />} />
          <Route path="/registro" element={<Registro />} />
          <Route path="/ingresar" element={<Ingresar />} />
          <Route path="/tablero" element={<Tablero />} />
          <Route path="*" element={<Landing />} />
        </Routes>
      </main>
      <PieDePagina />
    </>
  );
}
