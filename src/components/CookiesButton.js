'use client';

export default function CookiesButton({ label }) {
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event('cookies:abrir'))} className="ml-3 min-h-11 hover:text-fg">
      {label}
    </button>
  );
}
