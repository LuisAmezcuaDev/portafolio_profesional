# AMEVAR · amevar.com

Portafolio y sitio comercial de **Luis Antonio Amezcua Vargas**, Desarrollador Web y Consultor SEO.

Stack: Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · next-intl 4 · Lucide React · next/font · next/image.

## Requisitos

- Node.js 20.9 o superior (probado con Node 22).
- npm 10 o superior.

## Comandos

```bash
npm install        # Instalar dependencias (genera package-lock.json para tu sistema)
npm run dev        # Desarrollo en http://localhost:3000 (redirige a /es)
npm run build      # Compilación de producción
npm run start      # Servir la compilación de producción
npm run lint       # ESLint
npm run typecheck  # Verificación de TypeScript
```

## Páginas del sitio

| Página | Español | Inglés |
|---|---|---|
| Inicio | `/es` | `/en` |
| Servicio: tiendas en línea | `/es/servicios/tiendas-en-linea` | `/en/services/online-stores` |
| Servicio: auditoría SEO | `/es/servicios/auditoria-seo` | `/en/services/seo-audit` |
| Servicio: aplicaciones web | `/es/servicios/aplicaciones-web` | `/en/services/web-applications` |
| Servicio: páginas web | `/es/servicios/paginas-web` | `/en/services/websites` |
| Servicio: mantenimiento | `/es/servicios/mantenimiento-web` | `/en/services/website-maintenance` |
| Precios | `/es/precios` | `/en/pricing` |
| Aviso de privacidad | `/es/aviso-de-privacidad` | `/en/privacy-notice` |
| Todos los proyectos | `/es/proyectos` | `/en/projects` |
| Proyecto (5 páginas) | `/es/proyectos/<slug>` | `/en/projects/<slug>` |

Las URLs y slugs traducidos se definen en `src/config/routes.ts`. El selector ES | EN traduce la URL completa (por ejemplo `/es/servicios/tiendas-en-linea` → `/en/services/online-stores`).

## Precios y planes mensuales

Todos los precios viven en **`src/config/pricing.ts`**:

- **Paquetes** (`packages`): landing, sitio y tienda, con días de entrega.
- **Planes mensuales** (`monthlyPlans`): Esencial, Crecimiento, Profesional y Avanzado. Cada plan define su precio y lo que incluye (`features`: cambios, artículos, páginas mejoradas, publicaciones en Google, reporte, etc.). Las tarjetas y la tabla comparativa se generan solas a partir de estos datos.
- **Plan protagonista**: `featured: true` (hoy Crecimiento).
- **Precio de lanzamiento**: `launch: { price, until }`. Al pasar la fecha, el sitio vuelve al precio normal solo, porque las páginas con precios se regeneran cada 24 horas. Para quitarlo antes, pon `launch: null`.
- **Descuentos por pagar por adelantado** (`prepayOptions`): 5% por 3 meses y 10% por 6 meses. No se acumulan con el precio de lanzamiento.
- **Bonos**: los planes de contenido (`content: true`) incluyen la auditoría SEO al pagar 3 o 6 meses; `bonusArticlesOn6Months` da artículos extra el primer mes.
- **Renovación básica** (`renewalPrice`): solo hosting, dominio y candado de seguridad desde el segundo año.

Los textos pueden usar variables: `{landing}`, `{site}`, `{store}`, `{landingDays}`, `{siteDays}`, `{storeDays}`, `{renewal}`, `{revisions}`, `{essential}`, `{growth}`, `{professional}`, `{advanced}` y `{plansFrom}`.

## Preguntas frecuentes

- Generales (inicio y precios): `messages/*.json` → `Faq.general`
- Proyectos: `Faq.projects`
- De cada servicio: `Services.items.<servicio>.faq`

Cada bloque de preguntas genera también los datos estructurados `FAQPage`.

## Contacto (sin formulario)

El sitio no tiene formulario. En la sección de Contacto hay botones por tema ("Quiero una página web", "Quiero mi diagnóstico SEO gratis", etc.) que abren WhatsApp con un mensaje distinto ya escrito, y un enlace de correo con asunto y texto listos. Los temas y mensajes se editan en `messages/*.json` → `Contact.topics`.

El WhatsApp y el correo se muestran como texto visible en el inicio (bajo los botones principales), en la franja entre "Sobre mí" y "Servicios", en los cierres de cada página, en las preguntas frecuentes, en el menú móvil y en el pie de página. Todo sale de `src/config/site.ts`.

## Aviso de privacidad

Es una base redactada conforme a la LFPDPPP (DOF 20-03-2025). **Debe revisarlo un abogado** antes de publicar. La ley pide el domicilio del responsable: agrégalo en `messages/*.json` → `Privacy.sections[0]`. Si cambias el texto, actualiza `PRIVACY_UPDATED` en `src/app/[locale]/privacy/page.tsx`.

## Datos de contacto

Están en **`src/config/site.ts`** (correo, WhatsApp, LinkedIn y GitHub). Si dejas un campo vacío, el sitio oculta ese enlace automáticamente. El número de WhatsApp actual es provisional.

Los mensajes predefinidos de WhatsApp se editan en `messages/es.json` y `messages/en.json` (claves `whatsappMessage` y `ctaWhatsapp`).

## Proyectos: pendientes y cómo actualizarlos

Todo está en **`src/config/content.ts`**:

- **`featured`**: los proyectos con `true` aparecen en la página de inicio (máximo 4). Todos aparecen en `/es/proyectos`.
- **`status`**: `"completed"` (Completo), `"prototype"` (Prototipo) o `"in-progress"` (En proceso).
- **`repository`**: mientras sea `{ type: "profile" }`, el botón lleva al perfil de GitHub. Cuando tengas la URL del repositorio, cámbialo a `{ type: "repo", url: "https://github.com/LuisAmezcuaDev/<repo>" }` y el botón dirá "Ver repositorio en GitHub". `{ type: "private" }` muestra un aviso de proyecto para cliente sin código público.
- **`screenshots`**: guarda las capturas en `public/images/projects/` (WebP o AVIF) y regístralas así:
  ```ts
  screenshots: [
    { src: "/images/projects/clima-1.webp", width: 1600, height: 900 },
    { src: "/images/projects/clima-2.webp", width: 1600, height: 900 },
  ],
  ```
  La primera captura se usa también como portada de la tarjeta.
- **`demoUrl`**: URL pública de demostración (opcional).

Para agregar un proyecto nuevo: agrégalo en `content.ts`, su slug en `routes.ts` (`projectSlugs`), su id en `ProjectId` (`src/types/index.ts`) y sus textos en `messages/es.json` y `messages/en.json` (`Projects.items`).

## Si `npm run dev` falla con "Cannot find native binding" (Windows)

Borra `node_modules`, `.next` y `package-lock.json`, y vuelve a ejecutar `npm install`. Pasa cuando el lockfile se generó en otro sistema operativo.

## Estructura

```text
messages/              Diccionarios es.json y en.json (todo el texto del sitio)
src/
  app/
    [locale]/          layout (html lang), page, not-found, opengraph-image
      services/[slug]/ Página de cada servicio
      projects/        Índice de proyectos y projects/[slug] (plantilla de proyecto)
    sitemap.ts         sitemap.xml con hreflang
    robots.ts          robots.txt
    manifest.ts        Web manifest
    icon.svg           Favicon
    apple-icon.tsx     Icono para iOS
  components/
    layout/            Navbar, Footer, MobileMenu, LocaleSwitcher, Logo
    sections/          Hero, About, Services, Projects, TechStack, Contact
    projects/          ProjectCard, ProjectCover, ProjectStatusBadge
    seo/JsonLd.tsx     Datos estructurados Schema.org
    ui/                Button, Badge, BentoCard, SectionHeading, iconos de marca
  config/
    site.ts            Datos personales, contacto y redes
    navigation.ts      Orden del menú
    content.ts         Estructura de servicios, proyectos y stack
    routes.ts          URLs y slugs traducidos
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
- **Schema.org**: `WebSite` + `ProfilePage` + `Person` en inicio; `Service` en cada servicio; `CollectionPage` en proyectos; `CreativeWork` (o `SoftwareSourceCode` cuando hay URL de repositorio) en cada proyecto; `BreadcrumbList` en todas las páginas internas. No se usa `ProfessionalService` porque es un subtipo de `LocalBusiness` y exige dirección física; AMEVAR es una marca personal 100% remota. No hay reseñas ni calificaciones.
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
