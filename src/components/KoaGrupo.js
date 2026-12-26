'use client';

import { useEffect, useRef, useState } from 'react';

/* Tarjeta de KOA que despliega sus proyectos.
   Mouse: se abre al dejar el cursor encima. Celular y teclado: con un toque o Enter.
   No se cierra sola al quitar el cursor, para que la página no brinque mientras se lee. */
export default function KoaGrupo({ titulo, resumen, proyectos, ver, ocultar, logo, children, aLado }) {
  const [abierto, setAbierto] = useState(false);
  const espera = useRef(null);
  const abiertoPorHover = useRef(0);

  useEffect(() => () => clearTimeout(espera.current), []);

  const entrar = (e) => {
    if (e.pointerType !== 'mouse' || abierto) return;
    // Pequeña pausa para no abrirlo si el cursor solo va de paso.
    espera.current = setTimeout(() => {
      abiertoPorHover.current = Date.now();
      setAbierto(true);
    }, 150);
  };
  const salir = () => clearTimeout(espera.current);
  const alternar = () => {
    clearTimeout(espera.current);
    // Un clic justo después de abrirse con el mouse no debe cerrarlo.
    if (abierto && Date.now() - abiertoPorHover.current < 600) return;
    setAbierto((v) => !v);
  };

  // En celular los proyectos van justo debajo de KOA; en escritorio, debajo de la fila completa.
  return (
    <div className="grid gap-4 lg:grid-cols-3">
        <button
          type="button"
          className="ficha ficha-0 items-start text-left lg:col-span-2"
          aria-expanded={abierto}
          aria-controls="proyectos-koa"
          onPointerEnter={entrar}
          onPointerLeave={salir}
          onClick={alternar}
        >
          <span className="flex items-center gap-3">
            {logo}
            <span className="text-2xl font-bold">{titulo}</span>
          </span>
          <span className="mt-4 block">{resumen}</span>
          {/* Dentro de un botón no puede ir <ul>: cada nombre es un renglón. */}
          <span className="mt-3 grid w-full grid-cols-2 gap-x-4 gap-y-1 text-sm font-semibold sm:grid-cols-3">
            {proyectos.map((nombre) => (
              <span key={nombre}>{nombre}</span>
            ))}
          </span>
          <span className="mt-auto flex min-h-11 items-center gap-2 pt-3 font-bold">
            {abierto ? ocultar : ver}
            <span aria-hidden="true" className={`text-2xl transition-transform ${abierto ? 'rotate-45' : ''}`}>+</span>
          </span>
        </button>
      <ul id="proyectos-koa" hidden={!abierto} className="koa-panel grid gap-4 sm:grid-cols-2 lg:order-last lg:col-span-3 lg:grid-cols-3">
        {children}
      </ul>
      <div>{aLado}</div>
    </div>
  );
}
