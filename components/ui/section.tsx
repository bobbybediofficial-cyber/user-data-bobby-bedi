import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type SectionSpacing = "default" | "compact" | "none";
type SectionTone = "canvas" | "surface" | "muted" | "navy";
interface SectionProps extends HTMLAttributes<HTMLElement> { spacing?: SectionSpacing; tone?: SectionTone }
const spacings: Record<SectionSpacing, string> = { default: "py-section", compact: "py-section-compact", none: "" };
const tones: Record<SectionTone, string> = {
  canvas: "bg-canvas text-ink",
  surface: "bg-surface text-ink",
  muted: "bg-surface-muted text-ink",
  navy:
    "bg-surface-navy text-ink-inverse [&_h1]:text-ink-inverse [&_h2]:text-ink-inverse [&_h3]:text-ink-inverse",
};

export function Section({ className, spacing = "default", tone = "canvas", ...props }: SectionProps) {
  return <section className={cn("relative", spacings[spacing], tones[tone], className)} {...props} />;
}
