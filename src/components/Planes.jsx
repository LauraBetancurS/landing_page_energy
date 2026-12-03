import { pesos } from '../lib/formato.js';

// Las tres etapas del plan vigente (empresa/idea.md del repo de la hackathon).
// Si recibe `ahorroMensual`, muestra cuánto se queda el cliente en cada etapa.
const ETAPAS = [
  {
    nombre: 'Pago de la instalación',
    cuando: 'Mes 3 hasta pagar el banco (~6 a 8 meses)',
    paga: 0.8,
    detalle: 'El 80 % del ahorro paga el banco, el medidor y el ingeniero. Usted no pone plata.',
  },
  {
    nombre: 'Servicio',
    cuando: 'Hasta el mes 36',
    paga: 0.25,
    detalle: 'Monitoreo en vivo, mantenimiento y garantía de que el cobro no vuelve.',
  },
  {
    nombre: 'Renovación (opcional)',
    cuando: 'Cada año después del mes 36',
    paga: 0.1,
    detalle: 'Monitoreo, soporte y garantía. Mínimo $400.000 al mes.',
  },
];

export default function Planes({ ahorroMensual }) {
  return (
    <div className="planes">
      {ETAPAS.map((e) => (
        <article key={e.nombre} className="tarjeta plan">
          <h3>{e.nombre}</h3>
          <p className="plan__cuando">{e.cuando}</p>
          <p className="plan__cifra">
            Usted se queda con el <strong>{Math.round((1 - e.paga) * 100)} %</strong> del ahorro
          </p>
          {ahorroMensual > 0 && (
            <p className="plan__cifra-cliente">≈ {pesos((1 - e.paga) * ahorroMensual)} al mes</p>
          )}
          <p>{e.detalle}</p>
        </article>
      ))}
    </div>
  );
}
