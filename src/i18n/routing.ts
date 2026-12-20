import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["es", "en"],
  defaultLocale: "es",
  // Las URLs siempre llevan prefijo: /es y /en. "/" redirige a /es.
  localePrefix: "always",
  // El español es el idioma predeterminado y el usuario elige con el selector ES | EN.
  // Así Googlebot y cualquier visitante reciben siempre la misma versión en "/".
  localeDetection: false,
  // Los hreflang se generan en los metadatos de cada página (ver src/lib/seo.ts),
  // por eso se desactivan los encabezados Link automáticos para no duplicarlos.
  alternateLinks: false,
  // Rutas traducidas. A la izquierda, la carpeta interna en src/app/[locale];
  // a la derecha, la URL pública de cada idioma. El proxy hace la reescritura.
  // Los slugs de cada servicio y proyecto se traducen en src/config/routes.ts.
  pathnames: {
    "/": "/",
    "/services/[slug]": { es: "/servicios/[slug]", en: "/services/[slug]" },
    "/projects": { es: "/proyectos", en: "/projects" },
    "/projects/[slug]": { es: "/proyectos/[slug]", en: "/projects/[slug]" },
    "/pricing": { es: "/precios", en: "/pricing" },
    "/privacy": { es: "/aviso-de-privacidad", en: "/privacy-notice" },
    // CV profesional (cv.amevar.com reescribe a estas rutas en src/proxy.ts).
    "/cv": { es: "/cv", en: "/resume" },
  },
});

export type Locale = (typeof routing.locales)[number];
