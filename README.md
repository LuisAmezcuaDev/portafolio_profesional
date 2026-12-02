# AMEVAR · amevar.com

Portafolio y sitio comercial de **Luis Antonio Amezcua Vargas**, Desarrollador Web y Consultor SEO.

Stack: Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · next-intl 4 · Lucide React · next/font · next/image.

## Requisitos

- Node.js 20.9 o superior (probado con Node 22).
- npm 10 o superior.

## Comandos

```bash
npm install        # Instalar dependencias
npm run dev        # Desarrollo en http://localhost:3000 (redirige a /es)
npm run build      # Compilación de producción
npm run start      # Servir la compilación de producción
npm run lint       # ESLint
npm run typecheck  # Verificación de TypeScript
```

## Datos que debes completar

Todo está en **`src/config/site.ts`**. Los campos vacíos no se publican: el sitio oculta cada enlace sin valor para que nunca haya enlaces rotos.

| Campo | Ejemplo | Dónde aparece |
|---|---|---|
| `contact.email` | `contacto@amevar.com` | Tarjeta de contacto, footer, JSON-LD |
| `contact.whatsappNumber` | `52` + 10 dígitos, sin espacios | Todos los botones de WhatsApp |
| `social.linkedin` | `https://www.linkedin.com/in/usuario` | Contacto, footer, `sameAs` |
| `social.github` | `https://github.com/usuario` | Contacto, footer, `sameAs` |

Mientras `whatsappNumber` esté vacío, los botones "Contactar por WhatsApp", "Solicitar cotización", etc. llevan a la sección `#contact` en lugar de abrir WhatsApp.

Los mensajes predefinidos de WhatsApp se editan en `messages/es.json` y `messages/en.json` (claves `whatsappMessage`). Cada servicio tiene su propio mensaje.

### Capturas de proyectos

En `src/config/content.ts`, cada proyecto tiene `image: null` y `demoUrl: null`. Para publicar una captura real:

1. Guarda la imagen en `public/images/projects/` (WebP o AVIF, idealmente 1600 × 700 px).
2. Cambia `image` a `{ src: "/images/projects/archivo.webp", width: 1600, height: 700 }`.
3. Si hay demo pública, agrega la URL en `demoUrl` y aparecerá el enlace "Ver demostración".

## Estructura

```text
messages/              Diccionarios es.json y en.json (todo el texto del sitio)
src/
  app/
    [locale]/          layout (html lang), page, not-found, opengraph-image
    sitemap.ts         sitemap.xml con hreflang
    robots.ts          robots.txt
    manifest.ts        Web manifest
    icon.svg           Favicon
    apple-icon.tsx     Icono para iOS
  components/
    layout/            Navbar, Footer, MobileMenu, LocaleSwitcher, Logo
    sections/          Hero, About, Services, Projects, TechStack, Contact
    seo/JsonLd.tsx     Datos estructurados Schema.org
    ui/                Button, Badge, BentoCard, SectionHeading, iconos de marca
  config/
    site.ts            Datos personales, contacto y redes
    navigation.ts      Orden del menú
    content.ts         Estructura de servicios, proyectos y stack
  i18n/                routing.ts, request.ts (next-intl)
  lib/                 utils.ts (WhatsApp, enlaces), seo.ts (metadatos)
  types/               Tipos y tipado estricto de traducciones
  proxy.ts             Redirección por idioma (antes "middleware.ts")
```

## Decisiones técnicas

- **`proxy.ts` en lugar de `middleware.ts`**: Next.js 16 renombró el archivo. La función es la misma.
- **Sin Framer Motion**: las animaciones (pulso del badge, aparición al hacer scroll) son CSS puro, respetan `prefers-reduced-motion` y no agregan JavaScript.
- **Solo 2 Client Components**: `MobileMenu` y `LocaleSwitcher`. Todo lo demás es Server Component y se genera como HTML estático (`/es` y `/en`).
- **Español predeterminado sin autodetección**: `/` siempre redirige a `/es`, así Google y los visitantes reciben la misma versión. El inglés se elige con el selector.
- **El selector ES | EN conserva la sección** visible (por ejemplo `/es#projects` → `/en#projects`) y funciona como enlace normal sin JavaScript.
- **Iconos de LinkedIn y GitHub**: Lucide 1.x eliminó los logotipos de marcas, así que se incluyen como SVG de Simple Icons (CC0).
- **Schema.org**: `WebSite` + `ProfilePage` + `Person` con los servicios como `makesOffer`. No se usa `ProfessionalService` porque es un subtipo de `LocalBusiness` y exige dirección física; AMEVAR es una marca personal 100% remota. No hay reseñas ni calificaciones.
- **Imagen Open Graph** generada por idioma con `next/og`, sin archivos pesados.

## SEO incluido

- Title y meta description por idioma.
- Canonical por idioma y `hreflang` es, en y x-default (→ /es).
- Open Graph y Twitter Cards con imagen 1200 × 630 por idioma.
- `sitemap.xml` con alternativas lingüísticas y `robots.txt`.
- Un solo H1 por página y H2/H3 por sección.
- Favicon SVG, apple-touch-icon y web manifest.

## Despliegue en Vercel

1. Sube el proyecto a un repositorio de GitHub.
2. En [vercel.com](https://vercel.com) elige **Add New → Project** e importa el repositorio. Vercel detecta Next.js automáticamente; no hay variables de entorno obligatorias.
3. Despliega.
4. En **Settings → Domains** agrega `amevar.com` y `www.amevar.com`, configura los DNS que indica Vercel y define `amevar.com` como dominio principal (www redirige a él).
5. Da de alta el dominio en Google Search Console y envía `https://amevar.com/sitemap.xml`.

Si el dominio final cambia, actualiza `url` y `domain` en `src/config/site.ts`.
