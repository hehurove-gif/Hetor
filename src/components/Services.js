import Section, { nombreArchivo } from '@/components/Section';
import WindowBar from '@/components/WindowBar';

const TONOS = ['yellow', 'orange', 'green', 'blue'];

export default function Services({ dict }) {
  const s = dict.services;
  return (
    <Section id="services" eyebrow={s.eyebrow} title={s.title}>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {s.items.map((it, i) => (
          <li key={it.n} className={`sticker sticker-hover tone-${TONOS[i % TONOS.length]} tone-fill flex flex-col`}>
            <WindowBar file={`${it.n}-${nombreArchivo(it.title, '.html')}`} />
            <div className="p-6">
              <h3 className="text-2xl leading-tight">{it.title}</h3>
              <p className="mt-3">{it.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
