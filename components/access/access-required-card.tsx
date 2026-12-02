import { buttonClassName } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { accessCallToAction, accessContact, lockedAccessCopy } from "@/content/access";
import { cn } from "@/lib/cn";

interface AccessRequiredCardProps {
  className?: string;
  kind: keyof typeof lockedAccessCopy;
}

export function AccessRequiredCard({ className, kind }: AccessRequiredCardProps) {
  const copy = lockedAccessCopy[kind];

  return (
    <Card className={cn("overflow-hidden p-0 sm:p-0", className)} tone="coral">
      <div className="grid gap-7 p-7 sm:p-9 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
        <div>
          <p className="text-label font-bold uppercase tracking-[0.12em] text-coral-700">Manual access review</p>
          <h2 className="mt-3 text-heading-3 font-semibold">{copy.title}</h2>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-ink-muted">{copy.description} {accessCallToAction.description}</p>
          {accessContact.isPlaceholder ? <p className="mt-3 text-xs font-semibold text-coral-800">{accessContact.notice}</p> : null}
        </div>
        <div className="flex flex-col gap-2 lg:items-end">
          <a className={buttonClassName({ size: "lg" })} href={accessCallToAction.href}>{copy.ctaLabel}</a>
          <a className="text-sm font-semibold text-coral-800 hover:text-coral-950" href={accessContact.phoneHref}>{accessContact.phone}</a>
        </div>
      </div>
    </Card>
  );
}
