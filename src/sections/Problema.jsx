import { useState } from 'react';
import banner from '../assets/banner.jpg';
import Etiqueta from '../components/Etiqueta.jsx';
import Icono from '../components/Icono.jsx';

// Cifras de empresa/idea.md (repo de la hackathon), con sus fuentes allí.
const FILAS = [
  {
    rotulo: 'Resolución CREG 015 de 2018',
    titulo: 'Umbral de cobro',
    cifra: '50 %',
    nota: 'de reactiva sobre la activa',
    texto: 'Cada hora en que la energía reactiva pasa del 50 % de la activa, ese exceso se cobra en su factura.',
    posicion: '85% center',
  },
  {
    rotulo: 'Si el exceso se repite',
    titulo: 'Factor multiplicador',
    cifra: '×12',
    nota: 'hasta doce veces el cobro',
    texto: 'El factor M crece mes a mes cuando el exceso no se corrige. Un cobro pequeño termina siendo millonario.',
    posicion: '30% center',
  },
  {
    rotulo: 'Valle del Cauca',
    titulo: 'Empresas expuestas',
    cifra: '1.010',
    nota: 'usuarios no regulados',
    texto: 'Plantas con motores, compresores y hornos que pueden estar pagándolo hoy sin saberlo.',
    posicion: '5% center',
  },
];

export default function Problema() {
  const [abierta, setAbierta] = useState(0);

  return (
    <section id="problema" className="seccion seccion--sin-arriba">
      <div className="contenedor">
        <div className="problema__cabeza">
          <div className="problema__lado">
            <Icono nombre="alerta" tamano={30} />
            <p className="problema__anio">2018 – hoy</p>
            <p className="texto-suave">Vigente en toda Colombia</p>
          </div>
          <div>
            <Etiqueta>El problema</Etiqueta>
            <h2 className="titulo-seccion">
              Un cobro que nadie le explicó,{' '}
              <span className="declaracion__gris">y que se multiplica.</span>
            </h2>
            <p className="texto-suave">
              Motores, compresores, transformadores y hornos generan energía reactiva. No hace trabajo
              útil, pero llega en la factura todos los meses y casi nadie sabe qué es.
            </p>
          </div>
        </div>

        <div className="acordeon">
          {FILAS.map((f, i) =>
            abierta === i ? (
              <article key={f.titulo} className="acordeon__abierta">
                <div className="acordeon__foto">
                  <img src={banner} alt="" style={{ objectPosition: f.posicion }} />
                  <span className="acordeon__foto-cifra">{f.cifra}</span>
                  <span className="acordeon__foto-pie">{f.rotulo}</span>
                </div>
                <div className="acordeon__cuerpo">
                  <p className="acordeon__rotulo">{f.rotulo}</p>
                  <h3>{f.titulo}</h3>
                  <p className="acordeon__cifra">
                    {f.cifra} <span>{f.nota}</span>
                  </p>
                </div>
                <p className="acordeon__texto">{f.texto}</p>
              </article>
            ) : (
              <button key={f.titulo} type="button" className="acordeon__fila" onClick={() => setAbierta(i)}>
                <span className="acordeon__num">{String(i + 1).padStart(2, '0')}</span>
                <span className="acordeon__centro">
                  <span className="acordeon__rotulo">{f.rotulo}</span>
                  <span className="acordeon__titulo">{f.titulo}</span>
                </span>
                <span className="circulo-flecha">
                  <Icono nombre="diagonal" tamano={16} />
                </span>
              </button>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
