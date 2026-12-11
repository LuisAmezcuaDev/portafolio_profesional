import Link from "next/link";
import "./globals.css";

/** 404 para rutas fuera de /es y /en (por ejemplo, archivos inexistentes). */
export default function GlobalNotFound() {
  return (
    <html lang="es">
      <body className="flex min-h-svh items-center justify-center bg-ink p-6 font-sans text-muted">
        <main className="text-center">
          <p className="text-sm font-semibold tracking-[0.2em] text-accent">404</p>
          <h1 className="mt-3 text-3xl font-bold text-ice">Página no encontrada</h1>
          <p className="mt-3">Page not found</p>
          <Link
            href="/es"
            className="mt-8 inline-flex h-11 items-center rounded-full bg-accent px-6 text-sm font-semibold text-ink hover:bg-[#ff3345]"
          >
            amevar.com
          </Link>
        </main>
      </body>
    </html>
  );
}
