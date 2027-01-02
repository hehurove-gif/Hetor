/* Configuración central del sitio. Lo que cambia con frecuencia vive aquí. */
export const site = {
  name: 'Hetor',
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.NODE_ENV === 'development' ? 'http://localhost:3000' : 'https://hetor.dev'),

  // Idiomas. Para agregar uno: añade el código aquí y crea src/dictionaries/<codigo>.json
  locales: ['es', 'en'],
  defaultLocale: 'es', // si el navegador no manda idioma
  fallbackLocale: 'en', // si manda un idioma que no soportamos (p. ej. alemán)

  // Tu WhatsApp: solo dígitos con código de país (México: 52 + 10 dígitos). Escríbelo aquí entre comillas.
  // (También se puede definir NEXT_PUBLIC_WHATSAPP en .env.local; si está, tiene prioridad.)
  // Ojo: este archivo se sube a Git, así que el número quedará en el repositorio.
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP || '527204558369', // número personal por ahora; luego se cambiará

  // Redes y contacto del pie de página. Los que estén vacíos NO se muestran.
  instagram: 'https://www.instagram.com/hetor1709/', // URL completa
  x: 'https://x.com/HectorH30774339', // URL completa
  linkedin: 'https://www.linkedin.com/in/romero-velazquez-h-6939a73b1/', // URL completa
  email: '',     // ej.: hola@hetor.dev

  // Google Analytics 4. Solo carga en el sitio publicado y si la persona acepta. Vacío = desactivado.
  gaId: 'G-WCFWL2RS8S',

  github: 'hehurove-gif', // usuario cuya lista de repos se muestra en la demo en vivo
  githubRevalidateSeconds: 3600, // (solo aplica si algún día vuelves a un servidor; en sitio estático la lista se actualiza en cada despliegue)

  // Tipo de cada repositorio en la lista de GitHub. Son comerciales los que empiezan con "koa"
  // y los de `reposComerciales`; los de `reposSkill` son skills; los de `reposHackathon` salieron de un
  // hackathon y los de `reposCodelab`, de una práctica en una conferencia; todo lo demás es código abierto.
  reposComerciales: ['pawer-run-koa', 'Quimica-Organica'],
  reposSkill: ['Anti-AI-Slop', '20-Visual-Effects', 'Webs-on-Cloudflare', 'Profile-Skill'],
  reposHackathon: ['Dumroo-Hackaton-Clinica', 'Pey-Points-React'],
  reposCodelab: ['Google-Maps-GDG-Devin'],

  // Proyectos KOA: ponlo en false para ocultarlos todos (por ejemplo mientras KOA confirma el permiso).
  showKOA: true,
  koaUrl: 'https://esports.koa-hub.com/',
  xhockUrl: 'https://koa-hub.com/tickets/', // venta de boletos XHOCK (en refactorización)
  koaHubUrl: 'https://koa-hub.com/',
  wellnessUrl: 'https://koa-hub.com/wellness/',
  pawerRunUrl: '', // pon aquí su URL pública cuando esté lista y aparecerá "Ver sitio"

  // DOPTA / PETCA (versión web, terminada). En Render.
  doptaUrl: 'https://petca-cecyt-9.onrender.com/',
  doptaRepoUrl: 'https://github.com/Hetor1709/PETCA-CECYT-9',
  doptaLogo: '/clients/dopta-logo.svg',

  // Herramientas públicas y de código abierto (cada una es su propio repo y Worker).
  // `path` es su ruta en hetor.dev/tools/<herramienta> (la declara el wrangler.jsonc de cada repo);
  // `url` es su dirección workers.dev, que se usa si `toolsEnabled` es false.
  toolsEnabled: true,
  tools: [
    { id: 'bracket', path: '/tools/bracket/', url: 'https://bracket-generator.hehurove.workers.dev/', repo: 'Bracket-Generator' },
    { id: 'qr', path: '/tools/qr/', url: 'https://qr.hehurove.workers.dev/', repo: 'QR' },
    { id: 'svg', path: '/tools/svg/', url: 'https://svg-converter.hehurove.workers.dev/', repo: 'SVG-Converter' },
    { id: 'markdown', path: '/tools/markdown/', url: 'https://markdown-md-converter.hehurove.workers.dev/', repo: 'MarkDown-MD-Converter' },
    { id: 'brickout', path: '/tools/brick-out/', url: 'https://brick-out.hehurove.workers.dev/', repo: 'Brick-Out' },
    { id: 'integral', path: '/tools/integral/', url: 'https://integral.hehurove.workers.dev/', repo: 'Integral' },
    { id: 'plantilla', path: '/tools/plantilla-administracion/', url: 'https://plantilla-administracion.hehurove.workers.dev/', repo: 'plantilla-administracion' },
    // live: false muestra "Próximamente" y oculta el enlace de apertura. Cambia a true cuando el Worker ya sirva la app.
    { id: 'palette', path: '/tools/palette/', url: 'https://image-to-palette.hehurove.workers.dev/', repo: 'Image-to-palette', live: false },
  ],
};
