import Hero from '../sections/Hero.jsx';
import QueHacemos from '../sections/QueHacemos.jsx';
import Problema from '../sections/Problema.jsx';
import Beneficios from '../sections/Beneficios.jsx';
import Solucion from '../sections/Solucion.jsx';
import Producto from '../sections/Producto.jsx';
import Proceso from '../sections/Proceso.jsx';
import SeccionPlan from '../sections/SeccionPlan.jsx';
import Preguntas from '../sections/Preguntas.jsx';

// Landing: explica y convence. Todo lleva a "Diagnóstico gratis".
// Estructura inspirada en la plantilla Solarify; el llamado final vive en el pie de página.
export default function Landing() {
  return (
    <>
      <Hero />
      <QueHacemos />
      <Problema />
      <Beneficios />
      <Solucion />
      <Producto />
      <Proceso />
      <SeccionPlan />
      <Preguntas />
    </>
  );
}
