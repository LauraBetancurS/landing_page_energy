import { Link, useLocation } from 'react-router-dom';
import logo from '../assets/logo.svg';
import Boton from './Boton.jsx';

// En la landing flota transparente sobre el banner; en las demás páginas va sobre fondo oscuro.
export default function Encabezado() {
  const { pathname } = useLocation();
  const sobreBanner = pathname === '/';

  return (
    <header className={`encabezado ${sobreBanner ? 'encabezado--flotante' : ''}`}>
      <div className="contenedor encabezado__fila">
        <Link to="/" className="marca" aria-label="FactorUno, inicio">
          <img src={logo} alt="FactorUno" width="124" height="31" />
        </Link>
        <nav className="nav" aria-label="Principal">
          <a href="/#que-hacemos">Qué hacemos</a>
          <a href="/#solucion">Solución</a>
          <a href="/#plan">Plan</a>
        </nav>
        <Boton to="/diagnostico">Diagnóstico gratis</Boton>
      </div>
    </header>
  );
}
