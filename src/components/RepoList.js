'use client';

import { useState } from 'react';

const POR_PAGINA = 6;

function fecha(iso, lang) {
  if (!iso) return '';
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? '' : new Intl.DateTimeFormat(lang, { year: 'numeric', month: 'short' }).format(d);
}

function Flecha({ dir, disabled, onClick, label }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className="btn-outline inline-flex h-10 w-10 items-center justify-center text-lg disabled:cursor-not-allowed disabled:opacity-30"
    >
      <span aria-hidden="true">{dir === 'prev' ? '←' : '→'}</span>
    </button>
  );
}

/* Componente de cliente: recibe todos los repos ya cargados en el servidor y los muestra por páginas con flechas. */
export default function RepoList({ repos, dict, lang }) {
  const g = dict.github;
  const [pagina, setPagina] = useState(0);
  const total = Math.max(1, Math.ceil(repos.length / POR_PAGINA));
  const visibles = repos.slice(pagina * POR_PAGINA, (pagina + 1) * POR_PAGINA);

  return (
    <>
      <ul className="mt-6 divide-y divide-line">
        {visibles.map((r) => (
          <li key={r.url}>
            <a
              href={r.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col py-4"
            >
              <span className="font-bold text-accent group-hover:underline">{r.name}</span>
              <span className="mt-1 text-muted">{r.description || g.noDescription}</span>
              <span className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">
                {r.language && <span>{r.language}</span>}
                {r.stars > 0 && <span aria-label={`${r.stars} stars`}>★ {r.stars}</span>}
                {r.pushedAt && <span>{g.updated} {fecha(r.pushedAt, lang)}</span>}
              </span>
            </a>
          </li>
        ))}
      </ul>

      {total > 1 && (
        <nav aria-label={g.pagination} className="mt-6 flex items-center justify-center gap-4">
          <Flecha dir="prev" label={g.prev} disabled={pagina === 0} onClick={() => setPagina((p) => Math.max(0, p - 1))} />
          <span role="status" aria-live="polite" className="text-sm text-muted">
            {pagina + 1} / {total}
          </span>
          <Flecha dir="next" label={g.next} disabled={pagina >= total - 1} onClick={() => setPagina((p) => Math.min(total - 1, p + 1))} />
        </nav>
      )}
    </>
  );
}
