import Image from 'next/image';
import Section from '@/components/Section';
import { site } from '@/site.config';
import { colorFicha } from '@/lib/color';

function Logo({ src, alt, href, initial, oscuro }) {
  const caja = 'h-14 w-14 shrink-0 rounded-md border border-black/20';
  if (src) {
    const img = <Image
      src={src}
      alt={alt}
      width={56}
      height={56}
      className={oscuro ? `${caja} bg-[#14171d] object-contain p-1.5` : `${caja} object-cover`}
    />;
    return href ? (
      <a href={href} target="_blank" rel="noopener noreferrer" aria-label={alt} className="shrink-0">
        {img}
      </a>
    ) : (
      img
    );
  }
  return (
    <span aria-hidden="true" className={`${caja} flex items-center justify-center bg-white text-xl text-[#121c33]`}>
      {initial}
    </span>
  );
}

function Proyecto({ color, tag, title, text, stack, href, linkLabel, detailsLabel, logo, logoAlt, logoOscuro, codeHref, codeLabel }) {
  const detalle = (
    <>
      <p>{text}</p>
      {stack?.length > 0 && <p className="mt-2 text-sm">{stack.join(', ')}</p>}
    </>
  );
  return (
    <article className={`ficha ${color}`}>
      <div className="flex items-center gap-3">
        <Logo src={logo} alt={logoAlt} href={href} initial={title.charAt(0)} oscuro={logoOscuro} />
        <div className="min-w-0">
          <h3 className="break-words text-xl leading-tight">{title}</h3>
          <p className="mt-1 text-sm">{tag}</p>
        </div>
      </div>
      {/* En celular el texto se abre a demanda, para no alargar la página. */}
      <div className="mt-4 hidden sm:block">{detalle}</div>
      <details className="mt-3 sm:hidden">
        <summary className="flex min-h-11 cursor-pointer items-center justify-between font-bold">
          {detailsLabel}
          <span className="faq-icon text-2xl transition-transform" aria-hidden="true">+</span>
        </summary>
        <div className="pt-1">{detalle}</div>
      </details>
      {(href || codeHref) && (
        <div className="mt-auto flex flex-wrap gap-x-5 pt-2 font-bold sm:pt-4">
          {[[href, linkLabel], [codeHref, codeLabel]].map(([url, label]) =>
            url ? (
              <a key={url} href={url} target="_blank" rel="noopener noreferrer" aria-label={`${label}: ${title}`} className="inline-flex min-h-11 items-center underline underline-offset-4 hover:decoration-2">
                {label}
              </a>
            ) : null
          )}
        </div>
      )}
    </article>
  );
}

export default function Projects({ dict, children }) {
  const p = dict.projects;
  const proyectos = [
    ...(site.showKOA
      ? [
        { ...p.hub, href: site.koaHubUrl, logo: '/clients/koa-hub-logo.png', logoOscuro: true },
        { ...p.koa, href: site.koaUrl, logo: '/clients/koa-logo.png' },
        { ...p.xhock, href: site.xhockUrl, logo: '/clients/koa-xhock-logo.png', logoOscuro: true },
        { ...p.wellness, href: site.wellnessUrl, logo: '/clients/koa-wellness-logo.png' },
        { ...p.pawer, href: site.pawerRunUrl, logo: '/clients/pawer-run-logo.png', logoOscuro: true },
        { ...p.tracker, logo: '/clients/koa-logo.png' },
      ]
      : []),
    { ...p.dopta, href: site.doptaUrl, logo: site.doptaLogo, logoAlt: `Logo ${p.dopta.title}`, codeHref: site.doptaRepoUrl },
  ];
  return (
    <Section id="projects" title={p.title} ancho>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {proyectos.map((x, i) => (
          <li key={x.title}>
            <Proyecto {...x} color={colorFicha(i)} linkLabel={p.visit} detailsLabel={p.details} codeLabel={dict.tools.code} />
          </li>
        ))}
      </ul>
      {children}
    </Section>
  );
}
