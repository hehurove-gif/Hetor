import FileIcon from '@/components/FileIcon';

/* Cada sección se presenta como un archivo del proyecto: icono de color + nombre (servicios.js, proyectos/...). */
const ARCHIVOS = {
  services: { ext: '.js', tone: 'yellow', glyph: 'JS' },
  projects: { ext: '/', tone: 'green', folder: true },
  about: { ext: '.md', tone: 'pink', glyph: 'MD' },
  process: { ext: '.sh', tone: 'orange', glyph: '$_' },
  packages: { ext: '.json', tone: 'yellow', glyph: '{ }' },
  faq: { ext: '.txt', tone: 'blue', glyph: '?' },
  contact: { ext: '.mail', tone: 'orange', glyph: '@' },
  tools: { ext: '/', tone: 'blue', folder: true },
};

export const nombreArchivo = (texto, ext) =>
  texto.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + ext;

export default function Section({ id, eyebrow, title, children, className = '', as: Heading = 'h2' }) {
  const a = ARCHIVOS[id];
  return (
    <section id={id} className={`mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 ${className}`}>
      {(eyebrow || title) && (
        <header className="mb-10 max-w-3xl">
          {eyebrow && (
            <div className="flex flex-col items-start gap-2">
              {a && <FileIcon tone={a.tone} glyph={a.glyph} folder={a.folder} size={30} />}
              <p className={`file-tag tone-${a ? a.tone : 'blue'} tone-fill`}>{a ? nombreArchivo(eyebrow, a.ext) : eyebrow}</p>
            </div>
          )}
          {title && <Heading className="mt-4 text-4xl leading-[1.05] sm:text-6xl">{title}</Heading>}
        </header>
      )}
      {children}
    </section>
  );
}
