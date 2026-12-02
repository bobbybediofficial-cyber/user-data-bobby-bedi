import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/cn";
import type { CouponAvailabilitySummary, ProjectAccent } from "@/types/project";

const statusPresentation = {
  available: { label: "Available by request", tone: "navy" },
  "coming-soon": { label: "Details in review", tone: "gold" },
  unavailable: { label: "Not currently available", tone: "neutral" },
} as const;

const lockedStateCopy = {
  available: "Access details are provided separately after review.",
  "coming-soon": "Offer details are awaiting owner approval.",
  unavailable: "No coupon details are currently offered.",
} as const;

const accentClasses: Record<ProjectAccent, string> = {
  coral: "border-l-coral-500",
  gold: "border-l-gold-400",
  navy: "border-l-navy-700",
  rose: "border-l-[#c65d76]",
};

interface CouponAvailabilityCardProps {
  accent: ProjectAccent;
  coupon: CouponAvailabilitySummary;
  index: number;
  projectName: string;
}

export function CouponAvailabilityCard({ accent, coupon, index, projectName }: CouponAvailabilityCardProps) {
  const status = statusPresentation[coupon.status];

  return (
    <Card className={cn("flex min-h-full flex-col border-l-4", accentClasses[accent], index % 2 === 0 ? "catalog-reveal-rise" : "catalog-reveal-fade")}>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-label font-bold uppercase tracking-[0.12em] text-ink-subtle">{coupon.category}</p>
          <h3 className="mt-3 text-heading-3 font-semibold">{projectName}</h3>
        </div>
        <Badge tone={status.tone}>{status.label}</Badge>
      </div>

      <div className="mt-6 rounded-card border border-dashed border-coral-300 bg-coral-50/70 p-5">
        <div className="flex items-center gap-3">
          <span aria-hidden="true" className="flex size-10 shrink-0 items-center justify-center rounded-full bg-navy-900 text-white">
            <svg fill="none" height="18" viewBox="0 0 18 18" width="18">
              <rect height="8" rx="2" stroke="currentColor" strokeWidth="1.6" width="12" x="3" y="8" />
              <path d="M6 8V5.5a3 3 0 0 1 6 0V8" stroke="currentColor" strokeLinecap="round" strokeWidth="1.6" />
            </svg>
          </span>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.1em] text-coral-800">Coupon value not included</p>
            <p className="mt-1 text-sm text-ink-muted">{lockedStateCopy[coupon.status]}</p>
          </div>
        </div>
      </div>

      <p className="mt-6 font-semibold text-ink-strong">{coupon.title}</p>
      <p className="mt-2 text-sm leading-7 text-ink-muted">{coupon.description}</p>

      <dl className="mt-7 grid gap-5 border-t border-border-subtle pt-6 sm:grid-cols-2">
        <div>
          <dt className="text-xs font-bold uppercase tracking-[0.1em] text-ink-subtle">General benefit type</dt>
          <dd className="mt-2 text-sm font-semibold text-ink-strong">{coupon.benefitType}</dd>
        </div>
        <div>
          <dt className="text-xs font-bold uppercase tracking-[0.1em] text-ink-subtle">Expiration</dt>
          <dd className="mt-2 text-sm font-semibold text-ink-muted">{coupon.expirationLabel}</dd>
        </div>
      </dl>
      <p className="mt-5 text-xs leading-5 text-ink-subtle">{coupon.eligibilityNote}</p>
    </Card>
  );
}
