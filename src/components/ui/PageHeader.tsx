import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Breadcrumbs, type BreadcrumbItem } from "./Breadcrumbs";

interface PageHeaderProps {
  breadcrumbs: readonly BreadcrumbItem[];
  breadcrumbLabel: string;
  /** Badges u otros elementos arriba del título. */
  eyebrow?: ReactNode;
  title: string;
  titleId: string;
  children?: ReactNode;
  className?: string;
}

/** Encabezado de páginas internas: halo sutil, breadcrumbs y H1. */
export function PageHeader({ breadcrumbs, breadcrumbLabel, eyebrow, title, titleId, children, className }: PageHeaderProps) {
  return (
    <header className={cn("relative isolate overflow-hidden", className)}>
      <div aria-hidden="true" className="hero-halo pointer-events-none absolute inset-0 -z-10 opacity-80" />
      <div className="container-page pt-28 pb-12 sm:pt-36 sm:pb-16">
        <Breadcrumbs items={breadcrumbs} label={breadcrumbLabel} />
        {eyebrow ? <div className="mb-5 flex flex-wrap items-center gap-2">{eyebrow}</div> : null}
        <h1
          id={titleId}
          className="max-w-4xl text-[2.1rem] leading-[1.1] font-extrabold tracking-tight text-balance text-ice sm:text-5xl"
        >
          {title}
        </h1>
        {children}
      </div>
    </header>
  );
}
