import Hero from '../sections/Hero.jsx';
import QueHacemos from '../sections/QueHacemos.jsx';
import Problema from '../sections/Problema.jsx';
import Solucion from '../sections/Solucion.jsx';
import SeccionPlan from '../sections/SeccionPlan.jsx';
import Beneficios from '../sections/Beneficios.jsx';
import LlamadoFinal from '../sections/LlamadoFinal.jsx';

// Landing: explica y convence. Todo lleva a "Diagnóstico gratis".
export default function Landing() {
  return (
    <>
      <Hero />
      <QueHacemos />
      <Problema />
      <Solucion />
      <SeccionPlan />
      <Beneficios />
      <LlamadoFinal />
    </>
  );
}
