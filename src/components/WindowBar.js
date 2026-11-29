/* Barra de título de una tarjeta-ventana: nombre de archivo a la izquierda y un "×" decorativo. */
export default function WindowBar({ file, className = '' }) {
  return (
    <div className={`win-bar ${className}`}>
      <span className="truncate">{file}</span>
      <span aria-hidden="true" className="win-x">×</span>
    </div>
  );
}
