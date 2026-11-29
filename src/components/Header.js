'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Cta from '@/components/Cta';
import ThemeToggle from '@/components/ThemeToggle';
import FileIcon, { ICONOS } from '@/components/FileIcon';

const SECCIONES = ['services', 'projects', 'about', 'packages', 'faq'];

/* Guarda qué sección se está viendo antes de cambiar de idioma (la lee RestoreScroll). */
function guardarPosicion() {
  try {
    const secciones = [...document.querySelectorAll('main section[id]')];
    const actual = secciones.filter((x) => x.getBoundingClientRect().top <= 120).pop();
    if (actual) sessionStorage.setItem('anchor', JSON.stringify({ id: actual.id, offset: -actual.getBoundingClientRect().top }));
  } catch {}
}

export default function Header({ lang, locales, dict, brand, whatsapp }) {
  const [abierto, setAbierto] = useState(false);
  const pathname = usePathname() || `/${lang}`;
  const resto = pathname.replace(/^\/[^/]+/, '');
  // En el inicio las secciones son anclas de la misma página; en otras páginas (p. ej. /tools) llevan al inicio.
  const enInicio = resto === '' || resto === '/';
  const anchor = (id) => (enInicio ? `#${id}` : `/${lang}#${id}`);
  const toolsHref = `/${lang}/tools`;
  const enTools = resto.startsWith('/tools');
  const claseTools = `flex items-center gap-2 whitespace-nowrap border-2 px-3 py-1 text-sm font-bold transition-colors ${
    enTools ? 'border-edge tone-blue tone-fill' : 'border-line text-fg hover:border-edge'
  }`;

  return (
    <header className="sticky top-0 z-40 border-b-2 border-line bg-bg/95 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link href={`/${lang}`} aria-label={dict.a11y.home} className="font-display shrink-0 whitespace-nowrap text-2xl">
          <span className="text-violet">{'{'}</span>
          {brand}
          <span className="text-violet">{'}'}</span>
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-6 lg:flex">
          {SECCIONES.map((id) => (
            <a key={id} href={anchor(id)} className="flex items-center gap-2 whitespace-nowrap text-sm font-bold text-fg transition-colors hover:text-violet">
              <FileIcon {...ICONOS[id]} size={18} />
              {dict.nav[id]}
            </a>
          ))}
          <Link href={toolsHref} aria-current={enTools ? 'page' : undefined} className={claseTools}>
            <FileIcon {...ICONOS.tools} size={18} />
            {dict.nav.tools}
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <div role="group" aria-label={dict.a11y.language} className="flex border-2 border-line p-0.5 font-mono text-xs">
            {locales.map((l) => (
              <Link
                key={l}
                href={`/${l}${resto}`}
                hrefLang={l}
                scroll={false}
                onClick={guardarPosicion}
                aria-current={l === lang ? 'true' : undefined}
                className={`px-2.5 py-1 transition-colors ${
                  l === lang ? 'tone-yellow tone-fill' : 'text-muted hover:text-fg'
                }`}
              >
                {l.toUpperCase()}
              </Link>
            ))}
          </div>

          <ThemeToggle dict={dict} />

          <div className="hidden shrink-0 sm:block">
            <Cta href={whatsapp} label={dict.cta.whatsappShort} hint={dict.cta.missing} />
          </div>

          <button
            type="button"
            className="border-2 border-line p-2 lg:hidden"
            aria-expanded={abierto}
            aria-controls="menu-movil"
            aria-label={dict.a11y.menu}
            onClick={() => setAbierto((v) => !v)}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {abierto ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {abierto && (
        <nav id="menu-movil" aria-label="Principal" className="border-t border-line bg-bg lg:hidden">
          <ul className="mx-auto flex max-w-6xl flex-col px-5 py-3 sm:px-8">
            {SECCIONES.map((id) => (
              <li key={id}>
                <a href={anchor(id)} onClick={() => setAbierto(false)} className="flex items-center gap-3 py-2.5 font-bold hover:text-violet">
                  <FileIcon {...ICONOS[id]} size={18} />
                  {dict.nav[id]}
                </a>
              </li>
            ))}
            <li>
              <Link href={toolsHref} onClick={() => setAbierto(false)} aria-current={enTools ? 'page' : undefined} className="block py-2.5 font-medium text-cyan hover:underline">
                {dict.nav.tools}
              </Link>
            </li>
            <li className="py-2.5 sm:hidden">
              <Cta href={whatsapp} label={dict.cta.whatsappShort} hint={dict.cta.missing} />
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
