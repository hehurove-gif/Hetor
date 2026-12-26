import Image from 'next/image';
import Cta from '@/components/Cta';

export default function Hero({ dict, whatsapp }) {
  const h = dict.hero;
  return (
    <section className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-5 py-16 sm:px-8 sm:py-24 md:flex-row md:items-center md:justify-between">
      <div className="hero-in min-w-0 max-w-3xl">
        <h1 className="break-words text-5xl leading-[1.05] sm:text-7xl">{h.title}</h1>
        <p className="mt-6 max-w-[60ch] text-xl text-muted">{h.subtitle}</p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Cta href={whatsapp} label={dict.cta.whatsapp} hint={dict.cta.missing} />
          <a href="#projects" className="btn-outline inline-flex items-center justify-center whitespace-nowrap px-5 py-2.5 font-semibold">
            {dict.cta.projects}
          </a>
        </div>
        <p className="mt-8 max-w-[60ch] text-sm text-muted">{h.stackLabel} {h.stack.join(', ')}.</p>
      </div>
      <Image
        src="/profile/chingadera.png"
        alt={h.photoAlt}
        width={256}
        height={256}
        priority
        className="hero-photo order-first aspect-square w-40 shrink-0 rounded-lg border border-line bg-white object-cover md:order-none md:w-64"
      />
    </section>
  );
}
