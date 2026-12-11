import type { ReactNode } from "react";
import { cn, externalLinkProps } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Abre en pestaña nueva con rel="noopener noreferrer". */
  external?: boolean;
  /** Texto para lectores de pantalla cuando el enlace abre una pestaña nueva. */
  newTabLabel?: string;
  icon?: ReactNode;
  iconPosition?: "start" | "end";
  className?: string;
}

const base =
  "group inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-[background-color,color,border-color,transform] duration-200 active:scale-[0.98] focus-visible:outline-offset-4";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-accent text-ink hover:bg-[#ff3345] active:bg-[#b70a18]",
  secondary: "border border-white/15 bg-white/[0.03] text-ice hover:border-accent/50 hover:bg-white/[0.06]",
  ghost: "text-ice hover:text-accent",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-5 text-sm sm:text-[0.95rem]",
  lg: "h-12 px-6 text-[0.95rem] sm:h-13 sm:px-7 sm:text-base",
};

/** Todos los CTA del sitio son enlaces reales con destino; por eso el "botón" se renderiza como <a>. */
export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  external = false,
  newTabLabel,
  icon,
  iconPosition = "start",
  className,
}: ButtonLinkProps) {
  return (
    <a href={href} className={cn(base, variants[variant], sizes[size], className)} {...(external ? externalLinkProps : {})}>
      {icon && iconPosition === "start" ? icon : null}
      <span>{children}</span>
      {icon && iconPosition === "end" ? icon : null}
      {external && newTabLabel ? <span className="sr-only">({newTabLabel})</span> : null}
    </a>
  );
}
