import Section from '@/components/Section';

export default function Services({ dict }) {
  const s = dict.services;
  return (
    <Section id="services" title={s.title}>
      <dl className="divide-y divide-line">
        {s.items.map((it) => (
          <div key={it.n} className="aparece grid gap-2 py-5 first:pt-0 sm:grid-cols-[1fr_1.6fr] sm:gap-6">
            <dt className="text-xl font-bold">{it.title}</dt>
            <dd className="text-muted">{it.text}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
