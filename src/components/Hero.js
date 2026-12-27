import Image from 'next/image';
import Link from 'next/link';
import Cta from '@/components/Cta';
import NavIcon from '@/components/NavIcon';

export default function Hero({ dict, lang, whatsapp }) {
  const h = dict.hero;
  return (
    <section className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-5 py-8 [@media(max-height:620px)]:py-3 sm:px-8 sm:py-24 md:flex-row md:items-center md:justify-between">
      <div className="min-w-0 max-w-3xl">
        <Link href={`/${lang}/tools`} className="mb-4 [@media(max-height:620px)]:mb-2 hidden xl:inline-flex min-h-11 items-center gap-2 rounded-md border border-accent px-3 text-sm font-bold text-accent transition-colors hover:bg-accent hover:text-on-accent">
          <NavIcon name="tools" size={16} />
          {h.toolsLink}
          <span aria-hidden="true">→</span>
        </Link>
        <div className="hero-in">
          <h1 className="break-words text-5xl leading-[1.05] sm:text-7xl [@media(max-height:620px)]:text-4xl">{h.title}</h1>
          <p className="mt-4 max-w-[60ch] text-lg sm:mt-6 sm:text-xl text-muted">{h.subtitle}</p>
          <div className="mt-6 flex flex-wrap sm:mt-8 items-center gap-3">
            <Cta href={whatsapp} icon label={dict.cta.whatsapp} hint={dict.cta.missing} />
            <a href="#projects" className="btn-outline inline-flex min-h-11 items-center justify-center whitespace-nowrap px-5 py-2.5 font-semibold">
              {dict.cta.projects}
            </a>
          </div>
        </div>
      </div>
      <Image
        src="/profile/hetor-dibujo.png"
        alt={h.photoAlt}
        width={256}
        height={256}
        priority
        className="hero-photo aspect-square w-28 shrink-0 rounded-lg border border-line bg-white object-cover md:w-64"
      />
    </section>
  );
}
