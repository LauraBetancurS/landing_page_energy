import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import banner from '../assets/banner.jpg';
import Boton from '../components/Boton.jsx';
import Etiqueta from '../components/Etiqueta.jsx';
import { useDiagnostico } from '../context/DiagnosticoContext.jsx';
import { useSesion } from '../context/SesionContext.jsx';
import { pesos } from '../lib/formato.js';

const FRANJAS = ['mañana (7 a 12)', 'tarde (12 a 5)'];

// Registro del cliente que pide la visita del ingeniero. Toma la empresa del diagnóstico.
// DEMO: no se envía a ningún servidor; crea la sesión y lleva al tablero.
// TODO: guardar el registro y la solicitud de visita en el backend y avisar al equipo comercial.
export default function Registro() {
  const navigate = useNavigate();
  const { empresa, resultado } = useDiagnostico();
  const { iniciarSesion } = useSesion();
  const [datos, setDatos] = useState({
    nombre: '',
    cargo: '',
    correo: '',
    telefono: '',
    empresa: empresa?.razonSocial ?? '',
    ciudad: empresa?.ciudad ?? '',
    franja: FRANJAS[0],
    clave: '',
  });
  const cambiar = (campo) => (e) => setDatos({ ...datos, [campo]: e.target.value });

  const enviar = (e) => {
    e.preventDefault();
    const { clave: _clave, ...perfil } = datos; // la contraseña no se guarda en el navegador
    iniciarSesion({ ...perfil, visitaSolicitada: true });
    navigate('/tablero');
  };

  return (
    <section className="ingreso">
      <div className="ingreso__foto">
        <img src={banner} alt="" />
        <div className="ingreso__foto-texto">
          <p>
            Un ingeniero mide su planta <span className="resalte">y le presenta la propuesta.</span>
          </p>
          {resultado?.ahorroMensual > 0 && (
            <p className="ingreso__dato">
              <span className="mono">[Ahorro posible / mes]</span>
              {pesos(resultado.ahorroMensual)}
            </p>
          )}
        </div>
      </div>
      <div className="ingreso__panel">
        <form onSubmit={enviar} className="ingreso__formulario ingreso__formulario--ancho">
          <Etiqueta>Visita del ingeniero</Etiqueta>
          <h1>
            Cree su <span className="resalte">cuenta</span>
          </h1>
          <p className="texto-suave">
            Con su cuenta agenda la visita y, cuando el banco esté instalado, ve su planta en vivo.
          </p>
          <div className="campos">
            <label>
              Nombre completo
              <input autoComplete="name" value={datos.nombre} onChange={cambiar('nombre')} required />
            </label>
            <label>
              Cargo
              <input autoComplete="organization-title" value={datos.cargo} onChange={cambiar('cargo')} />
            </label>
            <label>
              Correo
              <input type="email" autoComplete="email" value={datos.correo} onChange={cambiar('correo')} required />
            </label>
            <label>
              Teléfono
              <input type="tel" autoComplete="tel" value={datos.telefono} onChange={cambiar('telefono')} required />
            </label>
            <label>
              Empresa
              <input autoComplete="organization" value={datos.empresa} onChange={cambiar('empresa')} required />
            </label>
            <label>
              Ciudad
              <input value={datos.ciudad} onChange={cambiar('ciudad')} required />
            </label>
            <label>
              Horario para la visita
              <select value={datos.franja} onChange={cambiar('franja')}>
                {FRANJAS.map((f) => (
                  <option key={f} value={f}>
                    En la {f}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Contraseña
              <input
                type="password"
                autoComplete="new-password"
                minLength={6}
                value={datos.clave}
                onChange={cambiar('clave')}
                required
              />
            </label>
          </div>
          <Boton type="submit">Pedir la visita</Boton>
          <p className="texto-suave ingreso__alterno">
            ¿Ya tiene cuenta? <Link to="/ingresar">Inicie sesión</Link>
          </p>
          <p className="nota-demo">Versión de demostración: los datos no se envían a ningún servidor.</p>
        </form>
      </div>
    </section>
  );
}
