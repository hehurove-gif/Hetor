import Image from 'next/image';
import Section from '@/components/Section';
import { site } from '@/site.config';
import WindowBar from '@/components/WindowBar';

function Logo({ src, alt, href, initial, oscuro }) {
  const caja = 'h-14 w-14 shrink-0 border-2 border-edge';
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
    <span aria-hidden="true" className={`${caja} flex items-center justify-center bg-bg-soft font-mono text-xl text-violet`}>
      {initial}
    </span>
  );
}

/* Color por entidad: cada proyecto tiene su acento dominante (como cada personaje), siempre con dorado y tinta. */
function Tarjeta({ tag, title, text, stack, href, linkLabel, logo, logoAlt, logoOscuro, codeHref, codeLabel, tone = 'blue', file }) {
  return (
    <article className={`sticker sticker-hover tone-${tone} flex min-w-0 flex-col bg-surface`}>
      <WindowBar file={file} className="tone-fill" />
      <div className="flex flex-1 flex-col p-6">
      <div className="flex items-center gap-4">
        <Logo src={logo} alt={logoAlt} href={href} initial={title.charAt(0)} oscuro={logoOscuro} />
        <div className="min-w-0">
          <p className="font-mono text-xs font-medium text-violet">{tag}</p>
          <h3 className="mt-1 break-words text-3xl">{title}</h3>
        </div>
      </div>
      <p className="mt-4 text-muted">{text}</p>
      {stack && stack.length > 0 && (
        <ul className="mt-5 flex flex-wrap gap-2">
          {stack.map((t) => (
            <li key={t} className="border-2 border-line px-2 py-0.5 font-mono text-xs text-muted">
              {t}
            </li>
          ))}
        </ul>
      )}
      {(href || codeHref) && (
        <div className="mt-auto flex flex-wrap gap-x-5 pt-6 text-sm font-semibold text-cyan">
          {[[href, linkLabel], [codeHref, codeLabel]].map(([url, label]) =>
            url ? (
              <a key={url} href={url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:underline">
                {label} <span aria-hidden="true">↗</span>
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
    <Section id="projects" eyebrow={p.eyebrow} title={p.title}>
      <div className="grid gap-5 md:grid-cols-2">
        {site.showKOA && (
          <>
            <Tarjeta {...p.hub} href={site.koaHubUrl} linkLabel={p.visit} logo="/clients/koa-hub-logo.png" logoAlt={p.hub.logoAlt} logoOscuro tone="pink" file="koa-hub.html" />
            <Tarjeta {...p.koa} href={site.koaUrl} linkLabel={p.visit} logo="/clients/koa-logo.png" logoAlt={p.koa.logoAlt} tone="orange" file="koa-esports.html" />
            <Tarjeta {...p.xhock} href={site.xhockUrl || undefined} linkLabel={p.visit} logo="/clients/koa-xhock-logo.png" logoAlt={p.xhock.logoAlt} logoOscuro tone="blue" file="xhock.html" />
            <Tarjeta {...p.wellness} href={site.wellnessUrl} linkLabel={p.visit} logo="/clients/koa-wellness-logo.png" logoAlt={p.wellness.logoAlt} tone="green" file="wellness.html" />
            <Tarjeta {...p.pawer} href={site.pawerRunUrl || undefined} linkLabel={p.visit} logo="/clients/pawer-run-logo.png" logoAlt={p.pawer.logoAlt} logoOscuro tone="yellow" file="pawer-run.html" />
            <Tarjeta {...p.tracker} linkLabel={p.visit} logo="/clients/koa-logo.png" logoAlt={p.tracker.logoAlt} tone="blue" file="tracker.html" />
          </>
        )}
        <Tarjeta
          {...p.dopta}
          href={site.doptaUrl || undefined}
          linkLabel={p.visit}
          logo={site.doptaLogo || undefined}
          logoAlt={`Logo ${p.dopta.title}`}
          codeHref={site.doptaRepoUrl}
          codeLabel={dict.tools.code}
          tone="green"
          file="dopta.html"
        />
      </div>
      {children}
    </Section>
  );
}
