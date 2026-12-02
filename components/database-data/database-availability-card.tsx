import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/cn";
import type { DatabaseAvailabilitySummary, ProjectAccent } from "@/types/project";

const statusPresentation = {
  available: { label: "Available by request", tone: "navy" },
  "coming-soon": { label: "Review in progress", tone: "gold" },
  unavailable: { label: "Not currently available", tone: "neutral" },
} as const;

const accentClasses: Record<ProjectAccent, string> = {
  coral: "bg-coral-500",
  gold: "bg-gold-400",
  navy: "bg-navy-700",
  rose: "bg-[#c65d76]",
};

interface DatabaseAvailabilityCardProps {
  accent: ProjectAccent;
  data: DatabaseAvailabilitySummary;
  index: number;
  projectName: string;
}

export function DatabaseAvailabilityCard({ accent, data, index, projectName }: DatabaseAvailabilityCardProps) {
  const status = statusPresentation[data.status];

  return (
    <Card className={cn("relative flex min-h-full flex-col overflow-hidden", index % 2 === 0 ? "catalog-reveal-rise" : "catalog-reveal-fade")}>
      <span aria-hidden="true" className={cn("absolute inset-x-0 top-0 h-1", accentClasses[accent])} />
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-label font-bold uppercase tracking-[0.12em] text-ink-subtle">{data.category}</p>
          <h3 className="mt-3 text-heading-3 font-semibold">{projectName}</h3>
        </div>
        <Badge tone={status.tone}>{status.label}</Badge>
      </div>

      <p className="mt-6 font-semibold text-ink-strong">{data.title}</p>
      <p className="mt-2 text-sm leading-7 text-ink-muted">{data.description}</p>

      <dl className="mt-7 grid gap-5 border-t border-border-subtle pt-6 sm:grid-cols-2">
        <div>
          <dt className="text-xs font-bold uppercase tracking-[0.1em] text-ink-subtle">High-level formats</dt>
          <dd className="mt-3">
            {data.formatExamples.length > 0 ? (
              <ul className="flex flex-wrap gap-2" aria-label={`${projectName} format examples`}>
                {data.formatExamples.map((format) => <li className="rounded-pill border border-border bg-surface-muted px-3 py-1.5 text-xs font-semibold text-ink-muted" key={format}>{format}</li>)}
              </ul>
            ) : <span className="text-sm text-ink-muted">No format listed</span>}
          </dd>
        </div>
        <div>
          <dt className="text-xs font-bold uppercase tracking-[0.1em] text-ink-subtle">Catalog update</dt>
          <dd className="mt-3 text-sm font-semibold text-ink-muted">{data.lastUpdatedLabel ?? "Not scheduled"}</dd>
        </div>
      </dl>
    </Card>
  );
}
