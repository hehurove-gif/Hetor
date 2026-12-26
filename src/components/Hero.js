import Image from 'next/image';
import Cta from '@/components/Cta';
import WindowBar from '@/components/WindowBar';

const TONOS = ['yellow', 'blue', 'green', 'orange', 'pink'];

export default function Hero({ dict, whatsapp }) {
  const h = dict.hero;
  return (
    <div className="grid-bg border-b-2 border-line">
      <section className="mx-auto w-full max-w-6xl px-5 pb-24 pt-16 sm:px-8 sm:pt-24">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between md:gap-12">
          <div className="hero-in min-w-0 max-w-3xl">
            <p className="file-tag tone-green tone-fill">{h.eyebrow}</p>
            <h1 className="mt-5 break-words text-5xl leading-[1.02] sm:text-7xl">
              {h.title}
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-muted">{h.subtitle}</p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Cta href={whatsapp} label={dict.cta.whatsapp} hint={dict.cta.missing} />
              <a
                href="#projects"
                className="btn-outline inline-flex items-center justify-center whitespace-nowrap px-5 py-2.5 text-sm font-semibold"
              >
                {dict.cta.projects}
              </a>
            </div>
          </div>

          <figure className="hero-photo sticker tone-yellow order-first w-40 shrink-0 bg-surface md:order-none md:w-56">
            <WindowBar file="hetor.png" className="tone-fill" />
            <Image
              src="/profile/chingadera.png"
              alt={h.photoAlt}
              width={224}
              height={224}
              priority
              className="aspect-square w-full bg-white object-cover"
            />
          </figure>
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-2">
          <span className="mr-1 font-mono text-xs text-muted">{h.stackLabel}</span>
          {h.stack.map((t, i) => (
            <span key={t} className={`tone-${TONOS[i % TONOS.length]} tone-fill border-2 border-edge px-2.5 py-1 font-mono text-xs font-medium`}>
              {t}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}
