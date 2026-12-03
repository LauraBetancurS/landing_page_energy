import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import banner from '../assets/banner.jpg';
import Boton from '../components/Boton.jsx';
import Etiqueta from '../components/Etiqueta.jsx';

// Inicio de sesión de clientes. DEMO: no valida contra ningún servidor; cualquier correo y
// contraseña llevan al tablero. TODO: conectar con la autenticación real.
export default function Ingresar() {
  const navigate = useNavigate();
  const [datos, setDatos] = useState({ correo: '', clave: '' });

  const enviar = (e) => {
    e.preventDefault();
    navigate('/tablero');
  };

  return (
    <section className="ingreso">
      <div className="ingreso__foto">
        <img src={banner} alt="" />
        <p>
          Vea el factor de potencia de su planta <span className="resalte">en vivo.</span>
        </p>
      </div>
      <div className="ingreso__panel">
        <form onSubmit={enviar} className="ingreso__formulario">
          <Etiqueta>Clientes FactorUno</Etiqueta>
          <h1>
            Iniciar <span className="resalte">sesión</span>
          </h1>
          <label>
            Correo
            <input
              type="email"
              autoComplete="email"
              value={datos.correo}
              onChange={(e) => setDatos({ ...datos, correo: e.target.value })}
              required
            />
          </label>
          <label>
            Contraseña
            <input
              type="password"
              autoComplete="current-password"
              value={datos.clave}
              onChange={(e) => setDatos({ ...datos, clave: e.target.value })}
              required
            />
          </label>
          <Boton type="submit">Ingresar a mi tablero</Boton>
          <p className="nota-demo">Versión de demostración: cualquier correo y contraseña lo llevan al tablero.</p>
        </form>
      </div>
    </section>
  );
}
