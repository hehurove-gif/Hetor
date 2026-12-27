'use client';

import { useEffect, useState } from 'react';
import { OPTIONS, alternar, construirMensaje } from '@/lib/plan';
import { whatsappLink } from '@/lib/whatsapp';

export default function PlanBuilder({ dict, lang, whatsappNumber }) {
  const p = dict.packages;
  const [seleccion, setSeleccion] = useState([]);
  const [copiado, setCopiado] = useState(false);

  // Al cambiar de idioma la página se vuelve a montar: se guarda la selección (ids, no depende del idioma).
  useEffect(() => {
    try {
      const g = JSON.parse(sessionStorage.getItem('plan') || '[]');
      if (Array.isArray(g)) setSeleccion(OPTIONS.filter((id) => g.includes(id)));
    } catch {}
  }, [lang]);
  function elegir(id) {
    setSeleccion((s) => {
      const n = alternar(s, id);
      try { sessionStorage.setItem('plan', JSON.stringify(n)); } catch {}
      return n;
    });
  }

  const etiquetas = Object.fromEntries(OPTIONS.map((id) => [id, p.options[id].label]));
  const mensaje = construirMensaje(seleccion, etiquetas, p.messageTemplate, '', lang, p.messageUnsure);
  const hayNumero = Boolean(whatsappLink(whatsappNumber, 'x'));
  const href = seleccion.length > 0 ? whatsappLink(whatsappNumber, mensaje) : null;
  const mostrarEnviar = hayNumero || process.env.NODE_ENV === 'development';

  async function copiar() {
    try {
      await navigator.clipboard.writeText(mensaje);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2000);
    } catch {
      /* Sin permiso de portapapeles: el texto sigue visible para copiarlo a mano. */
    }
  }

  return (
    <div className="grid gap-8">
      <fieldset className="min-w-0">
        <legend className="mb-4 text-lg font-medium">{p.legend}</legend>
        <div className="grid gap-2 sm:grid-cols-2 sm:gap-3">
          {OPTIONS.map((id) => {
            const o = p.options[id];
            const marcado = seleccion.includes(id);
            const atenuado = id !== 'unsure' && seleccion.includes('unsure');
            return (
              <label
                key={id}
                className={`opcion relative flex min-w-0 cursor-pointer gap-3 rounded-md border p-3 sm:p-4 ${
                  marcado ? 'opcion-marcada border-accent' : 'border-line hover:border-accent'
                } ${atenuado ? 'text-muted opacity-70' : ''}`}
              >
                <input
                  type="checkbox"
                  className="peer sr-only"
                  checked={marcado}
                  onChange={() => elegir(id)}
                />
                <span
                  aria-hidden="true"
                  className="casilla mt-0.5 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12.5l4.5 4.5L19 7.5" pathLength="1" />
                  </svg>
                </span>
                <span className="min-w-0">
                  <span className="block font-medium">{o.title}</span>
                  <span className={'mt-1 block break-words text-sm text-muted'}>{o.text}</span>
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="min-w-0 rounded-md border border-line bg-surface p-5">
        <p className="text-sm font-bold">{p.previewLabel}</p>
        <p aria-live="polite" className={`mt-3 break-words text-sm leading-relaxed ${seleccion.length ? '' : 'text-muted'}`}>
          {seleccion.length ? mensaje : p.pickOne}
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          {mostrarEnviar &&
            (href ? (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-brand btn-wa inline-flex items-center justify-center gap-2 min-h-11 px-5 py-2.5 text-sm font-semibold"
              >
                <img src="/icons/whatsapp.svg" alt="" width={18} height={18} className="h-[18px] w-[18px]" />
                {p.send}
              </a>
            ) : (
              <button
                type="button"
                disabled
                title={seleccion.length ? dict.cta.missing : p.pickOne}
                className="inline-flex cursor-not-allowed items-center justify-center rounded-md border border-dashed border-line min-h-11 px-5 py-2.5 text-sm font-medium text-muted"
              >
                {p.send}
              </button>
            ))}
          <button
            type="button"
            onClick={copiar}
            disabled={seleccion.length === 0}
            className="btn-outline inline-flex items-center justify-center min-h-11 px-5 py-2.5 text-sm font-semibold disabled:cursor-not-allowed disabled:text-muted disabled:opacity-60"
          >
            {p.copy}
          </button>
          <span role="status" className="text-sm text-muted">{copiado ? p.copied : ''}</span>
        </div>
      </div>
    </div>
  );
}
