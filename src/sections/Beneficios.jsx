import banner from '../assets/banner.jpg';
import Icono from '../components/Icono.jsx';

const BENEFICIOS = [
  { icono: 'moneda', titulo: 'Sin inversión inicial', texto: 'El equipo se paga con el 80 % del ahorro. Usted se queda con el resto desde el primer mes.' },
  { icono: 'llave', titulo: 'Dueño desde el día 1', texto: 'El banco es suyo. Puede deducir hasta el 50 % de su costo en el impuesto de renta.' },
  { icono: 'pulso', titulo: 'Monitoreo en vivo', texto: 'Vemos su factor de potencia hora a hora y contamos los días que faltan para el factor M.' },
  { icono: 'escudo', titulo: 'Garantía con dinero', texto: 'Si el cobro vuelve por una falla nuestra, lo pagamos nosotros.' },
];

export default function Beneficios() {
  return (
    <section className="seccion seccion--alterna">
      <div className="contenedor">
        <h2 className="titulo-medio beneficios__titulo">
          Hecho para empresas que <em className="serif">cuidan cada peso.</em>
        </h2>
        <div className="bento">
          <article className="bento__destacada">
            <img src={banner} alt="" />
            <p>
              El banco es suyo. <em className="serif">El riesgo de que vuelva el cobro, no.</em>
            </p>
          </article>
          {BENEFICIOS.map((b) => (
            <article key={b.titulo} className="bento__tarjeta">
              <span className="chip-icono chip-icono--blanco">
                <Icono nombre={b.icono} />
              </span>
              <div>
                <h3>{b.titulo}</h3>
                <p>{b.texto}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
