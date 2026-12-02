import { ArrowRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { projectPath } from "@/config/routes";
import type { Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import type { ProjectDefinition } from "@/types";
import { Badge } from "@/components/ui/Badge";
import { BentoCard } from "@/components/ui/BentoCard";
import { ProjectCover } from "./ProjectCover";
import { ProjectStatusBadge } from "./ProjectStatusBadge";

interface ProjectCardProps {
  project: ProjectDefinition;
  locale: Locale;
  className?: string;
  /** compact: tarjeta reducida para "Otros proyectos" y "Proyectos relacionados". */
  variant?: "default" | "compact";
  headingLevel?: "h2" | "h3";
}

/** Tarjeta de proyecto. Toda la tarjeta es clicable mediante el enlace del título. */
export async function ProjectCard({ project, locale, className, variant = "default", headingLevel = "h3" }: ProjectCardProps) {
  const t = await getTranslations({ locale, namespace: "Projects" });
  const { id, icon, status, category, stack, screenshots } = project;
  const Heading = headingLevel;
  const compact = variant === "compact";

  return (
    <BentoCard as="li" className={cn("group/card flex flex-col p-0! sm:p-0!", className)}>
      <article aria-labelledby={`project-${id}-${variant}`} className="flex h-full flex-col">
        <ProjectCover
          image={screenshots[0]}
          alt={t(`items.${id}.imageAlt`)}
          icon={icon}
          pendingLabel={t("imagePending")}
          sizes="(min-width: 1024px) 50vw, 100vw"
          className={cn("border-b border-white/10", compact ? "aspect-[16/6]" : "aspect-[16/7]")}
        />

        <div className={cn("flex flex-1 flex-col", compact ? "p-6" : "p-6 sm:p-8")}>
          <div className="flex flex-wrap items-center gap-2">
            <ProjectStatusBadge locale={locale} status={status} />
            <Badge tone="outline">{t(`category.${category}`)}</Badge>
          </div>

          <Heading
            id={`project-${id}-${variant}`}
            className={cn("mt-5 font-bold text-balance text-ice", compact ? "text-lg" : "text-xl sm:text-2xl")}
          >
            <a
              href={projectPath(locale, id)}
              className="transition-colors after:absolute after:inset-0 after:rounded-card after:content-[''] hover:text-accent focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-accent"
            >
              {t(`items.${id}.title`)}
            </a>
          </Heading>

          <p className={cn("mt-3 leading-relaxed", compact && "line-clamp-3 text-sm")}>{t(`items.${id}.description`)}</p>

          {!compact ? (
            <p className="mt-5 border-l-2 border-accent/40 pl-4 text-sm leading-relaxed text-ice/85">
              <span className="sr-only">{t("challengeLabel")}: </span>
              {t(`items.${id}.challenge`)}
            </p>
          ) : null}

          <div className="mt-auto pt-7">
            {!compact ? (
              <>
                <p className="text-xs font-semibold tracking-wider text-ice/80 uppercase">
                  {category === "seoCase" ? t("toolsLabel") : t("stackLabel")}
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {stack.map((tech) => (
                    <Badge key={tech} as="li" tone="outline">
                      {tech}
                    </Badge>
                  ))}
                </ul>
              </>
            ) : null}

            <span
              aria-hidden="true"
              className={cn(
                "inline-flex items-center gap-1.5 text-sm font-semibold text-accent",
                compact ? "" : "mt-6",
              )}
            >
              {t("viewProject")}
              <ArrowRight size={16} className="transition-transform group-hover/card:translate-x-0.5" />
            </span>
          </div>
        </div>
      </article>
    </BentoCard>
  );
}
