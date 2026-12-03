import { Link, useLocation } from 'react-router-dom';
import banner from '../assets/banner.jpg';
import logo from '../assets/logo.svg';
import Boton from './Boton.jsx';

// Pie con foto de fondo y enlaces. En la landing además lleva el llamado final.
export default function PieDePagina() {
  const { pathname } = useLocation();
  return (
    <footer className="pie">
      <img className="pie__foto" src={banner} alt="" />
      <div className="pie__velo" />
      <div className="contenedor pie__contenido">
        {pathname === '/' && (
          <div className="pie__llamado">
            <h2>
              ¿Cuánto está <em className="serif">perdiendo?</em>
            </h2>
            <p>Ingrese sus últimas 5 facturas y en minutos lo sabrá. Es gratis.</p>
            <Boton to="/diagnostico">Empezar diagnóstico</Boton>
          </div>
        )}

        <div className="pie__rejilla">
          <div>
            <img src={logo} alt="FactorUno" width="160" height="40" />
          </div>
          <div>
            <p className="pie__titulo">Empresa</p>
            <a href="/#que-hacemos">Qué hacemos</a>
            <a href="/#problema">El problema</a>
            <a href="/#beneficios">Beneficios</a>
            <a href="/#plan">Plan</a>
          </div>
          <div>
            <p className="pie__titulo">Solución</p>
            <Link to="/diagnostico">Diagnóstico</Link>
            <a href="/#proceso">Cómo funciona</a>
            <a href="/#preguntas">Preguntas</a>
          </div>
        </div>
        <div className="pie__legal">
          <span>© 2026 FactorUno. Todos los derechos reservados.</span>
          <span>Equipo 3 · Tanque de Pensamiento en Energía · Universidad Icesi</span>
        </div>
      </div>
    </footer>
  );
}
