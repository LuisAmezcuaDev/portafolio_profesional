"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface PrintButtonProps {
  children: ReactNode;
  icon?: ReactNode;
  variant?: "primary" | "secondary";
  size?: "md" | "lg";
  className?: string;
}

/**
 * Descarga el CV como PDF usando el diálogo de impresión del navegador
 * (los estilos @media print de globals.css dejan solo el contenido del CV).
 * Así el PDF siempre coincide con la página, sin archivo que se desactualice.
 */
export function PrintButton({ children, icon, variant = "primary", size = "md", className }: PrintButtonProps) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className={cn(
        "group inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-[background-color,color,border-color,transform] duration-200 active:scale-[0.98] focus-visible:outline-offset-4 print:hidden",
        variant === "primary"
          ? "bg-accent text-ink hover:bg-[#ff3345] active:bg-[#b70a18]"
          : "border border-white/15 bg-white/[0.03] text-ice hover:border-accent/50 hover:bg-white/[0.06]",
        size === "lg" ? "h-12 px-6 text-[0.95rem] sm:h-13 sm:px-7 sm:text-base" : "h-11 px-5 text-sm sm:text-[0.95rem]",
        className,
      )}
    >
      {icon}
      <span>{children}</span>
    </button>
  );
}
