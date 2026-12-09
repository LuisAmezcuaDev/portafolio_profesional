import { siteConfig } from "@/config/site";
import { LogoMark } from "./LogoMark";
import { cn } from "@/lib/utils";

interface LogoProps {
  href: string;
  label: string;
  className?: string;
}

/** Logotipo AMEVAR: emblema nuevo + marca tipográfica. */
export function Logo({ href, label, className }: LogoProps) {
  return (
    <a href={href} aria-label={label} className={cn("group inline-flex items-center gap-2", className)}>
      <LogoMark className="h-8 w-auto shrink-0 text-ice transition-colors group-hover:text-accent" />
      <span aria-hidden="true" className="text-lg font-extrabold tracking-[0.18em] text-ice">
        {siteConfig.brand}
      </span>
    </a>
  );
}
