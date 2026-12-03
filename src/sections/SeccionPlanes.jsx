import Planes from '../components/Planes.jsx';

export default function SeccionPlanes() {
  return (
    <section id="planes" className="seccion seccion--alterna">
      <div className="contenedor">
        <h2>El plan</h2>
        <p>Un solo plan en tres etapas. En ninguna pones plata de tu bolsillo.</p>
        <Planes />
      </div>
    </section>
  );
}
