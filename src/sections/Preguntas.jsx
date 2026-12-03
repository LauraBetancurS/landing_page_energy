import { useState } from 'react';
import Etiqueta from '../components/Etiqueta.jsx';
import Icono from '../components/Icono.jsx';

const PREGUNTAS = [
  {
    p: '¿Qué es la energía reactiva?',
    r: 'Es la energía que usan motores, compresores y transformadores para crear sus campos magnéticos. No hace trabajo útil, pero la red la transporta, y por eso se cobra cuando supera el 50 % de la energía activa (Resolución CREG 015 de 2018).',
  },
  {
    p: '¿Tengo que invertir para instalar el banco?',
    r: 'No hay inversión inicial. El banco se paga con el mismo ahorro: el 80 % del ahorro va al pago del equipo hasta saldarlo y su empresa se queda con el resto desde el primer mes de ahorro.',
  },
  {
    p: '¿Qué necesito para el diagnóstico?',
    r: 'Los datos de sus últimas 5 facturas de energía: periodo, kWh, kVArh y lo que le cobraron por reactiva. Si la factura trae el factor M o el cargo D, mejor, pero no es obligatorio.',
  },
  {
    p: '¿De quién es el banco de condensadores?',
    r: 'Suyo desde el día 1. Por eso puede deducir hasta el 50 % de su costo en el impuesto de renta gracias a la Ley 1715.',
  },
  {
    p: '¿Qué pasa si el cobro vuelve?',
    r: 'Monitoreamos su factor de potencia hora a hora y le avisamos antes de que vuelva. Si el cobro reaparece por una falla nuestra, lo pagamos nosotros.',
  },
];

export default function Preguntas() {
  const [abierta, setAbierta] = useState(0);

  return (
    <section id="preguntas" className="seccion">
      <div className="contenedor contenedor--angosto">
        <div className="cabeza-centrada">
          <Etiqueta>Preguntas frecuentes</Etiqueta>
          <h2 className="titulo-seccion">
            Lo que suelen <em className="serif">preguntarnos</em>
          </h2>
        </div>
        <div className="preguntas">
          {PREGUNTAS.map((q, i) => {
            const abierto = abierta === i;
            return (
              <div key={q.p} className={`pregunta ${abierto ? 'pregunta--abierta' : ''}`}>
                <button type="button" aria-expanded={abierto} onClick={() => setAbierta(abierto ? -1 : i)}>
                  {q.p}
                  <span className="pregunta__icono">
                    <Icono nombre="mas" tamano={18} />
                  </span>
                </button>
                {abierto && <p>{q.r}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
