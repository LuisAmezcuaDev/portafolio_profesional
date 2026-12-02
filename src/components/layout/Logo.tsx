import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

interface LogoProps {
  href: string;
  label: string;
  className?: string;
}

/** Logotipo tipográfico AMEVAR. */
export function Logo({ href, label, className }: LogoProps) {
  return (
    <a href={href} aria-label={label} className={cn("group inline-flex items-center gap-2", className)}>
      <span
        aria-hidden="true"
        className="inline-flex size-8 items-center justify-center rounded-lg border border-accent/30 bg-accent/10 text-sm font-extrabold text-accent transition-colors group-hover:bg-accent/20"
      >
        A
      </span>
      <span aria-hidden="true" className="text-lg font-extrabold tracking-[0.18em] text-ice">
        {siteConfig.brand}
      </span>
    </a>
  );
}
