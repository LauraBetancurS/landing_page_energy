import Etiqueta from '../components/Etiqueta.jsx';
import Planes from '../components/Planes.jsx';

export default function SeccionPlan() {
  return (
    <section id="plan" className="seccion">
      <div className="contenedor">
        <div className="plan__encabezado">
          <div>
            <Etiqueta>El plan</Etiqueta>
            <h2 className="titulo-medio">
              Un solo plan. <em className="serif">Se paga con su ahorro.</em>
            </h2>
          </div>
          <p className="texto-suave">
            No le pedimos inversión inicial. Una parte del ahorro paga el equipo y, desde el primer
            mes de ahorro, su empresa ya se queda con dinero que antes perdía.
          </p>
        </div>
        <Planes />
      </div>
    </section>
  );
}
