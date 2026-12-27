'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Cta from '@/components/Cta';
import NavIcon from '@/components/NavIcon';
import ThemeToggle from '@/components/ThemeToggle';

const SECCIONES = ['services', 'projects', 'about', 'packages', 'faq'];

/* Guarda qué sección se está viendo antes de cambiar de idioma (la lee RestoreScroll). */
function guardarPosicion() {
  try {
    const secciones = [...document.querySelectorAll('main section[id]')];
    const actual = secciones.filter((x) => x.getBoundingClientRect().top <= 150).pop();
    if (actual) sessionStorage.setItem('anchor', JSON.stringify({ id: actual.id, offset: -actual.getBoundingClientRect().top }));
  } catch {}
}

export default function Header({ lang, locales, dict, brand, whatsapp }) {
  const [abierto, setAbierto] = useState(false);
  const cabecera = useRef(null);

  // El menú abierto se cierra al tocar fuera o con Escape.
  useEffect(() => {
    if (!abierto) return;
    const fuera = (e) => !cabecera.current?.contains(e.target) && setAbierto(false);
    const tecla = (e) => e.key === 'Escape' && setAbierto(false);
    document.addEventListener('pointerdown', fuera);
    document.addEventListener('keydown', tecla);
    return () => {
      document.removeEventListener('pointerdown', fuera);
      document.removeEventListener('keydown', tecla);
    };
  }, [abierto]);
  const pathname = usePathname() || `/${lang}`;
  const resto = pathname.replace(/^\/[^/]+/, '');
  // En el inicio las secciones son anclas de la misma página; en otras páginas (p. ej. /tools) llevan al inicio.
  const enInicio = resto === '' || resto === '/';
  const anchor = (id) => (enInicio ? `#${id}` : `/${lang}#${id}`);
  const toolsHref = `/${lang}/tools`;
  const enTools = resto.startsWith('/tools');
  // Herramientas lleva a otra página, no a una sección: se marca como botón para distinguirlo.
  const claseTools = `flex items-center gap-1.5 whitespace-nowrap rounded-md border border-accent px-3 font-bold transition-colors ${
    enTools ? 'bg-accent text-on-accent' : 'text-accent hover:bg-accent hover:text-on-accent'
  }`;

  return (
    <header ref={cabecera} className="sticky top-0 z-40 border-b border-line bg-bg">
      <div className="mx-auto flex h-16 w-full max-w-6xl xl:max-w-7xl items-center justify-between gap-2 px-5 max-[359px]:px-3 sm:gap-4 sm:px-8">
        <Link href={`/${lang}`} aria-label={dict.a11y.home} className="flex min-h-11 shrink-0 items-center gap-2.5 whitespace-nowrap text-2xl font-bold">
          {/* El mismo archivo que el icono de la pestaña, para que no se desfasen. */}
          <img src="/icon.svg" alt="" width={32} height={32} />
          {brand}
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-4 xl:flex">
          {SECCIONES.map((id) => (
            <a key={id} href={anchor(id)} className="flex items-center gap-1.5 whitespace-nowrap hover:text-accent">
              <NavIcon name={id} size={16} />
              {dict.nav[id]}
            </a>
          ))}
          <Link href={toolsHref} aria-current={enTools ? 'page' : undefined} className={`${claseTools} py-1.5`}>
            <NavIcon name="tools" size={16} />
            {dict.nav.tools}
          </Link>
        </nav>

        <div className="flex items-center gap-2 max-[359px]:gap-1 sm:gap-3">
          <div role="group" aria-label={dict.a11y.language} className="flex rounded-md border border-line p-0.5 text-sm">
            {locales.map((l) => (
              <Link
                key={l}
                href={`/${l}${resto}`}
                hrefLang={l}
                scroll={false}
                onClick={guardarPosicion}
                aria-current={l === lang ? 'true' : undefined}
                className={`flex min-h-11 min-w-11 items-center justify-center rounded transition-colors ${
                  l === lang ? 'bg-accent text-on-accent' : 'text-muted hover:text-fg'
                }`}
              >
                {l.toUpperCase()}
              </Link>
            ))}
          </div>

          <div className="hidden sm:block">
            <ThemeToggle dict={dict} />
          </div>

          <div className="shrink-0 sm:hidden">
            <Cta href={whatsapp} icon iconOnly label={dict.cta.whatsappShort} hint={dict.cta.missing} />
          </div>

          <div className="hidden shrink-0 sm:block">
            <Cta href={whatsapp} icon label={dict.cta.whatsappShort} hint={dict.cta.missing} />
          </div>

          <button
            type="button"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-line xl:hidden"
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

      {/* En celular y tableta el menú va cerrado: Herramientas queda a la vista en su propia fila. */}
      <div className="mx-auto w-full max-w-6xl px-5 pb-2 max-[359px]:px-3 sm:px-8 xl:hidden">
        <Link href={toolsHref} onClick={() => setAbierto(false)} aria-current={enTools ? 'page' : undefined} className={`${claseTools} min-h-11 justify-center`}>
          <NavIcon name="tools" />
          {dict.nav.tools}
        </Link>
      </div>

      {abierto && (
        <nav id="menu-movil" aria-label="Principal" className="max-h-[calc(100dvh-7.5rem)] overflow-y-auto overscroll-contain border-t border-line bg-bg xl:hidden">
          <ul className="mx-auto flex max-w-6xl flex-col px-5 py-3 sm:px-8">
            {SECCIONES.map((id) => (
              <li key={id}>
                <a href={anchor(id)} onClick={() => setAbierto(false)} className="flex min-h-11 items-center gap-3 hover:text-accent">
                  <NavIcon name={id} />
                  {dict.nav[id]}
                </a>
              </li>
            ))}
            <li className="flex items-center justify-between py-1.5 sm:hidden">
              <span>{dict.a11y.theme}</span>
              <ThemeToggle dict={dict} />
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
