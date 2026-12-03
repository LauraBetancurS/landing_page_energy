import Boton from '../components/Boton.jsx';
import Etiqueta from '../components/Etiqueta.jsx';

// Tablero del cliente. POR CONSTRUIR: según la guía de diseño lleva factor de potencia en vivo,
// alertas, última hora, historial y cumplimiento del mes.
export default function Tablero() {
  return (
    <section className="pagina">
      <div className="contenedor">
        <Etiqueta>Su tablero</Etiqueta>
        <h1>
          Bienvenido a <span className="resalte">FactorUno</span>
        </h1>
        <p className="texto-suave tablero__texto">
          Aquí verá el factor de potencia de su planta en vivo, las alertas y cuánto ahorra cada mes.
          Estamos construyendo esta sección.
        </p>
        <Boton to="/" variante="gris">
          Volver al inicio
        </Boton>
      </div>
    </section>
  );
}
