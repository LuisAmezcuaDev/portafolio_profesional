import createMiddleware from "next-intl/middleware";
import { NextRequest, NextResponse } from "next/server";
import { routing } from "./i18n/routing";

// Next.js 16 renombró "middleware.ts" a "proxy.ts". La función es la misma:
// redirige "/" a "/es" y valida el prefijo de idioma en cada ruta.
const intlMiddleware = createMiddleware(routing);

const CV_HOST = "cv.amevar.com";
const SITE_HOSTS = new Set(["amevar.com", "www.amevar.com"]);

/**
 * Reescribe a la ruta interna del CV sin cambiar la URL pública.
 * Es directo (sin pasar por el middleware de idiomas) porque para /es/cv
 * next-intl no genera reescritura —la URL pública y la interna coinciden— y
 * Next terminaría sirviendo la ruta original ("/" o "/es", el sitio comercial).
 */
function rewriteTo(request: NextRequest, pathname: string, locale: string) {
  const headers = new Headers(request.headers);
  headers.set("x-next-intl-locale", locale);
  return NextResponse.rewrite(new URL(pathname, request.url), { request: { headers } });
}

/**
 * Un solo proyecto, dos dominios:
 * - amevar.com sirve el sitio comercial (y /es/cv redirige al subdominio).
 * - cv.amevar.com sirve solo el CV: "/" → /es/cv, "/en" → /en/resume.
 *   Cualquier ruta de ventas en el subdominio regresa al inicio del CV.
 * En local (localhost) no aplica ninguna regla de dominio: /es/cv se prueba directo.
 */
export default function proxy(request: NextRequest) {
  const host = request.headers.get("host")?.split(":")[0]?.toLowerCase();
  const { pathname } = request.nextUrl;

  if (host === CV_HOST) {
    if (pathname === "/" || pathname === "/es") return rewriteTo(request, "/es/cv", "es");
    if (pathname === "/en") return rewriteTo(request, "/en/cv", "en");
    if (pathname === "/es/cv") return NextResponse.redirect(new URL("/", request.url));
    if (pathname === "/en/cv") return NextResponse.redirect(new URL("/en", request.url));
    // La imagen Open Graph del CV vive bajo /{locale}/opengraph-image.
    if (/^\/(es|en)\/opengraph-image(\/.*)?$/.test(pathname)) return intlMiddleware(request);
    if (pathname === "/en/resume") return intlMiddleware(request);
    return NextResponse.redirect(new URL("/", request.url));
  }

  if (host && SITE_HOSTS.has(host)) {
    if (pathname === "/es/cv") return NextResponse.redirect(`https://${CV_HOST}/`);
    if (pathname === "/en/resume" || pathname === "/en/cv") {
      return NextResponse.redirect(`https://${CV_HOST}/en`);
    }
  }

  return intlMiddleware(request);
}

export const config = {
  // Excluye API, archivos internos de Next, Vercel y cualquier archivo con extensión
  // (sitemap.xml, robots.txt, imágenes, manifest, etc.) y el icono generado /apple-icon.
  matcher: "/((?!api|_next|_vercel|apple-icon|.*\\..*).*)",
};
