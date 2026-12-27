/* Botón de llamada a la acción hacia WhatsApp.
   - Con número configurado: enlace real.
   - Sin número: en desarrollo se muestra deshabilitado y compacto (la explicación va en el tooltip);
     en producción no se muestra nada. */
export default function Cta({ href, label, hint, variant = 'primary', glow = false, icon = false, iconOnly = false }) {
  const base =
    `inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-semibold ${iconOnly ? 'h-11 w-11' : 'min-h-11 px-5 py-2.5'}`;
  const styles =
    variant === 'primary'
      ? `btn-brand btn-wa ${glow ? 'btn-glow' : ''}`
      : 'btn-outline';

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" aria-label={iconOnly ? label : undefined} className={`${base} ${styles}`}>
        {icon && <img src="/icons/whatsapp.svg" alt="" width={18} height={18} className="h-[18px] w-[18px]" />}
        {!iconOnly && label}
      </a>
    );
  }
  if (process.env.NODE_ENV === 'development') {
    return (
      <span
        aria-disabled="true"
        title={hint}
        className={`${base} cursor-not-allowed border border-dashed border-line text-muted`}
      >
        {label}
        <span aria-hidden="true" className="font-mono text-xs text-accent">⚠ dev</span>
      </span>
    );
  }
  return null;
}
