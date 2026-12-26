'use client';

import { useState, useSyncExternalStore } from 'react';
import { colorFicha } from '@/lib/color';
import { tipoRepo } from '@/lib/repoTipo';

/* En celular se muestran menos repos por página para acortar el recorrido. */
const CELULAR = '(max-width: 639px)';
function suscribir(avisar) {
  const mq = window.matchMedia(CELULAR);
  mq.addEventListener('change', avisar);
  return () => mq.removeEventListener('change', avisar);
}
const porPaginaActual = () => (window.matchMedia(CELULAR).matches ? 3 : 6);
const porPaginaServidor = () => 6;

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
  const porPagina = useSyncExternalStore(suscribir, porPaginaActual, porPaginaServidor);
  const total = Math.max(1, Math.ceil(repos.length / porPagina));
  const actual = Math.min(pagina, total - 1); // al girar el celular cambia el total de páginas
  const visibles = repos.slice(actual * porPagina, (actual + 1) * porPagina);

  return (
    <>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {visibles.map((r, i) => (
          <li key={r.url}>
            <a
              href={r.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`group ficha ${colorFicha(i)}`}
            >
              <span className="mb-2 self-start rounded border border-current px-2 py-0.5 text-xs font-bold">{g.types[tipoRepo(r.name)]}</span>
              <span className="break-words font-bold underline-offset-4 group-hover:underline">{r.name}</span>
              {r.description && <span className="mt-1 line-clamp-2 text-sm">{r.description}</span>}
              <span className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 pt-2 text-sm">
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
