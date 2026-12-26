import Section from '@/components/Section';

// Un icono por paso, en el mismo orden que el diccionario (igual en todos los idiomas).
const ICONOS = ['platica', 'propuesta', 'construyo', 'publico'];

export default function Process({ dict }) {
  const p = dict.process;
  return (
    <Section id="process" title={p.title}>
      <ol className="space-y-6">
        {p.steps.map((s, i) => (
          <li key={s.title} className="aparece flex items-start gap-4">
            <img src={`/icons/${ICONOS[i]}.svg`} alt="" width={48} height={48} className="h-12 w-12 shrink-0" />
            <div className="min-w-0">
              <h3 className="text-xl">
                <span className="text-accent">{i + 1}.</span> {s.title}
              </h3>
              <p className="mt-1 max-w-[60ch] text-muted">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
