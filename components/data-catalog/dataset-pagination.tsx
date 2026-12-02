import { MAX_PUBLIC_PAGES } from "@/lib/data/pagination";
import { cn } from "@/lib/cn";

interface DatasetPaginationProps {
  currentPage: number;
  onLocked: () => void;
  onPageChange: (page: number) => void;
  totalPages: number;
}

const controlClass = "inline-flex min-h-11 items-center justify-center rounded-control border px-4 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-45";

export function DatasetPagination({ currentPage, onLocked, onPageChange, totalPages }: DatasetPaginationProps) {
  return (
    <nav aria-label="Dataset pagination" className="mt-7 flex flex-col gap-5 rounded-card border border-border-subtle bg-surface-muted p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
      <p aria-live="polite" className="text-sm font-semibold text-ink-muted">Page <span className="text-ink-strong">{currentPage}</span> of {totalPages}</p>
      <div className="flex flex-wrap items-center gap-2">
        <button className={cn(controlClass, "border-border bg-surface text-ink-strong hover:border-coral-300 hover:bg-coral-50")} disabled={currentPage === 1} onClick={() => onPageChange(currentPage - 1)} type="button">Previous</button>
        <div className="flex flex-wrap gap-1" role="group" aria-label="Public pages">
          {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
            <button aria-current={currentPage === page ? "page" : undefined} aria-label={`Page ${page}`} className={cn("size-11 rounded-control border text-sm font-bold transition-colors", currentPage === page ? "border-navy-900 bg-navy-900 text-white" : "border-border bg-surface text-ink-muted hover:border-coral-300 hover:text-ink-strong")} key={page} onClick={() => onPageChange(page)} type="button">{page}</button>
          ))}
          <button aria-label="Page 6 requires complete dataset access" className="inline-flex min-h-11 items-center gap-2 rounded-control border border-dashed border-coral-400 bg-coral-50 px-3 text-sm font-bold text-coral-800 hover:bg-coral-100" onClick={onLocked} type="button"><span aria-hidden="true">◇</span> 6</button>
        </div>
        <button className={cn(controlClass, "border-border bg-surface text-ink-strong hover:border-coral-300 hover:bg-coral-50")} disabled={currentPage === MAX_PUBLIC_PAGES} onClick={() => onPageChange(currentPage + 1)} type="button">Next</button>
      </div>
    </nav>
  );
}
