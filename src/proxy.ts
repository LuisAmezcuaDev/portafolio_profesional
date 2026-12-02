import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

// Next.js 16 renombró "middleware.ts" a "proxy.ts". La función es la misma:
// redirige "/" a "/es" y valida el prefijo de idioma en cada ruta.
export default createMiddleware(routing);

export const config = {
  // Excluye API, archivos internos de Next, Vercel y cualquier archivo con extensión
  // (sitemap.xml, robots.txt, imágenes, manifest, etc.) y el icono generado /apple-icon.
  matcher: "/((?!api|_next|_vercel|apple-icon|.*\\..*).*)",
};
