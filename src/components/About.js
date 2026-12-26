import Section from '@/components/Section';

export default function About({ dict }) {
  const a = dict.about;
  return (
    <Section id="about" title={a.title}>
      <div className="max-w-[65ch] space-y-4 text-lg">
        {a.paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
    </Section>
  );
}
