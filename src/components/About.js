import Image from 'next/image';
import Section from '@/components/Section';
import WindowBar from '@/components/WindowBar';

export default function About({ dict }) {
  const a = dict.about;
  return (
    <Section id="about" eyebrow={a.eyebrow} title={a.title} className="border-t border-line">
      <div className="flex flex-col gap-8 sm:flex-row sm:items-start">
        <figure className="sticker tone-pink w-40 shrink-0 bg-surface">
          <WindowBar file="yo.png" className="tone-fill" />
          <Image src="/profile/chingadera.png" alt={a.avatarAlt} width={160} height={160} className="aspect-square w-full bg-white object-cover" />
        </figure>
        <div className="min-w-0 max-w-2xl space-y-4 text-lg text-muted">
          {a.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>
    </Section>
  );
}
