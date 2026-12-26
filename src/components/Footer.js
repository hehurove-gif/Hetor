import SocialIcon from '@/components/SocialIcon';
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
          <ul className="space-y-2">
            {[...SECCIONES.map((id) => [`/${lang}#${id}`, dict.nav[id]]), [`/${lang}/tools`, dict.nav.tools]].map(([href, label]) => (
              <li key={href}>
                <a href={href} className="hover:text-accent">{label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <ul className="min-w-0 space-y-2">
          {redes.map((r) => (
            <li key={r.label}>
              <a href={r.href} target="_blank" rel="noopener noreferrer" className="group inline-flex min-w-0 items-center gap-2.5">
                {r.icon && <SocialIcon name={r.icon} />}
                <span className="link break-all group-hover:decoration-2">{r.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <p className="mx-auto w-full max-w-6xl px-5 pb-8 text-sm text-muted sm:px-8">
        © {new Date().getFullYear()} {site.name}. {f.rights} {f.made}
      </p>
    </footer>
  );
}
