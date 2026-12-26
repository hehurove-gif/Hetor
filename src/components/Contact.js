export default function Contact({ dict, whatsapp }) {
  const c = dict.contact;
  return (
    <section id="contact" className="bg-accent text-on-accent">
      <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8">
        <h2 className="text-4xl sm:text-5xl">{c.title}</h2>
        <p className="mt-4 max-w-xl text-lg">{c.text}</p>
        {whatsapp && (
          <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="btn-brand btn-wa mt-8 inline-flex items-center gap-2 px-5 py-2.5 font-semibold">
            <img src="/icons/whatsapp.svg" alt="" width={18} height={18} className="h-[18px] w-[18px]" />
            {dict.cta.whatsapp}
          </a>
        )}
      </div>
    </section>
  );
}
