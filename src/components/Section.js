export default function Section({ id, eyebrow, title, children, className = '', as: Heading = 'h2' }) {
  return (
    <section id={id} className={`mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 ${className}`}>
      {(eyebrow || title) && (
        <header className="mb-10 max-w-2xl">
          {eyebrow && <p className="tag-badge font-mono text-sm tracking-wide">{eyebrow}</p>}
          {title && <Heading className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">{title}</Heading>}
        </header>
      )}
      {children}
    </section>
  );
}
