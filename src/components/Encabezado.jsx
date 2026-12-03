import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import logo from '../assets/logo.svg';
import logoOscuro from '../assets/logo-oscuro.svg';
import Boton from './Boton.jsx';
import Icono from './Icono.jsx';
import { useSesion } from '../context/SesionContext.jsx';

// En la landing empieza transparente sobre el banner; al bajar se vuelve blanco y lo acompaña.
// En las demás páginas siempre es blanco.
export default function Encabezado() {
  const { pathname } = useLocation();
  const enLanding = pathname === '/';
  const { usuario } = useSesion();
  const [bajo, setBajo] = useState(false);

  useEffect(() => {
    const revisar = () => setBajo(window.scrollY > 40);
    revisar();
    window.addEventListener('scroll', revisar, { passive: true });
    return () => window.removeEventListener('scroll', revisar);
  }, []);

  const transparente = enLanding && !bajo;

  return (
    <header className={`encabezado ${transparente ? 'encabezado--transparente' : ''}`}>
      <div className="contenedor encabezado__fila">
        <Link to="/" className="marca" aria-label="FactorUno, inicio">
          <img src={transparente ? logo : logoOscuro} alt="FactorUno" width="124" height="31" />
        </Link>
        <nav className="nav" aria-label="Principal">
          <a href="/#que-hacemos">Qué hacemos</a>
          <a href="/#diagnostico">Diagnóstico</a>
          <a href="/#solucion">Solución</a>
          <a href="/#plan">Plan</a>
          <a href="/#preguntas">Preguntas</a>
        </nav>
        <div className="encabezado__acciones">
          {/* Con sesión abierta lleva directo al tablero. */}
          <Link to={usuario ? '/tablero' : '/ingresar'} className="sesion">
            <Icono nombre="usuario" tamano={18} />
            <span>{usuario ? 'Mi tablero' : 'Iniciar sesión'}</span>
          </Link>
          <Boton to="/diagnostico">Diagnóstico gratis</Boton>
        </div>
      </div>
    </header>
  );
}
