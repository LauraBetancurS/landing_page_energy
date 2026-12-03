import Etiqueta from '../components/Etiqueta.jsx';
import Icono from '../components/Icono.jsx';

export default function QueHacemos() {
  return (
    <section id="que-hacemos" className="seccion">
      <div className="contenedor">
        <Etiqueta>Qué hacemos</Etiqueta>
        <p className="declaracion">
          Encontramos el cobro escondido en su factura, instalamos el banco de condensadores que lo
          elimina y vigilamos su planta hora a hora para que <em className="serif">no vuelva.</em>
        </p>
        <div className="que-hacemos__pie">
          <div className="enlaces-tarjeta">
            <a href="#problema" className="enlace-tarjeta">
              El problema <Icono nombre="flecha" />
            </a>
            <a href="#plan" className="enlace-tarjeta">
              El plan <Icono nombre="flecha" />
            </a>
          </div>
          <p className="texto-suave">
            Un solo equipo de la factura al tablero: diagnóstico, ingeniería, instalación y monitoreo.
            Lo que medimos es lo que usted deja de pagar.
          </p>
        </div>
      </div>
    </section>
  );
}
