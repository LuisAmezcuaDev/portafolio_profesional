import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type BadgeTone = "neutral" | "accent" | "success" | "outline";

interface BadgeProps {
  children: ReactNode;
  tone?: BadgeTone;
  className?: string;
  as?: "span" | "li";
}

const tones: Record<BadgeTone, string> = {
  neutral: "border-white/10 bg-white/[0.04] text-ice/90",
  accent: "border-accent/30 bg-accent/10 text-accent",
  success: "border-success/30 bg-success/10 text-success",
  outline: "border-white/10 bg-transparent text-muted",
};

export function Badge({ children, tone = "neutral", className, as: Tag = "span" }: BadgeProps) {
  return (
    <Tag
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium leading-5 tracking-wide",
        tones[tone],
        className,
      )}
    >
      {children}
    </Tag>
  );
}

/** Punto de estado con pulso discreto (respeta prefers-reduced-motion). */
export function StatusDot({ className }: { className?: string }) {
  return (
    <span aria-hidden="true" className={cn("pulse-dot relative inline-flex size-2 rounded-full bg-success", className)} />
  );
}
