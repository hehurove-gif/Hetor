/* Tecnologías como tarjetas pequeñas. Los logos (Simple Icons, CC0) están en public/icons/tech/
   y se pintan como máscara para usar el color de cada marca; las marcas en negro usan el color del texto. */
const LOGOS = {
  HTML5: ['html5', '#e34f26'],
  CSS: ['css', '#663399'],
  JavaScript: ['javascript', '#c9a800'],
  'Node.js': ['nodedotjs', '#4f9a41'],
  'Express.js': ['express', 'var(--fg)'],
  React: ['react', '#1a9fc4'],
  'Next.js': ['nextdotjs', 'var(--fg)'],
  'Tailwind CSS': ['tailwindcss', '#0891b2'],
};

export default function Stack({ label, items }) {
  return (
    <div className="mt-8">
      <p className="text-sm text-muted">{label}</p>
      <ul className="mt-3 flex flex-wrap gap-2">
        {items.map((nombre) => {
          const [archivo, color] = LOGOS[nombre] || [];
          const mascara = `url(/icons/tech/${archivo}.svg) center / contain no-repeat`;
          return (
            <li key={nombre} className="flex items-center gap-2 rounded-lg border border-line bg-surface px-3 py-2 text-sm font-semibold shadow-sm">
              {archivo && (
                <span aria-hidden="true" className="h-4 w-4 shrink-0" style={{ backgroundColor: color, mask: mascara, WebkitMask: mascara }} />
              )}
              {nombre}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
