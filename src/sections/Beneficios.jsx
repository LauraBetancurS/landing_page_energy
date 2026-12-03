import { useState } from 'react';
import banner from '../assets/banner.jpg';
import Boton from '../components/Boton.jsx';
import Etiqueta from '../components/Etiqueta.jsx';
import Icono from '../components/Icono.jsx';

const PESTANAS = [
  {
    icono: 'moneda',
    nombre: 'Sin inversión inicial',
    rotulo: 'Se paga con su ahorro',
    titulo: 'El equipo se paga solo',
    texto: 'El 80 % del ahorro paga el banco de condensadores. Usted se queda con el resto desde el primer mes de ahorro.',
    posicion: '80% center',
  },
  {
    icono: 'llave',
    nombre: 'Dueño desde el día 1',
    rotulo: 'Beneficio tributario',
    titulo: 'El banco es suyo',
    texto: 'El equipo queda a nombre de su empresa y puede deducir hasta el 50 % de su costo en el impuesto de renta (Ley 1715).',
    posicion: '55% center',
  },
  {
    icono: 'escudo',
    nombre: 'Garantía con dinero',
    rotulo: 'Monitoreo en vivo',
    titulo: 'El riesgo es nuestro',
    texto: 'Vigilamos su factor de potencia hora a hora. Si el cobro vuelve por una falla nuestra, lo pagamos nosotros.',
    posicion: '20% center',
  },
];

export default function Beneficios() {
  const [activa, setActiva] = useState(0);
  const p = PESTANAS[activa];

  return (
    <section id="beneficios" className="seccion">
      <div className="contenedor contenedor--angosto">
        <div className="cabeza-centrada">
          <Etiqueta>Beneficios</Etiqueta>
          <h2 className="titulo-seccion">
            ¿Por qué <em className="serif">FactorUno?</em>
          </h2>
          <p className="texto-suave">
            Eliminamos el cobro sin que tenga que sacar presupuesto: diagnóstico, ingeniería,
            instalación y monitoreo en un solo equipo.
          </p>
        </div>

        <div className="pestanas" role="tablist">
          {PESTANAS.map((t, i) => (
            <button
              key={t.nombre}
              type="button"
              role="tab"
              aria-selected={activa === i}
              className={`pestana ${activa === i ? 'pestana--activa' : ''}`}
              onClick={() => setActiva(i)}
            >
              <Icono nombre={t.icono} />
              {t.nombre}
            </button>
          ))}
        </div>

        <div className="pestana__contenido" role="tabpanel">
          <div className="pestana__texto">
            <span className="mini-pildora mini-pildora--borde">{p.rotulo}</span>
            <h3>{p.titulo}</h3>
            <p className="texto-suave">{p.texto}</p>
            <Boton to="/diagnostico" variante="oscuro">
              Haga su diagnóstico
            </Boton>
          </div>
          <img className="pestana__foto" src={banner} alt="" style={{ objectPosition: p.posicion }} />
        </div>
      </div>
    </section>
  );
}
