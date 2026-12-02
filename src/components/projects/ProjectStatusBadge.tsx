import { CheckCircle2, FlaskConical } from "lucide-react";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import type { ProjectStatus } from "@/types";
import { Badge, StatusDot } from "@/components/ui/Badge";

/** Completo (cian), Prototipo (neutral) o En proceso (esmeralda con pulso, estado activo). */
export async function ProjectStatusBadge({ locale, status }: { locale: Locale; status: ProjectStatus }) {
  const t = await getTranslations({ locale, namespace: "Projects" });

  if (status === "in-progress") {
    return (
      <Badge tone="success">
        <StatusDot />
        {t("status.in-progress")}
      </Badge>
    );
  }

  if (status === "completed") {
    return (
      <Badge tone="accent">
        <CheckCircle2 size={13} aria-hidden="true" />
        {t("status.completed")}
      </Badge>
    );
  }

  return (
    <Badge tone="neutral">
      <FlaskConical size={13} aria-hidden="true" />
      {t("status.prototype")}
    </Badge>
  );
}
