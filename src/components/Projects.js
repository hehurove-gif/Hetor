import Image from 'next/image';
import Section from '@/components/Section';
import { site } from '@/site.config';

function Logo({ src, alt, href, initial, oscuro }) {
  const caja = 'h-14 w-14 shrink-0 rounded-xl border-2 border-outline';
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
function Tarjeta({ tag, title, text, stack, href, linkLabel, logo, logoAlt, logoOscuro, accent = 'var(--cyan)' }) {
  return (
    <article className="sticker sticker-hover relative flex min-w-0 flex-col overflow-hidden rounded-2xl bg-surface p-6 pt-8">
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-2.5 border-b-2 border-outline" style={{ background: accent }} />
      <div className="flex items-center gap-4">
        <Logo src={logo} alt={logoAlt} href={href} initial={title.charAt(0)} oscuro={logoOscuro} />
        <div className="min-w-0">
          <p className="font-mono text-xs font-medium text-violet">{tag}</p>
          <h3 className="mt-1 break-words text-2xl font-semibold">{title}</h3>
        </div>
      </div>
      <p className="mt-4 text-muted">{text}</p>
      {stack && stack.length > 0 && (
        <ul className="mt-5 flex flex-wrap gap-2">
          {stack.map((t) => (
            <li key={t} className="rounded-md border-2 border-line px-2 py-0.5 font-mono text-xs text-muted">
              {t}
            </li>
          ))}
        </ul>
      )}
      {href && (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex w-fit items-center gap-1 text-sm font-medium text-cyan hover:underline"
        >
          {linkLabel} <span aria-hidden="true">↗</span>
        </a>
      )}
    </article>
  );
}

export default function Projects({ dict, children }) {
  const p = dict.projects;
  return (
    <Section id="projects" eyebrow={p.eyebrow} title={p.title}>
      <div className="grid gap-5 md:grid-cols-2">
        {site.showKOA && (
          <Tarjeta {...p.koa} href={site.koaUrl} linkLabel={p.visit} logo="/clients/koa-logo.png" logoAlt={p.koa.logoAlt} accent="var(--brand)" />
        )}
        {site.xhockUrl && <Tarjeta {...p.xhock} href={site.xhockUrl} linkLabel={p.visit} logo="/clients/koa-xhock-logo.png" logoAlt={p.xhock.logoAlt} logoOscuro accent="#3e8fa6" />}
        <Tarjeta
          {...p.dopta}
          href={site.doptaUrl || undefined}
          linkLabel={p.visit}
          logo={site.doptaLogo || undefined}
          logoAlt={`Logo ${p.dopta.title}`}
          accent="var(--gold)"
        />
      </div>
      {children}
    </Section>
  );
}
