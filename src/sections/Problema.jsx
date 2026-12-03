import Etiqueta from '../components/Etiqueta.jsx';

// Cifras de empresa/idea.md (repo de la hackathon), con sus fuentes allí.
const CIFRAS = [
  { etiqueta: 'Al mes en una planta típica', valor: '$8,25 M', nota: '200.000 kWh y factor de potencia 0,80 en Cali' },
  { etiqueta: 'Umbral de cobro', valor: '50 %', nota: 'de reactiva sobre la activa, hora a hora (CREG 015)' },
  { etiqueta: 'Multiplicador', valor: '×12', nota: 'si el exceso se repite, el cobro se multiplica' },
  { etiqueta: 'Empresas en el Valle', valor: '1.010', nota: 'usuarios no regulados que pueden estar pagándolo' },
];

export default function Problema() {
  return (
    <section id="problema" className="seccion seccion--oscura">
      <div className="contenedor">
        <div className="problema__cabeza">
          <div>
            <Etiqueta claro>El problema</Etiqueta>
            <h2>
              Un cobro que <em className="serif">nadie</em> le explicó
            </h2>
          </div>
          <p className="texto-suave texto-suave--claro">
            Motores, compresores, transformadores y hornos generan energía reactiva. No hace trabajo
            útil, pero la Resolución CREG 015 de 2018 obliga a pagarla cuando supera el 50 % de la
            energía activa. Llega en la factura todos los meses y casi nadie sabe qué es.
          </p>
        </div>
        <div className="cifras">
          {CIFRAS.map((c) => (
            <article key={c.etiqueta} className="cifra">
              <p className="mono">{c.etiqueta}</p>
              <div>
                <p className="cifra__valor">{c.valor}</p>
                <p className="cifra__nota">{c.nota}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
