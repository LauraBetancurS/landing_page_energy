// Gráfica de puntos (columnas de puntos encendidos), como las de Solarify, con datos propios.
// valores: alturas 0..filas. activas: índices de columnas resaltadas (o todas si se omite).
export default function Puntos({ valores, filas = 6, activas, className = '' }) {
  return (
    <div className={`puntos ${className}`} aria-hidden="true">
      {valores.map((v, i) => (
        <span key={i} className="puntos__columna">
          {Array.from({ length: filas }, (_, f) => {
            const encendido = filas - f <= v;
            const resaltado = encendido && (!activas || activas.includes(i));
            return <i key={f} className={resaltado ? 'on' : encendido ? 'medio' : ''} />;
          })}
        </span>
      ))}
    </div>
  );
}
