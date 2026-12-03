import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Encabezado from './components/Encabezado.jsx';
import PieDePagina from './components/PieDePagina.jsx';
import Landing from './pages/Landing.jsx';
import Diagnostico from './pages/Diagnostico.jsx';
import Resultado from './pages/Resultado.jsx';

// Flujo: Landing → Diagnóstico (5 facturas) → Resultado → Planes (dentro de Resultado).
export default function App() {
  const { pathname } = useLocation();
  useEffect(() => window.scrollTo(0, 0), [pathname]); // cada página empieza arriba

  return (
    <>
      <Encabezado />
      <main>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/diagnostico" element={<Diagnostico />} />
          <Route path="/resultado" element={<Resultado />} />
          <Route path="*" element={<Landing />} />
        </Routes>
      </main>
      <PieDePagina />
    </>
  );
}
