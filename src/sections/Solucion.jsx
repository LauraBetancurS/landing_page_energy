import Etiqueta from '../components/Etiqueta.jsx';
import Icono from '../components/Icono.jsx';

const SERVICIOS = [
  { icono: 'factura', titulo: 'Análisis de facturas', texto: 'Leemos sus últimas facturas y encontramos cuánto paga por reactiva.' },
  { icono: 'regla', titulo: 'Regla CREG, hora a hora', texto: 'Aplicamos el umbral del 50 % y el factor M igual que su comercializador.' },
  { icono: 'casco', titulo: 'Visita e ingeniería', texto: 'Un ingeniero mide en su planta y dimensiona el banco exacto.' },
  { icono: 'escudo', titulo: 'Banco certificado RETIE', texto: 'Instalación segura, con equipos certificados y sin parar su producción.' },
  { icono: 'medidor', titulo: 'Medidor inteligente', texto: 'Un medidor con conexión 4G envía su factor de potencia cada hora.' },
  { icono: 'pulso', titulo: 'Monitoreo y alertas', texto: 'Le avisamos antes de que el cobro vuelva y le enviamos un informe mensual.' },
];

export default function Solucion() {
  return (
    <section id="solucion" className="seccion seccion--oscura">
      <div className="contenedor">
        <div className="cabeza-centrada">
          <Etiqueta claro>Solución</Etiqueta>
          <h2 className="titulo-seccion">
            De la factura al tablero,
            <br />
            <em className="serif lima">en un solo equipo.</em>
          </h2>
        </div>
        <div className="servicios">
          {SERVICIOS.map((s) => (
            <article key={s.titulo} className="servicio">
              <span className="chip-icono">
                <Icono nombre={s.icono} />
              </span>
              <h3>{s.titulo}</h3>
              <p>{s.texto}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
