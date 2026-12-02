import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  id: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  className?: string;
}

/** Encabezado consistente de sección. El id del <h2> se usa en aria-labelledby de la <section>. */
export function SectionHeading({ id, eyebrow, title, subtitle, className }: SectionHeadingProps) {
  return (
    <header className={cn("mb-10 max-w-2xl sm:mb-14", className)}>
      <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-accent uppercase">{eyebrow}</p>
      <h2 id={id} className="text-3xl font-bold tracking-tight text-balance text-ice sm:text-4xl">
        {title}
      </h2>
      {subtitle ? <p className="mt-4 text-base leading-relaxed text-pretty sm:text-lg">{subtitle}</p> : null}
    </header>
  );
}
