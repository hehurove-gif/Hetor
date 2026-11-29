import Section from '@/components/Section';
import WindowBar from '@/components/WindowBar';

const TONOS = ['blue', 'yellow', 'orange', 'green'];

export default function Process({ dict }) {
  const p = dict.process;
  return (
    <Section id="process" eyebrow={p.eyebrow} title={p.title} className="border-t border-line">
      <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {p.steps.map((s, i) => (
          <li key={s.title} className={`sticker tone-${TONOS[i % TONOS.length]} bg-surface`}>
            <WindowBar file={`paso-${String(i + 1).padStart(2, '0')}.sh`} className="tone-fill" />
            <div className="p-6">
              <h3 className="text-xl">{s.title}</h3>
              <p className="mt-2 text-sm text-muted">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
