import Etiqueta from '../components/Etiqueta.jsx';
import Planes from '../components/Planes.jsx';

export default function SeccionPlan() {
  return (
    <section id="plan" className="seccion seccion--alterna">
      <div className="contenedor">
        <div className="cabeza-centrada">
          <Etiqueta>El plan</Etiqueta>
          <h2 className="titulo-seccion">
            Un solo plan. <em className="serif">Se paga con su ahorro.</em>
          </h2>
          <p className="texto-suave">
            Sin inversión inicial. Una parte del ahorro paga el equipo y, desde el primer mes de
            ahorro, su empresa ya se queda con dinero que antes perdía.
          </p>
        </div>
        <Planes />
      </div>
    </section>
  );
}
