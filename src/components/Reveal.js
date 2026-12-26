'use client';

import { useEffect } from 'react';

/* Aparición suave, una sola vez, de encabezados y tarjetas que todavía no están en pantalla.
   Sin JavaScript todo se ve normal, porque el contenido solo se oculta desde aquí. */
export default function Reveal() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const nodos = [...document.querySelectorAll('main section > header, main section .sticker')].filter(
      (el) => el.getBoundingClientRect().top > window.innerHeight
    );
    const io = new IntersectionObserver((entradas) => {
      entradas
        .filter((e) => e.isIntersecting)
        .forEach(({ target }, i) => {
          io.unobserve(target);
          delete target.dataset.reveal;
          // `translate` (no `transform`) para no pisar el efecto hover de las tarjetas.
          target.animate(
            [{ opacity: 0, translate: quieto ? '0 0' : '0 12px' }, { opacity: 1, translate: '0 0' }],
            { duration: 400, delay: Math.min(i, 3) * 60, easing: 'cubic-bezier(0.23, 1, 0.32, 1)', fill: 'backwards' }
          );
        });
    });
    nodos.forEach((el) => {
      el.dataset.reveal = '';
      io.observe(el);
    });
    return () => {
      io.disconnect();
      nodos.forEach((el) => delete el.dataset.reveal);
    };
  }, []);
  return null;
}
