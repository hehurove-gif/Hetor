import { site } from '@/site.config';

/* Tarjetas de las herramientas públicas. Son apps independientes (otro repo y otro Worker),
   por eso se enlaza con <a> normal y no con next/link. Mientras no esté activo hetor.dev/tools
   (site.toolsEnabled) se abre la URL actual de cada una; después, su ruta bajo el dominio. */
export default function Tools({ dict }) {
  const t = dict.tools;
  return (
    <div className="grid gap-x-12 md:grid-cols-2">
      {site.tools.map(({ id, path, url, repo, live = true }) => {
        const tool = t[id];
        const href = site.toolsEnabled ? path : url;
        return (
          <article key={id} className="flex min-w-0 flex-col border-t border-line py-7">
            <div className="flex items-center gap-4">
              {/* Favicon de cada herramienta: public/icons/tools/<id>.svg. Es decorativo (el título ya la nombra). */}
              <img src={`/icons/tools/${id}.svg`} alt="" width="48" height="48" className="size-12 shrink-0" />
              <div className="min-w-0">
                <h2 className="break-words text-2xl">{tool.title}</h2>
                <p className="mt-1 text-sm text-muted">{tool.tag}, {t.openSource.toLowerCase()}</p>
              </div>
            </div>
            <p className="mt-3">{tool.text}</p>
            {tool.stack.length > 0 && <p className="mt-2 text-sm text-muted">{tool.stack.join(', ')}</p>}
            <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-4 font-semibold">
              {live ? (
                <a href={href} className="link">
                  {t.open}
                </a>
              ) : (
                <span className="inline-flex items-center text-sm text-muted">{t.soon}</span>
              )}
              <a
                href={`https://github.com/${site.github}/${repo}`}
                target="_blank"
                rel="noopener noreferrer"
                className="link"
              >
                {t.code}
              </a>
            </div>
          </article>
        );
      })}
    </div>
  );
}
