import { Link } from 'react-router-dom';

export default function Encabezado() {
  return (
    <header className="encabezado">
      <div className="contenedor encabezado__fila">
        <Link to="/" className="marca">
          {/* TODO: logo y nombre de la marca */}
          Nombre de la marca
        </Link>
        <nav className="nav">
          <a href="/#problema">El problema</a>
          <a href="/#solucion">Solución</a>
          <a href="/#planes">Planes</a>
          <Link to="/diagnostico" className="boton boton--primario">
            Diagnostica tu empresa
          </Link>
        </nav>
      </div>
    </header>
  );
}
