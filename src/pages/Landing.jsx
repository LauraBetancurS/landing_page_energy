import Hero from '../sections/Hero.jsx';
import Problema from '../sections/Problema.jsx';
import Solucion from '../sections/Solucion.jsx';
import ComoFunciona from '../sections/ComoFunciona.jsx';
import SeccionPlanes from '../sections/SeccionPlanes.jsx';
import LlamadoDiagnostico from '../sections/LlamadoDiagnostico.jsx';

// Landing: explica y convence. Termina en "Diagnostica tu empresa".
export default function Landing() {
  return (
    <>
      <Hero />
      <Problema />
      <Solucion />
      <ComoFunciona />
      <SeccionPlanes />
      <LlamadoDiagnostico />
    </>
  );
}
