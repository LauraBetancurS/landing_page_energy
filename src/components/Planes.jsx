import { pesos } from '../lib/formato.js';
import Revelar from './Revelar.jsx';

// Los 2 planes que ofrecemos. POR DEFINIR: llenar nombre, cuándo aplica, porcentaje y detalle.
// `seQueda`: fracción del ahorro que se queda la empresa (p. ej. 0.2). Con null se muestra "—".
// Si recibe `ahorroMensual` y el plan tiene `seQueda`, muestra cuánto se queda el cliente al mes.
const PLANES = [
  {
    numero: '01',
    nombre: 'Plan A',
    cuando: 'Por definir',
    seQueda: null,
    detalle: 'Descripción del plan A por definir.',
  },
  {
    numero: '02',
    nombre: 'Plan B',
    cuando: 'Por definir',
    seQueda: null,
    detalle: 'Descripción del plan B por definir.',
  },
];

export default function Planes({ ahorroMensual }) {
  return (
    <div className="planes">
      {PLANES.map((p, i) => (
        <Revelar as="article" key={p.nombre} className="plan" retraso={i * 0.1}>
          <div className="plan__cabeza">
            <span className="mono">{p.numero}</span>
            <span className="mono">{p.cuando}</span>
          </div>
          <h3>{p.nombre}</h3>
          <p className="plan__cifra">
            {p.seQueda == null ? '—' : Math.round(p.seQueda * 100)}
            <span>%</span>
          </p>
          <p className="plan__leyenda">del ahorro se queda en su empresa</p>
          {ahorroMensual > 0 && p.seQueda != null && (
            <p className="plan__cliente">≈ {pesos(p.seQueda * ahorroMensual)} al mes para su empresa</p>
          )}
          <p className="plan__detalle">{p.detalle}</p>
        </Revelar>
      ))}
    </div>
  );
}
