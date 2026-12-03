import banner from '../assets/banner.jpg';
import Boton from '../components/Boton.jsx';
import Icono from '../components/Icono.jsx';

// Maquetas visuales para cada fila (no hay fotos de cada etapa todavía).
function VisualDiagnostico() {
  const meses = [62, 66, 100, 70, 61];
  return (
    <div className="visual visual--oscuro">
      <div className="maqueta">
        <p className="mono maqueta__titulo">Diagnóstico · Metalmecánica S.A.S.</p>
        <p className="maqueta__veredicto">
          Sí necesita <em className="serif">corrección</em>
        </p>
        <div className="maqueta__cifras">
          <div>
            <span className="mono">Pagó en 5 meses</span>
            <strong>$39,1 M</strong>
          </div>
          <div>
            <span className="mono">Ahorro al mes</span>
            <strong className="lima">$6,5 M</strong>
          </div>
        </div>
        <div className="barras" aria-hidden="true">
          {meses.map((h, i) => (
            <span key={i} style={{ height: `${h}%` }} />
          ))}
        </div>
      </div>
    </div>
  );
}

function VisualMonitoreo() {
  const fp = [72, 74, 71, 96, 97, 95, 98, 97, 96, 98, 97, 98];
  return (
    <div className="visual visual--claro">
      <div className="maqueta maqueta--tablero">
        <div className="maqueta__fila">
          <p className="mono">Tablero en vivo</p>
          <span className="en-vivo">● En vivo</span>
        </div>
        <div className="maqueta__cifras">
          <div>
            <span className="mono">Factor de potencia</span>
            <strong>0,98</strong>
          </div>
          <div>
            <span className="mono">Horas sin exceso</span>
            <strong>99,2 %</strong>
          </div>
          <div>
            <span className="mono">Pasos del banco</span>
            <strong>6 / 8</strong>
          </div>
        </div>
        <div className="barras barras--fp" aria-hidden="true">
          {fp.map((h, i) => (
            <span key={i} style={{ height: `${h}%` }} className={h > 90 ? 'ok' : ''} />
          ))}
        </div>
        <p className="maqueta__alerta">
          <Icono nombre="alerta" tamano={16} /> Capacitancia baja en el paso 3 · revisión agendada
        </p>
      </div>
    </div>
  );
}

const FILAS = [
  {
    numero: '01',
    titulo: 'Diagnóstico',
    bajada: 'Con sus últimas 5 facturas sabemos cuánto paga y cuánto ahorraría.',
    capacidades: [
      { icono: 'factura', texto: 'Análisis de sus facturas' },
      { icono: 'regla', texto: 'Regla CREG 015, hora a hora' },
      { icono: 'rayo', texto: 'Veredicto en minutos, gratis' },
    ],
    cierre: 'Si el cobro es leve, se lo decimos. Solo seguimos cuando el ahorro alcanza para pagar la solución.',
    accion: { texto: 'Haga su diagnóstico', to: '/diagnostico' },
    visual: <VisualDiagnostico />,
  },
  {
    numero: '02',
    titulo: 'Instalación',
    bajada: 'Un ingeniero mide en su planta y dimensiona el banco de condensadores exacto.',
    capacidades: [
      { icono: 'casco', texto: 'Visita e ingeniería en planta' },
      { icono: 'escudo', texto: 'Banco certificado RETIE' },
      { icono: 'medidor', texto: 'Medidor inteligente con 4G' },
    ],
    cierre: 'Nuestro aliado financia el equipo y usted es dueño desde el día 1: puede deducir hasta el 50 % en renta (Ley 1715).',
    visual: (
      <div className="visual">
        <img src={banner} alt="Ingeniero explicando un banco de condensadores en una planta" className="visual__foto" />
      </div>
    ),
  },
  {
    numero: '03',
    titulo: 'Monitoreo',
    bajada: 'Vigilamos su factor de potencia en vivo y le avisamos antes de que vuelva el cobro.',
    capacidades: [
      { icono: 'pulso', texto: 'Factor de potencia en vivo' },
      { icono: 'alerta', texto: 'Alertas antes del cobro' },
      { icono: 'informe', texto: 'Informe mensual de ahorro' },
    ],
    cierre: 'Detectamos un condensador que se daña antes de que aparezca en su factura. Si el cobro vuelve por nuestra culpa, lo pagamos.',
    visual: <VisualMonitoreo />,
  },
];

export default function Solucion() {
  return (
    <section id="solucion" className="solucion">
      <div className="contenedor">
        <h2 className="titulo-grande">
          Nuestra <em className="serif">solución</em>
        </h2>
      </div>
      {FILAS.map((f) => (
        <article key={f.numero} className="fila">
          {f.visual}
          <div className="fila__texto">
            <p className="mono">{f.numero}</p>
            <h3>{f.titulo}</h3>
            <p className="fila__bajada">{f.bajada}</p>
            <p className="mono fila__rotulo">Incluye:</p>
            <ul className="capacidades">
              {f.capacidades.map((c) => (
                <li key={c.texto}>
                  <span className="chip-icono">
                    <Icono nombre={c.icono} />
                  </span>
                  {c.texto}
                </li>
              ))}
            </ul>
            <p className="fila__cierre">{f.cierre}</p>
            {f.accion && (
              <Boton to={f.accion.to} variante="gris">
                {f.accion.texto}
              </Boton>
            )}
          </div>
        </article>
      ))}
    </section>
  );
}
