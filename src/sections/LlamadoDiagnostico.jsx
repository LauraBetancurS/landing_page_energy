import { Link } from 'react-router-dom';

// Apartado "Diagnostica tu empresa" dentro de la landing.
export default function LlamadoDiagnostico() {
  return (
    <section id="diagnostica" className="seccion llamado">
      <div className="contenedor">
        <h2>Diagnostica tu empresa</h2>
        <p>En 5 minutos y con tus últimas 5 facturas sabrás cuánto estás perdiendo por energía reactiva.</p>
        <Link to="/diagnostico" className="boton boton--primario">
          Empezar diagnóstico
        </Link>
      </div>
    </section>
  );
}
