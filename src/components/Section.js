/* Título a la izquierda y contenido a la derecha; en celular, uno debajo del otro. */
export default function Section({ id, title, children, className = '', as: Heading = 'h2', ancho = false }) {
  return (
    <section id={id} className={`border-t border-line ${className}`}>
      <div className={`mx-auto grid w-full max-w-6xl gap-8 px-5 py-16 sm:px-8 sm:py-20 ${ancho ? '' : 'lg:grid-cols-[1fr_2.2fr] lg:gap-12'}`}>
        <Heading className="text-3xl leading-tight sm:text-4xl">{title}</Heading>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}
