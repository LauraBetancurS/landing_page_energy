import { Link } from 'react-router-dom';
import logo from '../assets/logo.svg';

export default function PieDePagina() {
  return (
    <footer className="pie">
      <div className="contenedor pie__rejilla">
        <div>
          <img src={logo} alt="FactorUno" width="140" height="35" />
          <p className="pie__frase">
            Hable con un experto de <em className="serif">FactorUno</em>
          </p>
          <Link to="/diagnostico" className="pie__enlace-grande">
            Empiece por su diagnóstico gratis →
          </Link>
        </div>
        <div>
          <p className="pie__titulo">Empresa</p>
          <a href="/#que-hacemos">Qué hacemos</a>
          <a href="/#problema">El problema</a>
          <a href="/#plan">Plan</a>
        </div>
        <div>
          <p className="pie__titulo">Solución</p>
          <a href="/#solucion">Diagnóstico</a>
          <a href="/#solucion">Instalación</a>
          <a href="/#solucion">Monitoreo</a>
        </div>
      </div>
      <div className="contenedor pie__legal">
        <span>© 2026 FactorUno · Equipo 3 · Tanque de Pensamiento en Energía · Universidad Icesi</span>
      </div>
    </footer>
  );
}
