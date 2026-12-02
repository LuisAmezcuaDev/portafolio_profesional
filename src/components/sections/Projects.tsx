import { ArrowRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { featuredProjects } from "@/config/content";
import { projectsPath } from "@/config/routes";
import type { Locale } from "@/i18n/routing";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/projects/ProjectCard";

/** Proporciones del Bento Grid en la página de inicio (4 proyectos destacados). */
const homeLayout = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7"] as const;

export async function Projects({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "Projects" });

  return (
    <section id="projects" aria-labelledby="projects-title" className="py-20 sm:py-28">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            id="projects-title"
            eyebrow={t("eyebrow")}
            title={t("title")}
            subtitle={t("subtitle")}
            className="mb-0 sm:mb-0"
          />
          <ButtonLink
            href={projectsPath(locale)}
            variant="secondary"
            className="hidden shrink-0 sm:inline-flex"
            icon={<ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />}
            iconPosition="end"
          >
            {t("viewAll")}
          </ButtonLink>
        </div>

        <ul className="mt-10 grid gap-4 sm:mt-14 lg:grid-cols-12 lg:gap-5">
          {featuredProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} locale={locale} className={homeLayout[index]} />
          ))}
        </ul>

        <div className="mt-10 flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm">{t("note")}</p>
          <ButtonLink
            href={projectsPath(locale)}
            icon={<ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />}
            iconPosition="end"
            className="w-full sm:w-auto"
          >
            {t("viewAll")}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
