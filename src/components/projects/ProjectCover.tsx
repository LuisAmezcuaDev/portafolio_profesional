import Image from "next/image";
import { ImageIcon } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { ProjectImage } from "@/types";
import { cn } from "@/lib/utils";

interface ProjectCoverProps {
  image: ProjectImage | undefined;
  alt: string;
  icon: LucideIcon;
  pendingLabel: string;
  sizes: string;
  className?: string;
  priority?: boolean;
}

/**
 * Portada del proyecto: la primera captura real si existe.
 * Sin capturas se muestra un panel informativo, nunca una imagen inventada.
 */
export function ProjectCover({ image, alt, icon: Icon, pendingLabel, sizes, className, priority = false }: ProjectCoverProps) {
  return (
    <div className={cn("relative overflow-hidden bg-panel", className)}>
      {image ? (
        <Image
          src={image.src}
          width={image.width}
          height={image.height}
          alt={alt}
          sizes={sizes}
          priority={priority}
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
          <span className="inline-flex items-center gap-1.5 text-right text-xs text-muted/80">
            <ImageIcon size={14} aria-hidden="true" className="shrink-0" />
            {pendingLabel}
          </span>
        </div>
      )}
    </div>
  );
}
