import { ChevronRight } from "lucide-react";
import { absoluteUrl } from "@/lib/seo";

export interface BreadcrumbItem {
  label: string;
  /** Ruta interna. El último elemento (página actual) no se enlaza. */
  href: string;
}

/** Ruta de navegación visible + datos estructurados BreadcrumbList. */
export function Breadcrumbs({ items, label }: { items: readonly BreadcrumbItem[]; label: string }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      item: absoluteUrl(item.href),
    })),
  };

  return (
    <>
      <nav aria-label={label} className="mb-8">
        <ol className="flex flex-wrap items-center gap-1.5 text-sm">
          {items.map((item, index) => {
            const last = index === items.length - 1;
            return (
              <li key={item.href} className="inline-flex items-center gap-1.5">
                {last ? (
                  <span aria-current="page" className="text-ice/90">
                    {item.label}
                  </span>
                ) : (
                  <>
                    <a href={item.href} className="transition-colors hover:text-accent">
                      {item.label}
                    </a>
                    <ChevronRight size={14} aria-hidden="true" className="text-white/25" />
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
