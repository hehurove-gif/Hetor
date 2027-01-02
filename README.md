# Hetor · [hetor.dev](https://hetor.dev)

Sitio personal bilingüe (español e inglés) hecho con Next.js 16 y Tailwind CSS 4. Incluye portafolio, clientes y proyectos, una demo de repositorios de GitHub y el catálogo de herramientas públicas en `/{lang}/tools`.

## Herramientas públicas

La página `/es/tools` (y `/en/tools`) presenta herramientas gratuitas y de código abierto: generador de QR, conversor de imagen a SVG, generador de brackets, imagen a paleta de colores, documentos a Markdown, Brick Out, calculadora de integrales y plantilla de administración. Las fichas se mantienen en `src/dictionaries/es.json` y `src/dictionaries/en.json`; las herramientas enlazadas viven en repositorios separados.

## Qué necesitas instalar

- **Node.js 20 o más nuevo** (revisa con `node -v`). Descárgalo en https://nodejs.org (versión LTS). `npm` viene incluido.
- Un editor, por ejemplo VS Code.

No hay que instalar Next.js ni Tailwind por separado: `npm install` los trae.

## Primer arranque

```bash
npm install
cp .env.example .env.local     # en Windows PowerShell: copy .env.example .env.local
# opcional: define NEXT_PUBLIC_WHATSAPP para cambiar el contacto predeterminado
npm run dev
```

Abre http://localhost:3000. Te redirige a /es o /en según el idioma de tu navegador.

- `NEXT_PUBLIC_WHATSAPP` es opcional; si no se define, se usa el contacto predeterminado de `src/site.config.js`.
- Después de cambiar `.env.local`, reinicia `npm run dev`.

## Dónde se edita cada cosa

| Qué | Dónde |
|---|---|
| Nombre, idiomas, usuario de GitHub, interruptor del caso KOA | `src/site.config.js` |
| Todos los textos (español e inglés) | `src/dictionaries/es.json` y `en.json` |
| Colores, tipografía y estilo | `src/app/globals.css` (variables de color para claro y oscuro, botones, enlaces y animaciones) |
| Foto de perfil y logos de clientes | `public/profile/` y `public/clients/` (los archivos de `public/` se sirven tal cual) |
| Orden de las secciones | `src/app/[lang]/page.js` |
| Detección de idioma | `public/index.html` |

Para agregar un idioma: añade el código en `locales` de `site.config.js`, crea `src/dictionaries/<codigo>.json` con las mismas claves y regístralo en `src/app/[lang]/dictionaries.js`.

## Caso KOA

Las tarjetas de KOA (HUB, eSports, XHOCK, Wellness, Pawer Run y Players Tracking) se controlan con `showKOA` en `src/site.config.js`. Ponlo en `false` si todavía no tienes la confirmación de KOA para mostrarlo.

## Demo de GitHub: cuándo se actualiza

La lista de repositorios del inicio (nombre, descripción, lenguaje, estrellas y fecha) **no se consulta cuando alguien visita la página**. Se pide a la API de GitHub al compilar y queda escrita en el HTML.

| Qué haces | ¿Se actualiza el sitio? |
|---|---|
| Commit o merge a `main` de **Hetor** | Sí, cuando Cloudflare termina de compilar y desplegar |
| Cambiar la descripción de un repo en GitHub | No. No es un commit y no lanza ninguna compilación |
| Commit en otro repositorio | No |
| Esperar | No. No hay actualización programada |

`githubRevalidateSeconds` (en `src/site.config.js`) **no** refresca el sitio publicado: con `output: 'export'` no hay servidor que vuelva a generar la página.

**Para forzar la actualización** (después de editar descripciones), lanza un despliegue:

```bash
git switch main && git pull
git commit --allow-empty -m "Actualiza lista de repos"
git push
```

**Si desplegaste y sigue igual:**

- Revisa que la descripción esté en el campo **About** del repo (no en su README) y que el repo sea público. Los forks y los archivados no se listan.
- Si la tarjeta no aparece a la vista, búscala en las otras páginas de la lista (6 por página, ordenadas por último push).
- Si la compilación guarda caché (`.next/cache`), puede reutilizar una respuesta de GitHub de hace menos de una hora. Vuelve a desplegar pasado ese tiempo o limpia la caché de compilación en Cloudflare.
- Si en vez de la lista sale un mensaje de error, GitHub rechazó la consulta (suele ser el límite sin token). Define `GITHUB_READ_TOKEN` como se explica abajo.

## Producción (sitio estático)

```bash
npm run build
```

Genera la carpeta `out/`: HTML, CSS y JS listos para subir a cualquier hosting (no necesita Node en el servidor).

- **Idioma:** `public/index.html` decide a dónde mandar a quien entra a `/` (idioma guardado → idioma del navegador → español; si no hay coincidencia, inglés). El selector de idioma guarda la elección en el navegador.
- **GitHub demo:** la lista se genera al compilar, así que se actualiza en cada despliegue.
- **Dominio:** `wrangler.jsonc` declara `hetor.dev` como Custom Domain. En el build de producción la URL por defecto es `https://hetor.dev`; `NEXT_PUBLIC_SITE_URL` solo hace falta para usar otra (si ya existe en el panel con otro valor, tiene prioridad).
- **Cloudflare Pages:** conecta el repositorio de GitHub; Build command `npm run build`, Build output directory `out`. Cada `git push` publica solo. `public/_headers` declara el tipo de la imagen de vista previa.
- **Cloudflare Workers (como está publicado):** `wrangler.jsonc` define el nombre, la carpeta `out` y los registros (observability). Con él, Deploy command = `npx wrangler deploy` y Preview command = `npx wrangler versions upload`.
- **GITHUB_READ_TOKEN (opcional):** en Cloudflare, Settings → Build → Variables and secrets, tipo **Secret**. Token de GitHub de solo lectura (fine-grained, repos públicos, sin permisos extra).

## Licencia

El código se publica bajo la licencia MIT (ver `LICENSE`).

La licencia **no** cubre mi foto (`public/profile/`), los logos de clientes y marcas de KOA (`public/clients/`) ni los logos de redes sociales (`assets/logo/`, `public/social/`). Pertenecen a sus respectivos dueños.
