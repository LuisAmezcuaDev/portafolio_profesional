import Image from "next/image";
import { ArrowUpRight, ImageIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { projects } from "@/config/content";
import type { Locale } from "@/i18n/routing";
import { cn, externalLinkProps } from "@/lib/utils";
import type { ProjectStatus } from "@/types";
import { Badge, StatusDot } from "@/components/ui/Badge";
import { BentoCard } from "@/components/ui/BentoCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

const statusTone: Record<ProjectStatus, "success" | "accent" | "neutral"> = {
  active: "success",
  case: "accent",
  mvp: "neutral",
  web: "accent",
};

export async function Projects({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "Projects" });
  const tCommon = await getTranslations({ locale, namespace: "Common" });

  return (
    <section id="projects" aria-labelledby="projects-title" className="py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading id="projects-title" eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />

        <ul className="grid gap-4 lg:grid-cols-12 lg:gap-5">
          {projects.map(({ id, icon: Icon, status, stack, image, demoUrl, layout }) => (
            <BentoCard key={id} as="li" className={cn("flex flex-col p-0 sm:p-0", layout)}>
              <article aria-labelledby={`project-${id}`} className="flex h-full flex-col">
                {/* Espacio reservado para la captura real del proyecto. */}
                <div className="relative aspect-[16/7] overflow-hidden border-b border-white/10 bg-panel">
                  {image ? (
                    <Image
                      src={image.src}
                      width={image.width}
                      height={image.height}
                      alt={t(`items.${id}.imageAlt`)}
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="grid-pattern flex h-full w-full items-center justify-between gap-4 px-6 sm:px-8">
                      <span
                        aria-hidden="true"
                        className="inline-flex size-14 items-center justify-center rounded-2xl border border-accent/25 bg-accent/10 text-accent sm:size-16"
                      >
                        <Icon size={28} />
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs text-muted/80">
                        <ImageIcon size={14} aria-hidden="true" />
                        {t("imagePending")}
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <Badge tone={statusTone[status]} className="w-fit">
                    {status === "active" ? <StatusDot /> : null}
                    {t(`status.${status}`)}
                  </Badge>

                  <h3 id={`project-${id}`} className="mt-5 text-xl font-bold text-balance text-ice sm:text-2xl">
                    {t(`items.${id}.title`)}
                  </h3>
                  <p className="mt-3 leading-relaxed">{t(`items.${id}.description`)}</p>

                  <p className="mt-5 border-l-2 border-accent/40 pl-4 text-sm leading-relaxed text-ice/85">
                    <span className="sr-only">{t("challengeLabel")}: </span>
                    {t(`items.${id}.challenge`)}
                  </p>

                  <div className="mt-auto pt-7">
                    <p className="text-xs font-semibold tracking-wider text-ice/80 uppercase">
                      {status === "case" ? t("toolsLabel") : t("stackLabel")}
                    </p>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {stack.map((tech) => (
                        <Badge key={tech} as="li" tone="outline">
                          {tech}
                        </Badge>
                      ))}
                    </ul>

                    {demoUrl ? (
                      <a
                        href={demoUrl}
                        {...externalLinkProps}
                        className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition-colors hover:text-sky-300"
                      >
                        {t("demoLabel")}
                        <ArrowUpRight size={16} aria-hidden="true" />
                        <span className="sr-only">({tCommon("opensInNewTab")})</span>
                      </a>
                    ) : null}
                  </div>
                </div>
              </article>
            </BentoCard>
          ))}
        </ul>

        <p className="mt-8 text-sm">{t("note")}</p>
      </div>
    </section>
  );
}
