import Etiqueta from '../components/Etiqueta.jsx';
import Planes from '../components/Planes.jsx';
import Revelar from '../components/Revelar.jsx';

export default function SeccionPlan() {
  return (
    <section id="plan" className="seccion">
      <div className="contenedor">
        <Revelar className="plan__encabezado">
          <div>
            <Etiqueta>El plan</Etiqueta>
            <h2 className="titulo-medio">
              Dos planes. <span className="resalte">Se pagan con su ahorro.</span>
            </h2>
          </div>
          <p className="texto-suave">
            Sin inversión inicial: elija el plan que mejor se ajuste a su empresa.
          </p>
        </Revelar>
        <Planes />
      </div>
    </section>
  );
}
