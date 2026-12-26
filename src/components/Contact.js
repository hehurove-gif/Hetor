export default function Contact({ dict, whatsapp }) {
  const c = dict.contact;
  return (
    <section id="contact" className="bg-accent text-on-accent">
      <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8">
        <h2 className="text-4xl sm:text-5xl">{c.title}</h2>
        <p className="mt-4 max-w-xl text-lg">{c.text}</p>
        {whatsapp && (
          <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex rounded-md bg-bg px-5 py-2.5 font-semibold text-fg">
            {dict.cta.whatsapp}
          </a>
        )}
      </div>
    </section>
  );
}
