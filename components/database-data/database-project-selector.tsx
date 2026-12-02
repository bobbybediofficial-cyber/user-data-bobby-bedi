import type { DatabaseProjectOption } from "@/components/database-data/database-data-view";
import { cn } from "@/lib/cn";

interface DatabaseProjectSelectorProps {
  disabled: boolean;
  onSelect: (slug: string) => void;
  options: readonly DatabaseProjectOption[];
  selectedSlug: string;
}

const accentClasses = {
  coral: "peer-checked:border-coral-400 peer-checked:bg-coral-50",
  navy: "peer-checked:border-navy-500 peer-checked:bg-navy-50",
  gold: "peer-checked:border-gold-400 peer-checked:bg-gold-50",
  rose: "peer-checked:border-coral-300 peer-checked:bg-surface-coral",
} as const;

export function DatabaseProjectSelector({ disabled, onSelect, options, selectedSlug }: DatabaseProjectSelectorProps) {
  return (
    <fieldset disabled={disabled}>
      <legend className="sr-only">Select a project database</legend>
      <div className="flex min-w-0 max-w-full gap-2 overflow-x-auto pb-2 sm:grid sm:grid-cols-4 sm:overflow-visible">
        {options.map((option) => (
          <label className="relative block min-w-max cursor-pointer sm:min-w-0" key={option.id}>
            <input checked={selectedSlug === option.slug} className="peer sr-only" name="database-project" onChange={() => onSelect(option.slug)} type="radio" value={option.slug} />
            <span className={cn("flex min-h-12 items-center rounded-control border border-border bg-surface px-4 py-3 shadow-sm hover:border-border-strong peer-focus-visible:outline-3 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-focus", accentClasses[option.accent])}>
              <span className="flex w-full items-center justify-between gap-3">
                <span className="font-semibold text-ink-strong">{option.displayName}</span>
                <span aria-hidden="true" className={cn("size-2.5 rounded-full bg-border-strong", selectedSlug === option.slug && "bg-coral-500 ring-4 ring-coral-100")} />
              </span>
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
