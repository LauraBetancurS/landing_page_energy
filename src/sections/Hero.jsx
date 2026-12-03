import { Link } from 'react-router-dom';

// Banner principal. La imagen va en src/assets/banner.jpg (ver README).
export default function Hero() {
  return (
    <section className="hero">
      <div className="contenedor hero__contenido">
        <h1>Su empresa está pagando una multa que no tiene por qué pagar</h1>
        <p className="hero__bajada">
          El cobro por energía reactiva llega en su factura cada mes. Lo eliminamos con un banco de
          condensadores que se paga con su propio ahorro: usted no invierte un peso.
        </p>
        <div className="hero__acciones">
          <Link to="/diagnostico" className="boton boton--primario">
            Diagnostica tu empresa gratis
          </Link>
          <a href="#solucion" className="boton boton--secundario">
            Cómo funciona
          </a>
        </div>
      </div>
    </section>
  );
}
