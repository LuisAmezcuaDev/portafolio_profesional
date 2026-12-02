import { BriefcaseBusiness, GraduationCap, Globe } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { Badge } from "@/components/ui/Badge";
import { BentoCard, CardIcon } from "@/components/ui/BentoCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

const facts: ReadonlyArray<{ key: "education" | "experience" | "mode"; icon: LucideIcon; tone: "accent" | "success" }> = [
  { key: "education", icon: GraduationCap, tone: "accent" },
  { key: "experience", icon: BriefcaseBusiness, tone: "success" },
  { key: "mode", icon: Globe, tone: "accent" },
];

export async function About({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "About" });
  const paragraphs = t.raw("profile") as string[];
  const pillars = t.raw("pillars") as string[];

  return (
    <section id="about" aria-labelledby="about-title" className="py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading id="about-title" eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />

        <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr] lg:gap-5">
          <BentoCard as="article" featured className="lg:p-10">
            <h3 className="text-xl font-bold text-ice sm:text-2xl">{t("profileTitle")}</h3>
            <div className="mt-5 space-y-4 text-[0.95rem] leading-relaxed sm:text-base">
              {paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </div>
            <ul className="mt-8 flex flex-wrap gap-2">
              {pillars.map((pillar) => (
                <Badge key={pillar} as="li" tone="accent">
                  {pillar}
                </Badge>
              ))}
            </ul>
          </BentoCard>

          <BentoCard as="article" className="flex flex-col">
            <h3 className="text-xl font-bold text-ice">{t("factsTitle")}</h3>
            <dl className="mt-6 grid flex-1 gap-3 sm:grid-cols-3 lg:grid-cols-1">
              {facts.map(({ key, icon: Icon, tone }) => (
                <div
                  key={key}
                  className="flex items-start gap-4 rounded-2xl border border-white/10 bg-ink/60 p-4 transition-colors hover:border-sky-400/40 sm:flex-col lg:flex-row lg:items-center"
                >
                  <CardIcon tone={tone}>
                    <Icon size={20} />
                  </CardIcon>
                  <div>
                    <dt className="text-xs font-medium tracking-wider uppercase">{t(`facts.${key}.label`)}</dt>
                    <dd className="mt-1 font-semibold text-ice">{t(`facts.${key}.value`)}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </BentoCard>
        </div>
      </div>
    </section>
  );
}
