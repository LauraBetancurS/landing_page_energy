import banner from '../assets/banner.jpg';
import Etiqueta from '../components/Etiqueta.jsx';

const PASOS = [
  { titulo: 'Ingrese sus facturas', texto: 'Los datos de sus últimas 5 facturas de energía. Toma 5 minutos.' },
  { titulo: 'Reciba su diagnóstico', texto: 'Cuánto paga por reactiva, cuánto ahorraría y si le conviene.' },
  { titulo: 'Visita e instalación', texto: 'Un ingeniero mide en planta e instalamos el banco exacto.' },
  { titulo: 'Empiece a ahorrar', texto: 'El cobro desaparece y el equipo se paga con el mismo ahorro.' },
];

function Paso({ n, paso }) {
  return (
    <article className="paso-tarjeta">
      <span className="paso">
        Paso <span>{n}</span>
      </span>
      <h3>{paso.titulo}</h3>
      <p>{paso.texto}</p>
    </article>
  );
}

export default function Proceso() {
  return (
    <section id="proceso" className="seccion">
      <div className="contenedor">
        <div className="cabeza-centrada">
          <Etiqueta>Cómo funciona</Etiqueta>
          <h2 className="titulo-seccion">
            De su factura al ahorro
            <br />
            en <em className="serif">4 pasos.</em>
          </h2>
        </div>
        <div className="proceso">
          <div className="proceso__columna">
            <Paso n={1} paso={PASOS[0]} />
            <Paso n={2} paso={PASOS[1]} />
          </div>
          <img className="proceso__foto" src={banner} alt="Ingeniero revisando un banco de condensadores" />
          <div className="proceso__columna">
            <Paso n={3} paso={PASOS[2]} />
            <Paso n={4} paso={PASOS[3]} />
          </div>
        </div>
      </div>
    </section>
  );
}
