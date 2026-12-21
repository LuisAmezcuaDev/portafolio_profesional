"use client";

import { useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";

interface CvChromeProps {
  /** Navbar + footer del sitio comercial. */
  siteHeader: ReactNode;
  siteFooter: ReactNode;
  /** Navbar + footer propios del CV. */
  cvHeader: ReactNode;
  cvFooter: ReactNode;
  children: ReactNode;
}

const CV_PATH = /^\/(es\/cv|en\/resume|en\/cv)\/?$/;

/**
 * Decide qué barra lleva la página: la comercial o la del CV.
 *
 * Se hace en el cliente para no volver dinámico el layout (con headers()
 * se perdería la generación estática de todo el sitio). La ruta del CV se
 * genera estática como /es/cv, así que el HTML inicial ya trae la barra del
 * CV; en cv.amevar.com la URL pública es "/" y por eso también se revisa el
 * dominio, para que al hidratar no cambie a la barra comercial.
 */
export function CvChrome({ siteHeader, siteFooter, cvHeader, cvFooter, children }: CvChromeProps) {
  const pathname = usePathname();
  const [isCvHost] = useState(
    () => typeof window !== "undefined" && window.location.hostname === "cv.amevar.com",
  );
  const isCv = isCvHost || CV_PATH.test(pathname ?? "");

  return (
    <>
      {isCv ? cvHeader : siteHeader}
      <main id="main" tabIndex={-1} className="outline-none">
        {children}
      </main>
      {isCv ? cvFooter : siteFooter}
    </>
  );
}
