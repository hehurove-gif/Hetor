import Section from '@/components/Section';

// Un icono por servicio, según su número en el diccionario (igual en todos los idiomas).
const ICONOS = { '01': 'rapido', '02': 'conexion', '03': 'datos', '04': 'chatbot' };

export default function Services({ dict }) {
  const s = dict.services;
  return (
    <Section id="services" title={s.title}>
      <dl className="divide-y divide-line">
        {s.items.map((it) => (
          <div key={it.n} className="aparece grid gap-2 py-5 first:pt-0 sm:grid-cols-[1fr_1.6fr] sm:gap-6">
            <dt className="flex items-start gap-4 text-xl font-bold">
              <img src={`/icons/${ICONOS[it.n]}.svg`} alt="" width={48} height={48} className="h-12 w-12 shrink-0" />
              <span className="min-w-0 self-center">{it.title}</span>
            </dt>
            <dd className="text-muted">{it.text}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
