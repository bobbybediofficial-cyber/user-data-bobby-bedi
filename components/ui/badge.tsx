import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type BadgeTone = "coral" | "navy" | "gold" | "neutral";
interface BadgeProps extends HTMLAttributes<HTMLSpanElement> { tone?: BadgeTone }
const tones: Record<BadgeTone, string> = {
  coral: "border-coral-200 bg-coral-50 text-coral-800",
  navy: "border-navy-200 bg-navy-50 text-navy-800",
  gold: "border-gold-200 bg-gold-50 text-gold-700",
  neutral: "border-border bg-surface-muted text-ink-muted",
};

export function Badge({ className, tone = "neutral", ...props }: BadgeProps) {
  return <span className={cn("inline-flex min-h-7 items-center rounded-pill border px-3 py-1 text-xs font-semibold leading-none", tones[tone], className)} {...props} />;
}
