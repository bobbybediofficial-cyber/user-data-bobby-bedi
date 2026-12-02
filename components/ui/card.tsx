import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type CardTone = "default" | "muted" | "coral" | "navy";
interface CardProps extends HTMLAttributes<HTMLDivElement> { interactive?: boolean; tone?: CardTone }
const tones: Record<CardTone, string> = {
  default: "border-border-subtle bg-surface-raised text-ink",
  muted: "border-border-subtle bg-surface-muted text-ink",
  coral: "border-coral-200 bg-surface-coral text-ink",
  navy:
    "border-navy-700 bg-surface-navy text-ink-inverse [&_h2]:text-ink-inverse [&_h3]:text-ink-inverse",
};

export function Card({ className, interactive = false, tone = "default", ...props }: CardProps) {
  return <div className={cn("rounded-card border p-6 shadow-card sm:p-8", interactive && "motion-safe-transform hover:-translate-y-1 hover:shadow-card-hover", tones[tone], className)} {...props} />;
}
