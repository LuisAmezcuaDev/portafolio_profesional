import { getTranslations } from "next-intl/server";
import { stackGroups } from "@/config/content";
import type { Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import { BentoCard, CardIcon } from "@/components/ui/BentoCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

export async function TechStack({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "Stack" });

  return (
    <section id="stack" aria-labelledby="stack-title" className="py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading id="stack-title" eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />

        <ul className="grid gap-4 lg:grid-cols-12 lg:gap-5">
          {stackGroups.map(({ id, icon: Icon, items, layout }, index) => {
            const primary = index === 0;
            return (
              <BentoCard key={id} as="li" featured={primary} className={cn("flex flex-col", layout)}>
                <CardIcon tone={id === "cms" ? "success" : "accent"}>
                  <Icon size={20} />
                </CardIcon>
                <h3 className={cn("mt-6 font-bold text-ice", primary ? "text-2xl" : "text-xl")}>{t(`groups.${id}.title`)}</h3>
                <p className="mt-2 text-sm leading-relaxed">{t(`groups.${id}.description`)}</p>

                <ul className={cn("mt-6 flex flex-wrap gap-2", primary && "lg:gap-2.5")}>
                  {items.map((item) => (
                    <li
                      key={item}
                      className={cn(
                        "rounded-xl border border-white/10 bg-ink/60 font-medium text-ice transition-colors hover:border-sky-400/40",
                        primary ? "px-4 py-2.5 text-sm sm:text-[0.95rem]" : "px-3.5 py-2 text-sm",
                      )}
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </BentoCard>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
