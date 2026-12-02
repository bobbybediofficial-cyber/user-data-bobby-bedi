import { BrandMark } from "@/components/brand/brand-mark";
import { siteConfig } from "@/content/site";
import { cn } from "@/lib/cn";

interface BrandLockupProps {
  className?: string;
  compact?: boolean;
  showTagline?: boolean;
}

export function BrandLockup({ className, compact = false, showTagline = false }: BrandLockupProps) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <BrandMark className={compact ? "size-8" : undefined} />
      <span className="flex min-w-0 flex-col">
        <span className={cn("font-display font-semibold tracking-[-0.035em] text-ink-strong", compact ? "text-sm sm:text-base" : "text-xl")}>
          {siteConfig.name}
        </span>
        {showTagline ? <span className="text-xs font-medium text-ink-muted">{siteConfig.tagline}</span> : null}
      </span>
    </span>
  );
}
