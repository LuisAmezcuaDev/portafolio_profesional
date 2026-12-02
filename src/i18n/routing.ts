import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["es", "en"],
  defaultLocale: "es",
  // Las URLs siempre llevan prefijo: /es y /en. "/" redirige a /es.
  localePrefix: "always",
  // El español es el idioma predeterminado y el usuario elige con el selector ES | EN.
  // Así Googlebot y cualquier visitante reciben siempre la misma versión en "/".
  localeDetection: false,
  // Los hreflang se generan en los metadatos de la página (ver src/lib/seo.ts),
  // por eso se desactivan los encabezados Link automáticos para no duplicarlos.
  alternateLinks: false,
});

export type Locale = (typeof routing.locales)[number];
