import type { ReactNode } from "react";

/**
 * Layout raíz de paso. El documento <html lang> real se genera en src/app/[locale]/layout.tsx
 * para que el atributo lang cambie según el idioma.
 */
export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
