import type { ProjectOption } from "@/components/data-catalog/data-catalog-client";
import { cn } from "@/lib/cn";

interface ProjectSelectorProps {
  disabled: boolean;
  onSelect: (slug: string) => void;
  options: readonly ProjectOption[];
  selectedSlug: string;
}

const accentClasses = {
  coral: "peer-checked:border-coral-400 peer-checked:bg-coral-50",
  navy: "peer-checked:border-navy-500 peer-checked:bg-navy-50",
  gold: "peer-checked:border-gold-400 peer-checked:bg-gold-50",
  rose: "peer-checked:border-coral-300 peer-checked:bg-surface-coral",
} as const;

export function ProjectSelector({ disabled, onSelect, options, selectedSlug }: ProjectSelectorProps) {
  return (
    <fieldset disabled={disabled}>
      <legend className="sr-only">Select a project dataset</legend>
      <div className="flex justify-end">
        {disabled ? <p aria-live="polite" className="text-sm font-semibold text-coral-700">Loading selection…</p> : null}
      </div>
      <div className={disabled ? "mt-3 grid gap-3 opacity-60 sm:grid-cols-2 xl:grid-cols-4" : "mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-4"}>
        {options.map((option) => (
          <label className="relative block cursor-pointer" key={option.id}>
            <input
              checked={selectedSlug === option.slug}
              className="peer sr-only"
              name="project-dataset"
              onChange={() => onSelect(option.slug)}
              type="radio"
              value={option.slug}
            />
            <span className={cn("motion-safe-transform flex min-h-16 items-center rounded-card border border-border bg-surface px-5 py-4 shadow-sm hover:-translate-y-0.5 hover:border-border-strong peer-focus-visible:outline-3 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-focus", accentClasses[option.accent])}>
              <span className="flex items-center justify-between gap-3">
                <span className="font-semibold text-ink-strong">{option.displayName}</span>
                <span aria-hidden="true" className={cn("size-2.5 rounded-full bg-border-strong peer-checked:bg-coral-500", selectedSlug === option.slug && "bg-coral-500 ring-4 ring-coral-100")} />
              </span>
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
