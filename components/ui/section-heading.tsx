import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

interface SectionHeadingProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  action?: ReactNode;
  align?: "left" | "center";
  as?: "h1" | "h2" | "h3";
  description?: ReactNode;
  eyebrow?: ReactNode;
  title: ReactNode;
}

export function SectionHeading({ action, align = "left", as: Heading = "h2", className, description, eyebrow, title, ...props }: SectionHeadingProps) {
  return (
    <div className={cn("flex flex-col gap-5", align === "center" && "mx-auto items-center text-center", className)} {...props}>
      <div className={cn("flex flex-col gap-3", align === "center" && "items-center")}>
        {eyebrow ? <div className="text-label font-bold uppercase text-coral-700">{eyebrow}</div> : null}
        <Heading className={cn("max-w-[18ch] font-display text-heading-2 font-semibold", Heading === "h1" && "text-heading-1")}>{title}</Heading>
        {description ? <div className="max-w-2xl text-body-lg text-ink-muted">{description}</div> : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
