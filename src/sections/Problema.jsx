// El dolor, con datos de empresa/idea.md.
export default function Problema() {
  return (
    <section id="problema" className="seccion">
      <div className="contenedor">
        <h2>El problema</h2>
        <p>
          Motores, compresores, transformadores y hornos generan energía reactiva. No hace trabajo
          útil, pero la Resolución CREG 015 de 2018 obliga a pagarla cuando supera el 50 % de la
          energía activa. Si el exceso se repite, el cobro se multiplica hasta por 12.
        </p>
        <div className="cifras">
          <div className="tarjeta cifra">
            <strong>≈ $8,25 M</strong>
            <span>al mes paga una planta de 200.000 kWh con factor de potencia 0,80 en Cali</span>
          </div>
          <div className="tarjeta cifra">
            <strong>× 12</strong>
            <span>puede multiplicarse el cobro si el exceso se repite (factor M)</span>
          </div>
          <div className="tarjeta cifra">
            <strong>1.010</strong>
            <span>usuarios no regulados en el Valle del Cauca</span>
          </div>
        </div>
      </div>
    </section>
  );
}
