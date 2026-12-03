// Píldora de sección con punto lima: ● Beneficios
export default function Etiqueta({ children, claro = false }) {
  return (
    <p className={`etiqueta ${claro ? 'etiqueta--claro' : ''}`}>
      <span className="etiqueta__punto" />
      {children}
    </p>
  );
}
