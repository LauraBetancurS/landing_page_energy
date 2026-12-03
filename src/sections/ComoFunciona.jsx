const PASOS = [
  { titulo: 'Diagnóstico gratis', texto: 'Sube tus últimas 5 facturas y te decimos cuánto pagas y cuánto ahorrarías.' },
  { titulo: 'Visita del ingeniero', texto: 'Medimos en planta y dimensionamos el banco. Si firmas, se paga con el ahorro.' },
  { titulo: 'Instalación', texto: 'Instalamos el banco y el medidor. Tú no pagas nada.' },
  { titulo: 'Ahorro y monitoreo', texto: 'El cobro desaparece y te mostramos tu ahorro cada mes.' },
];

export default function ComoFunciona() {
  return (
    <section id="como-funciona" className="seccion">
      <div className="contenedor">
        <h2>Cómo funciona</h2>
        <ol className="pasos">
          {PASOS.map((p, i) => (
            <li key={p.titulo} className="tarjeta paso">
              <span className="paso__numero">{i + 1}</span>
              <h3>{p.titulo}</h3>
              <p>{p.texto}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
