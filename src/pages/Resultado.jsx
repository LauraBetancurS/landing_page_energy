import { Link, Navigate } from 'react-router-dom';
import { useDiagnostico } from '../context/DiagnosticoContext.jsx';
import Planes from '../components/Planes.jsx';
import Boton from '../components/Boton.jsx';
import Etiqueta from '../components/Etiqueta.jsx';
import { pesos, numero } from '../lib/formato.js';

const TITULO_VEREDICTO = {
  si: 'Sí necesita corrección',
  leve: 'Cobro leve',
  no: 'No necesita corrección',
};

// Resultado del diagnóstico y, si le conviene, el plan con sus cifras.
export default function Resultado() {
  const { empresa, resultado } = useDiagnostico();
  if (!resultado) return <Navigate to="/diagnostico" replace />;

  const { veredicto, frase, perdidaAnual, ahorroMensual, meses } = resultado;

  return (
    <>
      <section className="pagina">
        <div className="contenedor">
          <div className="pagina__cabeza">
            <div>
              <Etiqueta>{empresa?.razonSocial || 'Su diagnóstico'}</Etiqueta>
              <h1>
                Su <em className="resalte">diagnóstico</em>
              </h1>
            </div>
            <div>
              <p className={`veredicto veredicto--${veredicto}`}>● {TITULO_VEREDICTO[veredicto]}</p>
            </div>
          </div>
          <p className="veredicto__frase">{frase}</p>

          <div className="resultado__cifras">
            <article className="cifra">
              <p className="mono">Ahorro posible</p>
              <div>
                <p className="cifra__valor">{pesos(ahorroMensual)}</p>
                <p className="cifra__nota">al mes, una vez instalado el banco</p>
              </div>
            </article>
            <article className="cifra">
              <p className="mono">Pagó por reactiva</p>
              <div>
                <p className="cifra__valor">{pesos(perdidaAnual)}</p>
                <p className="cifra__nota">en sus últimas {meses.length} facturas</p>
              </div>
            </article>
          </div>

          {/* TODO: gráfica del cobro mes a mes */}
          <div className="tabla-envoltura">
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
        </div>
      </section>

      {veredicto === 'si' && (
        <section className="seccion seccion--alterna">
          <div className="contenedor">
            <div className="plan__encabezado">
              <div>
                <Etiqueta>Su plan</Etiqueta>
                <h2 className="titulo-medio">
                  Así lo paga <em className="resalte">con su ahorro.</em>
                </h2>
              </div>
              <p className="texto-suave">
                Cifras aproximadas con el ahorro de su diagnóstico. El ingeniero las confirma en la visita.
              </p>
            </div>
            <Planes ahorroMensual={ahorroMensual} />
            <div className="formulario__acciones">
              {/* TODO: siguiente paso: formulario para pedir la visita (horarios y contacto) */}
              <Boton variante="oscuro">Quiero la visita del ingeniero</Boton>
              <p className="texto-suave visita__nota">
                La visita cuesta $1,5 M y se descuenta si firma. El ingeniero mide en su planta y le presenta la
                propuesta: banco, costo y plan de 36 meses.
              </p>
            </div>
          </div>
        </section>
      )}

      <div className="contenedor">
        <Link to="/diagnostico" className="volver">
          ← Volver a mis facturas
        </Link>
      </div>
    </>
  );
}
