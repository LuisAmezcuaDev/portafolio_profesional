import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface BentoCardProps {
  children: ReactNode;
  className?: string;
  /** Tarjeta destacada: fondo sólido y borde de acento sutil. */
  featured?: boolean;
  as?: "div" | "article" | "li";
  /** Sin hover para tarjetas puramente informativas anidadas. */
  interactive?: boolean;
}

export function BentoCard({ children, className, featured = false, as: Tag = "div", interactive = true }: BentoCardProps) {
  return (
    <Tag
      className={cn(
        "reveal relative overflow-hidden rounded-card border p-6 shadow-[inset_0_1px_0_rgb(255_255_255/0.12)] sm:p-8",
        featured ? "border-gold/30 bg-panel/80 backdrop-blur-md" : "border-white/10 bg-white/[0.04] backdrop-blur-md",
        interactive && "transition-colors duration-300 hover:border-gold/50",
        className,
      )}
    >
      {children}
    </Tag>
  );
}

/** Contenedor cuadrado para el icono de una tarjeta. */
export function CardIcon({ children, tone = "accent" }: { children: ReactNode; tone?: "accent" | "success" }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex size-11 shrink-0 items-center justify-center rounded-xl border",
        tone === "accent" ? "border-accent/20 bg-accent/10 text-accent" : "border-success/20 bg-success/10 text-success",
      )}
    >
      {children}
    </span>
  );
}
