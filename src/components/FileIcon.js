/* Icono de archivo o carpeta de color, como en el explorador de un editor.
   tone: green | orange | yellow | blue | pink. glyph: texto corto dentro del archivo. */
const TONOS = {
  green: 'var(--t-green)',
  orange: 'var(--t-orange)',
  yellow: 'var(--t-yellow)',
  blue: 'var(--t-blue)',
  pink: 'var(--t-pink)',
};

export default function FileIcon({ tone = 'blue', glyph = '</>', folder = false, size = 22, className = '' }) {
  const c = TONOS[tone] || TONOS.blue;
  if (folder) {
    return (
      <svg width={size} height={size * 0.82} viewBox="0 0 28 23" aria-hidden="true" className={`shrink-0 ${className}`}>
        <path d="M1 3a2 2 0 0 1 2-2h7l3 3h12a2 2 0 0 1 2 2v1H1z" fill={c} style={{ filter: 'brightness(0.8)' }} />
        <path d="M1 7h26v13a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2z" fill={c} />
      </svg>
    );
  }
  return (
    <svg width={size * 0.8} height={size} viewBox="0 0 22 28" aria-hidden="true" className={`shrink-0 ${className}`}>
      <path d="M2 0h12l8 8v18a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2z" fill={c} />
      <path d="M14 0l8 8h-6a2 2 0 0 1-2-2z" fill="#000" opacity="0.25" />
      <text x="11" y="20" textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize="7" fontWeight="700" fill="#19191b">
        {glyph}
      </text>
    </svg>
  );
}

/* Icono de cada sección en la navegación y el footer. */
export const ICONOS = {
  services: { tone: 'yellow', glyph: 'JS' },
  projects: { tone: 'green', folder: true },
  about: { tone: 'pink', glyph: 'MD' },
  packages: { tone: 'orange', glyph: '{ }' },
  faq: { tone: 'blue', glyph: '?' },
  tools: { tone: 'blue', folder: true },
};
