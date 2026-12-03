import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDiagnostico } from '../context/DiagnosticoContext.jsx';
import { facturasEjemplo } from '../lib/facturasEjemplo.js';
import { calcularDiagnostico } from '../lib/diagnostico.js';
import Boton from '../components/Boton.jsx';
import Etiqueta from '../components/Etiqueta.jsx';

const NUM_FACTURAS = 5;

const facturaVacia = () => ({
  periodoInicio: '',
  periodoFin: '',
  kwh: '',
  kvarhInd: '',
  kvarhPenalizada: '',
  factorM: '',
  cargoD: '',
  valorReactiva: '',
});

// Campos de cada factura. Los opcionales mejoran la precisión del diagnóstico.
const CAMPOS_FACTURA = [
  { name: 'periodoInicio', label: 'Inicio del periodo', type: 'date', requerido: true },
  { name: 'periodoFin', label: 'Fin del periodo', type: 'date', requerido: true },
  { name: 'kwh', label: 'Energía activa (kWh)', type: 'number', requerido: true },
  { name: 'kvarhInd', label: 'Reactiva inductiva (kVArh)', type: 'number', requerido: true },
  { name: 'valorReactiva', label: 'Valor cobrado por reactiva ($)', type: 'number', requerido: true },
  { name: 'kvarhPenalizada', label: 'kVArh penalizados (opcional)', type: 'number' },
  { name: 'factorM', label: 'Factor M (opcional)', type: 'number' },
  { name: 'cargoD', label: 'Cargo D en $/kWh (opcional)', type: 'number' },
];

export default function Diagnostico() {
  const navigate = useNavigate();
  const { setEmpresa, setFacturas, setResultado } = useDiagnostico();
  const [datos, setDatos] = useState({ razonSocial: '', ciudad: '', horasOperacion: '' });
  const [facturas, setLista] = useState(() => Array.from({ length: NUM_FACTURAS }, facturaVacia));
  const [error, setError] = useState(null);

  const cambiarFactura = (i, campo, valor) =>
    setLista((prev) => prev.map((f, j) => (j === i ? { ...f, [campo]: valor } : f)));

  const cargarEjemplo = () => {
    setDatos({ razonSocial: 'Metalmecánica de ejemplo S.A.S.', ciudad: 'Cali', horasOperacion: '' });
    setLista(facturasEjemplo().map((f) => Object.fromEntries(Object.entries(f).map(([k, v]) => [k, String(v)]))));
  };

  const enviar = (e) => {
    e.preventDefault();
    setError(null);
    const r = calcularDiagnostico(facturas, datos.horasOperacion);
    if (!r.ok) {
      setError(r.error);
      return;
    }
    setEmpresa(datos);
    setFacturas(facturas);
    setResultado(r.valor);
    navigate('/resultado');
  };

  return (
    <section className="pagina">
      <div className="contenedor">
        <div className="pagina__cabeza">
          <div>
            <Etiqueta>Diagnóstico gratis</Etiqueta>
            <h1>
              Diagnostique su <em className="resalte">empresa</em>
            </h1>
          </div>
          <p className="texto-suave">
            Ingrese los datos de sus últimas {NUM_FACTURAS} facturas de energía. En minutos sabrá cuánto
            paga por energía reactiva y cuánto ahorraría.
          </p>
        </div>

        <form onSubmit={enviar} className="formulario">
          <fieldset className="tarjeta">
            <legend>Su empresa</legend>
            <label>
              Razón social
              <input
                value={datos.razonSocial}
                onChange={(e) => setDatos({ ...datos, razonSocial: e.target.value })}
                required
              />
            </label>
            <label>
              Ciudad
              <input value={datos.ciudad} onChange={(e) => setDatos({ ...datos, ciudad: e.target.value })} />
            </label>
            <label>
              Horas de operación al mes (opcional)
              <input
                type="number"
                value={datos.horasOperacion}
                onChange={(e) => setDatos({ ...datos, horasOperacion: e.target.value })}
              />
            </label>
          </fieldset>

          {facturas.map((f, i) => (
            <fieldset key={i} className="tarjeta">
              <legend>
                <span className="mono">{String(i + 1).padStart(2, '0')}</span>Factura {i + 1}
              </legend>
              <div className="campos">
                {CAMPOS_FACTURA.map((c) => (
                  <label key={c.name}>
                    {c.label}
                    <input
                      type={c.type}
                      step="any"
                      value={f[c.name]}
                      required={c.requerido}
                      onChange={(e) => cambiarFactura(i, c.name, e.target.value)}
                    />
                  </label>
                ))}
              </div>
            </fieldset>
          ))}

          {error && (
            <p role="alert" className="mensaje mensaje--error">
              {error}
            </p>
          )}
          <div className="formulario__acciones">
            <Boton type="submit">Ver mi diagnóstico</Boton>
            <Boton onClick={cargarEjemplo} variante="gris">
              Cargar facturas de ejemplo
            </Boton>
          </div>
        </form>
      </div>
    </section>
  );
}
