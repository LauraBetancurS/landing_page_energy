import { Link, Navigate } from 'react-router-dom';
import { useDiagnostico } from '../context/DiagnosticoContext.jsx';
import Planes from '../components/Planes.jsx';
import { pesos, numero } from '../lib/formato.js';

const TITULO_VEREDICTO = {
  si: 'Sí necesita corrección',
  leve: 'Cobro leve',
  no: 'No necesita corrección',
};

// Resultado del diagnóstico y, si le conviene, los planes con sus cifras.
export default function Resultado() {
  const { empresa, resultado } = useDiagnostico();
  if (!resultado) return <Navigate to="/diagnostico" replace />;

  const { veredicto, frase, perdidaAnual, ahorroMensual, meses } = resultado;

  return (
    <>
      <section className="seccion">
        <div className="contenedor">
          <p className="etiqueta">{empresa?.razonSocial}</p>
          <h1 className={`veredicto veredicto--${veredicto}`}>{TITULO_VEREDICTO[veredicto]}</h1>
          <p className="veredicto__frase">{frase}</p>

          <div className="cifras">
            <div className="tarjeta cifra">
              <strong>{pesos(perdidaAnual)}</strong>
              <span>pagó por reactiva en las {meses.length} facturas</span>
            </div>
            <div className="tarjeta cifra">
              <strong>{pesos(ahorroMensual)}</strong>
              <span>ahorraría al mes</span>
            </div>
          </div>

          {/* TODO: gráfica del cobro mes a mes */}
          <table className="tabla">
            <thead>
              <tr>
                <th>Mes</th>
                <th>Factor de potencia</th>
                <th>kVArh penalizados</th>
                <th>Cobro por reactiva</th>
              </tr>
            </thead>
            <tbody>
              {meses.map((m) => (
                <tr key={m.periodoInicio}>
                  <td>{m.periodoInicio.slice(0, 7)}</td>
                  <td>{m.fp != null ? m.fp.toFixed(2).replace('.', ',') : '—'}</td>
                  <td>{numero(m.kvarhPenalizada)}</td>
                  <td>{pesos(m.valorReactiva)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {veredicto === 'si' && (
        <section className="seccion seccion--alterna">
          <div className="contenedor">
            <h2>Así lo pagaría con su ahorro</h2>
            <Planes ahorroMensual={ahorroMensual} />
            {/* TODO: siguiente paso: pedir la visita del ingeniero o formulario de contacto */}
            <button type="button" className="boton boton--primario">
              Quiero la visita del ingeniero
            </button>
          </div>
        </section>
      )}

      <div className="contenedor">
        <Link to="/diagnostico">← Volver a mis facturas</Link>
      </div>
    </>
  );
}
