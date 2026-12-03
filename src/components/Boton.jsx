import { Link } from 'react-router-dom';
import Icono from './Icono.jsx';

// Botón píldora con la flecha en un círculo. variante: 'lima' | 'oscuro' | 'claro' | 'vidrio' | 'borde'
export default function Boton({ to, href, onClick, type = 'button', variante = 'lima', children }) {
  const clase = `boton boton--${variante}`;
  const contenido = (
    <>
      <span>{children}</span>
      <span className="boton__circulo">
        <Icono nombre="diagonal" tamano={16} />
      </span>
    </>
  );
  if (to)
    return (
      <Link to={to} className={clase}>
        {contenido}
      </Link>
    );
  if (href)
    return (
      <a href={href} className={clase}>
        {contenido}
      </a>
    );
  return (
    <button type={type} onClick={onClick} className={clase}>
      {contenido}
    </button>
  );
}
