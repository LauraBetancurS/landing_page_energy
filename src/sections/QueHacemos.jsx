import banner from '../assets/banner.jpg';
import Icono from '../components/Icono.jsx';
import Puntos from '../components/Puntos.jsx';

// Cobro por reactiva de una planta de ejemplo, mes a mes (en millones, escala 0–6).
const COBRO_MESES = [2, 3, 2, 5, 3, 4, 2, 6, 3, 4, 5, 2, 3, 6, 4, 2, 5, 3];

export default function QueHacemos() {
  return (
    <section id="que-hacemos" className="seccion">
      <div className="contenedor">
        <div className="historia">
          <p className="historia__rotulo">//Qué hacemos</p>
          <p className="declaracion">
            Encontramos el cobro escondido en su factura, instalamos el banco que lo elimina{' '}
            <span className="declaracion__gris">y vigilamos su planta hora a hora para que no vuelva.</span>
          </p>
        </div>
        <hr className="divisor" />

        <div className="tarjetas-tres">
          <article className="tarjeta-oscura">
            <div className="tarjeta-oscura__cabeza">
              <Icono nombre="rayo" tamano={28} />
              <span className="mini-pildora mini-pildora--oscura">Gratis</span>
            </div>
            <p className="tarjeta-oscura__texto">
              Sepa en minutos cuánto le cobran por reactiva y cuánto <em className="serif">ahorraría.</em>
            </p>
            <div className="tarjeta-oscura__pie">
              <span className="interruptor" aria-hidden="true">
                <span />
              </span>
              <span>Monitoreo en vivo</span>
            </div>
          </article>

          <article className="tarjeta-foto">
            <img src={banner} alt="Ingeniero de FactorUno junto a un banco de condensadores" />
            <span className="tarjeta-foto__pildora">Banco de condensadores</span>
          </article>

          <article className="tarjeta-cifra">
            <div className="tarjeta-cifra__cabeza">
              <div>
                <p className="tarjeta-cifra__valor">$8,25 M</p>
                <p className="tarjeta-cifra__nota">al mes en una planta típica</p>
              </div>
              <span className="mini-pildora">Cobro por reactiva</span>
            </div>
            <Puntos valores={COBRO_MESES} activas={[3, 7, 10, 13, 16]} />
          </article>
        </div>
      </div>
    </section>
  );
}
