import Section from '@/components/Section';

export default function Process({ dict }) {
  const p = dict.process;
  return (
    <Section id="process" title={p.title}>
      <ol className="list-decimal space-y-6 pl-6 marker:font-bold marker:text-accent">
        {p.steps.map((s) => (
          <li key={s.title} className="aparece pl-2">
            <h3 className="text-xl">{s.title}</h3>
            <p className="mt-1 max-w-[60ch] text-muted">{s.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
