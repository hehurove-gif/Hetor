import Image from 'next/image';
import Section from '@/components/Section';
import { site } from '@/site.config';

function Logo({ src, alt, href, initial, oscuro }) {
  const caja = 'h-14 w-14 shrink-0 rounded-md border border-line';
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
    <span aria-hidden="true" className={`${caja} flex items-center justify-center bg-surface text-xl text-accent`}>
      {initial}
    </span>
  );
}

function Proyecto({ tag, title, text, stack, href, linkLabel, logo, logoAlt, logoOscuro, codeHref, codeLabel }) {
  return (
    <article className="aparece flex gap-4 py-7 first:pt-0 sm:gap-6">
      <Logo src={logo} alt={logoAlt} href={href} initial={title.charAt(0)} oscuro={logoOscuro} />
      <div className="min-w-0 max-w-[65ch]">
        <h3 className="break-words text-2xl">{title}</h3>
        <p className="mt-1 text-sm text-muted">{tag}</p>
        <p className="mt-3">{text}</p>
        {stack && stack.length > 0 && <p className="mt-2 text-sm text-muted">{stack.join(', ')}</p>}
        {(href || codeHref) && (
          <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1 font-semibold">
            {[[href, linkLabel], [codeHref, codeLabel]].map(([url, label]) =>
              url ? (
                <a key={url} href={url} target="_blank" rel="noopener noreferrer" aria-label={`${label}: ${title}`} className="link">
                  {label}
                </a>
              ) : null
            )}
          </div>
        )}
      </div>
    </article>
  );
}

export default function Projects({ dict, children }) {
  const p = dict.projects;
  return (
    <Section id="projects" title={p.title}>
      <div className="divide-y divide-line">
        {site.showKOA && (
          <>
            <Proyecto {...p.hub} href={site.koaHubUrl} linkLabel={p.visit} logo="/clients/koa-hub-logo.png" logoAlt={p.hub.logoAlt} logoOscuro />
            <Proyecto {...p.koa} href={site.koaUrl} linkLabel={p.visit} logo="/clients/koa-logo.png" logoAlt={p.koa.logoAlt} />
            <Proyecto {...p.xhock} href={site.xhockUrl || undefined} linkLabel={p.visit} logo="/clients/koa-xhock-logo.png" logoAlt={p.xhock.logoAlt} logoOscuro />
            <Proyecto {...p.wellness} href={site.wellnessUrl} linkLabel={p.visit} logo="/clients/koa-wellness-logo.png" logoAlt={p.wellness.logoAlt} />
            <Proyecto {...p.pawer} href={site.pawerRunUrl || undefined} linkLabel={p.visit} logo="/clients/pawer-run-logo.png" logoAlt={p.pawer.logoAlt} logoOscuro />
            <Proyecto {...p.tracker} linkLabel={p.visit} logo="/clients/koa-logo.png" logoAlt={p.tracker.logoAlt} />
          </>
        )}
        <Proyecto
          {...p.dopta}
          href={site.doptaUrl || undefined}
          linkLabel={p.visit}
          logo={site.doptaLogo || undefined}
          logoAlt={`Logo ${p.dopta.title}`}
          codeHref={site.doptaRepoUrl}
          codeLabel={dict.tools.code}
        />
      </div>
      {children}
    </Section>
  );
}
