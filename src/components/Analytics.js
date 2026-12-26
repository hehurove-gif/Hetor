'use client';

import { useEffect, useState } from 'react';

const CLAVE = 'cookies'; // 'si' | 'no'

function activar(id) {
  window[`ga-disable-${id}`] = false;
  if (window.gtag) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', id);
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
  document.head.appendChild(s);
}

function desactivar(id) {
  window[`ga-disable-${id}`] = true;
  // Borra las cookies de Analytics que ya se hubieran guardado.
  for (const c of document.cookie.split(';')) {
    const nombre = c.split('=')[0].trim();
    if (!nombre.startsWith('_ga')) continue;
    for (const dominio of ['', `; domain=.${location.hostname}`]) {
      document.cookie = `${nombre}=; Max-Age=0; path=/${dominio}`;
    }
  }
}

export default function Analytics({ id, host, textos }) {
  const [preguntar, setPreguntar] = useState(false);

  useEffect(() => {
    let eleccion = null;
    try { eleccion = localStorage.getItem(CLAVE); } catch {}
    // En local y en las direcciones de prueba no se mide, para no ensuciar los datos.
    if (eleccion === 'si' && location.hostname === host) activar(id);
    if (!eleccion) setPreguntar(true);

    const abrir = () => setPreguntar(true);
    // Cuenta los clics en cualquier enlace de WhatsApp. Sin consentimiento, gtag no existe y no se envía nada.
    const clic = (e) => {
      const a = e.target.closest?.('a[href^="https://wa.me/"]');
      if (!a || !window.gtag) return;
      window.gtag('event', 'whatsapp_click', {
        seccion: a.closest('section[id]')?.id || a.closest('header, footer')?.tagName.toLowerCase() || 'inicio',
      });
    };
    window.addEventListener('cookies:abrir', abrir);
    document.addEventListener('click', clic, true);
    return () => {
      window.removeEventListener('cookies:abrir', abrir);
      document.removeEventListener('click', clic, true);
    };
  }, [id, host]);

  function elegir(valor) {
    try { localStorage.setItem(CLAVE, valor); } catch {}
    setPreguntar(false);
    if (valor === 'no') desactivar(id);
    else if (location.hostname === host) activar(id);
  }

  if (!preguntar) return null;
  return (
    <section
      aria-label={textos.label}
      className="fixed inset-x-3 bottom-3 z-40 mx-auto max-w-2xl rounded-md border border-line bg-surface p-3 shadow-lg sm:p-4 sm:flex sm:items-center sm:gap-4"
    >
      <p className="text-sm text-fg">{textos.text}</p>
      <div className="mt-2 flex shrink-0 gap-2 sm:mt-0">
        <button type="button" onClick={() => elegir('no')} className="btn-outline min-h-11 px-4 text-sm font-semibold">
          {textos.reject}
        </button>
        <button type="button" onClick={() => elegir('si')} className="btn-outline min-h-11 px-4 text-sm font-semibold">
          {textos.accept}
        </button>
      </div>
    </section>
  );
}
