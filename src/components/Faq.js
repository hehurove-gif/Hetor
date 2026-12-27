import Section from '@/components/Section';

export default function Faq({ dict }) {
  const f = dict.faq;
  return (
    <Section id="faq" title={f.title}>
      <div className="divide-y divide-line border-b border-line">
        {f.items.map((it) => (
          <details key={it.q} className="py-4 first:pt-0">
            <summary className="flex min-h-11 cursor-pointer items-center justify-between gap-4 text-lg font-bold">
              {it.q}
              <span className="faq-icon text-2xl text-accent transition-transform" aria-hidden="true">+</span>
            </summary>
            <p className="mt-3 max-w-[65ch] text-muted">{it.a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
