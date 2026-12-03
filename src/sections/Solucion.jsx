// La solución y por qué somos distintos.
const BENEFICIOS = [
  { titulo: 'Cero inversión', texto: 'El banco se paga con el 80 % del ahorro. Usted se queda con el resto desde el primer mes.' },
  { titulo: 'Dueño desde el día 1', texto: 'Puede deducir hasta el 50 % del banco en renta (Ley 1715).' },
  { titulo: 'Monitoreo en vivo', texto: 'Vigilamos su factor de potencia hora a hora y le avisamos antes de que vuelva el cobro.' },
  { titulo: 'Garantía con dinero', texto: 'Si el cobro vuelve por nuestra culpa, lo pagamos nosotros.' },
];

export default function Solucion() {
  return (
    <section id="solucion" className="seccion seccion--alterna">
      <div className="contenedor">
        <h2>La solución</h2>
        <p>
          Instalamos un banco de condensadores que elimina el cobro por reactiva y lo monitoreamos
          en vivo para que no vuelva.
        </p>
        <div className="rejilla">
          {BENEFICIOS.map((b) => (
            <article key={b.titulo} className="tarjeta">
              <h3>{b.titulo}</h3>
              <p>{b.texto}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
