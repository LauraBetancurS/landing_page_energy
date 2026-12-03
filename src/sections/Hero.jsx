import banner from '../assets/banner.jpg';
import Boton from '../components/Boton.jsx';

export default function Hero() {
  return (
    <section className="hero">
      <img className="hero__imagen" src={banner} alt="" />
      <div className="hero__velo" />
      <div className="contenedor hero__contenido">
        <p className="pildora">
          <span className="pildora__punto" /> Diagnóstico gratis en 5 minutos
        </p>
        <h1>
          La energía reactiva le está costando millones.{' '}
          <em className="serif">Es hora de recuperarlos.</em>
        </h1>
        <p className="hero__bajada">
          Eliminamos el cobro por energía reactiva de su factura y la solución se paga con el mismo
          ahorro, sin inversión inicial.
        </p>
        <div className="hero__acciones">
          <Boton to="/diagnostico">Descubra cuánto está perdiendo</Boton>
          <Boton href="#solucion" variante="vidrio">
            Cómo funciona
          </Boton>
        </div>
      </div>
      <a href="#que-hacemos" className="hero__bajar">
        Siga bajando
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </a>
    </section>
  );
}
