import NavIcon from '@/components/NavIcon';
import SocialIcon from '@/components/SocialIcon';
import CookiesButton from '@/components/CookiesButton';
import { site } from '@/site.config';
import { whatsappLink } from '@/lib/whatsapp';

const SECCIONES = ['services', 'projects', 'about', 'packages', 'faq'];

export default function Footer({ dict, lang }) {
  const f = dict.footer;
  const wa = whatsappLink(site.whatsapp, dict.whatsappMessage);
  const redes = [
    wa && { label: 'WhatsApp', icon: 'whatsapp', href: wa },
    site.instagram && { label: 'Instagram', icon: 'instagram', href: site.instagram },
    site.x && { label: 'X', icon: 'x', href: site.x },
    site.linkedin && { label: 'LinkedIn', icon: 'linkedin', href: site.linkedin },
    site.github && { label: 'GitHub', icon: 'github', href: `https://github.com/${site.github}` },
    site.email && { label: site.email, href: `mailto:${site.email}` },
  ].filter(Boolean);

  return (
    <footer className="border-t border-line">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-[2fr_1fr_1fr]">
        <div className="min-w-0">
          <p className="text-2xl font-bold">{site.name}</p>
          <p className="mt-2 max-w-xs text-muted">{f.tagline}</p>
          <p className="mt-2 max-w-xs text-muted">{f.blurb}</p>
        </div>
        <nav aria-label={f.nav}>
          <ul>
            {[...SECCIONES.map((id) => [id, `/${lang}#${id}`]), ['tools', `/${lang}/tools`]].map(([id, href]) => (
              <li key={id}>
                <a href={href} className="flex min-h-11 items-center gap-3 hover:text-accent">
                  <NavIcon name={id} />
                  {dict.nav[id]}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="min-w-0">
          <p className="text-lg font-bold">{f.social}</p>
          <ul className="mt-3 space-y-2">
            {redes.map((r) => (
              <li key={r.label}>
                <a href={r.href} target="_blank" rel="noopener noreferrer" className="group flex min-h-11 min-w-0 items-center gap-3 text-muted transition-colors hover:text-fg">
                  {r.icon && (
                    <span className="ficha-red">
                      <SocialIcon name={r.icon} />
                    </span>
                  )}
                  <span className="break-all">{r.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="mx-auto w-full max-w-6xl px-5 pb-8 text-sm text-muted sm:px-8">
        © {new Date().getFullYear()} {site.name}. {f.rights}
        {site.gaId && <CookiesButton label={dict.cookies.change} />}
      </p>
    </footer>
  );
}
