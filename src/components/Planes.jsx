import { pesos } from '../lib/formato.js';
import Icono from './Icono.jsx';

// Las tres etapas del plan vigente (empresa/idea.md del repo de la hackathon).
// Si recibe `ahorroMensual`, muestra cuánto se queda el cliente en cada etapa.
const ETAPAS = [
  {
    numero: '01',
    nombre: 'Pago de la instalación',
    cuando: 'Mes 3 hasta saldar el equipo',
    paga: 0.8,
    detalle: 'El 80 % del ahorro paga el banco, el medidor y el ingeniero. Sin inversión inicial.',
  },
  {
    numero: '02',
    nombre: 'Servicio',
    cuando: 'Hasta el mes 36',
    paga: 0.25,
    detalle: 'Monitoreo en vivo, mantenimiento y garantía de que el cobro no vuelve.',
  },
  {
    numero: '03',
    nombre: 'Renovación',
    cuando: 'Opcional · cada año',
    paga: 0.1,
    detalle: 'Monitoreo, soporte y garantía. Mínimo $400.000 al mes.',
  },
];

export default function Planes({ ahorroMensual }) {
  return (
    <div className="planes">
      {ETAPAS.map((e) => (
        <article key={e.nombre} className="plan">
          <div className="plan__cabeza">
            <span className="paso">
              Etapa <span>{e.numero}</span>
            </span>
            <span className="plan__cuando">{e.cuando}</span>
          </div>
          <h3>{e.nombre}</h3>
          <p className="plan__cifra">
            {Math.round((1 - e.paga) * 100)}
            <span>%</span>
          </p>
          <p className="plan__leyenda">del ahorro se queda en su empresa</p>
          {ahorroMensual > 0 && (
            <p className="plan__cliente">≈ {pesos((1 - e.paga) * ahorroMensual)} al mes</p>
          )}
          <p className="plan__detalle">
            <Icono nombre="check" tamano={18} />
            {e.detalle}
          </p>
        </article>
      ))}
    </div>
  );
}
