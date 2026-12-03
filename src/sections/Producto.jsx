import { Link } from 'react-router-dom';
import Boton from '../components/Boton.jsx';
import Etiqueta from '../components/Etiqueta.jsx';
import Icono from '../components/Icono.jsx';
import Puntos from '../components/Puntos.jsx';

// Factor de potencia de una planta antes y después del banco (escala 0–4).
const FP = [1, 2, 1, 2, 1, 2, 4, 4, 4, 4, 4, 4, 4, 4, 4];

export default function Producto() {
  return (
    <section className="seccion">
      <div className="contenedor producto">
        <div>
          <Etiqueta>Su diagnóstico</Etiqueta>
          <h2 className="titulo-seccion">
            Todo lo que necesita saber, <em className="serif">en una tarjeta.</em>
          </h2>
          <p className="texto-suave">
            Con sus últimas 5 facturas calculamos cuánto pagó por reactiva, cuánto ahorraría y si le
            conviene corregirlo. Si el cobro es leve, se lo decimos.
          </p>
        </div>

        <article className="tarjeta-producto">
          <div className="tarjeta-producto__cabeza">
            <Icono nombre="planta" tamano={28} />
            <Link to="/diagnostico" className="circulo-flecha circulo-flecha--claro" aria-label="Ir al diagnóstico">
              <Icono nombre="diagonal" tamano={16} />
            </Link>
          </div>
          <p className="tarjeta-producto__titulo">Metalmecánica de ejemplo S.A.S.</p>
          <Puntos valores={FP} filas={4} className="puntos--oscuro" />
          <div className="tarjeta-producto__datos">
            <div>
              <span>Pagó en 5 facturas</span>
              <strong>$39,1 M</strong>
            </div>
            <div>
              <span>Ahorro al mes</span>
              <strong className="lima">$6,5 M</strong>
            </div>
            <div>
              <span>Veredicto</span>
              <strong>Corregir</strong>
            </div>
          </div>
          <div className="tarjeta-producto__pie">
            <strong>¿Y su empresa?</strong>
            <Boton to="/diagnostico">Calcular</Boton>
          </div>
        </article>
      </div>
    </section>
  );
}
